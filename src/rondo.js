import {clamp} from './data.js'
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
 constructor(passing){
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
 get target(){return this.runners[this.side===1?1:0]}
 get score(){return max(0,5-this.tries+this.completed)}
 get message(){
  if(this.phase==='trap'||this.phase==='back')return this.receiver===this.marker?'Araya girdi':'Pas yerinde'
  return this.phase==='finish'?'Seri tamam':''
 }
 select(side){
  if(this.phase==='ready'&&side)this.side=sign(side)
 }
 input(down,cancelled=false){
  if(this.phase!=='ready')return
  if(down){this.hold=true;return}
  if(!this.hold)return
  this.hold=false
  if(cancelled){this.power=0;return}
  this.phase='plant';this.time=0
 }
 launch(back){
  this.phase=back?'back':'out'
  this.kicker=back?this.receiver:null
  this.contactTime=this.age
  this.time=0
  this.x0=this.x;this.z0=this.z
  if(back){
   this.x1=this.z1=0
   this.duration=hypot(this.x,this.z)/11.7
  }else{
   const p=this.target
   const speed=6.6+.036*this.skill+this.power*9.4
   // Lead the run by the flight time. The receiver must actually get
   // there. Slower passes give the defender longer to close the lane.
   const arrival=this.age+hypot(p.x,p.z)/speed
   this.x1=openX(p,arrival);this.z1=openZ(p,arrival)
   this.duration=hypot(this.x1,this.z1)/speed
  }
  this.sounds.push([back?'touch':'pass',back?.87:.55+.45*this.power,this.x0*.09])
 }
 trap(who){
  this.phase='trap';this.time=0;this.receiver=who
  this.tries++
  if(who!==this.marker)this.completed++
  this.sounds.push(['control',.81,this.x*.09])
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
    else if(phase==='out'&&p===this.target)move(p,this.x1,this.z1,2.8,d)
    else move(p,openX(p,age),openZ(p,age),1.95,d)
   }
   // Patrol the triangle. The defender reads the ball only after a
   // reaction interval. Interceptions use actual separation every step.
   if(trapping&&this.receiver===marker)move(marker,this.x,this.z,4.8,d)
   else if(phase==='out'&&time>.135){
    const z=-3.68
    move(marker,this.x1*z/this.z1,z,3.72,d)
   }else if(phase==='plant'||phase==='out'){
    move(marker,marker.x+marker.vx*.1,-3.68,.74,d)
   }else{
    const offset=2.59*cos(age*.93+.18)
    move(marker,offset,-3.74+.35*sin(age*2.67),3.13,d)
   }
   if(phase==='ready'){
    if(this.hold)this.power=min(1,this.power+d*1.59)
   }else if(phase==='plant'){
    if(time>=windup)this.launch(false)
   }else if(phase==='trap'){
    if(time>=settle+windup)this.launch(true)
   }else if(phase==='out'||phase==='back'){
    const u=min(1,time/this.duration),t=u+.133*u*(1-u)
    const prevX=this.x,prevZ=this.z
    this.x=this.x0+(this.x1-this.x0)*t
    this.z=this.z0+(this.z1-this.z0)*t
    this.spinX+=(this.z-prevZ)/.11
    this.spinZ-=(this.x-prevX)/.11
    if(phase==='out'){
     const dx=marker.x-this.x,dz=marker.z-this.z
     // Step onto the ball at its closest approach, not a boot length
     // before it reaches the defender.
     if(dx*this.x1+dz*this.z1<=0&&hypot(dx,dz)<.55)this.trap(marker)
     else if(u>=1)this.trap(this.target)
    }else if(u>=1){
     this.phase=this.completed>=blocks.rondo.goal?'finish':'ready'
     this.power=this.time=0
     this.sounds.push(['control',.67,0])
    }
   }else if(phase==='finish'&&time>=.56)this.done=true
  }
 }
 // Phase data for the planted foot, inside-foot strike and follow-through.
 pose(p){
  const hero=!p,returning=this.receiver===p
  const kicking=hero?this.phase==='plant':returning&&this.phase==='trap'&&this.time>settle
  const contact=this.kicker===(hero?null:p)
  const trap=hero?(this.phase==='ready'||this.phase==='finish')&&this.tries:returning&&this.phase==='trap'
  const load=hero?this.power*.49*max(0,1-abs(this.balance-this.side)):0
  const swing=kicking?min(1,(this.time-(hero?0:settle))/windup):0
  const through=contact?max(0,1-(this.age-this.contactTime)/.45):0
  const receive=trap?max(0,1-this.time/.29):0
  return {load:hero&&(this.phase==='ready'||kicking)?load:0,swing,through,receive}
 }
}
