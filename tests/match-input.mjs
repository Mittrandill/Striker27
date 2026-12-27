import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {Finishing} from '../src/drill.js'
import {keyboard,releaseInput,keyNames,layouts,practiceKick,practiceTurn} from '../src/match-input.js'
import {support} from '../src/team-play.js'
import {setPiece} from '../src/set-pieces.js'

const play=()=>new Match(makePlayer(),()=>{},90,true,()=>.5)
assert.equal(keyNames(0,null,'tr-TR').shoot,'Ş')
assert.equal(keyNames(0,null,'en-US').shoot,';')
assert.equal(keyNames(0,new Map([['Semicolon','ş']]),'en-US').shoot,'Ş')
assert.equal(keyNames(1).shoot,'D')

for(const index of [0,1])for(const hz of [30,60,120])for(const side of [-1,1]){
 const g=new Finishing(100,true),keys={}
 const press=(code,value)=>practiceKick(g,keys,index,code,value)
 const key=side===1?'ArrowRight':'ArrowLeft',shot=layouts[index].shoot
 const step=n=>{for(let i=0;i<n;i++)g.step(1/hz,practiceTurn(keys,index))}
 press(key,true);press(key,false)
 assert.ok(g.aim*side>0,'a tap between two frames turns the kicker')
 press(key,true);step(hz/2);press(key,false)
 const aim=g.aim
 assert.ok(aim*side>2.9)
 press(shot,true);step(hz/2)
 assert.ok(g.hold&&g.power>.52)
 assert.equal(g.aim,aim,'charging must not turn the kicker')
 press('Space',true);press('Space',false)
 assert.ok(g.hold)
 press(shot,false);step(hz/3)
 assert.ok(g.flying&&g.ball.vx*side<0)
}
for(const index of [0,1]){
 const k=layouts[index]
 const down=(m,code,ctrl=false)=>keyboard(m,index,code,true,ctrl)
 const up=(m,code)=>keyboard(m,index,code,false)
 const tap=(m,code,ctrl=false)=>{down(m,code,ctrl);up(m,code)}
 const keys=[k.pass,k.shoot,k.loft,k.through,k.run,k.skill]
 assert.deepEqual(keys,index?['KeyS','KeyD','KeyA','KeyW','KeyE','ShiftLeft']:
  ['KeyL','Semicolon','KeyK','KeyO','KeyP','ShiftRight'])
 assert.equal(new Set(Object.values(k)).size,Object.keys(k).length)
 for(const [key,mode] of [[k.pass,'short'],[k.loft,'loft'],[k.through,'through']]){
  const m=play()
  tap(m,key)
  assert.equal(m.target.mode,mode)
  assert.ok(!m.awaiting&&m.receiver&&!m.owner)
 }
 for(const [key,style] of [[null,'normal'],[k.chip,'chip'],[k.finesse,'normal'],[k.power,'power']]){
  const m=play()
  if(key)down(m,key)
  down(m,k.shoot);m.update(.26);up(m,k.shoot)
  if(key)up(m,key)
  assert.ok(m.pendingShot&&!m.call)
  m.update(.17)
  assert.equal(m.result.teams[0].shots,1)
  assert.equal(m.me.action.style,style)
  assert.equal(!!m.ball.spin,key===k.finesse)
 }
 {
  const m=play(),g=m.players[11]
  m.result.score[1]=1
  m.time=m.seconds*.9
  Object.assign(m.me,{x:0,z:-34})
  Object.assign(m.ball,{x:0,z:-34.44})
  for(const p of m.players)if(p.j&&p!==m.me)p.stun=4
  down(m,k.shoot);m.update(.24);up(m,k.shoot)
  m.update(1.63)
  assert.equal(m.owner,g)
  assert.equal(g.action.kind,'cradle')
  assert.equal(g.cradle.down,1)
 }
 {
  const m=play()
  tap(m,k.shoot);m.update(.07);tap(m,k.shoot)
  assert.equal(m.me.action.style,'driven')
  assert.equal(m.result.teams[0].shots,1)
 }
 {
  const m=play()
  tap(m,k.shoot);tap(m,k.pass);m.update(.19)
  assert.equal(m.skillKind,'fake')
  assert.ok(m.owner===m.me&&!m.shot&&!m.pendingShot&&!m.receiver)
 }
 {
  const m=play()
  down(m,k.run);down(m,k.up);m.update(.16)
  assert.ok(m.me.vz<0&&m.stamina<100)
  tap(m,k.shoot)
  releaseInput(m)
  m.update(.2)
  assert.deepEqual(m.input(),{x:0,z:0})
  assert.ok(!m.shot&&!m.charge&&!m.pressed.size)
 }
 for(const [direction,kind] of [['ArrowLeft','body'],['ArrowRight','roll'],['ArrowDown','drag'],['ArrowUp','heel'],['ArrowUp','step']]){
  const m=play()
  down(m,k.skill);down(m,direction)
  if(kind==='roll')m.update(.16)
  up(m,direction)
  if(kind==='heel'||kind==='step')tap(m,kind==='heel'?'ArrowDown':'ArrowLeft')
  up(m,k.skill)
  assert.equal(m.skillKind,kind)
  assert.deepEqual(m.input(),{x:0,z:0})
  m.update(.25)
  assert.ok(Number.isFinite(m.ball.z+m.ball.x))
  if(kind==='roll')assert.ok(m.me.x>.13)
  if(kind==='drag')assert.ok(m.me.z>.55)
 }
 {
  const m=play()
  tap(m,'ArrowRight',true)
  assert.ok(m.ball.vx>6&&!m.owner&&!m.offside)
  assert.equal(m.result.teams[0].attempts,0)
  const flick=play()
  tap(flick,k.flick)
  assert.ok(flick.ball.vy>4)
 }
 for(const short of [true,false]){
  const m=play()
  tap(m,short?k.finesse:k.chip)
  assert.equal(m.call.short,short)
  const move=support(m,m.call.player,27)
  assert.ok(short?move.z>-3:move.z< -7)
 }
 for(const slide of [false,true]){
  const m=play()
  m.take(m.players[21]);tap(m,slide?k.loft:k.shoot)
  assert.equal(m.me.challenge.slide,slide)
  assert.equal(m.result.teams[0].attempts,0)
 }
 {
  const m=play()
  setPiece(m,'throw',0,-34,0,m.me)
  tap(m,k.pass)
  assert.equal(m.dead.choice.mode,'throw')
  assert.equal(m.result.teams[0].shots,0)
 }
 {
  const m=play()
  const q=m.players[18]
  m.take(q)
  Object.assign(q,{x:10,z:28})
  Object.assign(m.ball,{x:10,z:28})
  down(m,k.through);m.update(.025)
  assert.equal(m.players[0].keeper,'rush')
 }
}
console.log('Both pitch keyboards: movement, skills, passes, shot modifiers, runs, tackles, keeper, throw-in and pause passed')
