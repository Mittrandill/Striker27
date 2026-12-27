import assert from 'node:assert/strict'
import {people,byId} from '../src/cast-list.js'
import {addressOf,timetable,chooseLine} from '../src/households.js'
import {cityLift} from '../src/civic-sites.js'
import {district} from '../src/lots.js'
import {parkingPlan,roadTrip,handover,joinRing} from '../src/garage-routes.js'
import {fleetDirectory,servicePlates,moorings,parkingAddress} from '../src/transport.js'
import {registrations,inBay} from '../src/motor-pool.js'
import {cars} from '../src/car-specs.js'
import {contact} from '../src/contacts.js'
import {lineStops,cityLoop} from '../src/municipal-routes.js'
import {ringAt} from '../src/road-plan.js'
import {Taxi} from '../src/street-taxi.js'
import {ResidentCars} from '../src/resident-cars.js'
import {Vector3,Euler} from 'three'

const {abs,hypot,cos,sin}=Math
const weather=[{rain:0},{rain:.81},{snow:.74}]
const modes=new Set(),homes=new Set()
const c={date:630,next:2310,climate:{sky:0},x:4,z:-13,civic:{}}
for(const p of people){
 const home=addressOf(p.id)
 assert.ok(home?.name,p.name)
 homes.add(home.parcel)
 if(home.parcel!=='solis'){
  assert.deepEqual(district[home.parcel].approach,[home.x,home.z])
  assert.ok(!district[home.parcel].home)
 }
 for(const [i,sky] of weather.entries())for(const date of [0,210,418,635,746,908,1024,1191,1320,1439,2050]){
  const t=timetable({...c,date},p.id,sky)
  assert.equal(t.wet,i>0)
  assert.ok(t.home===home)
  assert.ok(t.leave<t.open&&t.open<t.close&&t.close<t.back,p.id+' shift')
  assert.ok(t.next.at>date&&t.next.at<=date+1440)
  assert.ok(t.activity&&t.label)
  modes.add(t.commute)
 }
}
assert.deepEqual([...modes].sort(),['bus','car','taxi','walk'])
assert.ok(homes.size>=40)
for(const [i,j] of [[325,231],[665,666],[731,732],[732,733]])assert.equal(addressOf(i),addressOf(j))
assert.equal(timetable(c,235,weather[1]).duty,'Kitap resimliyor')
assert.notEqual(timetable(c,234,weather[0]).duty,timetable(c,234,weather[1]).duty)
assert.equal(timetable(c,237,weather[1]).commute,'taxi')
assert.equal(timetable(c,237,weather[0]).commute,'bus')
assert.ok(chooseLine(lineStops[10],lineStops[1],true)?.distance>0)
const plate=new Set()
for(const [id,vehicle] of fleetDirectory){
 assert.ok(byId.has(id)&&vehicle.name)
 assert.ok(!plate.has(vehicle.plate));plate.add(vehicle.plate)
}
assert.equal(moorings.length,7)
assert.equal(plate.size,registrations.size+Object.keys(servicePlates).length+7)
const occupied=[]
for(const [id,v] of parkingPlan){
 const model=registrations.get(id).model
 for(const b of new Set([v.home,v.work,v.visit].filter(Boolean))){
  assert.ok(inBay({...b,model},b,0),id+' in '+b.name)
  if(b.area==='Vine')continue
  const {length,width}=cars[model]
  for(const o of occupied)assert.ok(!contact(o.x,o.z,o.yaw,b.x,b.z,length/2,width/2,b.yaw,o),id+' occupied')
  occupied.push({...b,id,model})
  const p=handover(b)
  assert.ok(!contact(b.x,b.z,b.yaw,p.x,p.z,.21,.21,0,{model}))
 }
}
let routes=0
for(const [id,v] of parkingPlan){
 const model=registrations.get(id).model
 for(const out of [true,false]){
  const dir=id%2?-1:1
  const a=v.home,b=v.visit||v.work
  const start=out?a:b,end=out?b:a
  const {forward,reverse,limit}=v.motorist?joinRing(a,out,dir):roadTrip(start,end)
  const entry=b=>b?.area==='Vine'?cityLift:b||ringAt(limit,dir*1.73)
  const from=entry(start),to=entry(end)
  const p=(reverse||forward).at(0),q=forward.at(forward.length)
  assert.ok(hypot(p.x-from.x,p.z-from.z)<.053,id+' start')
  assert.ok(hypot(q.x-to.x,q.z-to.z)<.053,id+' end')
  assert.ok(abs(sin(p.yaw-from.yaw))<.15&&abs(sin(q.yaw-to.yaw))<.15,id+' alignment')
  if(reverse)assert.ok(cos(reverse.at(reverse.length).yaw-forward.at(0).yaw)<-.973,id+' reverse')
  for(const path of [reverse,forward].filter(Boolean)){
   for(let d=0;d<path.length;d+=.32){
    const p=path.at(d)
    for(const car of occupied){
     if(car.id===id||abs(car.x-p.x)>6||abs(car.z-p.z)>6)continue
     const {length,width}=cars[car.model]
     assert.ok(!contact(p.x,p.z,p.yaw,car.x,car.z,length/2+.072,width/2+.072,car.yaw,{model}),id+' path vs '+car.id)
    }
   }
  }
  routes++
 }
}

// A full reload in a manoeuvre must retain the same owner, plate,
// direction, fare and progress. No second actor may be left on the pavement.
function motorWorld(save){
 const actor=id=>({id,x:0,z:0,q:{root:{position:new Vector3(),rotation:new Euler()}}})
 const walkers=[...registrations.keys(),233].map(actor)
 const world={walkers,walls:[],c:structuredClone(save)}
 const list=Array.from(registrations.values(),r=>({userData:{ownerId:r.id,plateText:r.plate,...cars[r.model]},position:new Vector3(),rotation:new Euler()}))
 const traffic=list.slice(-10).map((model,i)=>({model,d:17*i,dir:i%2?-1:1,id:model.userData.ownerId}))
 const st=world.streets={world,traffic,others:[],line:{waiting:new Map()}}
 const fleet=st.fleet=new ResidentCars(st,list)
 const taxi=st.taxi=new Taxi(st)
 taxi.restore()
 return {world,fleet,taxi,st}
}
const {world,fleet,taxi}=motorWorld(c)
assert.equal(fleet.registry.size,33)
assert.equal(fleet.registry.get(802).driver.vehicle,fleet.registry.get(802))
const iris=fleet.registry.get(201),maya=fleet.registry.get(244)
assert.ok(iris.parked)
fleet.begin(iris,'work','home')
fleet.begin(maya,'work','home')
iris.d=42.372;maya.d=1.73;iris.speed=4.8
assert.ok(maya.backing&&iris.driver.aboard)
taxi.enter(world.walkers.find(o=>o.id===233),16)
taxi.hold=.917
fleet.snapshot();taxi.snapshot()
const restore=motorWorld(JSON.parse(JSON.stringify(world.c)))
for(const m of [iris,maya]){
 const n=restore.fleet.registry.get(m.id)
 assert.equal(m.d,n.d)
 assert.equal(m.speed,n.speed)
 assert.equal(m.backing,n.backing)
 assert.equal(n.driver.vehicle,n)
 assert.equal(n.parked,null)
 assert.equal(n.model.userData.plateText,m.model.userData.plateText)
 assert.ok(!n.driver.q.root.visible)
 assert.ok(!restore.st.parked.includes(n.model))
 assert.equal(restore.st.moving.filter(v=>v.id===m.id).length,1)
 assert.ok(parkingAddress(n))
}
assert.equal(restore.taxi.v.fare.id,233)
assert.equal(restore.taxi.to,16)
assert.equal(restore.taxi.hold,.917)
assert.equal(restore.taxi.v.fare.vehicle,restore.taxi.v)
assert.equal(restore.taxi.v.driver.id,802)
console.log(people.length+' schedules, '+homes.size+' properties, '+plate.size+' registrations, '+routes+' parking routes, reverse and passenger save/reload passed')
