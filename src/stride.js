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

// One arm, sampled at equal intervals through a front-crawl cycle.
// Shoulder-to-elbow and elbow-to-wrist directions in swimmer space.
const stroke=[
 [.21,1,.17,  -.09,1,.31],    // hand entry
 [.29,.96,.24, -.19,.71,.74],
 [.48,.56,.56, -.44,-.04,.94], // catch
 [.44,-.46,.76, -.51,-.36,.82],
 [.26,-.92,.24, -.14,-.87,.43], // push past hip
 [.39,-.88,-.46, .16,-.91,.37],
 [.71,-.32,-.81, .39,.56,.78], // elbow leads the recovery
 [.56,.77,-.35, -.08,.88,.49]
]
function joint(i,t,k){
 const a=stroke[(i+7)%8][k],b=stroke[i][k],c=stroke[(i+1)%8][k],d=stroke[(i+2)%8][k]
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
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
 function walking(phase,stride,weight,turn,pace){
  const a=phase*2*PI,shift=sin(a+.29)
  // Retain the captured hip trajectory. Correct the planted ankle against
  // the distance travelled and roll through heel, sole and toe.
  actor.position.x+=.018*weight*shift
  tilt(bones.Spine1,(.024*pace+.013*cos(2*a))*weight,(.056*cos(a)+turn*.17)*weight,(-.029*shift-turn*.107)*weight)
  tilt(bones.Head,-.023*pace*weight,(-.037*cos(a)+turn*.15)*weight,.021*shift*weight)
  for(const l of limbs){
   const u=(phase+(l.sign<0?.5:0))%1
   const strike=1-curve(0,.123,u)+curve(.87,.99,u),push=curve(.31,.54,u)
   const support=(1-curve(.38,.62,u))+curve(.86,1,u)
   const time=u>.8?u-1:u
   const ankle=point(l.foot)
   if(support>.001)plant(l,ankle.x,.103+.012*strike+.072*push*(u<.8?1:0),
    stride*(.213-time),.152*strike-.65*push*(u<.8?1:0),weight*support*.72)
   const swing=-cos(2*PI*u+.31)
   arms(l,-.128+.364*swing,.334+.122*swing+.086*pace,weight*.46,.17)
  }
 }
 function swimming(angle,drive,weight){
  const roll=sin(angle+.26)*drive
  const breath=curve(.4,.98,cos(angle-4.7))*drive
  tilt(bones.Spine1,(-.074-.118*drive)*weight,.42*roll*weight,.046*cos(angle)*weight)
  tilt(bones.Head,(-.164-.47*drive-.12*breath)*weight,(.78*breath-.37*roll)*weight,.16*breath*weight)
  for(const l of limbs){
   const {sign:s,arm,fore,palm,thigh,shin,foot,toe}=l
   const a=angle+(s<0?PI:0),cycle=a*4/PI,i=Math.floor(cycle)%8,f=cycle%1
   const reach=sin(a),scull=cos(a*2),kick=a*3
   // The stationary swimmer sweeps both palms and alternates knee lifts.
   aim(arm,fore,s*mix(.81+.15*scull,joint(i,f,0),drive),mix(-.33+.09*reach,joint(i,f,1),drive),
    mix(.37+.14*scull,joint(i,f,2),drive),weight)
   aim(fore,palm,s*mix(.18+.55*scull,joint(i,f,3),drive),mix(.19+.13*sin(2*a),joint(i,f,4),drive),
    mix(.83,joint(i,f,5),drive),weight)
   aim(thigh,shin,s*mix(.34+.14*reach,.087,drive),-1,mix(.47+.34*reach,.19*sin(kick),drive),weight)
   aim(shin,foot,s*mix(.19,.038,drive),-1,mix(-.29+.34*cos(a),-.14+.286*sin(kick-.81),drive),weight)
   if(toe)aim(foot,toe,s*.13,-1,mix(.57,.12+.126*sin(kick-1.22),drive),weight)
  }
 }
 function running(phase,stride,strength,fast,turn){
  const support=min(.411,.855/max(stride,.1)),step=(phase%.5)*2
  const split=min(.78,support*1.35+.168)
  const compress=sin(PI*clamp(step/split)),float=sin(PI*clamp((step-split)/(1-split)))
  const hipHeight=limbs[0].a+limbs[0].b+.004-.062*compress+.066*float
  actor.position.y+=(hipHeight-point(hip).y)*strength
  const swing=2*PI*(phase-support*.47)
  const bank=turn*.145*strength
  actor.position.x+=.021*sin(swing+1.39)*strength
  tilt(bones.Spine1,(.125+.146*fast+.042*compress)*strength,.185*sin(swing)*strength,-bank+.039*cos(swing)*strength)
  tilt(bones.Head,(-.111-.08*fast-.029*compress)*strength,(-.112*sin(swing)+turn*.142)*strength,bank*.43)
  for(const l of limbs){
   const u=(phase+(l.sign<0?.5:0))%1
   const span=stride*support
   let x=l.sign*(.079+.019*fast),y=.103,z=span*(.46-u/support),pitch=0
   if(u<support){
    // Toe roll begins in the final third of ground contact.
    const toeOff=curve(.61,1,u/support)
    const heel=1-curve(0,.19,u/support)
    y+=.068*toeOff+.008*heel;pitch=-.692*toeOff+.087*heel
   }else{
    const f=(u-support)/(1-support)
    // Heel recovery, forward knee drive, then extend before touchdown.
    const drive=curve(.115,.877,f)
    const back=sin(PI*clamp(f/.53)),extension=sin(PI*clamp((f-.52)/.48))
    z=span*(-.54+drive)-(.203+.132*fast)*back+.096*extension
    y+=.068*(1-curve(.38,.93,f))+(.245+.19*fast)*sin(PI*f)**2+.09*back
    pitch=-.692*(1-curve(.12,.83,f))-.384*back+.117*extension+.087*curve(.87,1,f)
   }
   plant(l,x,y,z,pitch,strength)
   const pendulum=sin(2*PI*(u-support*.27))
   const recoil=.112*cos(2*PI*(u-support*.27))
   arms(l,-.26+(.686+.23*fast)*pendulum,1.27+.194*pendulum+.095*fast-recoil,strength,.171+.057*fast)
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
 function cycle(angle){
  actor.position.y=1.041-point(hip).y
  for(const l of limbs){
   const side=l.sign
   plant(l,side*.133,.454+side*.17*cos(angle),-.021+side*.17*sin(angle),.027,1)
  }
 }
 function powder(phase,depth){
  // Bend forward against resistance and lift the swinging shoe to clear
  // the drift. Leave the loaded leg on its original contact point.
  tilt(bones.Spine1,depth*.146,0,0)
  for(const l of limbs){
   const t=(phase+(l.sign<0?.5:0))%1
   const lift=sin(PI*clamp((t-.43)/.57))**2
   if(lift<.004)continue
   const foot=point(l.foot)
   plant(l,foot.x,foot.y+.202*depth*lift,foot.z+.065*depth*lift,-.22*lift,1)
  }
 }
 function plantFoot(side,x,y,z,pitch,weight){
  plant(limbs[side>0?0:1],x,y,z,pitch,weight)
 }
 return {walking,running,swimming,jump,tilt,cycle,powder,plantFoot,point}
}
