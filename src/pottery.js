import {T,V,cam,PI,sin,cos} from './engine.js'
import {clamp,smooth} from './data.js'
import {sound} from './audio.js'
import {advance} from './career.js'
import {restConflict} from './training.js'
import {crafts,glass} from './blue-hour.js'
import {centre,oven,tray} from './workshop.js'
import {shelveDraft,resumeWheel,lampName,radius,fire,canSet,benchIssue,collect,shelf,carryLamp,kilnLeft,workMinutes} from './throwing.js'
import {palmAxes,pointHand,curlFingers,gripAt} from './handcraft.js'
import {wheelControls} from './wheel-ui.js'

const {abs,min,max,atan,tan}=Math
const q=new T.Quaternion(),v=V(),normal=V(),local=V(),aim=V(),position=V()
const keys={KeyA:'in',KeyD:'out',KeyW:'up',KeyS:'down',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'in',ArrowRight:'out'}
const hand=V()
function decorate(hero,table,s,side){
 const {wheel:w,dab,stage}=s
 const pressure=w.wet,shaping=stage==='shape'
 const y=shaping?w.y:dab?[.49,.241,.751][dab.row]:.481
 const d=radius(w.r,y)*.001
 const spin=w.angle
 const level=centre.y+.011+y*w.height
 const reach=shaping?.986:dab?.97:.787
 const edge=side>0?1:-1
 const up=.121*side-.175
 // Fingers curl toward opposite walls of the same spinning vessel.
 const x=side*(d*.928+.046+.026*(1-reach))
 const z=.553-d*.422-.061
 local.set(x,level+side*.008,z)
 if(!shaping){
  local.x+=side*.062
  local.y-=.065
  local.z-=.058
 }
 if(dab&&side<0){
  const t=dab.t,phase=smooth(t,.086,.633)*(1-smooth(t,.689,.947))
  local.set(-.32+.242*phase,level+.031+.081*(1-phase),.194+phase*(.302-d*.801))
  palmAxes(q,v.set(.28,-.727,1).normalize(),normal.set(.832,-.352,.15))
  gripAt(hero,side,local,q,.562)
  const b=hero.bones.RHand
  table.trinket.position.copy(b.localToWorld(hand.set(.096,.058,-.004)))
  table.trinket.quaternion.copy(b.getWorldQuaternion(q))
  table.trinket.scale.set(.638,.745,1.172)
  return
 }
 palmAxes(q,v.set(-edge*(.037+.071*pressure),up,1).normalize(),normal.set(-side,-.17,.082))
 pointHand(hero,side,local,q,1.086,-1,-.319)
 curlFingers(hero,side,.143+.067*pressure+.019*sin(spin))
}
function potterPose(w,s){
 const {player:o,workshop:bench}=w
 const {root,motion,bones:b}=o
 root.visible=true
 motion.seated=1
 root.position.set(centre.x-.553,.018,centre.z)
 root.rotation.set(0,PI/2,0,'YXZ')
 o.shade.visible=false
 bench.stool.visible=true
 if(!b)return
 const height=s.wheel.y,f=s.stage==='shape'?1:0
 o.tilt(b.Spine,.153+.19*(1-height)*f,.024,.012*sin(s.age*1.633))
 o.tilt(b.Spine1,.071+.028*sin(s.age*1.83),-.018,0)
 o.tilt(b.Head,.231-.043*height,-.027+.056*sin(s.age*1.16),.041)
 o.plantFoot(1,.204,.094,.143,.254,1,.452)
 o.plantFoot(-1,-.196,.161+.013*sin(s.wheel.angle),.155,.182,1,.45)
 for(const side of [-1,1])decorate(o,bench,s,side)
}

function placeLamp(w,s){
 const {workshop:b}=w,{light}=b,h=light.root
 const {age,stage,wheel,dab}=s
 const wheelMode=['shape','inlay','sign','warning'].includes(stage)&&s.source!=='wait'
 b.stool.visible=wheelMode
 b.trinket.visible=!!dab&&dab.t>.036&&dab.t<.609
 h.visible=true
 b.heat.visible=false
 if(wheelMode){
  h.position.copy(centre)
  h.rotation.y=b.wheel.rotation.y=wheel.angle
  if(s.dirty||s.outline!==wheel.version){
   light.set(wheel,stage==='shape')
   s.outline=wheel.version;s.dirty=false
  }
  light.handle.visible=light.wick.visible=false
  light.animate(age,0)
  if(stage==='shape'||stage==='inlay')potterPose(w,s)
  else w.player.root.visible=w.player.shade.visible=false
  return
 }
 w.player.root.visible=w.player.shade.visible=false
 const t=s.timer
 let open=0,hot=0,slide=0
 if(stage==='fire'){
  slide=1-smooth(t,.07,1.038)
  open=1-smooth(t,1.103,1.684)
  hot=smooth(t,1.656,2.36)
 }else if(stage==='wait'||stage==='warning')hot=.84
 else if(stage==='cool'){
  hot=(1-smooth(t,1.81,4.51))*(.841+.143*sin(t*2))
  open=smooth(t,4.512,5.094)
  slide=smooth(t,5.125,6.084)
 }else{
  open=slide=1
  h.rotation.y=s.orbit
 }
 h.position.copy(oven).lerp(position.copy(tray),slide)
 b.door.rotation.y=open*1.715
 b.slide(slide)
 b.glow(age,hot)
 if(stage==='packed'){
  light.wick.visible=light.handle.visible=true
  light.animate(age,.548*smooth(t,.084,.461))
 }
}
function frame(s,dt){
 const {stage,wheel,timer:t}=s
 const portrait=1-smooth(cam.aspect,.64,1.13)
 let lens=42
 // In the close-up the camera sits just above the collar. Clip the shirt
 // before it can eclipse the hands when the player leans into the clay.
 cam.near=stage==='shape'&&!s.wide?.266:.025
 if(stage==='shape'||stage==='inlay'||(stage==='sign'||stage==='warning')&&s.source!=='wait'){
  const shaped=stage==='shape',sign=!shaped&&stage!=='inlay'
  aim.set(centre.x,centre.y+wheel.height*(sign?.701:.54),centre.z)
  if(s.wide){
   position.set(22.149,1.549,-122.702)
   aim.x-=.233;aim.y+=.053;lens=56
  }else{
   const angle=s.orbit
   const r=sign?.739:shaped?.587:.497
   position.set(centre.x-r*cos(angle),centre.y+(shaped?.618:sign?.48:.569),centre.z+r*sin(angle))
   lens=shaped?38:sign?43:47
  }
 }else{
  const over=stage==='ready'||stage==='packed'||stage==='cool'&&t>=5.19
  const a=over?stage==='cool'?smooth(t,5.19,6.18):1:stage==='fire'?1-smooth(t,0,1.13):0
  position.set(oven.x-.38-.124*a,1.63+.034*a,oven.z+1.334+.466*a)
  aim.set(oven.x,oven.y+.221,oven.z).lerp(local.set(tray.x,tray.y+.175,tray.z),a)
  lens=37.6
 }
 aim.y-=.134*portrait*(stage==='shape'||stage==='sign'||stage==='inlay'?.98:1.38)
 const scale=max(1,.966/cam.aspect)
 cam.fov=360/PI*atan(tan(PI*lens/360)*scale)
 cam.updateProjectionMatrix()
 const snap=!s.eye||dt<=0
 if(snap){s.eye=position.clone();s.focus=aim.clone()}
 else{
  const mix=1-Math.exp(-dt*9)
  s.eye.lerp(position,mix)
  s.focus.lerp(aim,mix)
 }
 cam.position.copy(s.eye)
 cam.lookAt(s.focus)
}

export function pottery(w){
 const {c,player,workshop:b}=w
 b.refresh()
 b.root.visible=true
 const m=crafts(c),ready=m.studio&&!kilnLeft(c)
 const prev={fov:cam.fov,near:cam.near}
 const s={
  wheel:resumeWheel(c),timer:0,age:1,stage:m.studio?(ready?'ready':'wait'):'shape',
  orbit:.064,keys:{},dirty:true,wide:false,pose:'sit',name:m.draft?.name||lampName(c),
  piece:m.studio?.piece
 }
 const parts=(player.faceParts||[player.head]).filter(p=>p.visible)
 const wheel=s.wheel
 if(s.piece)b.light.set(s.piece)
 cam.near=.025;cam.updateProjectionMatrix()
 const craft=()=>!s.piece&&!m.studio
 function draft(){
  if(!craft())return
  shelveDraft(c,wheel,s.name);s.changed=true
 }
 s.signature=value=>{
  if(s.stage!=='sign')return
  s.name=value
  draft()
 }
 function next(stage){
  s.stage=stage;s.timer=0;s.dirty=true;s.rebuild=true;s.keys={}
  s.wide=false;s.orbit=.064;s.hint=''
 }
 function commit(confirmed){
  const wait=s.source==='wait'
  const kind=wait?'wait':'form'
  const issue=benchIssue(c,kind)
  if(issue){s.hint=issue;return}
  const duration=wait?kilnLeft(c):workMinutes
  if(!confirmed&&restConflict(c,duration)){
   s.duration=duration;next('warning');return
  }
  if(wait){
   if(duration<=0)return next('ready')
   next('cool')
  }else{
   const piece=fire(c,wheel,s.name)
   if(!piece)return
   s.piece=piece
   b.light.set(piece)
   s.changed=true
   next('fire')
   sound('kilnSlide')
  }
  sound('clay')
 }
 s.input=()=>{
  if(s.stage==='shape'&&(s.dragging||s.keys.in||s.keys.out))draft()
  s.keys={};s.dragging=false
 }
 s.control=(key,pressed)=>{
  const action=keys[key]
  if(action&&s.stage==='shape'){
   const work=action==='in'||action==='out'
   if(pressed&&work&&!s.keys.in&&!s.keys.out)wheel.remember()
   s.keys[action]=pressed
   if(!pressed&&work)draft()
   return
  }
  if(!pressed)return
  if(key==='KeyV')return s.command('wide')
  if(key==='KeyZ')return s.command('undo')
  if(key==='KeyE')return s.command('next')
  if(key==='KeyR')return s.command('reset')
  if(s.stage==='inlay'&&/^Digit[1-3]$/.test(key))s.command('bead',+key.at(-1)-1)
 }
 s.turn=(dx,dy)=>{
  if(s.stage==='shape'){
   if(!s.dragging)wheel.remember()
   s.dragging=true;s.since=0
   wheel.drag(dx,dy)
  }else if(['inlay','sign','ready','packed'].includes(s.stage))s.orbit=clamp(s.orbit+dx*2.76,-.866,.889)
 }
 s.command=(id,n)=>{
  if(s.dab||s.done)return
  const stage=s.stage
  if(id==='wide'&&(stage==='shape'||stage==='inlay')){
   s.wide=!s.wide
   return
  }
  if(stage==='warning'){
   if(id==='revise')next(s.source)
   if(id==='proceed')commit(true)
  }
  if(stage==='shape'){
   if(id==='reset'){wheel.reset();draft()}
   if(id==='undo'){wheel.undo();draft()}
   if(id==='next'){
    if(!wheel.shaped){s.hint='Kili sık veya genişlet.';return}
    draft();next('inlay')
   }
   return
  }
  if(stage==='inlay'){
   if(id==='back')return next('shape')
   if(id==='glaze'&&Number.isInteger(+n)&&+n>=0&&+n<5)wheel.glaze=+n
   else if(id==='motif'&&Number.isInteger(+n)&&+n>=0&&+n<3)wheel.motif=+n
   else if(id==='undo')wheel.beads.pop()
   else if(id==='bead'&&canSet(c,wheel.beads,+n)){
    s.dab={color:+n,row:wheel.beads.length,t:0}
    b.trinket.material.color.set(glass[+n].hex)
    return
   }else if(id==='next'){
    if(!wheel.beads.length){s.hint='En az bir cam rengi seç.';return}
    return next('sign')
   }else return
   s.dirty=true;s.rebuild=true;draft()
  }
  if(stage==='sign'){
   if(id==='back'){
    s.name=s.readName()||s.name
    draft()
    return next('inlay')
   }
   if(id==='next'){
    s.name=s.readName()||lampName(c)
    s.source=stage
    commit(false)
   }
  }
  if(stage==='wait'&&id==='next'){s.source=stage;commit(false)}
  if(stage==='ready'&&id==='next'){
   const piece=collect(c)
   if(!piece){s.hint=benchIssue(c,'collect');return}
   next('packed')
   sound('paper')
   s.changed=true
  }
  if(stage==='packed'){
   if(id==='home'&&shelf(c,s.piece.id)){s.atHome=true;s.done=true}
   if(id==='carry'&&carryLamp(c,s.piece.id)){s.held=true;s.done=true}
   if(id==='next')s.done=true
  }
 }
 let rub=0
 s.step=dt=>{
  if(!dt||s.done)return
  s.age+=dt;s.timer+=dt;rub-=dt
  const {stage,keys:k,dab}=s
  if(stage==='shape'||stage==='inlay'||stage==='sign'){
   if(s.dragging&&(s.since+=dt)>.226){s.dragging=false;draft()}
   wheel.step(dt,+!!k.out-+!!k.in,+!!k.up-+!!k.down,stage==='shape')
   if(wheel.wet>.16&&stage==='shape'){
    s.hint=''
    if(rub<0){rub=.353;sound('turnClay')}
   }
   if(dab){
    dab.t+=dt
    if(!dab.set&&dab.t>=.61){
     wheel.beads.push(dab.color)
     s.dirty=s.rebuild=dab.set=true
     s.hint=''
     draft();sound('bead')
    }
    if(dab.t>=.94)s.dab=null
   }
  }
  if(stage==='fire'&&s.timer>=1.622&&s.timer-dt<1.622)sound('latch')
  if(stage==='cool'&&s.timer>=4.624&&s.timer-dt<4.624)sound('latch')
  if(stage==='cool'&&s.timer>=5.124&&s.timer-dt<5.124)sound('kilnSlide')
  if(stage==='fire'&&s.timer>2.471)next('wait')
  if(stage==='cool'&&s.timer>6.114){
   const issue=benchIssue(c,'wait')
   if(issue){next('wait');s.hint=issue;return}
   advance(c,kilnLeft(c));s.changed=true
   next('ready')
  }
 }
 s.view=(_,dt)=>{
  const hide=!s.wide&&craft()
  for(const part of parts)part.visible=!hide
  placeLamp(w,s)
  frame(s,dt)
 }
 s.end=()=>{
  if(craft()){
   s.name=s.readName()||s.name
   draft()
  }
  for(const part of parts)part.visible=true
  player.root.visible=player.shade.visible=true
  delete player.motion.seated
  player.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  b.refresh()
  b.stool.visible=false
  cam.near=prev.near;cam.fov=prev.fov;cam.updateProjectionMatrix()
  if(s.held)return s.piece.name+' · F ile ışığı değiştir, G ile çantaya koy.'
  if(s.atHome)return s.piece.name+' evdeki yerini aldı.'
  if(s.stage==='packed')return s.piece.name+' · Feneri akşam sahile götürebilirsin.'
  if(m.studio)return kilnLeft(c)?'Fırından almana '+Math.ceil(kilnLeft(c))+' dk kaldı.':'Soğuyan fenerini tezgahtan alabilirsin.'
  if(m.draft)return 'Çarkta bıraktığın tasarım saklandı.'
 }
 wheelControls(s,c)
 return s
}
