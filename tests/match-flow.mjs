import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {createCareer} from '../src/career.js'
import {challenge,press} from '../src/duels.js'
import {catchBall,keeperContact,keeperPlan} from '../src/keeper.js'
import {support} from '../src/team-play.js'
import {atmosphere,fanReaction} from '../src/atmosphere.js'
import {setPiece} from '../src/set-pieces.js'

function play(){
 const events=[]
 const m=new Match(createCareer(),event=>events.push(event),125,true)
 m.awaiting=false;m.hold=0
 m.events=events
 return m
}

function shoot(side,x,lift,speed,from=35){
 const m=play(),g=m.players[side*11],d=g.dir
 Object.assign(m.ball,{x:0,y:.12,z:-from*d})
 m.give(m.players[10+11*(1-side)],x,-52.5*d,speed,lift)
 m.shot=true
 for(const p of m.players)if(p.j)p.stun=5
 return {m,g}
}

function dive(hz,side,low){
 const {m,g}=shoot(side,side?3:-3,low?.6:4.5,low?18:26)
 let loaded=false,extended=false,ground=false,last=0
 const trace=[]
 for(let n=1;n<=2*hz;n++){
  m.update(1/hz)
  const s=g.save
  if(s){
   assert.ok(Math.abs(g.x-last)<7.9/hz)
   assert.equal(s.side,side?1:-1)
   if(s.load>.8&&s.roll<.3)loaded=true
   if(s.extend>.94&&!s.tuck){
    assert.ok(s.roll>1.1)
    assert.ok(keeperContact(g,{x:g.x+s.handX,y:s.handY,z:g.z+g.dir*s.handZ}))
    assert.ok(!keeperContact(g,{x:g.x-s.side*1.15,y:s.handY,z:g.z}))
    extended=true
   }
   if(s.roll>1.48&&s.y<.22)ground=true
  }
  last=g.x
  if(n%(hz/30)===0)trace.push([g.x,g.z,s?.roll,s?.y,m.ball.x,m.ball.y,m.ball.z])
 }
 assert.ok(loaded&&extended&&ground)
 assert.equal(g.save,null)
 assert.deepEqual(m.result.score,[0,0])
 if(low){
  assert.equal(m.owner,g)
  assert.equal(g.keeper,'hold')
  assert.ok(m.ball.y>1)
  m.update(1)
  assert.equal(m.last,g)
  assert.equal(g.action.kind,'roll')
 }else assert.equal(m.rebound,g)
 return trace
}

for(const side of [0,1])for(const low of [true,false]){
 const trace=dive(60,side,low)
 for(const hz of [30,120])assert.deepEqual(dive(hz,side,low),trace)
}

function cradle(side,hz,lead,time){
 const {m,g}=shoot(side,.13,5.5,18)
 m.time=m.seconds*time
 m.result.score[side]=lead
 let prone=0,caught=false,recovered=false
 for(let frame=0;frame<4*hz;frame++){
  m.update(1/hz)
  if(g.cradle){
   caught=true
   assert.equal(m.owner,g)
   assert.equal(g.keeper,'hold')
   assert.equal(g.delivery,null)
   assert.ok(m.ball.y>=.12&&(m.ball.z-g.z)*g.dir>0)
   if(g.cradle.down===1){
    assert.ok(m.ball.y<.2&&(g.z-g.cradle.z)*g.dir>.53)
    prone++
   }
  }else if(caught){
   assert.equal(m.owner,g)
   assert.ok(m.ball.y>1&&m.ball.y<1.3)
   recovered=true
   break
  }
 }
 assert.ok(caught&&recovered&&prone)
 return prone/hz
}
for(const side of [0,1]){
 for(const hz of [30,60,120]){
  const level=cradle(side,hz,0,.9),early=cradle(side,hz,1,.2),late=cradle(side,hz,1,.9)
  assert.ok(level<early&&early<late&&late<1.6)
 }
 const drive=shoot(side,0,5,34)
 drive.m.update(.64)
 assert.equal(drive.m.rebound,drive.g)
 assert.ok(!drive.g.cradle&&!drive.m.owner)
 const corner=shoot(side,3.2,5,34,44)
 corner.m.update(.57)
 assert.equal(corner.m.result.score[1-side],1)
 // Isolate one open teammate at each range and follow the actual release.
 for(const [z,mode] of [[36,'roll'],[24,'overarm'],[2,'punt']]){
  const m=play(),g=m.players[side*11],q=m.players[side*11+8]
  for(const p of m.players)if(p.j)p.stun=5
  Object.assign(q,{x:4,z:-z*g.dir,stun:0})
  Object.assign(m.ball,{x:0,z:g.z+g.dir*.36,y:1.2})
  catchBall(m,g)
  m.update(.59)
  assert.equal(g.delivery.mode,mode)
  assert.equal(m.owner,g)
  for(let i=0;i<120&&m.owner===g;i++)m.update(1/120)
  assert.equal(m.last,g)
  assert.equal(m.receiver,q)
  assert.equal(m.target.mode,mode)
  assert.equal(g.action.kind,mode)
  assert.ok(mode==='roll'?m.ball.y<.3&&m.ball.vy<0:m.ball.vy>5)
  m.update(.15)
  assert.notEqual(g.keeper,'rush','stay in position after releasing a pass')
 }
}
{
 const {m,g}=shoot(1,.2,6.5,26)
 m.update(.58)
 assert.equal(g.action.kind,'leap')
 assert.ok(!g.save.side&&g.save.y>1.11)
 m.update(.64)
 assert.equal(g.save,null)
}
{
 const {m,g}=shoot(1,6.5,4.5,26)
 m.update(.55)
 assert.ok(!g.save)
 m.update(.3)
 assert.equal(m.restart,'goalKick')
}
{
 const {m,g}=shoot(1,3,4.5,26)
 m.update(.48)
 const side=g.save.side
 // A deflection can wrong-foot a keeper already in mid-air.
 Object.assign(m.ball,{x:-2,vx:0})
 m.update(.29)
 assert.equal(g.save.side,side)
 assert.equal(m.result.score[0],1)
 m.update(1)
 assert.equal(g.save,null)
}
{
 const m=play(),g=m.players[11]
 Object.assign(g,{x:0,z:-50})
 Object.assign(m.ball,{x:2,y:.3,z:-47,vx:6,vz:3})
 m.owner=null;m.last=m.players[10];m.rebound=g
 const plan=keeperPlan(m,g)
 assert.equal(g.keeper,'rush')
 assert.ok(plan.x>m.ball.x,'keeper leads a lateral rebound')
 assert.ok(plan.z>m.ball.z,'keeper meets a rebound moving into the box')
}

for(const hz of [30,60,120]){
 for(const mode of ['standing','late','wide','released','changed']){
  const m=play(),p=m.players[14]
  Object.assign(m.me,{x:1,z:-32,face:Math.PI})
  Object.assign(m.ball,{x:1,z:-32.45})
  Object.assign(p,{x:1,z:-30.32,face:Math.PI})
  if(mode==='wide'){
   m.take(p)
   Object.assign(m.ball,{x:1,z:-29.9})
   m.me.x=1.62
   m.key('KeyS',true)
   challenge(m,m.me,true)
  }else{
   press(m,p,m.me)
   assert.ok(!p.challenge)
   challenge(m,p,mode!=='standing')
   if(mode==='released')m.pass(m.me,m.players[6])
   if(mode==='changed')m.take(m.players[8])
  }
  for(let n=0;n<hz*.4;n++)m.update(1/hz)
  assert.ok(!m.dead)
  if(mode==='late'){
   assert.equal(m.foul.kind,'freeKick')
   const stopped=m.time
   m.update(.61)
   assert.equal(m.time,stopped)
   assert.equal(m.dead.kind,'freeKick')
   assert.equal(m.events.filter(e=>e==='whistle').length,1)
  }else assert.ok(!m.foul)
 }
}
{
 const m=play()
 // Both teams are inside the trap range on the same tick. The closer
 // defender should win the loose ball even though his team is listed last.
 m.give(m.players[6],0,12,5)
 Object.assign(m.ball,{x:5,y:.12,z:4})
 Object.assign(m.players[7],{x:5.52,z:4})
 Object.assign(m.players[17],{x:4.79,z:4})
 m.update(1/120)
 assert.equal(m.owner,m.players[17])
 assert.equal(m.owner.action.kind,'control')
 assert.equal(Object.hasOwn(m.players[17],'ballClosing'),false,'ground contests skip aerial ordering work')
}
{
 const m=play(),p=m.players[17]
 m.take(p)
 Object.assign(p,{x:1,z:38,face:0,age:.41})
 Object.assign(m.ball,{x:1,z:38.4})
 m.update(.08)
 assert.equal(p.action.kind,'prepare')
 assert.equal(m.owner,p)
 m.take(m.me)
 m.update(.16)
 assert.ok(!m.shot&&m.owner===m.me)
}
{
 const m=play()
 Object.assign(m.ball,{x:23,z:-33})
 const wide=support(m,m.players[9],41)
 const far=support(m,m.players[8],41)
 const midfield=support(m,m.players[7],41)
 assert.ok(wide.x>12&&wide.z>m.ball.z)
 assert.ok(far.x<0&&far.z<m.ball.z&&far.z>=-41)
 assert.ok(midfield.z>far.z)
}
for(const side of [0,1]){
 const m=play(),end=side?'away':'home',other=side?'home':'away',dir=side?1:-1
 m.cam=1
 m.take(m.players[side*11+9])
 m.ball.z=dir*43
 const early=atmosphere(m)
 assert.ok(early.pressure&&early[end]>early[other]&&early.pan*dir>0)
 m.minute=89
 assert.ok(atmosphere(m).energy>early.energy)
 m.result.score[side]=3
 assert.equal(atmosphere(m).energy,early.energy)
 m.take(m.players[(1-side)*11])
 assert.equal(atmosphere(m).energy,0,'keeper possession settles the stands')
 const save=fanReaction(m,'save',1-side)
 assert.ok(atmosphere(m,save)[other]>.4)
 setPiece(m,'corner',side,33,52*dir)
 assert.ok(atmosphere(m).energy>0)
 setPiece(m,'penalty',side,0,41*dir)
 const quiet=atmosphere(m)
 m.dead.run=0
 assert.ok(quiet.energy<0&&atmosphere(m).energy<quiet.energy&&!quiet.pressure)
 const comfortable=fanReaction(m,'goal',side)
 m.result.score[side]=1
 const winner=fanReaction(m,'goal',side)
 assert.ok(winner.weight>comfortable.weight&&winner.pan*dir>0)
 m.reset(1-side)
 m.clock+=3.5
 assert.ok(atmosphere(m,winner)[end]>.8&&atmosphere(m,winner)[other]===0)
 m.clock+=3
 assert.equal(atmosphere(m,winner)[end],0)
}
console.log('Match flow: saves, cradle, recovery, distribution, deflection, tackles, whistle timing, cancelled shots, support runs and stadium reactions passed')
