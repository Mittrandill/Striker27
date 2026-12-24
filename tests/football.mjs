import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {createCareer} from '../src/career.js'
import {flight,laneRisk,passTarget} from '../src/football.js'

const play=()=>new Match(createCareer(),()=>{},125,true)
const player=(x,z,side=0)=>({x,z,vx:0,vz:0,j:8,dir:side?1:-1,side})
const from=player(0,0),left=player(-5,-13),right=player(5,-13),marker=player(-2.5,-6.5,1)
const team=[from,left,right,marker]
assert.ok(laneRisk(team,from,left)>.99)
assert.equal(laneRisk(team,from,right),0)
assert.equal(passTarget(team,from,{x:0,z:-1},'short'),right)
for(const [key,mode] of [['KeyJ','short'],['KeyU','through'],['KeyO','loft']]){
 const m=play()
 m.key(key,true)
 assert.equal(m.target.mode,mode)
 assert.equal(m.awaiting,false)
 assert.ok(m.receiver&&!m.owner)
 if(key==='KeyU')assert.ok(m.target.z<m.receiver.z-2)
 m.update(.3)
 if(mode==='loft')assert.ok(m.ball.y>1.3)
 else assert.ok(m.ball.y<.17)
}
function run(hz){
 const m=play()
 m.key('KeyW',true);m.key('ShiftLeft',true)
 for(let i=0;i<hz*.6;i++)m.update(1/hz)
 assert.ok(m.me.z<0&&m.ball.z<m.me.z&&m.ball.vz<0)
 return [m.me.x,m.me.z,m.ball.x,m.ball.z,m.stamina]
}
assert.deepEqual(run(30),run(60))
assert.deepEqual(run(120),run(60))

const foot=play()
foot.key('KeyQ',true);foot.key('Space',true);foot.update(.27)
assert.ok(foot.charge>.3&&foot.charge<.5)
foot.key('Space',false)
assert.ok(foot.shot&&foot.ball.spin!==0&&foot.ball.vz<0)
const volley=play()
volley.awaiting=false;volley.hold=0
const teammate=volley.players[7]
Object.assign(teammate,{x:0,z:5})
volley.take(teammate)
Object.assign(volley.ball,{x:0,z:5})
volley.pass(teammate,volley.me)
volley.key('Space',true);volley.key('Space',false)
while(volley.receiver&&volley.clock<.65)volley.update(1/120)
assert.ok(volley.shot&&volley.last===volley.me&&!volley.owner)

for(const side of [-1,1]){
 for(const [x,y] of [[-3.66,1],[3.66,1],[0,2.44]]){
  const b={x,y,z:side*52.18,vx:0,vy:0,vz:33*side,spin:0}
  assert.ok(flight(b,1/30))
  assert.ok(b.vz*side<0)
 }
}
const save=play()
save.awaiting=false;save.hold=0
save.give(save.me,0,-52.5,31);save.shot=true
Object.assign(save.ball,{x:0,y:.8,z:-49.1})
save.update(.05)
assert.ok(save.rebound===save.players[11]&&!save.owner&&save.ball.vz>0)
assert.equal(save.result.score[0],0)
const restart=play()
restart.awaiting=false;restart.hold=0
Object.assign(restart.ball,{x:7,z:-52.7})
restart.lastTouch=restart.players[11]
restart.out()
assert.equal(restart.restart,'corner')
assert.equal(restart.owner.side,0)
Object.assign(restart.ball,{x:5,z:-52.7})
restart.out()
assert.equal(restart.restart,'goalKick')
assert.equal(restart.owner,restart.players[11])
Object.assign(restart.ball,{x:35,z:-23})
restart.out()
assert.equal(restart.restart,'throw')
assert.ok(restart.owner.x>33&&restart.owner.side===0)
const goal=play()
goal.awaiting=false;goal.hold=0
goal.give(goal.me,0,-52.5,28)
Object.assign(goal.ball,{x:0,y:1.35,z:-52.49})
goal.update(1/120)
assert.deepEqual(goal.result.score,[1,0])
assert.deepEqual(goal.result.scoring,[{minute:1,side:0,number:goal.c.num,score:[1,0],you:true,own:false}])
goal.update(2.7)
assert.ok(goal.owner.side===1&&goal.ball.z===0)
assert.equal(goal.result.goals,1)
goal.last=goal.lastTouch=goal.me
goal.minute=88.4;goal.ball.z=52.8
goal.out()
assert.deepEqual(goal.result.scoring[0].score,[1,0])
assert.deepEqual(goal.result.scoring[1],{minute:89,side:1,number:goal.c.num,score:[1,1],you:true,own:true})
assert.equal(goal.result.goals,1)
console.log('Football: short, through and lofted passes, lanes, first-time shots, curl, goal frame, parries, restarts and 30/60/120 Hz passed')
