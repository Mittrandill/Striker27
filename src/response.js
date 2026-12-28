import {ambulanceBay} from './civic-sites.js'
import {ambulanceRoute,offset,responseSites} from './municipal-routes.js'
import {unit,driveUnit} from './traffic-flow.js'
import {van} from './civic-motors.js'
import {stretcher,rollBed,holdBars} from './stretcher.js'
import {alight,board,portion,sequence,walkActor,mixPose} from './riders.js'
import {sound} from './audio.js'
import {passingAlert} from './passing-alert.js'
import {byId} from './cast-list.js'
import {projectLane} from './road-plan.js'
import {day} from './career.js'
import {time} from './data.js'

const {max,hypot,PI}=Math
const callTimes=[438,604,827,1031,1242]
const reasons=['Ayak bileği incinmesi','Baş dönmesi','Bisiklet kazası','Ani halsizlik','Düşme']
const title={assemble:'Ekip hazırlanıyor',out:'Olay yerine gidiyor',aid:'İlk müdahale',load:'Sedyeye alınıyor',
 return:'Meridian’a gidiyor',unload:'Acil servise alınıyor',rest:'Müşahede altında'}
const crewDoor={x:110.363,z:-30.732}
const ward={x:105.734,z:-34.053,yaw:PI}
const park={...ambulanceBay}
const restAt={814:{x:104.442,z:-30.367,yaw:1.317},813:{x:111.05,z:-33.11,yaw:-.84}}

function callNumber(c){
 const at=c.date%1440
 const i=callTimes.findLastIndex(t=>at>=t)
 return i<0||at-callTimes[i]>117?-1:day(c)*callTimes.length+i
}
// Pick a real person on the same pavement. A call can wait when a road
// is quiet. Don't borrow a person who is chatting, riding or at work.
function samePavement(a,b){
 const steps=Math.ceil(hypot(a.x-b.x,a.z-b.z)*2)
 for(let i=0;i<steps;i++){
  if(projectLane(a.x+(b.x-a.x)*i/steps,a.z+(b.z-a.z)*i/steps)?.on)return false
 }
 return true
}
export function selectCase(w,number){
 let best=Infinity,pick
 const avoid=w.c.civic?.lastPatient
 for(const o of w.walkers){
  if(o.agenda?.plan?.game||o.closed||o.chatting||o.aboard||o.staff||o.friend||o.serving||o.jump||o.inTransit||o.id===avoid||o.discharged!=null||o.agenda?.step?.kind==='park')continue
  if(o.id<208||o.id>239)continue
  for(const site of responseSites){
   const p=site.patient,d=hypot(p.x-o.x,p.z-o.z)
   if(d>16||!samePavement(o,p)||!w.paths.line([o.x,o.z],[p.x,p.z]))continue
   const playerCar=w.c.car
   if(playerCar&&!playerCar.store&&hypot(playerCar.x-p.x,playerCar.z-p.z)<5.28)continue
   const outside=offset(site.point,-3.98,2.114)
   if(w.paths.hits(outside.x,outside.z,.38)||w.paths.hits(p.x,p.z))continue
   const score=d+((37*site.i+o.id*17+number*13)%53)*.187
   if(score<best){
    best=score
    pick={number,id:o.id,site:site.i,at:w.c.date,from:{x:o.x,z:o.z},phase:'assemble',t:0,d:0,speed:0}
   }
  }
 }
 return pick
}
export class Response{
 constructor(st){
  this.st=st
  this.w=st.world
  this.v=unit(van(true),ambulanceRoute)
  this.v.point=park
  this.rig=stretcher()
  this.v.model.userData.medic.visible=this.v.model.userData.driver.visible=false
 }
 report(){
  const caseData=this.w.c.civic?.rescue
  if(!caseData)return 'Meridian · 112 ekibi hazır'
  const {at,phase,id,site,number}=caseData
  return time(at)+' · '+responseSites[site].name+' · '+byId.get(id).name+' · '+reasons[number%reasons.length]+' · '+title[phase]
 }
 assign(data){
  const w=this.w,v=this.v
  this.patient=w.walkers.find(o=>o.id===data.id)
  this.driver=w.walkers.find(o=>o.id===814)
  this.medic=w.walkers.find(o=>o.id===813)
  if(!this.patient||!this.driver||!this.medic||this.patient.aboard)return false
  this.st.line?.waiting.delete(data.id)
  this.st.taxi?.calls.delete(data.id)
  if(this.patient.agenda)this.patient.agenda.step=null
  this.data=data
  this.site=responseSites[data.site]
  Object.assign(v,{d:data.d,speed:data.speed,side:data.side||0})
  board(this.patient,v)
  if(data.phase!=='rest'){
   board(this.driver,v)
   board(this.medic,v)
  }
  return true
 }
 next(phase){
  this.data.t=0;this.data.phase=phase
  if(phase==='rest'){
   this.standby()
   const history=this.w.c.civic
   history.lastPatient=this.patient.id
   history.attended=(history.attended||0)+1
  }
 }
 standby(){
  const v=this.v
  for(const o of [this.driver,this.medic]){
   if(o?.vehicle!==v)continue
   const a=restAt[o.id]
   alight(o,a,a.yaw)
  }
  v.point=park
  v.model.userData.driver.visible=v.model.userData.medic.visible=false
  v.d=v.speed=v.side=v.merging=0
  v.rolling=v.urgent=false
 }
 done(){
  this.standby()
  this.rig.root.visible=false
  const p=this.patient
  if(p?.vehicle===this.v){
   alight(p,{x:106.41,z:-32.891},1.329)
   const c=this.w.c
   // A night skipped while the ambulance was en route must not charge
   // the next day as another day of recovery.
   const at=Math.min(c.date,this.data.at+244)
   if(c.date>=this.data.at&&Math.floor(at/1440)===Math.floor(c.date/1440)){
    p.discharged=at
    const leave=c.civic.medicalLeave??={}
    leave[p.id]=at
   }else p.discharged=at
   p.q.root.rotation.order='XYZ'
  }
  this.data=null
  delete this.w.c.civic.rescue
 }
 update(dt){
  const {w,v}=this,c=w.c
  const log=c.civic??={}
  const n=callNumber(c)
  if(log.rescue&&!this.data){
   if(c.date-log.rescue.at>235||c.date<log.rescue.at||!responseSites[log.rescue.site]||!this.assign(log.rescue))delete log.rescue
  }
  if(!this.data){
   this.check=(this.check||0)-dt
   if(this.check>0||n<0||log.call===n)return
   this.check=3
   if(w.walkers.some(o=>(o.id===813||o.id===814)&&o.chatting))return
   const data=selectCase(w,n)
   if(!data||!this.assign(data))return
   log.call=n;log.rescue=data
  }
  const {data:a,driver,medic,patient,site}=this
  if(c.date-a.at>244||c.date<a.at){this.done();return}
  const t=a.t+=dt,phase=a.phase,d=v.model.userData
  const near=hypot(c.x-v.point.x,c.z-v.point.z)
  v.rolling=phase==='out'||phase==='return'
  v.reserveRear=phase==='aid'||phase==='load'||phase==='out'&&site.d-v.d<21
  v.urgent=v.rolling||phase==='aid'||phase==='load'
  this.rig.root.visible=false
  patient.q.root.visible=false
  if(phase!=='rest')medic.q.root.visible=driver.q.root.visible=false
  d.driver.visible=!['assemble','rest','unload'].includes(phase)
  d.medic.visible=v.rolling
  let doors=0
  if(phase==='assemble'||phase==='out'||phase==='aid'){
   const walkTime=hypot(a.from.x-site.patient.x,a.from.z-site.patient.z)/1.51
   const u=portion(max(a.walk||0,0),0,max(1,walkTime)),dest=mixPose(a.from,site.patient,u)
   a.walk=(a.walk||0)+dt
   const sit=portion(a.walk,walkTime,walkTime+1.27)
   if(patient.q.motion)patient.q.motion.seated=sit
   walkActor(w,patient,dest,site.point.yaw+PI,dt,sit>.01?'sit':'',-.442*sit)
  }
  if(phase==='assemble'){
   v.point=park
   const driveIn=offset(park,.958,-1.32)
   walkActor(w,driver,sequence(t,[[0,restAt[814]],[1.74,{x:104.889,z:-27.883}],[3.72,driveIn]]),0,dt)
   walkActor(w,medic,sequence(t,[[0,restAt[813]],[2.02,crewDoor],[4.16,offset(park,.971,1.413)]]),PI,dt)
   if(t>4.21)this.next('out')
  }else if(v.rolling){
   const target=phase==='out'?site.d:ambulanceRoute.length
   const arrive=driveUnit(this.st,v,dt,11.37,max(0,target-v.d))
   if(phase==='return'){
    patient.x=v.point.x;patient.z=v.point.z
    if(near<16)rollBed(w,this.rig,patient,offset(v.point,-1.024),dt,1)
   }
   if(arrive){
    v.d=target;v.speed=v.side=0
    v.point=phase==='out'?site.point:park
    this.next(phase==='out'?'aid':'unload')
   }
   const alert=passingAlert(w,v,a)
   if(alert)sound('rescue',alert)
  }else if(phase==='aid'||phase==='load'){
   const p=site.point
   v.point=p
   const side=offset(p,-.193,3.19)
   const ready=offset(p,-.119,2.307)
   if(phase==='aid'){
    const assist=sequence(t,[[0,offset(p,.955,1.233)],[1.56,ready],[4.7,ready],[5.47,offset(p,-1.313,2.887)]])
    if(medic.q.motion)medic.q.motion.lean=portion(t,1.42,2.181)*(1-portion(t,4.38,5.1))*.526
    walkActor(w,medic,assist,p.yaw,dt,t>1.5&&t<4.62?'talk':'')
    doors=portion(t,4.43,5.55)
    if(t>5.55)this.next('load')
   }else{
    doors=1-portion(t,7.85,8.79)
    const cot=sequence(t,[[0,side],[1.063,side],[3.807,offset(p,-3.914,2.197)],
     [5.61,offset(p,-4.148,0)],[7.897,offset(p,-1.048,0)]])
    rollBed(w,this.rig,patient,cot,dt,portion(t,5.84,7.13))
    const follow=offset(cot,-1.421)
    const end=offset(p,-3.482)
    const target=t<7.21?follow:sequence(t,[[7.21,end],[8.541,offset(p,-3.63,1.595)],[11.44,offset(p,.859,1.413)]])
    walkActor(w,medic,target,p.yaw+PI/2,dt,t<7.21?'push':'')
    if(t<7.21)holdBars(medic,cot,1-portion(t,5.858,7.11))
    if(t>=11.46)this.next('return')
   }
  }else if(phase==='unload'){
   v.point=park
   doors=portion(t,.6,1.69)*(1-portion(t,6.3,7.4))
   const cot=sequence(t,[
    [0,offset(park,-1.041)],[1.811,offset(park,-1.041)],
    [4.161,{x:112.228,z:-29.137,yaw:PI}],
    [5.747,{x:111.976,z:-29.153,yaw:1.546}],
    [7.57,{x:111.613,z:-30.749,yaw:1.668}],
    [9.37,{x:110.156,z:-32.412,yaw:2.316}],
    [10.76,{x:109.193,z:-32.631,yaw:PI}],
    [13.6,{x:105.926,z:-32.947,yaw:PI}],
    [14.91,ward]
   ])
   const staff=sequence(t,[[0,offset(park,.939,1.427)],[2.03,{x:110.366,z:-30.625}],
    [3.64,{x:112.184,z:-29.833}],[4.25,{x:113.46,z:-29.05}]])
   const push=t<4.235?staff:offset(cot,-1.436)
   rollBed(w,this.rig,patient,cot,dt,1-portion(t,2.365,3.816),t>14.62)
   walkActor(w,medic,push,cot.yaw+PI/2,dt,t>4.18?'push':'')
   walkActor(w,driver,sequence(t,[[0,offset(park,.987,-1.387)],[2.62,{x:104.89,z:-27.934}],[4.163,restAt[814]]]),1.321,dt)
   if(t>4.18)holdBars(medic,cot,portion(t,4.18,4.787)*(1-portion(t,13.52,14.65)))
   if(t>15.04)this.next('rest')
  }else if(phase==='rest'){
   rollBed(w,this.rig,patient,ward,dt,0,true)
   if(t>32)this.done()
  }
  for(const [i,door] of d.rear.entries())door.rotation.y=(i?1:-1)*doors*1.728
  a.d=v.d;a.speed=v.speed;a.side=v.side
 }
}
