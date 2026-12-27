import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {createCareer} from '../src/career.js'
import {keyboard,layouts} from '../src/match-input.js'
import {lookAround,setCamera} from '../src/head-view.js'
import {distance,flight} from '../src/football.js'
import {setPiece} from '../src/set-pieces.js'
import {challenge} from '../src/duels.js'

function play(){
 const m=new Match(createCareer(),()=>{},125,true)
 m.awaiting=false;m.hold=0
 return m
}
function tap(m,code){m.key(code,true);m.key(code,false)}
for(const hz of [30,60,120]){
 const m=play()
 setPiece(m,'throw',0,33.6,-7,m.me)
 assert.equal(m.officials[2].signal.kind,'throw')
 assert.ok(m.ball.y>1.85)
 tap(m,'KeyJ')
 for(let i=0;i<hz*.8;i++)m.update(1/hz)
 assert.equal(m.me.action.kind,'throwIn')
 m.update(.4)
 assert.ok(!m.dead&&m.ball.x<34&&m.ball.vx<0&&m.ball.y>1.85)
 assert.equal(m.offside,null)
 assert.equal(m.me.action.kind,'throwRelease')
 const c=play()
 setPiece(c,'corner',0,-33.58,-52.04,c.me)
 tap(c,'KeyO');c.update(1.24)
 assert.equal(c.me.action.kind,'corner')
 assert.equal(c.target.mode,'cross')
 assert.ok(c.receiver&&c.ball.vx>0&&c.ball.vz>0&&c.ball.vy>4)
 assert.equal(c.offside,null)
}
{
 const m=play()
 Object.assign(m.me,{x:1,z:-33,face:Math.PI})
 Object.assign(m.ball,{x:1,z:-33.47})
 const defender=m.players[15]
 Object.assign(defender,{x:1,z:-31.3})
 challenge(m,defender,true)
 m.update(.23)
 assert.equal(m.foul.victim,m.me)
 assert.equal(m.me.action.kind,'stumble')
 assert.ok(!m.dead&&distance(m.me,defender)<2)
 m.update(.76)
 assert.equal(m.restart,'freeKick')
 assert.equal(m.dead.wall.length,4)
 assert.ok(m.dead.wall.every(p=>distance(p,m.ball)>=9.15&&!p.action))
 assert.equal(m.owner,m.me)
 assert.equal(m.officials[0].signal.kind,'freeKick')
 tap(m,'Space');m.update(1.3)
 assert.equal(m.me.action.kind,'freeKick')
 assert.ok(m.shot&&m.players.some(p=>p.action?.kind==='wallJump'))
 assert.equal(m.result.shots[0].kind,'freeKick')
}
{
 const m=play()
 Object.assign(m.me,{x:1,z:-42,face:Math.PI})
 Object.assign(m.ball,{x:1,z:-42.47})
 const defender=m.players[14]
 Object.assign(defender,{x:1,z:-40.3})
 challenge(m,defender,true);m.update(.23)
 assert.equal(m.foul.kind,'penalty')
 m.update(.76)
 assert.equal(m.restart,'penalty')
 assert.equal(m.ball.z,-41.5)
 assert.equal(m.dead.wall.length,0)
 tap(m,'Space');m.update(1.3)
 assert.equal(m.result.shots[0].kind,'penalty')
 assert.equal(m.result.shots[0].distance,11)
}
for(const slide of [false,true]){
 const m=play(),q=m.players[14]
 m.take(q)
 Object.assign(q,{x:0,z:-1.46,face:0})
 Object.assign(m.me,{x:0,z:0,face:Math.PI})
 Object.assign(m.ball,{x:0,z:-1.1})
 tap(m,slide?'KeyF':'Space')
 assert.equal(m.me.action.kind,slide?'slide':'standing')
 m.update(.11)
 assert.ok(!m.dead)
 if(slide)assert.ok(!m.owner&&m.ball.vz<0)
 else assert.ok(m.owner===m.me&&m.me.action.kind==='steal')
}
{
 const m=play(),striker=m.players[8]
 Object.assign(striker,{x:0,z:-43})
 m.pass(m.me,striker)
 assert.ok(m.offside.includes(striker)&&!m.dead)
 Object.assign(m.ball,{x:0,z:-42.9})
 m.update(.01)
 assert.equal(m.restart,'offside')
 assert.equal(m.officials[1].signal.kind,'offside')
}
for(const [height,kind] of [[2.11,'header'],[.93,'volley']]){
 const m=play()
 Object.assign(m.me,{x:0,z:-37})
 m.owner=null;m.last=m.players[8];m.receiver=m.me;m.target={x:0,z:-37,mode:'cross'}
 m.flightTime=.92
 Object.assign(m.ball,{x:.41,y:height,z:-37,vx:-9,vz:0,vy:-1})
 tap(m,'Space');m.update(.03)
 assert.equal(m.me.action.kind,kind)
 assert.ok(m.shot&&m.ball.vz<0&&m.last===m.me)
 assert.equal(m.result.shots[0].kind,kind)
}
for(const attack of [0,1]){
 const m=play(),attacker=m.players[attack*11+9],defender=m.players[(1-attack)*11+9]
 const z=attack?40:-40
 for(const p of m.players)if(p!==attacker&&p!==defender)p.stun=5
 Object.assign(attacker,{x:-.4,z,vx:0,vz:0,stun:0})
 Object.assign(defender,{x:.4,z,vx:0,vz:0,stun:0})
 m.owner=null;m.last=m.players[attack*11+8];m.receiver=attacker
 m.target={x:0,z,mode:'cross'};m.flightTime=.8
 Object.assign(m.ball,{x:0,y:1.8,z,vx:0,vz:0,vy:-1})
 m.update(1/120)
 assert.equal(m.last,defender,'defender wins an exact aerial tie')
 assert.equal(m.shot,false)
 assert.equal(defender.action.kind,'header')
}
{
 const m=play(),g=m.players[11]
 m.give(m.me,0,-52,15);m.shot=true
 Object.assign(m.ball,{x:0,y:1.21,z:-49.01,vz:-15})
 m.update(.22)
 assert.ok(m.owner===g&&g.keeper==='hold'&&g.action.kind==='catch')
 m.update(1.03)
 assert.ok(m.owner!==g&&m.last===g&&g.action.kind==='roll')
}
// A free kick is a continuous bearing in pitch space. The taker may
// adjust it, release the keys, look around, and only then strike.
function steerKick(hz,layout,cam,hold,offCentre=0){
 const m=play()
 m.random=()=>.5
 setCamera(m,cam)
 setPiece(m,'freeKick',0,offCentre,-29.5,m.me)
 const codes=layouts[layout]
 const press=(key,down)=>keyboard(m,layout,key,down)
 const steps=n=>{for(let i=0;i<n;i++)m.update(1/hz)}
 const code=hold>0?codes.right:codes.left
 if(hold){press(code,true);steps(Math.round(Math.abs(hold)*hz));press(code,false)}
 const d=m.dead,bearing=d.facing,x=m.me.x,z=m.me.z
 m.update(5.25)
 assert.equal(m.dead,d,'no automatic shot while choosing a direction')
 assert.equal(m.me.face,bearing)
 assert.ok(Math.abs(Math.hypot(m.ball.x-x,m.ball.z-z)-2.24)<1e-7)
 assert.deepEqual([m.ball.x,m.ball.z],[offCentre,-29.5])
 if(cam===2)lookAround(m,hold>0?-122:122,20)
 press(codes.shoot,true);steps(Math.round(.6*hz));press(codes.shoot,false)
 assert.equal(d.choice.aim.bearing,bearing)
 assert.equal(d.choice.mode,'shot')
 assert.ok(Math.abs(m.me.x-x)<1e-5&&Math.abs(m.me.z-z)<1e-5)
 while(m.dead)m.update(1/120)
 assert.equal(m.result.shots[0].kind,'freeKick')
 assert.ok(m.ball.vz<0)
 const b={...m.ball}
 for(let i=0;i<460&&b.z> -52.5;i++)flight(b,1/240,true)
 assert.ok(b.z<=-52.5)
 return b.x
}
for(const hz of [30,60,120])for(let camera=0;camera<3;camera++){
 const left=steerKick(hz,0,camera,-.6),right=steerKick(hz,1,camera,.6)
 assert.ok(left< -2.82&&right>2.82&&Math.abs(left+right)<.05)
 const slight=steerKick(hz,0,camera,.2)
 assert.ok(slight>.6&&slight<1.16)
 assert.ok(Math.abs(steerKick(hz,1,camera,0,6.5))<.075,'no forced corner')
}
assert.ok(steerKick(60,0,0,.92)>4,'not locked to the frame')
{
 const m=play()
 setPiece(m,'freeKick',0,-5,-26,m.me)
 keyboard(m,0,'ArrowRight',true);m.update(.36);keyboard(m,0,'ArrowRight',false)
 assert.ok(m.dead.turn.angle>.05)
 tap(m,'KeyJ');m.update(1.19)
 assert.ok(!m.dead&&!m.shot&&m.receiver,'can still pass')
}
{
 const m=play()
 setPiece(m,'freeKick',1,2,29,m.players[21])
 m.update(2.03)
 assert.ok(!m.dead,'AI restart still automatic')
}
console.log('Match actions: free aim, throw, corner, wall, spot kick, standing and sliding tackles, offside, headers, volleys and goalkeeper distribution passed')
