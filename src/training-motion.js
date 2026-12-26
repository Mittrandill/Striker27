import {challengePose} from './outfield-pose.js'
import {Vector3,Quaternion,Matrix4} from 'three'
const {min,PI,sin,cos}=Math
const v=new Vector3(),q=new Quaternion(),orient=new Quaternion(),offset=new Vector3()
const horizontalGrip=(y,z)=>new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(
 new Vector3(0,y,z),new Vector3(0,-z,y),new Vector3(1,0,0)))
const bars=horizontalGrip(-.28,.96),shaft=horizontalGrip(.96,.28)
const sides=[1,-1]

function pelvis(o,x,y,z){
 const p=o.jointInRoot(o.bones.Pelvis)
 o.actor.position.x+=x-p.x;o.actor.position.y+=y-p.y;o.actor.position.z+=z-p.z
}
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
// Plant beside a moving receiving point. A checked step, a pullback,
// the inside of the boot and a low follow-through all pivot at that foot.
export function passingMotion(o,g,p,spot,dt,snap=false){
 const hero=!p,marker=p===g.marker,k=hero?-g.side:p.side||-1
 const {load,swing,through,receive}=g.pose(p)
 const x=p?.x||0,z=p?.z||0
 const target=hero?g.target:null
 const cutting=marker&&g.phase==='out'
 const yaw=hero?PI-g.balance*Math.atan2(Math.abs(target.x),-target.z):
  cutting?Math.atan2(g.x-x,Math.max(.69,g.z-z)):Math.atan2(-x,-z)
 const d=yaw-o.root.rotation.y
 const turn=Math.atan2(sin(d),cos(d))
 o.root.rotation.y+=snap?turn:turn*(1-Math.exp(-dt*17))
 const s=sin(o.root.rotation.y),c=cos(o.root.rotation.y)
 // Step to the outside of the selected lane, leaving the ball clear
 // between passes. Start meeting a return before it reaches the boot.
 const approach=hero&&g.phase==='back'?ease((g.time/g.duration-.66)/.34):
  p&&g.phase==='out'?ease(1-Math.hypot(g.x-p.x,g.z-p.z)/2.1):0
 const set=hero?ease(Math.max(swing,through,receive,approach)):1
 const stance=hero?-g.balance:k
 const across=stance*(.19-.056*set),forward=.502-.147*set
 o.root.visible=true
 o.root.position.set(spot.x+x-c*across-s*forward,.021,spot.z+z+s*across-c*forward)
 const pace=p?min(1,Math.hypot(p.vx,p.vz)/2.45):0
 o.motion.load=.25*pace+.39*load+.27*through
 o.animate(dt,0,0,'',g.age)
 if(!o.bones)return
 const b=o.bones
 const backswing=(load+(1-load)*ease(swing/.48))*(1-ease((swing-.48)/.52))
 const after=sin(PI*through),check=sin(PI*receive)
 const action=min(1,backswing+through+swing+receive+approach)
 const stride=pace*(1-action)
 const beat=p?p.steps*6.2:0
 const flex=(marker?.082:.029)+.038*stride+.02*check+(cutting?.091*approach:0)
 pelvis(o,-k*.068*action,.891-flex+.018*stride*cos(2*beat),.017)
 o.tilt(b.Spine1,.09+flex+.09*after,k*(.3*backswing-.24*after),k*.15*action)
 o.tilt(b.Head,.056+.147*action,0,-k*.091*action)
 for(const sign of sides){
  const limb=sign===k,side=sign===1?'L':'R'
  const shuffle=sin(beat)*stride
  let ankle=sign*(marker?.239:.168)+shuffle*.132
  let height=.105+.058*stride*Math.max(0,sign*cos(beat))+.059*ease(1-Math.abs(stance-sign*.5)*2)
  let along=.015+sign*.036*stride
  if(cutting&&sign===Math.sign(g.x-x))ankle+=sign*.34*approach
  if(limb&&action){
   ankle+=(across-k*.024*after-ankle)*action
   height+=.183*backswing+.218*after+.029*check
   along+=action*(.117-along)-.41*backswing+.289*after-.081*check
  }
  o.plantFoot(sign,ankle,height,along,limb?.113*action-.28*backswing+.13*after:0,1)
  const open=.16+.44*action+.24*stride+(marker?.18:0)
  o.aim(b[side+'UpperArm'],b[side+'Forearm'],sign*open,-.96,sign*k*(.37*backswing-.42*after)-.14)
  o.aim(b[side+'Forearm'],b[side+'Hand'],sign*(open-.24),-.8,.32+.28*stride)
  o.wrist(sign,sign*.126,-.94,.23,1,.27,.21)
 }
}
// A planted approach, backswing, contact and follow-through all share the
// flight clock. In the player's +Z frame the stationary ball is 24.5 cm
// ahead at impact, just beyond the toe of the right boot.
export function finishingMotion(o,g,spot,dt){
 const approach=g.approach
 const recover=g.cooldown?ease(g.cooldown/.58):1
 const swing=ease((approach-.35)/.65)
 const control=(g.feed?ease(1-g.feed/.25):g.control/.25)*(1-approach)
 const set=Math.max(control*.83,g.power*.57),plant=(set+(1-set)*ease(approach))*recover
 const back=(g.power+(1-g.power)*ease(approach/.35))*(1-swing)
 const through=g.flying&&!g.windup?sin(PI*min(1,g.elapsed/.41)):0
 const spread=plant*(1-.8*ease(g.elapsed/.44))
 const placed=g.style===1,driven=g.style===2
 const yaw=g.angle*recover-g.side*.38*control,d=.59-.345*plant
 o.root.position.set(spot.x+.164*cos(yaw)-d*sin(yaw),.023,spot.z-.164*sin(yaw)-d*cos(yaw))
 o.root.rotation.y=yaw
 o.animate(dt,0,0,'',g.t)
 if(!o.bones)return
 const {bones:b}=o
 pelvis(o,.068*plant,.865-.023*plant-.021*back,.042*plant)
 o.tilt(b.Spine1,(driven?.235:.11)*plant+.085*through,.32*back-(placed?.53:.31)*through,-.134*plant)
 o.tilt(b.Head,.182*(1-through)-.17*swing,0,.06*plant)
 o.plantFoot(1,.17,.105,.036+.082*plant,0,1)
 const high=(driven?.16:.34)+.247*g.power
 o.plantFoot(-1,-.164+(placed?.157:.047)*through,.105+.31*back+.05*swing*recover+high*through+.058*control,
  -.06-.477*back+.054*swing*recover+.59*through+.15*control,-.28*back+.48*through,1)
 for(const k of sides){
  const p=k>0?'L':'R'
  o.aim(b[p+'UpperArm'],b[p+'Forearm'],k*(.22+.74*spread),-1+.53*spread,k*(.59*back-.56*through))
  o.aim(b[p+'Forearm'],b[p+'Hand'],k*(.032+.38*spread),-.95+.47*spread,.36+k*(.66*back-.58*through))
  o.wrist(k,k*.13,-.85,.35,1,.24,.24)
 }
}
// The palms are placed relative to an actual bar, including the distance
// between the wrist and the handle. Elbows solve independently on each side.
function grip(o,side,x,y,z,bike){
 const prefix=side===1?'L':'R',b=o.bones
 const arm=b[prefix+'UpperArm'],fore=b[prefix+'Forearm'],palm=b[prefix+'Hand']
 const basis=bike?bars:shaft
 offset.set(.073,bike?.039:.038,0).applyQuaternion(basis)
 v.set(x,y,z).sub(offset)
 o.root.localToWorld(v)
 o.reach(arm,fore,palm,side,v,1,0,0,bike?.4:.79,-1)
 o.wrist(side,0,bike?-.28:.96,bike?.96:.28,1,.98,.31)
 orient.copy(o.root.quaternion).multiply(basis)
 fore.getWorldQuaternion(q).invert().multiply(orient)
 fore.rotateX(2*Math.atan2(q.x,q.w))
 palm.quaternion.copy(fore.getWorldQuaternion(q)).invert().multiply(orient)
}
function mobility(o,w){
 const t=w.effort,side=w.reps%2?-1:1
 if(w.reps>=2)return quadriceps(o,t,side)
 const lift=sin(t*PI/2),bend=t*t
 const {bones:b}=o
 pelvis(o,-side*.052*bend,.866-.013*bend,.003)
 o.tilt(b.Spine1,.026,-side*.19*bend,-side*.45*bend)
 o.tilt(b.Head,-.075*lift,.09*side*bend,.11*side*bend)
 for(const s of sides){
  o.plantFoot(s,s*.193,.105,0,0,1)
  const p=s>0?'L':'R',arm=b[p+'UpperArm'],fore=b[p+'Forearm'],hand=b[p+'Hand']
  if(s!==side){
   // Sweep out to the side first, then reach over the ear. Interpolating
   // straight from down to up would send the arm through the torso.
   const a=.19+3.24*lift
   o.aim(arm,fore,s*sin(a),-cos(a),.11+.13*sin(PI*t))
   o.aim(fore,hand,s*sin(a+.32),-cos(a+.32),.18)
   o.wrist(s,s*sin(a+.49),-cos(a+.49),.11,1,.08,.23)
  }else{
   o.aim(arm,fore,s*(.19+.32*lift),-1,.035)
   o.aim(fore,hand,-s*(.12+.27*lift),-1,.28)
   o.wrist(s,-s*.28,-1,.17,1,.21,.15)
  }
 }
}
function quadriceps(o,t,s){
 const {bones:b}=o
 // Transfer weight before flexing the free knee. The supporting ankle
 // stays on the mat and the working hand follows the actual boot.
 const load=Math.sin(t*PI/2),bend=2.31*t
 pelvis(o,-s*.14*load,.867,.022*load)
 o.tilt(b.Spine1,.178*load,.13*s*t,-s*.071*load)
 o.tilt(b.Head,-.077*load,-s*.15*t,s*.074*t)
 o.plantFoot(-s,-s*.166,.105,0,0,1)
 const lift=s>0?'L':'R',balance=s>0?'R':'L'
 const thigh=b[lift+'Thigh'],shin=b[lift+'Calf'],foot=b[lift+'Foot']
 // Take the heel off the mat first. Keep the boot from rotating into
 // the floor while there is still weight over the toes.
 const up=Math.min(1,t/.52),free=up*up*(3-2*up)
 o.plantFoot(s,s*.166,.105+.087*up,-.083*up,-.34*up,1)
 o.aim(thigh,shin,s*.112,-1,.126-.19*load,free)
 o.aim(shin,foot,s*.08,-cos(bend),-sin(bend),free)
 o.aim(foot,b[lift+'Toe0'],.1*s,-sin(.62+bend),cos(.62+bend),free)
 o.aim(b[balance+'UpperArm'],b[balance+'Forearm'],-s*(.23+.81*load),-1+.49*load,.16)
 o.aim(b[balance+'Forearm'],b[balance+'Hand'],-s*(.19+.79*load),-1+.78*load,.42)
 o.wrist(-s,-s*(.22+.58*load),-.89+.5*load,.24,1,.2,.26)
 v.copy(o.jointInRoot(foot));v.x+=.026*s;v.z-=.027
 const arm=b[lift+'UpperArm'],fore=b[lift+'Forearm'],palm=b[lift+'Hand']
 o.aim(arm,fore,s*.2,-1,-.37*load)
 o.aim(fore,palm,-s*.08,-1,.19-.58*load)
 o.reach(arm,fore,palm,s,o.root.localToWorld(v),t*t,.058,0,.77)
 o.wrist(s,-s*.3,-.93,-.07-.34*t,1,.2+.5*t,.19)
}
function squat(o,w,bar){
 const depth=w.effort,b=o.bones
 const lean=.058+.524*depth
 // Let the hips travel back, against the forward trunk lean, so the
 // loaded bar tracks the middle of the planted boots.
 pelvis(o,0,.869-.368*depth,.104-.213*depth)
 o.tilt(b.Spine,lean*.57,0,0)
 o.tilt(b.Spine1,lean*.43,0,0)
 o.tilt(b.Head,-lean*.73,0,0)
 const neck=o.jointInRoot(b.Neck)
 const y=neck.y-.045+.004*sin(w.age*5),z=neck.z-.085
 if(bar)bar.position.set(0,y,z)
 for(const s of sides){
  o.plantFoot(s,.185*s,.105,.006,0,1,.285)
  grip(o,s,s*.365,y,z,false)
 }
}
// Coordinates in the rider's local frame, looking along +Z. Pedals and
// feet share the axle, crank length and instantaneous angular velocity.
export const axle={y:.335,z:.425,r:.14}
function spin(o,w,cranks){
 const turn=w.angle,b=o.bones,force=w.rpm/100
 pelvis(o,.015*force*sin(turn),1.002+.005*force*cos(turn*2),.031)
 o.tilt(b.Spine,.254,0,0)
 o.tilt(b.Spine1,.24+.06*force,0,.042*force*sin(turn))
 o.tilt(b.Head,-.42+.023*sin(turn),0,0)
 for(const s of sides){
  const y=axle.y+s*axle.r*cos(turn),z=axle.z+s*axle.r*sin(turn)
  o.plantFoot(s,s*.151,y+.114,z-.115,-.07-.109*s*sin(turn),1)
  grip(o,s,.234*s,1.212,.645,true)
  if(cranks){
   const {arm,pedal}=cranks[s>0?0:1]
   arm.rotation.x=turn
   pedal.rotation.x=-turn
  }
 }
}
export function trainingMotion(o,w,bar,cranks){
 if(!o.bones)return
 o.trackJoint(o.bones.Spine)
 if(w.kind==='stretch')mobility(o,w)
 if(w.kind==='lift')squat(o,w,bar)
 if(w.kind==='bike')spin(o,w,cranks)
}

// Reuse the match fall through knee and hand contact. Hold the landing
// until the blackout rather than playing the normal recovery stride.
export function distress(o,dt,t,faint){
 o.animate(dt,0,0,'',t)
 const b=o.bones
 if(!b)return
 if(faint){
  challengePose(o,{action:{kind:'stumble',start:0,duration:1,fall:true}},{clock:min(.61,t*.54)})
  o.faceControls?.(0,1,0,.1)
  return
 }
 const drop=ease(t/.83),heave=.13*drop*sin(t*11)
 pelvis(o,0,.87-.16*drop,-.19*drop)
 o.tilt(b.Spine,.38*drop+heave,0,.1*drop)
 o.tilt(b.Spine1,.52*drop,0,0)
 o.tilt(b.Head,.41*drop,0,0)
 for(const s of sides){
  o.plantFoot(s,.17*s,.105,.08*s,0,1)
  const p=s>0?'L':'R'
  o.aim(b[p+'UpperArm'],b[p+'Forearm'],s*.21,-1,.22,drop)
  o.aim(b[p+'Forearm'],b[p+'Hand'],-s*.29,.66,.44,drop)
 }
 o.faceControls?.(0,1,0,.66+heave)
}
