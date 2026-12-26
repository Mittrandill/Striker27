import {Euler,Quaternion,Vector3,Matrix4} from 'three'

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
 const run=curve(1.65,2.48,velocity)
 const walk=velocity/(female?1.36:1.32)
 const rate=mix(walk,min(2.17,1.135+.124*velocity),run)
 return {rate,run,sprint:curve(2.45,6.74,velocity),length:velocity/max(rate,.01)}
}

// Ankle coordinates, from toe-off to the next landing. Use centred
// tangents through recovery, with ground velocity at both ends.
function arc(a,b,c,d,t){
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
}
const heel=[.18,.314,.428,.44,.37,.274,.187,.131,.11]
const kneeDrive=[0,.022,.102,.125,.119,.105,.06,.018,0]
const trail=[-.42,-.535,-.421,-.188,.013,.179,.3,.337,.26]
const push=[0,-.057,-.041,.018,.041,.055,.058,.038,0]
const pitch=[-.72,-.99,-1.08,-.97,-.78,-.48,-.21,.065,.086]
function path(keys,i,t,vector=0,scale=0,enter=0,leave=0){
 const a=keys[i]+(vector?vector[i]*scale:0),b=keys[i+1]+(vector?vector[i+1]*scale:0)
 const c=i>0?keys[i-1]+(vector?vector[i-1]*scale:0):enter?b-2*enter:a
 const d=i<7?keys[i+2]+(vector?vector[i+2]*scale:0):leave?a+2*leave:b
 return arc(c,a,b,d,t)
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
  const fingers=[]
  for(let n=0;n<=4;n++)for(let j=0;j<=2;j++){
   const bone=bones[prefix+'Finger'+n+(j||'')]
   if(!bone)continue
   // Target angles are absolute. The women's and men's walk cycles
   // have very different finger poses, even at the same speed.
   const open=n?[.23,.29,.17][j]*(.8+.113*n):[-.57,.32,.21][j]
   const closed=n?[.79,1.21,.64][j]*(.92+.047*n):[-.43,.56,.35][j]
   fingers.push({bone,open,closed})
  }
  return {thigh,shin,foot,toe,arm,fore,palm,clavicle:bones[prefix+'Clavicle'],fingers,
   knuckle:bones[prefix+'Finger2'],sign:i?-1:1,a:shin.position.length(),b:foot.position.length()}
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
 function plant(l,x,y,z,pitch,weight,turnout=0){
  const {thigh,shin,foot,toe,a,b,sign}=l
  const h=point(thigh)
  x-=h.x;y-=h.y;z-=h.z
  const distance=max(.001,hypot(x,y,z)),reach=min(distance,a+b-.001)
  const along=(a*a-b*b+reach*reach)/(2*reach)
  const bend=sqrt(max(0,a*a-along*along))/max(.001,hypot(y,z))
  const k=along/distance
  let kx=x*k,ky=y*k+z*bend,kz=z*k-y*bend
  if(turnout){
   // Rotate the knee pole around the hip-to-ankle axis. The pole stays
   // perpendicular to the leg and the ankle stays on its original target.
   const side=sign*sin(turnout)*bend/distance,forward=cos(turnout)*bend
   kx+=(y*y+z*z)*side
   ky=y*k+z*forward-x*y*side
   kz=z*k-y*forward-x*z*side
  }
  aim(thigh,shin,kx,ky,kz,weight)
  const extend=reach/distance
  aim(shin,foot,x*extend-kx,y*extend-ky,z*extend-kz,weight)
  if(toe){
   const a=sign*turnout*.52,f=cos(pitch-.625),out=sign*.082
   aim(foot,toe,out*cos(a)+f*sin(a),sin(pitch-.625),f*cos(a)-out*sin(a),weight)
  }
 }
 function arms(l,angle,elbow,weight,out=.145){
  aim(l.arm,l.fore,l.sign*out,-cos(angle),sin(angle),weight)
  aim(l.fore,l.palm,-l.sign*.145,-cos(angle+elbow),sin(angle+elbow),weight)
 }
 const direction=new Vector3(),palmNormal=new Vector3(),pinky=new Vector3(),basis=new Matrix4()
 function wrist(k,x,y,z,weight,flex,roll){
  const l=limbs[k>0?0:1]
  if(!l.knuckle)return
  direction.set(x,y,z).normalize()
  palmNormal.set(-k,-roll,-.14)
  pinky.crossVectors(direction,palmNormal).normalize()
  palmNormal.crossVectors(pinky,direction)
  delta.setFromRotationMatrix(basis.makeBasis(direction,palmNormal,pinky))
  rotation.identity()
  for(let p=l.palm.parent;p&&p!==root;p=p.parent)rotation.premultiply(p.quaternion)
  l.palm.quaternion.slerp(delta.premultiply(rotation.invert()),weight)
  for(const {bone,open,closed} of l.fingers){
   // Prop grips can use a different Euler order. Restore the wrist's
   // flexion axis before blending back from a phone, cup or handlebar.
   if(bone.rotation.order!=='XYZ')bone.rotation.reorder('XYZ')
   const angle=mix(open,closed,clamp(flex))
   bone.rotation.z+=Math.atan2(sin(angle-bone.rotation.z),cos(angle-bone.rotation.z))*weight
  }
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
 // The shoulder leads the wrist by a few hundredths. The elbow folds as
 // the hand crosses the ribs, then opens on the return past the hip.
 function armDrive(l,u,fast,weight,turn,effort,carry){
  const k=l.sign,a=2*PI*(u+.15+.048*fast)
  const pump=-cos(a),lag=-cos(a-.41),front=.5+.5*lag
  const swing=.48+.278*fast+.045*effort-.044*carry
  const upper=-.173+swing*pump
  const elbow=1.313+.343*front+.116*fast+.086*sin(a-.19)
  const lower=upper+elbow
  const out=.138+.057*(1-front)+.081*carry+.067*abs(turn)
  const across=-k*(.047+.294*front)-.038*turn
  if(l.clavicle)tilt(l.clavicle,0,-k*.115*pump*weight,k*(.081*front-.026)*weight)
  aim(l.arm,l.fore,k*out,-cos(upper),sin(upper),weight)
  aim(l.fore,l.palm,across,-cos(lower),sin(lower),weight)
  if(l.knuckle){
   // The palm follows the forearm. Avoid the wrist break and straight
   // fingers from the walking clip at the back of a sprint.
   const angle=lower-.015-.077*sin(a)
   const flex=.58+.34*fast+.09*effort+.056*lag
   wrist(k,across*.82,-cos(angle),sin(angle),weight*.97,flex,.15+.12*front)
  }
 }
 function running(phase,stride,strength,fast,turn,motion){
  const length=limbs[0].a+limbs[0].b,scale=length/.796
  // During push-off the forefoot stays down and the ankle rolls over
  // it. Include that part of the shoe in the length of the stance.
  const shoe=limbs[0].toe?.position.length()||0
  const rollSpan=shoe*(cos(.625)-cos(1.345))
  const support=min(.389,(.68*scale+rollSpan)/max(.1,stride))
  const span=max(.08,support*stride-rollSpan)
  const step=phase%.5,loaded=2*PI*(step-support*.5)
  const compress=.5+.5*cos(2*loaded)
  const a=2*PI*phase,bank=turn*.1
  const effort=motion.effort||0,brake=motion.brake||0,carry=motion.footPhase!=null?1:0
  const hipHeight=length+.057-(.058+.014*fast)*compress-.042*brake
  // Discard residual forward displacement from the walk clip. Retain
  // pelvic rotation and transfer weight over the supporting boot.
  const pelvis=point(hip)
  actor.position.z-=pelvis.z*strength
  actor.position.x+=(.016*cos(loaded+(phase>=.5?PI:0))-pelvis.x)*strength
  actor.position.y+=(hipHeight-pelvis.y)*strength
  const twist=.154*cos(a+1.14)
  tilt(hip,.039*strength,-twist*.62*strength,.034*sin(a)*strength)
  const lean=.092+.134*fast+.014*compress+.12*effort-.086*brake
  tilt(bones.Spine1,lean*strength,(1.56*twist+turn*.084)*strength,(-bank+.026*sin(a-.23))*strength)
  tilt(bones.Head,-(.104+.094*fast+.073*effort)*strength,(-.78*twist+.12*turn)*strength,bank*.52*strength)
  for(const l of limbs){
   const k=l.sign,u=(phase+(k<0?.5:0))%1
   let x=k*(.081-.019*fast+.022*brake),y,z,roll
   if(u<support){
    const t=u/support
    const toeOff=curve(.51,1,t),strike=1-curve(0,.19,t)
    y=.103+.077*toeOff+.007*strike
    roll=.086*strike-.72*toeOff
    z=span*.26/.68-u*stride+shoe*(cos(.625)-cos(.625+.72*toeOff))
   }else{
    const f=(u-support)/(1-support)*8,i=min(7,Math.floor(f)),t=f-i
    y=.105+(path(heel,i,t,kneeDrive,fast,.151)-.105)*scale
    // Draw the boot back at ground speed before landing. Ease off
    // that speed on toe-off while the knee begins its recovery.
    const tangent=-.68*stride*(1-support)/(8*span)
    z=path(trail,i,t,push,fast,tangent*.68,tangent)*span/.68
    roll=path(pitch,i,t)
    x+=k*.031*sin(PI*f/8)**2
   }
   plant(l,x,y,z,roll,strength)
   armDrive(l,u,fast,strength,turn,effort,carry)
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
 function plantFoot(side,x,y,z,pitch,weight,turnout){
  plant(limbs[side>0?0:1],x,y,z,pitch,weight,turnout)
 }
 // A quick pass, shield or first touch can replace the running pose in
 // one tick. Limit the angular speed of the whole arm as a chain, so a
 // hand doesn't jump across the chest or trail a planted elbow.
 let samples
 function finishMotion(dt,p){
  if(!p.j)return
  if(!samples)samples=limbs.map(l=>[l.arm,l.fore,l.palm].map((b,i)=>({
   bone:b,prev:b.quaternion.clone(),rate:[10.6,14.8,18.4][i]
  })))
  const lock=p.action?.fall||p.action?.kind==='slide'||p.action?.kind==='throwIn'
  for(const chain of samples){
   let amount=1
   if(!lock&&dt>0&&dt<.12){
    for(const {bone,prev,rate} of chain){
     const dot=abs(bone.quaternion.dot(prev))
     if(dot<.999999)amount=min(amount,rate*dt/(2*Math.acos(dot)))
    }
   }
   for(const {bone,prev} of chain){
    if(amount<1)bone.quaternion.slerp(prev,1-amount)
    prev.copy(bone.quaternion)
   }
  }
 }
 const tracked=limbs.flatMap(l=>[l.clavicle,...l.fingers.map(f=>f.bone)])
 return {walking,running,swimming,jump,tilt,cycle,powder,plantFoot,point,tracked,wrist,finishMotion}
}
