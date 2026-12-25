import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {pitchConditions,deflect,netContact} from '../src/ball-physics.js'
import {flight} from '../src/football.js'
import {drive,separate,receive,shield} from '../src/footwork.js'
import {aerial} from '../src/duels.js'
import {keeperPlan} from '../src/keeper.js'
import {shotTotals} from '../src/shots.js'

const play=()=>new Match(makePlayer(),()=>{},90,true,()=>.5)
const pitch=sky=>pitchConditions({date:0,climate:{sky}})
const ball=()=>({x:0,y:.12,z:0,vx:0,vy:0,vz:19,spin:0})
const player=()=>({x:0,z:0,vx:0,vz:0,bank:0,brake:0,face:0,side:0,dir:-1})

for(const side of [0,1]){
 const m=play(),p=m.players[side*11+10],d=p.dir
 m.awaiting=false
 for(const target of [0,7]){
  m.reset(side);m.hold=0
  for(const q of m.players)q.stun=3
  Object.assign(m.ball,{x:-3*d,y:.13,z:37.5*d})
  m.give(p,-target*d,52.5*d,25,4,'shot');m.shot=true
  m.update(.8)
 }
 const stored=JSON.parse(JSON.stringify(m.result)).shots
 assert.deepEqual(stored.map(s=>s.outcome),['goal','miss'])
 assert.deepEqual(stored.map(s=>s.id),[0,1])
 for(const shot of stored){
  assert.deepEqual(shot.path.slice(0,2),[30,150])
  assert.equal(shot.path.at(-1),0)
  assert.equal(shot.elevation.length*2,shot.path.length)
  assert.ok(shot.height>=Math.max(...shot.elevation))
  assert.equal(shot.speed,91)
 }
 assert.deepEqual(shotTotals(stored),{goals:1,onTarget:1,count:2,average:15.3})
 assert.equal(shotTotals([]).average,0)
}

function trajectory(key){
 const m=play()
 m.key('KeyW',true)
 Object.assign(m.me,{x:0,z:-34})
 Object.assign(m.ball,{x:0,z:-34.45})
 m.key(key,true);m.key('Space',true)
 m.charge=.58;m.key('Space',false)
 const b=m.ball
 let peak=0
 for(let i=0;i<280&&b.z>=-52.62;i++){
  flight(b,1/120)
  peak=Math.max(peak,b.y)
 }
 assert.ok(b.z< -52.62)
 assert.equal(m.result.teams[0].shots,1)
 return {peak,x:b.x,y:b.y,style:m.me.action.style}
}
const low=trajectory('KeyZ'),chip=trajectory('KeyV'),normal=trajectory('KeyW')
assert.ok(low.style==='driven'&&low.peak<.25)
assert.ok(chip.style==='chip'&&chip.peak>2.55&&chip.y<2.44)
assert.ok(normal.peak>low.peak&&normal.peak<chip.peak)

function surface(sky){
 const b=ball();b.pitch=pitch(sky)
 for(let n=0;n<120;n++)flight(b,1/120)
 const run=b.z
 b.y=.135;b.vy=-4
 flight(b,1/120)
 return {run,rise:b.vy}
}
const wet=surface(3),dry=surface(0),snow=surface(5)
assert.ok(wet.run>dry.run&&dry.run>snow.run)
assert.ok(dry.rise>wet.rise&&wet.rise>snow.rise)
{
 // Opposite spins must mirror each other through a partial-step bounce.
 const left={...ball(),spin:.41,y:.13,vy:-4,rollSpeed:1},right={...left,spin:-.41}
 for(const b of [left,right]){
  flight(b,1/120)
  assert.ok(b.bounceSpeed>4&&b.y>.12&&b.vy>0)
  assert.ok(b.vz<19&&b.rollSpeed>1)
 }
 assert.ok(left.vx<0&&left.vx===-right.vx)
 assert.equal(left.z,right.z)
 assert.equal(left.y,right.y)
}
{
 const b=ball();b.y=1;b.vy=2;b.pitch=pitch(2)
 flight(b,.4)
 assert.ok(Math.abs(b.x)>.03)
}
for(const side of [-1,1]){
 const b=ball();b.z=-.26;b.x=.31*side
 const original=b.vz
 deflect(b,player(),false)
 assert.equal(Math.sign(b.vx),side)
 assert.ok(Math.hypot(b.vx,b.vz)<original)
 const glove=ball();glove.x=.2*side;glove.z=-.3
 deflect(glove,player(),true)
 assert.ok(glove.vz<0&&glove.vx*side>0)
 const m=play()
 m.awaiting=false;m.hold=0
 const striker=m.players[side<0?10:21]
 Object.assign(striker,{x:3,z:39*side})
 Object.assign(m.ball,{x:3,z:39.5*side})
 m.give(striker,0,52.5*side,27)
 Object.assign(m.ball,{x:.8,y:1,z:52.7*side,vz:27*side})
 m.out();m.update(.09)
 assert.equal(m.netImpact.panel,'back')
 assert.ok(m.ball.vz*side<0&&Math.abs(m.ball.z)<54.55)
 Object.assign(m.ball,{x:3.62*side,vx:9*side,z:53*side})
 netContact(m,1/120)
 assert.equal(m.netImpact.panel,'side')
 assert.ok(m.ball.vx*side<0)
 Object.assign(m.ball,{y:2.38,vy:5})
 netContact(m,1/120)
 assert.equal(m.netImpact.panel,'roof')
 assert.ok(m.ball.vy<0)
 const scorer=m.celebrant
 const start=scorer.x
 m.update(1.2)
 assert.ok(Math.abs(scorer.x-start)>2&&m.time===0)
 m.update(1.21)
 assert.notEqual(m.owner.side,scorer.side)
 assert.equal(m.netImpact,null)
 assert.equal(m.celebrate,0)
}
for(const ownGoal of [false,true]){
 const m=play()
 m.restart='throw'
 m.pass(m.me,m.players[6],'throw')
 Object.assign(m.ball,{x:0,z:ownGoal?52.8:-52.8,y:1})
 m.out()
 assert.equal(m.restart,ownGoal?'corner':'goalKick')
 assert.deepEqual(m.result.score,[0,0])
}
{
 const a=player(),b=player()
 Object.assign(a,{x:-.32,vx:4,vz:5})
 Object.assign(b,{x:.32,vx:-4,vz:5,side:1})
 separate(a,b)
 assert.ok(Math.abs(b.x-a.x-.7)<1e-6)
 assert.ok(a.vx<=0&&b.vx>=0&&a.vz===5&&b.vz===5)
 assert.ok(a.bump<0&&b.bump>0)
 const slick=player(),firm=player()
 for(const p of [slick,firm])p.vz=8
 for(let i=0;i<22;i++){
  drive(slick,0,0,0,1/120,pitch(5).traction,true)
  drive(firm,0,0,0,1/120,1,true)
 }
 assert.ok(slick.z>firm.z&&firm.brake>.5)
}
{
 const a=ball(),b=ball()
 receive(player(),a,.98);receive(player(),b,.35)
 assert.ok(a.vz<b.vz&&a.vz>0)
 // Reproduce a pass controlled on the run. The cushion must reduce velocity
 // relative to the receiver without leaving the ball travelling behind them.
 const runner=player(),moving=ball()
 runner.face=Math.PI;runner.vz=-8
 Object.assign(moving,{vz:-12,vx:0})
 receive(runner,moving,.8)
 assert.ok(moving.vz<runner.vz,'first touch stays ahead of the runner')
 assert.ok(Math.abs(moving.vz-runner.vz)<1,'relative pass pace is cushioned')
 const m=play()
 const rear=m.players[18],front=m.players[19]
 for(const p of m.players)if(p.side)p.stun=1
 Object.assign(m.me,{face:Math.PI})
 Object.assign(rear,{x:m.me.x,z:m.me.z+.72,stun:0})
 Object.assign(front,{x:m.me.x,z:m.me.z-.34,stun:0})
 assert.equal(shield(m,m.me),rear,'shield the rear challenge, not the open side')
 rear.stun=1
 assert.equal(shield(m,m.me),null,'front challenger remains free to play the ball')
 m.key('KeyW',true);m.key('KeyE',true)
 Object.assign(rear,{x:.5,z:m.me.z+.67,stun:0})
 m.update(.1)
 assert.ok(m.me.protect&&m.owner===m.me)
 m.key('KeyE',false);m.update(.01)
 assert.equal(m.me.protect,null)
}
for(const side of [0,1]){
 const m=play(),p=m.players[side*11+6],runner=m.players[side*11+10],d=p.dir
 Object.assign(p,{x:25,z:49*d})
 Object.assign(runner,{x:15,z:43*d})
 m.restart='throw'
 m.pass(m.players[side*11+5],p,'throw')
 Object.assign(m.ball,{x:25.2,z:p.z,y:.81,vx:-13,vz:1,vy:-1})
 assert.equal(aerial(m,p,.2),false)
 assert.equal(m.result.teams[side].shots,0)
 m.ball.y=1.8
 assert.equal(aerial(m,p,.2),true)
 assert.equal(m.receiver,runner)
 assert.ok(!m.shot&&m.ball.vx<0&&m.ball.vy<0)
 const g=m.players[(1-side)*11]
 const near=keeperPlan(m,g)
 assert.ok(near.z*d>51.4&&near.x>2.6)
 m.shot=true;m.flightTime=.4
 Object.assign(g,{x:0,z:47*d})
 Object.assign(m.ball,{x:.4,z:42*d,y:2.34,vx:.5,vz:11*d,vy:3.32})
 const back=keeperPlan(m,g)
 assert.ok(!g.save&&back.z*d>51&&back.pace>4)
}
for(const braced of [true,false]){
 const m=play(),p=m.me
 m.awaiting=false;m.hold=0
 Object.assign(p,{x:0,z:-12,face:Math.PI})
 m.pass(m.players[6],p)
 Object.assign(m.ball,{x:.15,z:-11.48,vx:0,vz:-24,vy:0})
 if(braced)m.key('KeyE',true)
 m.update(1/120)
 assert.equal(m.owner,braced?p:null)
 assert.equal(m.result.teams[0].passes,braced?1:0)
 if(!braced){
  assert.equal(m.rebound,p)
  m.update(.1)
  assert.ok(m.ball.vz< -3&&!m.owner)
 }
}
{
 const sliding={...ball(),vz:10,rollSpeed:7},rolling={...ball(),vz:10,rollSpeed:10}
 for(const b of [rolling,sliding])flight(b,.4)
 assert.ok(rolling.z>sliding.z&&sliding.vz>0)
 assert.ok(Math.abs(sliding.rollSpeed-sliding.vz)<1e-6)
 for(let i=0;i<720;i++)flight(sliding,1/120)
 assert.equal(sliding.vz,0)
 assert.equal(sliding.rollSpeed,0)
 const a={...player(),x:-.27,vx:3,vz:5},b={...player(),x:.27,vx:-3,vz:-5,side:1}
 separate(a,b)
 assert.ok(a.vz<5&&b.vz> -5&&a.vz>b.vz)
 assert.ok(Math.abs(a.vz+b.vz)<1e-6,'equal masses preserve total momentum')
 b.keeper='hold'
 separate(a,b)
 assert.ok(b.x-a.x>.93)
}
{
 const contacts=[]
 const m=new Match(makePlayer(),(key,data)=>{if(data?.kind)contacts.push([key,data])},90,true,()=>.5)
 m.awaiting=false;m.hold=0
 Object.assign(m.ball,{x:7,z:-13})
 m.give(m.me,8,-40,15,3,'pass')
 const [key,info]=contacts[0]
 assert.ok(key==='kick'&&info.kind==='pass'&&info.pan>0&&info.range>10)
 for(const p of m.players)p.stun=2
 m.update(.75)
 assert.equal(contacts.filter(([,c])=>c.kind==='bounce').length,1,'predictive flight must stay silent')
}
console.log('Match physics: roll, slip, live contacts, momentum, weather, net, first touches and keeper movement passed')
