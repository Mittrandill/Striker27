import assert from 'node:assert/strict'
import {Object3D} from 'three'
import {GoalReplay,Review} from '../src/replay.js'
import {launchShot} from '../src/shots.js'
import {broadcastText} from '../src/broadcast-text.js'
import {Commentator,goalCall,lines} from '../src/commentary.js'
import {readFileSync} from 'node:fs'

for(const hz of [24,30,60,120]){
 const node=new Object3D(),film=new GoalReplay([node])
 for(let tick=0;tick<7*hz;tick++){
  const clock=tick/hz
  node.position.set(clock,1,0);node.rotation.y=clock
  film.record({clock,goalTime:5,celebrate:clock<5?0:7-clock,goalSide:1,goalFlank:-1})
 }
 node.position.set(99,42,0)
 const check=film.inspection(7)
 const before=film.count
 for(const stamp of [check.last,check.first,3.37,4.983,check.last+.4,check.first-.8]){
  check.seek(stamp)
  assert.ok(Math.abs(node.position.x-Math.max(check.first,Math.min(check.last,stamp)))<.00001)
  assert.ok(Math.abs(node.quaternion.length()-1)<.00001)
 }
 check.restore()
 assert.equal(film.count,before)
 assert.equal(node.position.x,99)
 assert.equal(film.playing,false)
 assert.ok(film.begin())
 assert.ok(film.start<3.1&&film.end>5.53)
 while(film.advance(1/hz)){
  assert.ok(Math.abs(film.clock-node.position.x)<.00001)
  assert.ok(Math.abs(node.quaternion.length()-1)<.00001)
 }
 film.restore()
 assert.equal(node.position.x,99);assert.equal(film.count,0)
 assert.ok(!film.begin())
}
{
 const node=new Object3D(),film=new GoalReplay([node]),passFrame={}
 node.position.x=5
 film.record({passFrame,clock:0,minute:2})
 for(let i=1;i<142;i++){
  node.position.x=6+i;film.record({clock:i*.05,minute:2})
 }
 const check=film.inspection(7.1)
 check.freeze(passFrame)
 assert.equal(node.position.x,5,'the critical pass survived beyond the rolling buffer')
 check.restore()
 assert.equal(node.position.x,147)
}
console.log('Slow motion, ring wrap, VAR, interpolation and live pose restoration passed')

{
 const node=new Object3D(),film=new GoalReplay([node])
 const m={clock:0,minute:0,last:{dir:-1},ball:{x:0,z:-37.5,vx:0,vy:7,vz:-24},result:{score:[0,0],scoring:[]},goalFlank:1}
 const climate={age:0,windOffset:1,lightning:0,now:{rain:.8,gust:.2,daylight:.5,snow:0}}
 const field={weather:{climate},arena:{fans:[{cheer:{value:.3},tension:{value:.9}}]}}
 function run(frames){
  for(let i=0;i<frames;i++){
   m.clock+=1/30;m.minute=m.clock*.6
   node.position.set(m.clock,1,0);node.rotation.y=m.clock
   climate.age=m.clock*2
   film.record(m,field)
  }
 }
 run(140)
 Object.assign(m.result,{shots:[],teams:[{shots:0}]})
 launchShot(m,{side:0,dir:-1,number:10})
 film.event(m,'kick',{kind:'shot',force:1})
 run(15)
 film.event(m,'save',{side:1,kind:'save'})
 run(4)
 film.event(m,'post',{kind:'post'})
 run(8)
 m.goalTime=m.clock;m.celebrate=2;m.result.score[0]++
 m.result.scoring.push({number:10})
 film.event(m,'goal',{side:0,kind:'goal',shooter:m})
 m.netImpact={time:m.clock+.08,panel:'back'}
 run(30)
 assert.equal(film.clips.length,1)
 const goal=film.clips[0]
 assert.equal(goal.impact.panel,'back')
 assert.equal(goal.kind,'goal')
 assert.equal(goal.strike.speed,90)
 assert.equal(goal.strike.id,0)
 assert.equal(goal.strike.distance,15)
 assert.equal(goal.times.length,52)
 assert.deepEqual(goal.sounds.map(s=>s.kind),['kick','save','post','goal'])
 assert.ok(!('shooter' in goal.sounds.at(-1).contact))
 film.clear()
 m.celebrate=0;m.netImpact=null;m.result.score[0]++
 run(140)
 film.event(m,'post',{kind:'post'})
 run(2)
 m.dead={kind:'corner'}
 run(1)
 assert.ok(film.clips.at(-1).end<m.clock)
 assert.equal(film.count,1)
 m.dead=null;m.owner={side:1}
 for(let i=0;i<10;i++){
  run(76)
  film.event(m,'save',{kind:'save',side:1})
  run(i===9?4:26)
 }
 film.archive() // Full time shortly after a catch.
 assert.equal(film.clips.length,8)
 assert.equal(film.clips[0],goal)
 assert.equal(film.clips[1].kind,'post')
 assert.equal(film.clips.at(-1).caught,true)
 assert.equal(film.clips.at(-1).end,m.clock)
 const review=new Review(film,0)
 const calls=[]
 film.hold()
 review.seek(goal.end+9);review.sample()
 assert.deepEqual(review.score,[1,0])
 assert.ok(Math.abs(goal.end-node.position.x)<1e-5)
 review.seek(goal.start-9);review.sample()
 assert.deepEqual(review.score,[0,0])
 assert.equal(review.scene.age,goal.start*2)
 assert.equal(review.scene.cheer0,.3)
 assert.equal(review.scene.daylight,.5)
 assert.ok(Math.abs(goal.start-node.position.x)<1e-5)
 review.advance(10,k=>calls.push(k))
 assert.deepEqual(calls,['kick','save','post','goal'])
 assert.ok(review.paused)
 review.select(0);review.all=true
 review.advance(10,()=>{})
 assert.equal(review.index,1)
 assert.equal(review.clock,film.clips[1].start)
 film.restore()
 assert.ok(Math.abs(m.clock-node.position.x)<1e-5)
 assert.equal(film.clips.length,8)
}
console.log('Highlights, shared rebounds, priority, rewinding, audio and score snapshots passed')

const g={side:0,score:[1,0]},match={clock:0,minute:4,result:{scoring:[g]}}
assert.equal(goalCall(match),'lead')
match.minute=89
assert.equal(goalCall(match),'late')
g.side=1;g.score[1]=1
assert.equal(goalCall(match),'equal')
g.own=true
assert.equal(goalCall(match),'own')
const bank=JSON.parse(readFileSync(new URL('../art/stadium/voices.json',import.meta.url)))
assert.deepEqual(Object.keys(lines),Object.keys(bank.calls))
assert.equal(Object.keys(lines).length,382)
assert.deepEqual(Object.keys(lines),Object.keys(broadcastText))
assert.equal(Object.values(bank.calls).filter(x=>x.speaker==='a').length,66)
assert.equal(new Set(Object.values(bank.calls).map(x=>x.generation)).size,382)
let end=0
for(const [id,[a,b]] of Object.entries(lines)){
 const line=bank.calls[id]
 assert.ok(a>=end&&b>a&&b<=bank.duration)
 assert.equal(broadcastText[id],line.text)
 assert.equal(line.speaker,(/^a[A-Z]/.test(id)||id==='earlyBall')?'a':'s',id)
 assert.deepEqual([a,b],[line.start,line.end])
 end=b
}
const calls=[],speaker=new Commentator(match,(...args)=>calls.push(args))
speaker.event('post');speaker.event('nearMiss');speaker.event('goal')
assert.deepEqual(calls,[[...lines.post,4],[...lines.own,5]])
console.log('Commentary intervals, score context and duplicate post calls passed')
