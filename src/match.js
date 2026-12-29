import {openingMinute,pendingDeal} from './black-envelope.js'
import {touchEvidence,crossing,goalCheck,inspect} from './video-referee.js'
import {stoppage,interruption,stamp,played,tickMatch,expired} from './match-time.js'
import {clamp} from './data.js'
import {onList} from './farm-tickets.js'
import {matchGuest} from './match-day.js'
import {lineupFor} from './squad.js'
import {gameDirection,setCamera,trackPlay} from './head-view.js'
import {beginTrick,localSide,trickAt,driveTrick,advanceTricks,automaticTrick} from './tricks.js'
import {ready,opponent,starter,away} from './career.js'
import {distance as dist,carry,flight,passTarget} from './football.js'
import {drive,separate,shield,heavyTouch,receive as trapBall,resetContact,settleContact,knockedLoose,trappingStep,trappingFoot} from './footwork.js'
import {shape,defend} from './defence.js'
import {systems,selectedSystem,clubSystem,roleSlot,selectedApproach,clubApproach} from './formations.js'
import {pitchConditions,netContact} from './ball-physics.js'
import {attackPlan,support,meetPass,release,groundPass,groundTarget,coordinate,callRun,clearLane,scanReturn,playReturn} from './team-play.js'
import {officials,trackOfficials,offsideAtPass,line} from './officials.js'
import {setPiece,choose,restartStep,turnKick} from './set-pieces.js'
import {keeperPlan,advanceSave,advanceCradle,keeperContact,catchBall,holdBall,canCatch} from './keeper.js'
import {challenge,advanceChallenge,contest,press,foulStep,crossTarget,aerial} from './duels.js'
import {advanceInput,buttons,releaseInput} from './match-input.js'
import {cross,lob,crossPoint,lobPoint} from './cross.js'
import {followUp,looseShot,punch,blockShot} from './rebound.js'
import {tacklePose} from './tackle.js'
import {launchShot,measureShot,traceShot,openingGoal} from './shots.js'
const {max,min,abs,hypot,sign}=Math
const maxJockeyPace=3.16
const teamStats=()=>({possession:0,attempts:0,passes:0,shots:0,saves:0,tackles:0,fouls:0})
function turn(p,dx,dz,dt,rate=14){
 const diff=Math.atan2(dx,dz)-p.face
 p.face+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*rate))
}
export class Match{
 constructor(c,notify,seconds=125,quick=false,random=Math.random){
  this.random=random
  this.c=c;this.notify=notify;this.foe=opponent(c);this.seconds=seconds
  this.exhibition=quick
  this.isAway=!quick&&away(c)
  this.invited=onList(c,this.isAway,quick)
  this.guest=quick?undefined:matchGuest(c)
  this.fitness=quick?100:ready(c);this.start=quick||starter(c)?0:57
  this.stamina=this.fitness;this.time=0;this.clock=0;this.minute=this.start;this.cam=0
  this.officials=officials();this.players=[];releaseInput(this)
  this.result={score:[0,0],scoring:[],reviews:[],shots:[],teams:[teamStats(),teamStats()],goals:0,assists:0,passes:0,note:6}
  this.stoppage=stoppage(this.start>=45?2:1)
  this.interval=0;this.review=null;this.video=false
  this.pitch=pitchConditions(c)
  this.ball={x:0,z:0,y:.125,vx:0,vz:0,vy:0,spin:0,dip:0,pitch:this.pitch}
  this.elapsed=0
  this.contenders=[]
  this.formations=[selectedSystem(c),clubSystem(this.foe)]
  this.approaches=[selectedApproach(c),clubApproach(this.foe)]
  this.block=0;this.charge=0;this.passSeconds=.6;this.skill=0;this.last=null;this.celebrate=0;this.hold=.72
  const roster=lineupFor(c,this.foe)
  for(let side=0;side<2;side++)for(let j=0;j<11;j++){
   const system=this.formations[side],dir=side?1:-1
   const [x,z]=systems[system].spots[j]
   const profile=roster[side*11+j]
   this.players.push({...profile,side,j,dir,system,job:systems[system].roles[j],x:-x*dir,z:-z*dir,vx:0,vz:0,
    face:side?0:Math.PI,ax:x,az:z,age:0,kick:0,stun:0,save:null,dribbleFoot:profile.foot})
  }
  if(!quick&&pendingDeal(c)){
   // The purchased opener happened before the playable kick-off. Keep
   // the original starter flag, ceremony and the substitute's 57' entry.
   this.minute=Math.max(this.start,openingMinute)
   this.time=(this.minute-this.start)*seconds/90
   openingGoal(this.result,this.players[21].number,openingMinute)
  }
  this.me=this.players[roleSlot(c.role)]
  this.reset(0)
  this.awaiting=true
 }
 changePlan(){
  const system=this.formations[0]=selectedSystem(this.c)
  this.approaches[0]=selectedApproach(this.c)
  this.tactics=this.call=null
  for(const p of this.players){
   p.mark=p.scanOwner=p.run=null
   if(p.side)continue
   const [ax,az]=systems[system].spots[p.j]
   Object.assign(p,{system,ax,az,job:systems[system].roles[p.j]})
  }
 }
 act(p,kind,duration,extra){
  p.action={kind,start:this.clock,duration,...extra}
 }
 impact(effect,kind,force,at=this.ball){
  const dx=at.x-this.me.x,dz=at.z-this.me.z
  const range=hypot(dx,dz)
  const across=this.cam===2?dz*Math.sin(this.viewYaw)-dx*Math.cos(this.viewYaw):this.cam===1?-dz:dx
  const pan=clamp(across/(this.cam===1?44:this.cam===2?5+range:18+range*.56),-.74,.74)
  this.notify(effect,{kind,range:range*(this.cam===1?.6:1),pan,force:clamp(force,0,1)})
 }
 isOffside(p){
  if(!this.offside?.includes(p))return false
  traceShot(this,'offside')
  setPiece(this,'offside',1-p.side,p.x,p.z)
  return true
 }
 reset(team){
  this.celebrate=0
  this.partners=null
  this.owner=this.call=null;this.turnover=-Infinity
  this.netImpact=this.tactics=this.foul=this.dead=this.offside=null
  for(const o of this.officials)o.signal=null
  for(const p of this.players){
   p.action=p.challenge=p.save=p.mark=p.scanOwner=null
   p.runZ=p.protect=p.trick=null;resetContact(p)
   p.fatigue??=0
   p.recover=0;p.keeper=p.j?null:'idle'
   if(!p.j){p.setWeight=0;p.gather=p.delivery=p.cradle=p.air=null}
   p.x=-p.ax*p.dir;p.z=-p.az*p.dir;p.face=p.side?0:Math.PI;p.vx=p.vz=p.kick=p.stun=0
  }
  if(!team&&this.me.j!==10){
   const st=this.players[10]
   st.x=this.me.x;st.z=this.me.z;this.me.x=0;this.me.z=.4
  }
  const taker=team?this.players[21]:this.me
  for(const p of this.players){
   if(p!==taker&&hypot(p.x,p.z)<9.15)p.z=-p.dir*9.6
  }
  // A second player can stand in the centre circle on the kicking side.
  // Leave an actual short option even when the career player is a winger.
  const partner=this.players.find(p=>p.side===team&&p!==taker&&(p.job==='ss'||p.job==='am'))||
   this.players.find(p=>p.side===team&&p!==taker&&(p.job==='cm'||p.job==='st'))
  if(partner){
   partner.x=-taker.dir*4.32;partner.z=-taker.dir*.57
   partner.face=Math.atan2(-partner.x,-partner.z)
  }
  this.last=this.passer=this.queued=null
  this.take(taker)
  Object.assign(this.ball,{x:0,z:0,y:.12,vx:0,vz:0})
  this.hold=.76;this.block=.5;this.charge=0;this.skill=0
 }
 // Recorded button taps are instantaneous. Keyboard and touch have
 // separate down/up events and can build power until release.
 key(code,down,touch=false){this.command(buttons[code],down,false,touch)}
 get passPower(){
  if(!this.passLoad)return 0
  const held=this.clock-this.passLoad.start
  return held+1e-8>=this.passSeconds?1:.055+.945*held/this.passSeconds
 }
 loadPass(action,mode){
  const queued=!this.owner&&!this.dead
  if(queued)this.queue(mode)
  this.passLoad={action,mode,start:this.clock,aim:this.input(),driven:!!this.keys.finesse,queued,nextScan:this.clock}
  this.aimPass()
 }
 aimPass(){
  const load=this.passLoad,v=this.input()
  if((v.x||v.z)&&(v.x!==load.aim.x||v.z!==load.aim.z)){
   load.aim=v;load.focus=null;load.nextScan=this.clock
  }
  load.driven||=!!this.keys.finesse
  if(load.queued&&this.queued){
   this.queued.until=this.clock+.81
   this.queued.aim=load.aim;this.queued.power=this.passPower;this.queued.placed=load.driven
  }else if(!load.queued&&!this.dead&&this.clock>=load.nextScan){
   // Keep the preferred outlet in simulation time. Drawing a preview
   // more often on a fast screen must not alter the pass.
   load.focus=this.passChoice(this.me,load.mode,load.aim,this.passPower,load.driven,load.focus).q
   load.nextScan=this.clock+1/24
  }
 }
 finishPass(){
  this.aimPass()
  const {mode,aim,driven,queued,focus}=this.passLoad,power=this.passPower
  this.passLoad=null
  if(queued){
   if(this.queued)this.queued.until=this.clock+.81
   return
  }
  if(this.owner!==this.me||this.me.stun||this.me.challenge||this.charge||this.pendingShot)return
  if(this.dead)choose(this,mode,power,aim)
  else this.passOrRedirect(this.me,mode,aim,power,driven,focus)
 }
 command(action,down,keyboard=false,touch=false){
  if(!action||action==='skill'||action==='gesture')return
  const k=this.keys,was=k[action],shot=action==='shoot'
  const mode={pass:'short',through:'through',loft:'loft'}[action]
  if(!down)k[action]=false
  if(this.over||this.review||this.interval>0||this.foul||this.celebrate>0||down&&was)return
  if(!down&&action===this.passLoad?.action){this.finishPass();return}
  if(down&&(mode||shot||action==='flick')&&this.passLoad){
   if(this.passLoad.queued)this.queued=null
   this.passLoad=null
  }
  if(down&&this.awaiting&&(mode||shot||['up','down','left','right','flick','feint'].includes(action))){
   this.awaiting=false;this.hold=0
  }
  if(this.dead&&action!=='camera'){
   if(this.dead.run==null){
    if(this.dead.turn&&(action==='left'||action==='right')){
     k[action]=down
     turnKick(this,+!!k.right-+!!k.left,0)
     return
    }
    if(this.owner===this.me){
     if(down&&mode){
      if((keyboard||touch)&&this.dead.kind!=='throw'&&this.dead.kind!=='penalty')this.loadPass(action,mode)
      else choose(this,mode)
     }
     if(down&&shot)this.charge=.06
     if(!down&&shot&&this.charge)choose(this,'shot',this.charge)
    }else if(down&&mode&&this.owner.side===0)this.dead.request=true
   }
   k[action]=down;return
  }
  if(down){
   k[action]=true
   if(this.passLoad)this.aimPass()
   if(action==='camera'){setCamera(this,(this.cam+1)%3);return}
   if(action==='chip'||action==='finesse'){
    if(this.owner===this.me&&!this.charge&&!this.passLoad)this.modifier={action,at:this.clock}
    return
   }
   if(mode||shot||action==='flick')this.modifier=null
   if(shot&&this.pendingShot){this.finishShot(true);return}
   if(action==='pass'&&this.owner===this.me&&(this.charge||this.pendingShot)){
    this.charge=0;this.pendingShot=null;this.dribble('fake',localSide(this.me,this.input()))
    return
   }
   if(action==='slide')challenge(this,this.me,true)
   if(action==='feint')automaticTrick(this)
   if(action==='flick')this.pushBall(Math.sin(this.me.face),Math.cos(this.me.face),true)
   const defending=(this.owner||this.last)?.side===1&&this.receiver!==this.me&&!this.second
   if(mode){
    if(defending){
     if(action==='loft')challenge(this,this.me,true)
    }else if((keyboard||touch)&&!this.charge&&!this.pendingShot&&
      (this.owner===this.me||this.receiver===this.me||this.second&&dist(this.me,this.ball)<13)){
     this.loadPass(action,mode)
    }else this.passOrCall(mode)
   }
   if(shot){
    if(this.owner===this.me)this.charge=.05
    else if(this.receiver===this.me||!this.owner&&(this.second||this.ball.y>.47)&&dist(this.me,this.ball)<13)this.queue('shot')
    else this.tackle()
   }
  }else if(shot&&this.charge){
   if(this.owner===this.me){
    if(keyboard){
     // The plant step is also the window for a fake or low driven shot.
     this.pendingShot={at:this.clock+.15,power:this.charge,aim:this.input(),place:k.finesse,style:this.shotStyle()}
     this.act(this.me,'prepare',.15,{mode:'shot',foot:this.me.dribbleFoot})
    }else this.shoot(this.me,this.charge)
   }
   this.charge=0
  }else if(this.modifier?.action===action){
   if(this.clock-this.modifier.at<.42)callRun(this,action==='finesse')
   this.modifier=null
  }
 }
 finishShot(low){
  const s=this.pendingShot
  this.pendingShot=null
  if(this.owner===this.me&&!this.me.stun&&!this.foul&&!this.dead&&!this.over&&this.celebrate<=0)
   this.shoot(this.me,s.power,s.aim,s.place,low?'driven':s.style)
 }
 dribble(kind,side,chain=false){
  const p=this.me
  const first=chain&&p.trick&&this.clock-p.trick.start<.248&&['drag','body','roll'].includes(p.trick.kind)?p.trick:null
  if(this.owner!==p||this.dead||this.foul||p.stun||this.over||this.celebrate>0||this.pendingShot||this.passLoad||this.charge)return
  if(!first&&(this.skill>0||this.stamina<6))return
  const move=beginTrick(this,p,kind,side,{face:first?.face})
  this.skill=move.duration+.58+(65-p.stats.touch)*.006
  this.skillKind=kind
  if(!first)this.stamina-=6
 }
 pushBall(x,z,lift){
  const p=this.me
  if(this.owner!==p||this.dead||p.stun||this.skill>0||this.pendingShot)return
  this.give(p,this.ball.x+x*4,this.ball.z+z*4,lift?3.9:8.5,lift?4.6:.55,'touch')
  this.feint=1
  this.offside=null;this.skill=.75
 }
 input(){
  const k=this.keys
  const x=+!!k.right-+!!k.left,z=+!!k.down-+!!k.up
  const m=hypot(x,z)||1
  return gameDirection(this,x/m,z/m)
 }
 queue(mode){
  // Buffer a first-time pass or volley just before the ball arrives.
  const {vx,vz}=this.me,speed=hypot(vx,vz)
  const run=speed>1.6?{x:vx/speed,z:vz/speed}:null
  this.queued={mode,until:this.clock+.81,aim:this.input(),run,placed:!!this.keys.finesse,style:this.shotStyle()}
 }
 controlPose(p){
  const b=this.ball
  const foot=trappingFoot(p,b.x,b.z)
  this.act(p,'control',.245,{foot,height:b.y})
  p.dribbleFoot=foot;p.stride=foot>0?0:.5
 }
 take(p,follow=true){
  touchEvidence(this,p)
  if(this.attempt){
   traceShot(this,this.attempt.side===p.side?'stopped':'block')
   this.attempt=null
  }
  const previous=this.owner||this.last
  const received=this.receiver===p&&p.side===this.last?.side&&!this.shot&&!this.rebound
  const incoming=follow&&received
  const next=incoming&&p!==this.me&&this.nextTouch?.player===p?this.nextTouch:null
  if(!incoming||this.request?.player!==p||this.request.until<this.clock)this.request=null
  this.call=this.nextTouch=this.passLoad=this.pendingShot=this.gesture=this.modifier=null
  if(previous&&previous.side!==p.side)this.turnover=this.clock
  this.offside=null
  const receive=follow&&(p.j||received)&&this.last&&this.last!==p&&!this.shot
  const queued=follow&&p===this.me&&(this.receiver===p||this.second)&&this.queued?.until>=this.clock&&this.queued
  this.queued=null
  if(p.side!==this.last?.side||this.shot||this.rebound)this.passer=null
  this.charge=0
  if((this.receiver||this.openPass)&&this.last&&p!==this.last&&p.side===this.last.side&&!this.shot&&!this.rebound){
   this.passer=this.last
   this.result.teams[p.side].passes++
   if(this.last===this.me){this.result.passes++;this.result.note+=.16}
  }
  if(this.owner)this.owner.trick=null
  p.run=p.cut=p.trick=null;p.runSide=0
  this.openPass=false
  this.owner=p;p.age=0
  if(!receive||!p.dribbleFoot)p.dribbleFoot=p.foot
  p.stride=p.dribbleFoot>0?0:.5;p.outsideUntil=0
  this.last=null;this.receiver=null;this.shot=false;this.block=received?.112:.153
  this.lastTouch=p;this.rebound=this.second=null;this.restart=null
  const b=this.ball
  const pace=hypot(b.vx,b.vz)
  p.trap=0
  if(receive&&pace>3.2){
   this.controlPose(p)
   trapBall(p,b,p.stats.touch/100)
  }
  else{b.vx*=.17;b.vz*=.17;b.vy=0}
  b.spin=b.dip=b.rollSpeed=0
  if(next&&playReturn(this,p,next))return
  if(queued){
   const {mode,aim,placed}=queued
   if(mode==='shot')this.shoot(p,.61,aim,placed,queued.style)
   else this.passOrRedirect(p,mode,aim,queued.power,placed)
  }else if(receive&&pace>3.2)this.impact('touch','control',pace/18)
 }
 give(p,x,z,v,vy=0,kind='pass'){
  p.trick=null
  this.offside=offsideAtPass(this,p)
  p.runX=p.x+(p.x>x?1:-1)*2.7;p.runZ=p.z*p.dir
  if(!p.j)p.keeper='ready'
  const b=this.ball,dx=x-b.x,dz=z-b.z,d=hypot(dx,dz)||1
  this.launch={x:b.x,z:b.z}
  this.second=this.rebound=null
  let heading=Math.atan2(dx,dz)
  if(kind!=='slide'){
   const ready=p.action?.kind==='prepare'||p.action?.kind==='control'&&p.age<.025
   const moving=b.y<.45&&hypot(p.vx,p.vz)>2.3
   const foot=ready&&p.action.foot||(moving?trappingFoot(p,b.x,b.z):(b.x-p.x)*dz-(b.z-p.z)*dx>.055*d?1:-1)
   this.act(p,kind,kind==='shot'?.45:.34,{height:b.y,foot,x:b.x,z:b.z})
   if(b.y<.45&&(kind==='pass'||kind==='through')){
    // A soft lay-off behind the support leg can be played with the
    // heel. For angled passes the instep supplies part of the turn.
    const delta=heading-p.face
    if(Math.cos(delta)<-.78&&v<13.5&&d<12&&dist(p,b)<.74){
     p.action.heel=true
     p.action.foot=trappingFoot(p,b.x,b.z)
     heading=p.face
    }else{
     if(Math.cos(delta)<.64){
      p.action.approach=p.face
      if(!moving&&!ready)p.action.foot=trappingFoot(p,b.x,b.z)
     }
     p.action.open=Math.sin(delta)*.57
     heading-=p.action.open
    }
   }
   // Only the pass travels backwards. A runner can open the hips for
   // contact, but must keep the support stride going down the pitch.
   if(p===this.me&&moving){
    const line=Math.atan2(p.vx,p.vz)
    heading=line+.51*Math.sin(heading-line)
   }
  }
  p.face=heading;p.kick=.38
  const roll=kind==='loft'||kind==='cross'||kind==='punt'?-.16:kind==='roll'?.96:.79
  Object.assign(b,{vx:v*dx/d,vz:v*dz/d,vy,spin:0,dip:0,rollSpeed:v*roll})
  if(kind==='shot')launchShot(this,p)
  else this.attempt=null
  this.owner=null;this.receiver=null;this.shot=false;this.last=this.lastTouch=p;this.block=.14;this.restart=null
  this.charge=0;this.passLoad=this.request=this.nextTouch=this.queued=null;this.openPass=false
  this.flightTime=0
  if(kind!=='throwRelease'&&kind!=='roll'&&kind!=='overarm'){
   const type=b.y>1.38?'header':kind==='shot'||kind==='cross'||kind==='touch'?kind:'pass'
   this.impact('kick',type,v/(type==='shot'?30:21))
  }
 }
 pass(p,q,mode='short',power,aim,firm=this.keys.finesse){
  if(!q)return
  this.result.teams[p.side].attempts++
  if(mode==='punt'||mode==='overarm'){
   const punt=mode==='punt',b=this.ball
   const t=punt?clamp(dist(q,b)/21,1.94,2.88):clamp(dist(q,b)/17,.86,1.88)
   const x=clamp(q.x+q.vx*t*.49,-32,32),z=clamp(q.z+q.vz*t*.49,-48,48)
   const d=hypot(x-b.x,z-b.z)
   const lift=4.905*t+((punt?1.34:.56)-b.y)/t
   this.give(p,x,z,min(31,d/t*(1+.018*t+.0022*d)),lift,mode)
   if(punt)p.action.foot=-1
   this.receiver=q;this.target={x,z,mode}
   return
  }
  if(mode==='cross')return cross(this,p,q,power)
  if(mode==='loft')return lob(this,p,q,power)
  if(mode==='throw'){
   const {x,z}=q,d=dist(q,this.ball),time=clamp(d/14,.68,1.46)
   this.ball.y=1.97
   const lift=4.905*time+(.31-this.ball.y)/time
   this.give(p,x,z,min(31,d/time*1.09),lift,'throwRelease')
   this.receiver=q;this.target={x,z,mode}
   return
  }
  const through=mode==='through',driven=p===this.me&&mode==='short'&&firm
  const b=this.ball
  const target=groundPass(p,q,through,b,power,aim,driven)
  const {length,pace}=target
  const weak=p.dribbleFoot!==p.foot
  const err=(100-p.stats.pass)*.012*min(1,length/18)*(weak?1.16:1)*(1+.27*p.fatigue)
  const error=err*(this.random()-.5)/max(.1,length)
  const x=clamp(target.x+(target.z-b.z)*error,-32.9,32.9)
  const z=clamp(target.z-(target.x-b.x)*error,-50.6,50.6)
  this.give(p,x,z,pace,mode==='roll'?-.68:.26,through?'through':mode==='roll'?'roll':'pass')
  const inStride=(q.vx*b.vx+q.vz*b.vz)>pace*1.82
  this.receiver=q;this.target={x,z,mode,inStride}
 }
 // This selection is pure so the ring and radar can show the same
 // receiver that will be used on release, without consuming match RNG.
 passChoice(p,mode,aim,power,driven,focus){
  const cross=mode==='loft'&&p.z*p.dir>21&&abs(p.x)>12&&aim.z*p.dir>-.65&&aim.x*sign(p.x)<=0
  if(cross){
   const q=crossTarget(this,p,power,aim)
   if(q&&q.z*p.dir>26&&abs(q.x)<17)return {q,mode:'cross'}
  }
  const q=mode==='loft'&&power==null?passTarget(this.players,p,aim,mode):
   groundTarget(this,p,aim,mode,power,driven&&mode==='short',focus)
  return {q,mode}
 }
 get passGuide(){
  const load=this.passLoad
  if(!load||this.owner!==this.me||this.dead)return null
  const v=this.input(),aim=v.x||v.z?v:load.aim
  const p=this.me,b=this.ball,power=this.passPower
  const focus=aim.x===load.aim.x&&aim.z===load.aim.z?load.focus:null
  const {q,mode}=this.passChoice(p,load.mode,aim,power,load.driven,focus)
  if(!q)return {q:null,...this.spaceDirection(p,aim)}
  const t=mode==='cross'?crossPoint(this,p,q):mode==='loft'?lobPoint(this,q,power):
   groundPass(p,q,mode==='through',b,power,aim,mode==='short'&&load.driven)
  return {q,x:t.x-b.x,z:t.z-b.z}
 }
 get passPreview(){return this.passGuide?.q||null}
 spaceDirection(p,aim){return aim.x||aim.z?aim:{x:Math.sin(p.face),z:Math.cos(p.face)}}
 passOrRedirect(p,mode,aim,power,driven=this.keys.finesse,focus){
  const direction=aim||{x:0,z:p.dir}
  const choice=this.passChoice(p,mode,direction,power,driven,focus)
  if(choice.q||power==null)return this.pass(p,choice.q,choice.mode,power,direction,driven)
  // When the whole sector is empty, play into grass. Keep the ball
  // live for both sides instead of pulling the pass backwards.
  const b=this.ball
  const v=this.spaceDirection(p,direction)
  const length=mode==='loft'?10+power*25:mode==='through'?7+power*21:4+power*16
  const space={x:b.x+v.x*length,z:b.z+v.z*length,vx:0,vz:0}
  if(mode==='loft')this.pass(p,space,mode,power)
  else{
   const roll=(2.29+.034*length)*this.pitch.roll
   const speed=Math.sqrt(2*roll*length+5)*(driven&&mode==='short'?1.32:1.04)
   this.result.teams[p.side].attempts++
   this.give(p,space.x,space.z,speed,.23,mode==='through'?'through':'pass')
   this.target={x:space.x,z:space.z,mode}
  }
  this.receiver=null;this.openPass=true
 }
 passOrCall(mode='short'){
  const p=this.owner||this.receiver
  if(this.receiver===this.me||this.second&&dist(this.me,this.ball)<13){this.queue(mode);return}
  if(!p||p.side){this.tackle();return}
  if(p!==this.me){
   if(p.keeper==='hold')return
   const remaining=this.owner?0:dist(p,this.ball)/max(4,hypot(this.ball.vx,this.ball.vz))
   this.request={player:p,mode,until:this.clock+.94+min(2.9,remaining)}
   this.notify('info','Pas istedin')
   return
  }
  this.passOrRedirect(p,mode,this.input())
 }
 shotStyle(){return this.keys.chip?'chip':this.keys.driven?'driven':this.keys.power?'power':'normal'}
 shoot(p,power,direction=p===this.me?this.input():null,place=p===this.me&&this.keys.finesse,style=p===this.me?this.shotStyle():'normal'){
  const range=abs(p.z-p.dir*52.5),hero=p===this.me
  const weak=p.dribbleFoot!==p.foot
  const error=(hero?(105-p.stats.shot)*.021+(100-this.fitness)*.014:
   (105-p.stats.shot)*.033)*(weak?1.21:1)
  const keeper=this.players[11*(1-p.side)]
  const chip=style==='chip',driven=style==='driven',placed=place&&!driven&&!chip
  if(hero&&this.restart==='freeKick'&&direction?.bearing!=null){
   // Strike along the chosen run instead of looking for a corner.
   // Even an almost straight effort keeps its sign and size. Account
   // for the decay of sidespin on the way to the target distance.
   const strength=1+(p.stats.shot-63)*.0034-(weak?.032:0)
   const pace=strength*(chip?13+power*7:driven?20+power*13:
    style==='power'?21+power*15:placed?16.8+power*9.1:17.7+power*9.7)
   const span=clamp(direction.range,6,34)
   const travel=span/pace
   const time=travel*(1+(.018+.002*pace)*travel)
   const turn=clamp(direction.turn*span/2.6,-1,1)
   const spin=chip||driven?0:-turn*(placed?.53:.206)
   const dip=driven?2.9:chip?-.42:placed?.21:.81*power
   const lift=.29+power*power*3.27+max(0,power-.88)*4.36
   const vy=driven?.55+power*1.31:clamp((lift-.12)/time+.5*(9.81+dip)*time+(chip?1.35:0),.4,9.3)
   const curve=spin*(1/.68-(1-Math.exp(-.68*time))/(.68*.68*time))
   const bearing=direction.bearing+curve+(this.random()-.5)*error*(placed?.014:.022)
   this.give(p,this.ball.x+span*Math.sin(bearing),this.ball.z+span*Math.cos(bearing),pace,vy,'shot')
   measureShot(this)
   this.lastShot={player:p,time:this.clock}
   this.ball.spin=spin
   this.ball.dip=dip
   this.ball.rollSpeed=pace*(chip?-.24:driven?.48:placed?.09:.23)
   p.action.style=style
   this.shot=true
   return
  }
  const viewAim=hero&&this.cam===2&&!direction?.x&&!direction?.z?Math.sin(this.viewYaw):0
  const crosshair=direction?.x||viewAim
  const aim=abs(crosshair)>.06?crosshair:0
  const opening=abs(keeper.x)>.36?-sign(keeper.x):-sign(p.x)
  const side=sign(aim)||opening||(this.random()>.5?1:-1)
  const pressure=this.players.some(q=>q.side!==p.side&&dist(q,p)<1.65)
  // A hurried finish or one taken across the run loses precision and
  // weight. Don't place every AI effort at full stretch in the corners.
  const rushed=!hero&&!chip&&this.random()<(pressure?.45:abs(p.vx)>3.1?.34:.15)
  if(rushed)power*=.68
  // A light straight shot follows the centre line. Build the usual
  // corner assistance progressively, leaving explicit lateral aim intact.
  const assisted=style==='normal'?2.13*clamp((power-.34)/.19,0,1):2.13
  const x=side*(chip?1.34:placed?3.03:aim?2.84:hero?assisted:rushed?this.random()*1.6:2.18+this.random()*1.06)
  const spread=(this.random()-.5)*error*(1+range*.029)*(pressure?1.42:1)*(placed?.55:1)
  const speed=1+(p.stats.shot-63)*.0034-(weak?.032:0)
  const pace=chip?clamp(hypot(range,x-p.x)/1.39,8.5,22):speed*(driven?20+power*13:style==='power'?22+power*16:(placed?16:18)+power*(placed?10:15))
  const time=hypot(range,x-p.x)/pace
  const spin=placed?side*.47:0
  const bend=spin*min(time,1.3)*range*.44
  const lift=chip?clamp(time*5.25+.29+power*.91,4.1,9.3):
   driven?.55+power*1.31:clamp(time*4.94+(power-.33)*2.8+max(0,power-.84)*7,.4,8.7)
  this.give(p,x+spread+p.dir*bend,p.dir*52.5,pace,lift,'shot')
  measureShot(this,placed?'finesse':style)
  this.lastShot={player:p,time:this.clock}
  this.ball.spin=spin
  this.ball.dip=driven?2.9:chip?-.42:placed?.21:.81*power
  this.ball.rollSpeed=pace*(chip?-.24:driven?.48:placed?.09:.23)
  p.action.style=style
  this.shot=true
 }
 tackle(){challenge(this,this.me,false)}
 move(p,dx,dz,speed,dt,look=null){
  const hero=p===this.me
  const headView=hero&&this.cam===2&&!p.trick&&!this.dead&&this.celebrate<=0
  if(headView){
   // A player facing the camera heading can't sprint backwards or
   // shuffle at the same pace as a straight run down the touchline.
   const forward=(dx*Math.sin(this.viewYaw)+dz*Math.cos(this.viewYaw))/max(.01,hypot(dx,dz))
   speed=min(speed,4.05+max(0,forward)*3.6+min(0,forward)*.91)
  }
  const fatigue=hero?clamp((25-this.stamina)/25,0,1):p.fatigue
  let targetSpeed=speed*(1-fatigue*.105)
  // On leaving a backpedal, finish the pivot on the supporting foot
  // before accelerating. Keep the requested run for steering below.
  if(hero&&!headView&&p.jockey>.2&&speed>maxJockeyPace){
   const along=dx*Math.sin(p.face)+dz*Math.cos(p.face)
   if(along<.72*hypot(dx,dz))targetSpeed=min(targetSpeed,max(2.2,hypot(p.vx,p.vz)))
  }
  drive(p,dx,dz,targetSpeed,dt,this.pitch.traction*(1-fatigue*.11),hero)
  const pace=hypot(p.vx,p.vz)
  const free=hero&&!p.trick&&!p.stun&&!this.dead&&!this.foul&&!this.celebrate
  // Close marking uses short lateral or retreating steps. On a run the
  // legs follow momentum even if a pass or the ball is behind the player.
  const run=free&&!headView&&(pace>maxJockeyPace||speed>maxJockeyPace&&(dx||dz)&&pace>.12)
  if(p.j){
   const facing=look===this.ball&&p!==this.owner&&!run&&!this.dead&&!this.celebrate&&!p.stun
   const ready=facing?clamp((5.32-pace)/1.79,0,1):0
   p.jockey+=(ready-p.jockey)*(1-Math.exp(-dt*14))
   p.shuffle=(p.shuffle+dt*min(2.6,pace/1.35))%1
  }
  if(p.kick&&!run&&!(headView&&pace>1.2))return
  if(headView){
   const x=Math.sin(this.viewYaw),z=Math.cos(this.viewYaw)
   const across=dx*z-dz*x,forward=dx*x+dz*z
   const angle=this.viewYaw+Math.atan2(across,max(.25,forward))*.48
   turn(p,Math.sin(angle),Math.cos(angle),dt,21)
   return
  }
  if(free&&(!look||run)&&(dx||dz)&&pace<1.45){
   // Start a reversal during the final braking step, before the new
   // stride has to carry the player's weight in the opposite direction.
   turn(p,dx,dz,dt,18)
  }else if(run&&(look||p.kick))turn(p,p.vx,p.vz,dt,17)
  else if(look){if(dist(p,look)>.045)turn(p,look.x-p.x,look.z-p.z,dt,17)}
  else if(pace>.43)turn(p,p.vx,p.vz,dt)
 }
 update(dt){
  if(this.review||this.over)return
  this.elapsed+=dt
  while(this.elapsed+1e-10>=1/120){
   this.elapsed-=1/120
   this.step(1/120)
   if(this.review||this.over){this.elapsed=0;break}
  }
 }
 finishPeriod(){
  if(this.stoppage.half===2)return this.fullTime()
  traceShot(this,'ended')
  this.result.firstDuration=Math.round(played(this)*60)
  this.result.halfScore=this.result.score.slice()
  this.time=(45-this.start)*this.seconds/90
  this.minute=45
  this.stoppage=stoppage(2)
  this.goalTime=-Infinity
  releaseInput(this)
  this.reset(1)
  this.hold=0
  this.interval=2.6
  this.notify('halftime',this.result.halfScore)
 }
 fullTime(){
  if(this.over)return
  traceShot(this,'ended')
  this.over=true
  const r=this.result
  r.duration=Math.round(played(this)*60)
  r.note=clamp(r.note+(r.score[0]>r.score[1]?.52:-.17),3,10)
  this.notify('end',r)
 }
 goalStep(dt){
  this.celebrate-=dt
  const b=this.ball,winner=this.celebrant,elapsed=this.clock-this.goalTime
  const [first,second]=this.partners
  flight(b,dt,true)
  const before=this.netImpact
  netContact(this,dt)
  if(this.netImpact!==before)this.impact('wipe','net',this.netImpact.force)
  for(const p of this.players){
   if(p.save){advanceSave(this,p,dt);continue}
   p.kick=max(0,p.kick-dt)
   p.bump*=Math.exp(-dt*8)
   const join=p.side===this.goalSide&&p.j&&elapsed>.17+p.j*.009
   if(join&&p===winner){
    const dx=this.partyX-p.x,dz=this.partyZ-p.z
    const meet=elapsed>1.19&&dist(first,p)<3.2
    this.move(p,dx,dz,min(4.85,hypot(dx,dz)*2.9),dt,meet?first:null)
   }else if(join&&(p===first||p===second)){
    const dx=this.partyX+(p===first?.47:-1.15)*this.goalFlank-p.x
    const dz=this.partyZ+(p===first?-.78:.29)*winner.dir-p.z
    this.move(p,dx,dz,min(7.5,hypot(dx,dz)*3.8),dt,winner)
   }else if(join&&dist(p,winner)<18){
    const dx=winner.x-p.x,dz=winner.z-p.z
    this.move(p,dx,dz,clamp((hypot(dx,dz)-1.3)*2,0,5.8),dt,winner)
   }else{
    this.move(p,0,0,0,dt,elapsed>.12?b:null)
   }
  }
  for(let i=0;i<22;i++)for(let j=i+1;j<22;j++)separate(this.players[i],this.players[j])
  if(this.celebrate<=0){
   if(expired(this))this.finishPeriod()
   else this.reset(1-this.goalSide)
  }
 }
 step(dt){
  if(this.over||this.review)return
  this.clock+=dt
  trackPlay(this,dt)
  advanceTricks(this)
  if(this.awaiting)return
  if(this.interval>0){
   this.interval=Math.max(0,this.interval-dt)
   if(!this.interval)this.notify('whistle')
   return
  }
  if(this.passLoad)this.aimPass()
  for(const p of this.players)if(p.action&&this.clock>=p.action.start+p.action.duration){
   const finished=p.action
   if(finished.kind==='prepare'&&p!==this.me&&this.celebrate<=0)release(this,p,finished)
   if(p.action===finished)p.action=null
  }
  trackOfficials(this,dt)
  if(this.foul){foulStep(this,dt);return}
  if(this.dead){
   restartStep(this,dt)
   return
  }
  if(this.celebrate>0){this.goalStep(dt);return}
  if(this.hold>0){this.hold-=dt;return}
  if(!tickMatch(this,dt))return this.finishPeriod()
  advanceInput(this)
  if(this.second&&this.clock>this.second.until)this.second=null
  const b=this.ball,m=this.me
  let poss=this.owner
  if(poss)this.result.teams[poss.side].possession+=dt
  const side=(poss||this.last)?.side
  this.skill-=dt;this.block-=dt
  if(this.charge){
   this.charge+=dt*1.2
   if(this.charge>=1){if(poss===m)this.shoot(m,1);this.charge=0;poss=this.owner}
  }
  const v=this.input(),run=this.keys.run&&this.stamina>1
  const closeControl=(this.keys.shield||this.keys.slow)&&poss===m
  const sprint=run&&!closeControl&&(v.x||v.z)
  this.stamina=clamp(this.stamina+dt*(sprint?-(4.9+(100-this.fitness)*.049+(60-m.stats.stamina)*.035):2.3+m.stats.stamina*.039),0,Math.max(24,this.fitness))
  const speed=(2.85+m.stats.pace*.024)*(sprint?1.55:1)*(.84+this.fitness*.0019)*(poss===m?.93:1)*(this.skill>1.16?1.13:1)*(this.charge?.69:1)*(closeControl?.62:1)
  const arriving=!poss&&this.receiver&&this.flightTime<3.2
  const defenceLine=side==null?0:line(this.players,side?1:-1)
  const plan=shape(this)
  coordinate(this,plan,defenceLine)
  for(const p of this.players){
    p.kick=max(0,p.kick-dt);p.stun=max(0,p.stun-dt);p.age+=dt
    settleContact(p,dt)
    p.protect=p===poss&&p.j&&(p!==m||this.keys.shield)?shield(this,p):null
    if(p!==m&&p.j){
     const load=clamp((hypot(p.vx,p.vz)-5.4)/2.3,0,1)
     p.fatigue=clamp(p.fatigue+dt*(load*(.059+(60-p.stats.stamina)*.00063)-.019),0,1)
    }
    if(p.save){advanceSave(this,p,dt);continue}
    if(p.cradle){advanceCradle(this,p,dt);continue}
    if(p.challenge){advanceChallenge(this,p,dt);continue}
    if(p.stun>0){this.move(p,0,0,0,dt);continue}
    if(p===m){
     const ground=this.target?.mode==='short'||this.target?.mode==='through'||this.target?.mode==='roll'
     if(this.second&&this.queued?.until>=this.clock&&!v.x&&!v.z&&dist(p,b)<5.5){
      const lead=clamp(dist(p,b)/max(5,hypot(b.vx,b.vz)),0,.21)
      const dx=b.x+b.vx*lead-p.x,dz=b.z+b.vz*lead-p.z
      this.move(p,dx,dz,min(speed,6*hypot(dx,dz)),dt,b)
     }else if(arriving&&this.receiver===p&&(!v.x&&!v.z||ground&&this.skill<1.16||this.queued?.until>=this.clock)){
      // Aiming a one-touch pass across the pitch must not steer the
      // receiving stride out of the path of the incoming pass.
      const redirect=this.queued?.until>=this.clock
      const stride=redirect?this.queued.run:v
      const target=meetPass(this,p,stride),gap=dist(p,target)
      const look=gap>1.18?null:ground&&(stride?.x||stride?.z)?{x:p.x+stride.x,z:p.z+stride.z}:target.onward?null:b
      this.move(p,target.x-p.x,target.z-p.z,min(sprint?7.15:6.35,gap*5.6,target.pace??Infinity),dt,look)
     }else if(poss?.side&&(this.keys.shield||this.keys.pass)){
      const follow=this.keys.pass&&!this.keys.shield&&!v.x&&!v.z
      const dx=follow?b.x-p.x:v.x,dz=follow?b.z-p.z:v.z
      const gap=dist(p,b)
      // Jockey at close range. Even the fastest defender needs shorter
      // steps when moving sideways or backing away from an opponent.
      const marking=this.keys.shield&&!sprint&&gap<(p.jockey>.5?7:5.5)
      let pace=follow?min(5.9,gap*4):speed*(this.keys.shield?.7:1)
      if(marking){
       const toward=((b.x-p.x)*dx+(b.z-p.z)*dz)/max(.01,gap)
       pace=min(pace,2.62+.44*toward)
      }
      const watch=!this.keys.shield||marking||!dx&&!dz
      this.move(p,dx,dz,pace,dt,watch?b:null)
      if(follow&&this.block<=0&&this.clock>=p.recover)press(this,p,poss)
     }else if(poss===p&&p.trick){
      driveTrick(this,p,dt,v,speed)
     }else{
      const q=p.protect
      let away=null
      if(q){
       const gap=dist(q,p)
       // Keep the chest partly open on a moving shield, instead of
       // twisting the whole running stride through ninety degrees.
       away={x:2*p.x-q.x+v.x*gap*1.32,z:2*p.z-q.z+v.z*gap*1.32}
      }
      this.move(m,v.x,v.z,speed,dt,away)
     }
     continue
    }
    const attack=p.side===side,intercept=plan.chase[p.side]
    const speedGap=(p.stats.pace-60)*.024
    let x,z,lookAhead,watch=false,onward=false,closing=3,pace=4.57+speedGap+(p.side?0:this.c.bonds[2]*.005)
    if(!p.j){
     const plan=keeperPlan(this,p)
     const danger=p.keeper==='rush'||this.shot&&this.last?.side!==p.side?1:
      p.keeper==='ready'?clamp((24-dist(p,b))/20,0,.72):0
     p.setWeight+=(danger-p.setWeight)*(1-Math.exp(-dt*9))
     if(p.save){advanceSave(this,p,dt);continue}
     if(plan.claim)closing=10
     x=plan.x;z=plan.z;pace=plan.pace
    }else if(p===this.owner){
     const plan=attackPlan(this,p,defenceLine)
     x=plan.x;z=plan.z;pace=plan.pace+(plan.pace>3?speedGap+(p.stats.touch-60)*.012:0)
    }else if(arriving&&this.receiver===p){
     const target=meetPass(this,p)
     lookAhead=scanReturn(this,p)
     onward=target.onward
     x=target.x;z=target.z;pace=min(pace+1.92,target.pace??Infinity)
    }else if(!poss&&intercept.player===p){
     x=intercept.x;z=intercept.z;pace+=1.78
    }else if(!poss&&(plan.farPost?.p===p||plan.guard?.p===p)){
     const lane=attack?plan.farPost:plan.guard
     x=lane.x;z=lane.z;pace+=1.42;watch=true
    }else if(attack){
     const clear=arriving&&clearLane(this,p)
     const target=clear||support(this,p,defenceLine)
     x=target.x;z=target.z
     if(clear)watch=true
     if(target.burst)pace+=1.15
    }else{
     if(plan.press===p&&(poss?.j||poss?.keeper==='feet')&&this.block<=0&&p.recover<=this.clock&&this.owner===poss){
      press(this,p,poss)
      if(p.challenge)continue
     }
     const target=defend(this,p,plan,pace)
     x=target.x;z=target.z;pace=target.pace;watch=target.watch
    }
    const d=hypot(x-p.x,z-p.z)
    watch=watch||p!==this.owner&&!onward&&(!p.j||d<.83||this.receiver===p&&d<1.7)
    // When beaten, turn the hips into the recovery sprint. Only shuffle
    // facing the ball while slowing down or stepping into the challenge.
    if(p.j&&watch&&hypot(p.vx,p.vz)>4&&(b.x-p.x)*p.vx+(b.z-p.z)*p.vz<0)watch=false
    const look=p.keeper==='hold'?p.delivery?.q||{x:p.x,z:p.z+p.dir}:p.action?.kind==='prepare'?{x,z}:lookAhead|| (watch?b:null)
    this.move(p,x-p.x,z-p.z,min(pace,d*(arriving&&this.receiver===p?5.6:closing)),dt,look)
  }
  for(let i=0;i<22;i++)for(let j=i+1;j<22;j++)separate(this.players[i],this.players[j],this,dt)
  if(this.owner){
   const p=this.owner,hero=p===m,tech=p.stats.touch/100
   if(!p.j&&p.keeper==='hold'){holdBall(this,p);return}
   const cut=p.cut&&this.clock-p.cut.start<p.cut.duration?p.cut:null
   const touch=carry(b,p,dt,tech,trickAt(p,this.clock),hero?closeControl:!!cut?.shield)
   if(touch){
    const pace=hypot(p.vx,p.vz)
    if(pace>2)this.impact('touch','touch',pace/8)
   }
   if(abs(b.z)>52.62||abs(b.x)>34.12){this.out(x0,y0,z0);return}
   if(contest(this))return
   if(p.j&&knockedLoose(p,b,hero&&closeControl)){
    // Keep the existing ball momentum. No automatic possession transfer
    // or foul on a shoulder challenge, and no pass credited for a spill.
    this.owner=this.passer=this.request=this.pendingShot=this.passLoad=this.queued=null
    this.charge=this.flightTime=0;this.block=0
    this.last=this.lastTouch=p
    p.recover=this.clock+.21
    this.act(p,'lostBalance',.33,{foot:p.dribbleFoot,impact:p.unsteady})
    return
   }
   const keeper=this.players[11*(1-p.side)]
   if(p.j&&(this.block<0||keeper.action?.kind==='smother')&&keeperContact(keeper,b)){
    catchBall(this,keeper)
    if(hero)this.notify('info','Kaleci topu aldı')
   }
   return
  }
  this.flightTime+=dt
  const x0=b.x,y0=b.y,z0=b.z
  const hitFrame=flight(b,dt)
  if(this.attempt)traceShot(this,hitFrame?'post':null)
  if(hitFrame){
   if(this.shot&&b.z*b.vz<0)looseShot(this,null)
   this.impact('post','post',hypot(b.vx,b.vy,b.vz)/20);this.notify('nearMiss')
  }
  if(b.bounceSpeed>1.25)this.impact('touch','bounce',b.bounceSpeed/8)
  if(abs(b.z)>52.62||abs(b.x)>34.12){this.out();return}
  if(contest(this))return
  const velocity=hypot(b.vx,b.vz)
  // A loose ball belongs to the first reachable player, independent of
  // which team was constructed first.
  const nearby=this.contenders
  nearby.length=0
  const aerialOrder=b.y>=.53
  for(const p of this.players){
   if(p.stun||p.challenge&&!this.shot||p===this.rebound&&this.block>0)continue
   if(p===this.last&&(this.second?p.kick>.17:this.block>-.23))continue
   p.ballGap=dist(p,b)
   if(aerialOrder)p.ballClosing=p.ballGap>.001?
    ((b.x-p.x)*(p.vx-b.vx)+(b.z-p.z)*(p.vz-b.vz))/p.ballGap:0
   if(p.ballGap<=5.8)nearby.push(p)
  }
  if(nearby.length>1)nearby.sort((a,c)=>{
   const gap=a.ballGap-c.ballGap
   if(!aerialOrder||abs(gap)>.025)return gap
   const closing=c.ballClosing-a.ballClosing
   if(abs(closing)>.05)return closing
   // An exact aerial tie belongs to the goal-side player. This removes the
   // home-team bias caused by the stable construction order of both squads.
   return +(a.side===this.last?.side)-+(c.side===this.last?.side)
  })
  for(const p of nearby){
   const keeper=!p.j,gap=p.ballGap
   if(!keeper&&aerial(this,p,gap))return
   const hand=keeper&&keeperContact(p,b)&&this.last?.side!==p.side
   const wall=p.action?.kind==='wallJump'
   if(!hand&&keeper&&(p.save||this.shot&&this.last?.side!==p.side))continue
   const block=this.shot&&!keeper
   let reach=wall?.54:block?.44:p===this.receiver?(b.y<.48?.94:.69):.61
   if(!block&&!keeper&&this.receiver&&p.side!==this.receiver.side&&b.y<.48){
    // A player facing away can't trap a passing ball at full lateral
    // reach. Opening the hips and stepping into its path extends the foot.
    const front=((b.x-p.x)*Math.sin(p.face)+(b.z-p.z)*Math.cos(p.face))/max(.01,gap)
    const alert=plan.chase[p.side].player===p&&this.flightTime>.14
    reach=.32+clamp((front+.28)*.26,0,.28)+(alert?.065:0)
   }
   const volley=this.second&&!keeper&&b.y>=.53&&b.y<1.38&&gap<.59
   const down=p.challenge?.slide?tacklePose(true,this.clock-p.challenge.start).down:0
   if(!hand&&!volley&&(gap>reach||b.y>(wall?2.08:block?1.73-down*.95:1.18)))continue
   if(p!==m&&clearLane(this,p))continue
   if(p===this.receiver&&b.y<.48&&trappingStep(p,b)>0)continue
   if(this.isOffside(p))return
   if(hand&&!this.shot&&b.y>1.63&&this.players.some(q=>q.side!==p.side&&!q.stun&&dist(q,b)<1.63)){
    // In traffic, punch the ball out of the six-yard box instead of
    // reaching through the attacker for an uncontested catch.
    punch(this,p)
    return
   }
   if(this.shot&&keeper&&hand)this.result.teams[p.side].saves++
   if(this.shot&&(keeper?hand&&!canCatch(this,p):p.challenge||velocity>17)){
    // A block or a parry leaves a live ball, not an automatic catch.
    blockShot(this,p)
    return
   }
   if(this.shot)traceShot(this,keeper&&hand?'save':'block')
   if(!keeper&&this.second&&followUp(this,p))return
   if(volley&&b.y>1.18)continue
   const firstTime=p===m&&(this.receiver===p||this.second)&&this.queued?.until>=this.clock
   if(!keeper&&!this.shot&&!firstTime&&heavyTouch(p,b,p.stats.touch/100,this.receiver===p,p===m&&(this.keys.shield||this.keys.slow))){
    this.controlPose(p)
    this.receiver=this.queued=this.passer=null
    this.lastTouch=this.rebound=p;this.block=.145
    this.impact('touch','control',velocity/20)
    return
   }
   if(keeper&&this.shot)this.notify('info','Kaleci kurtardı')
   if(hand)catchBall(this,p)
   else this.take(p)
   return
  }
 }
 awardGoal(attacking){
  const b=this.ball,touch=this.lastTouch
  if(this.attempt?.side===attacking)traceShot(this,'goal')
  interruption(this,'goal')
  this.result.score[attacking]++
  this.scorer=this.last||touch;this.goalSide=attacking;this.celebrate=2.38
  this.result.scoring.push({
   ...stamp(this),side:attacking,score:this.result.score.slice(),
   number:this.scorer.number,own:this.scorer.side!==attacking,you:this.scorer===this.me
  })
  this.goalTime=this.clock
  this.celebrant=this.scorer.side===attacking?this.scorer:this.players[11*attacking+10]
  this.goalFlank=sign(this.celebrant.x)||sign(b.x)||1
  const leader=this.celebrant
  this.partyX=clamp(leader.x+this.goalFlank*4.3,-30,30)
  this.partyZ=clamp(leader.z+leader.dir*1.2,-48,48)
  this.partners=this.players.filter(p=>p.side===attacking&&p.j&&p!==leader)
   .sort((a,b)=>dist(a,leader)-dist(b,leader)).slice(0,2)
  this.celebration=(this.result.scoring.length-1)%3
  this.charge=0;this.queued=this.passLoad=null
  for(const p of this.players)p.challenge=p.protect=null
  if(this.scorer===this.me&&attacking===0){this.result.goals++;this.result.note+=1.54}
  if(this.passer===this.me&&this.scorer!==this.me&&attacking===0){this.result.assists++;this.result.note+=1.14}
  this.notify('goal',attacking)
 }
 out(x0,y0,z0){
  const b=this.ball,end=abs(b.z)>52.62,attacking=b.z<0?0:1
  const touch=this.lastTouch
  const directThrow=this.last&&touch===this.last&&this.receiver&&this.target?.mode==='throw'
  const spot=end&&crossing(b,x0,y0,z0)
  if(end&&!directThrow&&abs(spot.x)<3.66&&spot.y<2.44){
   inspect(this,goalCheck(this,attacking,spot),check=>{
    if(check?.decision==='offside'){
     traceShot(this,'offside')
     const {x,z}=check.runner.spot
     setPiece(this,'offside',1-attacking,x,z)
    }else this.awardGoal(attacking)
   })
   return
  }
  traceShot(this,'miss')
  if(this.shot&&end&&abs(b.x)<5.4&&b.y<3.5)this.notify('nearMiss')
  const side=1-touch.side,corner=end&&side===attacking
  const kind=corner?'corner':end?'goalKick':'throw'
  const x=corner?(sign(b.x)||1)*33.58:end?sign(b.x)*5.5:sign(b.x)*33.64
  const z=corner?sign(b.z)*52.04:end?sign(b.z)*47:clamp(b.z,-51,51)
  setPiece(this,kind,side,x,z)
 }
}
