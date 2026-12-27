import * as T from 'three'
import {horizontalView} from './horizontal-view.js'

const declarations=`
 uniform sampler2D slabImage;
 uniform mat4 slabReflected;
 uniform float slabLive;
`
const shimmer=`
 // Reflect only polished marble. Mortar joints, wear and the very small
 // differences in the tilt of each slab break up long light bands.
 if(slabLive>.001){
   vec3 point=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
   vec3 ray=normalize(cameraPosition-point);
   vec4 mirror=slabReflected*vec4(point,1.);
   vec2 spot=mirror.xy/(2.*max(.001,mirror.w))+.5;
   vec2 facet=(vec4(normal,0.)*viewMatrix).xz;
   float polish=1.-smoothstep(.13,.56,roughnessFactor);
   vec2 sheet=spot+facet*.102+vec2(vein-.5,.5-vein)*.0016;
   float valid=1.-smoothstep(.441,.497,max(abs(sheet.x-.5),abs(sheet.y-.5)));
   float fresnel=pow(1.-clamp(ray.y,0.,1.),4.);
   float glancing=1.-smoothstep(.06,.42,ray.y);
   float blur=.848+(1.-polish)*1.127+glancing*.54;
   vec3 specularSample=textureLod(slabImage,clamp(sheet,.0,1.),blur).rgb;
   float reflectivity=(.128+.39*fresnel)*(.347+.653*polish);
   float jointMask=(1.-.857*max(edge.x,edge.y))*valid;
   outgoingLight=mix(outgoingLight,min(specularSample,vec3(3.7)),reflectivity*jointMask*slabLive);
 }
 #include <opaque_fragment>
`
export function polishedFloors(scene,w){
 const floors=[],parts=[],shared={slabImage:{value:null},slabReflected:{value:new T.Matrix4()}}
 const {mirror,position}=horizontalView(4)
 const eye=new T.Vector3(),last=new T.Vector3(),dir=new T.Vector3()
 const frustum=new T.Frustum(),matrix=new T.Matrix4()
 const mark=node=>node.layers.enable(4)
 let active=null,target,lastTime=-Infinity
 function register(tile,x,y,width){
  const slabLive={value:0}
  const apply=tile.onBeforeCompile
  tile.onBeforeCompile=function(s,r){
   apply.call(this,s,r)
   Object.assign(s.uniforms,shared,{slabLive})
   s.fragmentShader=declarations+s.fragmentShader.replace('#include <opaque_fragment>',shimmer)
  }
  const half=width*.5
  const box=new T.Box3(new T.Vector3(x-half,y-.01,-94),new T.Vector3(x+half,y+.01,-74))
  floors.push({box,y,tile,slabLive})
 }
 // An outdoor pool borrows the same target. The two zones don't
 // overlap, and the water has its own wave and Fresnel response.
 function registerPool(tile,box,y){
  const slabLive={value:0},apply=tile.onBeforeCompile
  tile.onBeforeCompile=function(s,r){
   apply.call(this,s,r)
   Object.assign(s.uniforms,shared,{slabLive})
   s.fragmentShader=declarations+s.fragmentShader
  }
  floors.push({box,tile,y,slabLive,pool:true})
 }
 function draw(renderer,cam,q,scale,ms){
  for(const {slabLive} of floors)slabLive.value=0
  const c=cam.position
  if(c.x<73||c.x>151||c.z< -133||c.z> -73.85)return
  const floor=floors.find(f=>c.y>f.y+.08&&(f.pool?
   c.z< -99&&f.box.distanceToPoint(c)<(q===2?22.4:15.52):
   c.z>=f.box.min.z-.1&&c.z<=f.box.max.z+.15&&c.y<f.y+4.42&&c.x>f.box.min.x&&c.x<f.box.max.x))
  if(!floor)return
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  if(!frustum.intersectsBox(floor.box))return
  if(!target){
   const hdr=renderer.extensions.has('EXT_color_buffer_float')
   target=new T.WebGLRenderTarget(q===2?704:432,q===2?396:243,{
    type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
   })
   shared.slabImage.value=target.texture
   // No receiver must be submitted to its own offscreen pass.
   const tiles=new Set(floors.map(f=>f.tile))
   for(const root of parts)root.traverse(node=>{if(!tiles.has(node.material))mark(node)})
   scene.traverse(node=>{if(node.isLight)mark(node)})
   for(const {box,node} of scene.userData.banks||[])if(box.min.z< -108&&box.max.x>51)mark(node)
  }
  floor.slabLive.value=1
  if(active===floor&&ms!=null&&ms>=lastTime&&ms-lastTime<(scale<.83?149:q===2?49:86)&&
     c.distanceToSquared(eye)<.019&&cam.getWorldDirection(dir).dot(last)>.9989)return
  eye.copy(c);cam.getWorldDirection(last)
  position(cam,floor.y,eye,last)
  mirror.userData.surface=floor
  shared.slabReflected.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const root=w.player.root,seen=root.visible,cropped=w.grasp.inside
  const before=renderer.getRenderTarget(),shadow=renderer.shadowMap,{autoUpdate,needsUpdate}=shadow
  try{
   if(cropped)w.grasp.view(false)
   root.visible=true;root.traverse(mark)
   for(const o of w.walkers)if(o.q.root.visible&&o.x>71&&o.x<156&&o.z< -62)o.q.root.traverse(mark)
   shadow.needsUpdate=shadow.autoUpdate=false
   renderer.setRenderTarget(target)
   renderer.render(scene,mirror)
   active=floor;lastTime=ms??-Infinity
  }finally{
   root.visible=seen
   if(cropped)w.grasp.view(true)
   shadow.needsUpdate=needsUpdate;shadow.autoUpdate=autoUpdate
   renderer.setRenderTarget(before)
  }
 }
 return {draw,register,registerPool,parts,floors,dispose:()=>target?.dispose()}
}
