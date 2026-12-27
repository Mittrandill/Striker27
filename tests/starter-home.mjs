import assert from 'node:assert/strict'
import {createCareer,makePlayer,homeArrival,homeDestination,meet,valid,afterSleep,rest,restDuration} from '../src/career.js'
import {alarmTimes} from '../src/alarm.js'
import {fine,lastStart,nextSession,restConflict} from '../src/training.js'
import {catalog} from '../src/data.js'
import {starterLot,studio} from '../src/starter-layout.js'

const c=createCareer('Alex Rowan',1,3,17)
assert.equal(c.club,3)
assert.equal(c.num,17)
assert.equal(c.starter,true)
assert.equal(c.place,'home')
assert.equal(c.home.length,6)
for(const [i,row] of c.home.entries())assert.ok(valid(c,row,i),'initial furniture '+row[0])
for(const action of ['sleep','food','rest','light']){
 assert.ok(c.home.some(row=>catalog[row[0]][4]===action),action)
}
assert.ok(!valid(c,['ball',0,c.z,0,0],-1),'entry kept clear')
assert.ok(!valid(c,['ball',1.52,2.7,0,0],-1),'guest space kept clear')
assert.ok(!valid(c,['cot',studio.x,0,1,0],-1),'studio bounds')
const [id,,x,z]=homeDestination(c),outside=homeArrival(c,'street')
assert.equal(id,'home')
assert.equal(x,starterLot.u)
for(const p of [{x,z},outside]){
 assert.equal(p.x,x)
 assert.ok(p.z>starterLot.v&&p.z<starterLot.gate[1])
 assert.ok(Math.abs(p.z-starterLot.v-.54)<1.52,'entrance in reach')
}
assert.ok(Math.abs(c.z-studio.z+.281)<1.781,'exit in reach')
const guest=1
meet(c,guest,2)
assert.equal(c.guest,guest)
assert.equal(c.x,homeArrival(c,'home').x)
assert.equal(c.z,homeArrival(c,'home').z)

// The same grid as the editor should find free floor space for a new bike.
function fits(id){
 for(let v=-4.5;v<4.8;v+=.42)for(let u=-6.5;u<6.76;u+=.42){
  if(valid(c,[id,u,v,0,2],-1))return true
 }
 return false
}
assert.ok(fits('bike'))
c.home=c.home.filter(([id])=>id!=='cot')
assert.ok(fits('bed'),'replace the cot with a double bed')
assert.ok(createCareer().home.some(([id])=>id==='cot'),'independent inventories')

const previous=JSON.parse(JSON.stringify(makePlayer()))
assert.ok(!('starter' in previous))
assert.deepEqual(homeDestination(previous),['home','Bahçeli ev',-28,.65])
assert.deepEqual(homeArrival(previous,'street'),{place:'street',x:-28,z:1.52,yaw:Math.PI})
assert.deepEqual(homeArrival(previous,'home'),{place:'home',x:0,z:2.67,yaw:0})
assert.ok(valid(previous,['ball',-3.7,3,0,4],-1),'old editor keeps its full floor')
for(const date of [511.3,1070,1126.91,1394.5,1934,3594.1,3959.9,3960]){
 const save=Object.assign(createCareer(),{date,food:12,energy:4,mood:31,water:19})
 const {min,max,start,presets}=alarmTimes(save)
 assert.ok(min>=date&&max<=save.next&&max-date<=720)
 assert.ok(min<=start&&start<=max)
 for(const [at] of [[min],[max],[start],...presets]){
  const before=structuredClone(save),m=at-date
  const prediction=afterSleep(save,m)
  assert.deepEqual(save,before,'preview must not advance attendance')
  assert.ok(m>=0&&m<=720)
  rest(before,'sleep',m)
  for(const key of ['food','water','mood','energy','date'])assert.equal(prediction[key],before[key],key)
  assert.equal(before.date,at)
 }
}
const nap=Object.assign(createCareer(),{date:804.54})
const latest=lastStart(nap,nextSession(nap))-nap.date
assert.ok(!restConflict(nap,latest))
assert.ok(restConflict(nap,latest+1))
assert.equal(restDuration(nap,'sleep',-3),0)
assert.equal(restDuration(nap,'sleep',NaN),0)
assert.equal(restDuration(nap,'sleep',930),720)
assert.equal(restDuration(nap,'sleep'),480)
rest(nap,'sleep')
rest(nap,'sleep',15)
assert.equal(nap.training.absences,1)
assert.equal(nap.training.deduction,fine(nap))
console.log('First home, entry, Riviera 27 saves, alarm presets, wake-up stats, fixture cutoff and attendance passed')
