import assert from 'node:assert/strict'
import {cars} from '../src/car-specs.js'
import {garage,carPoint,alignStarter} from '../src/driving.js'
import {byId} from '../src/cast-list.js'
import {bays,allocated,registrations,finishes,inBay,mallSlots,motorists,playerBay,spotFree} from '../src/motor-pool.js'
import {ringLength,ringAt,ringDistance,ringCrossings,coastPoint,projectLane,end} from '../src/road-plan.js'
import {contact} from '../src/contacts.js'

assert.equal(registrations.size,allocated.length+motorists.length)
const plates=new Set()
for(const v of registrations.values()){
 assert.ok(byId.has(v.id))
 assert.equal(v.model,finishes[v.paint][0])
 assert.ok(!plates.has(v.plate))
 plates.add(v.plate)
}
assert.deepEqual([...registrations.values()].filter(a=>a.paint===2).map(a=>a.id),[802])
for(let d=.4;d<ringLength;d+=.7){
 for(const side of [-1.73,1.73]){
  const {x,z}=ringAt(d,side),q=projectLane(x,z,'ring')
  assert.ok(q.on&&Math.abs(q.side-side)<.04)
  assert.ok(ringDistance(q.d,d)<.32)
 }
}
for(let d=0;d<end;d+=.98){
 const {x,z}=coastPoint(d,1.92),q=projectLane(x,z,'coast')
 assert.ok(q.on&&Math.abs(q.side-1.92)<.03)
}
assert.equal(mallSlots.length,68)
for(const id of ['D07','D08','D10','D11'])assert.ok(!mallSlots.some(b=>b.name===id))
for(const b of bays){
 assert.ok(ringCrossings.every(d=>ringDistance(b.d,d)>b.half+2.7))
 for(const model in cars){
  const p={...b,model}
  assert.ok(inBay(p,b,0))
  assert.ok(!inBay({...p,yaw:p.yaw+Math.PI/2},b))
  for(const f of [-1,1])for(const s of [-1,1]){
   const {x,z}=carPoint(p,cars[model].length*.5*f,cars[model].width*.5*s)
   const loc=projectLane(x,z,'ring')
   assert.ok(!loc.on&&loc.side> -6.18,b.name+' / '+model+' / '+loc.side)
  }
 }
}
for(const a of allocated){
 const p={...a.bay,model:a.model}
 assert.ok(inBay(p,a.bay,0))
 for(const b of allocated){
  if(a===b)continue
  const {x,z,yaw}=b.bay
  const {length,width}=cars[b.model]
  assert.ok(!contact(p.x,p.z,p.yaw,x,z,length/2+.42,width/2+.42,yaw,p))
  for(const side of [-1.36,1.36]){
   const at=carPoint(p,.12,side)
   assert.ok(!contact(x,z,yaw,at.x,at.z,.213,.213,0,b))
  }
 }
}
assert.ok(inBay(garage,playerBay))
const initial={x:15,z:5.05,yaw:Math.PI+.155}
const c={car:{...initial,cargo:[{goods:'ball'}],fuel:78},driving:true}
alignStarter(c)
assert.deepEqual(c.car.x,initial.x)
c.driving=false;alignStarter(c)
assert.deepEqual(c.car,{...garage,cargo:[{goods:'ball'}],fuel:78})
assert.equal(spotFree(playerBay,[c.car]),false)
const moved={...initial,z:5.22}
c.car={...moved};alignStarter(c);assert.deepEqual(c.car,moved)
console.log(plates.size,'registered vehicles verified. Checked kerbs, bay fit, door clearance and imported parking positions.')
