import {T,group,box,flat,PI,scene,human} from './engine.js'
import {clamp} from './data.js'

const {min,max,sin,cos,abs,hypot}=Math
const pulse=u=>sin(PI*clamp(u,0,1))
const aimPoint=new T.Vector3(),hand=new T.Vector3()
const sides=['L','R']

// Aim the ankle behind the contact patch so the toe meets the leather.
// Use the actual ball at first touch and the release point on a follow-through.
function touchFoot(o,foot,x,y,z,amount){
 aimPoint.set(x,y,z)
 o.root.worldToLocal(aimPoint)
 const across=clamp(aimPoint.x+foot*.035,-.44,.44)
 const height=clamp(aimPoint.y,.104,.54)
 o.plantFoot(foot,across,height,clamp(aimPoint.z-.205,-.28,.59),.09,amount)
}

function hipPivot(o,pitch,roll,height,yaw=0){
 const {root,bones:b}=o
 if(!o.pivot){
  o.pivot=group(root)
  o.pivot.add(o.actor)
 }
 const pivot=o.pivot
 b.LThigh.getWorldPosition(aimPoint);b.RThigh.getWorldPosition(hand)
 root.worldToLocal(aimPoint.lerp(hand,.5))
 pivot.rotation.set(pitch,yaw,roll,'ZXY')
 pivot.position.set(0,height,0).sub(aimPoint.applyQuaternion(pivot.quaternion))
 return pivot
}

// Keep the ball enclosed between the forearms as the keeper pitches
// forward. On recovery the left knee moves under the chest first.
function cradlePose(o,p,m){
 const {bones:b,aim,tilt}=o,c=p.cradle
 const down=c.down,kneel=pulse(c.rise),bend=Math.sin(down*PI)
 const pivot=hipPivot(o,1.19*down+.18*c.load+.11*kneel,0,.84-.635*down-.07*c.load-.11*kneel)
 tilt(b.Spine1,.13*down+.16*c.load,0,0)
 tilt(o.head,-.38*down+.2*bend,0,0)
 for(const side of sides){
  const k=side==='L'?1:-1
  const thigh=b[side+'Thigh'],calf=b[side+'Calf'],foot=b[side+'Foot']
  const trail=k<0?kneel:0
  aim(thigh,calf,k*.22,-1+.74*down,-1.02*down+.42*bend+.19*trail)
  aim(calf,foot,k*.12,-1+.94*down+.46*trail,-1.26*down-.46*bend)
  aim(foot,b[side+'Toe0'],k*.12,-.48+.46*down,1-1.95*down-.94*trail)
  if(k>0&&c.rise>0)o.plantFoot(k,.22,.1,.065+.21*kneel,.08,min(1,c.rise*2.4))
 }
 let floor=0
 for(const side of sides)for(const key of ['Foot','Toe0','Calf']){
  floor=max(floor,(key==='Toe0'?.035:.08)-b[side+key].getWorldPosition(hand).y)
 }
 pivot.position.y+=floor
 for(const side of sides){
  const k=side==='L'?1:-1
  aimPoint.set(m.ball.x+k*p.dir*.112,m.ball.y-.02,m.ball.z+.03*p.dir)
  o.reach(b[side+'UpperArm'],b[side+'Forearm'],b[side+'Hand'],k,aimPoint,1,.018,.31,.65,-1)
 }
}

// Roll the skeleton about its hips. The shadow and the pitch-space heading
// stay level while the upper leg folds and the lower leg trails the dive.
function savePose(o,p,holding,ball){
 const {bones:b,aim,tilt,root}=o,s=p.save
 const direction=p.dir*s.side,angle=direction*s.roll
 const lean=sin(angle),up=cos(angle),air=s.extend*(1-s.rise)
 const brace=s.tuck*(1-s.rise),kneel=brace*sin(s.rise*PI)
 const pivot=hipPivot(o,.19*air+.29*brace,-angle,s.y,-.31*lean*brace)
 tilt(b.Spine1,.22*(1-air)+.13*brace,.06*lean,0)
 tilt(b.Head,-.09+.24*brace,.29*lean,.14*lean)
 for(const side of sides){
  const k=side==='L'?1:-1,top=k===-direction
  const thigh=b[side+'Thigh'],calf=b[side+'Calf'],foot=b[side+'Foot']
  const spread=k*(.31*(1-air)+(top?.28:.04)*air)
  const flex=.43+.46*s.load+(top?1.16:.55)*kneel
  const lift=s.side?(top?.33:-.14)*air+.38*brace:(k===1?1.42:-.34)*air
  const trailing=lean*(top?.54:.96)
  aim(thigh,calf,spread*up-trailing,-up-spread*lean+.1*air+(!s.side&&k===1?.44*air:0),
   flex*(1-air)+lift+.5*kneel)
  aim(calf,foot,.16*k*up-trailing,-up+(top?.35:.21)*air-.52*brace,
   -flex-(top?.74:.12)*air-.78*kneel)
  aim(foot,b[side+'Toe0'],k*.1*up-.46*lean,-.59*up+.06*air,1)
 }
 // Keep boots, knees and the lower shoulder above the grass during recovery.
 let floor=0
 for(const side of sides){
  for(const key of ['Foot','Toe0','Calf','UpperArm']){
   const clearance=key==='Toe0'?.032:key==='UpperArm'?.083:.088
   floor=max(floor,clearance-b[side+key].getWorldPosition(hand).y)
  }
 }
 pivot.position.y+=floor
 for(const side of sides){
  const k=side==='L'?1:-1
  const arm=b[side+'UpperArm'],fore=b[side+'Forearm'],palm=b[side+'Hand']
  const open=holding?0:1-s.extend+s.rise
  const spread=.114+open*.21
  const prop=!holding&&k===direction?brace:0
  aimPoint.set(s.handX*p.dir+k*spread*up,max(.07,s.handY-k*lean*spread-.21*prop-.16*open),s.handZ+.12*prop)
  const lower=k===direction
  o.reach(arm,fore,palm,lower?-k:k,root.localToWorld(aimPoint),1,.012,.64*air,.48,lower?-.98+1.12*abs(lean):-1)
 }
 if(holding){
  b.LHand.getWorldPosition(ball.position);b.RHand.getWorldPosition(hand)
  ball.position.lerp(hand,.5);ball.position.z+=.06*p.dir
  ball.position.y=max(.14,ball.position.y)
 }
}

function celebrate(o,p,m){
 const {bones:b,aim,tilt}=o,t=m.clock-m.goalTime
 const lift=clamp((t-.14)/.36,0,1),leader=m.celebrant
 if(p.side!==m.goalSide){
  tilt(b.Spine1,.16*lift,0,0)
  tilt(o.head,.33*lift,0,0)
  return
 }
 const main=p===leader,buddy=m.partners[0],mate=main?buddy:leader
 const gap=hypot(p.x-mate.x,p.z-mate.z)
 if(!main&&gap>14)return
 const pump=pulse((t-.61)/.63)+pulse((t-1.43)/.56)
 const wings=main&&m.celebration===0,fist=main&&m.celebration===1
 const jump=main&&m.celebration===2?clamp((t-.68)/.47,0,1):0
 o.actor.position.y+=1.11*jump*(1-jump)
 tilt(b.Spine1,-.13*lift,0,.065*lift*sin(t*7))
 tilt(o.head,-.16*lift,.22*lift*sin(t*4),0)
 for(const side of sides){
  const k=side==='L'?1:-1
  const up=wings?.05+.28*pump:fist?(k>0?-.51:1.9*pump):.69+1.06*pump
  aim(b[side+'UpperArm'],b[side+'Forearm'],k,up,-.22,lift)
  aim(b[side+'Forearm'],b[side+'Hand'],k*(wings?.91:.29),fist&&k<0?1.6:up,.25,lift)
 }
 if((main||p===buddy)&&gap<1.25){
  const weight=clamp((1.25-gap)*4,0,1)*clamp((t-1.33)*4.3,0,1)
  const side=main?'R':'L',k=main?-1:1
  aimPoint.set((p.x+mate.x)*.5,1.76+.14*pulse((t-1.5)/.78),(p.z+mate.z)*.5)
  o.reach(b[side+'UpperArm'],b[side+'Forearm'],b[side+'Hand'],k,aimPoint,weight,.075,.4,.45,-.5)
 }
}

// Overlay on the current stride. The actor's rest transforms are restored
// by animate() before each frame, including frames after a catch or a fall.
export function footballPose(o,p,m,ball){
 if(!o.bones){
  // The lightweight fallback rig has its own hip group and no skin.
  if(!p.j){
   const hips=o.body.parent,s=p.save
   hips.rotation.z=s?-p.dir*s.side*s.roll:0
   if(s)hips.position.y=max(s.y,.96*cos(s.roll))
  }
  return
 }
 const {bones:b,aim,actor,tilt}=o
 const a=p.action,kind=a?.kind,t=a?clamp((m.clock-a.start)/a.duration,0,1):0
 const weight=min(1,(1-t)*4.4),arc=pulse(t)
 const throwing=m.dead?.taker===p&&m.restart==='throw'
 const wall=m.dead?.wall.includes(p)
 const holding=m.owner===p&&p.keeper==='hold'&&!m.dead
 if(p.save){savePose(o,p,holding,ball);return}
 if(p.cradle){cradlePose(o,p,m);return}
 if(m.celebrate>0&&!kind)return celebrate(o,p,m)
 const takeoff=kind==='riseHeader',header=kind==='header'||takeoff
 const jumping=kind==='leap'||kind==='wallJump'
 const preparing=kind==='prepare',trap=kind==='control'
 const released=kind==='shot',lose=kind==='lostBalance',block=kind==='block'
 const opponent=m.owner&&m.owner.side!==p.side
 const feint=p===m.me&&p===m.owner&&m.skill>.93&&!m.dead?pulse((1.44-m.skill)/.51):0
 const plant=preparing?pulse(t*.84):0
 const speed=hypot(p.vx,p.vz),track=p.j&&!kind&&p!==m.owner&&!m.dead
 const carrying=p.j&&m.owner===p&&!m.dead&&!m.foul&&!m.celebrate
 const shielding=carrying&&p.protect&&!preparing
 const kickFoot=a?.foot||-1
 if(p.j&&!wall&&!m.dead&&!kind){
  const load=p.brake*.084
  actor.position.y-=load
  actor.position.x+=p.bank*.042
  tilt(b.Spine1,-p.brake*.16,0,-p.bank*.24-p.bump*.36)
  tilt(o.head,p.brake*.12,0,p.bank*.11)
 }
 if(shielding){
  const q=p.protect
  const side=Math.sign((q.x-p.x)*cos(p.face)-(q.z-p.z)*sin(p.face))||1
  actor.position.y-=.081
  tilt(b.Spine1,.21,.4*side,-.12*side)
  tilt(o.head,-.14,.24*side,0)
 }
 const jockey=track&&opponent&&hypot(p.x-m.ball.x,p.z-m.ball.z)<(m.tactics?.cover===p?6:3.7)&&speed<4
 if(track){
  const yaw=Math.atan2(m.ball.x-p.x,m.ball.z-p.z)-p.face
  tilt(o.head,0,sin(yaw)*(speed>4?.28:.52),0)
 }
 const ready=!p.j&&p.keeper!=='idle'&&!holding&&m.dead?.taker!==p
 const set=ready?p.setWeight*(1-min(1,speed/6)):0
 const slide=kind==='slide',stretch=kind==='standing'||kind==='steal'
 const cross=kind==='cross'||kind==='corner',strike=cross||kind==='freeKick'||kind==='goalKick'||kind==='punt'||kind==='clearance'
 const pass=kind==='pass'||kind==='through'||kind==='loft'||kind==='touch'
 const parry=kind==='parry'||kind==='punch'
 const delivery=holding&&p.delivery?.mode
 const low=kind==='scoop'||kind==='smother'
 const bend=low?(holding?clamp((.57-p.age)/.42,0,1):arc):delivery==='roll'?t:kind==='roll'?weight:0
 const w=slide?min(1,t*6.7,(1-t)*3.3):0
 const trip=m.foul?.victim===p?arc:0
 const lateral=p.vx*cos(p.face)-p.vz*sin(p.face)
 const shuffle=ready&&abs(lateral)>.4&&abs(lateral)>speed*.48
 const sway=sin(m.clock*14)*min(1,abs(lateral)*.48)
 if(slide){
  actor.position.y-=.775*w;tilt(b.Spine1,-.63*w,.23*w,.29*w)
  tilt(o.head,.29*w,0,0)
 }else if(stretch){
  actor.position.y-=.13*arc;tilt(b.Spine1,.26*arc,0,.15*arc)
 }else if(kind==='stumble'||lose){
  actor.position.y-=(lose?.046:.16)*arc+.29*trip
  tilt(b.Spine1,(lose?.24:.62)*arc+.29*trip,-.13*arc,.16*arc)
  tilt(o.head,-.17*arc,0,0)
 }else if(block){
  const recoil=pulse(t*1.44),high=a.height>.85
  actor.position.y-=.067*weight
  tilt(b.Spine1,(high?-.26:.24)*recoil,kickFoot*.29*weight,-kickFoot*.12*arc)
  tilt(o.head,.17*recoil,-kickFoot*.18*weight,0)
 }else if(header){
  const rise=clamp((a.height??2.15)-1.71,0,.61)
  const u=takeoff?(m.clock-a.start)/a.peak:1
  const jump=takeoff?u<1?u*(2-u):max(0,1-((m.clock-a.start-a.peak)/.28)**2):max(0,1-(t/.63)**2)
  actor.position.y+=rise*jump
  tilt(b.Spine1,takeoff?-.18*jump:.39*pulse(t*1.53),0,.09*arc)
  tilt(o.head,takeoff?-.13*jump:.32*pulse(t*2),0,0)
 }else if(preparing){
  actor.position.y-=.065*plant
  tilt(b.Spine1,.19*plant,-.36*plant,.16*plant)
  tilt(o.head,-.14*plant,.26*plant,0)
 }else if(trap){
  actor.position.y-=.056*arc
  tilt(b.Spine1,a.height>.75?-.18*arc:.18*weight,.15*a.foot*arc,0)
  tilt(o.head,.23*weight,0,0)
 }else if(feint){
  actor.position.y-=.11*feint
  tilt(b.Spine1,.24*feint,0,-.42*feint*m.feint)
 }else if(jockey){
  actor.position.y-=.077
  tilt(b.Spine1,.24,-.13*lateral,-.055*lateral)
 }else if(kind==='volley'){
  tilt(b.Spine1,-.29*weight,0,-kickFoot*.42*weight)
  actor.position.y+=.09*arc
 }else if(kind==='runUp'){
  tilt(b.Spine1,.22*t,-.34*t,.17*t)
 }else if(strike||pass||released){
  const snap=pulse(t*1.56)
  const posture=a.style==='chip'?-.16:a.style==='driven'?.52:pass?.12:.37
  tilt(b.Spine1,posture*snap,-kickFoot*((cross?.51:.4)*snap-.17*weight),-kickFoot*.19*weight)
  tilt(o.head,-.17*snap,0,0)
 }else if(throwing||kind==='throwRelease'){
  tilt(b.Spine1,throwing?-.13+.23*t:.32*weight,0,0)
 }else if(p.air){
  const lift=p.air.lift
  actor.position.y+=.39*lift
  tilt(b.Spine1,-.085*lift,0,0)
  tilt(o.head,(holding?.16:-.22)*lift,0,0)
 }else if(jumping){
  const jump=pulse((t-.12)/.75)
  actor.position.y+=(kind==='wallJump'?.37:.41)*jump-.056*pulse(t/.16)
  tilt(b.Spine1,.17*arc,0,0)
 }else if(!p.j&&m.dead?.taker!==p){
  if(delivery==='overarm'||kind==='overarm'){
   const twist=delivery?sin(t*PI)*.56-.31*t:-.31*weight
   tilt(b.Spine1,delivery?-.17*arc:.36*arc,twist,.16*twist)
   tilt(o.head,0,-twist*.67,0)
  }
  if(shuffle)tilt(b.Spine1,0,0,-.047*lateral)
  actor.position.y-=(ready?.065:0)+set*.082+bend*.42
  tilt(b.Spine1,(ready?.18:.03)+set*.16+bend*.48,0,0)
  tilt(o.head,-set*.15-bend*.15,0,0)
 }
 for(const s of sides){
  const left=s==='L',k=left?1:-1
  const thigh=b[s+'Thigh'],calf=b[s+'Calf'],foot=b[s+'Foot']
  const arm=b[s+'UpperArm'],fore=b[s+'Forearm'],palm=b[s+'Hand']
  const leg=(x,y,z,u,v,h,f=weight)=>{
   aim(thigh,calf,x,y,z,f);aim(calf,foot,u,v,h,f)
  }
  const reach=(x,y,z,u,v,h,f=weight)=>{
   aim(arm,fore,x,y,z,f);aim(fore,palm,u,v,h,f)
  }
  if(throwing||kind==='throwRelease'){
   if(throwing){
    const lift=kind==='throwIn'?t:0
    aimPoint.set(k*.108,1.93+.075*lift,-.145+.56*lift**3)
    o.reach(arm,fore,palm,k,o.root.localToWorld(aimPoint),1,.015,.93,.65)
   }else reach(k*.4,.38-.94*t,1,k*.11,-.12-.66*t,1)
   leg(k*.21,-1,left?.28:-.12,k*.11,-1,left?-.13:-.33)
  }else if(slide){
   if(left)leg(.64,.42,1,.26,-.49,-.85,w)
   else leg(-.14,.054,1,-.086,-.13,1,w)
   aim(foot,b[s+'Toe0'],k*.09,left?-.23:.82,.61,w)
   if(left)reach(.76,.11,.51,.24,.19,.91,w)
   else reach(-.34,-.89,-.49,-.26,-.91,.11,w)
  }else if(stretch){
   leg(k*.18,-.65,left?.28:.94,k*.12,-1,left?-.68:.61,arc)
   reach(k*.78,-.39,left?-.57:.25,k*.37,-.55,.58,arc)
  }else if(kind==='stumble'||lose){
   if(trip)leg(k*.24,-1,left?1.32:-.11,.16*k,left?-.91:-.39,left?-.49:-1,trip)
   reach(k*.72,-.19,1,k*.27,-.48,1,arc*(lose?.56:1))
  }else if(preparing){
   const shot=a.mode==='shot'||a.mode==='cross'
   if(left)leg(.2,-1,.35,.13,-1,-.28,plant)
   else leg(-.21,-1,shot?-.45:-.11,-.23,shot?-.23:-.65,-1,plant)
   reach(k*.91,-.42,-k*.58,k*.55,-.46,.42,plant)
  }else if(trap){
   const high=clamp((a.height-.21)*1.48,0,1)
   if(k===a.foot)leg(k*.17,-.96+high*.9,.93,k*.28,-1,-.22+high*.38,weight)
   else{
    // The receiving boot can lift while the other foot bears the weight.
    // Move the planted ankle back relative to the hips during the stride.
    const travel=clamp((.082-t*a.duration)*speed,-.29,.21)
    o.plantFoot(k,k*.165,.103,travel,.08,weight)
   }
   reach(k*.7,-.81,-.25,k*.33,-.41,.34,arc*.7)
  }else if(feint){
   if(k===m.feint){
    if(m.skillKind==='roll'||m.skillKind==='drag')touchFoot(o,k,m.ball.x,.23,m.ball.z,feint)
    else if(m.skillKind==='fake'||m.skillKind==='heel')leg(k*.22,-.84,.48,k*.2,-.64,-1,feint)
    else if(m.skillKind==='step')leg(k*(.22+.66*feint),-.72,.94,k*.44,-.83,.53,feint)
    else leg(k*.54,-.79,.87,k*.37,-.93,.34,feint)
   }
   reach(k*.9,-.5,-.34,k*.34,-.42,.47,feint)
  }else if(jockey){
   const shuffle=sin(m.clock*13+p.j)*min(1,speed*.55)
   const step=max(0,k*shuffle)
   reach(k*.77,-1,.15-k*shuffle*.16,k*.17,-.76,.54,.76)
   if(abs(lateral)>speed*.54||speed<1.6){
    leg(k*.37+shuffle*.35,-1,(left?.52:.29)+step*.29,k*.16+shuffle*.26,-1,-.44-.23*step)
   }

  }else if(block){
   if(k===kickFoot&&a.height<.75)touchFoot(o,k,a.x,a.height,a.z,weight*(1-t))
   else leg(k*.34,-1,k===kickFoot?.48:.23,k*.16,-1,-.42)
   reach(k*.24,-.84,.32,-k*.55,-.71,.13)
  }else if(kind==='volley'){
   if(k===kickFoot){
    const h=clamp((a.height-.76)*1.7,-.27,.85)
    leg(k*.46,h+.31,1,k*.21,h-.12,1)
    if(t<.2&&a.x!=null){
     aimPoint.set(a.x,a.height,a.z)
     o.root.worldToLocal(aimPoint)
     o.plantFoot(k,clamp(aimPoint.x,-.47,.47),clamp(aimPoint.y-.04,.35,1.3),aimPoint.z-.14,.42,1-t/.2)
    }
   }else leg(k*.17,-1,.17,k*.12,-1,-.19)
   reach(k,.23,-kickFoot*k*.57,k*.76,.08,.12)
  }else if(header||kind==='wallJump'||wall){
   if(wall||kind==='wallJump')reach(k*.27,-1,.27,-k*.72,-.88,.24)
   else reach(k*.92,-.27,.34,k*.35,-.6,.71)
   leg(k*.22,-1,left?.35+(header?.44*arc:0):.09,k*.13,-1,-.14-(wall?0:.63*arc))
  }else if(kind==='runUp'){
   if(!left)leg(-.12,-1,-.34,-.14,-.15,-1,t*t)
   reach(k*.74,-.61,-k*.45,k*.51,-.7,.42,t)
  }else if(strike||pass||released){
   const drive=released||strike
   if(k===kickFoot){
    const swing=a.style==='chip'?.6:a.style==='driven'?.49:.82
    const angle=drive?.51+pulse(t*1.52)*swing:.45+.42*pulse(t*1.36)
    leg(k*(cross?.29:.11),-cos(angle),sin(angle),k*(pass?-.29:.18),-cos(angle-.31),sin(angle-.31))
    aim(foot,b[s+'Toe0'],k*(pass?.44:.08),-.45+.65*arc,1,weight)
    if(a.x!=null&&t<.24)touchFoot(o,k,a.x,a.height,a.z,1-t/.24)
   }else{
    leg(k*.22,-1,.26,k*.13,-1,-.2-.45*arc)
    aim(foot,b[s+'Toe0'],k*.16,-.55-.26*arc,1,weight)
   }
   reach(k*.86,drive?-.31:-.57,-kickFoot*k*(.54-arc),k*.37,-.34,.59)
  }else if(shielding){
   reach(k*.82,-.46,-.54,k*.52,-.32,.38,.89)
   if(speed<1.6)leg(k*.34,-1,left?.67:.24,k*.21,-1,-.54)
  }else if(!p.j){
   if(holding){
    const handoff=delivery&&delivery!=='punt'?clamp((t-.09)*4,0,1):0
    const drop=delivery==='punt'?clamp((t-.52)*5,0,1):0
    const forward=.04+.04*handoff
    const offset=k*.11*(1-handoff)
    aimPoint.set(m.ball.x+offset*cos(p.face)-forward*sin(p.face),m.ball.y-.036-.05*handoff,
      m.ball.z-offset*sin(p.face)-forward*cos(p.face))
    if(left&&handoff)reach(.69,-.14,.68,.27,-.39,.81,handoff)
    o.reach(arm,fore,palm,k,aimPoint,(left?1-handoff:1)*(1-drop),.025,.24,.63)
    if(delivery==='punt'&&!left)leg(-.15,-.85,-.6+.87*drop,-.18,-.3,-1+1.5*drop,arc+.42*drop)
   }else if(kind==='overarm'){
    reach(k*.41,left?-.58:.55-1.42*t,left?-.26:1,k*.11,-.52,.83)
   }else if(kind==='punch'){
    const follow=weight*(1-.57*t)
    reach(.21*k+.54*a.side,.28+.8*follow,1,.07*k+.39*a.side,.59*follow,1)
   }else if(kind==='leap'||parry){
    reach(k*(parry?.69:.22),parry?(a.height??2)-1.03:.96,.74,k*.08,parry?.14:.97,.6)
   }else if(kind==='roll')reach(k*.27,-.63,1,k*.15,-.35,1)
   else if(p.keeper==='rush'){
    const spread=clamp((8-hypot(p.x-m.ball.x,p.z-m.ball.z))/5,0,1)
    reach(k*(.67+.62*spread),-.88+.5*spread,.29,k*.54,-.46-bend,.66+.42*bend)
    if(bend>.02){
     aimPoint.set(k*.21,.18,.63)
     o.reach(arm,fore,palm,k,o.root.localToWorld(aimPoint),bend,.02,.24,.63)
    }
   }else if(ready)reach(k*(.55+.3*set),-1,.22,k*.19,-.35+.29*set,.88)
   if(p.air){
    const lift=p.air.lift
    if(left)leg(.31,-.18,1,.08,-1,-.52,lift)
    else leg(-.18,-1,-.22,-.11,-1,-.55,lift)
   }else if(shuffle){
    const step=max(0,sway*k)
    leg(k*.33+sway*.27,-1,.43+.34*step,k*.21+sway*.29,-1,-.39-.23*step)
   }else if((ready||bend)&&speed<2.1){
    const width=.21+.117*set+.048*bend
    o.plantFoot(k,k*width,.099,k*.063,.08,min(1,(2.1-speed)*1.8))
   }
  }
 }
 if(carrying&&!feint&&!m.charge&&(!kind||trap)&&m.ball.y<.68){
  const phase=p.stride%1
  const foot=trap?a.foot:Math.floor(p.stride+.5)%2?-1:1
  const tap=trap?weight:max(0,1-min(phase,1-phase)*5)*min(1,speed)
  if(tap>.01)touchFoot(o,foot,m.ball.x,m.ball.y,m.ball.z,.88*tap)
 }
 if(slide||stretch||bend||trip||trap||block||preparing||feint||shuffle||jockey||strike||released||pass||shielding||p.brake>.21){
  const floor=min(b.LFoot.getWorldPosition(hand).y,b.RFoot.getWorldPosition(hand).y)
  const settle=released||pass||strike||shielding||preparing||trap
  actor.position.y+=settle?clamp(.099-floor,-.09,.14):max(0,.085-floor)
 }
 if(throwing||holding&&!delivery){
  b.LHand.getWorldPosition(ball.position);b.RHand.getWorldPosition(hand)
  ball.position.lerp(hand,.5)
  ball.position.y+=throwing?.066:0
  ball.position.x+=sin(p.face)*.05;ball.position.z+=cos(p.face)*.05
 }
}

// Rocketbox facial controls are in the head's local frame. Its X axis
// points up and Z points across the face. Always offset the bind pose.
function faceControls(b){
 const parts=sides.map(side=>{
  const names=['InnerEyebrow','OuterEyebrow','MouthCorner','Cheek','EyeBlinkBottom']
  return names.map(name=>{
   const bone=b[side+name]
   return {bone,rest:bone.position.clone()}
  })
 })
 const jaw=b.MJaw.quaternion.clone(),lip=b.MUpperLip.position.x
 return (smile,strain,disbelief,open)=>{
  b.MJaw.quaternion.copy(jaw)
  b.MJaw.rotateZ(.135*open)
  b.MUpperLip.position.x=lip+.0026*open
  for(const [inner,outer,mouth,cheek,lid] of parts){
   inner.bone.position.x=inner.rest.x+.0048*disbelief-.003*strain
   outer.bone.position.x=outer.rest.x+.003*smile-.002*disbelief
   cheek.bone.position.x=cheek.rest.x+.0035*smile
   mouth.bone.position.x=mouth.rest.x+.0058*smile-.0038*disbelief
   mouth.bone.position.z=mouth.rest.z*(1+.11*smile)
   lid.bone.position.x=lid.rest.x+.0019*(smile+strain)
  }
 }
}

export function playerReaction(o,p,m,event){
 const b=o.bones
 if(!b?.MJaw)return
 const face=o.faceControls??=faceControls(b)
 const t=m.clock
 const joy=m.celebrate>0&&p.side===m.goalSide
 const lift=m.celebrate>0?clamp((t-m.goalTime-.09)*3.2,0,1):0
 const smile=joy?lift*(p===m.celebrant?1:.75):0
 const failed=event&&event.kind!=='goal'&&event.shooter===p&&!m.second&&!m.celebrate
 const regret=failed?pulse((t-event.at)/1.48):0
 const hurt=m.foul?.victim===p||p.action?.kind==='stumble'
 const strain=clamp(hurt?.98:p.save?.extend||hypot(p.vx,p.vz)/9+m.charge*(p===m.owner?.83:0),0,1)
 const frown=max(regret,joy?0:lift)
 const breathe=.12+.09*sin(t*5+p.j)
 face(smile,strain,frown,max(smile*(.7+.29*sin(t*10)),.46*frown,strain*(.4+breathe)))
 if(p.save||p.cradle||p.action||p===m.owner||m.celebrate)return
 if(regret>0&&hypot(p.vx,p.vz)<3.8){
  o.tilt(o.head,-.24*regret,.17*sin(t*12)*regret,0)
  for(const side of sides){
   const k=side==='L'?1:-1
   b.Head.getWorldPosition(aimPoint)
   aimPoint.x+=k*.115*cos(p.face)
   aimPoint.z-=k*.115*sin(p.face)
   aimPoint.y+=.15
   o.reach(b[side+'UpperArm'],b[side+'Forearm'],b[side+'Hand'],k,aimPoint,regret,.053,.8,1,-.25)
  }
 }else if(m.dead?.kind==='penalty'&&p.j&&m.dead.taker!==p){
  o.tilt(b.Spine1,.14,0,0)
  o.tilt(o.head,-.13,0,0)
 }else if(p.j&&p.fatigue>.56&&hypot(p.vx,p.vz)<1.8){
  const tired=(p.fatigue-.56)*(.46+.1*sin(t*4))
  o.tilt(b.Spine1,tired,0,0)
  o.tilt(o.head,-tired*.67,0,0)
 }
}

export function makeOfficial(o,i){
 const actor=human(scene,{official:true,serial:i+22,skin:i%3,hair:1,shirt:'#48ecd5',trim:'#132327'})
 if(o.edge){
  const pole=actor.flag=group(actor.root)
  box(pole,.021,.66,.021,0,.28,0,'#1f2831')
  for(let x=0;x<2;x++)for(let y=0;y<2;y++)
   box(pole,.164,.141,.009,.085+x*.163,.385+y*.14,0,flat(x===y?'#ff520d':'#ffff28'))
 }
 return actor
}

export function moveOfficial(actor,o,m,dt){
 const {root,flag,bones:b,aim}=actor
 root.position.set(o.x,.017,o.z);root.rotation.y=o.face
 const running=hypot(o.vx,o.vz)
 actor.animate(dt,running,0,'',m.clock)
 if(!b)return
 const call=o.signal,raise=call?.kind==='offside'
 if(flag||call){
  const up=raise?1:call?.kind==='corner'?-.51:call?.kind==='throw'?.53:call?0:-1
  const dir=call?.kind==='throw'?o.edge*call.dir:-1
  const s=dir===1?'L':'R'
  const forward=flag?dir:0
  aim(b[s+'UpperArm'],b[s+'Forearm'],call&&!raise?forward:-.19,up,flag?.19:1)
  aim(b[s+'Forearm'],b[s+'Hand'],call&&!raise?forward:-.12,up,flag?.18:1)
  if(!flag){
   aim(b.LUpperArm,b.LForearm,.31,-.76,.53)
   aim(b.LForearm,b.LHand,-.68,.92,.17)
  }else{
   b[s+'Hand'].getWorldPosition(flag.position);root.worldToLocal(flag.position)
   flag.rotation.z=raise?.08:call?-dir*(PI*.5-up):2.94
   flag.rotation.y=call?0:.23*sin(m.clock*10)
  }
 }
}
