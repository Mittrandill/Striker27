import * as T from 'three'

// Sun shadow filtering for the pinned Three r170 pipeline. Use the built-in
// light arrays, bias and normal offset. No per-material shader forks.
const kernel=`
#if defined( USE_SHADOWMAP ) && defined( SHADOWMAP_TYPE_PCF_SOFT ) && NUM_DIR_LIGHT_SHADOWS == 2
 float streetShade(sampler2D atlas, DirectionalLightShadow light, vec3 p){
   vec2 texel=1./light.shadowMapSize;
   p.z+=light.shadowBias;
   // Estimate receiver depth at each tap. On a sloping road at dusk a
   // constant reference depth would project a dark stripe across a join.
   vec3 plane=cross(dFdx(p),dFdy(p));
   vec2 tilt=clamp(-plane.xy*sign(plane.z)/max(abs(plane.z),1e-12),vec2(-8.),vec2(8.));
   float ground=clamp(p.z,0.,1.);
   float radius=light.shadowRadius;
   float gap=0.,n=0.;
   vec2 stepUV=texel*radius*1.55;
   // The depth atlas has no mip levels. Explicit LOD avoids invalid
   // implicit gradients when adjacent fragments leave the search early.
   for(int i=0;i<5;i++){
     vec2 v=i==0?vec2(0.):(i==1?vec2(1.,.4):i==2?vec2(-.4,1.):i==3?vec2(-1.,-.4):vec2(.4,-1.));
     vec2 off=v*stepUV;
     float hit=unpackRGBAToDepth(textureLod(atlas,p.xy+off,0.));
     float g=max(.0,ground+dot(tilt,off)-hit);
     gap+=g;
     n+=step(.00001,g);
   }
   if(n<.5)return 1.;
   // A nearby heel should meet its shadow. The upper branches of a
   // plane tree cast a much wider penumbra on the same pavement.
   float softness=smoothstep(.0004,.076,gap/max(1.,n));
   float spread=radius*(.93+softness*2.37);
   float rotation=fract(52.98292*fract(dot(floor(p.xy*light.shadowMapSize*2.),vec2(.06711056,.00583715))))*6.28318;
   vec2 tap=vec2(cos(rotation),sin(rotation));
   float amount=0.;
   for(int i=0;i<12;i++){
     float r=(.5+float(i))/12.;
     vec2 off=texel*spread*sqrt(r)*tap;
     float z=ground+dot(tilt,off);
     amount+=step(z,unpackRGBAToDepth(textureLod(atlas,p.xy+off,0.)))*(1.5-r);
     tap=mat2(-.73737,.67549,-.67549,-.73737)*tap;
   }
   return mix(1.,amount/12.,light.shadowIntensity);
 }
 float districtShade(){
    vec3 p=vDirectionalShadowCoord[0].xyz;
    float d=max(abs(p.x-.5),abs(p.y-.5));
    if(p.z>1.||p.z<=0.)d=1.;
    float local=1.;
    if(d<.498)local=streetShade(directionalShadowMap[0],directionalLightShadows[0],p);
    if(d<.357)return local;
    vec4 f=vDirectionalShadowCoord[1];
    float edge=max(abs(f.x-.5),abs(f.y-.5));
    DirectionalLightShadow farLight=directionalLightShadows[1];
    float distant=1.;
    if(edge<.49&&f.z>.0){
      distant=getShadow(directionalShadowMap[1],farLight.shadowMapSize,farLight.shadowIntensity,farLight.shadowBias,farLight.shadowRadius,f);
      distant=mix(distant,1.,smoothstep(.32,.49,edge));
    }
    return mix(local,distant,smoothstep(.357,.498,d));
 }
#endif
`
let installed=false
export function installDayShadows(){
 if(installed)return
 const chunks=T.ShaderChunk
 const body=chunks.lights_fragment_begin
 const line=body.match(/directLight\.color \*= [^;]+getShadow\( directionalShadowMap\[ i \][^;]+;/)?.[0]
 if(!line)throw Error('Three directional lighting chunk version mismatch')
 chunks.lights_fragment_begin=body.replace(line,`
  #if defined(SHADOWMAP_TYPE_PCF_SOFT) && NUM_DIR_LIGHT_SHADOWS == 2
   #if UNROLLED_LOOP_INDEX == 0
    if(receiveShadow)directLight.color*=districtShade();
   #endif
  #else
   ${line}
  #endif`)
 chunks.shadowmap_pars_fragment+=kernel
 installed=true
}

// The fine shadow map follows moving subjects; a second, coarser map
// stores static silhouettes across the neighbouring streets. It is only
// refreshed after a significant change in sun angle or camera location.
export function districtShadows(scene,parts,quality){
 const span=66,size=quality===2?2048:1536
 const sun=new T.DirectionalLight(0xffffff,0)
 sun.name='Distant sun'
 sun.castShadow=true
 scene.add(sun,sun.target)
 const s=sun.shadow
 s.mapSize.setScalar(size)
 s.map=new T.WebGLRenderTarget(size,size,{magFilter:T.NearestFilter,minFilter:T.NearestFilter})
 s.map.texture.name='Town silhouettes'
 s.autoUpdate=false
 s.normalBias=.031;s.bias=-.00022;s.intensity=.88
 Object.assign(s.camera,{left:-span,right:span,bottom:-span,top:span,near:1,far:248})
 s.camera.updateProjectionMatrix()
 const silhouettes=new T.Scene()
 silhouettes.background=new T.Color(0xffffff)
 silhouettes.matrixWorldAutoUpdate=false
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.BackSide})
 const leaves=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 const dim=new T.Vector3()
 // The farm and open country use separate visibility rules. Include their
 // buildings, tree lines and stone walls without freezing moving parts.
 const extra=[]
 function landscape(node){
  if(node.userData.moving||node.isSkinnedMesh)return
  if(node.isMesh&&!node.isInstancedMesh&&node.castShadow){
   const geo=node.geometry
   if(!geo.boundingBox)geo.computeBoundingBox()
   const box=geo.boundingBox.clone().applyMatrix4(node.matrixWorld)
   if(box.getSize(dim).length()>=2.13)extra.push({node,geo,box})
  }
  for(const child of node.children)landscape(child)
 }
 for(const root of scene.children)if(root.userData.landscape){
  root.updateWorldMatrix(true,true)
  landscape(root)
 }
 for(const {node,geo,low,box} of parts.concat(extra)){
  if(!node.castShadow||!node.visible||box.getSize(dim).length()<1.55||dim.y<.24)continue
  const mat=geo.userData.leaves||node.material.side===T.DoubleSide?leaves:depth
  const proxy=node.isInstancedMesh?new T.InstancedMesh(low||geo,mat,0):new T.Mesh(low||geo,mat)
  if(node.isInstancedMesh){
   proxy.instanceMatrix=node.instanceMatrix
   proxy.count=node.count
   proxy.boundingSphere=node.boundingSphere?.clone()||null
  }
  proxy.matrixWorld.copy(node.matrixWorld)
  proxy.matrixWorldAutoUpdate=proxy.matrixAutoUpdate=false
  silhouettes.add(proxy)
 }
 const pivot=sun.target.position,aim=new T.Vector3()
 let ready=false
 const draw=(renderer,position,path)=>{
  if(!path)return
  if(ready&&position.distanceToSquared(pivot)<96&&aim.dot(path.key)>.999984)return
  pivot.copy(position)
  // Quantise in world space to keep static detail stable between updates.
  pivot.x=Math.round(pivot.x/4)*4
  pivot.z=Math.round(pivot.z/4)*4
  aim.copy(path.key)
  sun.position.copy(pivot).addScaledVector(aim,119)
  sun.updateMatrixWorld();sun.target.updateMatrixWorld()
  s.updateMatrices(sun)
  const prev=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(s.map)
   renderer.render(silhouettes,s.camera)
   ready=true
  }finally{
   renderer.setRenderTarget(prev)
  }
 }
 function dispose(){
  depth.dispose();leaves.dispose()
  for(const proxy of silhouettes.children)if(proxy.isInstancedMesh)proxy.dispose()
  silhouettes.clear()
 }
 for(const {surface} of scene.userData.water?.planes||[]){
  const m=surface.material
  if(!m.defines.HARBOUR&&!m.defines.POOL)continue
  Object.assign(m.uniforms,m.defines.HARBOUR?scene.userData.horizon?.uniforms:null,{bankMatrix:{value:s.matrix},bankDepth:{value:s.map.texture},bankTexel:{value:1/size}})
 }
 return {draw,dispose}
}
