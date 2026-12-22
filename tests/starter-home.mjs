import assert from 'node:assert/strict'
import {createCareer,makePlayer,homeArrival,homeDestination,meet,valid} from '../src/career.js'
import {catalog} from '../src/data.js'
import {starterLot,studio} from '../src/starter-layout.js'

const c=createCareer('Deniz Kaya',1,3,17)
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
console.log('First home, garden entrance, starter inventory and Riva 27 saves passed')
