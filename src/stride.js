import {Euler,Quaternion,Vector3} from 'three'

const {sin,cos,PI,abs,min,max,sqrt,hypot}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=t=>max(0,min(1,t))
function curve(a,b,x){
 const t=clamp((x-a)/(b-a))
 return t*t*(3-2*t)
}

// All stages use seconds, shared by locomotion, shadow, sound and camera.
const load=.124,flight=.632,recovery=.186
export const jumpDuration=load+flight+recovery
export function jumpAt(remaining){
 if(!(remaining>0))return null
 const elapsed=jumpDuration-remaining
 const air=clamp((elapsed-load)/flight)
 const height=4.905*flight*flight*air*(1-air)
 const tuck=sin(air*PI)
 const impact=elapsed-load-flight
 const bend=impact<0?curve(0,.084,elapsed)*(1-curve(.084,.16,elapsed)):
   curve(-.012,.054,impact)*(1-curve(.054,recovery,impact))
 return {air,height,tuck,bend,weight:curve(0,.095,elapsed)*(1-curve(.045,recovery,impact))}
}
export function strideRate(speed,scale,female){
 const velocity=speed/scale
 const run=curve(1.72,2.61,velocity)
 const walk=velocity/(female?1.456:1.215)
 const rate=mix(walk,min(2.22,1.021+.151*velocity),run)
 return {rate,run,sprint:curve(2.45,6.74,velocity),length:velocity/max(rate,.01)}
}

// Coordinates below are actor-relative with +Z forward. This avoids tying
// the motion to a character's world orientation or a particular rig scale.
export function movement(root,actor,bones,aim){
 const position=new Vector3(),rotation=new Quaternion(),delta=new Quaternion(),euler=new Euler()
 const hip=bones.Pelvis
 const limbs=['L','R'].map((prefix,i)=>{
  const [thigh,shin,foot,toe,arm,fore,palm]=['Thigh','Calf','Foot','Toe0','UpperArm','Forearm','Hand'].map(n=>bones[prefix+n])
  return {thigh,shin,foot,toe,arm,fore,palm,sign:i?-1:1,a:shin.position.length(),b:foot.position.length()}
 })
 function point(b){
  position.set(0,0,0)
  for(;b&&b!==root;b=b.parent)position.applyQuaternion(b.quaternion).add(b.position)
  return position
 }
 function tilt(b,x,y,z){
  rotation.identity()
  for(let p=b.parent;p&&p!==root;p=p.parent)rotation.premultiply(p.quaternion)
  delta.setFromEuler(euler.set(x,y,z,'YXZ'))
  delta.multiply(rotation).premultiply(rotation.invert())
  b.quaternion.premultiply(delta)
 }
 // Solve the two-link chain with the knee pole pointing forward. Only
 // joint angles change, so the mesh keeps its own femur and shin lengths.
 function plant(l,x,y,z,pitch,weight){
  const {thigh,shin,foot,toe,a,b,sign}=l
  const h=point(thigh)
  x-=h.x;y-=h.y;z-=h.z
  const distance=max(.001,hypot(x,y,z)),reach=min(distance,a+b-.0001)
  const along=(a*a-b*b+reach*reach)/(2*reach)
  const bend=sqrt(max(0,a*a-along*along))/max(.001,hypot(y,z))
  const k=along/distance
  const kx=x*k,ky=y*k+z*bend,kz=z*k-y*bend
  aim(thigh,shin,kx,ky,kz,weight)
  aim(shin,foot,x-kx,y-ky,z-kz,weight)
  if(toe)aim(foot,toe,sign*.082,sin(pitch-.625),cos(pitch-.625),weight)
 }
 function arms(l,angle,elbow,weight,out=.145){
  aim(l.arm,l.fore,l.sign*out,-cos(angle),sin(angle),weight)
  aim(l.fore,l.palm,-l.sign*.145,-cos(angle+elbow),sin(angle+elbow),weight)
 }
 function running(phase,stride,strength,fast,turn){
  const support=min(.411,.855/max(stride,.1)),step=(phase%.5)*2
  const split=min(.78,support*1.35+.168)
  const compress=sin(PI*clamp(step/split)),float=sin(PI*clamp((step-split)/(1-split)))
  const hipHeight=limbs[0].a+limbs[0].b+.004-.062*compress+.066*float
  actor.position.y=(hipHeight-point(hip).y)*strength
  const swing=2*PI*(phase-support*.47)
  const bank=turn*.145*strength
  tilt(bones.Spine1,(.125+.146*fast)*strength,.153*sin(swing)*strength,-bank+.039*cos(swing)*strength)
  tilt(bones.Head,-.109*strength,-.091*sin(swing)*strength+turn*.142,bank*.43)
  for(const l of limbs){
   const u=(phase+(l.sign<0?.5:0))%1
   const span=stride*support
   let x=l.sign*(.079+.019*fast),y=.103,z=span*(.46-u/support),pitch=0
   if(u<support){
    // Toe roll begins in the final third of ground contact.
    const toeOff=curve(.61,1,u/support)
    y+=.068*toeOff;pitch=-.692*toeOff
   }else{
    const f=(u-support)/(1-support)
    // Heel recovery, forward knee drive, then extend before touchdown.
    const drive=curve(.115,.877,f)
    const back=sin(PI*clamp(f/.53)),extension=sin(PI*clamp((f-.52)/.48))
    z=span*(-.54+drive)-(.203+.132*fast)*back+.096*extension
    y+=.068*(1-curve(.38,.93,f))+(.245+.19*fast)*sin(PI*f)**2+.09*back
    pitch=-.692*(1-curve(.12,.83,f))-.384*back+.117*extension
   }
   plant(l,x,y,z,pitch,strength)
   const pendulum=sin(2*PI*(u-support*.27))
   arms(l,-.21+(.702+.253*fast)*pendulum,1.27+.187*pendulum+.095*fast,strength)
  }
 }
 function jump(state,speed,lead){
  const {air,tuck,bend,weight}=state
  const drive=clamp(speed/3),rise=curve(0,.41,air)*(1-curve(.51,1,air))
  // Compress into the legs while the feet remain planted.
  const hipHeight=limbs[0].a+limbs[0].b+.072-.167*bend-.043*tuck
  actor.position.y+=weight*(hipHeight-point(hip).y)
  tilt(bones.Spine1,.298*bend+.137*tuck,.087*tuck*lead,0)
  tilt(bones.Head,-.157*bend-.132*tuck,0,0)
  for(const l of limbs){
   const front=l.sign===lead
   const lift=tuck*(.174+(front?.119:-.081)*drive)
   const fore=(front?.255:-.351)*drive*tuck
   plant(l,l.sign*(.122-.043*drive),.103+lift,-.024-.135*tuck+fore,-tuck*(front?.28:.72),weight)
   const a=-.61*bend+.908*rise+tuck*(front?-.91:.95)*drive
   arms(l,a,.46+.78*tuck,weight,.25+.33*tuck)
  }
 }
 return {running,jump,tilt}
}
