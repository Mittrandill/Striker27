import {lines} from './broadcast-cues.js'
export {lines}

const callVariants={
 intro:3,kick:3,build:3,probe:3,sequence:2,switch:2,right:3,left:3,press:2,
 through:3,cross:3,wall:2,back:2,box:3,break:2,counter:2,intercept:2,tackle:2,
 slide:2,skill:3,shot:3,power:2,goal:3,lead:2,equal:2,away:2,late:2,save:3,
 catch:3,parry:2,post:2,miss:2,block:2,corner:2,penalty:2,freeKick:2,offside:2,
 minute:2,replay:2
}
const {abs,hypot}=Math
const isAnalyst=id=>/^a[A-Z]/.test(id)||id==='earlyBall'
const gap=(p,q)=>hypot(p.x-q.x,p.z-q.z)
const danger=m=>m.shot||m.owner&&m.owner.z*m.owner.dir>34&&abs(m.owner.x)<21

export function goalCall(m){
 const g=m.result.scoring.at(-1)
 const diff=g.score[g.side]-g.score[1-g.side]
 if(g.own)return 'own'
 if(diff===0)return 'equal'
 if(diff===1&&m.minute>=82)return 'late'
 if(g.side)return 'away'
 return diff===1?'lead':'goal'
}

// Dialogue runs on the presentation clock, including slow-motion replays.
// Rotation is independent of the gameplay random stream and the frame rate.
export class Commentator{
 constructor(m,play,seed=0){
  this.m=m;this.play=play;this.seed=seed
  this.history=new Map();this.used=new Map()
  this.next=0;this.until=0;this.extra=0;this.post=-20;this.lastExchange=-20
  this.started=false;this.analysis=true;this.speaker=true;this.queue=[];this.chain=0
  this.lastSave=-10;this.lastCall=''
  this.passCount=m.result.teams?.map(t=>t.passes)||[0,0]
  this.tackles=m.result.teams?.map(t=>t.tackles)||[0,0]
 }
 get now(){return this.m.clock+this.extra}
 levels(opts){
  this.analysis=opts.sound&&opts.analyst!==0
  this.speaker=opts.sound&&opts.commentary!==0
  if(!this.analysis)this.queue.length=0
 }
 skip(){
  this.queue.length=0
  this.next=this.until=this.now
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
  const [start,end]=lines[id]
  const played=analysis?this.play(start,end,priority,true):this.play(start,end,priority)
  if(!played)return false
  const t=this.now
  this.queue.length=0
  this.used.set(id,t);this.history.set(group,t)
  this.lastCall=id
  this.until=t+end-start+.095
  this.next=this.until+(priority===1?2.95:1.37)
  return true
 }
 // Only short, conditional exchanges are queued. A turnover invalidates
 // tactical advice. A new save, shot or goal always clears pending talk.
 follow(ids,side=null,delay=.24){
  if(!this.analysis||this.queue.length)return
  const at=this.until+delay
  this.queue=ids.filter(id=>id&&(this.speaker||isAnalyst(id))).map(id=>({id,side,at}))
 }
 respond(){
  const m=this.m,line=this.queue[0]
  if(!line)return false
  const inPlay=m.owner||m.last
  if(!this.analysis||this.now>line.at+1.52||m.over||
   line.side!=null&&(m.dead||m.foul||danger(m)||inPlay?.side!==line.side)){
   this.queue.length=0
   return false
  }
  if(this.now<line.at)return true
  const rest=this.queue.slice(1)
  if(this.voice(line.id,line.id,1)){
   this.lastExchange=this.now
   for(const q of rest)q.at=this.until+.21
   this.queue=rest
  }
  return true
 }
 converse(prompt,answers,side=null,priority=1,gap=18){
  if(!this.analysis||this.now-this.lastExchange<8.6||!this.say(prompt,priority,gap))return false
  const id=this.select(prompt,answers)
  const agree=prompt==='askSpace'&&!this.recent('agree',60)&&this.seed%3===0
  this.follow(agree?[id,'agree']:[id],side)
  return true
 }
 goal(){
  const m=this.m,g=m.result.scoring.at(-1),s=m.result.shots?.at(-1)
  const type=s?.outcome==='goal'?s.kind:null
  const score=goalCall(m),count=m.result.scoring.filter(q=>q.side===g.side&&!q.own&&q.number===g.number).length
  const follow=this.now-this.lastSave<2.5||this.now-this.post<2.1
  const cut=this.cutback&&this.cutback.side===g.side&&this.now-this.cutback.t<2.9
  let call=score,comment
  if(!g.own){
   if(type==='header'){call='headGoal';comment='aHead'}
   else if(type==='chip'){call='chipGoal';comment='aChip'}
   else if(type==='penalty'){call='penGoal';comment='aGoal3'}
   else if(follow){call='reboundGoal';comment='aSecond'}
   else if(cut){call='cutGoal';comment='aCut'}
   else if(count===2){call='brace';comment='aAgain'}
   else if(this.firstTouch&&this.now-this.receivedAt<2.12)comment='earlyBall'
   else if(Math.abs(s?.path?.[0])>140)comment='aFinish'
   if(['late','equal'].includes(score)||score==='away'&&!comment){
    call=score
    comment=score==='late'?'aLate':score==='equal'?(this.deepBlock?'aLevel':'aEqual'):'aAway'
   }
  }
  this.pendingShot=null;this.queue.length=0
  this.player=this.prev=this.from=this.counter=null
  this.chain=this.rapid=0
  if(!this.say(call,5,0)||g.own)return
  const answer=comment||this.select('analysis',['aGoal','aGoal2','aGoal3'])
  const ask=this.speaker&&!comment&&this.seed%2===0&&!this.recent('askGoal',56)
  this.follow(ask?['askGoal','aGoal']:[answer])
 }
 event(type,data){
  const m=this.m
  if(type==='goal')return this.goal()
  if(type==='end'){
   this.queue.length=0
   const [a,b]=m.result.score
   return this.say(a===b?'endDraw':this.seed%3===0?'end':a>b?'endWin':'endAway',5,0)
  }
  if(type==='save'){
   this.queue.length=0;this.pendingShot=null;this.lastSave=this.now
   const keeper=m.players[data*11],caught=m.owner===keeper
   const s=m.result.shots.at(-1),pen=s?.kind==='penalty',foot=keeper?.save?.split
   const count=m.result.teams[data].saves
   const call=pen?'penSave':foot?'footSave':caught?'catch':m.second?'parry':'save'
   if(this.say(call,4,1.35)){
    const near=m.players.some(p=>p.side!==data&&gap(p,keeper)<3.1)
    const answer=pen?'aPenSave':foot?'aFoot':caught&&near?'aCatch':count>=3?'aKeeper':
     s?.distance<12?'aSolo':caught?null:'aSave'
    const ask=this.speaker&&!caught&&!pen&&!foot&&s?.speed>86&&!this.recent('askSave',50)
    if(ask)this.follow(['askSave',this.crowded?'aSave2':'aSave'])
    else if(answer&&!this.recent(answer,25))this.follow([answer])
   }
  }else if(type==='post'){
   this.post=this.now;this.pendingShot=null;this.queue.length=0
   if(this.say('post',3,3)&&!this.recent('aPost',35))this.follow(['aPost'])
  }else if(type==='nearMiss'&&this.now-this.post>.5){
   this.pendingShot=null;this.queue.length=0
   if(m.second){
    if(this.say('block',3,5)&&!this.recent('aBlock',31))this.follow(['aBlock'])
   }else if(abs(m.ball.z)>52.5){
    if(this.say(m.ball.y>2.5?'high':'miss',3,5)&&!this.recent('aMiss',38))this.follow(['aMiss'])
   }
  }else if(type==='kick'&&m.attempt?.outcome==='live'){
   // Cross, volley and header code finalises the kick after the impact.
   this.queue.length=0;this.pendingShot=m.attempt
  }else if(type==='kick'&&data?.kind==='cross')this.say('cross',2,5)
 }
 shotCall(){
  const shot=this.pendingShot,m=this.m
  this.pendingShot=null
  if(shot.outcome!=='live')return
  this.crowded=m.players.filter(p=>p.side!==shot.side&&gap(p,m.launch)<4).length>1
  this.deepBlock=m.players.filter(p=>p.side!==shot.side&&p.j&&p.z*p.dir< -32).length>=6
  const aerial=shot.kind==='header'?'head':shot.kind==='volley'?'volley':shot.kind==='chip'?'chip':null
  if(shot.distance<8&&!aerial)return
  const force=shot.speed>96&&shot.distance>22
  this.say(aerial||(force?'power':'shot'),3,2.5)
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
  if(!['corner','penalty','freeKick','offside'].includes(d.kind)||d.kind==='freeKick'&&d.range>32)return
  const type=d.kind
  const reply={corner:'aCorner',penalty:'aPenalty',freeKick:'aFree',offside:'aOff'}[type]
  const options=type==='freeKick'&&!d.wall.length?['freeKick']:null
  if(this.say(type,type==='penalty'?4:2,6,options)&&!this.recent(reply,42)){
   this.follow([reply])
   if(this.queue[0])this.queue[0].dead=d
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
  }else if(this.direct==='through')this.say('through',2,7)
  else if(p.x*q.x<0&&abs(p.x-q.x)>23){
   if(this.say('switch',1,18))this.follow(['aSwitch'],q.side)
  }else if(p.action?.heel)this.say('heel',1,14)
 }
 receive(p){
  const m=this.m,team=m.result.teams[p.side]
  const pass=team.passes>this.passCount[p.side],won=team.tackles>this.tackles[p.side]
  this.passCount[p.side]=team.passes;this.tackles[p.side]=team.tackles
  const previous=this.player;this.player=p
  if(pass){
   const quick=previous&&this.now-this.receivedAt<1.48
   this.firstTouch=this.direct==='through'&&hypot(p.vx,p.vz)>3.2
   this.chain=previous?.side===p.side?this.chain+1:1
   this.rapid=quick?(this.rapid||0)+1:0
   if(this.prev===p&&quick&&this.now>this.until&&this.say('wall',2,19))this.follow(['aWall'],p.side)
   else if(this.firstTouch&&this.lastCall.startsWith('through')&&this.now<this.until+1&&!this.recent('aThrough',40)){
    this.follow(['aThrough'],p.side)
   }
   this.prev=previous
  }else if(previous&&previous.side!==p.side){
   this.chain=this.rapid=0;this.prev=null;this.firstTouch=false;this.cutback=null
   const slide=won&&(p.challenge?.slide||p.action?.kind==='slide')
   if(p.j&&!m.dead&&!m.hold&&!m.foul){
    const cut=this.from&&this.from.side!==p.side&&this.now-this.receivedAt<4
    if(won||cut){
     const topic=won?(slide?'slide':'tackle'):'intercept'
     const critical=cut&&p.z*p.dir< -29
     if(this.say(topic,critical?2:1,11,critical&&!won?['intercept3']:null)){
      const reply=slide?'aSlide':won?'aSteal':null
      if(reply&&!this.recent(reply,31))this.follow([reply],p.side)
     }
    }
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
  if(this.say(spin?'spin':'skill',2,8)){
   const reply=spin?'aSpin':'aTrick'
   if(!this.recent(reply,41))this.follow([reply],p.side)
   this.beaten={p,t:this.now}
  }
 }
 live(p){
  const m=this.m,x=p.x,z=p.z*p.dir,side=p.side,clock=this.now
  const opponents=m.players.filter(q=>q.side!==side&&q.j)
  const markers=opponents.filter(q=>gap(p,q)<3.07).length
  const dangerZone=z>32&&abs(x)<14
  const alone=dangerZone&&!opponents.some(q=>q.z*p.dir>z&&abs(q.x-x)<6)
  const rushing=m.players[(1-side)*11].keeper==='rush'
  if(alone&&p.age>.09){
   const beaten=this.beaten?.p===p&&clock-this.beaten.t<2.7
   const options=beaten?['break3','break']:rushing?['break','break2']:['break']
   if(isAnalyst(this.lastCall)&&clock<this.until-.28&&!this.recent('returnPlay',38))
    this.say('returnPlay',3)
   else this.say('break',2,10,options)
   return
  }
  if(clock<this.next||p.age<.18)return
  if(dangerZone){this.say('box',2,10);return}
  if(this.counter?.side===side&&clock-this.counter.at<2.3&&z-this.counter.z>3){
   const runs=m.players.filter(q=>q!==p&&q.side===side&&q.vz*p.dir>3.1).length
   if(this.say('counter',1,17)&&runs>=2&&!this.recent('aBreak',25))this.follow(['aBreak'],side)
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
   this.say('press',1,14,markers>=2?['press3','press']:['press'])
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
   if(this.say('level0',1,48))return
  }
  if(m.time>6&&m.pitch.traction<.982&&!this.history.has('weather')&&this.analysis){
   this.say('weather',1,80,[m.pitch.roll>1.08?'aSnow':'aWeather']);return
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
   this.restart=m.dead
   if(m.dead)this.restartCall(m.dead)
  }
  if(m.foul&&this.foul!==m.foul){
   this.foul=m.foul
   if(m.foul.kind!=='penalty'&&this.say('foul',3,14))this.follow(['aFoul'])
  }
  if(this.queue[0]?.dead&&this.queue[0].dead!==m.dead)this.queue.length=0
  this.respond()
  if(m.celebrate>0||m.dead||m.foul||m.hold>0)return
  if(!m.owner){
   if(m.launch&&m.launch!==this.launch&&m.last&&!m.shot)this.release(m,m.last)
   return
  }
  const p=m.owner
  if(this.player!==p)this.receive(p)
  if(!p.j)return
  this.skill()
  if(this.now<(this.readAt??0))return
  this.readAt=this.now+.112
  this.live(p)
 }
}
