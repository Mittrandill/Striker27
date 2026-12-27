import {PI,cam,ease,arc,V,cos,sin} from './engine.js'
import {smooth,clamp} from './data.js'
import {sound} from './audio.js'
import {captureFrame,subjectsNear} from './camera-view.js'
import {Kayak,steer,rudder,pots,distance,relative,mooring,slip,hardEdge,guideTo,guidedStroke} from './kayak.js'
import {availablePot,beachKayak,landGlass,nextMark} from './blue-hour.js'
import {paddleEye,paddleSpray} from './kayak-view.js'
import {rowingRig} from './paddler.js'
import {creel} from './basket.js'
import {paddleControls} from './paddle-ui.js'
import {pinnedOrder,nextBasket,materials,samples} from './commissions.js'

const {abs,min,max,atan,tan}=Math
const focus=V()
const nearest=(c,k)=>pots.findIndex((p,i)=>distance(k,p)<3.39&&availablePot(c,i))
const home=pots.length
function canoeView(w,s,hull,sample,dt){
 const {eye,k,haul}=s
 const lift=haul?smooth(haul.time,.28,1.316)*(1-smooth(haul.time,3,3.966)):0
 const {x,z,yaw}=sample
 const y=hull.position.y
 const {parts}=s
 const facing=yaw+s.orbit
 for(const part of parts)part.visible=!eye
 let fov
 if(eye){
  fov=paddleEye(s,hull,sample,lift,cam,dt)
 }else{
  s.wetEye=null
  const heading=facing+(haul?lift*arc(s.orbit,haul.side*2.26):0)
  const dx=sin(heading),dz=-cos(heading)
  const side=(haul?.side||0)*lift
  focus.set(x-.168*side*cos(yaw)+.155*sin(yaw),y+.646-.079*lift,z-.168*side*sin(yaw)-.155*cos(yaw))
  let range=4.071+(k.speed*.19)-lift*2.521
  for(let t=.37;t<range;t+=.18){
   if(hardEdge(focus.x-dx*t,focus.z-dz*t)<.31){range=t-.154;break}
  }
  if(!s.range||range<s.range)s.range=range
  else s.range=ease(s.range,range,8,dt)
  range=s.range
  const offset=tan(.293-s.look+.119*lift)*range+min(.351,max(0,1.97-range))
  cam.position.set(focus.x-dx*range,y+max(.369,focus.y-y+offset),focus.z-dz*range)
  cam.lookAt(focus)
  fov=53.5+k.speed*1.12-4*lift
 }
 fov=360/PI*atan(tan(PI*fov/360)*max(1,.92/cam.aspect))
 if(abs(cam.fov-fov)>.024){cam.fov=fov;cam.updateProjectionMatrix()}
 cam.updateMatrixWorld(true)
 s.screen=headingToScreen(s,eye?facing:yaw+s.orbit)
}
function headingToScreen(s,direction){
 return arc(direction,s.k.yaw+s.angle)
}

function trim(hull,s,k,sea,weather,dt){
 const {x,z,yaw}=s
 const {age,now}=weather
 const fx=sin(yaw),fz=-cos(yaw)
 const h=(u,v)=>sea(x+fx*u+fz*v,z+fz*u-fx*v,age,now.wind)
 const bow=h(1.386,0),stern=h(-1.386,0),left=h(0,.344),right=h(0,-.344)
 const heave=(bow+stern+left+right)*.25
 const pitch=(stern-bow)/2.772+.008*k.power
 const roll=clamp((left-right)/.688-.025*k.spin+.048*k.side*k.pull,-.24,.24)
 const blend=dt>0&&hull.position.z>30?1-Math.exp(-dt*13):1
 hull.position.set(x,heave+(hull.position.y-heave)*(1-blend),z)
 const rot=hull.rotation
 rot.set(rot.x+(pitch-rot.x)*blend,PI-yaw,rot.z+(roll-rot.z)*blend,'YXZ')
}

// Physics owns the position. The camera and all splashes share the same
// interpolated pose and the same mesh-height sampler as the ferry.
export function paddling(w,canvas,trip){
 const {c,marks,harbour,player}=w
 const k=new Kayak(),hull=marks.model
 const order=pinnedOrder(c)
 const route=order&&!samples(c,order).length?nextBasket(c,order,k):-1
 const target=route>=0?route:nextMark(c,-1)
 const rig=marks.rig??=rowingRig(w,hull)
 const drops=marks.drops??=paddleSpray()
 const basket=marks.basket??=creel(hull)
 const fov=cam.fov,near=cam.near
 cam.near=.036;cam.updateProjectionMatrix()
 const s={pose:'sit',k,trip,target,order:route>=0?order:null,keys:{},film:0,subject:'',eye:false,orbit:0,look:0,angle:0,
  parts:(player.faceParts||[player.head]).filter(o=>o.visible),assist:target!==home,range:0}
 const sample={}
 player.motion.seated=1
 harbour.kayak=k
 function select(i){
  s.target=i
  s.orbit=0;s.look=0
 }
 function cue(){
  s.mark=pots[s.target]||slip
  s.guide=guideTo(k,s.mark)
  s.angle=relative(k,s.guide)
  s.near=nearest(c,k)
  s.ashore=distance(k,slip)<3.6&&k.metres>=12
  s.gap=distance(k,s.guide)
 }
 s.input=()=>{s.keys={};k.buffered=0}
 s.control=(key,pressed)=>{
  if(s.haul||s.done)return
  if(steer(s.keys,key,pressed)){
   if(pressed){
    const {drive,turn}=rudder(s.keys)
    k.request(drive,turn)
    s.recenter=true
   }
   return
  }
  if(!pressed)return
  const action={KeyC:'next',KeyV:'eye',KeyE:'lift',KeyQ:'assist',KeyR:'centre',Space:'snap'}[key]
  if(action)return s.command(action)
  if(/^Digit[1-6]$/.test(key))s.command('mark',+key.at(-1)-1)
 }
 s.command=(command,n)=>{
  if(s.haul||s.done)return
  if(command==='eye'||command==='centre'){
   if(command==='eye')s.eye=!s.eye
   s.orbit=0;s.look=0
  }
  if(command==='assist')s.assist=!s.assist
  if(command==='next')select(nextMark(c,s.target,true))
  if(command==='mark'&&(+n===home||availablePot(c,+n)))select(+n)
  if(command==='snap'){
   s.input()
   return 'snap'
  }
  if(command==='lift'){
   if(s.near>=0){
    const i=s.near,p=pots[i],berth=mooring(k,p)
    const start={x:k.x,z:k.z,yaw:k.yaw}
    s.haul={i,color:p.glass,side:berth.side,time:0,start,berth}
    k.stop();s.input()
    sound('cord')
   }else if(s.ashore)s.done=true
   else s.hint=2
  }
 }
 s.turn=(dx,dy)=>{
  if(s.haul)return
  s.recenter=false
  s.orbit+=dx*2.372
  if(s.eye)s.orbit=clamp(s.orbit,-1.45,1.45)
  s.look=clamp(s.look+dy*1.27,-.611,s.eye?.883:.395)
 }
 s.capture=()=>{
  const zoom=tan(PI*.15)/tan(PI*cam.fov/360)
  const frame=subjectsNear(w,cam.position,zoom).filter(p=>Number.isFinite(p.score))
  s.subject=frame.sort((a,b)=>a.score-b.score)[0]?.id||''
  s.name='Deniz kanosu · '+(s.last||'Aster Koyu')
  return captureFrame(canvas,0,cam.fov)
 }
 let damp=0,splash=false,rings=0,knock=0
 s.step=dt=>{
  const {haul,keys}=s
  if(haul){
   haul.time+=dt
   const {time:t,i,start,berth}=haul
   const a=smooth(t,0,.965)
   for(const key of ['x','z','yaw'])k[key]=start[key]+(berth[key]-start[key])*a
   k.stop()
   if(t>=1.216&&!haul.wet){
    haul.wet=true
    sound('liftNet')
    w.swimming.ripple(w.swimming.sea,pots[i].x,pots[i].z,.83,true)
   }
   if(t>=3.417&&!haul.collected){
    haul.collected=landGlass(c,trip,i)
    if(haul.collected){
     s.last=pots[i].name
     s.changed=true
     sound('bead')
    }
   }
   if(t>=3.95){
    if(haul.collected){
     let next=nextMark(c,i)
     if(s.order){
      const dest=nextBasket(c,s.order,k)
      if(dest>=0)next=dest
      else{
       s.complete=materials(c,s.order).complete
       s.order=null
       // A complete order suggests the beach. The player can always
       // choose C to keep exploring and gather the remaining glass.
       if(s.complete)next=home
      }
     }else s.complete=false
     select(next)
     s.find=haul.collected;s.show=3.1
    }
    s.haul=null
   }
  }else{
   if(s.show>0)s.show-=dt
   if(s.hint>0)s.hint-=dt
   knock-=dt
   const input=s.assist?guidedStroke(k,keys,s.guide,s.mark,dt):keys
   k.step(dt,input,w.weather.climate.now.wind)
   if(k.bump>1&&knock<=0){sound('gunnel',k.bump);knock=.94}
   if(s.recenter){
    s.orbit+=arc(s.orbit,0)*(1-Math.exp(-dt*5.34))
    s.look=ease(s.look,0,4,dt)
   }
  }
  cue()
 }
 s.view=(w,dt)=>{
  const {haul}=s
  const t=haul?.time||0
  k.pose(sample)
  trim(hull,sample,k,harbour.surface,w.weather.climate,dt)
  const lift=smooth(t,.127,.599)*(1-smooth(t,3.512,3.948))
  rig.pose(k,1,lift,smooth(t,.349,.943)*(1-smooth(t,3.472,3.889)),haul?.side||1,smooth(t,1.18,1.89)*(1-smooth(t,2.84,3.46)))
  // The camera is inside the raised shoulder straps during a full pull.
  // The body and hands stay visible below the eye line.
  rig.jacket.visible=!s.eye
  basket.show(rig,haul)
  const {age,now}=w.weather.climate,{x,y,z}=rig.point
  hull.bearing?.(sample.yaw,s.angle)
  const surface=harbour.surface(x,z,age,now.wind)
  drops(dt,k,rig.point,surface)
  const touching=k.dip>.24&&y<surface+.015
  damp-=dt;rings-=dt
  if(touching&&!splash&&damp<0){
   w.swimming.ripple(w.swimming.sea,x,z,.673+.092*k.speed,true)
   sound('paddle',s.eye?k.side*.59:k.side*.37)
   damp=.413;rings=.177
  }else if(touching&&rings<0){
   w.swimming.ripple(w.swimming.sea,x,z,.294,false)
   rings=.196
  }
  splash=touching
  canoeView(w,s,hull,sample,dt)
  w.sun.sun.target.position.copy(hull.position)
  w.sun.sun.position.copy(hull.position).add(w.sun.offset)
 }
 s.end=()=>{
  for(const part of s.parts)part.visible=true
  harbour.kayak=null
  drops.clear()
  hull.bearing?.(0,null)
  rig.destroy()
  rig.shaft.visible=false;basket.p.visible=basket.piece.visible=false
  player.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  marks.dry()
  cam.near=near;cam.fov=fov;cam.updateProjectionMatrix()
  return beachKayak(c,trip,k)
 }
 rig.shaft.visible=true
 hull.visible=true
 cue()
 paddleControls(s,c)
 return s
}
