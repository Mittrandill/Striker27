import {clamp} from './data.js'

// Metres, in the shooter's frame. Positive x is towards the goal and positive z is right.
export const goal={line:11,half:3.66,bar:2.44,depth:2.1,backstop:6.06}
export const radius=.11
export class Finishing {
 constructor(accuracy){
  this.accuracy=accuracy
  this.t=0;this.goals=0;this.tries=0;this.keeper=0;this.reset()
 }
 reset(){
  this.message='';this.aim=0;this.power=0;this.hold=false;this.flying=false
  this.x=0;this.y=radius;this.z=0;this.cooldown=0;this.elapsed=0;this.net=null
 }
 get targetHeight(){return radius+.26+this.power*this.power*2.7}
 shoot(down){
  if(this.flying||this.cooldown>0||this.done)return
  if(down){this.hold=true;return}
  if(!this.hold)return
  this.hold=false;this.flying=true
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
  this.keeper=2.06*Math.sin(this.t*2.2+this.tries*.87)
  if(!this.flying){
   this.aim=clamp(this.aim+steer*dt*5.8,-4.21,4.21)
   if(this.hold)this.power=Math.min(1,this.power+1.13*dt)
   return
  }
  const d=Math.min(dt,(goal.line-this.x)/this.vx)
  this.elapsed+=d
  this.x+=d*this.vx;this.z+=d*this.vz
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
