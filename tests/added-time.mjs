import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {Match} from '../src/match.js'
import {setPiece} from '../src/set-pieces.js'
import {played,stamp,minuteLabel,clockText,tickMatch,interruption,stoppage,timeLeft} from '../src/match-time.js'
import {random} from './fixture-controls.mjs'
import {results} from '../src/ui.js'

function play(half=1){
 const events=[]
 const m=new Match(createCareer(),kind=>events.push(kind),90,true,random(19))
 m.events=events
 m.awaiting=false;m.hold=0
 m.stoppage=stoppage(half)
 return m
}
const setEnd=m=>{
 const a=m.stoppage
 a.added=1
 m.minute=45*a.half
 m.time=m.minute+1
 a.extra=1
}
for(const hz of [30,60,120]){
 const m=play()
 interruption(m,'goal')
 interruption(m,'penalty')
 interruption(m,'review')
 m.time=43.95
 m.update(.1)
 assert.equal(m.stoppage.added,4)
 assert.equal(m.result.addedFirst,4)
 assert.equal(m.result.added,undefined)
 assert.ok(Math.abs(timeLeft(m)-4.95)<.0001)
 for(let i=0;i<6*hz&&!m.interval;i++)m.update(1/hz)
 assert.equal(m.events.filter(t=>t==='halftime').length,1)
 assert.equal(m.result.firstDuration,49*60)
 assert.equal(m.minute,45)
 assert.equal(played(m),45)
 assert.equal(m.owner.side,1)
 assert.equal(m.stoppage.half,2)
 assert.equal(m.stoppage.seconds,0)
 assert.deepEqual(m.result.halfScore,[0,0])
 m.update(2.5)
 assert.equal(m.minute,45)
 m.update(.2)
 assert.ok(m.minute>45&&m.minute<45.18)
 m.reset(0);m.hold=0
 m.time=88.96
 for(let i=0;i<5*hz&&!m.over;i++)m.update(1/hz)
 assert.equal(m.over,true)
 assert.equal(m.result.added,1)
 assert.equal(m.result.duration,91*60)
 m.update(1)
 assert.equal(m.events.filter(t=>t==='end').length,1)
 for(const half of [1,2]){
  const g=play(half)
  setEnd(g)
  const side=half-1,d=side?1:-1,t=g.players[side*11+10]
  for(const p of g.players)p.stun=2
  Object.assign(g.ball,{x:1.5,z:d*50.7,y:.81})
  g.give(t,1.5,d*55,19,0,'shot');g.shot=true
  for(let i=0;i<hz*.35;i++)g.update(1/hz)
  assert.ok(g.celebrate>0&&!g.over&&!g.interval)
  const goal=g.result.scoring[0]
  assert.deepEqual(stamp(g),{half,minute:half*45+2})
  assert.equal(minuteLabel(goal.minute,goal.half),half*45+'+2')
  assert.equal(clockText(played(g)),(half*45+1)+':06')
  assert.equal(g.result.shots[0].outcome,'goal')
  assert.equal(g.result.shots[0].half,half)
  assert.equal(g.result.score[side],1)
  const html=results(g.c,{...g.result,foe:g.foe},true)
  assert.ok(html.includes(half*45+'+2′'))
  g.update(2.37)
  assert.equal(!!g.over,half===2)
  assert.equal(!!g.interval,half===1)
  assert.equal(g.events.filter(t=>t==='goal').length,1)
 }
}
for(const half of [1,2]){
 for(const side of [0,1]){
  const m=play(half),p=m.players[side*11+9],d=p.dir
  setEnd(m)
  m.take(p)
  Object.assign(m.ball,{x:3,z:d*25,vz:d*4.7})
  assert.ok(tickMatch(m,.01))
  m.clock+=1.9
  m.ball.z=d*37
  assert.ok(tickMatch(m,.01))
  m.clock+=.5
  m.ball.z=d*43
  m.ball.vz=0
  assert.ok(tickMatch(m,.01))
  m.owner=null;m.last=p
  m.second={side,until:m.clock+.8}
  assert.ok(tickMatch(m,.01))
  m.take(m.players[11*(1-side)])
  assert.equal(tickMatch(m,.01),false,'secure catch')
  m.take(p)
  m.ball.z=d*22;m.ball.vz=-5*d
  assert.equal(tickMatch(m,.01),false,'recycled back into midfield')
  m.ball.z=d*44;m.ball.vz=0
  assert.ok(tickMatch(m,.01))
  m.clock+=4.3
  assert.equal(tickMatch(m,.01),false,'holding the ball cannot delay the whistle forever')
 }
 for(const kind of ['freeKick','corner','penalty','offside','throw','goalKick']){
  const m=play(half)
  setEnd(m)
  setPiece(m,kind,0,kind==='corner'?33.58:0,kind==='corner'?-52.04:-30,m.me)
  m.update(.04)
  const keep=['freeKick','corner','penalty'].includes(kind)
  assert.equal(!!m.interval||!!m.over,!keep)
  if(keep){
   m.key('Space',true);m.key('Space',false)
   m.update(1.2)
   assert.ok(!m.interval&&!m.over&&!m.dead,kind+' must leave the boot')
  }
 }
}
assert.equal(minuteLabel(47), '47')
assert.equal(minuteLabel(47,1),'45+2')
assert.equal(minuteLabel(93,2),'90+3')
console.log('Both halves · independent added time, 30/60/120 Hz, goalkeeper control, rebounds, late goals and protected restarts')
