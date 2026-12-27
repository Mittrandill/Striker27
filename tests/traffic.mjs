import assert from 'node:assert/strict'
import {cityLoop,lineStops,offset,ambulanceRoute as med, responseSites} from '../src/municipal-routes.js'
import {stopForSignal} from '../src/traffic-code.js'
import {ringStep} from '../src/ring-traffic.js'
import {unit,driveUnit,givesWay,junction,hazard} from '../src/traffic-flow.js'
import {motorists} from '../src/motor-pool.js'
import {cars} from '../src/car-specs.js'
import {ringAt,ringLength} from '../src/road-plan.js'
const {abs,cos,sin,hypot}=Math
function motor(ownerId,length,width){return {userData:{ownerId,length,width}}}
const compact=(t,digits=2)=>Number(t?.toFixed(digits))
function overlap(r,o){
 const a=r.point,b=o.point
 if(!a||!b||abs(a.x-b.x)>7||abs(a.z-b.z)>7)return 0
 const A=r.model.userData,B=o.model.userData
 const dy=a.yaw-b.yaw,c=abs(cos(dy)),s=abs(sin(dy)),x=b.x-a.x,z=b.z-a.z
 return Math.min(
  (A.length+B.length*c+B.width*s)*.5-abs(x*cos(a.yaw)-z*sin(a.yaw)),
  (A.width+B.length*s+B.width*c)*.5-abs(x*sin(a.yaw)+z*cos(a.yaw)),
  (B.length+A.length*c+A.width*s)*.5-abs(x*cos(b.yaw)-z*sin(b.yaw)),
  (B.width+A.length*s+A.width*c)*.5-abs(x*sin(b.yaw)+z*cos(b.yaw)))
}
function run(index=1,phase=607,dt=.05,seconds=245){
 const c={x:85,z:-48,date:phase}
 const traffic=[11,23,45,58,86,116,151,185,218,260].map((m,i)=>{
  const k=cars[motorists[i].model],d=m*ringLength/280,dir=i%2?-1:1
  return {id:800+i,d,dir,speed:3,model:motor(800+i,k.length,k.width),point:ringAt(d,dir*1.73)}
 })
 const line=unit(motor(815,5.96,2.04),cityLoop,276)
 const patrol=unit(motor(811,4.87,1.86),cityLoop,168)
 const ems=unit(motor(814,5.43,2.04),med)
 const others=[ems,line,patrol],moving=[...traffic,...others]
 const st={world:{c,walkers:[]},moving,others,traffic,at:ringAt,length:ringLength,priorityFor:p=>givesWay(ems,p),
  lights:{clearance:(p,lane,dir,front,speed,urgent=false)=>urgent?Infinity:stopForSignal(lane,dir,front,speed,c.date)}}
 const goal=responseSites[index].d,events=new Map()
 let next=6,stop=0,wait=4.21,stage=0,calls=0,completed=0
 const debug=v=>[v.id,compact(v.d,1),compact(v.speed,1),compact(v.point.x),compact(v.point.z),compact(v.side??v.offset??0),compact(v.junction),moving.filter(o=>hazard(v.point,v,o)<.12).map(o=>o.id)]
 let deckClear=Infinity
 const order=[]
 for(let i=0;i<seconds/dt;i++){
  const t=i*dt
  c.date+=dt*1.1
  junction(st)
  ems.urgent=stage!==0&&stage<4
  ems.rolling=stage===1||stage===3
  ems.reserveRear=stage===2||stage===1&&goal-ems.d<21
  if(stage===0||stage===2){
   wait-=dt
   if(wait<=0)stage++
  }else if(ems.rolling){
   const destination=stage===1?goal:med.length
   if(driveUnit(st,ems,dt,11.37,destination-ems.d)){
    stage++
    ems.speed=0;ems.d=destination
    if(stage===2){wait=17.01;calls++}
    if(stage===4)completed=t
   }
  }
  if(stop>0)stop-=dt
  else if(driveUnit(st,line,dt,8.726,cityLoop.gap(line.d,lineStops[next].d))){
   line.d=lineStops[next].d
   order.push([next,compact(t)])
   next=(next+1)%lineStops.length
   line.speed=0;stop=4.56
  }
  driveUnit(st,patrol,dt,6.78)
  for(const v of traffic)ringStep(st,v,c,dt)
  for(let j=1;j<moving.length;j++)for(let k=0;k<j;k++){
   const a=moving[j],b=moving[k]
   if(stage===2&&a===ems){
    const x=b.point.x-a.point.x,z=b.point.z-a.point.z,y=a.point.yaw
    const along=x*cos(y)-z*sin(y)
    if(along<0&&abs(x*sin(y)+z*cos(y))<1.72)deckClear=Math.min(deckClear,-along-b.model.userData.length*.5)
   }
   const depth=overlap(a,b),key=a.id+'-'+b.id
   if(depth>.055&&(!events.has(key)||events.get(key).depth<depth))events.set(key,{at:compact(t),depth:compact(depth),a:debug(a),b:debug(b)})
  }

 }
 const out={index,deckClear,calls,completed:compact(completed),stops:order.length,last:order.at(-1),events:[...events.values()]}

 return out
}

const cases=process.argv.includes('--stress')?10:1
for(let j=0;j<cases;j++)for(let i=0;i<8;i++){
 const phase=cases===1?[603,608,648,618,630,642,633,638][i]:603+i*5+j*7
 const dt=[.05,1/30,.068,1/24,1/60][j%5]
 const result=run(i,phase,dt,243)
 assert.equal(result.calls,1)
 assert.ok(result.completed&&result.completed<184,JSON.stringify(result))
 assert.ok(result.stops>=12,JSON.stringify(result))
 assert.deepEqual(result.events,[],JSON.stringify(result))
 assert.ok(result.deckClear>5.7,JSON.stringify(result))
}
console.log(8*cases,'emergency calls, priority at the coast junction, space for a stretcher and 27A passenger stops passed')
