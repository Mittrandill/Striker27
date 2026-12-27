import * as T from 'three'
import {surfaceTest} from './projected-bounds.js'
import {horizontalView} from './horizontal-view.js'

// One reflected camera for the bay or the nearest visible swimming pool.
// Only sky, coastline, ferry and the selected pool's surroundings use layer 2.
export function registerWater(scene,surface,y,pool=false,bank=null){
 const water=scene.userData.water??=mirrors(scene)
 const {x,z}=surface.getWorldPosition(new T.Vector3())
 const bounds=pool?new T.Box3(new T.Vector3(x-2.85,y-.05,z-1.7),new T.Vector3(x+2.85,y+.05,z+1.7)):
   new T.Box3(new T.Vector3(-270,y-.36,z-95),new T.Vector3(270,y+.36,z+95))
 water.planes.push({surface,y,bounds,pool,bank})
 const u=surface.material.uniforms
 if(pool)u.poolFrame.value.set(x,z,surface.scale.x*.5,surface.scale.y*.5)
 u.uSun=water.sun;u.uProjection=water.projection;u.uMirror=water.texture
}
function mirrors(scene){
 const planes=[],sun={value:new T.Vector3()},projection={value:new T.Matrix4()},texture={value:null}
 const inView=surfaceTest()
 const {mirror,position}=horizontalView(2),matrix=new T.Matrix4(),frustum=new T.Frustum()
 const dir=new T.Vector3(),eye=new T.Vector3(),last=new T.Vector3()
 let target,previous,stamp=-Infinity
 function draw(renderer,cam,q,scale,ms){
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  let chosen=null,best=Infinity
  for(const plane of planes){
   const {bounds,surface,y,pool}=plane
   surface.material.uniforms.uLive.value=0
   const d=bounds.distanceToPoint(cam.position)
   if(cam.position.y<=y||d>=best||d>(pool?23:y<-1?18:21)||!frustum.intersectsBox(bounds))continue
   if(!pool&&!inView(bounds,frustum,cam.position,69))continue
   chosen=plane;best=d
  }
  if(!chosen)return
  chosen.surface.material.uniforms.uLive.value=1
  if(ms!=null&&previous===chosen&&ms>=stamp&&ms-stamp<(scale<=.75?110:scale<.9?83:42)&&
     eye.distanceToSquared(cam.position)<.12&&cam.getWorldDirection(dir).dot(last)>.998)return
  if(!target){
   // Preserve the radiance of a lamp filament. Mip levels soften distant
   // reflections as the viewing angle between ripples grows.
   const hdr=renderer.extensions.has('EXT_color_buffer_float')
   target=new T.WebGLRenderTarget(q===2?832:576,q===2?468:324,{
    type:hdr?T.HalfFloatType:T.UnsignedByteType,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
   })
   texture.value=target.texture
   scene.traverse(o=>{if(o.isLight)o.layers.enable(2)})
  }
  eye.copy(cam.position);cam.getWorldDirection(last)
  previous=chosen;stamp=ms??-Infinity
  position(cam,chosen.y,eye,last)
  projection.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const old=renderer.getRenderTarget(),shadow=renderer.shadowMap,{autoUpdate,needsUpdate}=shadow
  try{
   chosen.bank?.traverse(o=>o.layers.enable(2))
   shadow.needsUpdate=shadow.autoUpdate=false
   renderer.setRenderTarget(target)
   renderer.render(scene,mirror)
  }finally{
   chosen.bank?.traverse(o=>o.layers.disable(2))
   shadow.autoUpdate=autoUpdate;shadow.needsUpdate=needsUpdate
   renderer.setRenderTarget(old)
  }
 }
 return {planes,sun,projection,texture,draw,dispose:()=>target?.dispose()}
}
