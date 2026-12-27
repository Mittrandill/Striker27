import {timeLeft as durationLeft,played,minuteOf} from './match-time.js'
import {fragments,delivery,identify,host,isGuest,trailed,scoreLine,closing,clockLine,ballRoute,supportSide} from './broadcast-play.js'
import {lines} from './broadcast-cues.js'
export {lines}

const callVariants={
 intro:3,kick:3,build:3,probe:3,sequence:2,switch:2,right:3,left:3,press:2,
 through:3,cross:3,wall:2,back:2,box:3,break:2,counter:2,intercept:2,tackle:2,
 slide:2,skill:3,shot:3,power:2,goal:3,lead:2,equal:2,away:2,late:2,save:3,
 catch:3,parry:2,post:2,miss:2,block:2,corner:2,penalty:2,freeKick:2,offside:2,
 minute:2,replay:2,throw:2,volley:2,head:2,chip:2,brace:2
}
const {abs,hypot}=Math
const isAnalyst=id=>/^a[A-Z]/.test(id)||id==='earlyBall'
const gap=(p,q)=>hypot(p.x-q.x,p.z-q.z)
const danger=m=>m.shot||m.charge||m.pendingShot||m.owner&&m.owner.z*m.owner.dir>34&&abs(m.owner.x)<21
function advancing(m,seconds=2){
 const p=m.receiver||m.owner
 if(!p||m.dead||m.celebrate>0)return false
 const z=p.z*p.dir,run=Math.max(0,p.vz*p.dir)
 return z+run*Math.min(seconds,2.6)>28&&abs(p.x)<24||z>35
}

export function goalCall(m){
 const g=m.result.scoring.at(-1)
 const diff=g.score[g.side]-g.score[1-g.side]
 if(g.own)return 'own'
 if(diff===0)return 'equal'
 if(diff===1&&m.minute>=82)return 'late'
 if(isGuest(m,g.side))return 'away'
 return diff===1?'lead':'goal'
}

// Dialogue runs on the presentation clock, including slow-motion replays.
// Rotation is independent of the gameplay random stream and the frame rate.
export class Commentator{
 constructor(m,play,seed=0){
  this.m=m;this.play=play;this.seed=seed
  this.history=new Map();this.used=new Map()
  this.next=0;this.until=0;this.extra=0;this.post=-20;this.lastExchange=-20
  this.captions=false;this.caption=null;this.lastIdentity=-20
  this.started=false;this.analysis=true;this.speaker=true;this.queue=[];this.chain=0
  this.lastSave=-10;this.lastCall=''
  this.passCount=m.result.teams?.map(t=>t.passes)||[0,0]
  this.tackles=m.result.teams?.map(t=>t.tackles)||[0,0]
 }
 get now(){return this.m.clock+this.extra}
 levels(opts){
  this.captions=!!opts.captions
  this.analysis=(opts.sound||this.captions)&&opts.analyst!==0
  this.speaker=(opts.sound||this.captions)&&opts.commentary!==0
  this.queue=this.queue.filter(q=>isAnalyst(q.id)?this.analysis:this.speaker)
  if(!this.captions)this.caption=null
 }
 ceremony(dt,t){
  this.extra+=dt
  if(t<.35||t>8.1)return
  if(!this.history.has('intro')){
   const choices=this.m.exhibition?['friendly','intro','intro3']:['league','intro2','intro3']
   this.say('intro',2,0,choices)
  }else if(t>5.1&&!this.history.has('host')&&host(this.m))this.say('host',2,0,[host(this.m)])
 }
 skip(){
  this.queue.length=0
  this.next=this.until=this.now
  this.caption=null
  this.pendingShot=null
 }
 recent(topic,gap){return this.now-(this.history.get(topic)??-1000)<gap}
 select(group,choices){
  const names=choices||Array.from({length:callVariants[group]||1},(_,i)=>group+(i?i+1:''))
  let best=-1e6,selected
  for(let i=0;i<names.length;i++){
   const id=names[(i+this.seed)%names.length]
   const age=this.now-(this.used.get(id)??-10000)
   if(age>best){best=age;selected=id}
  }
  return selected
 }
 say(group,priority=1,gap=12,choices){
  const t=this.now
  if(this.recent(group,gap)||priority===1&&t<this.next||priority<3&&(t<this.until||this.queue.length))return false
  const id=this.select(group,choices)
  return this.voice(group,id,priority)
 }
 voice(group,id,priority){
  const analysis=isAnalyst(id)
  if(analysis&&!this.analysis)return false
  if(!analysis&&!this.speaker){
   // Keep event detection running for the separate analysis track.
   // No silent gaps are inserted for a muted play-by-play voice.
   if(!this.analysis||priority<3&&this.now<this.next)return false
   this.history.set(group,this.now)
   this.until=this.now;this.next=this.now+1.3
   return true
  }
  const [start,end]=delivery(id,lines)
  if(priority<3){
   const time=end-start,m=this.m
   // The match clock stops for restarts and celebrations. Elsewhere
   // avoid starting a thought that the final whistle must cut in half.
   const extra=m.dead?.7:m.celebrate>0?m.celebrate:0
   if(durationLeft(m)+extra<time+.23)return false
   if(!m.celebrate&&!m.dead&&!m.awaiting&&time>(analysis?1.8:1.65)&&priority===1&&advancing(m,time))return false
  }
  const played=analysis?this.play(start,end,priority,true):this.play(start,end,priority)
  if(!played&&!this.captions)return false
  const t=this.now
  this.queue.length=0
  this.used.set(id,t);this.history.set(group,t)
  if(priority>=3)this.history.set('important',t)
  this.lastCall=id
  const delay=typeof played==='number'?played:0
  this.until=t+end-start+.105+delay
  if(this.captions)this.caption={id,analysis,short:fragments[id]?.[3],delay,from:t+delay,until:this.until}
  // A clipped surname can be followed by the pass. Leave more room after
  // a full observation, especially for the crowd after a goal.
  const rest=group==='identity'?.26:priority===5?1.36:priority===1?(analysis?2.38:1.58):.87
  this.next=this.until+rest
  return true
 }
 // Only short, conditional exchanges are queued. A turnover invalidates
 // tactical advice. A new save, shot or goal always clears pending talk.
 follow(ids,side=null,delay=.24){
  if(this.queue.length)return
  const at=this.until+delay
  this.queue=ids.filter(id=>id&&(isAnalyst(id)?this.analysis:this.speaker)).map(id=>({id,side,at}))
 }
 respond(){
  const m=this.m,line=this.queue[0]
  if(!line)return false
  const inPlay=m.owner||m.last
  if((isAnalyst(line.id)?!this.analysis:!this.speaker)||this.now>line.at+1.52||m.over||
   (line.dead&&line.dead!==m.dead)||(line.goal!=null&&line.goal!==m.result.scoring.length)||
   (line.guard&&!line.guard())||
   line.side!=null&&(m.dead||m.foul||danger(m)||inPlay?.side!==line.side)){
   this.queue.length=0
   return false
  }
  if(this.now<line.at)return true
  if(!line.dead&&!m.celebrate&&(danger(m)||advancing(m)||m.foul)||durationLeft(m)<1.65&&!m.celebrate){
   this.queue.length=0
   return false
  }
  const rest=this.queue.slice(1)
  if(this.voice(line.id,line.id,1)){
   this.lastExchange=this.now
   for(const q of rest)q.at=this.until+.21
   this.queue=rest
  }else if(durationLeft(m)<4.6)this.queue.length=0
  return true
 }
 converse(prompt,answers,side=null,priority=1,gap=18){
  if(!this.analysis||durationLeft(this.m)<6.6||advancing(this.m,2.8)||this.now-this.lastExchange<8.6||!this.say(prompt,priority,gap))return false
  const id=this.select(prompt,answers)
  const agree=prompt==='askSpace'&&!this.recent('agree',60)&&this.seed%3===0
  this.follow(agree?[id,'agree']:[id],side)
  return true
 }
 goal(){
  const m=this.m,g=m.result.scoring.at(-1),s=m.result.shots?.at(-1)
  const type=s?.outcome==='goal'?s.kind:null
  const score=goalCall(m),count=m.result.scoring.filter(q=>q.side===g.side&&!q.own&&q.number===g.number).length
  const hitFrame=s&&this.now-this.post<1.28&&this.postShot===s
  const follow=this.now-this.lastSave<2.5||this.now-this.post<2.1
  const cut=this.cutback&&this.cutback.side===g.side&&this.now-this.cutback.t<2.9
  const margin=g.score[g.side]-g.score[1-g.side]
  const comeback=margin===1&&trailed(m,g.side)
  let call=score,comment
  if(!g.own){
   if(hitFrame){call='postIn';comment='aPost'}
   else if(type==='header'){call='headGoal';comment='aHead'}
   else if(type==='chip'){call='chipGoal';comment='aChip'}
   else if(type==='penalty'){call='penGoal';comment='aGoal3'}
   else if(follow){call='reboundGoal';comment=this.recent('aSecond',45)?'aRebound':'aSecond'}
   else if(cut){call='cutGoal';comment='aCut'}
   else if(count===2){call='brace';comment='aAgain'}
   else if(s?.distance>=25){call='longGoal';comment='aLong'}
   else if(this.firstTouch&&this.now-this.receivedAt<2.12)comment='earlyBall'
   else if(Math.abs(s?.path?.[0])>140)comment='aFinish'
   if(count===3){call='triple';comment='aTriple'}
   if(margin===-1){call='closeGap';comment=null}
   if(score==='away'&&!comment&&margin>0)comment='aAway'
   if(comeback){call='comeback';comment='aReturn'}
   if(score==='equal'){
    call=m.minute>=84?'lateTie':'equal'
    comment=this.deepBlock?'aLevel':'aEqual'
   }
   if(score==='late'){call=m.minute>=88?'lateWinner':'late';comment='aLate'}
  }
  this.pendingShot=null;this.queue.length=0
  this.player=this.prev=this.from=this.counter=this.cutback=null
  this.chain=this.rapid=0
  if(!this.say(call,5,0)||g.own)return
  const answer=comment||this.select('analysis',['aGoal','aGoal2','aGoal3'])
  const ask=this.speaker&&this.analysis&&!comment&&this.seed%2===0&&!this.recent('askGoal',56)
  const repeat=this.analysis&&this.speaker&&call==='brace'&&this.seed%2
  const scoreCue=scoreLine(m)
  const withScore=scoreCue&&this.speaker&&this.seed%3===1&&!repeat
  const ids=repeat?['askRepeat','aRepeat']:ask?['askGoal','aGoal']:withScore?[scoreCue,comment]:[answer]
  this.follow(ids,null,.52)
  for(const item of this.queue)item.goal=m.result.scoring.length
 }
 event(type,data){
  const m=this.m
  if(type==='goal')return this.goal()
  if(type==='end'){
   this.queue.length=0
   return this.say(closing(m),5,0)
  }
  if(type==='save'){
   this.queue.length=0;this.pendingShot=null;this.lastSave=this.now
   const keeper=m.players[data*11],caught=m.owner===keeper
   const s=m.result.shots.at(-1),pen=s?.kind==='penalty',foot=keeper?.save?.split
   const count=m.result.teams[data].saves
   const wide=Math.abs(m.ball.x)>2.56
   const difference=m.result.score[data]-m.result.score[1-data]
   const late=m.minute>=86&&difference>=0&&difference<=1
   const rushing=keeper?.keeper==='rush'||Math.abs(keeper?.z)<44
   const call=pen?'penSave':late?'lateSave':foot?'footSave':count>=3&&!this.recent('saveStreak',38)?'saveStreak':
    caught?(rushing&&s?.distance<11?'smother':'catch'):wide?'saveFar':m.second?'parry':'save'
   if(this.say(call,4,1.35)){
    const near=m.players.some(p=>p.side!==data&&gap(p,keeper)<3.1)
    const answer=pen?'aPenSave':foot?'aFoot':caught&&near?(this.recent('aCatch',34)?'aCatch2':'aCatch'):
     rushing?'aRush':count>=3?'aKeeper':s?.distance<12?'aSolo':caught?null:'aSave'
    const ask=this.speaker&&this.analysis&&!caught&&!pen&&!foot&&s?.speed>86&&!this.recent('askSave',50)
    if(ask)this.follow(['askSave',this.crowded?'aSave2':'aSave'])
    else if(answer&&!this.recent(answer,25))this.follow([answer])
    // A loose rebound outranks a discussion of the keeper's technique.
    for(const item of this.queue)item.guard=()=>!danger(m)&&!m.second
   }
  }else if(type==='post'){
   const again=this.post>-1
   this.post=this.now;this.pendingShot=null;this.queue.length=0
   this.postShot=m.result.shots?.at(-1)
   // A ball carrying on through the frame can still be a goal. Wait
   // for the line decision before claiming it bounced back into play.
   if(m.ball&&m.ball.z*m.ball.vz>0&&abs(m.ball.z)>51.5)return
   if(this.say('post',4,2.2,again&&!this.recent('post',12)?['post3']:null)&&!this.recent('aPost',35))this.follow(['aPost'])
  }else if(type==='nearMiss'&&this.now-this.post>.5){
   this.pendingShot=null;this.queue.length=0
   if(m.second){
    if(m.rebound?.action?.kind==='punch')return this.say('second',2,7)
    const line=Math.abs(m.ball.z)>51.2&&Math.abs(m.ball.x)<3.6&&m.ball.y<2.44
    const options=line?['offLine']:['block','block2','deflect']
    if(this.say('block',4,3.6,options)&&!this.recent('aBlock',31))this.follow(['aBlock'])
   }else if(abs(m.ball.z)>52.5&&!this.missedPenalty()){
    if(this.say(m.ball.y>2.5?'high':'miss',4,5)&&!this.recent('aMiss',38))this.follow(['aMiss'])
   }
  }else if(type==='kick'&&m.attempt?.outcome==='live'){
   // Cross, volley and header code finalises the kick after the impact.
   this.queue.length=0;this.pendingShot=m.attempt
  }else if(type==='kick'&&data?.kind==='cross'){
   const p=m.last
   const far=p&&m.players.some(q=>q!==p&&q.side===p.side&&q.z*p.dir>42&&p.x*q.x<0&&abs(q.x)<7)
   if(!far||!this.say('backPost',2,17))this.say('cross',2,5)
  }
 }
 missedPenalty(){
  const s=this.m.result.shots.at(-1)
  if(!s||s.kind!=='penalty'||s.outcome!=='miss'||this.lastMiss===s||Math.abs(played(this.m)-s.minute)>1.1)return false
  this.lastMiss=s
  if(this.say('penMiss',4,0))this.follow(['aMissedPen'])
  return true
 }
 shotCall(){
  const shot=this.pendingShot,m=this.m
  this.pendingShot=null
  if(shot.outcome!=='live')return
  this.crowded=m.players.filter(p=>p.side!==shot.side&&gap(p,m.launch)<4).length>1
  this.deepBlock=m.players.filter(p=>p.side!==shot.side&&p.j&&p.z*p.dir< -32).length>=6
  const aerial=shot.kind==='header'?'head':shot.kind==='volley'?'volley':shot.kind==='chip'?'chip':null
  const flight=(shot.distance-2)/Math.max(12,(shot.speed||65)/3.6)
  // At close range a keeper reaches the ball before even "Şut!" ends.
  // Let the save/goal speak for itself. Avoid cutting an existing call
  // about the chance just to replace it with another lead-in.
  if(shot.speed&&flight<.55||shot.distance<8&&!aerial)return
  if(this.now<this.until-.18&&(!isAnalyst(this.lastCall)||flight<(aerial?.71:1.24)))return
  if(!aerial&&flight<.87)return this.say('shot',3,1.24)
  const force=shot.speed>96&&shot.distance>22
  this.say(aerial||(shot.kind==='finesse'?'placed':force?'power':'shot'),3,1.24)
 }
 replay(dt,elapsed){
  this.extra+=dt
  if(this.respond())return
  if(elapsed<.36||elapsed>.85||this.now<this.until||this.now-this.lastExchange<3.5)return
  if(this.say('replay',2,20)&&this.firstTouch&&!this.recent('aReplay',36))this.follow(['aReplay'])
 }
 restartCall(d){
  this.chain=this.rapid=0;this.prev=this.from=null;this.firstTouch=false
  this.queue.length=0
  this.cutback=this.counter=this.beaten=null
  const type=d.kind,m=this.m,side=d.taker.side,s=m.result.shots.at(-1)
  const same=this.lastRestart?.side===side&&this.lastRestart.kind===type
  this.lastRestart={side,kind:type}
  if(type==='throw')return this.say('throw',1,17)
  if(type==='goalKick'){
   if(this.missedPenalty()||s&&this.lastMiss===s&&this.recent('penMiss',4))return
   if(s&&this.now-this.post<1.85&&this.postShot===s)return this.say('postOut',2,12)
   if(s?.outcome==='miss'&&s!==this.reportedMiss&&s.minute===minuteOf(m)&&!this.recent('high',3)&&!this.recent('miss',3)){
    this.reportedMiss=s
    return this.say('missWide',2,11)
   }
   return this.say('goalKick',1,22)
  }
  if(type==='freeKick'&&d.range>32){
   if(!this.recent('foul',3))this.say('quickFree',1,22)
   return
  }
  if(!['corner','penalty','freeKick','offside'].includes(type))return
  const reply={corner:'aCorner',penalty:'aPenalty',freeKick:'aFree',offside:'aOff'}[type]
  const options=same&&type==='corner'?['cornerAgain']:type==='offside'&&this.history.has('offside')&&
   this.lastFlag===side?['caughtOff']:type==='freeKick'&&!d.wall.length?['freeKick']:null
  if(type==='offside')this.lastFlag=side
  if(this.say(type,type==='penalty'?4:2,same&&type==='corner'?2:5,options)&&!this.recent(reply,42)){
   this.follow([reply])
   if(this.queue[0]){
    this.queue[0].dead=d
    this.queue[0].guard=()=>d.run==null
   }
  }
 }
 setPlay(d){
  if(d.kind!=='penalty')return
  if(d.run!=null){
   if(d.run<.16&&this.now>=this.until)this.say('penaltyRun',2,8)
  }else if(d.age>2.6&&!d.choice&&!this.recent('penWait',20)&&this.now>=this.until&&!this.recent('aPenalty',6)){
   this.queue.length=0
   this.say('penWait',2)
  }
 }
 release(m,p){
  this.launch=m.launch;this.from=p;this.direct=m.target?.mode
  if(!m.receiver)return
  const q=m.receiver,direction=p.dir
  const forward=(q.z-p.z)*direction
  this.firstTouch=false
  if(q.j===0){if(this.say('back',1,16))this.follow(['aBack'],q.side);return}
  if(p.z*direction>33&&abs(p.x)>8&&abs(q.x)<abs(p.x)-5&&forward<-.9){
   this.cutback={t:this.now,side:p.side}
   this.say('cutback',2,10)
  }else if(this.direct==='through'){
   const inStride=hypot(q.vx,q.vz)>4&&forward>5
   if(inStride&&!this.recent('run',19)&&this.seed%2)this.say('run',2,19)
   else this.say('through',2,6,['through','through2','through3','throughBall'])
  }
  else if(p.x*q.x<0&&abs(p.x-q.x)>23){
   if(this.say('switch',1,15,['switch','switch2','longSwitch']))this.follow(['aSwitch'],q.side)
  }else if(p.action?.heel)this.say('heel',1,14)
  else if(!this.recent('pass',5.3)&&!this.recent('identity',2.1)){
   const route=ballRoute(p,q,this.direct)
   if(route&&!this.recent(route,23)&&this.say(route,1,23)){
    this.history.set('pass',this.now)
   }
  }
 }
 receive(p){
  const m=this.m,team=m.result.teams[p.side]
  const pass=team.passes>this.passCount[p.side],won=team.tackles>this.tackles[p.side]
  this.passCount[p.side]=team.passes;this.tackles[p.side]=team.tackles
  const previous=this.player;this.player=p
  this.originX=p.x
  this.receivedPass=pass
  if(pass){
   const quick=previous&&this.now-this.receivedAt<1.48
   this.firstTouch=this.direct==='through'&&hypot(p.vx,p.vz)>3.2
   this.chain=previous?.side===p.side?this.chain+1:1
   this.rapid=quick?(this.rapid||0)+1:0
   if(this.from&&this.from.side===p.side&&this.now-this.receivedAt<.64&&this.rapid>=2)this.say('assist',1,17)
   if(this.prev===p&&quick&&this.now>this.until&&this.say('wall',2,19))this.follow(['aWall'],p.side)
   else if(this.firstTouch&&this.lastCall.startsWith('through')&&this.now<this.until+1&&!this.recent('aThrough',40)){
    this.follow([this.recent('aRun',42)?'aThrough':'aRun'],p.side)
   }
   this.prev=previous
  }else if(previous&&previous.side!==p.side){
   this.chain=this.rapid=0;this.prev=null;this.firstTouch=false;this.cutback=null
   const slide=won&&(p.challenge?.slide||p.action?.kind==='slide')
   if(p.j&&!m.dead&&!m.hold&&!m.foul){
    const cut=this.from&&this.from.side!==p.side&&this.now-this.receivedAt<4
    if(won||cut){
     const high=p.z*p.dir>29
     const topic=high&&!this.recent('highPress',24)?'highPress':won&&this.recent('press',2.3)?'winBall':won?(slide?'slide':'tackle'):'intercept'
     const critical=cut&&p.z*p.dir< -29
     if(this.say(topic,critical?2:1,11,critical&&!won?['intercept3']:null)){
      const reply=slide?'aSlide':won?'aSteal':null
      if(reply&&!this.recent(reply,31))this.follow([reply],p.side)
     }
    }
    if(!won&&!cut&&this.now-this.receivedAt<1.6&&previous.j)this.say('lost',1,22)
    this.counter={side:p.side,at:this.now,z:p.z*p.dir}
   }
  }
  this.from=null;this.receivedAt=this.now
 }
 skill(){
  const m=this.m,s=m.lastSkill
  if(!s||s===this.trick||s.p!==m.owner)return
  const elapsed=m.clock-s.start
  if(elapsed<s.duration*.93)return
  this.trick=s
  if(elapsed>s.duration+.41)return
  const p=s.p,near=q=>q.side!==p.side&&q.j&&hypot(q.x-s.x,q.z-s.z)<3.2
  if(!m.players.some(q=>near(q)&&gap(q,p)>.81&&(q.z-p.z)*p.dir<.44))return
  const spin=s.kind==='spin'
  const quick=advancing(m,3)
  const options=quick?[spin?'spinShort':'skill']:null
  if(this.say(spin?'spin':'skill',2,8,options)){
   const reply=spin?'aSpin':p.z*p.dir>4?'aBody':'aTrick'
   if(!this.recent(reply,41))this.follow([reply],p.side)
   this.beaten={p,t:this.now}
  }
 }
 callPlayer(p){
  const t=this.now
  if(!this.speaker||this.queue.length||t<this.until+.26||t-this.lastIdentity<3.9||this.recent('important',2.5))return false
  if(t-this.receivedAt>1.08||p.age<.1||this.player!==p||this.m.owner!==p)return false
  const id=identify(this.m,p)
  if(!id||t-(this.used.get(id)??-100)<13.5)return false
  if(!this.say('identity',2,3.9,[id]))return false
  this.lastIdentity=t
  return true
 }
 // Long observations need a settled game. Don't ask about an old attack
 // or let an open question displace live action.
 context(p){
  const m=this.m,side=p.side,[a,b]=m.result.score
  const check=clockLine(m,side)
  if(check&&!this.history.has(check)&&!this.recent('timing',9)&&this.say(check,1,0)){
   this.history.set('timing',this.now)
   if(check==='latePush'||check==='noTime')this.history.set('minute',this.now)
   return true
  }
  if(m.minute>73&&m.result.score[side]+1===m.result.score[1-side]&&m.minute<83&&
   this.converse('askLate',['aLatePush'],side,1,69))return true
  if(m.minute>76&&m.minute<85&&m.result.score[side]>m.result.score[1-side]&&
   !this.recent('aTrouble',51)&&this.analysis&&this.say('aTrouble',1,51))return true
  if(m.result.teams[side].saves>=3&&!this.recent('aKeeper',24)&&this.converse('askKeeper',['aHands'],side,1,68))return true
  if(a>0&&b>0&&m.result.scoring.length>=3&&m.result.scoring.slice(-2)[0].side!==m.result.scoring.at(-1).side&&
   !this.history.has('goalGame')&&this.say('goalGame',1))return true
  return false
 }
 live(p){
  const m=this.m,x=p.x,z=p.z*p.dir,side=p.side,clock=this.now
  const opponents=m.players.filter(q=>q.side!==side&&q.j)
  const markers=opponents.filter(q=>gap(p,q)<3.07).length
  const dangerZone=z>32&&abs(x)<14
  const alone=dangerZone&&!opponents.some(q=>q.z*p.dir>z&&abs(q.x-x)<6)
  const rushing=m.players[(1-side)*11].keeper==='rush'
  if(dangerZone&&Math.abs(x)<8.5&&z>46.99){
   this.say('closeRange',2,10)
   return
  }
  if(alone&&p.age>.09){
   const beaten=this.beaten?.p===p&&clock-this.beaten.t<2.7
   const short=abs(x)<11||z>35||p.vz*p.dir>3.5
   const options=short?[rushing?'rushShort':'openShort']:beaten?['break3','break']:rushing?['break','break2']:['break']
   if(isAnalyst(this.lastCall)&&z<36&&clock<this.until-.84&&!this.recent('returnPlay',38))
    this.say('returnPlay',3,12,short?['liveShort']:null)
   else if(z>39||m.charge||m.pendingShot)return
   else if(rushing&&!short&&!beaten&&this.seed%2&&!this.recent('rush',23))this.say('rush',2,23)
   else this.say('break',2,10,options)
   return
  }
  if(p.age<.1)return
  if(dangerZone){
   if(m.charge||m.pendingShot||m.shot)return
   if(p.age>.77&&abs(x)<7&&z>36&&!markers&&!this.recent('lastPass',12))this.say('lastPass',2,12)
   else if(abs(x)<8&&z>=33&&z<36)this.say('outside',2,14)
   else if(markers&&p.age>.6&&z>36)this.say('swing',2,19)
   else this.say('box',2,10,z>=36?null:['box3'])
   return
  }
  if(abs(x)>12&&z>48){
   this.say('near',2,13,['near','wingTip'])
   return
  }
  if(abs(this.originX)>18&&abs(x)<abs(this.originX)-4&&z>12&&this.say('into',2,18))return
  if(clock>=this.next&&z<22&&!markers&&this.context(p))return
  if(!markers&&this.receivedPass&&this.callPlayer(p))return
  if(clock<this.next||p.age<.18)return
  if(this.counter?.side===side&&clock-this.counter.at<2.3&&z-this.counter.z>3){
   const runs=m.players.filter(q=>q!==p&&q.side===side&&q.vz*p.dir>3.1).length
   if(this.say('counter',1,17)&&runs>=2&&!this.recent('aBreak',25))this.follow([this.recent('aShift',42)?'aBreak':'aShift'],side)
   return
  }
  if(p.protect&&gap(p,p.protect)<1.45){
   if(this.say('shield',1,17)&&!this.recent('aShield',35))this.follow(['aShield'],side)
   return
  }
  if(abs(x)>20&&z>1&&p.vz*p.dir>1.3){
   const wing=x*p.dir<0?'right':'left'
   const far=m.players.some(q=>q.side===side&&q.j&&q.z*q.dir>34&&q.x*x<0&&abs(q.x)<12&&q.vz*q.dir>1.6)
   if(far&&z>27&&this.say('wide',1,22))return
   if(wing===this.wing&&this.converse('askWide',['aWide','aWide2'],side,1,44))return
   const calls=markers?[wing+'2',wing+'3']:null
   if(this.say(wing,1,13,calls))this.wing=wing
   return
  }
  if(markers>=1&&z<29){
   if(z<0&&this.converse('askPress',['aPress','aPress2'],side,1,43))return
   if(markers>=2&&!this.recent('tight',24)&&this.say('tight',1,24)){
    if(p.age>.4&&p.vz*p.dir<.1)this.follow(['aTight'],side)
   }else this.say('press',1,14,markers>=2?['press3','press']:['press','press2'])
   return
  }
  if(this.rapid>=2&&this.say('sequence',1,23)){
   if(!this.recent('aSequence',47))this.follow(['aSequence'],side)
   return
  }
  if(m.minute>=85&&!this.history.has('minute')){
   const [a,b]=m.result.score
   this.say('minute',1,0,abs(a-b)===1&&a!==b&&m.result.score[side]<m.result.score[1-side]?['chase']:null)
   return
  }
  if(m.minute>60&&m.result.score[0]===m.result.score[1]&&this.converse('level',['aLateLevel'],null,1,46))return
  if(m.minute>24&&!m.result.scoring.length&&!this.history.has('askZero')){
   const shots=m.result.shots.length
   if(this.converse('askZero',[shots<3?'aNoShot':'aZero'],null,1,65))return
   if(this.say('level0',1,48,['level0','blank']))return
  }
  if(m.time>6&&m.pitch.traction<.982&&!this.history.has('weather')&&this.analysis){
   this.say('weather',1,80,[m.pitch.roll>1.08?'aSnow':'aWeather']);return
  }
  if(this.receivedPass&&this.now-this.receivedAt<.64&&this.direct==='through'&&this.say('touch',1,23))return
  if(!markers&&abs(x)<8&&abs(z)<7&&this.say('middle',1,32))return
  if(!markers&&p.age>1.42&&hypot(p.vx,p.vz)<.72&&this.say('wait',1,31))return
  if(this.callPlayer(p))return
  if(!markers&&z>0&&z<25&&!this.recent('support',22)){
   const run=supportSide(m,p)
   if(run&&this.say('support',1,22,[run]))return
  }
  if(this.chain>=2&&z<24&&this.converse('askSpace',['aSpace','aSpace2'],side,1,38))return
  if(z>7)this.say('probe',1,12,abs(x)<9?['probe','probe2']:this.chain>=2?['probe','probe3']:['probe'])
  else if(this.chain>=1)this.say('build',1,13)
 }
 update(){
  const m=this.m
  if(m.over||m.awaiting)return
  if(this.pendingShot)this.shotCall()
  if(!this.started){
   this.started=true
   this.say(m.start?'sub':'kick',3)
  }
  if(this.restart!==m.dead){
   const done=this.restart
   this.restart=m.dead
   if(m.dead)this.restartCall(m.dead)
   else if(done?.choice?.mode==='short'&&['freeKick','corner'].includes(done.kind))this.say('setShort',2,17)
  }
  if(m.foul&&this.foul!==m.foul){
   this.foul=m.foul
   if(m.foul.kind!=='penalty'&&this.say('foul',3,14))this.follow(['aFoul'])
  }
  if(m.dead)this.setPlay(m.dead)
  if(this.queue[0]?.dead&&this.queue[0].dead!==m.dead)this.queue.length=0
  this.respond()
  if(m.celebrate>0||m.dead||m.foul||m.hold>0)return
  if(!m.owner){
   if(m.second&&!m.shot&&!this.recent('second',8)&&!this.recent('block',1.1))this.say('second',2,8)
   if(m.launch&&m.launch!==this.launch&&m.last&&!m.shot)this.release(m,m.last)
   return
  }
  const p=m.owner
  if(this.player!==p)this.receive(p)
  if(!p.j){
   if(this.receivedPass&&this.now>=this.next)this.callPlayer(p)
   return
  }
  this.skill()
  if(this.now<(this.readAt??0))return
  this.readAt=this.now+.112
  this.live(p)
 }
}
