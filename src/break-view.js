import {T,V,PI,cam,group,sin,cos} from './engine.js'
import {smooth} from './data.js'
import {sound} from './audio.js'
import {gripAt,palmAxes} from './handcraft.js'
import {carrier,soda} from './sun-bottle.js'
import {captureFrame} from './camera-view.js'
import {TeamBreak} from './team-break.js'
import {breakAt} from './sun-crew.js'
import {breakHUD} from './break-hud.js'
import {squadPortrait,watch} from './squad-portrait.js'

const v=V(),base=V(),forward=V(),normal=V(),anchor=V(),focus=V(),eye=V()
const pose=new T.Quaternion(),up=V(0,1,0),axis=V(1,0,0)
const actors=[-1,1,0]
const boxHeight=.876,origin=breakAt.x+.564
const yawOf=side=>side?PI+side*.465:0
const slot=side=>side<0?0:side>0?2:1
function equipment(root){
 const stand=group(root,origin,0,breakAt.z)
 stand.rotation.y=PI/2
 const rack=carrier(stand)
 rack.root.position.y=boxHeight
 rack.handle.rotation.x=1.53
 rack.show(null,0)
 return {stand,bottles:actors.map(()=>soda(stand,true))}
}

function transfer(o,b,side,progress,tilt,cap=false){
 if(!o.bones||progress<.001)return
 const here=cap?b.cap.localToWorld(v.set(0,.014,0)):b.root.localToWorld(v.set(0,.084,-.003))
 o.root.worldToLocal(here)
 v.lerp(base.set(side*.306,.985,.111),1-progress)
 if(cap)palmAxes(pose,forward.set(-side*.61,-.36,1).normalize(),normal.set(-side*.245,-1,-.15))
 else palmAxes(pose,forward.set(-side*.322,-.17,1).normalize().applyAxisAngle(axis,-tilt),
  normal.set(-side,-.12,.086).applyAxisAngle(axis,-tilt))
 gripAt(o,side,v,pose,progress*(cap?.48:.758))
}

function position(s,dt){
 const {court,player}=s.world
 const {team,actors:guests}=court.passing
 const {stand}=s.props
 team.visible=true
 player.root.visible=true;player.shade.visible=!!s.wide
 for(const part of s.face)part.visible=!!s.wide
 for(const o of guests)o.root.visible=false
 const {stage,time,age}=s
 const pour=stage==='pour'?time:stage==='choose'?0:3
 const sip=stage==='sip'?time:stage==='finish'?4:0
 for(const [i,side] of actors.entries()){
  const hero=side===0
  const o=hero?player:guests[(s.pick+i)%3]
  s.party[i]=o
  const talk=!hero&&i===0&&(stage==='offer'||stage==='finish'||stage==='pour')
  const phase=age*1.7+side*2.23
  const t=sip-(hero?0:side*.093)
  const drink=smooth(t,1.647,2.332)*(1-smooth(t,2.88,3.657))
  const lean=hero?.204*(smooth(pour,0,.43)*(1-smooth(pour,.85,1.49))+smooth(sip,0,.374)*(1-smooth(sip,.52,1))):.056
  o.root.visible=true
  o.root.position.copy(stand.localToWorld(v.set(side*.567,.023,hero?-.549:.459)))
  o.root.rotation.set(0,PI/2+yawOf(side),0,'YXZ')
  if(!hero)o.animate(dt,0,0,'',age+side)
  if(o.bones){
   const speech=talk?1-smooth(time,2.9,4):0
   const glance=hero?0:watch(o,side*.053)
   o.tilt(o.bones.Spine,lean+.019*sin(phase),.036*side,.014*cos(phase))
   o.tilt(o.bones.Head,.045+.043*sin(phase*1.71)+.358*lean-.298*drink,
    glance+.033*cos(phase)-.116*side*(1-drink),.046*sin(phase+.32))
   const vowel=.319+.175*sin(age*15.136)+.091*sin(age*21.8)
   o.faceControls?.(.275+.226*cos(phase*.83),0,0,speech*vowel+drink*.261)
  }
 }
}

// The bottle is the common target for both players during the hand-off.
// The receiver closes their fingers before the giver lets go. The neck
// ends at the actual lip joint, including the height of that player.
function round(s,i){
 const {time,stage,age}=s
 const {bottles,stand}=s.props
 const side=actors[i],hero=!side
 const b=bottles[i],root=b.root,o=s.party[i]
 const {position:p,quaternion:q}=root
 const sip=stage==='sip'?time:stage==='finish'?4:0
 const pour=stage==='pour'?time:stage==='choose'?0:3
 const t=hero?sip:pour-.215*i
 const take=smooth(t,.035,.415)
 const lift=smooth(t,.421,1.018)
 const pass=hero?0:smooth(t,1.205,1.872)
 const uncork=hero?sip:pour-.269*i-1.024
 const shut=smooth(uncork,.626,.894)
 const meet=smooth(sip,.934,1.403)*(1-smooth(sip,1.558,1.936))
 const clock=sip-(hero?0:side*.093)
 const drink=smooth(clock,1.624,2.343)*(1-smooth(clock,2.941,3.653))
 const swallow=smooth(clock,2.28,2.922)
 const tilt=drink*(1.376+.494*swallow)
 const steady=hero?lift:pass
 const idle=steady*(1-meet)*(1-drink)
 p.set(side*.081,boxHeight+.018,0)
 p.lerp(v.set(hero?-.19:side*.292,hero?1.147:1.183,hero?-.218:-.061),lift)
 p.y+=.037*sin(lift*PI)
 if(pass)p.lerp(v.set(side*.424,1.151,.215),pass)
 p.y+=.013*sin(age*2.73+i*2.44)*idle
 p.lerp(v.set(side*.034,1.371,hero?-.096:-.036),meet)
 q.setFromAxisAngle(up,yawOf(side)+PI)
 if(drink&&o.bones){
  const mouth=o.bones.MUpperLip||o.bones.Head
  mouth.localToWorld(anchor.set(0,0,0))
  stand.worldToLocal(anchor)
  // Build the drinking rotation in the player's local axes.
  q.setFromAxisAngle(up,yawOf(side))
  q.multiply(pose.setFromAxisAngle(axis,-tilt))
  q.multiply(pose.setFromAxisAngle(up,PI))
  anchor.y-=.007
  anchor.x+=.009*sin(yawOf(side));anchor.z+=.009*cos(yawOf(side))
  anchor.sub(v.set(0,.22,0).applyQuaternion(q))
  p.lerp(anchor,drink)
 }
 b.level((s.box.levels?.[slot(side)]||.82)*(1-.874*swallow),s.box.herb,.018*sin(age*10+i))
 b.cap.visible=uncork<1.039
 b.cap.position.set(.092*shut,.22+.046*shut,-.005*shut)
 b.cap.rotation.y=shut*1.922
 const twist=smooth(uncork,.243,.596)*(1-smooth(uncork,.918,1.198))
 const give=hero?take:take*(1-smooth(t,1.192,1.612))
 if(hero||!sip)transfer(s.party[2],b,side||-1,give,tilt)
 if(!hero)transfer(o,b,side,smooth(t,.847,1.157),tilt)
 if(twist)transfer(o,b,hero?1:-side,twist,0,true)
}
// The mouth of the shelter lies inside the opaque sides and below
// the roof. Only shorten the far plane when all four camera rays enter
// that opening. Off-axis, wide and portrait shots retain the town.
function enclosed(){
 cam.updateMatrixWorld()
 for(let i=0;i<4;i++){
  v.set(i&1?1:-1,i&2?1:-1,.5).unproject(cam).sub(cam.position)
  if(v.x<=0)return false
  v.multiplyScalar((-84.267-cam.position.x)/v.x).add(cam.position)
  if(v.y>2.123||Math.abs(v.z-breakAt.z)>2.933)return false
 }
 return true
}
function frame(s,dt){
 const {stand}=s.props
 const wide=s.wide
 const {stage,time:t}=s
 const reach=stage==='pour'?1-smooth(t,1.1,2.7):stage==='choose'?1:0
 const drink=stage==='sip'?smooth(t,1.42,2.29)*(1-smooth(t,2.889,3.627)):0
 const portrait=1-smooth(cam.aspect,.54,1.33)
 if(wide){
  eye.set(-1.984,1.552,-1.369)
  focus.set(.074,1.288,.071)
 }else{
  eye.set(.008,1.629+.004*sin(s.age*1.53),-.727-.042*portrait+.255*drink)
  focus.set(-.01,1.384-.065*reach-.007*drink,.391)
 }
 const ease=s.framed&&dt?1-Math.exp(-8*dt):1
 s.framed=true
 s.eye.lerp(eye,ease)
 s.target.lerp(focus,ease)
 cam.position.copy(stand.localToWorld(eye.copy(s.eye)))
 const fov=wide?40:64+6.7*drink
 s.lens=fov
 const lens=360/PI*Math.atan(Math.tan(fov*PI/360)*Math.max(1,(wide?1.083:1.374)/cam.aspect))
 cam.fov+=(lens-cam.fov)*ease
 cam.near=wide?.031:.336-.147*drink;cam.updateProjectionMatrix()
 cam.lookAt(stand.localToWorld(focus.copy(s.target)))
 const far=!wide&&enclosed()?7.65:s.far
 if(cam.far!==far){cam.far=far;cam.updateProjectionMatrix()}
}

export function breakView(w,canvas,photo=false){
 const {c,player,court}=w
 const s=new TeamBreak(c,photo)
 const {near,fov}=cam,{squad,passing}=court
 s.onSound=sound
 s.pose='talk'
 s.name=photo?'Takım fotoğrafı':'Takım molası'
 s.film=0;s.far=cam.far
 s.capture=()=>captureFrame(canvas,s.film,s.lens)
 s.eye=V();s.target=V();s.world=w
 s.face=(player.faceParts||[player.head]).filter(p=>p.visible)
 s.wide=!photo&&cam.aspect<.89
 s.arms=!photo&&!s.wide
 s.party=[]
 if(photo){
  squad.show(true)
  squad.coach.root.visible=false
 }else{
  squad.show(false)
  passing.prepare(c)
  s.props=court.cooler??=equipment(court.root)
  s.props.stand.visible=true
 }
 const cast=photo?squad.players:passing.actors
 for(const o of cast){
  o.changeBib?.(false)
  o.animate(.001)
  if(o.bones)for(const [name,b] of Object.entries(o.bones))if(name.includes('Finger')||name==='Spine')o.trackJoint(b)
 }
 s.view=(_,dt)=>{
  if(photo)return squadPortrait(s,dt)
  position(s,dt)
  for(let i=0;i<3;i++)round(s,i)
  frame(s,dt)
 }
 s.end=()=>{
  if(s.props)s.props.stand.visible=false
  for(const o of cast){
   o.root.visible=true
   o.changeBib?.(true)
   o.faceControls?.(0,0,0,0)
   o.animate(.001)
  }
  if(squad.coach)squad.coach.root.visible=true
  squad.last=null
  squad.show(false)
  passing.team.visible=false
  player.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  player.shade.visible=true
  for(const p of s.face)p.visible=true
  cam.near=near;cam.fov=fov;cam.far=s.far;cam.updateProjectionMatrix()
  return s.result||s.error
 }
 breakHUD(s)
 return s
}
