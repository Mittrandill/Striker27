import {parkingPlan,roadTrip,joinRing,handover} from './garage-routes.js'
import {spotFree,registrations} from './motor-pool.js'
import {ringAt,travelGap,projectLane} from './road-plan.js'
import {driveUnit,mergeSpace} from './traffic-flow.js'
import {timetable} from './households.js'
import {board,alight} from './riders.js'
import {byLift,cityLift,liftRoad} from './civic-sites.js'
import {cars} from './car-specs.js'

const {abs,cos,sin,max,min,hypot,PI}=Math
const homebound=a=>a.key==='home'||a.key==='back'
const lift=b=>b?.area==='Vine'
const visibleBay=b=>!lift(b)||b.height>0
const aisle=b=>!b?.area?null:b.area==='Altis'||b.area==='Cypress'?b.x>116?'east':'west':b.area
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const at=(b,spec)=>{
 const u=abs(cos(b.yaw)),v=abs(sin(b.yaw))
 return [b.x,b.z,(u*spec.length+v*spec.width)/2,(u*spec.width+v*spec.length)/2,false]
}
function pose(v,p){
 v.point=p
 v.driver.x=p.x;v.driver.z=p.z
}
function drive(v,value){
 const d=v.model.userData
 d.parked=!value
 if(d.driver)d.driver.visible=value
 if(!value&&d.lights)d.lights.visible=false
}
function keyOf(a){
 if(a.retired)return a.excursion&&a.key==='break'?'visit':'home'
 if(a.motorist)return a.key==='work'?'shift':'home'
 return a.key==='home'||a.key==='out'?'home':'work'
}

// A car emerging perpendicular to a lane must hold behind the kerb until
// its whole turning arc is clear. Following cars then stop before the arc,
// not in the space needed by the car already committed to the turn.
const limits={
 Vine:liftRoad,
 west:{x:99.951,z:-26,yaw:Math.PI,stop:3.867},
 east:{x:123.787,z:-26,yaw:Math.PI,stop:3.867},
 'Kulüp':{x:-41.578,z:-45.8,yaw:-2.412,stop:9.721}
}
export function permit(st,v,key,commit=false){
 const p=typeof key==='string'?limits[key]:key
 if(!p)return true
 const a=cos(p.yaw),b=sin(p.yaw)
 let safe=true
 for(const o of st.moving){
  if(o===v||!o.point||o.hidden)continue
  if(key==='Kulüp'&&v.plan[v.trip.from]?.area==='Kulüp'&&v.spin!==1){
   const lane=projectLane(o.point.x,o.point.z,'ring')
   if(lane?.on&&lane.d>196&&lane.d<238&&cos(o.point.yaw-lane.yaw)*o.dir<-.53){
    const gap=lane.d-217.924-o.model.userData.length*.5
    if(commit&&gap>-.27)o.junction=min(o.junction??Infinity,max(0,gap-.145))
    else if(gap<o.speed*1.118+.721)safe=false
    continue
   }
  }
  if(key==='Kulüp'&&o.ring&&o.dir>0){
   if(o.d<178||o.d>219)continue
   const gap=201.63-o.d-o.model.userData.length*.5
   if(commit&&gap>-.18)o.junction=min(o.junction??Infinity,max(0,gap))
   else if(gap<o.speed*1.118+.721)safe=false
   continue
  }
  const dx=o.point.x-p.x,dz=o.point.z-p.z
  if(abs(dx)>15||abs(dz)>15)continue
  const side=dx*b+dz*a
  const along=dx*a-dz*b
  if(abs(side)>(key==='Kulüp'?3.157:2.552)||cos(o.point.yaw-p.yaw)*o.dir<.478)continue
  const front=o.model.userData.length*.5
  const before=-along-front-p.stop
  if(along>front+3.615||before>14.75)continue
  if(!commit&&before<min(o.speed*1.12+1.021,7.58)){safe=false;continue}
  if(commit&&before>-.18)o.junction=min(o.junction??Infinity,max(0,before))
 }
 return safe
}

function holdLane(st,v){
 let b=v.plan[v.trip.from],key=v.dock
 if(v.backing)return Infinity
 if(b?.d!=null&&v.d<v.route.leave+2){
  const p=ringAt(b.d,-1.73)
  p.yaw+=PI;p.stop=3.524
  if(!v.committed&&!permit(st,v,p))return 0
  v.committed='kerb'
  permit(st,v,p,true)
  return Infinity
 }
 if(!key)return Infinity
 const pos=v.point,{x,z}=pos
 if(key==='Vine'){
  if(!lift(b)||z<liftRoad.z-4.2)return Infinity
 }else if(key==='Kulüp'){
  if(v.spin>0&&v.trip.from==='shift'||x< -48||x> -30.523||z> -29.756)return Infinity
 }else if(!b||aisle(b)!==key||z< -39.665||x<limits[key].x-5.753)return Infinity
 const limit=key==='Kulüp'?(b?.area==='Kulüp'?-46.604-x:z+35.71):
  key==='Vine'?0:-31.976-z
 if(v.committed!==key){
  if(limit>2.365)return Infinity
  if(!permit(st,v,key))return max(0,limit)
  v.committed=key
 }
 permit(st,v,key,true)
 return Infinity
}

// The traffic unit, parked car and driver are the same three objects all
// day. Only a bay reservation, a route and its progress are serialized.
export class ResidentCars{
 constructor(st,models){
  this.st=st;this.w=st.world
  const w=this.w,c=w.c
  this.registry=new Map()
  this.reserved=[]
  this.docks=new Map()
  this.last=c.date;this.timer=0
  this.column=null
  this.services=st.others
  const save=c.civic?.cars
  const resume=!!save&&Math.abs(c.date-save.date)<.55
  for(const model of models){
   const data=model.userData,id=data.ownerId
   const plan=parkingPlan.get(id),actor=w.walkers.find(o=>o.id===id)
   if(!plan||!actor)continue
   const v=st.traffic.find(m=>m.id===id)||{model,id}
   Object.assign(v,{driver:actor,plan,spin:v.dir,origin:v.d})
   this.registry.set(id,v)
   for(const b of new Set([plan.home,plan.work,plan.visit])){
    if(b&&!lift(b))this.reserved.push(at(b,cars[registrations.get(id).model]))
   }
   const saved=resume&&save.units?.[id]
   // Old distances along an approach to the west block have no meaning
   // on the coast. Retain stationary vehicles and all unaffected journeys.
   const moved=saved?.from&&!save.eastLift&&[saved.from,saved.to].some(k=>k==='transfer'||lift(plan[k]))
   this.restore(v,moved?{key:saved.from}:saved)
  }
  this.rebuild()
 }
 rebuild(){
  const st=this.st
  const all=Array.from(this.registry.values())
  st.parked=all.filter(v=>v.parked&&visibleBay(v.parked)).map(v=>v.model)
  st.others=this.services.concat(all.filter(v=>v.route))
  st.moving=st.traffic.filter(v=>v.ring).concat(st.others)
  this.dirty=false
  if(this.paths){
   this.w.auto?.paths()
   this.paths=false
  }
 }
 free(b){
  if(!visibleBay(b)||lift(b))return true
  const c=this.w.c
  return spotFree(b,[c,c.car?.store?null:c.car,c.bicycle])
 }
 removeWall(v){
  const wall=v.model.userData.wall
  if(!wall)return
  const i=this.w.walls.indexOf(wall)
  if(i>=0)this.w.walls.splice(i,1)
  delete v.model.userData.wall
  this.paths=true
 }
 park(v,b){
  const {model:m}=v
  this.removeWall(v)
  this.release(v)
  v.parked=b;v.ring=false;v.route=null;v.point=null;v.speed=v.side=v.offset=0
  v.dir=1;v.speed=0;v.wait=0;v.passing=false;v.shoulder=null
  v.trip=null;v.hidden=!visibleBay(b);v.backing=false
  v.pending=null;v.height=0
  m.userData.height=b.height||0
  m.visible=false
  drive(v,false)
  m.position.set(b.x,b.height||0,b.z);m.rotation.y=b.yaw
  if(!lift(b)){
   const wall=at(b,m.userData)
   this.w.walls.push(wall)
   m.userData.wall=wall
   this.paths=true
  }
  this.dirty=true
 }
 restore(v,saved){
  const {w}=this,o=v.driver,a=timetable(w.c,v.id)
  if(o.vehicle===v)alight(o,a.home)
  this.release(v)
  const occupied=o.aboard||o===w.companion||w.c.outing&&o.friend&&w.c.outing.i===o.i
  const key=occupied?'home':saved?.key||keyOf(a)
  v.pending=null
  if(!occupied&&saved?.from&&saved?.to){
   const {from,to}=saved
   this.begin(v,from,to,saved)
   return
  }
  if(v.plan.motorist&&key==='shift'){
   this.ring(v,saved?.d??v.origin,saved?.speed??3)
   return
  }
  let b=v.plan[key]||v.plan.home
  if(!this.free(b)){
   const other=b===v.plan.home?v.plan.work:v.plan.home
   b=other&&this.free(other)?other:this.reserve(v)
  }
  this.park(v,b)
  if(saved?.pending&&b===v.plan[key]){
   v.pending=saved.pending
   if(v.pending.queue&&!lift(b)&&v.pending.wait>=1.08){
    alight(o,handover(b),b.yaw);board(o,v);drive(v,true)
    o.activity='Parktan çıkış için yol bekliyor'
   }
  }
 }
 reserve(v){
  return v.plan.transfer??={...cityLift,name:'P−'+v.id,height:-2.44}
 }
 ring(v,d,speed){
  this.removeWall(v)
  this.release(v)
  Object.assign(v,{parked:null,pending:null,route:null,trip:null,ring:true,hidden:false,d,dir:v.spin,
    speed,offset:0,side:0,wait:0,passing:false,shoulder:null,height:0,backing:false})
  pose(v,ringAt(d,1.73*v.dir))
  board(v.driver,v);drive(v,true)
  v.driver.activity=timetable(this.w.c,v.id).duty
  this.dirty=true
 }
 cancel(o){
  const v=this.registry.get(o.id)
  if(!v?.parked||!v.pending)return
  if(o.vehicle===v){
   alight(o,handover(v.parked),v.parked.yaw)
   drive(v,false)
  }
  v.pending=null
  this.release(v)
 }
 request(o,dest,kind){
  const v=this.registry.get(o.id)
  if(!v?.parked||o.aboard)return false
  const a=o.agenda.plan
  const to=kind==='home'?'home':kind==='visit'?'visit':v.plan.motorist?'shift':a.retired?'home':'work'
  if(v.parked===v.plan[to]||!v.plan[to]&&to!=='shift')return false
  const b=v.parked
  if(to!=='shift'&&distance(o,dest)<12&&distance(o,handover(b))>17)return false
  const label=lift(b)?'Vine’dan aracını alıyor':'Aracına yürüyor · '+b.name
  if(!this.w.routines.walk(o,handover(b),'park',label))return false
  v.pending={to,kind,label}
  return true
 }
 embark(o){
  const v=this.registry.get(o.id)
  if(!v?.parked||!v.pending)return this.w.routines.arrival(o)
  const b=v.parked,a=o.agenda.plan
  if(homebound(a)&&v.pending.to!=='home'){
   this.cancel(o)
   return this.w.routines.arrival(o)
  }
  o.activity=lift(b)?'Aracını bekliyor':'Aracına biniyor'
  o.pace=0
  v.pending.queue=true
  v.pending.wait??=0
 }
 depart(v,dt){
  const {pending:s,parked:b,driver:o}=v
  if(!o||o.aboard&&o.vehicle!==v||o.chatting||o===this.w.companion||!s?.queue)return
  if(distance(o,handover(b))>1.79){this.cancel(o);return}
  s.wait+=dt
  if(!lift(b)&&s.wait>=1.08&&!o.aboard){
   board(o,v);drive(v,true);o.activity='Parktan çıkış için yol bekliyor'
  }
  if(!this.lock(v,b))return
  if(s.wait<(lift(b)?2.18:1.09))return
  const from=v.plan.home===b?'home':v.plan.work===b?'work':v.plan.visit===b?'visit':'transfer'
  this.begin(v,from,s.to)
 }
 begin(v,from,to,saved){
  const b=v.plan[from]||this.reserve(v),a=v.plan[to]
  const out=to==='shift',incoming=from==='shift'
  const path=out||incoming?joinRing(out?b:a,out,v.spin):roadTrip(b,a)
  const {reverse,forward}=path
  this.removeWall(v)
  const backing=saved?.backing??!!reverse
  Object.assign(v,{route:backing?reverse:forward,dir:1,backing,trip:{from,to,path},parked:null,ring:false,
   wait:0,offset:0,side:saved?.side||0,d:saved?.d||0,speed:saved?.speed||0,hidden:false,steer:0,
   passing:false,pending:null,shoulder:null,hold:saved?.hold??0,height:0})
  drive(v,true)
  const o=v.driver
  board(o,v)
  o.activity=to==='home'?'Arabayla dönüyor':to==='visit'?'Cypress’e gidiyor':out?'Servis turuna çıkıyor':'İşe gidiyor'
  if(o.agenda)o.agenda.step=null
  this.st.line.waiting.delete(o.id)
  pose(v,v.route.at(v.d,v.side))
  if(saved?.dock)this.acquire(v,saved.dock)
  this.dirty=true
 }
 acquire(v,key){
  v.dock=key
  this.docks.set(key,v)
 }
 lock(v,b){
  const key=aisle(b)
  if(!key)return true
  const current=this.docks.get(key)
  if(current&&current!==v)return false
  if(current===v)return true
  const c=this.w.c
  if(key==='Vine'&&((c.car&&!c.car.store&&byLift(c.car.x,c.car.z))||
    !c.driving&&byLift(c.x,c.z)||c.bicycle&&byLift(c.bicycle.x,c.bicycle.z)))return false
  this.acquire(v,key)
  return true
 }
 release(v){
  if(this.docks.get(v.dock)===v)this.docks.delete(v.dock)
  v.dock=null;v.committed=null
 }
 arrived(v){
  const {driver:o,trip:{to}}=v
  if(to==='shift')return this.ring(v,v.trip.path.limit,v.speed)
  const b=v.plan[to]
  this.park(v,b)
  alight(o,handover(b),b.yaw)
  const a=o.agenda
  a.plan=timetable(this.w.c,o.id)
  if(a.plan.key==='break'&&!homebound(a.plan)){
   this.w.routines.walk(o,a.plan.breakAt,'break',a.plan.label)
  }else this.w.routines.arrival(o)
 }
 routeStep(v,dt){
  const {w,st}=this,{trip,route,backing,d,plan,driver:o}=v
  const origin=plan[trip.from],end=plan[trip.to]
  const remaining=route.length-d
  if(plan.motorist&&trip.from==='shift'&&!lift(end)&&d<4&&end&&!v.dock&&!this.lock(v,end)){
   v.speed=0;return
  }
  if(backing||d<(route.leave??route.length)+4){
   if(origin?.area&&!v.dock&&!this.lock(v,origin)){v.speed=0;return}
  }else if(origin&&v.dock===aisle(origin))this.release(v)
  let goal=min(remaining,v.gateGap??Infinity)
  const onEntry=!backing&&end&&d>(route.enter??0)-4.181
  if(onEntry&&!this.lock(v,end))goal=max(0,(route.enter??0)-d-3.661)
  if(!backing&&end&&remaining<14&&!this.free(end))goal=min(goal,max(0,remaining-9))
  if(v.hold>0){v.hold=max(0,v.hold-dt);v.speed=0;return}
  const local=backing||d<(route.leave??route.length)+.841||d>(route.enter??0)-2.754
  const atGate=abs(v.point.x+64)<6.731&&abs(v.point.z+54)<3.5
  if(atGate&&w.access)w.access.open=1
  const x=v.point.x
  const target=backing?1.69:local?(x>163?11.08:atGate?2.81:remaining<9||d<8?2.42:4.321):8.87
  const prev=v.point,side=v.side
  driveUnit(st,v,dt,target,goal)
  const trial=v.point
  v.point=prev
  if(!mergeSpace(st,v,trial)){
   v.d=d;v.side=side;v.speed=0;v.point=prev
  }else v.point=trial
  o.x=v.point.x;o.z=v.point.z
  if(v.d<route.length-.018)return
  if(backing){
   v.backing=false;v.route=trip.path.forward;v.speed=0;v.d=0;v.hold=.586
   v.point=v.route.at(0);v.side=0;v.steer=0
   return
  }
  if(trip.to==='shift'&&!mergeSpace(st,v,ringAt(trip.path.limit,1.73*v.spin))){v.speed=0;return}
  this.arrived(v)
 }
 patrolStep(v){
  const o=v.driver,p=v.point
  if(!p)return
  o.x=p.x;o.z=p.z
  if(!v.returning||v.fare)return
  const b=v.plan.home,turn=joinRing(b,false,v.spin)
  const gap=travelGap(v.d,turn.limit,v.spin)
  if(gap>.029&&gap<this.st.length-1.041)return
  if(!lift(b)&&!this.lock(v,b))return
  const speed=v.speed
  this.begin(v,'shift','home',{d:gap>.1?this.st.length-gap:0})
  v.returning=false
  v.speed=min(4.65,speed)
 }
 jump(){
  for(const v of this.registry.values()){
   if(v.driver.chatting||v.driver===this.w.companion)continue
   v.returning=false
   this.restore(v)
  }
  this.rebuild()
 }
 update(dt){
  const c=this.w.c
  this.timer-=dt
  const check=this.timer<=0
  if(check)this.timer=.681
  // Everyone sees the same intersection grants, including cars registered
  // before the driver emerging from the lift.
  for(const v of this.registry.values())if(v.route)v.gateGap=holdLane(this.st,v)
  for(const v of this.registry.values()){
   if(v.ring){
    if(check){
     const a=timetable(c,v.id)
     v.returning=homebound(a)||a.key==='break'
     if(!v.returning&&!v.fare)v.driver.activity=a.duty
    }
    this.patrolStep(v)
   }else if(v.route)this.routeStep(v,dt)
   else if(v.pending)this.depart(v,dt)
  }
  if(this.dirty)this.rebuild()
 }
 snapshot(){
  const {c}=this.w,units={}
  for(const v of this.registry.values()){
   const {d,speed,side,trip,plan,parked,pending,hold,backing,dock}=v
   const key=v.ring?'shift':plan.home===parked?'home':plan.work===parked?'work':plan.visit===parked?'visit':'transfer'
   units[v.id]=trip?{from:trip.from,to:trip.to,d,speed,side,backing,hold,dock}:
    v.ring?{key,d,speed}:{key,pending:pending&&{...pending}}
  }
  c.civic.cars={date:c.date,units,eastLift:true}
 }
}
