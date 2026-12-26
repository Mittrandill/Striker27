import {T,group,scene,V,cam,PI,sin,cos,mat,flat,box,ell,mesh,blob} from './engine.js'
import {spoutZ,trayY,spoutY,pitch,dialHeight,dialOffset,front} from './espresso-machine.js'
import {Barista,cupSize} from './barista.js'
import {coffeeCup} from './coffee.js'
import {Grasp} from './grasp.js'
import {smooth} from './boarding.js'
import {sound} from './audio.js'

const point=V(),tip=V()
const cupY=trayY+.056
function tray(){
 const q=group(scene),cup=coffeeCup(q)
 cup.scale.setScalar(.78)
 const dark=mat('#63361c',.23),white=mat('#fff0c3',.26)
 const aqua=new T.MeshStandardMaterial({color:'#b7e5f4',roughness:.08,metalness:.14,transparent:true,opacity:.57,depthWrite:false,side:T.DoubleSide})
 const flow=[aqua,dark,white].map((m,i)=>{
  const geo=new T.CylinderGeometry(1,1,1,9,17,true),a=geo.attributes.position,seed=a.clone()
  const o=mesh(q,geo,m,(i-1)*pitch,spoutY,spoutZ,false)
  o.frustumCulled=false
  a.setUsage(T.DynamicDrawUsage)
  return {o,a,seed}
 })
 const dial=side=>{
  const g=group(q,dialOffset*side,dialHeight,front+.003)
  box(g,.0035,.064,.002,0,.017,0,'#a5331e')
  ell(g,.007,.007,.002,0,0,.002,mat('#313432',.31,.51))
  return g
 }
 const pressure=dial(-1),temp=dial(1)
 const light=flat('#ffb24c',2.06)
 const indicator=ell(q,.011,.011,.002,0,1.504,front+.016,light)
 const shadow=blob(q,0,trayY+.001,spoutZ,.153,.166,.87)
 return {q,cup,flow,pressure,temp,indicator,shadow}
}

function pump(rig,s,shown,level){
 const {flow,pressure,temp,indicator}=rig
 pressure.rotation.z=2.26-3.82*s.flow+.046*s.flow*sin(s.age*29)
 temp.rotation.z=-1.838-.093*s.flow
 indicator.position.x=pitch*(s.tap-1)
 indicator.visible=shown
 for(let i=0;i<flow.length;i++){
  const {o,a,seed}=flow[i]
  o.visible=shown&&i===s.tap&&s.flow>.026
  if(!o.visible)continue
  const height=spoutY-(trayY+.111*level)
  for(let j=0;j<a.count;j++){
   const f=.5-seed.getY(j)
   const r=(i===1?.004:.0054)*Math.sqrt(s.flow)*(.94-.27*f+.05*sin(s.age*32-17*f))
   a.setXYZ(j,seed.getX(j)*r+.001*f*sin(7*f+s.age*9),-f*height,seed.getZ(j)*r)
  }
  a.needsUpdate=true;o.geometry.computeVertexNormals()
 }
}

// Hold a world-space cup against the same palm and finger joints that carry
// the drink out into town. A dummy in actor space keeps the cup unparented.
const proxy={position:V(),quaternion:new T.Quaternion()}
function grip(hand,cup,destination,blend){
 const actor=hand.avatar
 if(!actor.bones)return
 const root=actor.root
 root.worldToLocal(point.copy(destination))
 hand.place(proxy,point.x,point.y,point.z,.041,false,0,true)
 if(blend>0)cup.position.lerp(root.localToWorld(point.copy(proxy.position)),blend)
}
function visitor(w,s){
 const guests=w.walkers.filter(o=>o.dir)
 const worker=w.barista
 const o=s.work?guests[(s.day+s.index)%guests.length]:worker
 const base={pose:o.pose,x:o.x,z:o.z,dir:o.dir,serving:o.serving,pace:o.pace}
 const {q}=o,old=q.root.rotation.y,from=q.root.position.clone()
 // The pedestrian mixer throttles by simulation position. Move the guest
 // into the cafe for the whole shot so the arms never accumulate stale poses.
 o.dir=0;o.serving=true;o.pace=0
 o.x=s.work?-.133:.244;o.z=s.work?-4.226:-5.635
 const hand=new Grasp(q)
 function present(cup,t){
  const offer=smooth(t,.405,1.153),take=smooth(t,1.184,1.883)
  q.root.rotation.y=s.work?PI:0
  q.root.position.set(o.x,.019,o.z)
  q.root.visible=true
  if(q.bones){
   const lean=s.work?.169*(1-take):.177*offer
   q.tilt(q.bones.Spine1,.034+lean,0,-lean*.14)
   q.tilt(q.bones.Head,.06+.176*(s.work?1-take:1-offer),.043*sin(t*2.14),0)
  }
  // Leave the cup in brief contact with the counter between hands.
  if(s.work){
   cup.position.set(.081,1.176+.099*(1-offer),-5.211+.484*offer)
   tip.set(.083,1.178+.157*take,-4.727+.146*take)
   point.set(.154,1.134,-4.523).lerp(tip,smooth(t,.563,1.19))
   grip(hand,cup,point,smooth(t,1.156,1.278))
   cam.position.set(-.172,1.508,-5.483)
   cam.lookAt(-.039,1.377+.064*take,-4.282)
  }else{
   cup.position.set(.058,1.176+.182*(1-offer),-5.27+.225*offer+.307*take)
   tip.set(.061,1.184+.112*take,-5.052-.227*take)
   point.copy(cup.position).lerp(tip,take)
   grip(hand,cup,point,1-smooth(t,1.14,1.305))
   cam.position.set(.163,1.503,-4.098-.057*take)
   cam.lookAt(.137,1.395-.078*take,-5.334)
  }
 }
 function end(){
  Object.assign(o,base)
  q.root.position.copy(from);q.root.rotation.y=old
 }
 return {present,end,o}
}
export function brewing(w,kind){
 const s=new Barista(w.c,kind),rig=w.counter??=tray()
 const {cup,q,shadow}=rig
 const guest=visitor(w,s)
 q.visible=true
 s.arms=s.work
 let soundDelay=0,placed=false,mode='',handled=false
 const oldFov=cam.fov
 s.view=(world,dt)=>{
  const filling=s.phase==='fill',close=filling||s.time<.382
  const move=smooth(s.time,0,.37)
  const amount=s.total
  const latte=s.milk>21
  const limit=s.kind===0?76:cupSize
  const liquid=Math.min(.933,amount/limit)
  const style=latte?2:s.levels[0]?1:0
  if(close){
   const wide=cam.aspect
   const fov=wide<1?54:46
   if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
   const span=wide<1?.882:Math.max(.879,1.098/wide)
   const center=(s.spot-1)*pitch
   world.shopLight.position.set(center*.65,1.625,spoutZ+.484)
   world.shopLight.intensity=.743
   const pull=filling?0:move
   cam.position.set(.015+center*(wide<1?.92:.127),1.624,spoutZ+span)
   cam.lookAt(.015+center*(wide<1?.955:.071),wide<1?1.156:1.241,spoutZ)
   cup.position.set(center*(1-.38*pull),cupY+.033*pull,spoutZ+.274*pull)
   const actor=world.player
   guest.o.q.root.visible=false
   actor.root.visible=!!s.arms
   if(s.arms){
    actor.root.position.set(center-.018,-.267,spoutZ+.566+.22*pull)
    actor.root.rotation.y=PI+.183
    tip.copy(cup.position)
    grip(world.grasp,cup,tip,0)
   }
  }else{
   const fov=cam.aspect<1?65:51
   if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
   world.player.root.visible=false
   guest.o.pose='talk'
   guest.present(cup,s.time)
   if(!placed&&s.time>1.077){sound('plate');placed=true}
  }
  cup.rotation.z=close?-s.slope*.19:0
  cup.fill(liquid/(style ? .424 : .355),0,s.slope,style)
  shadow.visible=close?filling:s.time<1.47
  shadow.position.set(cup.position.x,close?trayY+.002:1.122,cup.position.z)
  pump(rig,s,close,liquid)
  const active=s.flow>.07
  if(!handled||mode!==s.tap){
   if(handled)sound('valve')
   handled=true;mode=s.tap;soundDelay=0
  }
  soundDelay-=dt
  if(active&&soundDelay<=0){
   sound(s.tap===2?'froth':s.tap===1?'percolate':'trickle')
   soundDelay=.26
  }
 }
 s.end=()=>{
  q.visible=false;guest.end()
  cam.fov=oldFov;cam.updateProjectionMatrix()
 }
 return s
}
