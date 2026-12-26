import {T,PI,cam,V,cos,sin} from './engine.js'
import {cash,smooth,clamp} from './data.js'
import {btn,icon} from './ui.js'
import {orders,signOff,displayMinutes,ordersDone,artisanGoal} from './commissions.js'
import {cleanName} from './throwing.js'
import {sound} from './audio.js'
import {captureFrame} from './camera-view.js'
import {palmAxes,gripAt,curlFingers,pointHand} from './handcraft.js'
import {patternCard,sealAt} from './pattern-card.js'

const tip=V(),palm=V(),xaxis=V(),yaxis=V(),hand=new T.Quaternion()
const focus=V(),eye=V()
const {tan,atan,max,abs}=Math
const stampTime=.739
const button=(action,title,style='')=>btn('blue:'+action,title,style)
const key=label=>'<kbd>'+label+'</kbd>'

function camera(s,dt,angle,look,portrait){
 const wide=max(1,portrait/cam.aspect)
 cam.fov=360/PI*atan(tan(PI*angle/360)*wide)
 cam.updateProjectionMatrix()
 if(!s.eye||!dt){
  s.eye=eye.clone();s.focus=look.clone()
 }else{
  const mix=1-Math.exp(-dt*7.7)
  s.eye.lerp(eye,mix);s.focus.lerp(look,mix)
 }
 cam.position.copy(s.eye)
 cam.lookAt(s.focus)
 cam.updateMatrixWorld(true)
}
function shopView(s,dt){
 const {w,front,orbit,age}=s,{root,shop,x}=front
 const hero=w.player
 const a=s.close?orbit:-.318+orbit
 const r=s.close?1.73:5.244
 const u=s.close?x:.198
 eye.set(u+r*sin(a),s.close?1.869+s.tilt:1.594+s.tilt*2.37,(s.close?.549:0)+r*cos(a))
 focus.set(u,1.966,s.close?.651:.206)
 root.localToWorld(eye);root.localToWorld(focus)
 camera(s,dt,s.close?37.231:43.694,focus,s.close?.838:1.43)
 hero.root.visible=!s.close
 if(hero.root.visible){
  root.localToWorld(hero.root.position.set(.117,.03,1.256))
  hero.root.rotation.set(0,shop.angle+2.347+.062*sin(age*.866),0,'YXZ')
  if(hero.bones)hero.tilt(hero.bones.Head,-.19,.044,.037*sin(age*1.78))
 }
}
function exchange(s,dt){
 const {w,front,card,stage,age}=s,{root,seller,shop}=front
 const {q:o}=seller,{sheet,stamp,sealMark}=card
 const hero=w.player
 const slide=smooth(age,.61,2.014),take=smooth(age,1.29,2.086)
 const t=stage==='stamp'?s.timer:0
 const lean=smooth(t,.019,.377)*(1-smooth(t,.897,1.45))
 const down=smooth(t,.487,stampTime)*(1-smooth(t,.874,1.148))
 const look=smooth(age,.81,2.23)
 const speaking=stage==='offer'&&s.timer<3.54
 root.localToWorld(hero.root.position.set(.051,.015,-2.174-.109*slide))
 hero.root.rotation.set(0,shop.angle+PI,0,'YXZ')
 hero.root.visible=true
 o.root.visible=true
 root.localToWorld(o.root.position.set(-.091,.012,-3.544+.044*lean))
 o.root.rotation.set(0,shop.angle,0,'YXZ')
 o.animate(dt,0,0,'',age)
 sheet.position.set(0,1.036+.233*(1-smooth(age,.38,1.18)),-2.573-.487*slide)
 sheet.rotation.x=.693*(1-smooth(age,.39,1.13))
 const upright=1-smooth(age,.39,1.13)
 if(hero.bones){
  const b=hero.bones
  hero.tilt(b.Spine,.134+.144*slide-.17*take,-.028,0)
  hero.tilt(b.Head,.283-.294*look,.062,.012)
  for(const side of [-1,1]){
   const reach=smooth(age,1.37,2.141)
   sheet.localToWorld(tip.set(-side*(.147-.014*upright),.05-.071*upright,.098))
   hero.root.worldToLocal(tip)
   tip.lerp(palm.set(side*.262,.868,.114),reach)
   tip.z-=.079
   tip.y+=.174*sin(reach*PI)
   palmAxes(hand,xaxis.set(-side*.319,-.177+.507*upright-.98*reach,1).normalize(),
    yaxis.set(-side*(1-.58*upright),-.506+1.506*upright+.56*reach,-.079))
   pointHand(hero,side,tip,hand,.874,-1,-.47)
   curlFingers(hero,side,.081+.108*upright+.258*reach)
  }
 }
 // The stamp comes down on the unused corner of the drawing. Pin the tool
 // to the desk during contact while solving the clerk's arm in actor space.
 const impactZ=sheet.position.z+sealAt[2]
 const z=-3.127+(impactZ+3.127)*lean
 const sideX=-.389+(sealAt[0]+.389)*lean
 const y=1.038+.126*sin(PI*lean)+.209*lean*(1-down)
 stamp.position.set(sideX,y,z)
 stamp.rotation.set(.117*lean*(1-down),.28-.516*lean,-.185*lean*(1-down))
 sealMark.visible=!!s.result
 if(o.bones){
  const b=o.bones
  o.tilt(b.Spine,.107+.214*lean+.048*take,.048,-.025)
  o.tilt(b.Head,.3-.291*look+.417*lean+.082*sin(5.24*age)*Number(speaking),.149,-.042)
  o.faceControls?.(.44,0,speaking?.181:0,speaking?.44*abs(sin(11.1*age)*cos(7.27*age)):0)
  stamp.localToWorld(tip.set(0,.069,0))
  o.root.worldToLocal(tip)
  palmAxes(hand,xaxis.set(.289-.142*lean,-.136,1).normalize(),yaxis.set(1,-.074,-.199))
  gripAt(o,-1,tip,hand,.962)
  sheet.localToWorld(tip.set(.122,.082,-.131))
  o.root.worldToLocal(tip)
  tip.z-=.109
  tip.lerp(palm.set(.276,1.118,.274),1-take)
  palmAxes(hand,xaxis.set(-.319,-.498,1).normalize(),yaxis.set(-.231,-1,-.138))
  pointHand(o,1,tip,hand,.832,-.677,-.847)
  curlFingers(o,1,.121)
 }
 const wide=cam.aspect<1
 const angle=stage==='stamp'?smooth(t,.018,.492):0
 // On the narrow side of the sports counter the camera must stay
 // in front of the shoeboxes along the wall.
 const inset=shop.id==='sports'
 eye.set(-.472-(inset?.739:.987)*look,1.651-.028*look,-2.074-.669*look)
 focus.set(0,1.232-.017*look,-2.665-.259*look)
 eye.lerp(tip.set(-.253,1.544,-2.587),angle)
 focus.lerp(tip.set(-.034,1.068,-3.029),angle)
 root.localToWorld(eye);root.localToWorld(focus)
 if(wide)focus.y-=.089
 const framing=44.81+(inset?16.15:6.49)*look
 camera(s,dt,framing+(39.13-framing)*angle,focus,1.144)
}

function panel(s){
 const {order,stage,piece}=s
 const title='<div class="potTop"><aside class="potLabel"><small>'+order.shop.name+'</small><b>'+
  cleanName(piece.name)+'</b></aside><nav>'+btn('close',icon('close'),'','Kapat')+'</nav></div>'
 if(stage==='offer')return title+'<div class="lampChat drawingOffer"><small>'+order.title+'</small><p>'+order.offer+'</p><strong>'+
  'Çizim ücreti '+cash(order.price)+' · '+displayMinutes+' dk · Fener sende kalır.</strong>'+
  button('approve',key('E')+'Anlaştık','sayYes')+btn('close','Şimdi değil','later')+'</div>'
 if(stage==='outside'){
  const earned=s.result?'+'+cash(order.price)+' · '+ordersDone(s.w.c)+' / '+orders.length+' vitrin':'Vitrinim'
  const count=ordersDone(s.w.c)
  const gift=!s.result?'':count===artisanGoal?' · Mavi Saat tişörtü açıldı':count===orders.length?' · Kanon plajda hazır':''
  return title+'<div class="blueWake"><div class="oarHint">'+earned+gift+'</div><div class="lampSwitch">'+
   button('angle',key('V')+(s.close?'Uzaklaş':'Yakınlaş'))+button('snap',icon('photo')+key('Boşluk'))+
   button('finish',key('E')+'Bitir')+'</div></div>'
 }
 return title
}
export function showPattern(w,canvas,order,piece,already){
 const front=w.shopWindows.get(order.id),{seller}=front
 const o=seller.q,old={position:o.root.position.clone(),angle:o.root.rotation.y,visible:o.root.visible}
 const card=w.patternCard??=patternCard()
 const fov=cam.fov
 const s={w,front,card,order,piece,pose:'stand',age:0,timer:0,stage:'',close:false,orbit:0,tilt:0,film:0,subject:'',
  name:order.shop.name+' · '+piece.name}
 function next(id){
  s.stage=id;s.timer=0;s.dirty=true
  if(id==='outside'){
   s.eye=null
   card.root.visible=false
   seller.aboard=false
   o.root.position.copy(old.position)
   o.root.rotation.y=old.angle
   o.root.visible=old.visible
   o.faceControls?.(0,0,0,0)
  }
 }
 if(!already){
  seller.aboard=true
  card.root.position.copy(front.root.position)
  card.root.rotation.y=order.shop.angle
  card.root.visible=true
  card.trace(piece,w.c)
  sound('paper')
 }
 next(already?'outside':'sketch')
 s.command=id=>{
  if(s.stage==='offer'&&id==='approve')next('stamp')
  if(s.stage!=='outside')return
  if(id==='angle'){s.close=!s.close;s.eye=null;s.orbit=s.tilt=0;s.dirty=true}
  if(id==='snap')return 'snap'
  if(id==='finish')s.done=true
 }
 s.control=(k,down)=>{
  if(!down)return
  if(k==='KeyV')return s.command('angle')
  if(k==='Space')return s.command('snap')
  if(k==='KeyE')return s.command(s.stage==='outside'?'finish':'approve')
 }
 s.turn=(dx,dy)=>{
  if(s.stage!=='outside')return
  s.orbit=clamp(s.orbit+dx*2.35,-.532,.782);s.tilt=clamp(s.tilt+dy,-.362,.51)
 }
 s.step=dt=>{
  s.age+=dt;s.timer+=dt
  if(s.stage==='sketch'&&s.timer>=2.224)next('offer')
  if(s.stage==='stamp'){
   if(!s.result&&s.timer>=stampTime){
    s.result=signOff(w.c,order,piece)
    if(!s.result){s.done=true;return}
    s.changed=true
    sound('stamp')
   }
   if(s.timer>=1.732)next('outside')
  }
 }
 s.view=(w,dt)=>s.stage==='outside'?shopView(s,dt):exchange(s,dt)
 s.capture=()=>captureFrame(canvas,s.film,cam.fov)
 s.end=()=>{
  next('outside')
  delete seller.aboard
  w.player.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  w.player.root.visible=true
  cam.fov=fov;cam.updateProjectionMatrix()
  return s.result
 }
 s.mount=el=>{el.className='pastime framing';s.dirty=true}
 s.render=el=>{
  if(!s.dirty)return
  el.innerHTML='<div class="potView vigil" data-glass>'+panel(s)+'</div>'
  s.dirty=false
 }
 return s
}
