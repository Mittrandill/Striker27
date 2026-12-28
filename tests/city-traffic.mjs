import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {spec} from '../src/car-specs.js'
import {signs,signal,canCross,stopLine,stopForSignal,notice,totalDue,settleFines,penalties,Warden} from '../src/traffic-code.js'
import {cityLoop,lineStops,responseSites,ambulanceRoute,roadLane} from '../src/municipal-routes.js'
import {ambulanceBay,cityLift,centreGate} from '../src/civic-sites.js'
import {Pavements} from '../src/pavements.js'
import {beachPin} from '../src/beach-plans.js'
import {platform,operateLift} from '../src/vine-slot.js'

for(const s of signs){
 const t=640-s.delay
 const c=createCareer()
 c.car={model:"m4"}
 c.driving=true
 const front=spec(c.car).length/2
 assert.equal(signal(s,t),'green')
 assert.equal(signal(s,t+18),'amber')
 assert.equal(signal(s,t+21),'red')
 for(let m=0;m<32;m+=.25)if(canCross(s,t+m))assert.equal(signal(s,t+m),'red')
 for(const dir of [1,-1]){
  const lane={d:s.d-(stopLine+front+2)*dir,id:s.road}
  assert.equal(stopForSignal(lane,dir,front,5,t),Infinity)
  assert.equal(stopForSignal(lane,dir,front,7,t+19),Infinity)
  assert.ok(stopForSignal(lane,dir,front,1,t+19)<2)
  assert.ok(stopForSignal(lane,dir,front,7,t+22)<2)
  for(const dt of [13,25]){
   const w=new Warden()
   c.date=t+dt
   delete c.civic
   for(const gap of [1.21,.51,-.29,-.83,-1.01]){
    const p=s.at(s.d-(stopLine+front+gap)*dir,1.73*dir)
    c.x=p.x;c.z=p.z
    Object.assign(c.car,p,{yaw:p.yaw+(dir<0?Math.PI:0)})
    w.watch(c,.09,{speed:6})
   }
   assert.equal(penalties(c).length,dt===25?1:0,'signal '+s.id+' dir '+dir)
   if(dt===25)assert.equal(penalties(c)[0].kind,'light')
  }
 }
}
{
 const c=createCareer()
 notice(c,'light')
 assert.equal(totalDue(c),0)
 notice(c,'speed')
 assert.equal(penalties(c).length,1)
 c.date+=9
 notice(c,'speed',811)
 const resume=JSON.parse(JSON.stringify(c))
 assert.equal(totalDue(resume),45)
 resume.cash=44;settleFines(resume);assert.equal(resume.cash,44)
 resume.cash=100;settleFines(resume);settleFines(resume)
 assert.equal(totalDue(resume),0)
 assert.equal(resume.cash,55)
 resume.date+=1440;notice(resume,'direction')
 assert.equal(totalDue(resume),0)
}
for(const route of [cityLoop,ambulanceRoute]){
 assert.ok(route.length>528&&route.length<580)
 const first=route.at(0),last=route.at(route.length)
 assert.ok(Math.hypot(first.x-last.x,first.z-last.z)<.01)
 for(let d=.25;d<route.length;d+=.25){
  const a=route.at(d-.25),b=route.at(d),lane=roadLane(b)
  assert.ok(Math.abs(Math.hypot(a.x-b.x,a.z-b.z)-.25)<.004)
  assert.ok(Math.cos(a.yaw-b.yaw)>.994)
  if(route===cityLoop)assert.ok(lane.on)
 }
}
for(const {d,point} of lineStops)assert.deepEqual(cityLoop.at(d),point)
for(const {d,point} of responseSites)assert.deepEqual(ambulanceRoute.at(d),point)
assert.equal(ambulanceRoute.at(0).x,ambulanceBay.x)
{
 const c=createCareer()
 c.driving=true
 const w={c,auto:{drive:{},stopped:true,obstacle:()=>false,paths(){}},walkers:[]}
 c.car={model:"m4"}
 Object.assign(c.car,{...cityLift,cargo:[{goods:'ball'}]})
 assert.ok(platform(c.car))
 w.walkers.push({...cityLift})
 assert.ok(operateLift(w))
 w.walkers=[]
 assert.equal(operateLift(w),undefined)
 assert.ok(!c.driving&&c.car.store==='B3')
 assert.ok(Math.hypot(c.x-centreGate.x,c.z-centreGate.z)<.5)
 w.c=JSON.parse(JSON.stringify(c))
 assert.equal(operateLift(w),undefined)
 assert.ok(!w.c.car.store&&platform(w.c.car))
 assert.deepEqual(w.c.car.cargo,[{goods:'ball'}])
}
const riviera=lineStops.find(p=>p.name==='Riviera')
const route=new Pavements([]).route(riviera,{x:beachPin[2],z:beachPin[3]})
const crossing=signs[route.find(p=>p[2]!=null)?.[2]]
assert.ok(crossing&&crossing.at(crossing.d).x< -31,'Riviera must have a direct crossing to Aster')
console.log(signs.length,'crossings, both directions, fees, 27A, emergency access and restoring the car lift passed')
