import {clamp} from './data.js'

// In local coordinates x points at the goal and z runs across the goal mouth.
export class Finishing {
 constructor(accuracy){
  this.accuracy=accuracy
  this.t=0;this.goals=0;this.tries=0;this.keeper=0;this.reset()
 }
 reset(){
  this.message='';this.aim=0;this.power=0;this.hold=false;this.flying=false
  this.x=0;this.y=.145;this.z=0;this.cooldown=0;this.elapsed=0
 }
 shoot(down){
  if(this.flying||this.cooldown>0||this.done)return
  if(down){this.hold=true;return}
  if(!this.hold)return
  this.hold=false;this.flying=true
  this.vx=13+this.power*13
  const duration=11/this.vx
  this.vy=(this.power*this.power*2.7+.26+4.905*duration*duration)/duration
  this.vz=(this.aim+(Math.random()-.5)*(100-this.accuracy)*.017)/duration
  return true
 }
 step(dt,steer){
  if(this.done)return
  this.t+=dt
  if(this.cooldown>0){
   this.cooldown-=dt
   if(this.cooldown<=0){
    if(this.tries===5)this.done=true
    else this.reset()
   }
   return
  }
  this.keeper=1.49*Math.sin(this.t*2.2+this.tries*.87)
  if(!this.flying){
   this.aim=clamp(this.aim+steer*dt*4.4,-3.35,3.35)
   if(this.hold)this.power=Math.min(1,this.power+1.13*dt)
   return
  }
  const d=Math.min(dt,(11-this.x)/this.vx)
  this.elapsed+=d
  this.x+=d*this.vx;this.z+=d*this.vz
  this.y+=d*(this.vy-4.905*d);this.vy-=9.81*d
  if(this.x>10.999){
   this.tries++;this.cooldown=1.04
   if(Math.abs(this.z)>2.72||this.y>2.17)this.message='Dışarı!'
   else if(Math.abs(this.z-this.keeper)<.74&&this.y<1.99)this.message='Kurtarış!'
   else{this.goals++;this.message='Gol!'}
   return this.message
  }
 }
}
