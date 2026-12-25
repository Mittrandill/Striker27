import {clamp,clubs} from './data.js'
import {ready,opponent,starter} from './career.js'
import {distance as dist,carry,flight,passTarget} from './football.js'
import {drive,separate,shield,heavyTouch,receive as trapBall} from './footwork.js'
import {shape,defend} from './defence.js'
import {systems,selectedSystem,clubSystem,roleSlot,selectedApproach,clubApproach} from './formations.js'
import {pitchConditions,deflect,netContact} from './ball-physics.js'
import {attackPlan,support,meetPass,release,groundPass,groundTarget,coordinate,callRun} from './team-play.js'
import {officials,trackOfficials,offsideAtPass,line} from './officials.js'
import {setPiece,choose,restartStep} from './set-pieces.js'
import {keeperPlan,advanceSave,advanceCradle,keeperContact,catchBall,holdBall,canCatch} from './keeper.js'
import {challenge,contest,press,foulStep,crossTarget,aerial} from './duels.js'
import {advanceInput,buttons,releaseInput} from './match-input.js'
import {cross} from './cross.js'
import {followUp,looseShot,punch} from './rebound.js'
import {launchShot,measureShot,traceShot} from './shots.js'
const {max,min,abs,hypot,sign}=Math
const teamStats=()=>({possession:0,attempts:0,passes:0,shots:0,saves:0,tackles:0,fouls:0})
const numbers=[1,2,4,5,3,6,8,18,11,7,9]
function turn(p,dx,dz,dt,rate=14){
 const diff=Math.atan2(dx,dz)-p.face
 p.face+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*rate))
}
export class Match{
 constructor(c,notify,seconds=125,quick=false,random=Math.random){
  this.random=random
  this.c=c;this.notify=notify;this.foe=opponent(c);this.seconds=seconds
  this.fitness=quick?100:ready(c);this.start=quick||starter(c)?0:57
  this.stamina=this.fitness;this.time=0;this.clock=0;this.minute=this.start;this.cam=0
  this.officials=officials();this.players=[];releaseInput(this)
  this.result={score:[0,0],scoring:[],shots:[],teams:[teamStats(),teamStats()],goals:0,assists:0,passes:0,note:6}
  this.pitch=pitchConditions(c)
  this.ball={x:0,z:0,y:.125,vx:0,vz:0,vy:0,spin:0,dip:0,pitch:this.pitch}
  this.elapsed=0
  this.contenders=[]
  this.formations=[selectedSystem(c),clubSystem(this.foe)]
  this.approaches=[selectedApproach(c),clubApproach(this.foe)]
  this.block=0;this.charge=0;this.skill=0;this.last=null;this.celebrate=0;this.hold=.72
  for(let side=0;side<2;side++)for(let j=0;j<11;j++){
   const system=this.formations[side],dir=side?1:-1
   const [x,z]=systems[system].spots[j]
   this.players.push({side,j,dir,system,job:systems[system].roles[j],x:-x*dir,z:-z*dir,vx:0,vz:0,face:side?0:Math.PI,ax:x,az:z,age:0,kick:0,stun:0,save:null})
  }
  this.me=this.players[roleSlot(c.role)]
  for(const p of this.players){
   const number=numbers[p.j]
   p.number=p===this.me?c.num:!p.side&&number===c.num?22:number
  }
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
  const pan=clamp((this.cam?-dz:dx)/(this.cam?44:18+range*.56),-.74,.74)
  this.notify(effect,{kind,range:range*(this.cam?.6:1),pan,force:clamp(force,0,1)})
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
   p.runZ=p.protect=null;p.bank=p.brake=p.bump=p.trap=0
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
  this.last=this.passer=this.queued=null
  this.take(taker)
  Object.assign(this.ball,{x:0,z:0,y:.12,vx:0,vz:0})
  this.hold=.76;this.block=.5;this.charge=0;this.skill=0
 }
 key(code,down){this.command(buttons[code],down)}
 command(action,down,keyboard=false){
  if(!action||action==='skill'||action==='gesture')return
  const k=this.keys,was=k[action],shot=action==='shoot'
  const mode={pass:'short',through:'through',loft:'loft'}[action]
  if(!down)k[action]=false
  if(this.over||this.foul||this.celebrate>0||down&&was)return
  if(down&&this.awaiting&&(mode||shot||['up','down','left','right','flick'].includes(action))){
   this.awaiting=false;this.hold=0
  }
  if(this.dead&&action!=='camera'){
   if(this.dead.run==null){
    if(this.owner===this.me){
     if(down&&mode)choose(this,mode)
     if(down&&shot)this.charge=.06
     if(!down&&shot&&this.charge)choose(this,'shot',this.charge)
    }else if(down&&mode&&this.owner.side===0)this.dead.request=true
   }
   k[action]=down;return
  }
  if(down){
   k[action]=true
   if(action==='camera'){this.cam=1-this.cam;return}
   if(action==='chip'||action==='finesse'){
    if(this.owner===this.me&&!this.charge)this.modifier={action,at:this.clock}
    return
   }
   if(mode||shot||action==='flick')this.modifier=null
   if(shot&&this.pendingShot){this.finishShot(true);return}
   if(action==='pass'&&this.owner===this.me&&(this.charge||this.pendingShot)){
    this.charge=0;this.pendingShot=null;this.dribble('fake',Math.sign(this.input().x)||1)
    return
   }
   if(action==='slide')challenge(this,this.me,true)
   if(action==='feint')this.dribble('body',sign(this.input().x)||1)
   if(action==='flick')this.pushBall(Math.sin(this.me.face),Math.cos(this.me.face),true)
   const defending=(this.owner||this.last)?.side===1&&this.receiver!==this.me&&!this.second
   if(mode){
    if(defending){
     if(action==='loft')challenge(this,this.me,true)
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
     this.act(this.me,'prepare',.15,{mode:'shot'})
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
 dribble(kind,side){
  const p=this.me
  if(this.owner!==p||this.dead||this.foul||p.stun||this.skill>0||this.stamina<6||this.pendingShot)return
  this.skill=1.44;this.stamina-=6;this.feint=side;this.skillKind=kind;this.startFace=p.face
  this.block=.31
  if(p.action?.kind==='prepare')p.action=null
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
  return this.cam?{x:z/m,z:-x/m}:{x:x/m,z:z/m}
 }
 queue(mode){
  // Buffer a first-time pass or volley just before the ball arrives.
  this.queued={mode,until:this.clock+.81,aim:this.input(),placed:!!this.keys.finesse,style:this.shotStyle()}
 }
 controlPose(p){
  const b=this.ball
  const foot=(b.x-p.x)*Math.cos(p.face)-(b.z-p.z)*Math.sin(p.face)>0?1:-1
  this.act(p,'control',.245,{foot,height:b.y})
  p.stride=foot===1?0:1
 }
 take(p,follow=true){
  if(this.attempt){
   traceShot(this,this.attempt.side===p.side?'stopped':'block')
   this.attempt=null
  }
  const previous=this.owner||this.last
  this.call=this.pendingShot=this.gesture=this.modifier=null
  if(previous&&previous.side!==p.side)this.turnover=this.clock
  this.offside=null
  const receive=follow&&p.j&&this.last&&this.last!==p&&!this.shot
  const queued=follow&&p===this.me&&(this.receiver===p||this.second)&&this.queued
  this.queued=null
  if(p.side!==this.last?.side||this.shot||this.rebound)this.passer=null
  this.charge=0
  const received=this.receiver===p&&p.side===this.last?.side&&!this.shot&&!this.rebound
  if(this.receiver&&this.last&&p!==this.last&&p.side===this.last.side&&!this.shot&&!this.rebound){
   this.passer=this.last
   this.result.teams[p.side].passes++
   if(this.last===this.me){this.result.passes++;this.result.note+=.16}
  }
  p.run=null;p.runSide=0
  this.owner=p;p.age=0;p.stride=0;this.last=null;this.receiver=null;this.shot=false;this.block=received?.47:.34
  this.lastTouch=p;this.rebound=this.second=null;this.restart=null
  const b=this.ball
  const pace=hypot(b.vx,b.vz)
  p.trap=0
  if(receive&&pace>3.2){
   this.controlPose(p)
   if(!queued)this.impact('touch','control',pace/18)
   trapBall(p,b,p===this.me?this.c.stats[3]/100:.67)
  }
  else{b.vx*=.17;b.vz*=.17;b.vy=0}
  b.spin=b.dip=b.rollSpeed=0
  if(queued&&queued.until>=this.clock){
   const {mode,aim,placed}=queued
   if(mode==='shot')this.shoot(p,.61,aim,placed,queued.style)
   else this.passOrRedirect(p,mode,aim)
  }
 }
 give(p,x,z,v,vy=0,kind='pass'){
  this.offside=offsideAtPass(this,p)
  p.runX=p.x+(p.x>x?1:-1)*2.7;p.runZ=p.z*p.dir
  if(!p.j)p.keeper='ready'
  const b=this.ball,dx=x-b.x,dz=z-b.z,d=hypot(dx,dz)||1
  this.launch={x:b.x,z:b.z}
  this.second=this.rebound=null
  if(kind!=='slide'){
   const foot=(b.x-p.x)*dz-(b.z-p.z)*dx>.055*d?1:-1
   this.act(p,kind,kind==='shot'?.45:.34,{height:b.y,foot,x:b.x,z:b.z})
  }
  p.face=Math.atan2(dx,dz);p.kick=.38
  const roll=kind==='loft'||kind==='cross'||kind==='punt'?-.16:kind==='roll'?.96:.79
  Object.assign(b,{vx:v*dx/d,vz:v*dz/d,vy,spin:0,dip:0,rollSpeed:v*roll})
  if(kind==='shot')launchShot(this,p)
  else this.attempt=null
  this.owner=null;this.receiver=null;this.shot=false;this.last=this.lastTouch=p;this.block=.14;this.restart=null
  this.charge=0
  this.flightTime=0
  if(kind!=='throwRelease'&&kind!=='roll'&&kind!=='overarm'){
   const type=b.y>1.38?'header':kind==='shot'||kind==='cross'||kind==='touch'?kind:'pass'
   this.impact('kick',type,v/(type==='shot'?30:21))
  }
 }
 pass(p,q,mode='short'){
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
  if(mode==='cross')return cross(this,p,q)
  if(mode==='throw'){
   const {x,z}=q,d=dist(q,this.ball),time=clamp(d/14,.68,1.46)
   this.ball.y=1.97
   const lift=4.905*time+(.31-this.ball.y)/time
   this.give(p,x,z,min(31,d/time*1.09),lift,'throwRelease')
   this.receiver=q;this.target={x,z,mode}
   return
  }
  const through=mode==='through',loft=mode==='loft'
  const {x:aim,z,length,pace}=groundPass(p,q,through,this.ball)
  const err=(p===this.me?(100-this.c.stats[2])*.012:.43)*min(1,length/18)
  const x=clamp(aim+err*(this.random()-.5),-32.9,32.9)
  const airTime=clamp(.65+length*.034,.94,2.16)
  const driven=p===this.me&&mode==='short'&&this.keys.finesse
  this.give(p,x,z,loft?length/airTime*1.12:driven?min(27,pace*1.26):pace,loft?4.905*airTime:mode==='roll'?-.68:.26,loft?'loft':through?'through':mode==='roll'?'roll':'pass')
  this.receiver=q;this.target={x,z,mode}
 }
 passOrRedirect(p,mode,aim){
  const cross=mode==='loft'&&p.z*p.dir>21&&abs(p.x)>12
  const direction=aim||{x:0,z:p.dir}
  const q=cross?crossTarget(this,p):mode==='loft'?passTarget(this.players,p,direction,mode):
   groundTarget(this,p,direction,mode==='through')
  this.pass(p,q,cross?'cross':mode)
 }
 passOrCall(mode='short'){
  const p=this.owner
  if(this.receiver===this.me||this.second&&dist(this.me,this.ball)<13){this.queue(mode);return}
  if(!p||p.side){this.tackle();return}
  if(p!==this.me){
   if(p.keeper==='hold')return
   this.pass(p,this.me,mode==='loft'&&p.z*p.dir>21&&abs(p.x)>12?'cross':mode);this.notify('info','Pas istedin');return}
  this.passOrRedirect(p,mode,this.input())
 }
 shotStyle(){return this.keys.chip?'chip':this.keys.driven?'driven':this.keys.power?'power':'normal'}
 shoot(p,power,direction=this.input(),place=p===this.me&&this.keys.finesse,style=p===this.me?this.shotStyle():'normal'){
  const range=abs(p.z-p.dir*52.5),hero=p===this.me
  const error=hero?(105-this.c.stats[1])*.021+(100-this.fitness)*.014:1.5
  const keeper=this.players[11*(1-p.side)]
  const chip=style==='chip',driven=style==='driven',placed=hero&&place&&!driven&&!chip
  const aim=hero?direction.x:0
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
  const pace=chip?clamp(hypot(range,x-p.x)/1.39,8.5,22):driven?20+power*13:style==='power'?22+power*16:(placed?16:18)+power*(placed?10:15)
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
  const fatigue=hero?clamp((25-this.stamina)/25,0,1):p.fatigue
  drive(p,dx,dz,speed*(1-fatigue*.105),dt,this.pitch.traction*(1-fatigue*.11),hero)
  if(p.kick)return
  if(look)turn(p,look.x-p.x,look.z-p.z,dt,17)
  else if(hypot(p.vx,p.vz)>.43)turn(p,p.vx,p.vz,dt)
 }
 update(dt){
  this.elapsed+=dt
  while(this.elapsed+1e-10>=1/120){
   this.elapsed-=1/120
   this.step(1/120)
  }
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
  if(this.celebrate<=0)this.reset(1-this.goalSide)
 }
 step(dt){
  if(this.over)return
  this.clock+=dt
  if(this.awaiting)return
  for(const p of this.players)if(p.action&&this.clock>=p.action.start+p.action.duration){
   const finished=p.action
   p.action=null
   if(finished.kind==='prepare'&&p!==this.me&&this.celebrate<=0)release(this,p,finished)
  }
  trackOfficials(this,dt)
  if(this.foul){foulStep(this,dt);return}
  if(this.dead){restartStep(this,dt);return}
  if(this.celebrate>0){this.goalStep(dt);return}
  if(this.hold>0){this.hold-=dt;return}
  this.time+=dt;this.minute=this.start+this.time/this.seconds*90
  if(this.minute>=90){
   traceShot(this,'ended')
   this.over=true;this.minute=90;const r=this.result
   r.note=clamp(r.note+(r.score[0]>r.score[1]?.52:-.17),3,10);this.notify('end',r);return
  }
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
  this.stamina=clamp(this.stamina+dt*(sprint?-(4.9+(100-this.fitness)*.049):2.3+this.c.stats[4]*.039),0,Math.max(24,this.fitness))
  const speed=(2.85+this.c.stats[0]*.024)*(sprint?1.55:1)*(.84+this.fitness*.0019)*(poss===m?.93:1)*(this.skill>1.16?1.13:1)*(this.charge?.69:1)*(closeControl?.62:1)
  const arriving=!poss&&this.receiver&&this.flightTime<3.2
  const defenceLine=side==null?0:line(this.players,side?1:-1)
  const plan=shape(this)
  coordinate(this,plan,defenceLine)
  for(const p of this.players){
    p.kick=max(0,p.kick-dt);p.stun=max(0,p.stun-dt);p.age+=dt
    p.bump*=Math.exp(-dt*8)
    p.protect=p===poss&&p.j&&(p!==m||this.keys.shield)?shield(this,p):null
    if(p!==m&&p.j){
     const load=clamp((hypot(p.vx,p.vz)-5.4)/2.3,0,1)
     p.fatigue=clamp(p.fatigue+dt*(load*.059-.019),0,1)
    }
    if(p.save){advanceSave(this,p,dt);continue}
    if(p.cradle){advanceCradle(this,p,dt);continue}
    if(p.challenge){contest(this,p,dt);if(this.foul)return;continue}
    if(p.stun>0){this.move(p,0,0,0,dt);continue}
    if(p===m){
     const ground=this.target?.mode==='short'||this.target?.mode==='through'||this.target?.mode==='roll'
     if(this.second&&this.queued?.until>=this.clock&&!v.x&&!v.z&&dist(p,b)<5.5){
      const lead=clamp(dist(p,b)/max(5,hypot(b.vx,b.vz)),0,.21)
      const dx=b.x+b.vx*lead-p.x,dz=b.z+b.vz*lead-p.z
      this.move(p,dx,dz,min(speed,6*hypot(dx,dz)),dt,b)
     }else if(arriving&&this.receiver===p&&(!v.x&&!v.z||ground&&this.skill<1.16)){
      const target=meetPass(this,p,v),gap=dist(p,target)
      const look=gap>1.18?null:ground&&(v.x||v.z)?{x:p.x+v.x,z:p.z+v.z}:b
      this.move(p,target.x-p.x,target.z-p.z,min(sprint?7.15:6.35,gap*5.6,target.pace??Infinity),dt,look)
     }else if(poss?.side&&(this.keys.shield||this.keys.pass)){
      const follow=this.keys.pass&&!this.keys.shield&&!v.x&&!v.z
      const dx=follow?b.x-p.x:v.x,dz=follow?b.z-p.z:v.z
      this.move(p,dx,dz,follow?min(5.9,hypot(dx,dz)*4):speed*(this.keys.shield?.7:1),dt,b)
      if(follow&&this.block<=0&&this.clock>=p.recover)press(this,p,poss)
     }else if(poss===p&&this.skill>.96&&this.skillKind!=='body'&&this.skillKind!=='fake'){
      const side=this.skillKind==='step'||this.skillKind==='roll'
      const angle=this.startFace+(side?this.feint*Math.PI*.5:this.skillKind==='drag'?Math.PI:0)
      const pace=this.skillKind==='heel'?(this.skill>1.29?1.2:6.1):this.skillKind==='step'?4.6:3.2
      this.move(p,Math.sin(angle),Math.cos(angle),pace,dt,{x:p.x+Math.sin(this.startFace),z:p.z+Math.cos(this.startFace)})
     }else{
      const q=p.protect
      this.move(m,v.x,v.z,speed,dt,q?{x:2*p.x-q.x,z:2*p.z-q.z}:null)
     }
     continue
    }
    const attack=p.side===side,intercept=plan.chase[p.side]
    let x,z,watch=false,closing=3,pace=4.54+(p.side?(clubs[this.foe][4]-70)*.031:this.c.bonds[2]*.005)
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
     x=plan.x;z=plan.z;pace=plan.pace
    }else if(arriving&&this.receiver===p){
     const target=meetPass(this,p)
     x=target.x;z=target.z;pace+=1.92
    }else if(!poss&&intercept.player===p){
     x=intercept.x;z=intercept.z;pace+=1.78
    }else if(!poss&&(plan.farPost?.p===p||plan.guard?.p===p)){
     const lane=attack?plan.farPost:plan.guard
     x=lane.x;z=lane.z;pace+=1.42;watch=true
    }else if(attack){
     const plan=support(this,p,defenceLine)
     x=plan.x;z=plan.z
     if(plan.burst)pace+=1.15
    }else{
     if(plan.press===p&&poss?.j&&this.block<=0&&p.recover<=this.clock&&this.owner===poss){
      press(this,p,poss)
      if(p.challenge)continue
     }
     const target=defend(this,p,plan,pace)
     x=target.x;z=target.z;pace=target.pace;watch=target.watch
    }
    const d=hypot(x-p.x,z-p.z)
    watch=watch||p!==this.owner&&(!p.j||d<.83||this.receiver===p&&d<1.7)
    // When beaten, turn the hips into the recovery sprint. Only shuffle
    // facing the ball while slowing down or stepping into the challenge.
    if(p.j&&watch&&hypot(p.vx,p.vz)>4&&(b.x-p.x)*p.vx+(b.z-p.z)*p.vz<0)watch=false
    const look=p.keeper==='hold'?p.delivery?.q||{x:p.x,z:p.z+p.dir}:p.action?.kind==='prepare'?{x,z}:watch?b:null
    this.move(p,x-p.x,z-p.z,min(pace,d*(arriving&&this.receiver===p?5.6:closing)),dt,look)
  }
  for(let i=0;i<22;i++)for(let j=i+1;j<22;j++)separate(this.players[i],this.players[j])
  if(this.owner){
   const p=this.owner,hero=p===m,tech=hero?this.c.stats[3]/100:.67
   if(!p.j&&p.keeper==='hold'){holdBall(this,p);return}
   const feint=hero&&this.skill>.93?this.feint*Math.sin((1.44-this.skill)*12.32):0
   const touch=carry(b,p,dt,tech,feint,hero&&closeControl)
   if(touch){
    const pace=hypot(p.vx,p.vz)
    if(pace>2)this.impact('touch','touch',pace/8)
   }
   if(abs(b.z)>52.62||abs(b.x)>34.12){this.out();return}
   const keeper=this.players[11*(1-p.side)]
   if(p.j&&(this.block<0||keeper.action?.kind==='smother')&&keeperContact(keeper,b)){
    catchBall(this,keeper)
    if(hero)this.notify('info','Kaleci topu aldı')
   }
   return
  }
  this.flightTime+=dt
  const hitFrame=flight(b,dt)
  if(this.attempt)traceShot(this,hitFrame?'post':null)
  if(hitFrame){
   if(this.shot&&b.z*b.vz<0)looseShot(this,null)
   this.impact('post','post',hypot(b.vx,b.vy,b.vz)/20);this.notify('nearMiss')
  }
  if(b.bounceSpeed>1.25)this.impact('touch','bounce',b.bounceSpeed/8)
  if(abs(b.z)>52.62||abs(b.x)>34.12){this.out();return}
  const velocity=hypot(b.vx,b.vz)
  // A loose ball belongs to the first reachable player, independent of
  // which team was constructed first.
  const nearby=this.contenders
  nearby.length=0
  const aerialOrder=b.y>=.53
  for(const p of this.players){
   if(p.stun||p.challenge||p===this.rebound&&this.block>0)continue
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
   const reach=wall?.54:block?.44:p===this.receiver?(b.y<.48?.94:.69):.61
   const volley=this.second&&!keeper&&b.y>=.53&&b.y<1.38&&gap<.59
   if(!hand&&!volley&&(gap>reach||b.y>(wall?2.08:block?1.73:1.18)))continue
   if(p===this.receiver&&gap>.4&&b.y<.48){
    const fx=Math.sin(p.face),fz=Math.cos(p.face)
    const behind=(p.x-b.x)*fx+(p.z-b.z)*fz
    const gaining=(b.vx-p.vx)*fx+(b.vz-p.vz)*fz
    if(behind>.38&&gaining>1.2)continue
   }
   if(this.isOffside(p))return
   if(hand&&!this.shot&&b.y>1.63&&this.players.some(q=>q.side!==p.side&&!q.stun&&dist(q,b)<1.63)){
    // In traffic, punch the ball out of the six-yard box instead of
    // reaching through the attacker for an uncontested catch.
    punch(this,p)
    return
   }
   if(this.shot&&keeper&&hand)this.result.teams[p.side].saves++
   if(this.shot)traceShot(this,keeper&&hand?'save':'block')
   if(this.shot&&(keeper?hand&&!canCatch(this,p):velocity>17)){
    // A block or a parry leaves a live ball, not an automatic catch.
    looseShot(this,p)
    deflect(b,p,hand)
    if(!p.save){
     const side=(b.x-p.x)*Math.cos(p.face)-(b.z-p.z)*Math.sin(p.face)
     this.act(p,keeper?'parry':'block',.43,{height:b.y,foot:side>0?1:-1,x:b.x,z:b.z})
    }
    this.impact('block',keeper?'glove':'block',velocity/27)
    if(keeper)this.notify('save',p.side)
    else this.notify('nearMiss')
    this.notify('info',keeper?'Kaleci çeldi':'Savunmadan döndü')
    return
   }
   if(!keeper&&this.second&&followUp(this,p))return
   if(volley&&b.y>1.18)continue
   const firstTime=p===m&&(this.receiver===p||this.second)&&this.queued?.until>=this.clock
   if(!keeper&&!this.shot&&!firstTime&&heavyTouch(p,b,p===m?this.c.stats[3]/100:.67,this.receiver===p,p===m&&(this.keys.shield||this.keys.slow))){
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
 out(){
  const b=this.ball,end=abs(b.z)>52.62,attacking=b.z<0?0:1
  const touch=this.lastTouch
  const directThrow=this.last&&touch===this.last&&this.receiver&&this.target?.mode==='throw'
  if(end&&!directThrow&&abs(b.x)<3.66&&b.y<2.44){
   if(this.attempt?.side===attacking)traceShot(this,'goal')
   this.result.score[attacking]++
   this.scorer=this.last||touch;this.goalSide=attacking;this.celebrate=2.38
   this.result.scoring.push({
    minute:Math.max(1,Math.ceil(this.minute)),side:attacking,score:this.result.score.slice(),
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
   this.charge=0;this.queued=null
   for(const p of this.players)p.challenge=p.protect=null
   if(this.scorer===this.me&&attacking===0){this.result.goals++;this.result.note+=1.54}
   if(this.passer===this.me&&this.scorer!==this.me&&attacking===0){this.result.assists++;this.result.note+=1.14}
   this.notify('goal',attacking)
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
