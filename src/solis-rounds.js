import {family,harvested,nightAtFarm} from './farm-life.js'
import {orderFor,inFarm} from './solis-work.js'
import {pedestrian} from './pedestrians.js'

const {hypot,PI}=Math
// Stand beside the working area. Leave all four first-person cameras,
// the feeder slots and the path to the house clear.
const jobs={
 counter:[451.2,-86.07,0,'Tezgâh'],crates:[453.8,-84.51,-1.53,'Kasaları teslim alıyor'],
 door:[443.88,-101.75,0,'Veranda'],red:[429.1,-89.13,2.83,'Kırmızı traktör'],
 blue:[452.4,-90.06,2.52,'Mavi traktör'],
 feedHens:[421.64,-86.49,-2.71,'Kümes'],feedCows:[405.64,-86.43,-2.64,'Ahır'],
 harvestLemon:[462.25,-100.3,2.35,'Limonluk'],harvestVeg:[462,-83.93,1.64,'Bostan'],
 sort:[457.08,-85.1,-1.47,'Sebze kasaları'],shed:[455.1,-99.6,PI,'Evin yanı'],bench:[438.3,-110.56,-1.81,'Mutfak']
}
const indoors=family.map(({home},i)=>[...home,[1.6,-.45,-1.32][i],'Çiftlik evi'])
const lunch=[jobs.bench,jobs.door,jobs.shed]
function destination(c,i,wet){
 const t=c.date%1440
 if(nightAtFarm(c)||wet)return indoors[i]
 const order=orderFor(c).id
 const after=harvested(c,order),late=t>=885,pause=t>=720&&t<770
 if(pause)return lunch[i]
 if(i===0)return jobs[t<390||t>=1140?'door':after&&!late?'crates':'counter']
 const first=i===1?'feedCows':'harvestVeg',other=i===1?'feedHens':'harvestLemon'
 const start=order===other||(order!==first&&Math.floor(c.date/1440)%2)?other:first
 const last=start===first?other:first
 if(t<390||t>=1140)return jobs[i===1?'red':'crates']
 if(harvested(c,first)&&harvested(c,other))return jobs[i===1?late?'red':'blue':late?'door':'sort']
 if(harvested(c,start)||late&&!harvested(c,last))return jobs[last]
 return jobs[start]
}
function place(o,x,z){
 o.q.root.position.x=o.x=o.spot.x=x
 o.q.root.position.z=o.z=o.spot.z=z
}
function stop(o){
 o.commuting=false;o.pace=0;o.motion=null
}
function walk(w,o,dt){
 const route=o.farmRoute
 while(route.length&&hypot(route[0][0]-o.x,route[0][1]-o.z)<(route.length===1?.138:.071))route.shift()
 const {x,z}=o,near=hypot(w.c.x-x,w.c.z-z)<1.42
 if(!route.length||near){
  stop(o)
  return
 }
 const dx=route[0][0]-x,dz=route[0][1]-z,d=hypot(dx,dz)
 o.commuting=true;o.pose=''
 pedestrian(w,o,dx/d,dz/d,[1.13,1.34,1.49][o.i],dt,d)
 if(!inFarm(o.x,o.z)||w.paths.hits(o.x,o.z)){
  // A detour around another walker can leave us between a table corner
  // and the nearest half-metre cell. Slide along the free side first.
  const step=Math.min(1,o.pace*dt/d),nx=x+dx*step,nz=z+dz*step
  if(Math.abs(dz)>.16*d&&inFarm(x,nz)&&!w.paths.hits(x,nz)){
   place(o,x,nz);o.motion.vx=0
  }else if(Math.abs(dx)>.16*d&&inFarm(nx,z)&&!w.paths.hits(nx,z)){
   place(o,nx,z);o.motion.vz=0
  }else{
   place(o,x,z)
   stop(o)
   o.farmRoute=w.farmNav.route(o,o.farmGoal)
  }
 }else{
  o.spot.x=o.x;o.spot.z=o.z
 }
}
export function solisRounds(w,folk){
 const saved=w.c.envelope.work.family??=[]
 return (c,dt,weather)=>{
  const day=Math.floor(c.date/1440),wet=weather.rain>.53||weather.snow>.57
  for(const o of folk){
   const i=o.i,[gx,gz,angle,label]=destination(c,i,wet)
   let memory=saved[i]
   if(o.shiftDay!==day){
    const home=nightAtFarm(c)
    const first=home?family[i].home:family[i].out
    if(memory?.day!==day||!inFarm(memory.x,memory.z))memory=saved[i]={day,x:first[0],z:first[1],angle}
    if(w.paths.hits(memory.x,memory.z))place(o,...w.farmNav.stoppingPoint(memory.x,memory.z))
    else place(o,memory.x,memory.z)
    o.q.root.rotation.y=memory.angle
    o.shiftDay=day;o.farmGoal=null
   }
   if(o.farmGoal?.label!==label){
    const [x,z]=w.farmNav.stoppingPoint(gx,gz)
    o.staff.angle=angle
    o.farmGoal={x,z,label}
    o.farmRoute=w.farmNav.route(o,o.farmGoal)
    o.spot.name=family[i].name+' · '+label
   }
   walk(w,o,dt)
   memory.x=o.x;memory.z=o.z;memory.angle=o.q.root.rotation.y
  }
 }
}
