import assert from 'node:assert/strict'
import {makePlayer} from '../src/career.js'
import {Match} from '../src/match.js'
import {distance} from '../src/football.js'
import {challenge} from '../src/duels.js'
import {tacklePose} from '../src/tackle.js'
import {shape,defend} from '../src/defence.js'
import {attackPlan,coordinate,support,release} from '../src/team-play.js'
import {COUNTER} from '../src/formations.js'
import {setPiece} from '../src/set-pieces.js'
import {headerHeight} from '../src/footwork.js'

function play(){
 const m=new Match(makePlayer(),()=>{},90,true,()=>.5)
 m.awaiting=false;m.hold=m.block=0
 for(const p of m.players)Object.assign(p,{x:31,z:-49*p.dir,stun:6})
 Object.assign(m.me,{x:0,z:0,face:Math.PI,stun:0})
 Object.assign(m.ball,{x:0,z:-.39})
 return m
}

for(const side of [-1,1]){
 const m=play(),wing=m.players[9],runner=m.players[6]
 Object.assign(wing,{x:22*side,z:-36,stun:0})
 m.take(wing);Object.assign(m.ball,{x:wing.x,z:wing.z})
 Object.assign(runner,{x:side,z:-40,stun:0})
 m.pass(wing,runner,'cross')
 let jump,lift=0
 while(m.last===wing&&m.clock<2){
  m.update(1/120)
  const a=runner.action
  if(!a?.jump)continue
  if(!jump)jump=a.jump
  assert.equal(a.jump,jump)
  const height=headerHeight(jump,m.clock)
  assert.ok(Math.abs(height-lift)<.041)
  lift=height
 }
 assert.ok(m.shot&&runner.action.kind==='header'&&lift>.15)
 assert.equal(headerHeight(jump,m.clock+.5),0)
}

function shoulder(side,shield,closing,hz){
 const m=play(),p=m.me,q=m.players[15]
 Object.assign(p,{vz:-6.2,age:.6})
 Object.assign(q,{x:side*.702,z:.07,face:Math.PI,vz:-3.1,vx:-side*closing,stun:0})
 Object.assign(m.ball,{x:side*.095,z:-.815,vz:-7.37})
 m.keys.run=m.keys.up=true;m.keys.shield=shield
 m.block=.22
 for(let i=0;i<hz/6;i++)m.update(1/hz)
 assert.ok(!m.foul&&!m.dead&&distance(p,q)>=.699)
 assert.ok(p.brace*side<0&&p.unsteady>0)
 assert.equal(m.result.teams[1].tackles,0)
 assert.equal(m.result.teams[0].attempts,0)
 if(!shield&&closing>5){
  assert.ok(!m.owner&&m.last===p&&p.action.kind==='lostBalance')
  assert.ok(m.ball.vz< -4)
 }else{
  assert.equal(m.owner,p)
  if(shield)assert.ok((m.ball.x-p.x)*side<0)
 }
 const result=[p.x,p.z,p.brace,p.unsteady,m.ball.x,m.ball.z,m.owner?.j]
 setPiece(m,'throw',0,34,4,p)
 assert.ok(m.players.every(q=>!q.brace&&!q.unsteady&&!q.challenge))
 return result
}

function tackle(side,slide,loose,hz){
 const m=play(),p=m.me,q=m.players[14]
 p.vz=-1
 Object.assign(q,{x:side*.22,z:-1.61,vz:.3,stun:0,face:0})
 m.take(q)
 Object.assign(m.ball,{x:q.x,z:-1.14,vz:.5})
 if(loose){
  m.give(q,q.x,8,5,.24)
  m.target={x:q.x,z:8,mode:'short'};m.receiver=m.players[17]
  q.stun=1
 }
 m.key(slide?'KeyF':'Space',true)
 assert.equal(p.action.foot,-side)
 m.update(1/30)
 assert.notEqual(m.owner,p)
 for(let i=0;i<hz/10;i++)m.update(1/hz)
 assert.equal(m.result.teams[0].tackles,loose?0:1)
 assert.ok(!m.foul&&!m.dead)
 if(slide){
  assert.ok(!m.owner&&m.lastTouch===p&&m.ball.vz< -4)
  assert.equal(p.action.kind,'slide')
 }else{
  assert.ok(m.owner===p&&p.action.kind==='steal')
  assert.equal(p.action.foot,-side)
 }
 return [m.ball.x,m.ball.z,m.ball.vx,m.ball.vz,p.x,p.z,p.action.kind]
}
for(const side of [-1,1]){
 for(const shield of [false,true])for(const closing of [3,5.45]){
  const standard=shoulder(side,shield,closing,60)
  for(const hz of [30,120])assert.deepEqual(shoulder(side,shield,closing,hz),standard)
 }
 for(const slide of [false,true])for(const loose of [false,true]){
  const standard=tackle(side,slide,loose,60)
  for(const hz of [30,120])assert.deepEqual(tackle(side,slide,loose,hz),standard)
 }
}

// Keep the tackling leg live when the attacker releases the ball.
// A lifted shot can clear a slide but strike a standing defender's body.
for(const slide of [false,true])for(const mode of ['pass','drive','raised','react']){
 const m=play(),p=m.me,q=m.players[15]
 const z=mode==='raised'?-4:mode==='react'?-2.85:-1.82
 Object.assign(q,{x:0,z:z-.43,stun:0,face:0})
 m.take(q)
 Object.assign(m.ball,{x:-.12,z})
 const kick=()=>{
  const shot=mode!=='pass'
  m.give(q,-.12,52.5,shot?22:14,mode==='raised'?7:.41,shot?'shot':'pass')
  m.shot=shot
 }
 if(mode==='react')kick()
 m.key(slide?'KeyF':'Space',true)
 assert.ok(p.challenge)
 if(mode!=='react'){m.update(.04);kick()}
 // Check the first deflection before the ball comes back to the kicker.
 for(let i=0;i<28&&m.lastTouch===q;i++)m.update(1/120)
 assert.ok(!m.owner&&!m.foul&&!m.dead)
 assert.equal(m.result.teams[0].tackles,0)
 if(mode==='raised'&&slide){
  assert.equal(m.attempt.outcome,'live')
  assert.ok(m.ball.z>0&&m.lastTouch===q&&m.shot)
 }else{
  assert.equal(m.lastTouch,p)
  assert.ok(m.ball.vz<0)
  if(mode==='pass')assert.ok(!m.second&&!m.attempt)
  else{
   assert.equal(m.attempt.outcome,'block')
   assert.ok(m.second&&m.rebound===p&&!m.shot)
   assert.equal(p.action.kind,slide?'slide':'standing')
  }
 }
}

for(const slide of [false,true]){
 const m=play(),p=m.me,q=m.players[15]
 Object.assign(q,{x:0,z:-1.68,stun:0,face:0})
 m.take(q)
 Object.assign(m.ball,{x:0,z:-1.23})
 challenge(m,p,slide)
 const {face}=p.challenge
 assert.ok(tacklePose(slide,.04).reach<tacklePose(slide,.13).reach)
 // Moving the ball perpendicularly after the lunge should beat it.
 q.x=m.ball.x=1.56
 m.update(.15)
 assert.equal(p.challenge.face,face)
 assert.ok(m.owner===q&&!m.foul)
 m.update(slide?.81:.3)
 assert.ok(!p.challenge&&p.recover>m.clock)
 challenge(m,p,slide)
 assert.equal(p.challenge,null)
}

for(const side of [-1,1]){
 // A low drive near the keeper's boot is parried. A wider one beats
 // the spread. Do not grant the keeper possession for a foot save.
 for(const aim of [1.1,3.15]){
  const m=play(),g=m.players[11]
  m.me.stun=3
  Object.assign(g,{x:0,z:-45,face:0,keeper:'rush',stun:0})
  Object.assign(m.ball,{z:-37,y:.13})
  m.give(m.me,side*aim,-52.5,29,2.2,'shot');m.shot=true
  m.update(.32)
  if(aim===1.1){
   assert.ok(g.save?.split&&g.save.bootX*side>.4)
   assert.equal(m.rebound,g)
   assert.ok(m.second&&!m.owner)
  }else{
   m.update(.4)
   assert.equal(m.result.score[0],1)
  }
 }
}

for(const side of [-1,1]){
 const m=play(),p=m.players[side>0?9:8]
 Object.assign(p,{x:21*side,z:-36,stun:0})
 m.take(p)
 Object.assign(m.ball,{x:p.x,z:-36})
 Object.assign(m.me,{x:side*4,z:-42})
 const winger=m.players[side>0?8:9],mid=m.players[7]
 Object.assign(winger,{x:-side*12,z:-32,stun:0})
 Object.assign(mid,{x:side,z:-32,stun:0})
 const plan=shape(m)
 coordinate(m,plan,48)
 const [near,far,late]=plan.box.runs
 assert.equal(near.p,m.me)
 assert.equal(far.p,winger)
 assert.equal(late.p,mid)
 assert.ok(near.x*far.x<0&&late.z<far.z-7)
 const post=support(m,winger,48)
 assert.ok(post.x*side<0&&post.z< -43&&post.burst)
 const back=support(m,mid,48)
 assert.ok(back.z> -35&&Math.abs(back.x)<5)
}
{
 const m=play(),p=m.players[9]
 Object.assign(p,{x:18,z:-43,stun:0})
 m.take(p);p.age=.68;Object.assign(m.ball,{x:p.x,z:-43})
 Object.assign(m.me,{x:1.6,z:-35})
 const plan=shape(m);coordinate(m,plan,48)
 attackPlan(m,p,48)
 assert.equal(p.action.mode,'short','cut back to the free player')
 assert.equal(p.action.target,m.me)
}
{
 const m=play(),q=m.me,r=m.players[17]
 Object.assign(q,{z:17})
 Object.assign(m.ball,{z:16.5})
 Object.assign(r,{x:0,z:2,stun:0})
 const plan=shape(m)
 const high=defend(m,r,plan,4.5)
 m.approaches[1]=COUNTER
 const low=defend(m,r,plan,4.5)
 assert.ok(low.z<high.z-3&&low.pace<high.pace)
}
{
 const m=play(),p=m.players[21],q=m.players[3]
 m.take(p)
 Object.assign(p,{x:1,z:30,vz:5,age:.58,stun:0})
 Object.assign(q,{x:1,z:29.2,vz:4,stun:0})
 Object.assign(m.players[0],{x:0,z:51,stun:0})
 Object.assign(m.ball,{x:1,z:30.59})
 const path=attackPlan(m,p,29.2)
 assert.ok(path.z>p.z+5&&path.pace>6&&!p.action,'use space behind the defender')
}
for(const [out,closing,kind] of [[8,4,'chip'],[5,1,'normal'],[6,0,'driven']]){
 const m=play(),p=m.players[21],g=m.players[0]
 m.take(p)
 Object.assign(p,{x:0,z:37.35,stun:0})
 Object.assign(m.ball,{x:0,z:37.8})
 Object.assign(g,{x:0,z:52.5-out,vz:-closing,stun:0})
 release(m,p,{mode:'shot',power:.61})
 assert.equal(p.action.style,kind)
}
console.log('Match duels: shoulder balance, loose balls, tackling foot, planted keeper, cover, post runs and finishing passed')
