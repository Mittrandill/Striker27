import {group,box,cyl,label,batch,finish,PI,scene,prepareModels,max,hypot} from './engine.js'
import {cityPerson} from './civic-staff.js'
import {patrolCar,van} from './civic-motors.js'
import {cityLoop,lineStops,offset} from './municipal-routes.js'
import {unit,driveUnit} from './traffic-flow.js'
import {Response} from './response.js'
import {closestStop,timetable} from './households.js'
import {board,alight,atSeat} from './riders.js'
import {driver,showCar} from './vehicles.js'

function lineMarkers(w){
 const p=group(w.static),steel=finish('enamel','#26363f')
 for(const a of lineStops){
  const {x,z,yaw}=offset(a,-1.082,0),stand=group(p,x,0,z)
  stand.rotation.y=yaw
  cyl(stand,.043,.062,2.481,0,1.237,0,steel,10)
  cyl(stand,.107,.117,.182,0,.096,0,steel,10)
  box(stand,.75,.573,.085,0,2.269,0,steel,.032)
  box(stand,.443,.638,.08,0,1.357,0,'#f5eedd',.016)
  for(const s of [-1,1]){
   label(stand,'27A',.71,.303,0,2.381,.047*s,'#076556','#fff5c9',s>0?0:PI)
   label(stand,a.name,.711,.201,0,2.114,.047*s,'#fff6db','#053d3e',s>0?0:PI)
   for(let j=0;j<7;j++)box(stand,.27-j%3*.053,.013,.006,0,1.56-j*.065,s*.042,steel)
  }
  w.wall(x,z,.164,.164)
  w.hotSpot(a.x,a.z,'line:'+a.i,'27A · '+a.name,1.372)
  batch(stand)
 }
}

export function motorView(v,w,dt,warm){
 const {model:q,point:p}=v,d=q.userData,c=w.c
 if(v.hidden||!p){q.visible=false;return}
 const dist=hypot(c.x-p.x,c.z-p.z)
 if(d.cabin){
  q.visible=dist<58
  d.cabin.visible=d.trim.visible=dist<29
 }else showCar(q,dist)
 if(!q.visible)return
 q.position.set(p.x,(v.height||0)+(w.snow?.active?w.snow.depth(p.x,p.z)*.18:0),p.z)
 q.rotation.y=p.yaw+(v.backing?PI:0)
 const steering=v.steer||0
 if(d.lights)d.lights.visible=!v.off&&(warm>.36||v.urgent||w.weather.climate.rain>.31)
 if(d.flash)d.flash(v.urgent||v.beacon,w.clock)
 if(dist<23)d.driver?.userData.observe?.(dt,steering)
 for(const wheel of d.wheels){
  if(wheel.parent.position.x>0)wheel.parent.rotation.y=steering
  wheel.rotation.z-=dt*(v.backing?-1:1)*v.speed/wheel.userData.radius
 }
 if(v.speed&&w.snow?.active)w.snow.vehicle(v,p,v.speed,dt)
}

export class TownLine{
 constructor(st){
  const w=st.world
  this.w=w;this.st=st
  const state=this.state=(w.c.civic??={}).line??={d:276,next:6,hold:0,on:[]}
  this.v=unit(van(),cityLoop,state.d)
  const o=cityPerson(w,815,lineStops[6].x,lineStops[6].z)
  board(o,this.v)
  this.driver=o
  this.riders=[]
  this.waiting=new Map()
  if(state.date!=null&&Math.abs(w.c.date-state.date)>14)state.on=[]
  for(const a of state.on){
   const rider=w.walkers.find(o=>o.id===a.id)
   if(rider&&!rider.aboard&&rider!==w.companion)this.enter(rider,a.to,false)
  }
  state.on=this.riders.map(({o,to})=>({id:o.id,to}))
 }
 jump(){
  // After a night indoors or a long activity, rebuild each commute
  // from the current timetable instead of carrying yesterday's riders.
  this.waiting.clear()
  for(const {o} of this.riders)if(o.vehicle===this.v)alight(o,o.workplace||o)
  this.riders.length=0
  this.state.on=[]
 }
 get accepting(){
  const t=this.w.c.date%1440
  return t>=324&&t<=1408
 }
 enter(o,to,save=true){
  const reserved=this.st.aboard||this.w.trip?.from===this.state.next
  if(this.riders.length>=(reserved?5:6)||o.aboard||o.chatting)return false
  board(o,this.v)
  this.riders.push({o,to})
  if(save)this.state.on.push({id:o.id,to})
  this.waiting.delete(o.id)
  return true
 }
 queue(o,at,to){
  if(o.aboard||at===to)return
  this.waiting.set(o.id,{o,at,to})
 }
 stop(){
  const {state}=this,at=state.next,a=lineStops[at]
  this.riders=this.riders.filter(({o,to},i)=>{
   if(at!==to){
    // On a long loop a break may have started since boarding. If the
    // right stop for the new destination comes first, get off here.
    const plan=timetable(this.w.c,o.id)
    if(plan?.key!=='break'||closestStop(plan.breakAt)?.i!==at)return true
   }
   const p=offset(a,.336*(i%3)-.13,.287*Math.floor(i/3))
   alight(o,p,a.yaw)
   o.arrived=at
   this.w.routines?.arrival(o,at)
   return false
  })
  state.on=this.riders.map(({o,to})=>({id:o.id,to}))
  for(const {o,at:from,to} of this.waiting.values()){
   if(from===at&&!o.closed&&hypot(o.x-a.x,o.z-a.z)<2.28)this.enter(o,to)
  }
  state.hold=4.56
  state.station=at
  state.next=(at+1)%lineStops.length
 }
 update(dt){
  const {v,state,w}=this
  if(!this.accepting)for(const {o} of this.waiting.values())w.routines?.arrival(o)
  const sleep=!this.accepting&&!this.riders.length&&!this.st.aboard
  if(sleep){
   v.hidden=true;v.speed=0;v.point=null
   return
  }
  v.hidden=false
  if(state.hold>0){
   state.hold=max(0,state.hold-dt)
   v.point=cityLoop.at(v.d)
   v.speed=0
  }else{
   const dest=lineStops[state.next]
   if(driveUnit(this.st,v,dt,8.726,cityLoop.gap(v.d,dest.d))){
    v.d=dest.d;v.speed=0;this.stop()
   }
   state.d=v.d
  }
  this.driver.x=v.point.x;this.driver.z=v.point.z
  for(const [i,{o}] of this.riders.entries())atSeat(w,o,v,this.st.aboard&&i>0?i+1:i,dt)
 }
}

export function startServices(st){
 const w=st.world
 lineMarkers(w)
 st.medical=new Response(st)
 st.line=new TownLine(st)
 if(w.town?.train){
  const model=w.town.train
  const car=st.train={id:821,model,point:model.position}
  const o=w.walkers.find(walker=>walker.id===821)
  if(o){
   board(o,car);o.activity='Aster Ekspresi · Makinist kabininde'
   car.engineer=driver(model,[14.396,2.49,-.602],0,o.id)
  }
 }
 const patrol=st.patrol=unit(patrolCar(),cityLoop,w.c.civic?.beat??168)
 const level=scene
 patrol.model.userData.ready.then(()=>prepareModels(level,[patrol.model]))
 patrol.driver=w.walkers.find(o=>o.id===811)
 board(patrol.driver,patrol)
 st.others=[st.medical.v,st.line.v,patrol]
 st.moving=[...st.traffic,...st.others]
}
export function serviceTick(st,dt,warm){
 const w=st.world,v=st.patrol
 if(!v)return
 if(st.train?.model.visible)st.train.engineer?.userData.observe?.(dt,0)
 st.medical.update(dt)
 st.line.update(dt)
 v.beacon=st.medical.v.urgent&&hypot(v.point.x-st.medical.v.point.x,v.point.z-st.medical.v.point.z)<21
 driveUnit(st,v,dt,6.78)
 w.c.civic.beat=v.d
 v.driver.x=v.point.x;v.driver.z=v.point.z
 for(const unit of st.others)motorView(unit,w,dt,warm)
}
