import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {flight} from '../src/football.js'
import {keyboard,layouts} from '../src/match-input.js'
import {shape} from '../src/defence.js'

function play(side){
 const m=new Match(makePlayer('Deniz',1),()=>{},120,true,()=>.5)
 const p=m.players[side*11+7],q=m.players[side*11+10]
 const g=m.players[11*(1-side)],r=m.players[11*(1-side)+3]
 m.awaiting=false;m.hold=0;m.take(p)
 for(const u of m.players)if(u.j)u.stun=5
 return {m,p,q,g,r,d:p.dir}
}

function cross(side,flank,hz,setup){
 const {m,p,q,g,r,d}=play(side)
 const [x,z,qx,qz,kind]=setup
 Object.assign(p,{x:x*flank,z:z*d})
 Object.assign(m.ball,{x:p.x,z:p.z})
 Object.assign(q,{x:qx*flank,z:qz*d,stun:0})
 Object.assign(r,{x:(qx+1.21)*flank,z:(qz+.94)*d,stun:kind==='clear'?0:5})
 m.pass(p,q,'cross')
 const target=m.target,probe={...m.ball}
 flight(probe,target.duration)
 assert.ok(Math.hypot(probe.x-target.x,probe.z-target.z)<.16)
 assert.ok(probe.vy<0&&Math.abs(m.ball.spin)>.12)
 let lifted=false
 for(let i=0;i<hz*2&&m.last===p&&!m.second;i++){
  m.update(1/hz)
  if(g.air?.lift>.7)lifted=true
 }
 if(kind==='claim'||kind==='punch'){
  assert.ok(lifted&&target.claim)
  if(kind==='claim'){
   assert.equal(m.owner,g)
   assert.equal(g.action.kind,'highCatch')
   m.update(.38)
   assert.equal(g.air,null)
   assert.equal(m.owner,g)
   assert.ok(m.ball.y>1&&m.ball.y<1.4)
  }else{
   assert.equal(g.action.kind,'punch')
   assert.ok(m.second&&m.lastTouch===g&&!m.owner)
   assert.ok(m.ball.vz*g.dir>8)
   assert.equal(m.result.teams[g.side].attempts,0)
  }
 }else{
  assert.equal(m.last,kind==='clear'?r:q)
  assert.equal(m.last.action.kind,kind==='clear'?'header':kind)
  assert.equal(m.shot,kind!=='clear')
 }
}

function shot(side,hero=false){
 const state=play(side),{m,p,q,r,d}=state
 Object.assign(p,{x:0,z:35*d})
 Object.assign(m.ball,{x:0,z:p.z})
 Object.assign(hero?m.me:q,{x:hero?1.4:4,z:45*d,stun:0})
 Object.assign(r,{x:9,z:47.8*d})
 m.give(p,0,d*52.5,34,4,'shot')
 m.shot=true
 return state
}

for(const hz of [30,60,120]){
 for(const side of [0,1]){
  for(const flank of [-1,1])for(const setup of [
   [21,45,0,46,'claim'],[30,40,0,47,'punch'],[22,36,1,40,'header'],
   [28,40,3,41,'clear'],[14,45,3,41,'volley']
  ])cross(side,flank,hz,setup)
  const {m,p,q,g,d}=shot(side)
  for(let n=0;n<hz&&!m.second;n++)m.update(1/hz)
  assert.equal(m.rebound,g)
  for(let n=0;n<hz&&m.last===p;n++)m.update(1/hz)
  assert.ok(m.shot&&m.last===q&&!m.second&&m.ball.vz*d>0)
  assert.equal(m.last.action.kind,'volley')
  assert.deepEqual(m.result.shots.map(s=>[s.side,s.kind,s.outcome]),[[side,'normal','save'],[side,'volley','live']])
 }
 for(const layout of [0,1]){
  const {m,p,g}=shot(0,true)
  for(let n=0;n<hz&&!m.second;n++)m.update(1/hz)
  assert.equal(m.rebound,g)
  const key=layouts[layout].shoot
  keyboard(m,layout,key,true);keyboard(m,layout,key,false)
  assert.equal(m.queued.mode,'shot')
  for(let n=0;n<hz&&m.last===p;n++)m.update(1/hz)
  assert.equal(m.last,m.me)
  assert.ok(m.shot&&m.ball.vz<0)
 }
}
// A low rebound off the post accepts the same button for an attacking
// finish or a clearance, even though there is no intended receiver.
for(const attack of [0,1])for(const pass of [false,true]){
 const {m,p,d}=play(attack)
 for(const u of m.players)u.stun=5
 Object.assign(m.me,{x:3.66,z:49*d,stun:0})
 Object.assign(m.ball,{x:3.66,y:.12,z:51.35*d})
 m.give(p,3.66,52.5*d,17,0,'shot')
 m.shot=true
 m.update(.08)
 assert.ok(m.second&&!m.receiver&&m.ball.vz*d<0)
 const key=pass?layouts[0].pass:layouts[0].shoot
 if(pass)Object.assign(m.players[2],{x:9,z:44*d,stun:0})
 keyboard(m,0,key,true)
 keyboard(m,0,key,false)
 m.update(.26)
 assert.equal(m.me.action.kind,pass?'pass':attack?'clearance':'shot')
 assert.equal(m.last,m.me)
 assert.equal(m.shot,!attack&&!pass)
 assert.equal(m.result.shots[0].outcome,'post')
 assert.equal(m.result.shots.length,!attack&&!pass?2:1)
 assert.ok(!m.second)
 if(pass)assert.equal(m.receiver,m.players[2])
 else assert.ok(m.ball.vz<0)
}
{
 const {m,p}=play(1)
 m.give(p,0,52.5,12)
 m.second={side:1,until:2}
 Object.assign(m.me,{x:0,z:42,stun:0})
 Object.assign(m.players[2],{x:5,z:39,stun:0})
 Object.assign(m.ball,{x:.2,z:42,y:1.84,vx:-3,vz:0,vy:-1})
 keyboard(m,1,layouts[1].pass,true)
 m.update(1/120)
 assert.equal(m.me.action.kind,'header')
 assert.equal(m.receiver,m.players[2])
 assert.ok(!m.shot&&!m.second)
}
{
 // An offside forward cannot gain an advantage from a save.
 const {m,p,q}=shot(0)
 m.offside=[q]
 m.update(.5)
 assert.ok(m.second&&m.offside.includes(q))
 Object.assign(q,{x:m.ball.x,z:m.ball.z})
 m.update(1/60)
 assert.equal(m.restart,'offside')
 assert.ok(!m.second)
}
{
 const {m,p,q,g,r}=shot(1)
 const wing=m.players[20],cover=m.players[2]
 Object.assign(wing,{x:-4,z:42,stun:0})
 Object.assign(cover,{x:-3,z:44,stun:0})
 r.stun=0
 const plan=shape(m)
 assert.ok(plan.farPost&&plan.guard)
 assert.notEqual(plan.farPost.p,plan.chase[p.side].player)
 assert.notEqual(plan.guard.p,plan.chase[g.side].player)
 assert.equal(plan.guard.p.side,g.side)
 assert.equal(plan.farPost.p.side,q.side)
}
console.log('Box play: both flanks, curling crosses, aerial claims, punches, volleys, rebound runs and offside passed at 30/60/120 Hz')
