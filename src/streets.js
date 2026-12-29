import {T,group,scene,batch,prepareModels,finish,mesh,PI,cos,sin,abs,arc,hypot} from './engine.js'
import {kerbCourse} from './kerbstones.js'
import {streetFittings} from './street-fittings.js'
import {streetCoating} from './street-coating.js'
import {Taxi} from './street-taxi.js'
import {ResidentCars} from './resident-cars.js'
import {cityPerson} from './civic-staff.js'
import {ringStep} from './ring-traffic.js'
import {car,showCar} from './vehicles.js'

import {ringLength,ringAt,ringCrossings} from './road-plan.js'
import {inLayBy,allocated,motorists} from './motor-pool.js'
import {startServices,serviceTick} from './town-line.js'
import {givesWay,junction} from './traffic-flow.js'
import {CrossingLights} from './crossing-lights.js'
import {liftWalk} from './civic-sites.js'
import {layBys} from './lay-bys.js'
import {alignStarter} from './driving.js'
export {roadPoints} from './road-plan.js'
export class Streets{
 constructor(world){
  this.length=ringLength
  this.at=ringAt
  this.world=world
  alignStarter(world.c)
  const p=group(world.static)
  const v=[],uv=[],idx=[]
  for(let j=0;j<=336;j++){
    for(const side of [-1,1]){
     const {x,z}=this.at(this.length*j/336,side*3.59)
     v.push(x,-.013,z);uv.push((side+1)/2,j/336)
    }
    const a=2*j
    if(j)idx.push(a-2,a-1,a,a,a-1,a+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  const steps=Math.ceil(this.length/1.21)
  const kerbs=kerbCourse(p,finish('brushed','#fbf8f5'))
  const crossings=ringCrossings
  mesh(p,g,streetCoating(this.length,crossings),0,0,0,false)
  for(let j=0;j<steps;j++){
   const d=this.length*j/steps,c=this.at(d)
   world.floors.add(c.x,-.013,c.z,this.length/steps+.26,7.18,cos(c.yaw),-sin(c.yaw))
   const crossing=crossings.some(mid=>abs(mid-d)<2.72)
   for(const side of [-1,1]){
    const u=this.at(d,3.62*side)
    if(side<0&&inLayBy(d))continue
    if(u.x>39&&u.z>4.82&&u.z<13.18)continue
    const b=this.at(d-.5*this.length/steps,3.62*side),e=this.at(d+.5*this.length/steps,3.62*side)
    kerbs.stone(b,e,crossing?.0115:.0475)
   }
  }
  layBys(p,this,steps,kerbs)
  kerbs.build()
  streetFittings(p,this,crossings)
  batch(p)
  this.lights=new CrossingLights(world)
  this.parked=allocated.map(v=>car(scene,v.paint,true,false,v))
  this.traffic=[11,23,45,58,86,116,151,185,218,260].map((d,i)=>({
    d:d*this.length/280,dir:i%2?-1:1,speed:3,model:car(scene,i,false,false,motorists[i]),id:motorists[i].id
  }))
  // Decode is shared per model, but paint, plates and drivers are per
  // instance. Bind the whole group to the light field before it can be
  // drawn, without waiting for unrelated models to finish loading.
  this.moving=this.traffic
  const level=scene,fleet=new Map()
  this.cars=[...this.parked,...this.traffic.map(v=>v.model)]
  for(const model of this.cars){
   if(!fleet.has(model.name))fleet.set(model.name,[])
   fleet.get(model.name).push(model)
  }
  for(const models of fleet.values()){
   Promise.all(models.map(m=>m.userData.ready)).then(()=>prepareModels(level,models))
  }
 }
 services(){
  const w=this.world
  for(const v of this.traffic)cityPerson(w,v.id,liftWalk.x,liftWalk.z,2.78)
  // Save the job location before a restored vehicle moves its actor.
  for(const o of w.walkers)o.workplace={x:o.x,z:o.z,y:o.q.root.position.y,yaw:o.q.root.rotation.y}
  startServices(this)
  this.fleet=new ResidentCars(this,this.cars)
  this.taxi=new Taxi(this)
  this.taxi.restore()
 }
 priorityFor(p){return givesWay(this.medical?.v,p)}
 update(c,dt,darkness=0,snow){
  this.darkness=darkness
  junction(this)
  this.lights.update(c,dt)
  this.taxi?.before(dt)
  this.fleet?.update(dt)
  serviceTick(this,dt,darkness)
  for(const p of this.parked){
   showCar(p,hypot(c.x-p.position.x,c.z-p.position.z))
   if(p.visible)p.position.y=p.userData.height||(snow?.active?snow.depth(p.position.x,p.position.z)*.18:0)
  }
  for(const v of this.traffic){
   if(this.fleet&&!v.ring)continue
   const grip=ringStep(this,v,c,dt,snow),p=v.model,point=v.point
   if(v.driver){v.driver.x=point.x;v.driver.z=point.z}
   const distance=hypot(c.x-point.x,c.z-point.z)
   showCar(p,distance)
   if(!p.visible)continue
   p.position.set(point.x,grip?snow.depth(point.x,point.z)*.18:0,point.z)
   if(grip)snow.vehicle(v,point,v.speed,dt)
   p.rotation.y=point.yaw+(v.dir===1?0:PI)
   const {wheels,lights}=p.userData
   if(lights)lights.visible=darkness>.37
   const tangent=this.at(v.d+v.dir*2.5).yaw
   const turn=arc(point.yaw,tangent)
   if(p.userData.taxi)p.userData.passenger?.(v.fare?.id,dt,turn)
   if(p.userData.local?.visible)p.userData.driver?.userData.observe?.(dt,turn)
   for(const wheel of wheels){
    if(wheel.parent.position.x>0)wheel.parent.rotation.y=turn
    wheel.rotation.z-=dt*v.speed/wheel.userData.radius
   }
  }
 }
}
