import {Vector3} from 'three'
import {clamp} from './data.js'
import {easeInOut as smooth,tacklePose} from './tackle.js'
import {trappingStep,trappingFoot,headerHeight} from './footwork.js'
import {trickAt} from './tricks.js'

const {PI,sin,cos,min,max,abs,hypot,sign}=Math
const pulse=t=>sin(PI*clamp(t,0,1))
const hand=new Vector3()
const sides=['L','R']

function hips(o,height,weight){
 o.actor.position.y+=(height-o.jointInRoot(o.bones.Pelvis).y)*weight
}

// The cleats and toes can both be lowest, depending on ankle pitch.
// Measure in rig space so camera, replay and pitch orientation do not matter.
export function aboveTurf(o,low=false){
 const b=o.bones,at=o.jointInRoot
 let lift=max(0,.094-min(at(b.LFoot).y,at(b.RFoot).y),.005-min(at(b.LToe0).y,at(b.RToe0).y))
 if(low)lift=max(lift,.047-min(at(b.LHand).y,at(b.RHand).y),.058-min(at(b.LCalf).y,at(b.RCalf).y))
 o.actor.position.y+=lift
}

function arm(o,s,k,x,y,z,ex,ey,ez,w){
 const b=o.bones,u=b[s+'UpperArm'],f=b[s+'Forearm']
 o.aim(u,f,k*x,y,z,w);o.aim(f,b[s+'Hand'],k*ex,ey,ez,w)
 o.wrist(k,k*ex,ey,ez,w,.23,.37)
}

// The support-side shoulder opens on the backswing. As the hip comes
// through the ball the other arm folds in to decelerate the trunk.
export function strikeBalance(o,foot,t,power,w){
 const through=smooth(-.23,.61,t),twist=through*2-1
 for(const name of sides){
  const k=name==='L'?1:-1
  const pushing=k===foot
  const front=pushing?twist:-twist
  const open=pushing?.22+.42*through:1-.69*through
  const lift=open*(.32+.33*power)
  const drive=(.57+.2*power)*front
  arm(o,name,k,.28+lift,-.91+.92*lift,.03+drive,
   -.11+.45*open,-.66+.39*lift+.14*front,.31+.54*drive,w)
 }
}

function braceHand(o,s,k,z,w){
 const b=o.bones
 hand.set(k*.37,.064,z)
 o.reach(b[s+'UpperArm'],b[s+'Forearm'],b[s+'Hand'],k,o.root.localToWorld(hand),w,.006,.32,.44,-.42)
}

// The whistle starts on a physics tick, often between displayed frames.
// Let the striking toe and the planted ankle meet at the measured point
// for the first instant of the fall. The legs keep their own lengths.
function tripContact(o,p,m){
 const incident=m.foul
 if(!incident?.contact)return
 const {contact,at,victim,fouler}=incident
 const weight=1-smooth(.051,.136,m.clock-at)
 if(weight<=0)return
 hand.set(contact.x,.132,contact.z)
 o.root.worldToLocal(hand)
 if(p===victim){
  const k=hand.x<0?-1:1
  hips(o,.801,weight)
  o.plantFoot(k,hand.x,.113,hand.z,.143,weight)
 }else if(p===fouler){
  const k=p.action.foot
  const z=hand.z-.193
  const x=hand.x-k*.016
  const leg=k===1?'L':'R'
  const b=o.bones,h=o.jointInRoot(b[leg+'Thigh'])
  const distance=hypot(x-h.x,.115-h.y,z-h.z)
  const reach=b[leg+'Calf'].position.length()+b[leg+'Foot'].position.length()
  // Allow the pelvis to follow the momentum on the way to ground.
  o.actor.position.z+=clamp(distance-reach,0,.142)*weight
  o.plantFoot(k,x,.115,z,.69,weight)
 }
}

// The same extension curve determines both the collision and the boot.
// On a clean hook the toe returns towards the body with the ball.
function tackle(o,p,m,a){
 const b=o.bones,t=m.clock-a.start
 const slide=a.kind==='slide',finish=a.kind==='steal'||a.kind==='poke'
 const age=finish?t+.11:t-a.wind
 const {down,stretch,reach,width}=tacklePose(slide,age)
 const enter=finish?1:smooth(-.006,.068,age)
 const w=enter*(1-smooth(a.duration-(slide?.25:.125),a.duration,t))
 const k=a.foot,hook=finish?1-smooth(.015,.148,t):0
 const plant=slide?pulse((age-.46)/.415):0
 const lean=slide?-.72*down+.58*plant:.28*stretch
 hips(o,slide?.79-.64*down-.14*plant:.816-.14*stretch,w)
 o.actor.position.x+=-k*(slide?.072*down:.055*stretch)*w
 o.tilt(b.Spine1,lean*w,k*(.27*stretch-.34*plant)*w,k*(.18*stretch-.47*down)*w)
 o.tilt(o.head,(.47*down-.16*stretch-.23*plant)*w,-k*.16*stretch*w,0)
 for(const s of sides){
  const foot=s==='L'?1:-1
  if(foot===k){
   const push=finish?a.contact*hook+reach*(1-hook):reach
   const sweep=slide?.044*down:finish?-.068*pulse(t/.32):0
   const height=.114+(slide?.026*down:.049*stretch)+.14*plant
   const ankle=push-(slide?.268:.224)
   o.plantFoot(k,k*(width+sweep),height,ankle,slide?.06+1.21*down:.12+.17*stretch,w)
   if(hook){
    hand.set(a.x,a.height,a.z);o.root.worldToLocal(hand)
    o.plantFoot(k,clamp(hand.x,-.4,.4),clamp(hand.y+.022,.115,.32),clamp(hand.z-.228,-.11,.615),.16,hook)
   }
   arm(o,s,k,.65,-.56,.46-.96*stretch,.41,-.38,.58,w)
   if(slide&&down>.05)braceHand(o,s,k,-.23+.34*plant,down*w)
  }else{
   // Keep the weight on the opposite boot, then fold this knee under
   // the hip to rise from the slide.
   const anchor=clamp(.115-age*1.74,-.245,.12)
   const tucked=anchor+(.55*down+.27*plant)
   o.plantFoot(foot,foot*(.154+.123*down),.105,tucked,.056+.26*down,w)
   arm(o,s,foot,.91,-.47+.68*down,.19+.26*stretch,.72,-.27+.53*down,.42,w)
  }
 }
 if(slide&&m.foul?.fouler===p)tripContact(o,p,m)
 aboveTurf(o,slide)
}

// A runner can lift a knee over a clean slide. A late trip has a separate
// knee / hand landing and a push up before the whistle restart.
function stumble(o,p,m,a){
 const b=o.bones,t=(m.clock-a.start)/a.duration,k=a.foot||1
 const slip=a.kind==='lostBalance',fall=!!a.fall
 const weight=smooth(0,.23,t)*(1-smooth(.63,1,t))
 const hit=weight*(a.impact??1)
 const down=fall?smooth(.1,.56,t)*(1-smooth(.73,1.12,t)):0
 const air=slip||fall?0:pulse((t-.055)/.68)
 const trailing=sin(t*PI*2)*weight
 hips(o,.82-(slip?.086:.12)*hit-.46*down+.192*air,weight)
 o.actor.position.x-=k*.058*hit
 o.tilt(b.Spine1,.34*hit+.81*down,-k*(.21*hit+.14*trailing),k*(.27*hit-.08*trailing))
 o.tilt(o.head,-.21*hit-.27*down,.093*k*hit,0)
 for(const s of sides){
  const foot=s==='L'?1:-1,lead=foot===k
  const raise=lead?.38:.295
  const step=lead?.21:-.17
  const y=.104+air*raise+(lead?0:.14*down)
  const z=step*(.64*hit+air)-down*(lead?.42:.32)+(lead?.074:-.07)*trailing
  o.plantFoot(foot,foot*(.167+.083*hit),y,z,.046-air*.46-.73*down,weight)
  arm(o,s,foot,.89,lead?-.49:-.14,lead?.66:-.51,.42,-.46,lead?.79:.42,weight)
  if(down)braceHand(o,s,foot,.59,down)
 }
 if(fall&&m.foul?.victim===p)tripContact(o,p,m)
 aboveTurf(o,fall)
}

export function challengePose(o,p,m){
 const a=p.action
 if(a.kind==='standing'||a.kind==='slide'||a.kind==='steal'||a.kind==='poke')tackle(o,p,m,a)
 else if(a.kind==='lostBalance'||a.kind==='stumble')stumble(o,p,m,a)
 else if(a.jump&&(a.kind==='riseHeader'||a.kind==='header'))jumpPose(o,m,a)
 else if(a.kind==='dummy'){
  const t=(m.clock-a.start)/a.duration
  const w=pulse(t)
  hips(o,.798,w)
  o.tilt(o.bones.Spine1,.155*w,a.foot*.28*w,0)
  for(const s of sides){
   const k=s==='L'?1:-1
   o.plantFoot(k,k*.305,.105+(k===a.foot?0:w*.23),k*.108,.066,w)
   arm(o,s,k,.59,-.71,.16,.24,-.5,.54,w)
  }
  aboveTurf(o)
 }else return false
 return true
}

function jumpPose(o,m,a){
 const j=a.jump,t=m.clock-j.start,apex=j.load+j.up
 const ground=apex+j.fall,contact=a.kind==='header'
 const w=smooth(0,.078,t)*(1-smooth(ground+.042,ground+.14,t))
 const push=j.load>0?pulse(t/j.load):0
 const bend=pulse((t-ground+.021)/.152)
 const lift=headerHeight(j,m.clock),air=lift/j.lift
 const rear=j.rear
 const snap=contact?pulse((m.clock-a.start)/.235):0
 const low=clamp((1.69-j.height)*2.2,0,.55)
 const chest=.16*(push+bend)-.13*air+.48*snap+low
 hips(o,.89+lift-.094*push-.125*bend-.19*low,w)
 o.tilt(o.bones.Spine1,chest*w,.092*rear*air*w,-.073*rear*air*w)
 o.tilt(o.head,(-.12*air-.17*push+.36*snap-.14*bend)*w,0,0)
 // Meet the incoming cross with the forehead. The hips and chest move
 // towards the contact point, then release into the follow-through.
 const meet=w*smooth(apex-.125,apex,t)*(contact?1-smooth(0,.106,m.clock-a.start):1-smooth(apex,apex+.075,t))
 if(meet>.002){
  const target=contact?a:m.ball
  hand.set(target.x,0,target.z);o.root.worldToLocal(hand)
  const head=o.jointInRoot(o.head),x=hand.x-head.x,z=hand.z-head.z
  const d=max(.001,hypot(x,z))
  const lean=meet*clamp((d-.153)/.68,0,.53)/d
  o.tilt(o.bones.Pelvis,z*lean,0,-x*lean)
  o.tilt(o.head,-z*lean*.55,0,x*lean*.37)
 }
 for(const name of sides){
  const k=name==='L'?1:-1,trail=k===rear
  const ankle=.105+lift+(trail?.083:.191)*air
  o.plantFoot(k,k*(.16+.049*bend),ankle,(trail?-.125:.113)*(1+air),.075-.81*air,w)
  const up=(trail?.45:.73)*air
  const drive=(trail?.4:-.45)*air
  arm(o,name,k,.76,-.81+up,.44*(bend+push)-drive,.37,-.53+(trail?.31:.71)*air,.64,w)
 }
 aboveTurf(o)
}

// When facing the ball, step along the actual velocity vector. Each boot
// stays under the body during support and clears the grass in recovery.
export function readySteps(o,p,weight){
 const b=o.bones,angle=o.root.rotation.y
 const x=p.vx*cos(angle)-p.vz*sin(angle),z=p.vz*cos(angle)+p.vx*sin(angle)
 const v=hypot(x,z),amount=min(1,v*1.3)
 const retreat=clamp(-z*.32,0,1)
 const hip=.785-.021*amount*cos(p.shuffle*4*PI)
 hips(o,hip,weight)
 o.tilt(b.Spine1,(.265-.19*retreat)*weight,-.067*x*weight,-.041*x*weight)
 o.tilt(o.head,(-.16+.09*retreat)*weight,.056*x*weight,0)
 for(const s of sides){
  const k=s==='L'?1:-1,u=(p.shuffle+(k<0?.5:0))%1
  const stride=u<.5?.25-u:-.25+.5*smooth(.5,1,u)
  const swing=pulse((u-.5)*2)*amount
  const across=clamp(x*.91/max(1,v)*stride,-.162,.162)
  const along=clamp(z*1.12/max(1,v)*stride,-.28,.28)
  const width=.216+.034*min(1,abs(x))
  o.plantFoot(k,k*width+across,.104+.099*swing,k*.046+along,.05-.17*swing,weight)
  const balance=.36*sin(2*PI*u)*amount
  arm(o,s,k,.43+.18*abs(x)/max(1,v),-.97,.084-k*x*.061+balance,.06,-.53+balance,.78,weight)
 }
}

// Step into an incoming ball, keeping the other studs planted. Use the
// predicted position relative to the *moving* hip, including through balls
// overtaking a runner. At contact the control animation takes over.
export function openToPass(o,p,b){
 if(b.y>.65||b.vy>1.8||hypot(b.x-p.x,b.z-p.z)>6)return
 const eta=trappingStep(p,b)
 if(eta>.205)return
 const w=1-smooth(.024,.205,eta)
 const moving=hypot(p.vx,p.vz)
 const x=b.x+(b.vx-p.vx)*eta,z=b.z+(b.vz-p.vz)*eta
 hand.set(x,b.y,z)
 o.root.worldToLocal(hand)
 const k=trappingFoot(p,x,z)
 const reach=clamp(hand.x+k*.045,-.49,.49),forward=clamp(hand.z-.205,-.34,.58)
 const lift=.115+.102*pulse(1-w)+clamp(b.y+b.vy*eta-.15,0,.32)
 cushionPose(o,k,w)
 o.tilt(o.bones.Spine1,.157*w,k*.164*w,-.07*k*w)
 o.tilt(o.head,.15*w,-k*.136*w,0)
 o.plantFoot(k,reach,lift,forward,.14,w)
 o.plantFoot(-k,-k*.165,.104,min((eta+.082)*moving,.21),.076,w)
}

export function cushionPose(o,k,w){
 hips(o,.793,w)
 for(const name of sides){
  const side=name==='L'?1:-1
  arm(o,name,side,.76,-.82,side===k?-.22:.28,.35,-.47,.41,w*.86)
 }
}

// A running kick can be played with the other heel still recovering
// behind the hips. Finish that arc before loading the support leg.
export function supportTime(o,a,speed){
 if(o.lastPass!==a){
  const ankle=o.jointInRoot(o.bones[a.foot===1?'RFoot':'LFoot'])
  o.landing=.027+.086*clamp((ankle.y-.11)*2.22,0,1)+.014*min(1,speed/4)
  o.lastPass=a
 }
 return o.landing
}

// Pin the support boot during a ground pass. A backheel flicks the
// striking ankle back under the hips. An inside-foot pass opens it out
// and follows the outgoing ball across the body.
export function passStep(o,p,a,t,w){
 const k=a.foot,heel=a.heel,open=a.open||0
 const swing=pulse(t*1.33),speed=hypot(p.vx,p.vz)
 const swingFoot=k===1?'L':'R'
 const seconds=t*a.duration,landing=supportTime(o,a,speed)
 const land=smooth(0,landing,seconds)
 const planted=clamp(.065-speed*(seconds-landing*.7),-.3,.16)
 hand.set(a.x,a.height,a.z)
 o.root.worldToLocal(hand)
 const startX=clamp(hand.x+(heel?0:k*.025),-.44,.44)
 const startZ=clamp(hand.z+(heel?.03:-.205),-.28,.58)
 const across=heel?k*.149:k*.15+sin(open)*.45
 const along=heel?-.47:.34+.23*cos(open)
 const weight=smooth(0,.31,t)
 const height=.12+.22*swing+(1-weight)*max(0,hand.y-.12)
 const turn=w*smooth(0,.072,seconds)
 hips(o,.794+.061*swing,w*(.27+.73*land))
 o.tilt(o.bones.Spine1,(heel?.266:.127)*swing,(.31*open-k*.34)*swing,-k*.164*turn)
 o.tilt(o.head,-.14*swing,.32*open*turn,0)
 o.plantFoot(-k,-k*(heel?.213:.179),.104,planted,.063,w*land)
 o.plantFoot(k,startX+(across-startX)*weight,height,startZ+(along-startZ)*weight,heel?-.57*swing:.19,w)
 const b=o.bones
 if(!heel)o.aim(b[swingFoot+'Foot'],b[swingFoot+'Toe0'],k*.58+open*.31,-.5+.45*swing,1,w)
 strikeBalance(o,heel?-k:k,t,.23,w)
}

// A held pass is still cancellable. Show the intended side with a glance
// and a shift of weight, leaving the running stride free until release.
export function setForPass(o,p,load,power,speed){
 const v=load.aim,c=cos(p.face),s=sin(p.face)
 const side=v.x*c-v.z*s,front=v.x*s+v.z*c
 const gaze=clamp(Math.atan2(side,front||.001),-1,1)
 const w=smooth(.05,.37,power),foot=p.dribbleFoot
 const step=1-smooth(.8,3.6,speed)
 o.actor.position.x-=w*foot*.039*step
 o.tilt(o.bones.Spine1,.091*w,(.29*gaze+.108*foot)*w,-.095*foot*w)
 o.tilt(o.head,-.086*w,(.39*gaze-.104*foot)*w,0)
 if(step>0){
  o.plantFoot(-foot,-foot*.16,.105,.073,.088,w*step)
  o.plantFoot(foot,foot*.18,.135,.103-.041*power,.063,w*step)
 }
 for(const name of sides){
  const k=name==='L'?1:-1
  arm(o,name,k,.64,-.77,.31*k*foot,.33,-.39,.44,w*(.5+.39*step))
 }
}

// The planted foot carries the weight while the working ankle meets the
// moving ball. Rotate the pivot only after solving in the player's frame.
export function skillPose(o,p,m){
 const v=trickAt(p,m.clock)
 if(!v)return
 const {kind,t,k,lean,blend:w,yaw,boot,pass,lift}=v
 const spin=kind==='spin',sole=spin||kind==='roll'||kind==='drag'||kind==='vcut'
 const fake=kind==='fake',step=kind==='step',body=kind==='body'
 const b=o.bones,lag=sin(2*PI*t)*k
 const tilt=spin?.55*sin(yaw):lean
 const weight=body||fake?.81:1
 const low=.059+.049*abs(tilt)+(spin?.066:.015)
 hips(o,.859-low,w*weight)
 o.actor.position.x+=.056*tilt*w
 o.tilt(b.Pelvis,.061*w,-.174*lag*w,-.049*tilt*w)
 o.tilt(b.Spine1,(.144+(sole?.09:.021))*w,(.29*lag-.19*tilt)*w,-.278*tilt*w)
 o.tilt(o.head,.051*w,(spin?-k*.46:-.26*lag+.11*tilt)*w,.17*tilt*w)
 hand.set(m.ball.x,m.ball.y,m.ball.z);o.root.worldToLocal(hand)
 const x=hand.x*cos(yaw)-hand.z*sin(yaw),z=hand.z*cos(yaw)+hand.x*sin(yaw)
 // Don't switch both arms abruptly when a foot changes at a contact.
 const lead=spin?cos(PI*t):kind==='switch'||kind==='heel'?1-2*smooth(.18,.68,t):
  step||body||fake||kind==='elastic'?1-2*smooth(.29,.65,t):-.78
 const sweep=lead*k*.74+.16*lag
 if(fake)strikeBalance(o,-k,t-.37,.77,w)
 for(const s of sides){
  const foot=s==='L'?1:-1,working=foot===boot
  if(!fake){
   const forward=foot*sweep
   const spread=.34+.28*abs(tilt)+(spin?.24:0)-.17*forward
   const lift=.27*abs(tilt)+.31*forward
   arm(o,s,foot,spread,-.88+lift,.04+forward,
    .04-.22*forward,-.61+lift,.56+.47*forward,w*.93)
  }
  if(working){
   let ax=x+boot*.044,az=z-.177,ay=.117+.047*pass,pitch=.13
   let control=pass
   if(sole){
    ay=.123+.164*lift;az=z-.125;pitch=.031
    if(kind==='roll')ax=x-boot*(.11-.18*t)
   }else if(step){
    const sweep=clamp(t/.61,0,1)*PI
    ax=x-boot*.279*cos(sweep)
    az=z-.172+.182*lift;ay=.111+.204*lift
    pitch=-.184*lift
    control=lift
   }else if(fake){
    ax=boot*.162;az=-.397*pulse(t/.53)+.19*pulse((t-.36)/.57)
    ay=.113+.28*pulse(t/.63);pitch=-.71*pass
   }else if(kind==='heel'){
    az=z+(t<.37?.048:-.137)
    pitch=t<.37?-.67:.135
   }else if(kind==='switch')ax=x+foot*.14
   else if(kind==='elastic')ax=x+foot*(.29*smooth(.22,.55,t)-.138)
   else if(body)ax+=k*.04
   o.plantFoot(foot,clamp(ax,-.415,.415),ay,clamp(az,-.41,.507),pitch,w*control)
  }else if(step&&t>.47){
   const exit=pulse((t-.47)/.41)
   o.plantFoot(foot,x+k*.062,.11+.048*exit,z-.182,.12,exit)
  }else if(!body){
   const along=clamp((.31-t)*p.trick.speed*p.trick.duration,-.27,.18)
   const across=clamp((.37-t)*1.34,-.18,.19)
   const base=foot*.186+(kind==='roll'||kind==='switch'||spin?k*across:0)
   const y=.104+(spin?.092*pulse((t-.38)/.31):0)
   o.plantFoot(foot,base,y,along,.043,w*(sole?.88:.64)*pass)
  }
 }
 if(spin)o.pivot.rotation.y=yaw
 aboveTurf(o)
}

export function shoulderPose(o,p){
 const load=abs(p.brace)
 if(load<.025)return
 const side=sign(p.brace)
 const k=side>0?'L':'R',free=side>0?'R':'L'
 o.actor.position.x+=.029*p.brace
 o.tilt(o.bones.Spine1,.11*load,.215*p.brace,-.173*p.brace)
 o.tilt(o.head,-.08*load,-.18*p.brace,.21*p.brace)
 arm(o,k,side,.24,-.89,-.32,.14,-.28,.94,load)
 arm(o,free,-side,.68,-.71,.26,.31,-.48,.73,load*.77)
}
