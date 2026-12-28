import {dailyActivity,endActivity,savePauses,restorePauses} from './daylife.js'
import {restStop,takeSeat,leaveSeat} from './rest-stops.js'
import {Pavements} from './pavements.js'
import {timetable,chooseLine} from './households.js'
import {lineStops,offset,cityLoop} from './municipal-routes.js'
import {signs,canCross} from './traffic-code.js'
import {forecast} from './climate.js'
import {pedestrian} from './pedestrians.js'
import {place} from './riders.js'

const {abs,min,max,hypot,PI}=Math

// The public side of a counter and the staff side are often disconnected.
// Shuttered premises use a handover point just inside the shop entrance.
const entrances={
 202:[-4.92,-34.79],203:[4.92,-34.79],204:[-22,-124.1],205:[22,-124.1],
 206:[-16.65,-18.4],207:[16.78,-18.45],224:[100.93,17.45],231:[0,-3.668],
 240:[82,-.91],242:[82,-14.96],255:[24.862,24.7]
}
const posts={244:'physio',245:'kitman',255:'fishmonger'}
const permanent=new Set([813,814,815,811,731,732,733])
const at=(x,z)=>({x,z})
const near=(a,b)=>hypot(b.x-a.x,b.z-a.z)
const homeBound=k=>k==='back'||k==='home'

function lineSide(w,o,stop){
 const candidates=[0,.713,-.634,1.423,2.284,-1.871]
 for(const [i,n] of candidates.entries()){
  const p=offset(stop,n,i%2?.262:0)
  if(!w.paths.hits(p.x,p.z)&&!w.walkers.some(q=>q!==o&&!q.closed&&!q.aboard&&near(p,q)<.53))return p
 }
 return stop
}
export function departure(w,o){
 leaveSeat(o)
 const {post}=o.agenda
 if(entrances[o.id]&&near(o,post)<.61)place(o,o.agenda.entry,post.yaw)
 o.atStop=false;o.resting=false;o.commuting=true;o.closed=false;o.pose=''
 o.jump=undefined
 if(o.spot)o.spot.r=-1
 if(o.task)o.task.root.visible=false
}
function stationed(w,o){
 leaveSeat(o)
 const {post,plan}=o.agenda
 o.atStop=false;o.commuting=false;o.pace=0;o.closed=false;o.motion=null
 if(o.route){o.route.j=1;o.route.rest=.673}
 if(o.dir)o.lane=post.z
 if(o.spot){o.spot.x=post.x;o.spot.z=post.z;o.spot.r=1.85}
 place(o,post,post.yaw)
 o.activity=plan.duty
}
function sheltered(o,plan){
 return plan.wet&&plan.shelter
}
// At normal speed the clock advances 1.1 game minutes per second. Leave
// room for corners and a short warm-up. Never run across a red light.
function beachPace(s,d,minutes,pace){
 if(s.measure!==s.path||s.from!==s.j){
  let distance=0
  for(let i=s.j+1;i<s.path.length;i++){
   const [x,z]=s.path[i],[u,v]=s.path[i-1]
   distance+=hypot(x-u,z-v)
  }
  s.measure=s.path;s.from=s.j;s.tail=distance
 }
 return max(pace,min(2.24,1.1*(d+s.tail)/max(2,minutes-9)))
}
function walkOK(st,sign,o){
 if(!canCross(sign,st.world.c.date))return false
 const pt=sign.at(sign.d)
 for(const v of st.moving){
  const p=v.point
  if(!p||abs(p.x-pt.x)>16||abs(p.z-pt.z)>16)continue
  const distance=near(pt,p)
  if(distance<v.model.userData.length*.5+1.281||v.urgent&&v.rolling&&v.speed>.38&&distance<14)return false
 }
 const p=st.world.c.car
 if(p&&!p.store&&near(pt,p)<4.021)return false
 return true
}
export class Routines{
 constructor(w){
  this.w=w;w.routines=this
  this.fleet=w.streets.fleet
  this.taxi=w.streets.taxi
  this.line=w.streets.line
  this.people=[]
  const entries=w.walkers.filter(o=>!permanent.has(o.id))
  for(const o of entries){
   const post=o.workplace||{x:o.x,z:o.z,y:o.q.root.position.y,yaw:o.q.root.rotation.y}
   const xy=entrances[o.id]
   const entry=xy?at(...xy):post
   const a=o.agenda={post,entry,plan:null}
   if(posts[o.id]){
    const s=w.hot.find(h=>h.id===posts[o.id])
    if(s)s.open=()=>!o.closed&&!o.commuting&&!o.aboard
   }
   if(o.staff?.id)o.staff.present=()=>!o.aboard&&!o.closed&&!o.commuting
   this.people.push(o)
  }
  // These friends move between their home and their meeting point. A static
  // collider here would block an empty doorway after they leave.
  const fixed=new Set(entries.map(o=>o.wall).filter(Boolean))
  if(fixed.size){w.walls=w.walls.filter(v=>!fixed.has(v));w.auto?.paths()}
  this.prepare()
  const weather=forecast(w.c)
  for(const o of this.people){
   const plan=timetable(w.c,o.id,weather)
   o.agenda.plan=plan
   if(plan?.recovering)o.agenda.released=o.discharged=w.c.civic.medicalLeave[o.id]
   if(o.aboard||o===w.companion||!plan)continue
   this.reset(o,plan,true)
  }
  restorePauses(this)
  this.last=w.c.date
  this.time=0
 }
 prepare(){
  const w=this.w
  const parking=new Set(w.streets.parked?.map(m=>m.userData.wall))
  const walls=w.walls.filter(wall=>{
   if(parking.has(wall))return false
   const [x,z,a,b,tall]=wall
   if(tall||a>.26||b>.26)return true
   return !this.people.some(o=>o.wall===wall||abs(x-o.agenda.post.x)+abs(z-o.agenda.post.z)<.015)
  })
  this.nav=new Pavements(walls.concat(this.fleet?.reserved||[]))
 }
 reset(o,plan,boot=false){
  const {w,line}=this,a=o.agenda,fromHome=!homeBound(plan.key)
  leaveSeat(o)
  const saved=boot?w.c.civic?.feet?.[o.id]:null
  a.step=a.missed=null
  line.waiting.delete(o.id)
  o.atStop=false;o.commuting=false;o.closing=false
  if(saved&&abs(w.c.date-saved.date)<.45&&saved.key===plan.key&&saved.wet===plan.wet&&
   (plan.key!=='break'||saved.meeting===plan.breakAt.other&&saved.sandSlot===plan.breakAt.sandSlot)){
   const p=at(saved.x,saved.z)
   if(!this.nav.paths.hits(p.x,p.z)){
    place(o,p,saved.yaw)
    if(saved.target){
     departure(w,o)
     this.walk(o,saved.target,saved.kind,saved.label,saved.bus)
    }else{
     departure(w,o)
     o.closed=plan.key==='home';o.activity=saved.label
     o.atStop=plan.key==='break'||!!sheltered(o,plan)
     if(o.atStop&&saved.bench)takeSeat(o,saved)
     if(o.route&&saved.j!=null)o.route.j=saved.j
     if(o.dir&&saved.dir)o.dir=saved.dir
    }
    return
   }
  }
  if(plan.key==='home')return this.home(o)
  if(plan.motorist&&plan.key==='back'){
   departure(w,o)
   return this.arrival(o)
  }
  if(plan.key==='out'||plan.key==='back'){
   const origin=fromHome?plan.home:a.entry,dest=fromHome?a.entry:plan.home
   place(o,origin,a.post.yaw);departure(w,o)
   const leg=plan.commute==='bus'?chooseLine(o,dest,true):null
   if(leg){
    const {v,state}=line
    const a=lineStops[leg.at],b=lineStops[leg.to]
    const travelled=cityLoop.gap(a.d,v.d)
    const age=plan.minute-(fromHome?plan.leave:plan.close)
    if(!v.hidden&&age>20&&travelled<leg.distance&&travelled>1.7&&line.enter(o,leg.to)){
     o.activity='27A · '+b.name+' yönünde'
     return
    }
   }
   return this.travel(o,dest,fromHome?'post':'home',plan.label)
  }
  if(plan.key==='break'||sheltered(o,plan)){
   const dest=restStop(this,o,plan.key==='break'?plan.breakAt:plan.shelter)
   departure(w,o);place(o,dest,PI*.13*(o.id%11))
   o.activity=plan.label;o.atStop=true
   takeSeat(o,dest)
   return
  }
  stationed(w,o)
 }
 home(o){
  leaveSeat(o)
  const a=o.agenda
  this.fleet?.cancel(o)
  place(o,a.plan.home,a.post.yaw)
  o.atStop=false;o.closed=true;o.commuting=true;o.pace=0;o.motion=null
  if(o.spot)o.spot.r=-1
  if(o.task)o.task.root.visible=false
  o.q.root.visible=false;o.activity=a.plan?.recovering?'Evde dinleniyor':'Evinde'
  this.line.waiting.delete(o.id)
  a.step=null
 }
 walk(o,dest,kind,label,bus){
  const path=this.nav.route(o,dest)
  if(!path.length&&near(o,dest)>.47){
   o.agenda.missed=dest
   o.pace=0
   return false
  }
  o.atStop=false;o.commuting=true;o.closed=false;o.agenda.missed=null
  o.agenda.step={dest,kind,label,bus,path,j:0,wait:0}
  o.activity=label
  return true
 }
 travel(o,dest,kind,label,mode=o.agenda.plan.commute){
  this.fleet?.cancel(o)
  departure(this.w,o)
  this.taxi?.calls.delete(o.id)
  if(mode==='taxi'&&this.taxi?.request(o,kind))return true
  if(mode==='bus'&&!this.line.v.hidden&&this.line.accepting!==false){
   const route=chooseLine(o,dest,true)
   if(route){
    const stop=lineStops[route.at]
    return this.walk(o,lineSide(this.w,o,stop),'stop','27A durağına gidiyor · '+stop.name,route)
   }
  }
  if(mode==='car'&&this.fleet?.request(o,dest,kind))return true
  return this.walk(o,dest,kind,label)
 }
 arrival(o,stop){
  const a=o.agenda
  if(!a)return
  this.line.waiting.delete(o.id)
  a.step=null
  a.plan=timetable(this.w.c,o.id)
  const home=homeBound(a.plan.key)||o.discharged!=null&&o.discharged/1440>=a.plan.day
  // A shift or a meetup can start while the rider is still on the bus.
  // The next plan check would otherwise see the same key and keep the
  // workplace as the destination for the whole break.
  if(!home&&a.plan.key==='break'){
   const dest=restStop(this,o,a.plan.breakAt)
   return this.walk(o,dest,'break',a.plan.game?'Aster Plajı’na gidiyor':a.plan.label)
  }
  if(a.plan.motorist&&!home)return this.travel(o,a.entry,'post',a.plan.duty)
  this.walk(o,home?a.plan.home:a.entry,home?'home':'post',home?'Evine yürüyor':'İşine yürüyor')
 }
 finish(o,s){
  const a=o.agenda
  a.step=null;o.pace=0;o.motion=null
  if(s.kind==='pause'){
   o.commuting=false
   const activity=o.interlude
   if(activity){
    if(activity.kind==='walk')activity.kind='look'
    activity.until=max(activity.until,this.w.c.date+6)
   }
   o.activity=s.dest===a.post?a.plan.duty:'Kısa bir mola veriyor'
   if(o.spot){o.spot.x=o.x;o.spot.z=o.z;o.spot.r=1.78}
   return
  }
  if(s.kind==='home')return this.home(o)
  if(s.kind==='stop'){
   if(this.line.accepting===false)return this.arrival(o)
   this.line.queue(o,s.bus.at,s.bus.to)
   o.activity='27A bekliyor · '+lineStops[s.bus.to].name+' yönü'
   o.q.root.rotation.y=lineStops[s.bus.at].yaw+PI
   return
  }
  if(s.kind==='cab')return this.taxi?.wait(o,s.bus)
  if(s.kind==='park')return this.w.streets.fleet?.embark(o)
  if(s.kind==='post'){
   if(a.plan.motorist&&this.fleet?.request(o,a.entry,'post'))return
   if(sheltered(o,a.plan))return this.walk(o,restStop(this,o,a.plan.shelter),'indoor',a.plan.duty)
   return stationed(this.w,o)
  }
  o.activity=s.label
  o.atStop=s.kind==='break'||s.kind==='indoor'||s.kind==='visit'
  if(o.atStop)takeSeat(o,s.dest)
 }
 // A friend leaves from the actual end of a shared walk. Cancel any old
 // boarding queue before the outing, then rejoin the appropriate shift.
 accompany(o){
  leaveSeat(o)
  this.fleet?.cancel(o)
  this.taxi?.calls.delete(o.id)
  this.line.waiting.delete(o.id)
  o.agenda.step=o.agenda.missed=null
  o.atStop=false;o.commuting=false;o.resting=false
  endActivity(o);o.activity='Seninle yürüyor'
 }
 release(o){
  const p=o.agenda.plan=timetable(this.w.c,o.id)
  o.motion=null;o.pace=0
  if(homeBound(p.key))return this.travel(o,p.home,'home','Eve dönüyor')
  if(p.key==='break')return this.travel(o,restStop(this,o,p.breakAt),'break',p.label,'walk')
  if(near(o,o.agenda.post)<.5)return stationed(this.w,o)
  this.walk(o,o.agenda.entry,'post','Buluşma noktasına dönüyor')
 }
 updatePlan(o,weather,jump){
  const {w,line}=this,a=o.agenda,k=a.plan
  const plan=a.plan=timetable(w.c,o.id,weather)
  if(!plan||o.aboard||o.chatting||o.serving||o===w.companion)return
  if(o.discharged!=null){
   if(plan.recovering){
    if(jump&&w.c.date-o.discharged>120){
     a.released=o.discharged
     return this.home(o)
    }
    if(a.released!==o.discharged||jump&&!o.closed){
     a.released=o.discharged
     return this.travel(o,plan.home,'home','Taburcu oldu · Eve gidiyor','bus')
    }
    return
   }
   delete o.discharged
   delete a.released
   jump=true
  }
  if(jump)return this.reset(o,plan)
  if(k?.day===plan.day&&k.key===plan.key&&k.wet===plan.wet&&k.breakAt.other===plan.breakAt.other&&k.breakAt.sandSlot===plan.breakAt.sandSlot)return
  if(plan.key==='home'&&o.closed)return
  if(homeBound(plan.key)){
   if(k&&homeBound(k.key)&&(a.step||line.waiting.has(o.id)||this.taxi?.calls.has(o.id)))return
   line.waiting.delete(o.id)
   return this.travel(o,plan.home,'home','Eve dönüyor')
  }
  if(plan.key==='out'&&k?.key!=='out')return this.travel(o,a.entry,'post',plan.label)
  if(k&&plan.key===k.key&&((a.step?.kind==='park'||this.fleet?.registry.get(o.id)?.pending)&&!plan.retired))return
  if(plan.key==='work'&&k?.key==='out'&&(a.step||line.waiting.has(o.id)||this.taxi?.calls.has(o.id)||this.fleet?.registry.get(o.id)?.pending))return
  if(plan.key==='break'){
   line.waiting.delete(o.id)
   return this.travel(o,restStop(this,o,plan.breakAt),plan.excursion?'visit':'break',plan.game?'Aster Plajı’na gidiyor':plan.label,plan.excursion?'car':'walk')
  }
  if(plan.key==='work'&&(plan.motorist||k?.excursion&&k.key==='break')){
   return this.travel(o,a.entry,'post',plan.duty)
  }
  if(plan.key==='work'&&sheltered(o,plan)){
   return this.travel(o,restStop(this,o,plan.shelter),'indoor',plan.duty,plan.commute==='bus'?'bus':'walk')
  }
  if(o.commuting&&plan.key==='work'){
   line.waiting.delete(o.id)
   return this.travel(o,a.entry,'post',plan.duty,'walk')
  }
  o.activity=plan.label
 }
 follow(o,s,dt){
  const {w}=this
  if(s.j>=s.path.length)return this.finish(o,s)
  const point=s.path[s.j]
  const [x,z,id]=point,dx=x-o.x,dz=z-o.z,d=hypot(dx,dz)
  const end=s.j===s.path.length-1
  if(d<.142||end&&d<.61&&w.walkers.some(q=>q!==o&&!q.closed&&!q.aboard&&abs(q.x-x)<.33&&abs(q.z-z)<.33)){
   s.j++;s.wait=0
   if(s.j===s.path.length)return this.finish(o,s)
   return
  }
  if(id!=null&&s.crossing!==id){
   if(!walkOK(w.streets,signs[id],o)){
    o.pace=0;o.motion=null;o.activity='Yaya ışığını bekliyor'
    return
   }
   s.crossing=id
   o.activity=s.label
  }
  if(id==null)s.crossing=null
  const plan=o.agenda.plan
  let pace=(1.219+o.id%7*.062)*(plan.p.age>60?.824:1)
  if(plan.game&&s.kind==='break')pace=beachPace(s,d,plan.game.kickoff-w.c.date,pace)
  const snow=w.snow?.active?w.snow.depth(o.x,o.z):0
  const speed=(id!=null?max(1.746,pace):pace*(o.agenda.plan.wet?1.063:1))*(1-1.14*snow)
  const u=o.x,v=o.z
  pedestrian(w,o,dx/d,dz/d,speed,dt,end?d:Infinity)
  const blocked=this.nav.paths.hits(o.x,o.z,.195)
  if(blocked&&!this.nav.paths.hits(u,v,.195)){
   const clearX=!this.nav.paths.hits(o.x,v,.195)
   const clearZ=!this.nav.paths.hits(u,o.z,.195)
   if(clearX&&(!clearZ||abs(dx)>=abs(dz)))place(o,at(o.x,v),o.q.root.rotation.y)
   else if(clearZ)place(o,at(u,o.z),o.q.root.rotation.y)
   else place(o,at(u,v),o.q.root.rotation.y)
  }
  const progress=hypot(x-o.x,z-o.z)
  s.wait=progress>=d-dt*.131?s.wait+dt:max(0,s.wait-dt*.56)
  const time=(s.attempt||0)+dt
  if(s.mark==null||hypot(o.x-s.mark.x,o.z-s.mark.z)>.46){
   s.attempt=0;s.mark=at(o.x,o.z)
  }else s.attempt=time
  if(s.wait>1.62||s.attempt>2.714){
   s.attempt=0;o.motion=null
   s.wait=0
   if(s.j+1<s.path.length&&id==null&&s.path[s.j+1][2]==null&&this.nav.clear([o.x,o.z],s.path[s.j+1]))s.j++
   else if(d<.711&&id==null)s.j++
   else{
    const retry=this.nav.route(o,s.dest)
    if(retry.length){s.path=retry;s.j=0}
   }
  }
 }
 update(dt,weather){
  const w=this.w,c=w.c
  const elapsed=c.date-this.last
  const jump=abs(elapsed)>14
  if(jump){
   this.line.jump()
   this.taxi?.calls.clear();this.taxi?.drop()
   this.fleet?.jump()
  }
  this.last=c.date;this.time-=dt
  const check=this.time<=0||jump
  if(check)this.time=.52
  const sky=check?forecast(c):null
  if(check&&c.civic?.medicalLeave){
   const log=c.civic.medicalLeave
   for(const id in log)if(Math.floor(log[id]/1440)!==sky.day)delete log[id]
  }
  if(check)for(const o of this.people){
   if(o.aboard||o===w.companion||o.chatting||o.serving||o.guard&&w.access?.scan>0)continue
   // Short interactions should not teleport a visible pedestrian back
   // to the start of their route. Transport still uses the new clock.
   const local=jump&&elapsed>0&&elapsed<=95&&near(o,c)<24&&
    (!o.commuting||o.atStop||o.agenda.step?.kind==='pause')&&o.agenda.plan?.day===sky.day
   this.updatePlan(o,sky,jump&&!local)
   if(jump&&!local)endActivity(o)
  }
  // Both ends of a conversation must see the same clock and destination.
  // Preparing everyone's route first also removes dependence on cast order.
  for(const o of this.people){
   if(o.aboard||o===w.companion||o.chatting||o.serving||o.guard&&w.access?.scan>0)continue
   if(check)dailyActivity(this,o,sky)
   if(o.aboard||o.closed)continue
   if(o.agenda.step)this.follow(o,o.agenda.step,dt)
   if(o.commuting&&o.friend&&o.spot){o.spot.x=o.x;o.spot.z=o.z;o.spot.r=1.63}
   if(o.commuting&&w.access&&abs(o.x+64)<2.12&&abs(o.z+54)<2.41)w.access.open=1
   if(o.commuting&&w.access&&abs(o.x+74)<1.63&&abs(o.z+59)<1.5)w.access.lobby=1
  }
 }
 snapshot(){
  const {c}=this.w
  const feet={}
  for(const o of this.people)if(!o.aboard&&!o.closed&&o.commuting&&o!==this.w.companion){
   const {plan:k,step:s}=o.agenda
   const wait=this.line.waiting.get(o.id),cab=this.taxi?.calls.get(o.id)
   feet[o.id]={date:c.date,x:o.x,z:o.z,yaw:o.q.root.rotation.y,key:k.key,wet:k.wet,label:o.activity,
    meeting:k.key==='break'?k.breakAt.other:undefined,sandSlot:k.game?.sandSlot,bench:o.atStop?o.bench:undefined,
    target:s?.dest||(wait||cab?at(o.x,o.z):null),kind:s?.kind||(wait?'stop':cab?'cab':null),
    bus:s?.bus||(wait?{at:wait.at,to:wait.to}:cab?{from:cab.from,to:cab.to}:null)}
  }
  c.civic.feet=feet
  savePauses(this.people,c)
  this.line.state.date=this.last
  this.fleet?.snapshot()
  this.taxi?.snapshot()
 }
}
