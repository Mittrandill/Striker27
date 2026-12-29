import assert from 'node:assert/strict'
import * as sim from '../src/career.js'
import {blocks,prepareSchedule,sessions,status,nextSession,nextBlock,takesAttendance,checkIn,lastStart,restConflict,meeting,strain,gathering,routeTo} from '../src/training.js'
import {lineup,fieldMenu,trainingPlan,restWarning} from '../src/ui.js'
import {GymSet} from '../src/gym-set.js'
import {Juggling,Tactics} from '../src/technique.js'
import {Slalom,Finishing,PaceRun,freeDistance} from '../src/drill.js'
import {Rondo} from '../src/rondo.js'

function tick(w,duration,hz){
 for(let n=0;n<Math.round(duration*hz);n++)w.step(1/hz)
}
for(const hz of [24,30,60,120]){
 for(const id of ['lift','stretch']){
  const w=new GymSet(id)
  for(let n=0;n<12;n++){
   w.input(true);w.step(1/hz);w.input(false);tick(w,.3,hz)
  }
  assert.equal(w.reps,0)
  w.input(true);tick(w,2.2,hz);w.input(false,true);tick(w,1,hz)
  assert.equal(w.reps,0,'loss of focus')
  const slow=new GymSet(id)
  slow.input(true);tick(slow,3.5,hz)
  assert.ok(slow.releaseNow&&!slow.onTime&&slow.button==='Bırak')
  slow.input(false);tick(slow,1.1,hz)
  assert.equal(slow.reps,1)
  assert.equal(slow.hits,0)
  for(let i=0;i<w.goal;i++){
   w.input(true);tick(w,id==='lift'?1.4:2.2,hz)
   assert.equal(w.cue,'Bırak')
   assert.ok(w.onTime&&w.button==='Bırak')
   w.input(false);tick(w,.25,hz)
   assert.equal(w.reps,i,'no rep before the return')
   tick(w,.76,hz)
   assert.equal(w.reps,i+1)
  }
  assert.ok(!w.done)
  tick(w,1,hz)
  assert.ok(w.done)
  assert.equal(w.score,5)
  assert.equal(w.effort,0)
 }
 const idle=new GymSet('bike')
 idle.input(true);tick(idle,18,hz)
 assert.equal(idle.reps,0,'holding indefinitely is not cadence control')
 const bike=new GymSet('bike')
 for(let n=0;n<hz*25&&!bike.done;n++){
  if(bike.phase==='rest'||bike.rpm>bike.zone[1]-2)bike.input(false)
  else if(bike.rpm<bike.zone[0]+3)bike.input(true)
  bike.step(1/hz)
 }
 assert.equal(bike.reps,3)
 assert.ok(bike.done&&bike.score>=3&&bike.age>10)
 const course=new Slalom()
 for(let i=0;i<hz*3;i++)course.step(1/hz,0,true)
 assert.ok(course.blocked&&!course.tries&&course.errors===1)
 for(let n=0;n<hz*25&&!course.done;n++){
  const d=course.target.x-course.x-course.lateral*.1
  course.step(1/hz,Math.abs(d)>.1?Math.sign(d):0,true)
 }
 assert.ok(course.done&&course.tries===6&&course.score===4)

 const blocked=new Rondo(54)
 blocked.select(1)
 blocked.input(true);tick(blocked,.1,hz);blocked.input(false,true)
 assert.ok(!blocked.power&&!blocked.tries&&blocked.phase==='ready','cancelled charge')
 blocked.input(true);tick(blocked,.13,hz);blocked.input(false)
 tick(blocked,.1,hz)
 assert.ok(blocked.phase==='plant'&&!blocked.x&&!blocked.z,'ball waits for contact')
 tick(blocked,2.2,hz)
 assert.equal(blocked.receiver,blocked.marker)
 assert.equal(blocked.completed,0)
 assert.equal(blocked.tries,1)
 assert.equal(blocked.phase,'ready','intercepted ball returned')
 const rondo=new Rondo(54)
 for(let n=0;n<hz*22&&!rondo.done;n++){
  const {x,z}=rondo
  if(rondo.phase==='ready'&&!rondo.hold){
   rondo.select(-Math.sign(rondo.marker.x));rondo.input(true)
  }
  if(rondo.power>=.52&&rondo.hold)rondo.input(false)
  rondo.step(1/hz)
  assert.ok(Math.hypot(rondo.x-x,rondo.z-z)<22/hz,'continuous travel, including the return pass')
 }
 assert.ok(rondo.done&&rondo.completed===5&&rondo.tries===5&&rondo.score===5)
 assert.equal(rondo.sounds.filter(([kind])=>kind==='pass').length,5)
 assert.equal(rondo.sounds.filter(([kind])=>kind==='control').length,10)
 const quick=new Rondo(72)
 quick.input(true);tick(quick,.35,hz);quick.input(false)
 for(let i=0;i<3*hz&&quick.phase!=='back';i++)quick.step(1/hz)
 assert.equal(quick.phase,'back')
 quick.input(true);tick(quick,.2,hz);quick.input(false)
 assert.ok(quick.queued&&quick.phase==='back','release before receiving the return')
 for(let i=0;i<hz&&quick.phase==='back';i++)quick.step(1/hz)
 assert.equal(quick.phase,'out','one touch return without a dead stop')
 assert.equal(quick.sounds.filter(([kind])=>kind==='control').length,1)

 const touch=new Juggling()
 touch.input(true);tick(touch,2,hz)
 assert.ok(!touch.reps&&touch.drops===1,'one press cannot keep the ball up')
 touch.input(false)
 for(let i=0;i<hz*12&&!touch.done;i++){
  touch.input(touch.phase==='ready'||touch.playable&&!touch.queued)
  touch.step(1/hz)
 }
 assert.ok(touch.done&&touch.drops===1&&touch.reps===6)
 const board=new Tactics(11)
 const seen=new Set()
 board.choose((board.open+1)%3);board.choose(board.open)
 tick(board,1.6,hz)
 assert.ok(board.tries===1&&!board.reps,'intercepted pass')
 for(let i=0;i<3;i++){
  const index=board.lanes.findIndex(l=>!l.blocked)
  seen.add(index)
  board.choose(index);tick(board,1.4,hz)
  assert.equal(board.reps,i,'wait for the pass receiver')
  tick(board,.25,hz)
 }
 assert.ok(board.done&&board.reps===3&&seen.size>1)
}

const fresh=()=>Object.assign(sim.createCareer(),{place:'street',...meeting})
const c=fresh(),[first,second]=sessions(c)
assert.equal(nextBlock(c),'stretch')
assert.ok(trainingPlan(c).includes('08:00'))
assert.equal(lastStart(c,first),first.close-55)
assert.equal(restConflict(c,first.close-c.date-55),undefined)
assert.equal(restConflict(c,first.close-c.date-54)?.venue,'club')
assert.match(restWarning(c,first.close-c.date),/18:05/)
assert.equal(takesAttendance(c,'stretch','club'),false)
c.place='home'
assert.equal(takesAttendance(c,'lift','gym'),false)
c.place='street'
assert.equal(takesAttendance(c,'bike','gym'),false)
const energy=c.energy
sim.completeTraining(c,'stretch','club',5,true)
assert.equal(nextBlock(c),'run')
assert.ok(c.energy>energy)
assert.equal(lastStart(c,first),first.close-45)
assert.equal(c.training.report.stretch.at,c.date)
assert.ok(trainingPlan(c).includes('4 hareket'))
const afterFirst=structuredClone(c)
sim.completeTraining(c,'stretch','club',5,true)
assert.deepEqual(c,afterFirst)
const saved=JSON.parse(JSON.stringify(c))
prepareSchedule(saved)
assert.equal(nextBlock(saved),'run')
sim.advance(saved,first.close-saved.date-blocks.run.minutes)
saved.food=saved.water=saved.energy=80
sim.completeTraining(saved,'run','club',5,true)
assert.equal(saved.date,first.close)
assert.equal(status(saved,first),'complete')
assert.equal(saved.training.attended,1)
assert.ok(trainingPlan(saved).includes('19:00 · 5/5'))
assert.equal(takesAttendance(saved,'slalom','club'),false)
sim.recoverToSession(saved)
assert.equal(saved.date,second.open)
assert.equal(nextSession(saved).venue,'club')
assert.ok(saved.water>50&&saved.food>50&&saved.energy>50)
assert.equal(gathering(saved).key,'ball')
sim.completeTraining(saved,'drill','club',0)
sim.completeTraining(saved,'rondo','club',4)
assert.equal(saved.training.attended,1,'individual sets do not fill the team ledger')
sim.completeTraining(saved,'rondo','club',3,true)
sim.completeTraining(saved,'drill','club',0,true)
assert.equal(saved.training.attended,2,'attendance rewards effort, not goal count')
sim.skip(saved)
assert.equal(saved.training.deduction,0)
assert.equal(saved.training.absences,0)

const skipped=fresh(),original=structuredClone(skipped)
for(let round=0;round<7;round++)for(const [host,visitor] of sim.schedule(round)){
 assert.equal(sim.away({club:host,round}),false)
 assert.equal(sim.away({club:visitor,round}),true)
}
assert.match(lineup(skipped,false,0,{pass:'J',shoot:'K'}),/Otobüsle deplasmana git/)
assert.match(lineup({...skipped,round:1},false,0,{pass:'J',shoot:'K'}),/Otobüsle stada git/)
assert.doesNotMatch(lineup(skipped,true,0,{pass:'J',shoot:'K'}),/Otobüsle/)
assert.match(lineup(skipped,false,0,{pass:'J',shoot:'K'}),/2 seansı/)
assert.deepEqual(skipped,original,'opening the line-up is a preview')
sim.skip(skipped)
assert.equal(skipped.training.absences,2)
assert.equal(skipped.trust,original.trust-10)
assert.equal(skipped.training.deduction,400)
const paid=structuredClone(skipped)
sim.skip(skipped);sim.advance(skipped,1)
assert.deepEqual(paid,skipped,'no duplicate deductions')
const result={score:[0,0],goals:0,assists:0,passes:4,note:6}
const r=sim.settle(skipped,result)
assert.equal(r.income,sim.settle(saved,result).income-400)
assert.equal(skipped.training.deduction,0)
assert.equal(skipped.training.absences,2)
assert.equal(nextSession(skipped).ids[1],'run')
assert.equal(sessions(skipped)[1].ids[0],'rondo')
sim.advance(skipped,sessions(skipped)[1].open-skipped.date)
assert.equal(takesAttendance(skipped,'rondo','club',true),true)
assert.equal(takesAttendance(skipped,'slalom','club'),false)
assert.equal(takesAttendance(skipped,'rondo','gym'),false)
assert.equal(saved.training.attended,2)
const old=sim.makePlayer()
old.date=first.close-45
prepareSchedule(old);sim.skip(old)
assert.deepEqual(old.training.excused,['fitness'])
assert.deepEqual(old.training.missed,['ball'])
assert.equal(old.training.deduction,200)
const nap=fresh()
sim.advance(nap,360);sim.rest(nap,'sleep')
assert.equal(nap.training.absences,1)
assert.ok(nap.news[0].includes('Devamsızlık'))
nap.date=nap.next-1
const frozen=structuredClone(nap)
sim.completeTraining(nap,'slalom','club',5)
assert.deepEqual(nap,frozen)
assert.equal(gathering(saved),null)
assert.equal(routeTo('run').x,meeting.x)
const outside=fresh()
outside.x=-72
assert.equal(takesAttendance(outside,'stretch','club',true),false)

// The published closing time is the check-in deadline. A late start still
// includes both exercises, even when the first moves us past the hour.
for(const set of [0,1])for(const left of [.002,.65,9,22,46,59]){
 const c=fresh(),s=sessions(c)[set]
 if(set)c.training.excused.push('fitness')
 c.date=s.close-left
 const [a,b]=s.ids
 const end=c.date+blocks[a].minutes+blocks[b].minutes
 const before=structuredClone(c)
 assert.match(fieldMenu(c),/joinTeam/)
 assert.doesNotMatch(trainingPlan(c)+fieldMenu(c),/yetmiyor|yeterli süre/)
 assert.deepEqual(c,before,'opening the calendar does not check in')
 assert.ok(takesAttendance(c,a,'club',true))
 assert.equal(takesAttendance(c,b,'club',true),false)
 sim.completeTraining(c,a,'club',5,true)
 assert.equal(c.training.absences,0)
 assert.equal(nextBlock(c),b)
 const resume=JSON.parse(JSON.stringify(c))
 prepareSchedule(resume)
 assert.ok(takesAttendance(resume,b,'club',true))
 sim.completeTraining(resume,b,'club',5,true)
 assert.equal(resume.training.absences,0)
 assert.equal(resume.training.attended,1)
 assert.equal(resume.training.deduction,0)
 assert.equal(resume.date,end)
 sim.advance(resume,120)
 assert.equal(resume.training.absences,0)
 sim.advance(c,120)
 assert.equal(c.training.absences,1,'abandoning a late session is still an absence')
}
const quit=fresh()
checkIn(quit)
quit.date=first.close-.25
sim.completeTraining(quit,'stretch','club',4,true)
assert.equal(nextBlock(quit),'run')
sim.completeTraining(quit,'run','club',5,true)
assert.equal(quit.training.attended,1)
const noShow=fresh()
sim.advance(noShow,first.close-noShow.date)
assert.equal(gathering(noShow),null)
assert.equal(noShow.training.absences,1)
console.log('Training check-in, both late sessions, partial save, return to practice and misses passed')

sim.completeTraining(outside,'stretch','gym',5)
assert.deepEqual(outside.training.done,[])
assert.equal(nextSession(outside).venue,'club')
const legacy=fresh()
Object.assign(legacy.training,{done:['lift','stretch','slalom'],report:{lift:{score:3}},attended:1,missed:[],excused:[]})
delete legacy.training.version
prepareSchedule(legacy)
assert.deepEqual(legacy.training.done,['run','stretch','rondo'])
assert.equal(legacy.training.report.run.score,3)
assert.equal(legacy.training.attended,1)
for(const [key,value,event] of [['food',5,'Kustun'],['energy',4,'Bayıldın'],['water',3,'Bayıldın'],['awake',1350,'Bayıldın']]){
 const bad=fresh()
 bad[key]=value
 assert.equal(sim.trainingError(bad,'stretch','club',true),undefined)
 assert.equal(sim.trainingError(bad,'freeKick','club'),undefined)
 const prior=structuredClone(bad)
 assert.match(sim.completeTraining(bad,'stretch','club',5,true),new RegExp(event))
 assert.equal(bad.xp,prior.xp)
 assert.deepEqual(bad.stats,prior.stats)
 assert.deepEqual(bad.training.done,[])
 assert.ok(bad.date>prior.date&&bad.mood<prior.mood)
}
for(const [key,value] of [['food',15],['energy',15],['water',15],['awake',1040]]){
 const tired=fresh(),fit=fresh()
 tired[key]=value
 assert.match(sim.completeTraining(tired,'drill','club',5),/Düşük verim/)
 sim.completeTraining(fit,'drill','club',5)
 assert.ok(tired.xp<fit.xp&&tired.stats[1]===fit.stats[1]-1)
}
const sleepy=fresh()
sim.advance(sleepy,1000)
sleepy.water=sleepy.food=sleepy.energy=100
assert.match(strain(sleepy).reason,/Uykusuzluk/)
sim.rest(sleepy,'sleep',480)
assert.equal(strain(sleepy).reduced,false)
assert.equal(freeDistance,23)
for(const hz of [24,60,120]){
 const run=new PaceRun()
 for(let i=0;i<hz*14&&!run.done;i++)run.step(1/hz,run.speed<run.target)
 assert.ok(run.done&&run.score===5)
 const shots=new Finishing(100,true)
 for(const aim of [0,3.25,-3.25,0,3.25]){
  shots.aim=aim;shots.shoot(true);shots.power=.68;shots.shoot(false)
  let msg
  for(let i=0;i<hz*3;i++)msg=shots.step(1/hz,0)||msg
  assert.equal(msg,aim?'Gol!':'Baraj!')
 }
 assert.equal(shots.goals,3)
 assert.ok(shots.done)
 const finish=new Finishing(100,false,true)
 finish.changeStyle()
 finish.aim=2.8;finish.shoot(true);tick(finish,.41,hz);finish.shoot(false)
 assert.ok(finish.queued&&!finish.speed&&finish.x>0&&finish.x<2.6)
 tick(finish,.49,hz)
 assert.ok(finish.firstTime&&finish.ball.spin<0&&finish.speed>60&&finish.y>.3)
 const low=new Finishing(100)
 low.changeStyle();low.changeStyle()
 low.shoot(true);low.power=.7;low.shoot(false)
 tick(low,.36,hz)
 assert.ok(low.speed>95&&low.y<.31&&low.x>3,'driven shot')
 const save=new Finishing(100)
 save.shoot(true);save.power=.57;save.shoot(false)
 tick(save,.8,hz)
 assert.equal(save.message,'Kurtarış!')
}
console.log('Gym timing and resistance, ball control, tactics, six gates, deadlines, camp, legacy saves and deductions passed')
