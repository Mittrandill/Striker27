import * as T from 'three'

// One reflected camera for the bay or the nearest visible swimming pool.
// Only sky, coastline, ferry and the selected pool's surroundings use layer 2.
export function registerWater(scene,surface,y,pool=false,bank=null){
 const water=scene.userData.water??=mirrors(scene)
 const {x,z}=surface.getWorldPosition(new T.Vector3())
 const bounds=pool?new T.Box3(new T.Vector3(x-2.85,y-.05,z-1.7),new T.Vector3(x+2.85,y+.05,z+1.7)):
   new T.Box3(new T.Vector3(-270,y-.36,z-95),new T.Vector3(270,y+.36,z+95))
 water.planes.push({surface,y,bounds,pool,bank})
 const u=surface.material.uniforms
 u.uSun=water.sun;u.uProjection=water.projection;u.uMirror=water.texture
}
function mirrors(scene){
 const planes=[],sun={value:new T.Vector3()},projection={value:new T.Matrix4()},texture={value:null}
 const mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4(),frustum=new T.Frustum()
 const dir=new T.Vector3(),eye=new T.Vector3(),last=new T.Vector3()
 const plane=new T.Plane(),clip=new T.Vector4(),corner=new T.Vector4()
 mirror.layers.set(2)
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
   chosen=plane;best=d
  }
  if(!chosen)return
  chosen.surface.material.uniforms.uLive.value=1
  if(ms!=null&&previous===chosen&&ms>=stamp&&ms-stamp<(scale<=.75?110:scale<.9?83:42)&&
     eye.distanceToSquared(cam.position)<.12&&cam.getWorldDirection(dir).dot(last)>.998)return
  if(!target){
   target=new T.WebGLRenderTarget(q===2?768:512,q===2?432:288)
   texture.value=target.texture
   scene.traverse(o=>{if(o.isLight)o.layers.enable(2)})
  }
  eye.copy(cam.position);cam.getWorldDirection(last)
  previous=chosen;stamp=ms??-Infinity
  mirror.position.copy(eye);mirror.position.y=2*chosen.y-eye.y
  mirror.up.set(0,1,0).applyQuaternion(cam.quaternion);mirror.up.y*=-1
  dir.copy(last);dir.y*=-1
  mirror.lookAt(dir.add(mirror.position))
  mirror.projectionMatrix.copy(cam.projectionMatrix)
  mirror.projectionMatrixInverse.copy(cam.projectionMatrixInverse)
  mirror.updateMatrixWorld()
  // Place the near clip plane on the water. Without this the underside
  // of a pool deck can occlude the house from the submerged camera.
  plane.normal.set(0,1,0);plane.constant=-chosen.y
  plane.applyMatrix4(mirror.matrixWorldInverse)
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
  corner.set(Math.sign(clip.x),Math.sign(clip.y),1,1).applyMatrix4(mirror.projectionMatrixInverse)
  const dot=clip.dot(corner)
  if(dot>1e-4){
   clip.multiplyScalar(2/dot)
   const p=mirror.projectionMatrix.elements
   p[2]=clip.x;p[6]=clip.y;p[10]=clip.z+1;p[14]=clip.w
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
  }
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
