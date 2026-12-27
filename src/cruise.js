import {seated} from './passengers.js'
import {V,PI,cam,ease,sin,cos} from './engine.js'
import {clamp} from './data.js'
import {sound} from './audio.js'
import {course,cruiseTime,passage,answerAtSea} from './voyage.js'
import {subjects} from './postcards.js'
import {captureFrame,straitSights} from './camera-view.js'
import {smooth} from './boarding.js'
import {boardingPass,boardingTime} from './boarding-pass.js'
import {gullFeeding,rear,throwAngle,tossTime} from './simit-toss.js'

export const sights=['Kıyı turu','Başüstü','Güverte','Kıç güverte','Dışarıdan']
const up=V(0,1,0),point=V(),target=V(),look=V()
const deck=[3.76,4.604,-.919],bow=[-6.49,4.924,.48]
const orbitAngle=t=>t<32?-.943:-1.461
function automatic(t){
 if(t<5.4)return 4
 if(t<11.6)return 3
 if(t<19)return 2
 if(t<27.3)return 1
 if(t<31.5)return 4
 if(t<38)return 2
 if(t<47)return 1
 if(t<54)return 4
 if(t<61.7)return 3
 return t<67?1:4
}

function inSight(){
 let best='',score=Infinity
 for(const [id,x,y,z,,limit] of straitSights){
  point.set(x,y,z)
  if(cam.position.distanceToSquared(point)>limit*limit)continue
  point.project(cam)
  const u=Math.abs(point.x)*Math.max(1,cam.aspect/1.6)
  const v=Math.abs(point.y)*Math.max(1,1.6/cam.aspect)
  if(point.z>0&&point.z<1&&u<.61&&v<.68&&u*u+v*v<score){
   best=id;score=u*u+v*v
  }
 }
 return best
}

export function crossing(w,canvas,trip){
 const harbour=w.harbour,ship=harbour.ferry
 const rig=harbour.feeding??=gullFeeding(ship)
 const friend=w.walkers.find(o=>o.friend&&o.i===trip.guest)
 const save=friend&&{seated:friend.q.motion?.seated,at:friend.q.root.position.clone(),a:friend.q.root.rotation.y,visible:friend.q.root.visible}
 if(friend){
  friend.aboard=true
  if(friend.q.motion)friend.q.motion.seated=1
 }
 const fov=cam.fov
 const forward=V(),eye=V()
 const projection=w.sun.sun.shadow.camera
 const span=projection.right
 function shadowExtent(size){
  projection.left=projection.bottom=-size;projection.right=projection.top=size
  projection.updateProjectionMatrix()
 }
 shadowExtent(32)
 const player=w.player
 const gate=boardingPass(w,trip)
 const s={trip,rate:1,elapsed:0,here:course(0),sky:{climate:w.c.climate,date:trip.at},zoom:1,toss:null,
  boarding:true,dialog:false,age:0,chat:0,reply:'',speech:0,keys:{},shot:null,film:0,spot:0,yaw:0,pitch:0}
 harbour.ride=s
 s.depart=()=>{
  if(!s.boarding)return
  gate.end()
  s.boarding=s.arms=false
  s.keys={}
  sound('ferry')
 }
 s.select=delta=>{
  if(s.toss!=null||s.dialog)return
  s.spot=(s.spot+delta+sights.length)%sights.length
  s.orbit=orbitAngle(s.elapsed)
  s.distance=18.22
  s.yaw=s.pitch=0;s.zoom=1
 }
 s.turn=(dx,dy)=>{
  if(s.toss!=null||s.dialog)return
  if(!s.spot){
   s.spot=s.angle
   // Start dragging from the current camera, even on a shore-based shot.
   // Preserve the pivot as the ship moves past the original tripod.
   if(s.spot===4){
    const p=ship.worldToLocal(point.copy(cam.position))
    p.y-=2.194
    s.distance=p.length()
    s.orbit=Math.atan2(p.z,p.x)
    s.pitch=.269-Math.atan2(p.y,Math.hypot(p.x,p.z))
   }
  }
  s.yaw+=dx/s.zoom
  s.pitch=clamp(s.pitch+dy/s.zoom,-1.18,1.03)
 }
 s.lens=d=>{
  if(s.toss==null&&!s.dialog)s.zoom=clamp(s.zoom+d,1,3.5)
 }
 s.feed=()=>{
  if(!s.canFeed)return
  s.toss=0;s.arms=true;s.keys={}
 }
 s.talk=()=>{
  if(!s.canTalk)return
  s.dialog=true;s.speech=0;s.keys={}
 }
 s.answer=i=>{
  if(!s.dialog)return
  const reply=answerAtSea(w.c,trip,i)
  if(!reply)return
  s.reply=reply;s.speech=0
  return true
 }
 s.step=dt=>{
  s.age+=dt
  if(s.boarding){
   if(s.age<boardingTime){
    s.arms=s.age<2.398
    if(player.motion)player.motion.seated=0
    return
   }
   s.depart()
  }
  if(s.dialog){
   s.speech+=dt
   if(s.reply&&s.speech>=5)s.dialog=false
  }
  // A conversation used to stop the ship indefinitely. Let the coast
  // keep moving at reading pace. Tosses still run in real time.
  const rate=s.dialog?.33:s.toss!=null?1:s.rate
  s.elapsed=Math.min(cruiseTime,s.elapsed+dt*rate)
  s.sky.date=trip.at+passage*s.elapsed/cruiseTime
  s.here=course(s.elapsed)
  s.done=s.elapsed>=cruiseTime
  s.chat=ease(s.chat,s.dialog?1:0,6,dt)
  const held=k=>s.keys['Arrow'+k]?1:0
  const dx=held('Right')-held('Left'),dy=held('Up')-held('Down')
  if(dx||dy)s.turn(dx*dt*1.16,dy*dt*.89)
  if(s.toss!=null){
   s.toss+=dt
   s.arms=s.toss<1.24
   if(s.toss>=tossTime){rig.hide();s.toss=null}
  }
  const free=s.toss==null&&!s.dialog
  s.canFeed=free&&trip.gulls<3&&s.elapsed<cruiseTime-tossTime-.15
  s.canTalk=free&&!!friend&&!trip.shared&&s.elapsed<cruiseTime-4
  s.angle=s.spot||automatic(s.elapsed)
  if(player.motion)player.motion.seated=s.arms?0:1
 }
 function setCamera(){
  const t=s.elapsed,place=s.angle,tossing=s.toss!=null
  const fixed=s.dialog||tossing
  const zoom=tossing?1+.75*smooth(s.toss,.803,1.592)*(1-smooth(s.toss,1.807,2.5)):fixed?1:s.zoom
  const lens=s.dialog?.424:place===4&&!tossing?.483:.569
  s.vertical=360/PI*Math.atan(lens/zoom)
  const f=360/PI*Math.atan(lens/zoom*Math.max(1,1.6/cam.aspect))
  if(f!==cam.fov){cam.fov=f;cam.updateProjectionMatrix()}
  const at=(x,y,z)=>ship.localToWorld(point.set(x,y,z))
  if(s.dialog){
   cam.position.copy(at(3.85,4.663,-1.677))
   cam.lookAt(at(4.942,4.386,-.884))
  }else if(place===4&&!tossing){
   const early=t<5.4,late=t>=67
   if(!s.spot&&(early||late)){
    const x=early?72.9+1.286*t:89.23-(t-67)*3.47
    cam.position.set(x,early?6.76-.42*t:3.44+(t-67)*.604,51.3)
   }else{
    const orbit=(s.spot?s.orbit??orbitAngle(t):orbitAngle(t))-s.yaw
    const elevation=clamp(.269-s.pitch,.042,1.115)
    const distance=s.spot?s.distance??18.22:18.22,radius=distance*cos(elevation)
    cam.position.copy(at(radius*cos(orbit),2.194+distance*sin(elevation),radius*sin(orbit)))
    cam.position.x=clamp(cam.position.x,-96,108)
    cam.position.z=clamp(cam.position.z,31,119)
    cam.position.y=Math.max(1.08,cam.position.y)
   }
   cam.lookAt(at(0,2.194,0))
  }else{
   const location=tossing||place===3?rear:place===2?deck:bow
   cam.position.copy(at(...location))
   const direction=tossing?throwAngle+.091*smooth(s.toss,.736,1.421):place===1?PI:place===2?-PI*.5:.285
   const a=direction+(tossing?0:s.yaw)
   const p=tossing?-.369+.421*smooth(s.toss,.312,.807)-.341*smooth(s.toss,.937,1.663)
    +.459*smooth(s.toss,1.773,2.533)-.311*smooth(s.toss,2.782,tossTime)
    :(place===1?.106:place===2?.024:-.137)+s.pitch
   look.set(cos(a)*cos(p),sin(p),sin(a)*cos(p)).applyAxisAngle(up,ship.rotation.y)
   cam.lookAt(target.copy(cam.position).add(look))
  }
  cam.updateMatrixWorld(true)
  s.subject=fixed?'':place===4?'boat':inSight()
  s.name=subjects[s.subject]?.[0]||'Bay 27 · '+(tossing?'Martılar':sights[place])
 }
 s.view=(w,dt)=>{
  ship.updateMatrixWorld(true)
  const light=w.sun.sun
  light.target.position.copy(ship.position)
  light.target.position.z+=11.54*smooth(ship.position.z,77,108)
  light.position.copy(light.target.position).add(w.sun.offset)
  if(friend){
   friend.q.animate(dt,0,0,'sit',s.age)
   seated(friend.q,ship,4.97,s.age,s.chat,s.dialog&&s.speech<2.71,true)
  }
  player.root.visible=false
  if(s.boarding)return gate.update(s.age)
  if(s.toss!=null){
   player.root.visible=s.arms
   rig.show(w,s)
  }else if(!s.dialog&&s.angle!==2)seated(player,ship,3.892,s.age+.22,s.chat,false,false)
  setCamera()
  // A bow or rail camera may be centimetres from a passenger behind
  // its lens. Keep them out of portrait detail and the close shadow pass.
  cam.getWorldDirection(forward)
  for(const o of harbour.crew.people){
   const eyeRoom=eye.copy(o.root.position)
   eyeRoom.y+=1.12
   if(eyeRoom.sub(cam.position).dot(forward)<-1.16)o.root.visible=false
  }
 }
 s.capture=()=>{
  setCamera()
  return captureFrame(canvas,0,s.vertical)
 }
 s.end=()=>{
  if(harbour.ride!==s)return
  harbour.ride=null;rig.hide();gate.end()
  if(friend){
   delete friend.aboard
   const {root}=friend.q
   root.position.copy(save.at);root.rotation.y=save.a;root.visible=save.visible
  }
  for(const o of friend?[player,friend.q]:[player]){
   if(o.motion)o.motion.seated=o===player?0:save.seated??0
   o.animate(0)
   if(o.motion&&(o===player||save.seated==null))delete o.motion.seated
   o.faceControls?.(0,0,0,0)
  }
  player.root.visible=true
  shadowExtent(span)
  cam.fov=fov;cam.updateProjectionMatrix()
 }
 return s
}
