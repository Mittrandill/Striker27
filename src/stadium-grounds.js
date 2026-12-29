import {scene,cam,quality,PI,aimSun,V} from './engine.js'
import {clubs} from './data.js'
import {opponent,away} from './fixtures.js'
import {venueName,standFill} from './match-day.js'
import {groundLayout,atShop,centreZ,coachZ,withinGrounds} from './ground-plan.js'
import {arenaFacade} from './arena-facade.js'
import {arenaDoors} from './arena-doors.js'
import {arenaPlaza} from './arena-plaza.js'
import {stadiumVisit} from './arena-visit.js'
import {Crowd,localActor} from './arena-crowd.js'
import {coachCentre} from './fan-trips.js'
import {teamCoach,passengers} from './team-bus.js'
import {Walkways} from './walkways.js'
import {streetContacts} from './street-contacts.js'

export const arenaLights={minimum:[-96,-1,-177],extent:[192,34,202],neutral:true,resolution:1.414}
const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t)
export class StadiumGrounds{
 constructor(w){
  const {c,arriving}=w
  this.w=w
  const club=this.club=clubs[arriving&&away(c)?opponent(c):c.club]
  const name=this.name=arriving?venueName(c):'Azure Arena'
  if(quality)scene.userData.contacts=streetContacts(scene)
  const facade=arenaFacade(club,name)
  this.rigging=facade.rigging
  this.plaza=arenaPlaza(w,club,name,facade.emblem)
  this.doors=arenaDoors(w,club,facade.emblem)
  this.crowd=new Crowd(w,club,this.doors.gates)
  groundLayout(w)
  w.paths=new Walkways(w.walls)
  if(!this.can(c.x,c.z))Object.assign(c,{x:0,z:3.8,yaw:0})
  this.destination='tickets'
  scene.onBeforeRender=(renderer,level,camera)=>{
   if(camera===cam)level.userData.contacts?.update(w,camera.position)
  }
 }
 can(x,z){return withinGrounds(x,z)&&!this.w.paths.hits(x,z)}
 spot(){
  const {c,hot}=this.w
  for(const s of hot){
   if(Math.hypot(s.x-c.x,s.z-c.z)<=s.r)return s
  }
 }
 soundDistance(t){
  const {c,arriving}=this.w
  if(arriving)return t<2.71?12:t<4.87?9:Math.max(4,30-2*(t-4.87))
  if(this.tour)return this.tour.view===3?30:0
  return 6+Math.hypot(Math.abs(c.x)-14,c.z+26)
 }
 location(){
  const {x,z}=this.w.c
  if(atShop(x,z))return 'Azure Arena · Mağaza'
  if(z>3.04)return 'Azure Arena · Peron'
  if(z< -19.5){
   if(Math.abs(x)<5.79)return 'Takım girişi'
   if(x< -21.62)return 'Azure Arena · Gişe'
   if(Math.abs(Math.abs(x)-14)<4.4)return x<0?'A1 · Batı tribünü':'B1 · Doğu tribünü'
  }
  return this.name
 }
 // The sky rim is behind the camera's usual far plane from the far
 // side of the bowl. Keep depth precision at railings when returning.
 aerial(active){
  if(active===!!this.frustum)return
  if(active){
   this.frustum={near:cam.near,far:cam.far}
   cam.near=1.45;cam.far=772
  }else{
   Object.assign(cam,this.frustum)
   this.frustum=null
  }
  cam.updateProjectionMatrix()
 }
 update(dt,clock,light,seconds=0){
  const {w}=this
  this.light=light
  this.attendance=standFill(w.c,w.arriving)
  this.crowd.update(dt,clock,seconds)
  this.plaza(w.c,light,seconds)
  if(!w.arriving)this.doors.readers()
  const fly=w.arriving&&seconds<(this.noQueue?4.87:2.71)
  this.rigging.visible=fly||this.tour?.view===3
  this.aerial(this.rigging.visible)
  if(this.bowl){
   this.bowl.root.visible=fly||!!this.tour
   if(this.bowl.root.visible)this.bowl(clock,light,this.attendance)
  }
 }
 enterBowl(){
  this.bowl??=stadiumVisit(this.w.c,this.w.arriving)
 }
 tourStart(gate){
  this.enterBowl()
  this.tour={gate,elapsed:0,view:0,angle:gate==='gateA'?-.466:.466}
  this.w.player.root.visible=false
  this.tourView(0)
 }
 rotateTour(angle){
  const t=this.tour
  if(t?.view!==3)return
  t.angle+=angle
  t.manual=true
 }
 tourView(dt,keys={}){
  const t=this.tour
  t.elapsed+=dt
  if(t.view===3){
   const direction=(keys.KeyD?1:0)-(keys.KeyA?1:0)
   if(direction)this.rotateTour(direction*dt*.877)
   if(!t.manual)t.angle+=dt*.071
   const range=1+Math.min(.27,Math.max(0,1.32-cam.aspect)*.46)
   cam.position.set(Math.sin(t.angle)*161*range,95*range,centreZ+Math.cos(t.angle)*152*range)
   cam.lookAt(0,9.18,centreZ)
   this.update(dt,this.w.clock+t.elapsed,this.light)
   aimSun(this.w.sun,V(0,0,centreZ))
   scene.fog.density=.00223
   return
  }
  const s=t.gate==='gateA'?-1:1
  const shots=[ [s*18.6,15.69,51.5,0,5.42,0],[63.24*s,13.93,6.74,9*s,3.12,-1],[s*6.36,22.58,-61.3,0,2.71,0] ]
  const [x,y,z,u,h,v]=shots[t.view]
  cam.position.set(x,y,centreZ+z)
  cam.lookAt(u+Math.sin(t.elapsed*.146)*7,h,centreZ+v+Math.sin(t.elapsed*.187)*4)
  this.update(dt,this.w.clock+t.elapsed,this.light)
  aimSun(this.w.sun,V(x,y,centreZ+z));scene.fog.density=.00397
 }
 tourEnd(){
  this.tour=null
  this.w.ready=false
  this.w.update(.001,{},this.w.clock)
 }
 welcomeCoach(){
  const {w}=this
  this.enterBowl()
  this.bus=teamCoach(scene,w.c)
  this.bus.rotation.y=PI/2
  const trip=w.c.civic.teamTrip
  const ids=[trip.driver,...trip.passengers]
  this.cabin=passengers(this.bus,w,ids)
  this.party=[322,'player',323].map((id,index)=>({
   id,lane:index*2-1,q:id==='player'?w.player:localActor(w,id).q,seat:this.cabin[ids.indexOf(id)]
  }))
  this.noQueue=!this.crowd.schedule.length
  this.arrive(0,0)
 }
 arrive(t,dt){
  const {w,bus}=this
  const x=coachCentre(t)
  bus.position.set(x,0,coachZ)
  bus.userData.door?.(smooth((t-6.962)*1.586))
  for(const [i,o] of this.cabin.entries())o.userData.observe?.(dt,i?.145*Math.sin(t*1.3+i):-.171)
  const v=w.weather.update(w.c,dt,w.sun)
  const light=v.daylight*(1-.58*v.cloud)
  this.update(dt,t,light,t)
  scene.userData.evening?.update(light,w.sun)
  for(const [i,{q,seat,lane}] of this.party.entries()){
   const step=t-7.454-i*1.186
   seat.visible=step<0
   q.root.visible=step>=0
   if(step<0)continue
   const distance=step*1.623+Math.max(0,step-1.4)*.149
   const path=Math.min(12.964,distance)
   const leave=smooth((path-.088)/1.12)
   const u=lane*smooth((path-.936)/5.118)
   const turn=Math.max(0,distance-12.964)
   q.root.position.set(u-turn,.023+(1-leave)*.922,coachZ-.331-path)
   q.shade.position.y=.018-(1-leave)*.922
   q.root.rotation.y=PI+(i?-.21:.147)*Math.sin(PI*smooth((path-1)/5))+PI*.5*smooth((distance-12.76)/.54)
   q.animate(dt,step<1.4?1.623:1.772,0,'',t+i)
  }
  this.doors.readers(this.party)
  const flight=this.rigging.visible
  scene.fog.density=flight?.00211:.0067
  if(flight){
   const a=this.noQueue?t*2.71/4.87:t
   cam.position.set(73-12.06*a,98-8.61*a,38-1.921*a)
   cam.lookAt(0,11,centreZ+4+10*a)
  }else if(t<4.87){
   const u=(t-2.71)/2.16
   cam.position.set(-15.15+.25*u,1.661+.178*u,-26.84-1.64*u)
   cam.lookAt(-14.15,1.409-.106*u,-25.06-1.313*u)
  }else if(t<7.487){
   cam.position.set(-6.032,1.247+(t-4.87)*.43,-9.248)
   cam.lookAt(x-2.622,2.27,-18.739)
  }else if(t<10.824){
   cam.position.set(-3.667,1.39,-21.402-(t-7.487)*1.122)
   cam.lookAt(.27,1.234,Math.min(-18.069,-17.593-(t-8.222)*1.599))
  }else if(t<13.412){
   cam.position.set(4.189,1.82+(t-10.824)*.312,-19.16-(t-10.824)*1.141)
   cam.lookAt(.111,1.797,-27.913)
  }else{
   const u=(t-13.412)/2.934
   cam.position.set(-1.688+1.271*u,1.246+.592*u,-22.707-3.756*u)
   cam.lookAt(.641,1.246+.524*u,-28.092-1.361*u)
  }
  aimSun(w.sun,flight?V(0,0,centreZ):bus.position)
  return t>=16.346
 }
}
