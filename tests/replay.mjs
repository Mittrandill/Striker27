import assert from 'node:assert/strict'
import {Object3D} from 'three'
import {GoalReplay} from '../src/replay.js'
import {Commentator,goalCall,lines} from '../src/commentary.js'

for(const hz of [24,30,60,120]){
 const node=new Object3D(),film=new GoalReplay([node])
 for(let tick=0;tick<7*hz;tick++){
  const clock=tick/hz
  node.position.set(clock,1,0);node.rotation.y=clock
  film.record({clock,goalTime:5,celebrate:clock<5?0:7-clock,goalSide:1,goalFlank:-1})
 }
 node.position.set(99,42,0)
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
console.log('Slow motion, ring wrap, interpolation and live pose restoration passed')

const g={side:0,score:[1,0]},match={clock:0,minute:4,result:{scoring:[g]}}
assert.equal(goalCall(match),'lead')
match.minute=89
assert.equal(goalCall(match),'late')
g.side=1;g.score[1]=1
assert.equal(goalCall(match),'equal')
g.own=true
assert.equal(goalCall(match),'own')
let end=0
for(const [a,b] of Object.values(lines)){
 assert.ok(a>=end&&b>a&&b<=58.08)
 end=b
}
const calls=[],speaker=new Commentator(match,(...args)=>calls.push(args))
speaker.event('post');speaker.event('nearMiss');speaker.event('goal')
assert.deepEqual(calls,[[...lines.post,3],[...lines.own,5]])
console.log('Commentary intervals, score context and duplicate post calls passed')
