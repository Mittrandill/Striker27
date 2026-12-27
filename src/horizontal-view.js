import * as T from 'three'

// The virtual eye can see only rays crossing the reflecting rectangle.
// At a particular height those rays cover a scaled copy of the rectangle.
// Check the union over the height of the box, with a border for ripples,
// blurred highlights and the narrow band around a slab's grout.
export function withinMirror(box,eye,surface){
 const {min,max}=surface.box
 const gap=surface.y-eye.y
 if(gap<=0||box.max.y<surface.y-.008)return false
 const near=Math.max(1,(box.min.y-eye.y)/gap),far=Math.max(1,(box.max.y-eye.y)/gap)
 const pad=surface.pool?.5:.27
 const left=min.x-pad-eye.x,right=max.x+pad-eye.x
 const back=min.z-pad-eye.z,front=max.z+pad-eye.z
 return box.max.x>=eye.x+left*(left<0?far:near)
   &&box.min.x<=eye.x+right*(right>0?far:near)
   &&box.max.z>=eye.z+back*(back<0?far:near)
   &&box.min.z<=eye.z+front*(front>0?far:near)
}

// Reflection in a horizontal plane, including the camera's roll and lens
// shift. Water and polished slabs have disjoint visibility layers.
export function horizontalView(layer){
 const mirror=new T.PerspectiveCamera(),dir=new T.Vector3()
 const plane=new T.Plane(),clip=new T.Vector4(),corner=new T.Vector4()
 mirror.layers.set(layer)
 function position(cam,y,eye,last){
  mirror.position.copy(eye);mirror.position.y=2*y-eye.y
  mirror.up.set(0,1,0).applyQuaternion(cam.quaternion);mirror.up.y*=-1
  dir.copy(last);dir.y*=-1
  mirror.lookAt(dir.add(mirror.position))
  mirror.projectionMatrix.copy(cam.projectionMatrix)
  mirror.projectionMatrixInverse.copy(cam.projectionMatrixInverse)
  mirror.updateMatrixWorld()
  // Reject everything below the reflecting surface, including the floor below.
  plane.normal.set(0,1,0);plane.constant=-y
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
  return mirror
 }
 return {mirror,position}
}
