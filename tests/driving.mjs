import assert from 'node:assert/strict'
import {Drive,garage,relative,carPoint} from '../src/driving.js'
import {footing} from '../src/snow.js'
import {createCareer} from '../src/career.js'
import {closing,contact} from '../src/contacts.js'
import {initialise,runEngine,failure,service,bill,tank,damage,fuelQuote,price} from '../src/maintenance.js'
import {held,hold,transfer,capacity,sip} from '../src/belongings.js'

const clear=footing(0,0),snow=footing(.21,.3)
assert.ok(closing({model:'m4'},0,0,0,2.2,0,.1,.1))
assert.equal(closing({model:'mini'},0,0,0,2.2,0,.1,.1),undefined)
assert.ok(closing({model:'w212'},0,0,Math.PI/2,0,2.2,.1,.1))
assert.equal(closing({model:'fiat'},0,0,Math.PI/2,0,2.2,.1,.1),undefined)
function route(hz){
 const d=new Drive(),p={...garage}
 function run(n,keys){
  for(let i=0;i<hz*n;i++)d.advance(p,1/hz,keys,clear,0,()=>false)
 }
 d.signalTo('left')
 run(1,{KeyW:true,KeyA:true})
 assert.ok(p.yaw>garage.yaw&&d.speed>4)
 run(1,{KeyW:true})
 assert.equal(d.signal,'')
 run(1,{Space:true})
 assert.equal(d.speed,0)
 run(1,{KeyS:true})
 assert.ok(d.speed<0)
 return [p.x,p.z,p.yaw,d.speed].map(x=>x.toFixed(6))
}
assert.deepEqual(route(30),route(60))
assert.deepEqual(route(30),route(120))
const door=carPoint(garage,.5,-1.45)
assert.ok(Math.abs(relative(garage,door.x,door.z)[1]+1.45)<1e-6)
function stop(grip,wet){
 const d=new Drive(),p={x:0,z:0,yaw:0}
 d.speed=10
 for(let i=0;i<180&&d.speed;i++)d.advance(p,1/30,{Space:true},grip,wet,()=>false)
 assert.equal(d.speed,0)
 return p.x
}
assert.ok(stop(snow,0)>stop(clear,1)&&stop(clear,1)>stop(clear,0))
const d=new Drive(),p={x:0,z:0,yaw:0}
d.speed=17
d.advance(p,.14,{KeyW:true},clear,0,x=>x>1)
assert.ok(p.x<=1&&p.x>.8&&!d.speed)
d.signalTo('hazard');d.wipers=2;d.accessories(.44)
assert.ok(!d.flash&&d.sweep>0)
d.wipers=0
for(let i=0;i<22;i++)d.accessories(1/30)
assert.equal(d.sweep,0)
const c=Object.assign(createCareer(),{car:{...garage,cargo:[]},hand:7,energy:10,bag:['ball']})
assert.equal(held(c).sips,2)
assert.ok(sip(c))
transfer(c,'store')
assert.equal(c.hand,null)
transfer(c,'pack',0)
const load=JSON.parse(JSON.stringify(c))
transfer(load,'take',0)
assert.equal(load.sips,1)
assert.ok(sip(load)&&!sip(load))
assert.equal(load.energy,32)
transfer(load,'take',0)
assert.deepEqual(load.bag,['ball'])
assert.equal(load.car.cargo.length,0)
for(let i=0;i<capacity;i++){hold(c,{id:0});transfer(c,'store')}
assert.equal(c.car.cargo.length,capacity)
assert.equal(c.hand,0)
transfer(c,'take',0)
assert.equal(c.car.cargo.length,capacity)
console.log('Driving at 30/60/120 Hz, turns, collision, traction, wipers, coffee and cargo passed')

const old=initialise({x:0,z:0,yaw:0,fuel:0,cargo:[{id:0}]})
assert.equal(old.fuel,0)
assert.equal(old.cargo.length,1)
assert.equal(bill(old),0)
const sideImpact=initialise({x:104,z:-5,health:{front:90}})
assert.equal(sideImpact.health.leftMirror,100)
damage(sideImpact,'left',4.5,16)
assert.equal(sideImpact.health.leftMirror,0)
assert.equal(sideImpact.health.rightMirror,100)
const affected=Object.assign(createCareer(),{car:initialise(JSON.parse(JSON.stringify(sideImpact)))})
const quoteBefore=bill(affected.car)
service(affected,'leftMirror')
assert.equal(affected.car.health.leftMirror,100)
assert.equal(bill(affected.car),quoteBefore-100)
assert.ok(affected.car.health.left<100)
const wall=(p,x,z,yaw)=>closing(p,x,z,yaw,6,0,.2,5)
function hitPost(hz,speed,offset){
 const p=initialise({x:0,z:0,yaw:0}),car=new Drive()
 car.speed=speed
 for(let i=0;i<hz;i++)car.advance(p,1/hz,{},clear,0,(...args)=>closing(p,...args,6,offset,.13,.13))
 assert.ok(!failure(p))
 return p
}
const knock=hitPost(60,5,0),direct=hitPost(60,12,0),hard=hitPost(60,21,0)
assert.ok(knock.health.front>direct.health.front&&direct.health.front>hard.health.front)
assert.equal(direct.health.engine,100)
assert.ok(hard.health.engine>40&&hard.health.cooling<60&&hard.health.leftMirror===100)
const scrape=hitPost(60,12,1)
assert.ok(scrape.x>7&&scrape.z<0&&scrape.yaw>0&&scrape.health.right<100&&scrape.health.front===100)
assert.deepEqual(scrape,hitPost(30,12,1))
assert.deepEqual(scrape,hitPost(120,12,1))
assert.ok(hitPost(60,12,-1).yaw<0)
console.log('Rounded pole contacts, local damage and glancing deflections at 30/60/120 Hz passed')
for(const hz of [30,60,120]){
 const p=initialise({x:0,z:0,yaw:0}),car=new Drive()
 car.speed=21
 for(let j=0;j<hz;j++)car.advance(p,1/hz,{KeyW:true},clear,0,(...args)=>wall(p,...args))
 assert.equal(p.health.front,0)
 assert.equal(p.health.rear,100)
 assert.equal(p.health.engine,0)
 assert.ok(failure(p)&&p.x<3.45)
 const x=p.x
 for(let j=0;j<hz;j++)car.advance(p,1/hz,{KeyS:true},clear,0,(...args)=>wall(p,...args),1)
 assert.ok(p.x<x-.6)
}
assert.equal(contact(0,0,0,0,-1,.4,.3).side,'left')
assert.equal(contact(0,0,0,-2,0,.5,.5).side,'rear')
assert.ok(!closing({x:3.7,z:0,yaw:0},3.65,0,0,6,0,.2,5))
assert.ok(closing({x:3.7,z:0,yaw:0},3.75,0,0,6,0,.2,5))
const hot=initialise({fuel:1,x:104,z:-5})
hot.health.cooling=0
for(let i=0;i<600;i++)runEngine(hot,.1,0,1)
assert.equal(hot.health.engine,0)
const owner=Object.assign(createCareer(),{car:hot})
const budget=owner.cash
const start=owner.date
service(owner,'five')
assert.equal(owner.cash,budget)
const quote=bill(hot)
service(owner,'repair')
assert.equal(owner.date,start+30)
assert.equal(owner.cash,budget-quote)
assert.equal(bill(hot),0)
Object.assign(hot,{x:82,z:1})
service(owner,'fill')
assert.equal(owner.date,start+32)
assert.equal(hot.fuel,tank)
runEngine(hot,1,3000,1)
assert.equal(hot.fuel,0)
const stored=initialise(JSON.parse(JSON.stringify(hot)))
assert.equal(stored.fuel,0)
const order=Object.assign(createCareer(),{car:initialise({x:81,z:1,fuel:10}),cash:400})
for(const invalid of [0,-1,.4,NaN,Infinity,2000,'200']){
 assert.equal(fuelQuote(order.car,invalid),null)
}
service(order,500)
assert.equal(order.cash,400)
assert.equal(order.car.fuel,10)
service(order,250)
assert.equal(order.cash,150)
assert.equal(order.car.fuel,10+250/price)
order.car.fuel=tank-.01
service(order,1)
assert.equal(order.car.fuel,tank)
assert.equal(order.cash,149)
service(order,'fill')
assert.equal(order.cash,149)

// A broken engine must be repairable just before and at kickoff.
for(const [job,remaining,elapsed] of [['engine',12,10],['engine',3,3],['engine',0,0],['repair',5,5],['repair',0,0]]){
 const c=createCareer()
 const kickoff=c.next
 c.date=kickoff-remaining
 c.car=initialise({x:104,z:-5,heat:1,health:{engine:0,front:50}})
 const fee=job==='repair'?bill(c.car):1000
 c.cash=fee-1
 assert.equal(service(c,job),'Bakiyen yetersiz.')
 assert.equal(c.date,kickoff-remaining)
 assert.equal(c.car.health.engine,0)
 c.cash=fee+42
 service(c,job)
 assert.equal(c.cash,42)
 assert.equal(failure(c.car),'')
 assert.equal(c.car.heat,0)
 assert.equal(c.car.health.engine,100)
 assert.equal(c.car.health.front,job==='repair'?100:50)
 assert.equal(c.date,kickoff-remaining+elapsed)
 assert.equal(c.next,kickoff)
}
const stranded=createCareer()
stranded.car=initialise({x:82,z:1,fuel:0})
stranded.date=stranded.next-1
stranded.cash=6*price
service(stranded,'five')
assert.equal(stranded.date,stranded.next)
service(stranded,price)
assert.equal(stranded.date,stranded.next)
assert.equal(stranded.car.fuel,6)
assert.equal(stranded.cash,0)
console.log('Workshop and petrol station available through kickoff without skipping the match')

function accelerate(hz){
 const drive=new Drive(),p=initialise({x:0,z:0,yaw:0})
 let highest=0,shifted=false
 for(let i=0;i<hz*6;i++){
  drive.advance(p,1/hz,{KeyW:true},clear,0,()=>false)
  if(drive.rpm<highest-500&&drive.gear>1)shifted=true
  highest=Math.max(highest,drive.rpm)
 }
 assert.ok(drive.gear>=3&&shifted&&drive.speed>19)
 for(let i=0;i<hz*4;i++)drive.advance(p,1/hz,{Space:true},clear,0,()=>false)
 assert.equal(drive.speed,0);assert.equal(drive.gear,1)
 return [p.x,drive.rpm,p.grime].map(n=>n.toFixed(5))
}
assert.deepEqual(accelerate(30),accelerate(60))
assert.deepEqual(accelerate(30),accelerate(120))
console.log('Custom amounts, overfill, insufficient balance and automatic gears at 30/60/120 Hz passed')
console.log('Directional damage, low-speed recovery, overheating, engine failure, repair and fuel passed')
