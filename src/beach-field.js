import {trainingMotion} from './training-motion.js'
import {gesture} from './friend-life.js'
import {arc,PI} from './engine.js'
import {alignFloor} from './soles.js'
import {practiceSound} from './audio.js'
import {timetable} from './households.js'
import {beachField as f,beachPlan,pitchOpen,teamNames,firstName} from './beach-plans.js'
import {playingOrder} from './beach-results.js'
import {sandPitch,touchesNet} from './beach-mesh.js'
import {SandFootball} from './beach-football.js'

const {abs,atan2,cos,sin,hypot,min,max,exp}=Math
const seed=e=>259+e.day*357+e.ids[0]*7
const effects={kick:'shot',pass:'pass',post:'post',goal:'net',steal:'block',block:'block',receive:'control'}
const blend=(a,b,t)=>a+(b-a)*t
const canLeave=(w,o)=>o&&!o.aboard&&o!==w.companion&&!o.serving&&!o.chatting&&o.discharged==null
function reset(o){
 o.ballPlaying=false
 const q=o.q
 if(o.sandKit!=null){q.changeLayer?.('kit');delete o.sandKit}
 q.root.position.set(o.x,0,o.z)
 if(q.motion)Object.assign(q.motion,{windup:0,lean:0,glance:0,notice:0,effort:0,groundOffset:0,surface:0})
 if(o.spot&&o.atStop)o.spot.r=1.63
 q.shade.position.y=.018
}
function animate(w,q,x,z,yaw,pace,dt,t,pose='',kick=0,windup=0){
 const root=q.root
 root.visible=true
 const ground=w.sand.height(x,z)
 const snap=w.player!==q&&hypot(root.position.x-x,root.position.z-z)>1.2
 root.position.set(x,q.motion?0:ground+.018,z)
 root.rotation.y+=arc(root.rotation.y,yaw)*(snap?1:1-exp(-dt*(kick?32:19)))
 if(q.motion){
  if(snap)q.motion.surface=ground
  alignFloor(q,ground,0,dt)
  if(pose&&pose!=='talk'){root.position.y=ground+.015;q.shade.position.y=.011}
  Object.assign(q.motion,{effort:min(1,pace*.267),windup,lean:.067*windup,glance:0,notice:0,strikeFoot:-1})
 }
 const foot=q.animate(dt,pace,kick,pose,t,null,.17)
 if(foot&&pace>.38){
  w.sand.foot(x,z,root.rotation.y,q.support||1)
  w.sand.marked=true
 }
}
function occupy(o,team=o.agenda.plan?.game?.sandSlot>>1,captain=o.agenda.plan?.game?.sandSlot%2===0){
 if(o.sandKit!==team){
  o.q.changeLayer?.('sand'+team,captain)
  o.sandKit=team
 }
 o.ballPlaying=true
 if(o.spot)o.spot.r=-1
 if(o.task)o.task.root.visible=false
 if(o.umbrella)o.umbrella.visible=false
 o.elapsed=0
}

// The hand-off and the start of a drill are based on the town clock.
// Reloading on the beach does not restart a dozen identical exercise loops.
function sidelines(w,field,ready,talking,dt){
 const {current,pitch,event,after,t}=field
 const minutes=event.start-w.c.date
 const passing=!after&&!talking&&minutes>5.4&&minutes<18&&ready(current[0])&&ready(current[2])
 pitch.players.visible=passing
 const drill=(18-minutes)/1.52
 const fraction=drill%1,shot=Math.floor(drill)%2?2:0
 if(passing){
  const a=current[shot],b=current[2-shot],dx=b.x-a.x,dz=b.z-a.z
  const d=hypot(dx,dz),edge=.34/d
  const u=min(1,fraction/.704)
  const travel=edge+(1-2*edge)*u*(1.29-.29*u)
  const x=a.x+dx*travel,z=a.z+dz*travel
  pitch.display(w,{x:f.x-x,z:f.z-z,y:.039*abs(sin(2*PI*u))*(1-u),rollX:z/f.radius,rollZ:-x/f.radius})
 }
 for(const [i,o] of current.entries()){
  if(!ready(o)||o.chatting){if(o?.ballPlaying)reset(o);continue}
  occupy(o)
  const other=current[i^1]
  const t0=t+o.id*.39
  const age=61-minutes+((o.id*7+event.day*3)%21)
  const part=Math.floor(age/6.87),phase=age/6.87-part
  const kit=(part+o.id)%5
  const facing=atan2(f.x-o.x,2.8)
  if(passing&&i%2===0){
   const q=current[2-i],kick=shot===i?max(0,1-fraction*4.8):0
   o.activity='Isınma · '+firstName(q.id)+' ile paslaşıyor'
   animate(w,o.q,o.x,o.z,atan2(q.x-o.x,q.z-o.z),0,dt,t0,'',kick)
  }else if(!talking&&ready(other)&&(after&&minutes> -48||minutes>18&&minutes<26)){
   const a=atan2(other.x-o.x,other.z-o.z)
   const speaking=(Math.floor(t*.34)+i)%2===0
   o.activity=after?'Maç sonrası soluklanıyor':'Takım arkadaşıyla konuşuyor'
   animate(w,o.q,o.x,o.z,a,0,dt,t0)
   if(o.q.bones)gesture(o.q,'chat',t0,min(1,phase*8,(1-phase)*8),speaking)
  }else if(!after&&kit===0){
   const reach=1.24+.135*(o.id%3)
   const step=reach*(1-cos(2*PI*phase)),speed=reach*abs(sin(2*PI*phase))
   o.activity='Isınma · Kısa koşu'
   animate(w,o.q,o.x,o.z+step,phase<.5?0:PI,speed,dt,t0)
  }else if(!after&&(kit===1||kit===3)){
   const effort=min(1,phase*3.7,(1-phase)*3.7)
   o.activity='Isınma · Esneme'
   animate(w,o.q,o.x,o.z,facing,0,dt,t0,'stretch')
   trainingMotion(o.q,{kind:'stretch',effort:effort*effort*(3-2*effort),reps:(part+i)%4})
  }else{
   o.activity=after?'Denizi izliyor':'Takımını bekliyor'
   animate(w,o.q,o.x,o.z,facing,0,dt,t0)
   if(o.q.bones)gesture(o.q,kit===4?'watch':'look',t0,sin(phase*PI)**2,false)
  }
 }
}

// The residents keep their public approach as a navigation anchor. On the
// sand only the root moves. Leaving a match hands the same rig back to its
// walking route, so no saved journey can begin inside the water mask.
export class BeachField{
 constructor(w){
  this.w=w
  this.roster=new Map(w.routines.people.map(o=>[o.id,o]))
  this.current=[];this.active=false;this.t=0
 }
 blocks(x,z){return this.active&&touchesNet(x,z,this.w.c)}
 available(e){
  return e.ids.find(id=>!canLeave(this.w,this.roster.get(id)))
 }
 assemble(e,waited=false){
  const w=this.w
  const busy=this.available(e)
  if(busy!=null)return firstName(busy)+' henüz gelemedi. Biraz sonra panoya tekrar bak.'
  const joining=[]
  for(const id of e.ids){
   const o=this.roster.get(id),p=timetable(w.c,id)
   if(!p?.game)return firstName(id)+' henüz gelemiyor.'
   if(!o.atStop||o.agenda.plan?.game?.sandSlot!==p.game.sandSlot){
    if(!waited)return firstName(id)+' yolda. Biraz sonra panoya tekrar bak.'
    joining.push([o,p])
   }
  }
  // Only advance people to their warm-up marks after an explicit skip
  // to kickoff, and only when the entire squad is available.
  for(const [o,p] of joining){
   o.agenda.plan=p
   w.routines.reset(o,p)
  }
 }
 create(e,side,ability,onEvent){
  const ids=playingOrder(e,side)
  // A spectator takes the camera over the live game without respawning
  // its players. Walking away keeps the same score and ball in play.
  if(side<0&&onEvent&&this.pickup&&!this.pickup.done&&!this.walkOff){
   this.approach=1
   this.pickup.feedback=onEvent
   return this.pickup
  }
  const game=new SandFootball(ids,{human:side>=0,seed:seed(e),ability,emit:(kind,p)=>{
   if(effects[kind]&&p)practiceSound(effects[kind],side<0?.36:.73,p.x*.089)
   game.feedback?.(kind,p)
  }})
  game.feedback=onEvent
  return game
 }
 attach(e){
  for(const o of this.current)if(o?.ballPlaying)reset(o)
  this.current=e.ids.map(id=>this.roster.get(id))
  this.pickup=null;this.after=false;this.event=e
 }
 update(dt,weather){
  const w=this.w,c=w.c,s=w.pastime?.type==='sandBall'?w.pastime:null
  if(w.pastime?.type==='sandPhoto'){
   const {round,group}=w.pastime
   for(const [i,o] of group.entries())occupy(o,round.side^(i>>1),i%2===0)
   const p=this.pitch
   p.root.visible=p.players.visible=true
   return
  }
  const e=s?.event||beachPlan(c)
  this.t+=dt
  w.updateBeachBoard(e)
  if(!this.event||this.event.day!==e.day||this.event.open!==e.open||
    this.event.ids.some((id,i)=>e.ids[i]!==id))this.attach(e)
  else this.event=e
  const near=abs(c.x-f.x)<34&&abs(c.z-f.z)<30
  const closing=e.end-c.date
  this.active=!!(s||near&&pitchOpen(c,e,weather))
  if(this.pitch)this.pitch.root.visible=this.active
  if(!this.active){
   for(const o of this.current)if(o?.ballPlaying)reset(o)
   return
  }
  const pitch=this.pitch??=sandPitch()
  pitch.flags(this.t,weather.wind,+(s?.side===1))
  const ready=o=>o&&o.atStop&&o.agenda?.plan?.game&&!o.closed&&!o.aboard&&!o.serving&&o!==w.companion
  const talking=this.current.some(o=>o?.chatting)
  if(!s&&this.pickup&&!this.current.every(ready)){
   this.pickup=null
   for(const o of this.current)if(o?.ballPlaying)reset(o)
  }
  if(!s&&!this.pickup&&this.current.every(ready)&&!talking&&!this.after&&
    c.date>=e.start-4&&closing>8){
   this.pickup=this.create(e,-1,0)
   this.approach=0;this.walkOff=0
  }
  const g=s?.game||this.pickup
  pitch.players.visible=!!g
  if(!g)return sidelines(w,this,ready,talking,dt)
  if(!s&&!talking){
   this.approach=min(1,this.approach+dt*.392)
   if(this.approach>=1&&!g.done)g.step(dt)
   if(g.done||closing<5)this.walkOff=min(1,this.walkOff+dt*.36)
  }
  const blendIn=s?1:min(this.approach,1-this.walkOff)
  this.draw(g,s?.side??0,dt,blendIn,talking)
  if(!s&&this.walkOff===1){this.after=true;this.pickup=null}
 }
 draw(g,side,dt,t,talking){
  const {w,pitch}=this,b=g.ball
  const order=playingOrder(this.event,side)
  const scoring=g.phase==='goal',net=scoring?.45*sin((1.78-g.delay)*13)*exp(-4*(1.78-g.delay)):0
  pitch.display(w,b,g.scored,net)
  const still=talking||g.phase!=='play'
  for(const p of g.players){
   const i=p.i,person=this.roster.get(order[i]),hero=p===g.hero
   if(hero){
    occupy(person)
    person.activity='Takımını destekliyor'
    animate(w,person.q,person.x,person.z-.87,atan2(f.x-b.x-person.x,f.z-b.z-person.z+.87),
     0,dt,g.clock,scoring&&!g.scored?'cheer':'')
   }else{
    occupy(person)
    person.activity=teamNames[p.side^+(side===1)]+' · Kumda 2’ye 2'
   }
   const q=hero?w.player:person.q
   const x=blend(person.x,f.x-p.x,t),z=blend(person.z,f.z-p.z,t)
   const runIn=t<1
   const dx=x-q.root.position.x,dz=z-q.root.position.z
   const pace=talking?0:runIn?min(2.32,hypot(dx,dz)/max(dt,.001)):still?0:p.move
   const turn=runIn?atan2(dx,dz):scoring?atan2(b.x-p.x,b.z-p.z)+PI:atan2(-p.fx,-p.fz)
   const celebrate=scoring&&p.side===g.scored
   animate(w,q,x,z,turn,pace,dt,g.clock+i,person.chatting&&!hero?'talk':celebrate?'cheer':'',
    talking?0:p.kick/.32||p.reach*.78,hero?g.control.power:0)
   if(!hero&&person.chatting)q.root.rotation.y=atan2(w.c.x-x,w.c.z-z)
  }
 }
 end(game){
  if(game)game.feedback=null
  if(game&&!game.done&&!game.hero){
   this.pickup=game;this.approach=1;this.walkOff=0;this.after=false
  }else if(game?.done)this.pickup=null
  for(const o of this.current)if(o?.ballPlaying)reset(o)
  if(this.pitch)this.pitch.players.visible=false
  const q=this.w.player
  if(q.motion)Object.assign(q.motion,{windup:0,lean:0,groundOffset:0,surface:0})
  q.root.rotation.y=PI-this.w.yaw
 }
}
