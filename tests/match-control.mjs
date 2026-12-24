import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {distance} from '../src/football.js'
import {keeperPlan} from '../src/keeper.js'

function play(sky=0){
 const c=makePlayer()
 c.climate={sky}
 const m=new Match(c,()=>{},90,true,()=>.5)
 m.awaiting=false;m.hold=0
 for(const p of m.players)Object.assign(p,{x:31,z:-49*p.dir,stun:6})
 return m
}

// An unopposed pass should be playable with the movement key still held.
// Keep the interception test separate so that help never guarantees possession.
function reception(human,mode,d,angle,vx,vz,sky,hz){
 const m=play(sky),p=human?m.players[6]:m.me,q=human?m.me:m.players[6]
 const x=Math.sin(angle),z=Math.cos(angle)
 Object.assign(p,{x:0,z:6,face:angle,stun:0})
 Object.assign(q,{x:d*x,z:6+d*z,vx,vz,stun:0,face:Math.atan2(vx,vz)})
 m.take(p)
 Object.assign(m.ball,{x:.4*x,z:6+.4*z})
 if(human){
  if(vz)m.key(vz<0?'KeyW':'KeyS',true)
  if(vx)m.key(vx<0?'KeyA':'KeyD',true)
  if(Math.hypot(vx,vz)>6)m.key('ShiftLeft',true)
 }
 m.pass(p,q,mode)
 while(!m.owner&&!m.dead&&m.clock<3.5)m.update(1/hz)
 assert.ok(m.owner===q,[human,mode,d,angle,vx,vz,sky,hz].join(' '))
 assert.equal(m.result.teams[0].passes,1)
 assert.ok(distance(q,m.ball)<1.1)
 if(human&&vz<0&&angle===Math.PI&&d>=10)assert.ok(q.vz< -1,'no backpedal to receive')
 return m.clock
}
for(const hz of [30,60,120]){
 const elapsed=reception(true,'short',10,Math.PI/2,0,0,0,hz)
 assert.ok(elapsed>.79&&elapsed<1.02)
 for(const mode of ['short','through'])for(const human of [true,false]){
  reception(human,mode,15,Math.PI/2,0,-7,0,hz)
  reception(human,mode,20,Math.PI,0,-7,3,hz)
  reception(human,mode,25,0,0,5,5,hz)
  reception(human,mode,10,Math.PI,-6,0,0,hz)
 }
}
{
 const m=play(),p=m.me,blocked=m.players[7],open=m.players[8],marker=m.players[15]
 Object.assign(p,{x:0,z:0,stun:0})
 Object.assign(blocked,{x:0,z:-15,stun:0})
 Object.assign(open,{x:-7,z:-10,stun:0})
 Object.assign(marker,{x:0,z:-6,stun:0})
 m.key('KeyW',true);m.key('KeyJ',true)
 assert.equal(m.receiver,open)
 m.pass(p,blocked)
 m.update(.6)
 assert.equal(m.owner,marker)
}
for(const side of [0,1]){
 const m=play(),g=m.players[side*11],p=m.players[(1-side)*11+10],d=p.dir
 const cover=m.players[side*11+2]
 Object.assign(g,{x:0,z:50*d,stun:0})
 Object.assign(p,{x:4,z:33*d,vz:6*d,stun:0})
 Object.assign(m.ball,{x:4,z:33.6*d})
 m.take(p)
 const out=keeperPlan(m,g)
 assert.equal(g.keeper,'rush')
 assert.ok(out.z*d<45&&out.x>1&&out.x<p.x)
 Object.assign(cover,{x:2,z:43*d,stun:0})
 assert.ok(keeperPlan(m,g).z*d>49)
 assert.equal(g.keeper,'ready')
 cover.z=31*d
 assert.ok(keeperPlan(m,g).z*d<45)
 p.vz=-4*d
 assert.ok(keeperPlan(m,g).z*d>49)
}
for(const mode of ['straight','chip','cut']){
 const m=play(),p=m.me,g=m.players[11]
 Object.assign(p,{x:1,z:-32,vz:-6,stun:0})
 Object.assign(g,{x:0,z:-50,stun:0})
 Object.assign(m.ball,{x:1,z:-32.45,vz:-6})
 m.key('KeyW',true);m.key('ShiftLeft',true)
 m.update(1.1)
 assert.ok(g.keeper==='rush'&&g.z> -46)
 if(mode==='chip')m.shoot(p,.47,{x:1,z:0},false,'chip')
 if(mode==='cut'){
  m.update(.075)
  m.key('KeyD',true);m.key('KeyL',true)
  m.update(56/120);m.key('KeyD',false)
 }
 m.update(.87)
 if(mode==='straight')assert.ok(m.owner===g&&g.keeper==='hold')
 if(mode==='cut')assert.ok(m.owner===p&&p.z<g.z)
 if(mode==='chip'){
  m.update(.75)
  assert.equal(m.result.score[0],1)
 }
}
console.log('Running receptions, pass pace, interceptions, cover and one-on-one keeper decisions passed')
