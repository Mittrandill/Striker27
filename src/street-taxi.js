import {ringAt,travelGap} from './road-plan.js'
import {alight,board} from './riders.js'
import {byId} from './cast-list.js'

const {hypot,max,min,abs}=Math
const exchange={218:[154,44],233:[57,16],234:[250,44],237:[97,44],211:[142,44]}
const point=d=>ringAt(d,5.012)
const stand=d=>({16:'Riviera',44:'Sahil Yolu',57:'İskele',97:'Jasmine',142:'Pine',154:'Terra',250:'Laurel'})[d]
export function cabRoute(id,day,wet){
 const match=day%2===0?id===218||id===233:id===211||id===234
 return exchange[id]&&(match||wet&&id===237)?exchange[id]:null
}

export class Taxi{
 constructor(st){
  this.st=st
  this.w=st.world
  this.v=st.traffic.find(v=>v.id===802)
  this.calls=new Map()
 }
 restore(){
  const {w,v}=this,save=w.c.civic?.cab
  if(!v?.ring||!save||abs(save.at-w.c.date)>.55)return
  const o=w.walkers.find(o=>o.id===save.rider)
  if(o&&!o.aboard&&o!==w.companion&&save.to)this.enter(o,save.to)
  this.hold=save.hold||0
 }
 request(o,kind){
  const a=o.agenda.plan,route=cabRoute(o.id,a.day,a.wet)
  if(!route||!this.v?.ring||a.minute>1357)return false
  const [from,to]=kind==='home'?route.slice().reverse():route
  const b=point(from)
  if(hypot(o.x-b.x,o.z-b.z)>53)return false
  return this.w.routines.walk(o,b,'cab','Taksiye yürüyor · '+stand(from),{from,to})
 }
 wait(o,{from,to}){
  if(!this.v?.ring)return this.w.routines.arrival(o)
  o.activity='Raul’un taksisini bekliyor'
  this.calls.set(o.id,{o,from,to,at:this.w.c.date})
 }
 enter(o,to){
  const {v}=this
  board(o,v)
  v.fare=o;this.to=to
  v.model.userData.passengerIds=[o.id]
  o.activity='Taksiyle '+stand(to)+' yönünde'
  v.driver.activity=byId.get(o.id).name+' · '+stand(to)+' yönünde'
  this.calls.delete(o.id)
 }
 drop(){
  const v=this.v,o=v.fare
  if(!o)return
  v.model.userData.passengerIds=[]
  alight(o,point(this.to),v.point?.yaw||0)
  v.fare=null
  this.to=null
  this.w.routines.arrival(o)
 }
 before(dt){
  const {v,w}=this
  v.cabGap=Infinity
  if(!v.ring)return
  if(v.fare){
   v.fare.x=v.point.x;v.fare.z=v.point.z
  }
  for(const {at,o} of this.calls.values()){
   if(o.aboard||o.closed){this.calls.delete(o.id);continue}
   if(o.chatting)continue
   if(w.c.date-at>173||w.c.date%1440>1370){
    this.calls.delete(o.id);w.routines.arrival(o)
   }
  }
  if(this.hold>0){
   this.hold=max(0,this.hold-dt);v.cabGap=0
   return
  }
  let goal=v.fare?this.to:null,pick
  if(goal==null){
   let best=Infinity
   for(const call of this.calls.values()){
    if(call.o.chatting)continue
    const score=travelGap(v.d,call.from)-(w.c.date-call.at)*1.614
    if(score<best){best=score;goal=call.from;pick=call}
   }
  }
  if(goal==null)return
  const d=travelGap(v.d,goal)
  v.cabGap=d
  if(d>.071)return
  if(v.fare)this.drop()
  else if(pick&&!pick.o.aboard&&!pick.o.chatting)this.enter(pick.o,pick.to)
  this.hold=3.423
  v.cabGap=0
 }
 snapshot(){
  const {w,v}=this
  if(v.fare||this.hold>0)w.c.civic.cab={at:w.c.date,rider:v.fare?.id,to:this.to,hold:this.hold}
  else delete w.c.civic.cab
 }
}