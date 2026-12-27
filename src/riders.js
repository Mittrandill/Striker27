const {PI,min,hypot}=Math
const arc=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from))
import {offset} from './municipal-routes.js'

// The walking actor owns the identity even while a lighter cabin model is
// in view. Holding the actor also disables conversation and shop animation.
export function board(o,vehicle){
 if(!o)return
 o.aboard=true;o.vehicle=vehicle;o.closed=true
 o.q.root.visible=false
 o.pace=0;o.motion=null
 if(o.task)o.task.root.visible=false
}
export function place(o,p,yaw=0){
 o.x=p.x;o.z=p.z
 o.q.root.position.set(p.x,p.y||0,p.z)
 o.q.root.rotation.set(0,yaw,0)
}
export function alight(o,p,yaw=0){
 if(!o)return
 o.aboard=o.closed=false;o.vehicle=null;o.serving=false
 o.pace=0;o.motion=null;o.pose=''
 if(o.q.motion){
  delete o.q.motion.seated
  o.q.motion.shut=o.q.motion.lean=0
 }
 place(o,p,yaw)
 if(o.q.shade)o.q.shade.visible=true
 if(o.spot){o.spot.x=o.x;o.spot.z=o.z}
}
export function atSeat(w,o,vehicle,index,dt){
 if(!o)return
 const row=1+Math.floor(index/2),side=index%2===0?-1:1
 const {point:p,model}=vehicle,d=model.userData
 const seat=offset(p,d.length/2-1.542-row*1.246,side*.606)
 const root=o.q.root
 const visible=(w.c.x-seat.x)**2+(w.c.z-seat.z)**2<24*24&&model.visible
 root.visible=visible
 o.x=seat.x;o.z=seat.z
 if(!visible)return
 if(o.q.motion)o.q.motion.seated=1
 root.rotation.set(0,p.yaw+PI/2,0)
 root.position.set(seat.x,.334,seat.z)
 if(o.q.shade)o.q.shade.visible=false
 o.q.animate(dt,0,0,'sit',w.clock+index)
 if(o.q.bones){
  const hip=o.q.jointInRoot(o.q.bones.Pelvis)
  root.position.y=.996-hip.y*root.scale.y
 }
}

// A short, authored path for a driver stepping out or a medic pushing
// the stretcher. Use the travel vector for cadence and body orientation.
export function walkActor(w,o,p,yaw,dt,pose='',height=0){
 if(!o)return
 const {root}=o.q
 const dx=p.x-o.x,dz=p.z-o.z,speed=hypot(dx,dz)/Math.max(.001,dt)
 o.x=p.x;o.z=p.z
 root.visible=(w.c.x-o.x)**2+(w.c.z-o.z)**2<34*34
 root.position.set(o.x,height,o.z)
 if(!root.visible)return
 const angle=speed>.061&&speed<5&&!pose?Math.atan2(dx,dz):yaw
 root.rotation.set(0,root.rotation.y+arc(root.rotation.y,angle)*min(1,dt*12),0)
 if(o.q.shade)o.q.shade.visible=height>=0
 o.q.animate(dt,speed>6?0:speed,0,pose,w.clock+o.i)
}
export function mixPose(a,b,t){
 return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,yaw:(a.yaw||0)+arc(a.yaw||0,b.yaw||0)*t}
}
export function portion(t,a=0,b=1){
 const u=min(1,Math.max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}
export function sequence(t,poses){
 let a=poses[0]
 for(const b of poses.slice(1)){
  if(t<=b[0])return mixPose(a[1],b[1],portion(t,a[0],b[0]))
  a=b
 }
 return a[1]
}
