import {failure,damage,runEngine} from './maintenance.js'
import {centreGate,bayCentre,cityLift} from './civic-sites.js'
import {playerBay} from './motor-pool.js'
import {spec} from './car-specs.js'
const {abs,min,max,sin,cos,exp,tan}=Math
const gears=[0,535,330,224,164]
export const garage={x:playerBay.x,z:playerBay.z,yaw:playerBay.yaw}
export function alignStarter(c){
 const p=c.car
 // B3 is a logical space. An old stored car follows the lift, including its trunk.
 if(p?.store==='B3')Object.assign(p,bayCentre,{yaw:cityLift.yaw})
 if(!c.driving&&p&&p.x===15&&p.z===5.05&&abs(p.yaw-Math.PI-.155)<1e-7)Object.assign(p,garage)
}
export function carPoint(p,forward,right){
 const a=cos(p.yaw),b=sin(p.yaw)
 return {x:p.x+a*forward+b*right,z:p.z-b*forward+a*right}
}
export function carDestination(c){
 if(c.car?.store)return ['car','Arabam · Vine B3',centreGate.x,centreGate.z]
 const {x,z}=carPoint(c.car||garage,.38,1.52)
 return ['car','Arabam · '+spec(c.car).name,x,z]
}
export function relative(p,x,z){
 const u=x-p.x,v=z-p.z
 return [cos(p.yaw)*u-sin(p.yaw)*v,sin(p.yaw)*u+cos(p.yaw)*v]
}
export function parkedWalls(p){
 const {length,width}=spec(p),a=length*.177,b=width*.495
 return [a-length/2,0,length/2-a].map(d=>{
  const {x,z}=carPoint(p,d,0)
  return [x,z,a*abs(cos(p.yaw))+b*abs(sin(p.yaw)),a*abs(sin(p.yaw))+b*abs(cos(p.yaw)),false]
 })
}
// Separate simulation state from the persistent parked transform.
export class Drive{
 speed=0
 slip=0
 spin=0
 impactDelay=0
 steer=0
 braking=false
 signal=''
 flash=false
 phase=0
 sweep=0
 wipers=0
 accumulator=0
 gear=1
 rpm=820
 shift=0
 load=0
 acceleration=0
 lateral=0
 revs(speed,step,throttle,running){
  this.shift=max(0,this.shift-step)
  this.load+=((throttle?1:0)-this.load)*(1-exp(-step*12))
  if(this.speed<=0)this.gear=1
  else if(!this.shift){
   const up=this.gear<4&&speed*gears[this.gear]>(throttle?4810:3900)
   const down=this.gear>1&&speed*gears[this.gear]<2070
   if(up||down){this.gear+=up?1:-1;this.shift=.19}
  }
  const revs=max(805+this.load*710,speed*gears[this.gear]+this.load*340)
  this.rpm+=((running?min(6850,revs):0)-this.rpm)*(1-exp(-step*13))
 }
 signalTo(side){
  this.signal=this.signal===side?'':side
  this.phase=0;this.turned=false;this.flash=!!this.signal
 }
 accessories(dt){
  this.phase=(this.phase+dt)%.78
  this.flash=!!this.signal&&this.phase<.39
  if(this.wipers||this.sweep){
   this.sweep+=dt*(this.wipers===2?1.65:.88)
   if(this.sweep>=1)this.sweep=this.wipers?this.sweep%1:0
  }
 }
 advance(p,dt,keys,grip,wet,blocked,manual=0){
  const gas=Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown))
  const turn=Number(!!(keys.KeyA||keys.ArrowLeft))-Number(!!(keys.KeyD||keys.ArrowRight))
  const step=1/120
  this.accumulator+=dt
  while(this.accumulator+1e-10>=step){
   this.accumulator-=step
   const tyres=p.health?.tyres??100
   const brake=grip.brake*(1-wet*.19)*(.59+.0041*tyres)
   this.impactDelay=max(0,this.impactDelay-step)
   const speed=abs(this.speed)
   const lock=(manual?.78:.62)/(1+speed*speed*.0055)
   this.steer+=(turn*lock-this.steer)*(1-exp(-step*(turn?7.4:10)))
   const pedal=manual?gas*manual:p.health&&failure(p)?0:gas
   const power=p.health?(.38+.0062*p.health.engine)*(.5+.005*tyres):1
   this.braking=!!keys.Space||gas*(manual||1)*this.speed<0
   const target=this.braking?0:manual?pedal*grip.car*(gas>0?1.55:1.04):pedal*grip.car*(pedal<0?5.6:21.5)*power
   const running=!manual&&(!p.health||!failure(p))
   this.revs(speed,step,pedal&&!this.braking,running)
   const drive=(pedal<0?3.95:6.35)*grip.car*power*(1-.52*min(1,speed/21.5))
   const pull=drive*(.47+.53*this.load)*(this.shift>.055?.32:1)
   const braking=(keys.Space?11.5:8.45)*brake
   const resistance=(running?1.45:1.14)+speed*speed*.0036+grip.loose*1.7
   const rate=this.braking?braking:manual?3.8:pedal?pull:resistance
   const previous=this.speed
   this.speed+=max(-rate*step,min(rate*step,target-this.speed))
   this.acceleration+=((this.speed-previous)/step-this.acceleration)*(1-exp(-step*8))
   // Limit the bicycle model by the lateral grip remaining under braking.
   const gripLimit=9.81*brake*(this.braking?.62:1)
   const requested=tan(this.steer)/spec(p).base*(1-.37*grip.slick-wet*.075)
   const curvature=manual?requested:requested*min(1,gripLimit/max(.001,speed*speed*abs(requested)))
   this.lateral+=(curvature*speed*speed-this.lateral)*(1-exp(-step*8))
   this.slip*=exp(-step*8*brake)
   this.spin*=exp(-step*6*brake)
   if(abs(this.spin)<.01)this.spin=0
   if(abs(this.slip)<.008)this.slip=0
   if(p.health&&!manual)runEngine(p,step,abs(this.speed)*step,pedal?1:0)
   if(!this.speed&&!this.slip&&!this.spin)continue
   const distance=this.speed*step
   const rotation=distance*curvature
   // Turn about the rear axle and advance along the midpoint tangent.
   const next=p.yaw+rotation,mid=p.yaw+rotation/2,yaw=next+this.spin*step
   const x=p.x+distance*cos(mid)+1.32*(cos(next)-cos(p.yaw))+this.slip*step*sin(mid)
   const z=p.z-distance*sin(mid)-1.32*(sin(next)-sin(p.yaw))+this.slip*step*cos(mid)
   const hit=blocked(x,z,yaw)
   if(hit){
    this.braking=true
    if(manual||hit===true){this.speed=this.slip=this.spin=0;break}
    const lever=hit.lever||0
    const closing=max(0,-this.speed*hit.front-this.slip*hit.right-this.spin*lever+(hit.approach||0))
    const {length,width}=spec(p),inertia=(length*length+width*width)/12
    const impulse=closing*(hit.traffic?.76:1.08)/(1+lever*lever/inertia)
    const drag=1-min(.18,.14*closing/max(1,speed))
    this.speed=(this.speed+hit.front*impulse)*drag
    this.slip=max(-6,min(6,(this.slip+hit.right*impulse)*drag))
    this.spin=max(-1.7,min(1.7,this.spin+lever*impulse/inertia))
    if(abs(this.speed)<.33)this.speed=0
    if(!this.impactDelay&&p.health&&damage(p,hit.side,closing*(hit.traffic?.73:1),speed,hit.post)){
     this.impact={side:hit.side,speed:closing}
     this.impactDelay=.46
     if(hit.traffic)hit.traffic.speed*=.22
    }
    // Remove the inward velocity, retaining tangential travel along a wall.
    const push=hit.depth+.003
    const px=x+push*hit.nx,pz=z+push*hit.nz
    if(push<.22&&!blocked(px,pz,yaw)){p.x=px;p.z=pz;p.yaw=yaw}
    continue
   }
   p.x=x;p.z=z;p.yaw=yaw
   if(this.signal==='left'||this.signal==='right'){
    if(this.steer*(this.signal==='left'?1:-1)>.22)this.turned=true
    if(this.turned&&abs(this.steer)<.065)this.signalTo(this.signal)
   }
  }
  if(this.accumulator>=step)this.accumulator%=step
 }
}
