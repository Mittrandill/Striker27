import {flight} from './football.js'
import {deflect,netContact} from './ball-physics.js'
import {advanceSave,commit,keeperContact,canCatch} from './keeper.js'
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
export const radius=.12
export const barrier={distance:9.15,height:1.92,half:1.22}
export const freeDistance=goal.line+blocks.drill.z-blocks.freeKick.z
// Three successive changes of pace. Holding sprint for the whole set
// finishes the distance but earns little credit for staying in formation.
export class PaceRun{
 constructor(){
  this.elapsed=this.distance=this.pack=this.speed=this.inZone=this.tries=0
  this.done=false
 }
 get target(){return [3.25,5.5,3.9][Math.min(this.tries,2)]}
 get score(){return Math.min(5,Math.round(6*this.inZone/12))}
 step(dt,drive){
  if(this.done||!drive&&!this.elapsed)return
  while(dt>1e-8&&!this.done){
   const d=Math.min(dt,1/120)
   dt-=d
   this.speed+=((drive?6.25:2.2)-this.speed)*(1-Math.exp(-d*1.6))
   if(Math.abs(this.speed-this.target)<.82)this.inZone+=d
   this.distance+=this.speed*d;this.pack+=this.target*d
   this.elapsed+=d
   this.tries=Math.min(3,Math.floor((this.elapsed+1e-7)/4))
   this.done=this.tries===3
  }
 }
}
const windupTime=.19
const {abs,hypot,min,max}=Math
const dry={windX:0,windZ:0,roll:1,traction:1,bounce:1,skid:.93}
const styles=['Normal','Plase','Yerden']
// The simulation is in match coordinates. The view rotates the pitch
// a quarter turn, so screen-right is -X and downfield is +Z.
export class Finishing {
 constructor(accuracy,freeKick=false,team=false,pitch=dry){
  this.freeKick=freeKick;this.line=freeKick?freeDistance:goal.line
  this.team=team;this.pitch=pitch;this.style=freeKick?1:0
  this.accuracy=clamp(accuracy,1,100)
  this.goalie={x:0,z:52.04,vx:0,vz:0,dir:-1}
  this.t=this.goals=this.tries=0
  this.spin=this.roll=0
  this.reset()
 }
 get x(){return this.ball.z-52.5+this.line}
 get z(){return -this.ball.x}
 get y(){return this.ball.y}
 get keeper(){return -this.goalie.x}
 get label(){return styles[this.style]}
 get targetHeight(){return this.style===2?.19+.19*this.power:radius+.2+this.power**2*(this.style?2.75:3.01)}
 get approach(){return this.flying?1-this.windup/windupTime:0}
 get angle(){return -Math.atan2(this.aim,this.line)}
 turn(delta){if(!this.flying&&!this.done)this.aim=clamp(this.aim+delta,-4.21,4.21)}
 changeStyle(){if(!this.flying&&!this.queued)this.style=(this.style+1)%3}
 reset(){
  this.feed=this.team?.83:0
  this.side=this.tries%2?-1:1
  this.message='';this.aim=this.power=0
  this.hold=this.flying=this.queued=this.firstTime=this.caught=this.post=false
  this.cooldown=this.elapsed=this.windup=this.control=this.speed=0
  this.net=null
  this.ball={pitch:this.pitch,x:this.team?this.side*4.14:0,y:radius,z:52.5-this.line+(this.team?2.6:0),vx:0,vy:0,vz:0,spin:0}
  this.match={ball:this.ball,pitch:this.pitch,clock:0,goalSide:1,shot:true,act(){}}
  this.goalie.save=null;this.goalie.z=52.04
 }
 shoot(down){
  if(this.flying||this.queued||this.done)return
  if(down){this.hold=true;return}
  if(!this.hold)return
  this.hold=false
  if(this.feed>0)this.queued=true
  else this.prepare()
  return true
 }
 prepare(){
  this.flying=true;this.firstTime=this.queued;this.queued=false
  this.windup=this.firstTime?min(this.feed,windupTime):windupTime
 }
 strike(){
  const b=this.ball,p=this.power,placed=this.style===1,driven=this.style===2
  const error=(100-this.accuracy)*.018*(placed?.61:1)*(this.firstTime?1.43:1)
  const aim=this.aim+(Math.random()-.5)*error
  const pace=(driven?20+13*p:placed?17+11*p:18+15*p)*(1+(this.accuracy-63)*.002)
  const spin=placed?-clamp(aim/1.12,-1,1)*.47:0
  const dip=driven?2.9:placed?.21:.81*p
  const bend=spin*min(this.line/pace,1.3)*this.line*.44
  const angle=Math.atan2(-aim+bend,this.line)
  b.vz=pace*Math.cos(angle);b.vx=pace*Math.sin(angle)
  const time=this.line/b.vz*(1+.5*(.036+.004*pace)*this.line/b.vz)
  b.vy=driven?.55+p*1.31:(this.targetHeight-radius)/time+.5*(9.81+dip)*time
  b.spin=spin;b.dip=dip;b.rollSpeed=pace*(driven?.48:placed?.09:.23)
  this.speed=Math.round(3.6*hypot(pace,b.vy))
  this.goalie.vx=0
 }
 serve(dt){
  const b=this.ball
  if(this.feed<=.62+1e-7){
   if(!b.vz){
    // Tune the server's pace on a copy of the ball. The final few
    // centimetres of the pass must reach the boot on snow and wet turf.
    const length=hypot(this.x,this.z)
    let speed=length/this.feed+1.6*this.pitch.roll
    for(let i=0;i<3;i++){
     const trial={...b,x:0,z:0,vz:speed,rollSpeed:speed*.66}
     flight(trial,this.feed,true)
     speed+=(length-trial.z)/this.feed
    }
    b.vz=-speed*this.x/length;b.vx=-speed*b.x/length
    b.rollSpeed=speed*.66
   }
   flight(b,dt,true)
  }
  this.feed=max(0,this.feed-dt)
  if(this.queued&&this.feed<=windupTime)this.prepare()
  if(this.flying)this.windup=this.feed
  if(this.feed<1e-7){
   this.feed=this.windup=0
   b.x=b.vx=b.vz=0;b.z=52.5-this.line
   if(this.flying)this.strike()
   else this.control=.25
  }
 }
 result(message){
  this.tries++;this.cooldown=1.18;this.message=message
  if(message==='Gol!')this.goals++
  return message
 }
 advance(dt){
  const m=this.match,p=this.goalie,b=this.ball
  this.elapsed+=dt;m.clock=this.elapsed
  if(!this.cooldown&&!p.save&&this.elapsed>.152&&b.vz>1){
   const arrival=(p.z-.43-b.z)/b.vz
   if(arrival>.04&&arrival<.356)commit(m,p,arrival)
  }
  if(p.save)advanceSave(m,p,dt)
  if(this.caught){
   const f=1-Math.exp(-dt*7)
   b.x+=(p.x-b.x)*f;b.y+=(1.16-b.y)*f;b.z+=(p.z-.4-b.z)*f
   return
  }
  const last=this.x
  const frame=flight(b,dt,true)
  if(this.cooldown){
   if(this.message==='Gol!'){
    netContact(m,dt)
    if(m.netImpact)this.net={age:this.elapsed-m.netImpact.time,z:-m.netImpact.x,y:m.netImpact.y}
   }else if(b.z>52.5+goal.backstop-radius&&b.vz>0){
    b.vz*=-.16;b.vy*=.51;b.vx*=.32
   }
   return
  }
  if(this.freeKick&&last<barrier.distance&&this.x>=barrier.distance&&
     abs(this.z)<barrier.half+radius&&this.y<barrier.height+radius){
   b.vz*=-.24;b.vy=1.1;b.vx*=.47
   return this.result('Baraj!')
  }
  if(keeperContact(p,b)){
   if(!p.save&&b.y>.57&&canCatch(m,p)){
    this.caught=true;b.vx=b.vy=b.vz=0
   }else deflect(b,p,true)
   return this.result('Kurtarış!')
  }
  this.post||=frame
  if(b.z>=52.5+radius){
   if(abs(b.x)<goal.half&&b.y<goal.bar)return this.result('Gol!')
   return this.result(this.post?'Direk!':'Dışarı!')
  }
  if(b.vz<.1||this.elapsed>1.82)return this.result(this.post?'Direk!':'Dışarı!')
 }
 step(dt,steer=0){
  let event
  while(dt>1e-8&&!this.done){
   const d=min(dt,1/120,this.feed>.6200001?this.feed-.62:this.feed||this.windup||dt)
   dt-=d;this.t+=d
   const x=this.x,z=this.z
   if(!this.flying){
    const p=this.goalie,mark=.49*Math.sin(this.t*1.76)
    p.vx=clamp((mark-p.x)/d,-1.9,1.9);p.x+=d*p.vx
    this.turn(steer*d*5.8)
    if(this.hold)this.power=min(1,this.power+1.13*d)
   }
   this.control=max(0,this.control-d)
   if(this.feed)this.serve(d)
   else if(this.windup){
    this.windup-=d
    if(this.windup<1e-7){this.windup=0;this.strike()}
   }else if(this.flying){
    const waiting=this.cooldown>0
    event=this.advance(d)||event
    if(waiting&&(this.cooldown-=d)<=0){
     if(this.tries===5)this.done=true
     else this.reset()
     continue
    }
   }
   this.roll-=(this.x-x)/radius;this.spin+=(this.z-z)/radius
  }
  return event
 }
}
