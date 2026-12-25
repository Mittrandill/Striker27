import {clamp} from './data.js'
import {blocks} from './training.js'

// Positions are local to the cone course. Positive distance runs north.
export const gates=Array.from({length:blocks.slalom.goal},(_,i)=>({
 x:(i%2?-1:1)*(i===5?.85:1.43),distance:(i+1)*4.55,width:2.44-i*.069
}))
export class Slalom{
 constructor(){
  this.x=this.distance=this.lateral=this.speed=this.elapsed=this.tries=this.errors=0
  this.side=1;this.touch=0;this.ready=this.done=this.blocked=false
 }
 get score(){return Math.max(0,5-this.errors-+(this.elapsed>15)-+(this.elapsed>24))}
 get target(){return gates[this.tries]}
 step(dt,steer,advance){
  if(this.done)return
  const last=this.tries
  this.ready||=!!(advance||steer)
  while(dt>1e-7&&!this.done){
   const d=Math.min(dt,1/120)
   dt-=d
   if(this.ready)this.elapsed+=d
   const gate=this.target
   this.lateral+=(steer*4.27-this.lateral)*(1-Math.exp(-d*10))
   this.x=clamp(this.x+d*this.lateral,-4,4)
   // Take a fresh touch every few strides, letting the ball roll between
   // contacts. At a missed gate, cushion it and allow a lateral recovery.
   this.touch-=d
   if(advance&&this.touch<=0){
    this.side*=-1;this.touch=.375
    this.speed=Math.min(this.speed+2.12,5.65)
   }
   this.speed*=Math.exp(-d*(advance?.87:4.8))
   const off=Math.abs(this.x-gate.x)>gate.width*.5-.18
   const near=gate.distance-this.distance
   if(off&&near<1.17)this.speed=Math.min(this.speed,Math.max(0,(near-.47)*7))
   if(off&&near<.54&&!this.blocked){this.errors++;this.blocked=true}
   if(!off)this.blocked=false
   this.distance+=this.speed*d
   if(this.distance>=gate.distance){
    this.tries++
    this.done=this.tries===gates.length
   }
  }
  return this.tries>last
 }
}

// Metres, in the shooter's frame. Positive x is towards the goal and positive z is right.
export const goal={line:11,half:3.66,bar:2.44,depth:2.1,backstop:6.06}
export const radius=.11
const windupTime=.19
export class Finishing {
 constructor(accuracy){
  this.accuracy=accuracy
  this.t=0;this.goals=0;this.tries=0;this.keeper=0;this.reset()
 }
 reset(){
  this.message='';this.aim=0;this.power=0;this.hold=false;this.flying=false
  this.x=0;this.y=radius;this.z=0;this.cooldown=0;this.elapsed=0;this.net=null;this.windup=0
 }
 get targetHeight(){return radius+.26+this.power*this.power*2.7}
 get approach(){return this.flying?1-this.windup/windupTime:0}
 get angle(){return -Math.atan2(this.aim,goal.line)}
 shoot(down){
  if(this.flying||this.cooldown>0||this.done)return
  if(down){this.hold=true;return}
  if(!this.hold)return
  this.hold=false;this.flying=true;this.windup=windupTime
  this.vx=13+this.power*13
  const duration=goal.line/this.vx
  this.vy=(this.targetHeight-radius+4.905*duration*duration)/duration
  this.vz=(this.aim+(Math.random()-.5)*(100-this.accuracy)*.017)/duration
  return true
 }
 // Keep the ball in motion during feedback. Short substeps resolve the net even
 // when the shot crosses it in a single frame. The rebound is deliberately soft.
 rebound(dt){
  while(dt>0){
   const d=Math.min(dt,1/120)
   dt-=d
   this.x+=d*this.vx;this.z+=d*this.vz
   this.y+=d*(this.vy-4.905*d);this.vy-=9.81*d
   if(this.y<radius){
    this.y=radius;this.vy=-this.vy*.42
    this.vx*=.91;this.vz*=.91
   }
   if(this.x>goal.line+goal.backstop-radius&&this.vx>0){
    this.x=goal.line+goal.backstop-radius
    this.vx*=-.16;this.vy*=.51;this.vz*=.32
   }
   if(this.message!=='Gol!')continue
   if(this.net)this.net.age+=d
   if(this.x>=goal.line+goal.depth-radius&&!this.net){
    this.net={age:0,z:this.z,y:this.y}
    this.x=goal.line+goal.depth-radius
    this.vx*=-.11;this.vy*=.43;this.vz*=.21
   }
   if(this.y>goal.bar-radius){this.y=goal.bar-radius;this.vy=-Math.abs(this.vy)*.34}
   if(Math.abs(this.z)>goal.half-radius){
    this.z=Math.sign(this.z)*(goal.half-radius);this.vz*=-.26
   }
  }
 }
 step(dt,steer){
  if(this.done)return
  this.t+=dt
  if(this.cooldown>0){
   this.rebound(dt)
   this.cooldown-=dt
   if(this.cooldown<=0){
    if(this.tries===5)this.done=true
    else this.reset()
   }
   return
  }
  if(!this.flying){
   // A short shuffle across the line. Don't reset the keeper's position
   // abruptly between shots or anticipate the aim before foot contact.
   const mark=1.38*Math.sin(this.t*1.62)
   this.keeper+=clamp(mark-this.keeper,-dt*2.18,dt*2.18)
   this.aim=clamp(this.aim+steer*dt*5.8,-4.21,4.21)
   if(this.hold)this.power=Math.min(1,this.power+1.13*dt)
   return
  }
  if(this.windup>0){
   const step=Math.min(dt,this.windup)
   this.windup-=step;dt-=step
   if(dt<=0)return
  }
  const d=Math.min(dt,(goal.line-this.x)/this.vx)
  this.elapsed+=d
  this.x+=d*this.vx;this.z+=d*this.vz
  const reach=2.8*clamp(this.elapsed-.18,0,d)
  this.keeper+=clamp(clamp(this.z,-2.06,2.06)-this.keeper,-reach,reach)
  this.y+=d*(this.vy-4.905*d);this.vy-=9.81*d
  if(this.x>=goal.line-.001){
   this.tries++;this.cooldown=1.04
   if(Math.abs(this.z)>goal.half-radius||this.y>goal.bar-radius){
    this.message='Dışarı!'
    // The posts and the crossbar have a 12 cm diameter.
    if(Math.abs(this.z)<goal.half+.12+radius&&this.y<goal.bar+.12+radius){
     this.vx*=-.55;this.vy*=.6
    }
   }else if(Math.abs(this.z-this.keeper)<.82&&this.y<2.06){
    this.message='Kurtarış!';this.vx*=-.27;this.vy=1.25
   }else{
    this.goals++;this.message='Gol!'
   }
   return this.message
  }
 }
}
