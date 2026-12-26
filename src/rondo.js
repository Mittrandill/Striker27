import {clamp} from './data.js'
import {flight} from './football.js'
import {blocks} from './training.js'

const {abs,cos,hypot,min,max,sign,sin}=Math
const windup=.185,settle=.345
const station=(side,x,z)=>({side,x,z,vx:0,vz:0,steps:0})
function move(p,x,z,speed,dt){
 const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz)
 const rate=min(speed/max(d,.001),1/dt)
 p.vx=dx*rate;p.vz=dz*rate
 p.x+=dt*p.vx;p.z+=dt*p.vz
 p.steps+=min(speed*dt,d)
}
const openX=(p,t)=>p.side*(4.92+.83*sin(t*1.58+p.side*1.3))
const openZ=(p,t)=>-7.85+.74*cos(t*1.72+p.side*1.84)

// Player positions denote the foot receiving the ball. The camera faces
// upfield along -Z. A/D select the runners on screen, independent of yaw.
export class Rondo{
 constructor(passing,pitch){
  this.ball={pitch,x:0,y:.12,z:0,vx:0,vy:0,vz:0,spin:0}
  this.skill=clamp(passing,1,99)
  this.runners=[station(-1,0,0),station(1,0,0)]
  for(const p of this.runners){p.x=openX(p,0);p.z=openZ(p,0)}
  this.marker=station(0,2.3,-3.67)
  this.x=this.z=this.spinX=this.spinZ=this.age=this.time=this.power=0
  this.tries=this.completed=0
  this.side=this.balance=-1;this.phase='ready'
  this.done=this.hold=false
  this.sounds=[]
 }
 get canPass(){return this.phase==='ready'||this.phase==='back'&&this.completed<blocks.rondo.goal&&!this.queued}
 get target(){return this.runners[this.side===1?1:0]}
 get score(){return max(0,5-this.tries+this.completed)}
 get message(){
  if(this.queued)return 'Tek pas'
  if(this.phase==='trap'||this.phase==='back')return this.receiver===this.marker?'Araya girdi':this.heavy?'Sert pas · Geç kontrol':'Pas yerinde'
  return this.phase==='finish'?'Seri tamam':''
 }
 select(side){
  if(this.canPass&&side)this.side=sign(side)
 }
 input(down,cancelled=false){
  if(!this.canPass)return
  if(down){this.hold=true;return}
  if(!this.hold)return
  this.hold=false
  if(cancelled){this.power=0;return}
  if(this.phase==='back'){this.queued=true;return}
  this.phase='plant';this.time=0
 }
 launch(back){
  this.phase=back?'back':'out'
  this.kicker=back?this.receiver:null
  this.contactTime=this.age
  this.time=0
  const b=this.ball,p=this.target
  const speed=back?13.6:7.55+.029*this.skill+this.power*10.65
  // Account for the first sliding metres and rolling resistance when
  // leading a run. Only the initial velocity is set here.
  const travel=hypot(p.x,p.z)/max(6,speed-2.24)
  this.x1=back?0:openX(p,this.age+travel)
  this.z1=back?0:openZ(p,this.age+travel)
  const dx=this.x1-this.x,dz=this.z1-this.z,d=hypot(dx,dz)
  this.duration=d/max(6,speed-2.24)
  b.vx=dx*speed/d;b.vz=dz*speed/d
  b.vy=back?0:max(0,this.power-.75)*5
  b.rollSpeed=speed*.57
  b.spin=back?0:this.side*(100-this.skill)*.0021
  this.sounds.push([back?'touch':'pass',back?.87:.55+.45*this.power,this.x*.09])
  if(back)this.power=0
 }
 trap(who){
  this.phase='trap';this.time=0;this.receiver=who
  this.tries++
  if(who!==this.marker)this.completed++
  const b=this.ball,speed=hypot(b.vx,b.vz)
  this.heavy=speed>12.7&&who!==this.marker
  this.settle=settle+(this.heavy?.26:0)
  // The first touch takes most of the pace off the ball. The recipient
  // steps onto the loose ball before swinging through the return.
  const keep=this.heavy?.143:.072
  b.vx*=keep;b.vz*=keep;b.vy=b.spin=0;b.rollSpeed=speed*keep
  this.sounds.push(['control',.81,this.x*.09])
 }
 roll(d){
  const b=this.ball
  flight(b,d,true)
  this.spinX+=(b.z-this.z)/.12
  this.spinZ-=(b.x-this.x)/.12
  this.x=b.x;this.z=b.z
 }
 step(dt){
  while(dt>1e-8&&!this.done){
   const d=min(1/120,dt)
   dt-=d
   // Changing feet takes a sidestep. A quick release queues the pass
   // until the support foot is across, even at a low update rate.
   if(this.balance!==this.side){
    this.balance+=clamp(this.side-this.balance,-d*5.25,d*5.25)
    if(this.phase==='plant')this.time=-d
   }
   this.age+=d;this.time+=d
   const {phase,age,time,marker}=this
   const trapping=phase==='trap'
   for(const p of this.runners){
    if(trapping&&this.receiver===p)move(p,this.x,this.z,3.8,d)
    else if(phase==='out'&&p===this.target){
     const b=this.ball,lead=clamp((this.z1-b.z)/min(-.1,b.vz),0,.25)
     move(p,time<this.duration*.66?this.x1:b.x+b.vx*lead,time<this.duration*.66?this.z1:b.z+b.vz*lead,4.52,d)
    }
    else move(p,openX(p,age),openZ(p,age),1.95,d)
   }
   // Patrol the triangle. The defender reads the ball only after a
   // reaction interval. Interceptions use actual separation every step.
   if(trapping&&this.receiver===marker)move(marker,this.x,this.z,4.8,d)
   else if(phase==='out'&&time>.135){
    const b=this.ball
    const z=min(-3.68,b.z),lead=max(0,(z-b.z)/min(-.01,b.vz))
    move(marker,b.x+lead*b.vx,z,4.07,d)
   }else if(phase==='plant'||phase==='out'){
    move(marker,marker.x+marker.vx*.1,-3.68,.74,d)
   }else{
    const offset=2.59*cos(age*.93+.18)
    move(marker,offset,-3.74+.35*sin(age*2.67),3.13,d)
   }
   if(this.hold)this.power=min(1,this.power+d*1.59)
   if(phase==='plant'){
    if(time>=windup)this.launch(false)
   }else if(phase==='trap'){
    this.roll(d)
    if(time>=this.settle+windup)this.launch(true)
   }else if(phase==='out'||phase==='back'){
    this.roll(d)
    const b=this.ball
    if(phase==='out'){
     const reach=(p,r)=>hypot(p.x-b.x,p.z-b.z)<r
     if(reach(marker,.48))this.trap(marker)
     else if(reach(this.target,.31))this.trap(this.target)
    }else if(hypot(b.x,b.z)<.094||b.z>=0){
     this.phase=this.completed>=blocks.rondo.goal?'finish':'ready'
     this.time=0
     b.x=b.z=this.x=this.z=b.vx=b.vz=0
     if(this.queued){
      this.queued=false
      if(this.balance===this.side)this.launch(false)
      else this.phase='plant'
     }else this.sounds.push(['control',.67,0])
    }
   }else if(phase==='finish'&&time>=.56)this.done=true
  }
 }
 // Phase data for the planted foot, inside-foot strike and follow-through.
 pose(p){
  const hero=!p,returning=this.receiver===p
  const kicking=hero?this.phase==='plant':returning&&this.phase==='trap'&&this.time>this.settle
  const contact=this.kicker===(hero?null:p)
  const trap=hero?(this.phase==='ready'||this.phase==='finish')&&this.tries:returning&&this.phase==='trap'
  const load=hero?this.power*.49*max(0,1-abs(this.balance-this.side)):0
  const instant=hero&&this.queued?clamp(1-hypot(this.x,this.z)/1.82,0,1):0
  const swing=kicking?clamp((this.time-(hero?0:this.settle))/windup,0,1):instant
  const through=contact?max(0,1-(this.age-this.contactTime)/.45):0
  const receive=trap?max(0,1-this.time/.29):0
  return {load:hero&&(this.phase==='ready'||kicking)?load:0,swing,through,receive}
 }
}
