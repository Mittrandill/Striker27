import {T,cam,PI,arc} from './engine.js'
import {relative,carPoint} from './driving.js'
import {sound} from './audio.js'

export function smooth(t,start,end){
 const x=Math.min(1,Math.max(0,(t-start)/(end-start)))
 return x*x*(3-2*x)
}
const mix=(a,b,t)=>a+(b-a)*t

// Reverse the same motion on exit. Gameplay and saves always have a
// stable endpoint, even if the game is closed with the door half open.
export class Boarding{
 time=0
 duration=1.95
 constructor(auto,outside,heading){
  const {w,p}=auto
  this.entering=w.c.driving
  this.heading=heading
  this.camera=cam.position.clone()
  this.focus=new T.Vector3()
  cam.getWorldDirection(this.focus).multiplyScalar(this.entering?3.8:6.5).add(cam.position)
  const [x,z]=relative(p,outside.x,outside.z)
  this.x=x;this.z=z
  this.side=z<0?-1:1
  this.handle=new T.Vector3()
  this.limit=1.08
  const [hinge,side,span]=auto.spec.door
  // Shorten the swing where there is a wall beside the door.
  for(let a=.2;a<=1.08;a+=.08){
   const edge=carPoint(p,hinge-span*Math.cos(a),this.side*(side+.02+span*Math.sin(a)))
   if(w.paths.hits(edge.x,edge.z,.08)||auto.inTraffic(edge.x,edge.z,.08)){
    this.limit=Math.max(.24,a-.09);break
   }
  }
 }
 step(auto,dt){
  const {w,p,model}=auto,s=this.side,avatar=w.player,root=avatar.root
  const before=this.time
  this.time+=dt
  const t=this.entering?this.time:this.duration-this.time
  const open=smooth(t,.29,.83)*(1-smooth(t,1.48,1.91))
  const angle=this.limit*open
  const door=model.userData.doors?.[s<0?0:1]
  if(door)door.rotation.y=s*angle
  const unlock=this.entering?.28:.05,shut=this.entering?1.89:1.65
  if(before<unlock&&this.time>=unlock)sound('doorOpen')
  if(before<shut&&this.time>=shut)sound('doorClose')
  const approach=smooth(t,0,.36),step=smooth(t,.31,.78),sit=smooth(t,.76,1.45)
  const duck=smooth(t,.68,1.1)*(1-smooth(t,1.21,1.54))
  const [hinge,side,span]=auto.spec.door
  const x=mix(mix(this.x,hinge-span+.12,approach)-.38*step,auto.spec.seat[0],sit)
  const z=mix(mix(this.z,s*(side+.61),approach)+s*.16*step,auto.spec.seat[2],sit)
  const point=carPoint(p,x,z)
  const face=p.yaw+PI/2+s*PI/2
  root.rotation.y=this.heading+arc(this.heading,face)*approach-s*PI*.5*smooth(t,.62,1.21)
  root.position.set(point.x,.025+model.position.y-.032*duck-.05*sit,point.z)
  root.visible=t<1.44
  avatar.shade.visible=t<1.09
  if(avatar.motion){
   const at=carPoint(p,hinge-(span-.22)*Math.cos(angle),s*(side+.04+(span-.22)*Math.sin(angle)))
   Object.assign(avatar.motion,{target:this.handle.set(at.x,.85,at.z),arm:s<0?0:1,
    weight:smooth(t,.04,.29)*(1-smooth(t,.69,1.03)),seated:sit,lean:.17*approach*(1-sit)+.62*duck,
    step:t<.68?minStep(this.x,this.z,t):0})
  }
  if(this.time>=this.duration){
   if(this.entering&&p.health.engine>0&&p.fuel>0)sound('ignition')
   avatar.shade.visible=true
   if(avatar.motion)Object.assign(avatar.motion,{target:null,seated:null,lean:0,step:0})
   auto.blend={time:0,eye:cam.position.clone(),rotation:cam.quaternion.clone()}
   return true
  }
  return false
 }
 view(auto){
  const p=auto.p
  const side=this.side
  const k=smooth(this.time,0,.38)
  const pos=carPoint(p,-2.56,side*4.14)
  const target=carPoint(p,-.1,side*.66)
  // Pull the camera forward if a building blocks the door.
  let distance=1
  for(let i=.1;i<=1;i+=.045){
   if(auto.w.paths.hits(mix(target.x,pos.x,i),mix(target.z,pos.z,i),.16,true)){
    distance=i-.055;break
   }
  }
  cam.position.set(mix(this.camera.x,mix(target.x,pos.x,distance),k),mix(this.camera.y,1.59+.48*distance,k),mix(this.camera.z,mix(target.z,pos.z,distance),k))
  cam.lookAt(mix(this.focus.x,target.x,k),mix(this.focus.y,.89,k),mix(this.focus.z,target.z,k))
 }
}
function minStep(x,z,t){
 return t<.36?Math.min(1.5,Math.hypot(x+.39,Math.abs(z)-1.45)*3):.81
}
