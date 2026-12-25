import assert from 'node:assert/strict'
import {makePlayer} from '../src/career.js'
import {Match} from '../src/match.js'
import {keyboard,layouts,releaseInput,passTimes} from '../src/match-input.js'
import {setPiece} from '../src/set-pieces.js'
import {flight} from '../src/football.js'
import {trappingStep,trappingFoot} from '../src/footwork.js'
import {groundPass} from '../src/team-play.js'

function play(sky=0){
 const c=makePlayer()
 c.climate={sky}
 const m=new Match(c,()=>{},90,true,()=>.5)
 for(const q of m.players)if(q!==m.me)Object.assign(q,{x:31,z:-49*q.dir,stun:6})
 Object.assign(m.me,{x:0,z:0,face:Math.PI})
 Object.assign(m.ball,{x:0,z:-.39})
 return m
}
const button=(m,index,action,down)=>keyboard(m,index,layouts[index][action],down)
function reach(m,q){
 while(!m.owner&&!m.dead&&m.clock<4)m.update(1/120)
 assert.equal(m.owner?.j,q.j)
 assert.equal(m.owner?.side,q.side)
 assert.equal(m.result.teams[0].passes,1)
}

function launch(index,mode,seconds,hz,sky=0){
 const m=play(sky),q=m.players[6]
 button(m,index,mode,true)
 for(let i=0;i<seconds*hz;i++)m.update(1/hz)
 assert.ok(m.owner===m.me&&m.passPower>0&&!m.charge)
 // Isolate the effect of force at the exact same distance.
 Object.assign(q,{x:0,z:-12,stun:0})
 Object.assign(m.ball,{x:0,z:-.39})
 button(m,index,mode,false)
 assert.ok(!m.passPower&&!m.owner&&m.receiver===q)
 const {vx,vz,vy}=m.ball,t=m.target
 if(mode==='loft'){
  const probe={...m.ball}
  flight(probe,t.duration)
  assert.ok(Math.hypot(probe.x-t.x,probe.z-t.z)<.08&&probe.vy<0)
 }
 reach(m,q)
 return {vx,vz,vy,z:t.z,speed:Math.hypot(vx,vz),time:m.clock-seconds}
}

for(const time of passTimes){
 const m=play()
 m.passSeconds=time
 button(m,0,'pass',true)
 m.update(time*.5)
 assert.ok(Math.abs(m.passPower-.5275)<1e-6)
 m.update(time*.5)
 assert.equal(m.passPower,1)
 m.update(.2)
 assert.equal(m.passPower,1)
 assert.equal(m.owner,m.me)
}
for(const mode of ['pass','through','loft']){
 // With no directional input, power alone must never flip the outlet
 // from the kick-off partner to the opposite wing or a centre-back.
 const game=new Match(makePlayer(),()=>{},90,true,()=>.5)
 button(game,0,mode,true)
 const initial=game.passPreview
 assert.ok(initial)
 for(let i=0;i<84;i++){
  game.update(1/120)
  assert.equal(game.passPreview,initial)
 }
 const arrow=game.passGuide
 button(game,0,mode,false)
 assert.equal(game.receiver,initial)
 assert.ok(arrow.x*game.ball.vx+arrow.z*game.ball.vz>0)
 assert.equal(game.passGuide,null)
 const series=[0,.3,.6].map(t=>launch(0,mode,t,60))
 for(const hz of [30,120])for(const t of [0,.3,.6]){
  assert.deepEqual(launch(1,mode,t,hz),series[Math.round(t/.3)])
 }
 const [soft,medium,hard]=series
 assert.ok(soft.speed<medium.speed&&medium.speed<hard.speed)
 assert.ok(soft.time>medium.time&&medium.time>hard.time)
 if(mode==='through')assert.ok(hard.z<soft.z-.7)
 for(const sky of [3,5])for(const t of [0,.6])launch(0,mode,t,60,sky)
 for(const long of [false,true]){
  const m=play(),near=m.players[6],far=m.players[7]
  button(m,0,'up',true);button(m,0,mode,true)
  if(long)m.update(.52)
  Object.assign(near,{x:0,z:m.me.z-7,stun:0})
  Object.assign(far,{x:0,z:m.me.z-20,stun:0})
  const q=long?far:near
  assert.equal(m.passPreview,q)
  assert.equal(m.result.teams[0].attempts,0)
  button(m,0,mode,false)
  assert.equal(m.passPreview,null)
  assert.equal(m.receiver?.j,q.j)
  reach(m,q)
 }
}

for(const index of [0,1]){
 // A preferred outlet can change when a player becomes unavailable.
 const match=new Match(makePlayer(),()=>{},90,true,()=>.5)
 button(match,index,'pass',true)
 const old=match.passPreview
 old.stun=.7
 match.update(.1)
 const next=match.passPreview
 assert.ok(next&&next!==old)
 button(match,index,'pass',false)
 assert.equal(match.receiver,next)
}
for(const index of [0,1]){
 const m=play(),q=m.players[6],r=m.players[7]
 button(m,index,'pass',true)
 m.update(.16);button(m,index,'right',true);m.update(.06)
 button(m,index,'right',false)
 Object.assign(q,{x:14,z:0,stun:0})
 Object.assign(r,{x:0,z:-8,stun:0})
 button(m,index,'pass',false)
 assert.ok(m.receiver===q&&m.ball.vx>10)
 reach(m,q)
}
for(const cancel of ['loss','pause','restart']){
 const m=play()
 button(m,0,'pass',true)
 m.update(.4)
 if(cancel==='loss')m.take(m.players[15])
 if(cancel==='pause')releaseInput(m)
 if(cancel==='restart')setPiece(m,'throw',0,34,0,m.me)
 button(m,0,'pass',false)
 assert.ok(!m.passPower&&!m.receiver&&!m.dead?.choice)
 assert.equal(m.result.teams[0].attempts,0)
}
{
 // Pointer and keyboard use the same release timing.
 const m=play(),q=m.players[6]
 m.key('KeyJ',true,true);m.update(.6)
 assert.ok(m.passPower===1&&m.owner===m.me)
 Object.assign(q,{x:0,z:-12,stun:0})
 m.key('KeyJ',false,true)
 assert.ok(m.ball.vz< -16)
 reach(m,q)
}
{
 // Buffer a first-time return. Releasing after contact must not request
 // another ball from the teammate who just received it.
 const m=play(),q=m.players[6]
 m.awaiting=false;m.hold=0
 Object.assign(q,{x:0,z:6,stun:0})
 m.take(q);Object.assign(m.ball,{x:0,z:5.7})
 m.pass(q,m.me)
 button(m,0,'pass',true)
 m.update(.66)
 assert.ok(m.receiver===q&&!m.passLoad)
 button(m,0,'pass',false)
 assert.equal(m.result.teams[0].attempts,2)
}
for(const hold of [true,false]){
 // On a longer flight an early tap expires, a held one-touch pass stays live.
 const m=play(),q=m.players[6]
 m.awaiting=false;m.hold=0
 Object.assign(q,{x:0,z:19,stun:0})
 m.take(q);Object.assign(m.ball,{x:0,z:18.7})
 m.pass(q,m.me)
 button(m,0,'pass',true)
 if(!hold)button(m,0,'pass',false)
 while(!m.owner&&m.receiver===m.me&&m.clock<3)m.update(1/120)
 assert.ok(m.clock>.81)
 if(hold)assert.equal(m.receiver,q)
 else assert.equal(m.owner,m.me)
 assert.ok(!m.queued&&!m.passLoad)
}
{
 const m=play(3),q=m.players[6]
 m.awaiting=false;m.hold=0
 Object.assign(q,{x:0,z:-5,vx:-6,stun:0})
 m.pass(m.me,q,'through',1,{x:0,z:-1})
 reach(m,q)
 assert.ok(m.clock<.7)
}
for(const side of [-1,1]){
 const kick=play(),mate=kick.players[6]
 Object.assign(mate,{x:side*1.3,z:6,stun:0})
 kick.pass(kick.me,mate,'short',.3)
 assert.ok(kick.me.action.heel&&kick.ball.vz>0&&Math.cos(kick.me.face)<-.99)
 const p={x:0,z:0,vx:0,vz:4,face:0}
 // A ball arriving from behind must travel closer than the same ball
 // from in front. Sideways arrivals must be able to reach the boot.
 const behind=trappingStep(p,{x:0,z:-1,vx:0,vz:14})
 const front=trappingStep(p,{x:0,z:1,vx:0,vz:-6})
 assert.ok(behind>front&&front>0&&behind<.1)
 assert.equal(trappingStep(p,{x:side*.94,z:.3,vx:side*6,vz:4}),Infinity)
 assert.equal(trappingStep(p,{x:side*.65,z:.3,vx:side*6,vz:4}),0)
 assert.equal(trappingFoot(p,side*.01,.66),-1)
 assert.equal(trappingFoot(p,side*.3,.66),side)
}
for(const sky of [0,3,5])for(const gap of [5,11,18,25]){
 // A short tap must not lead a sprint farther than the through button.
 const m=play(sky),q=m.players[6],v={x:0,z:-1}
 m.awaiting=false;m.hold=0
 Object.assign(q,{x:0,z:-gap,vz:-6.66,stun:0})
 const short=groundPass(m.me,q,false,m.ball,.055,v)
 const soft=groundPass(m.me,q,true,m.ball,.055,v)
 const hard=groundPass(m.me,q,true,m.ball,1,v)
 assert.ok(short.z>soft.z&&soft.z>hard.z&&soft.pace<hard.pace)
 m.pass(m.me,q,'short',.055,v)
 while(!m.owner&&m.clock<3.5){
  m.update(1/120)
  assert.ok(q.vz<.15,'runner turned back towards a forward ball')
 }
 assert.equal(m.owner,q)
}
for(const blocked of [false,true]){
 // Call for a return while the outgoing pass is still on its way.
 const m=play(),q=m.players[6],opponent=m.players[15]
 m.awaiting=false;m.hold=0
 Object.assign(q,{x:9,z:-3,stun:0})
 m.pass(m.me,q,'short',.35)
 button(m,0,'up',true);button(m,0,'run',true)
 button(m,0,'pass',true);button(m,0,'pass',false)
 assert.equal(m.request.player,q)
 m.update(.71)
 assert.equal(m.nextTouch?.target,m.me)
 if(blocked)Object.assign(opponent,{x:4.5,z:-4.94,stun:0,face:0})
 while(!m.owner&&m.last===m.me&&m.clock<1.4)m.update(1/120)
 if(blocked){
  assert.equal(m.owner,q)
  assert.equal(m.result.teams[0].attempts,1)
 }else{
  assert.equal(m.receiver,m.me)
  assert.ok(q.action.oneTouch&&m.target.z<m.me.z)
  while(!m.owner&&m.clock<3)m.update(1/120)
  assert.equal(m.owner,m.me)
  assert.equal(m.result.teams[0].passes,2)
 }
}
{
 // An open late runner can hit a cutback without another settling touch.
 const m=play(),wing=m.players[9],q=m.players[6]
 m.awaiting=false;m.hold=0
 Object.assign(wing,{x:13,z:-44,stun:0})
 Object.assign(q,{x:2,z:-40,stun:0})
 m.take(wing);Object.assign(m.ball,{x:12.75,z:-44.04})
 m.pass(wing,q,'short',.45)
 while(!m.owner&&m.last===wing&&m.clock<1.4)m.update(1/120)
 assert.ok(m.shot&&m.last===q&&q.action.oneTouch)
 assert.equal(m.result.teams[0].shots,1)
 assert.equal(m.result.teams[0].passes,1)
}
for(const index of [0,1]){
 // Full teams. Run through the middle after kick-off, call for the
 // return, then aim the next pass left without veering off the first.
 const m=new Match(makePlayer(),()=>{},150,true,()=>.51)
 const act=(action,down=true)=>button(m,index,action,down)
 act('pass');m.update(9/60)
 act('pass',false);act('up');act('run');m.update(9/60)
 act('through');m.update(3/60);act('through',false);m.update(19/60)
 assert.equal(m.receiver,m.me)
 act('left');act('through');m.update(38/60)
 act('through',false);act('left',false)
 assert.equal(m.last,m.me)
 assert.equal(m.target.mode,'through')
 assert.ok(m.ball.vx< -10)
 assert.equal(m.result.teams[0].passes,2)
 assert.equal(m.result.teams[0].attempts,3)
}
// A tap at kick-off has a real nearby outlet. A deliberate input into
// an empty sector must not be redirected behind the passer.
{
 const m=new Match(makePlayer(),()=>{},90,true,()=>.5)
 button(m,0,'pass',true);button(m,0,'pass',false)
 assert.ok(m.receiver&&Math.hypot(m.target.x,m.target.z)<6)
}
for(const mode of ['pass','through','loft']){
 const m=play(),behind=m.players[6]
 Object.assign(behind,{x:1,z:6,stun:0})
 button(m,0,'up',true);button(m,0,mode,true)
 m.update(.19)
 assert.deepEqual(m.passGuide,{q:null,x:0,z:-1})
 button(m,0,mode,false)
 assert.ok(!m.receiver&&!m.owner&&m.ball.vz< -4&&Math.abs(m.ball.vx)<.3)
 assert.equal(m.result.teams[0].attempts,1)
}
for(const side of [-1,1]){
 // A forward loft along the wing should not turn into a backwards
 // cross when a striker is still catching up to the winger.
 const m=play(),inside=m.players[6],wide=m.players[9]
 Object.assign(m.me,{x:22*side,z:-36})
 Object.assign(m.ball,{x:22*side,z:-36.37})
 Object.assign(inside,{x:side,z:-32,stun:0})
 Object.assign(wide,{x:20*side,z:-45,stun:0})
 button(m,0,'loft',true)
 button(m,0,'up',true)
 assert.equal(m.passPreview,wide)
 button(m,0,'loft',false)
 assert.equal(m.receiver,wide)
 assert.equal(m.target.mode,'loft')
 assert.ok(m.ball.vz<0&&Math.abs(m.ball.vx)<Math.abs(m.ball.vz)*.4)
}
for(const index of [0,1])for(const sky of [0,3,5])for(const t of [0,.6]){
 // Only a deliberate back-pass can pick out the keeper. The keeper
 // steps off the line, controls with a boot and passes back on the ground.
 const m=play(sky),g=m.players[0]
 button(m,index,'pass',true)
 m.update(t)
 Object.assign(m.me,{x:2,z:32,face:0})
 Object.assign(m.ball,{x:2,z:32.38})
 Object.assign(g,{x:0,z:50,stun:0,face:Math.PI,vx:-2})
 assert.equal(m.passPreview,null)
 button(m,index,'down',true)
 assert.equal(m.passPreview,g)
 button(m,index,'pass',false)
 button(m,index,'down',false)
 assert.equal(m.receiver,g)
 assert.ok(m.target.z<49)
 while(!m.owner&&m.clock<t+3){
  m.update(1/120)
  assert.ok(g.keeper!=='hold'&&g.action?.kind!=='smother')
 }
 assert.equal(m.owner,g)
 assert.equal(g.action.kind,'control')
 assert.ok(g.z<49.5&&m.ball.y<.2)
 m.update(.72)
 assert.equal(m.last,g)
 assert.equal(m.receiver,m.me)
 assert.equal(m.target.mode,'short')
 assert.ok(!g.delivery&&m.ball.y<.2)
}
for(const offside of [false,true]){
 const m=play(),p=m.players[7]
 Object.assign(p,{x:0,z:7,stun:0})
 m.take(p);m.ball.z=6.6
 if(offside)m.me.z=-50
 button(m,1,'pass',true);button(m,1,'pass',false)
 assert.ok(m.owner===p&&m.request&&!p.action)
 m.update(.35)
 if(offside)assert.notEqual(m.receiver,m.me)
 else assert.equal(m.receiver,m.me)
}
{
 // Power must not let a pass bypass an opposing player's legs.
 const m=play(),q=m.players[6],blocker=m.players[14]
 button(m,0,'pass',true)
 m.update(.6)
 Object.assign(q,{x:0,z:-16,stun:0})
 Object.assign(blocker,{x:0,z:-6,stun:0,face:0})
 button(m,0,'pass',false)
 assert.equal(m.receiver,q)
 m.update(.38)
 assert.ok(m.owner===blocker||m.rebound===blocker)
}
{
 // Compare low power to a held cross to the same runner at the same spot.
 const deliveries=[]
 for(const t of [0,.57]){
  const m=play(),q=m.players[9]
  Object.assign(m.me,{x:21,z:-38})
  Object.assign(m.ball,{x:21,z:-38.4})
  button(m,0,'loft',true)
  m.update(t)
  Object.assign(q,{x:2,z:-41,stun:0})
  Object.assign(m.ball,{x:21,z:-38.4})
  button(m,0,'loft',false)
  assert.equal(m.target.mode,'cross')
  const {duration,x,z}=m.target,probe={...m.ball}
  flight(probe,duration)
  assert.ok(Math.hypot(probe.x-x,probe.z-z)<.15)
  deliveries.push(duration)
 }
 assert.ok(deliveries[0]>deliveries[1]+.1)
}
console.log('Pass power: short, through and aerial range, aim, dummy, cancellation, return and touch passed')
