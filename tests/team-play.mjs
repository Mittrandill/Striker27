import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {distance} from '../src/football.js'
import {shape,defend} from '../src/defence.js'
import {attackPlan,support,groundPass} from '../src/team-play.js'
import {systems,selectedSystem,roleSlot} from '../src/formations.js'

function play(role=0){
 const m=new Match(makePlayer('Deniz',role),()=>{},125,true)
 m.key('KeyW',true)
 return m
}

// Reproduce runs from halfway, including the seams either side of the
// central midfielders. No whistle, auto-dispossession or teleport allowed.
function run(lane,hz,role){
 const m=play(role),p=m.me
 m.key('ShiftLeft',true)
 p.x=m.ball.x=lane
 for(let n=0;n<hz*5&&m.owner===p&&!m.foul&&!m.dead;n++)m.update(1/hz)
 assert.ok(!m.foul&&!m.dead&&m.owner?.side===1&&m.owner.j>0)
 assert.equal(m.owner.action.kind,'steal')
 assert.ok(distance(p,m.owner)<2.2&&p.z>-30)
 return [m.owner.j,m.result.note]
}
for(const lane of [-25,-16,-10,-5,0,5,10,16,25]){
 for(const role of [0,1,2]){
  const baseline=run(lane,60,role)
  for(const hz of [30,120])assert.deepEqual(run(lane,hz,role),baseline)
 }
}
{
 const m=play()
 m.key('ShiftLeft',true)
 // Cut when the first presser is three metres from the ball.
 while(m.clock<1.2&&(!m.tactics||distance(m.ball,m.tactics.press)>3.1))m.update(1/120)
 const first=m.tactics.press
 m.key('KeyD',true);m.key('KeyL',true);m.update(.425)
 m.key('KeyD',false);m.update(.32)
 assert.ok(m.owner===m.me&&m.me.z<first.z-1&&!m.foul)
 assert.notEqual(m.tactics.press,first)
}
{
 const m=play()
 for(const p of m.players)if(p.side&&p.j)Object.assign(p,{stun:6,x:21})
 m.key('ShiftLeft',true);m.update(4.8)
 assert.ok(m.owner===m.me&&m.me.z<-28)
}
for(const side of [0,1]){
 const m=play(),q=m.players[side*11+9],d=q.dir
 const opponents=m.players.slice(11*(1-side),11*(2-side))
 for(const p of opponents)Object.assign(p,{x:28,z:2*d})
 m.take(q)
 Object.assign(q,{x:1,z:18*d,vz:8*d})
 Object.assign(m.ball,{x:1,z:18.65*d,vz:8*d})
 const [behind,front,cover,marker]=opponents.slice(1,5)
 Object.assign(behind,{x:1,z:17*d,vz:6*d})
 Object.assign(front,{x:2,z:23*d})
 Object.assign(cover,{x:-1,z:29*d})
 Object.assign(marker,{x:-10,z:29*d})
 const runner=m.players[side*11+7]
 Object.assign(runner,{x:-10,z:26*d,vz:5*d})
 const plan=shape(m)
 assert.equal(plan.press,front)
 assert.equal(plan.cover,cover)
 assert.equal(marker.mark,runner)
 const move=defend(m,front,plan,6)
 assert.ok(move.z*d<front.z*d)
 const reserve=defend(m,cover,plan,6)
 assert.ok(reserve.z*d>m.ball.z*d)
 front.stun=.5
 assert.equal(shape(m).press,cover)
 m.take(cover)
 const reversed=shape(m)
 assert.equal(reversed.press.side,side)
 assert.notEqual(reversed.press,m.me)
}
{
 const m=play(),q=m.players[17],runner=m.players[20],marked=m.players[18]
 m.take(q)
 Object.assign(q,{x:0,z:0,vz:3,age:.7})
 for(const p of m.players){
  if(!p.side)Object.assign(p,{x:29,z:29})
  if(p.side&&p!==q)p.stun=1
 }
 Object.assign(runner,{x:10,z:14,vx:0,vz:5,stun:0})
 Object.assign(marked,{x:0,z:18,stun:0})
 Object.assign(m.players[3],{x:0,z:7})
 Object.assign(m.players[4],{x:-1,z:1.6})
 attackPlan(m,q,24)
 assert.equal(q.action.target,runner)
 assert.equal(q.action.mode,'through')
 const lead=groundPass(q,runner,true)
 assert.ok(lead.z>runner.z&&distance(lead,runner)<7.7*lead.length/lead.pace)
 m.update(.13)
 assert.equal(m.receiver,runner)
 const run=support(m,q,24)
 assert.ok(run.burst&&run.z>q.z+5)
}
{
 const m=play(),q=m.players[19]
 m.take(q)
 Object.assign(q,{x:19,z:40,age:.68})
 Object.assign(m.ball,{x:19,z:40.4})
 for(const p of m.players)if(p.side&&p!==q)p.stun=1
 Object.assign(m.players[21],{x:1,z:42,stun:0})
 Object.assign(m.players[20],{x:0,z:46,stun:0})
 Object.assign(m.players[3],{x:10,z:43})
 attackPlan(m,q,47)
 assert.equal(q.action.mode,'cross')
 assert.equal(q.action.target,m.players[21])
 assert.ok(!m.offside?.includes(q.action.target))
}
assert.equal(selectedSystem({formation:99}),0)
for(const formation of [0,1,2])for(const role of [0,1,2]){
 const c=makePlayer('Deniz',role)
 c.formation=formation
 const m=new Match(c,()=>{},125,true)
 assert.equal(m.me.j,roleSlot(role))
 for(const p of m.players){
  assert.deepEqual([p.ax,p.az],systems[m.formations[p.side]].spots[p.j])
 }
 m.reset(1)
 m.owner=null
 Object.assign(m.ball,{x:20,z:-24})
 const forward=support(m,m.players[10],46),partner=support(m,m.players[7],46)
 const pivot=support(m,m.players[6],46)
 if(formation===2){
  assert.ok(forward.x*partner.x<0&&partner.z< -36)
  const wing=defend(m,m.players[8],{},5)
  const middle=defend(m,m.players[6],{},5)
  assert.equal(wing.z,middle.z)
 }else assert.ok(forward.z<partner.z)
 if(formation===1)assert.ok(pivot.z>= -19)
 else assert.ok(pivot.z< -18)
}
console.log('Team play: three formations, recovery runs, cover, marking, transition, through pass, give-and-go and cross passed')
