import * as T from 'three'

// The strait is much wider than the moving street cascade. Store a
// single, slowly updated depth view of the banks, tree line and bridge.
// Only these surfaces and the open water sample it.
export const bankOcclusion=`
 uniform sampler2D ridgeDepth;
 uniform mat4 ridgeProjection;
 uniform float ridgeStep;
 float ridgeTap(vec3 p,vec2 offset){
  float z=texture2D(ridgeDepth,p.xy+ridgeStep*offset).x;
  return smoothstep(.00024,.00079,p.z-z);
 }
 float ridgeOcclusion(vec3 world){
  vec3 p=(ridgeProjection*vec4(world,1.)).xyz;
  float edge=max(abs(p.x-.5),abs(p.y-.5));
  if(edge>.491||p.z<=.0||p.z>=1.)return 0.;
  vec2 a=vec2(.74,.37),b=vec2(a.y,-a.x);
  float cover=2.*ridgeTap(p,vec2(0.))+ridgeTap(p,a)+ridgeTap(p,-a)+ridgeTap(p,b)+ridgeTap(p,-b);
  return cover*(1.-smoothstep(.392,.491,edge))/6.;
 }
`
function bind(src,uniforms,tree){
 const m=src.clone()
 const base=src.onBeforeCompile,key=src.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-range-'+tree
 m.onBeforeCompile=function(s,r){
  base.call(this,s,r)
  Object.assign(s.uniforms,uniforms)
  s.fragmentShader=bankOcclusion+s.fragmentShader.replace('#include <lights_fragment_end>',`
   #include <lights_fragment_end>
   vec3 ridgePoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
   float horizonFilter=1.-${tree?'.67':'.875'}*ridgeOcclusion(ridgePoint);
   reflectedLight.directDiffuse*=horizonFilter;
   reflectedLight.directSpecular*=horizonFilter;
  `)
 }
 return m
}
function cutout(foliage){
 const m=new T.MeshDepthMaterial({map:foliage.map,alphaTest:.431,side:T.DoubleSide,colorWrite:false})
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 variety;\n'+s.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vec2 tile=vec2(mod(variety.x,4.),1.-floor(variety.x*.25));
   vMapUv=(tile+.008+.984*vMapUv)*vec2(.25,.5);
  `)
 }
 return m
}

export function ridgeShadows(root,foliage,quality){
 const span=216,size=quality===2?3072:2048
 const sun=new T.OrthographicCamera(-span,span,span,-span,1,880)
 const atlas=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size)})
 atlas.depthTexture.name='Hillside shadows'
 const uniforms={ridgeProjection:{value:new T.Matrix4()},ridgeDepth:{value:atlas.depthTexture},ridgeStep:{value:1/size}}
 const cast=new T.Scene(),materials=new Map()
 cast.matrixWorldAutoUpdate=false
 const solid=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
 const branch=cutout(foliage)
 root.updateWorldMatrix(true,true)
 root.traverse(o=>{
  if(!o.isMesh||o.userData.noBankShadow)return
  const src=o.material
  if(src.transparent||!(src.isMeshLambertMaterial||src.isMeshStandardMaterial))return
  const g=o.geometry,tree=src===foliage
  // No dynamic traffic, moored boats, thin slats or coloured light planes.
  if(o.isInstancedMesh&&o.instanceMatrix.usage===T.DynamicDrawUsage)return
  if(!g.boundingSphere)g.computeBoundingSphere()
  if(!o.isInstancedMesh&&g.boundingSphere.radius<3.86)return
  if(!materials.has(src))materials.set(src,bind(src,uniforms,tree))
  o.material=materials.get(src)
  if(!tree&&o.isInstancedMesh&&(g.type==='PlaneGeometry'||g.userData.leaves))return
  const depth=tree?branch:solid
  const proxy=o.isInstancedMesh?new T.InstancedMesh(g,depth,0):new T.Mesh(g,depth)
  if(o.isInstancedMesh){
   proxy.count=o.count;proxy.instanceMatrix=o.instanceMatrix
   proxy.boundingSphere=o.boundingSphere?.clone()||null
  }
  proxy.matrixWorld.copy(o.matrixWorld)
  proxy.matrixWorldAutoUpdate=proxy.matrixAutoUpdate=false
  cast.add(proxy)
 })
 const pivot=new T.Vector3(),aim=new T.Vector3(),next=new T.Vector3()
 const bias=new T.Matrix4().makeScale(.5,.5,.5).setPosition(.5,.5,.5)
 const texel=span*2/size
 function draw(renderer,eye,path){
  if(!path)return
  next.set(Math.round(eye.x/92)*92,14,Math.round(eye.z/92)*92)
  if(aim.dot(path.key)>.999956&&Math.abs(pivot.x-eye.x)<65&&Math.abs(pivot.z-eye.z)<65)return
  pivot.copy(next);aim.copy(path.key)
  sun.matrixWorldAutoUpdate=true
  sun.position.copy(pivot).addScaledVector(aim,440)
  sun.lookAt(pivot);sun.updateMatrixWorld()
  // Snap the translation in light space. Moving to a new neighbourhood
  // cannot slide a static shadow along a wall.
  const view=sun.matrixWorldInverse.elements
  for(const j of [12,13])view[j]=texel*Math.round(view[j]/texel)
  sun.matrixWorld.copy(sun.matrixWorldInverse).invert()
  sun.matrixWorldAutoUpdate=false
  uniforms.ridgeProjection.value.multiplyMatrices(bias,sun.projectionMatrix).multiply(sun.matrixWorldInverse)
  const previous=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(atlas)
   renderer.render(cast,sun)
  }finally{renderer.setRenderTarget(previous)}
 }
 function dispose(){
  atlas.dispose()
  branch.dispose();solid.dispose()
  for(const o of cast.children)if(o.isInstancedMesh)o.dispose()
  cast.clear()
 }
 return {draw,dispose,uniforms}
}
