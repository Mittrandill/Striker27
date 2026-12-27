import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {footballer,lineupFor,attributes} from '../src/squad.js'
import {appearance} from '../src/identity.js'
import {trickNames,beginTrick,trickAt} from '../src/tricks.js'
import {drive} from '../src/footwork.js'
import {Commentator,lines} from '../src/commentary.js'
import {layouts,keyboard,releaseInput} from '../src/match-input.js'
import {setCamera,gameDirection,lookAround,trackPlay} from '../src/head-view.js'

const all=Array.from({length:88},(_,i)=>footballer(Math.floor(i/11),i%11))
assert.equal(new Set(all.map(a=>a.id)).size,88)
assert.equal(new Set(all.map(a=>a.name)).size,88)
assert.equal(new Set(all.map(a=>JSON.stringify(a.stats))).size,88)
const faces=all.map(a=>appearance({...a,identity:a.id}))
assert.equal(new Set(faces.map(a=>[a.base,a.jaw,a.nose,a.width,a.eyes].join('/'))).size,88)
assert.ok(new Set(faces.map(a=>a.base)).size>=8)
assert.equal(Math.min(...all.map(p=>p.overall)),55)
assert.equal(Math.max(...all.map(p=>p.overall)),65)
for(const a of all){
 assert.deepEqual(Object.keys(a.stats),Object.keys(attributes))
 assert.ok(Object.values(a.stats).every(x=>Number.isInteger(x)&&x>=1&&x<=99))
 assert.ok(a.mass>=58&&a.mass<=100&&a.height>=166&&a.height<=196)
 assert.deepEqual(a,footballer(Math.floor(a.id/11),a.id%11))
}
for(const [role,num] of [[0,9],[1,3],[2,18]]){
 const c=makePlayer('Futbolcu',role,2,num)
 c.stats=[88,80,90,82,91]
 const before=structuredClone(c),players=lineupFor(c,5),mine=players.slice(0,11)
 assert.equal(mine.find(p=>p.name===c.name).overall,65)
 assert.equal(new Set(mine.map(p=>p.number)).size,11)
 assert.deepEqual(c,before)
 const m=new Match(c,()=>{},90,true,()=>.5)
 const ids=m.players.map(p=>p.id)
 c.formation=4;m.changePlan()
 assert.deepEqual(m.players.map(p=>p.id),ids)
 assert.equal(m.me.number,num)
}
const practice=()=>{
 const m=new Match(makePlayer(),()=>{},90,true,()=>.51)
 m.awaiting=false;m.hold=0
 for(const p of m.players)if(p!==m.me)p.stun=4
 m.me.x=m.me.z=0
 m.ball.z=-.42
 return m
}
function subject(pace,touch){
 const m=practice(),p=m.me
 p.stats.pace=pace;p.stats.touch=touch
 drive(p,0,-1,6,1/30,1,true)
 return {speed:-p.vz,time:beginTrick(m,p,'elastic',1).duration}
}
const fast=subject(71,73),slow=subject(55,55)
assert.ok(fast.speed>slow.speed&&fast.time<slow.time)
for(const name of Object.keys(trickNames)){
 const paths=[]
 for(const hz of [30,60,120]){
  const m=practice(),p=m.me
  m.dribble(name,1)
  assert.equal(m.stamina,94)
  assert.equal(m.block,.5) // No extra invulnerability from a trick.
  const initial=trickAt(p,m.clock)
  assert.equal(initial.blend,0)
  const span=p.trick.duration,trace=[]
  for(let j=0;j<hz;j++){
   m.update(1/hz)
   assert.ok(m.owner===p&&m.ball.y>.09)
   assert.ok(Math.hypot(m.ball.x-p.x,m.ball.z-p.z)<1.35)
   if((j+1)%(hz/10)===0)trace.push([p.x,p.z,m.ball.x,m.ball.z])
  }
  assert.ok(span<1&&!p.trick)
  paths.push(trace)
 }
 assert.deepEqual(paths[0],paths[1]);assert.deepEqual(paths[0],paths[2])
}
for(const [i,k] of layouts.entries()){
 for(const [strokes,expected] of [
  [['Left'],'body'],[['Down'],'drag'],[['Up','Right'],'step'],[['Up','Down'],'heel'],
  [['Down','Right'],'spin'],[['Left','Up'],'elastic'],[['Left','Right'],'switch'],[['Down','Up'],'vcut']
 ]){
  const m=practice(),key=(code,down)=>keyboard(m,i,code,down)
  key(k.skill,true)
  for(const dir of strokes){key('Arrow'+dir,true);key('Arrow'+dir,false)}
  key(k.skill,false)
  assert.equal(m.me.trick?.kind,expected)
  assert.equal(m.stamina,94)
 }
 const m=practice()
 keyboard(m,i,k.skill,true);keyboard(m,i,'ArrowLeft',true)
 m.update(.17);assert.equal(m.me.trick?.kind,'roll')
 releaseInput(m);assert.ok(!m.gesture&&!m.firstMove&&!m.skillTap)
 const f=practice()
 keyboard(f,i,k.shoot,true);keyboard(f,i,k.pass,true)
 assert.equal(f.me.trick?.kind,'fake');assert.equal(f.charge,0)
 assert.ok(!f.shot&&!f.passLoad)
}
const fp=practice()
setCamera(fp,2)
let view=gameDirection(fp,0,-1)
assert.ok(view.z<-.999&&Math.abs(view.x)<.001)
lookAround(fp,Math.PI/.0114,42)
view=gameDirection(fp,0,-1)
assert.ok(view.x>.999&&Math.abs(view.z)<.001)
const yaw=fp.viewYaw
fp.me.face=-1;trackPlay(fp,.1)
assert.equal(fp.viewYaw,yaw)
fp.keys.down=fp.keys.run=true;fp.update(.65)
assert.ok(Math.hypot(fp.me.vx,fp.me.vz)<=3.15)
setCamera(fp,0)
assert.deepEqual(gameDirection(fp,1,0),{x:1,z:0})
console.log('88 footballers, league limits, growth, ten footwork paths at 30/60/120 Hz, both layouts and head view passed')

// Drive the director through real event types with no browser clock or
// audio decoder. The browser suite separately tests the actual recording.
const lookup=new Map(Object.entries(lines).map(([key,[start]])=>[start,key]))
function box(seed=0){
 const m=practice(),calls=[]
 const booth=new Commentator(m,(a,b,priority,analyst=false)=>{
  const id=lookup.get(a)
  assert.ok(id&&lines[id][1]===b&&priority>=1)
  assert.equal(analyst,/^a[A-Z]/.test(id)||id==='earlyBall')
  calls.push(id)
  return true
 },seed)
 booth.started=true
 return {m,booth,calls}
}
for(const [kind,call,answer] of [['header','headGoal','aHead'],['chip','chipGoal','aChip'],
 ['penalty','penGoal','aGoal3'],['normal','lead','askGoal']]){
 const {m,booth,calls}=box()
 m.result.shots.push({outcome:'goal',kind})
 m.result.scoring.push({side:0,score:[1,0],number:9})
 booth.event('goal',0)
 assert.equal(calls[0],call)
 booth.replay(booth.until+.3,1)
 assert.equal(calls.length,1,'give the goal and crowd a beat before the analysis')
 booth.replay(.26,1.26)
 assert.equal(calls[1],answer)
 if(answer==='askGoal'){
  booth.replay(booth.until-booth.now+.28,2.2)
  assert.equal(calls[2],'aGoal')
 }
}
{
 const {m,booth,calls}=box()
 booth.event('post');m.clock=1.3
 assert.equal(booth.say('skill',2),false)
 m.result.scoring.push({side:0,score:[1,0],number:10})
 booth.event('goal')
 assert.deepEqual(calls,['post','reboundGoal'])
 assert.equal(booth.queue[0].id,'aSecond')
 booth.skip()
 assert.equal(booth.queue.length,0)
}
{
 const {m,booth,calls}=box()
 assert.ok(booth.converse('askSpace',['aSpace'],0))
 m.owner=m.players[21];m.clock=booth.until+.4
 booth.respond()
 assert.deepEqual(calls,['askSpace'])
 assert.equal(booth.queue.length,0)
 m.clock=12
 assert.ok(booth.converse('askPress',['aPress2'],1))
 m.clock=booth.until+.4
 booth.respond()
 assert.equal(calls.at(-1),'aPress2')
 assert.ok(!booth.say('skill',2))
 m.launch={x:0,z:34};m.attempt={kind:'volley',outcome:'live',distance:18,side:1}
 booth.event('kick',{kind:'shot'});booth.update()
 assert.equal(calls.at(-1),'volley')
 m.owner=m.players[0]
 m.result.shots.push({kind:'volley',distance:18,outcome:'save'})
 booth.event('save',0)
 assert.equal(calls.at(-1),'catch')
}
for(const muted of ['commentary','analyst','both']){
 const {booth,calls,m}=box()
 booth.levels({sound:muted!=='both',[muted]:0})
 m.result.scoring.push({side:0,score:[1,0],number:9})
 m.result.shots.push({kind:'header',outcome:'goal'})
 booth.event('goal')
 booth.replay(booth.until+.57,1.5)
 assert.deepEqual(calls,muted==='commentary'?['aHead']:muted==='analyst'?['headGoal']:[])
}
{
 const {booth,calls,m}=box()
 for(let i=0;i<6;i++){m.clock=i*26;booth.say('through')}
 assert.deepEqual(calls,['through','through2','through3','through','through2','through3'])
}
console.log('Speech rotation, independent channels, keeper, goal, replay, interruption and turnover reactions passed')
