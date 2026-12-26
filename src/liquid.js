import {T,group,mesh} from './engine.js'

// A small, closed liquid volume. Its upper ring follows a gravity plane
// in the vessel's frame, with a damped lateral slope from the player's gait.
// Intersecting that plane with the tapered wall keeps the meniscus inside.
export function liquid(parent,base,rim,bottom,top,material){
 const h=rim-base
 const geo=new T.CylinderGeometry(top,bottom,h,32)
 const body=mesh(parent,geo,material,0,base+h/2,0,false)
 const pos=geo.attributes.position,normal=geo.attributes.normal
 const ring=[]
 for(let i=0;i<pos.count;i++){
  if(pos.getY(i)<0)continue
  ring.push([i,pos.getX(i)/top,pos.getZ(i)/top,normal.getY(i)>.9])
 }
 const surface=group(parent)
 const up=new T.Vector3(0,1,0),gravity=new T.Vector3(),inverse=new T.Quaternion()
 return {body,surface,level(fraction,sway=0,vertical=up){
  surface.visible=body.visible=fraction>.005
  if(!body.visible)return
  gravity.copy(vertical).applyQuaternion(inverse.copy(parent.quaternion).invert())
  const dx=gravity.x+sway*.3,dz=gravity.z,dy=Math.max(.32,gravity.y)
  const slope=(top-bottom)/h
  for(const [i,u,v,cap] of ring){
   const projected=(u*dx+v*dz)/dy
   const y=Math.max(.0002,Math.min(h,(fraction*h-bottom*projected)/(1+slope*projected)))
   const r=bottom+slope*y
   pos.setXYZ(i,u*r,y-h/2,v*r)
   if(cap)normal.setXYZ(i,dx,dy,dz)
  }
  normal.needsUpdate=pos.needsUpdate=true
  surface.position.y=base+fraction*h
  surface.quaternion.setFromUnitVectors(up,gravity.set(dx,dy,dz).normalize())
 }}
}
