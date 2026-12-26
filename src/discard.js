import {PI,V,cam,arc,sin,cos} from './engine.js'
import {smooth} from './data.js'
import {sound} from './audio.js'

const release=.529,gravity=9.81
export const discardTime=1.21

// Turn toward the real bin, loosen the fingers, and carry the cup from
// the last hand contact to the mouth of the bin under constant gravity.
export class Discard{
 constructor(w,[x,z]){
  this.bin=V(x,.865,z)
  this.source=V()
  this.alpha=w.pov?PI-w.yaw:w.player.root.rotation.y
  this.from=w.yaw
  const d=Math.hypot(x-w.c.x,z-w.c.z)
  this.angle=Math.atan2(x-w.c.x,z-w.c.z)+Math.asin(Math.min(.31,.155/d))
  this.reach=Math.min(.569,d*.82)
  this.time=0
 }
 face(w,dt){
  this.time+=dt
  const s=smooth(this.time,0,.396)
  w.player.root.rotation.y=this.alpha+arc(this.alpha,this.angle)*s
  if(w.pov)w.yaw=this.from+arc(this.from,PI-this.angle)*s
 }
 update(grasp,w,cup){
  const t=this.time,r=t-release,player=w.player,b=player.bones,root=player.root
  const load=smooth(t,0,.292),flick=smooth(t,.276,release)
  const open=smooth(t,.473,.572),ease=1-smooth(t,.677,1.195)
  player.tilt(b.Head,.293*load*ease,.084*load*ease,0)
  player.tilt(b.Spine1,.125*flick*ease,.103*load*ease,0)
  if(!this.flight){
   cup.rotation.set(-.17*load+.277*flick,0,-.064*(1-flick))
   const level=w.pov?1.362:1.183
   const y=level+(1.039-level)*load+.221*flick
   grasp.place(cup,-.172-.051*load+.071*flick,y,.39-.069*load+(this.reach-.321)*flick,.041,false,0,true,open)
   if(r>=0){
    this.source.copy(cup.position)
    root.localToWorld(this.source)
    const d=Math.hypot(this.bin.x-this.source.x,this.bin.z-this.source.z)
    this.speed=.194+.756*d
    this.flight=(this.speed+Math.sqrt(this.speed**2+2*gravity*Math.max(.01,this.source.y-this.bin.y)))/gravity
   }
  }
  if(this.flight){
   const wrist=grasp.target.set(-.207-.069*(1-ease),1.26-.294*(1-ease)+.025*sin(17*r),this.reach-.068-.15*(1-ease))
   player.reach(b.RUpperArm,b.RForearm,b.RHand,-1,root.localToWorld(wrist),ease,0,.089,.39)
   player.wrist(-1,.126,.19-.48*smooth(r,.016,.186),.977,ease,.36*(1-open)+.038,.14)
   const fraction=r/this.flight
   cup.position.lerpVectors(this.source,this.bin,Math.min(1.09,fraction))
   cup.position.y=this.source.y+this.speed*r-gravity*r*r*.5
   cup.rotation.x=.107+fraction*(w.c.sips?.15:.991)
   cup.rotation.z=.219*fraction
   if(cup.position.y<.578){
    if(!this.landed)sound('paperCup')
    this.landed=true;cup.visible=false
   }
   root.worldToLocal(cup.position)
  }
  cup.fill(w.c.sips??2,0,0,w.c.brew)
 }
 view(w){
  const a=this.angle,t=this.time
  const lens=smooth(t,.028,.402)*(1-smooth(t,.923,discardTime))
  const aim=this.bin.clone();aim.y+=.227-.114*smooth(t,.675,.975)
  if(w.pov){
   // Move the eye forward when leaning over a nearby opening. The edge of
   // the first-person sleeve then stays behind the near plane.
   cam.position.x+=.211*lens*sin(a)
   cam.position.z+=.211*lens*cos(a)
  }else{
   const eye=w.player.root.position.clone()
   const x=-1.089,z=-.729
   eye.x+=x*cos(a)+z*sin(a);eye.z+=z*cos(a)-x*sin(a);eye.y+=1.674
   if(w.paths.hits(eye.x,eye.z,.21,true))return
   cam.position.lerp(eye,lens)
  }
  aim.sub(cam.position).normalize()
  cam.lookAt(cam.position.clone().add(V(0,0,-1).applyQuaternion(cam.quaternion).lerp(aim,lens)))
 }
}
