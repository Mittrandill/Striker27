import {T,PI,cam,V,sin,cos} from './engine.js'
import {smooth,clamp} from './data.js'
import {gripAt,palmAxes} from './handcraft.js'
import {FarmRound} from './farm-round.js'
import {rowAt,chores,pickedStem} from './farm-life.js'
import {produce} from './sun-garden.js'
import {trug,feedingRig} from './farm-tools.js'
import {captureFrame} from './camera-view.js'
import {sound} from './audio.js'
import {farmTouch} from './farm-touch.js'

const pose=new T.Quaternion(),forward=V(),palm=V(),wrist=V()
const eye=V(),focus=V(),tip=V(),tmp=V()
const citrus=id=>id==='harvestLemon'
const veg=[.11,0,-.11]
function reach(o,x,y,z,tight,turn,back=0){
 palmAxes(pose,forward.set(.25*x+.21,-.18-.26*back,1).normalize(),palm.set(1,-.37-turn,-.118))
 wrist.set(x,y,z).add(tmp.set(-.005,-.034*Math.max(0,tight-.15),-.038).applyQuaternion(pose))
 wrist.x-=.025
 gripAt(o,-1,wrist,pose,tight)
}
function pickTools(w,s){
 const {id,row}=s
 const branch=w.country.vines.get(id,row)
 const {root,spray,fruit}=branch
 s.plant=branch
 const gear=branch.gear??=(()=>{
  const basket=trug(root)
  const contents=fruit.map(({kind},i)=>{
   const f=produce(basket,kind)
   f.position.set(veg[i],.139,i===1?.016:-.006)
   f.rotation.set(i===1?1.16:-.23,.25+i,.085-.17*i)
   return f
  })
  return {basket,contents}
 })()
 const {basket,contents}=gear
 basket.visible=true
 const aim=fruit.map(f=>f.rest.clone())
 function update(o){
  const {time:t,age:a,stage,target:k}=s,passing=stage==='pass',packed=stage==='packed'
  const lift=passing?1:smooth(s.charge,0,.618)
  const twist=passing?1:smooth(s.charge,.43,1)
  const packedLift=smooth(s.reveal,0,.74)
  basket.position.set(.133-packedLift*.09,.901+.004*sin(2*a)+.105*packedLift,.362+.039*packedLift)
  basket.rotation.set(.034+.096*packedLift,.056*sin(a*.73),.016*sin(a*2))
  basket.updateMatrix()
  const hand=tmp.set(.216,.165,0).applyMatrix4(basket.matrix)
  palmAxes(pose,forward.set(.09,-.328,1).normalize(),palm.set(0,-1,-.767))
  gripAt(o,1,hand,pose,.868)
  const effect=passing?.037*sin(t*29)*Math.exp(-t*7):-.026*twist
  spray.position.set(.004*sin(a*2),effect,-.02*twist*(1-smooth(t,0,.18)))
  const f=fruit[k],h=contents[passing?s.destination:k]
  for(const [i,b] of fruit.entries()){
   contents[i].visible=s.slots.includes(i)
   b.p.visible=!pickedStem(s.c,id,row,i)&&(!passing||k!==i||t<s.landing)
   b.p.position.copy(b.rest)
   b.p.rotation.set(0,0,0)
  }
  const pull=passing?smooth(t,.023,.653):0
  const carry=tmp.copy(h.position).applyMatrix4(basket.matrix)
  const p=tip.copy(f.rest)
  p.z-=.056*twist;p.y-=.024*twist
  if(passing){
   p.lerp(carry,pull)
   p.y+=.071*sin(pull*PI)+.041*pull*(1-smooth(t,.653,.744))
   p.z-=.084*sin(pull*PI)
  }
  if(!packed){
   f.p.position.copy(p)
   f.p.rotation.set(-.18*twist*(1-pull)+pull*h.rotation.x,twist*.48,pull*h.rotation.z-.112*twist)
  }
  const back=passing?smooth(t,.635,1.11):0,hold=lift*(1-back)
  wrist.set(-.195,1.104,.254).lerp(p,hold)
  wrist.x-=.069*back*(1-back)
  wrist.y+=.342*back*(1-back)
  const tight=packed?.297:.211+.297*twist*(1-smooth(t,.549,.761))
  if(packed){
   wrist.lerp(tmp.set(-.216,.165,0).applyMatrix4(basket.matrix),smooth(s.reveal,0,.64))
   palmAxes(pose,forward.set(-.057,-.313,1).normalize(),palm.set(0,-1,-.31))
   gripAt(o,-1,wrist,pose,.296+.56*smooth(s.reveal,.38,.727))
  }else reach(o,wrist.x,wrist.y,wrist.z,tight,.27*twist,back)
 }
 function clear(){
  for(const f of fruit){f.p.rotation.set(0,0,0);f.p.position.copy(f.rest)}
  spray.position.set(0,0,0)
  basket.visible=false
 }
 return {root,aim,update,clear}
}

function openCarton(o,carton,s){
 const {root,lid}=carton
 const lift=smooth(s.reveal,0,.682),open=smooth(s.reveal,.452,.985)
 root.position.set(.126-.12*lift,.774+.309*lift+.009*sin(s.age*1.791),.227+.227*lift)
 root.rotation.set(-.148-.068*lift,.136-.094*lift,.019*sin(s.age*2.03))
 lid.rotation.x=1.892*open
 root.updateMatrix();lid.updateMatrix()
 wrist.set(.075,.021,.008).applyMatrix4(root.matrix)
 palmAxes(pose,forward.set(-.542,-.195,1).normalize(),palm.set(-.457,1,.418))
 gripAt(o,1,wrist,pose,.542)
 const contact=smooth(s.reveal,.06,.373)
 wrist.set(-.056,.008,-.136).applyMatrix4(lid.matrix).applyMatrix4(root.matrix)
 wrist.lerp(tmp.set(-.256,.982,.252),1-contact)
 palmAxes(pose,forward.set(.244,-.273+.394*open,1).normalize(),palm.set(.737,-.648,.31))
 gripAt(o,-1,wrist,pose,.426)
}
function feedTools(w,s){
 const {id}=s,hay=id==='feedCows'
 const rig=feedingRig(w,id)
 rig.age=0
 const {root,tool,carton,aim,piles}=rig
 root.visible=true
 function update(o){
  const {time:t,age:a,stage,target:k}=s,passing=stage==='pass',packed=stage==='packed'
  const up=passing?1-smooth(t,.386,1.09):smooth(s.charge,0,.94)
  const release=passing?smooth(t,0,.217)*(1-smooth(t,.43,.87)):0
  const angle=.395*(1-k),dx=sin(angle)
  const ready=smooth(s.charge,0,.55)*(passing?1-smooth(t,.49,.928):1)
  const x=-.244+.16*up+dx*.57*up
  const y=1.117+.194*up+.011*sin(3.47*a)+.052*sin(up*PI)-.094*release
  const z=.247+.207*up+.013*sin(a*2)
  wrist.set(x,y,z)
  tool.p.visible=!packed
  tool.p.position.copy(wrist)
  tool.p.rotation.set(-.041+.17*up+.676*release,angle*.866*ready,-.124+.161*up,'YXZ')
  forward.set(0,-.383*(1-up)+.036,1).applyQuaternion(tool.p.quaternion).normalize()
  palmAxes(pose,forward,palm.set(0,-1,0).applyQuaternion(tool.p.quaternion))
  gripAt(o,-1,wrist,pose,packed?.29:.91)
  palmAxes(pose,forward.set(-.314,-.886,.533).normalize(),palm.set(-.242,-1,-.466))
  gripAt(o,1,wrist.set(.216,1.031,.37),pose,.277)
  if(carton){
   carton.root.visible=packed
   if(packed)openCarton(o,carton,s)
  }
  tool.emit(t,aim[k])
  tool.load.visible=!passing||t<.376||t>.84
  if(passing&&t>.84)tool.load.scale.setScalar(smooth(t,.84,1.26))
  for(const [i,pile] of piles.entries()){
   const f=s.slots.includes(i)?1:k===i&&passing?smooth(t,.454,.87):0
   pile.visible=f>0
   pile.scale.set(f,f,f)
  }
  for(const slot of s.slots)w.country.feed(id,slot)
  if(passing)w.country.feed(id,k)
 }
 function clear(){
  root.visible=false
  if(carton)carton.root.visible=false
  tool.p.visible=false;tool.emit(0,aim[0])
 }
 return {root,aim,update,clear}
}

function sceneCamera(s,dt){
 const {id,age:t,props:{root,aim},wide}=s
 const hay=id==='feedCows',l=citrus(id)
 let lens=50
 const lift=s.feed?.0:s.down?.014:0
 if(wide){
  eye.set(-1.528,1.692,-.606)
  focus.set(0,1.168,.293)
  if(s.feed){eye.set(-1.88,2.261,-1.66);focus.set(0,.864,.964)}
  lens=52
 }else if(s.feed){
  eye.set(.03,1.726,.069)
  focus.set(0,hay?.794:.583,hay?1.051:1.436)
  if(hay)focus.y+=.301*s.reveal
  else focus.lerp(tmp.set(0,1.094,.561),smooth(s.reveal,.167,.921))
  lens=hay?66:56-10*s.reveal
 }else{
  eye.set(-.023,1.604+lift,.012)
  focus.set(.017,(l?1.315:1.235)+.009*sin(2.48*t)-.109*s.reveal,.492)
  lens=l?60:56
 }
 root.updateWorldMatrix(true,false)
 eye.applyMatrix4(root.matrixWorld)
 focus.applyMatrix4(root.matrixWorld)
 cam.position.copy(eye)
 cam.fov=360/PI*Math.atan(Math.tan(PI*lens/360)*Math.max(1,(s.feed&&hay?1.699:wide?1.2:1.086)/cam.aspect))
 cam.near=wide?.045:.102
 cam.updateProjectionMatrix()
 cam.lookAt(focus)
 cam.updateMatrixWorld()
 for(let j=0;j<3;j++)s.marks[j].copy(aim[j]).applyMatrix4(root.matrixWorld).project(cam)
}
export function farmActivity(w,canvas,spot){
 const {c,player:o}=w,{id}=spot
 const prev={near:cam.near,fov:cam.fov}
 const s=new FarmRound(c,id,rowAt(id,spot.x))
 s.onSound=sound
 s.film=0;s.name='Solis Çiftliği · '+chores[id].name
 s.capture=()=>captureFrame(canvas,0,cam.fov)
 s.pose='talk';s.arms=true;s.wide=false
 s.marks=[V(),V(),V()]
 s.reveal=0
 s.props=s.feed?feedTools(w,s):pickTools(w,s)
 const {root,update,clear}=s.props
 const parts=(o.faceParts||[o.head]).filter(p=>p.visible)
 s.view=(_,dt)=>{
  s.reveal=clamp(s.reveal+dt*(s.stage==='packed'?(id==='feedHens'?.696:1.31):-5),0,1)
  o.root.visible=true;o.shade.visible=s.wide
  o.root.position.copy(root.position)
  o.root.rotation.set(0,root.rotation.y,0,'YXZ')
  for(const part of parts)part.visible=s.wide
  if(o.bones){
   o.tilt(o.bones.Spine,.116,-.025+.124*s.charge*(1-s.target),.013*sin(2*s.age))
   o.tilt(o.bones.Spine1,.046,.017,0)
   o.tilt(o.bones.Head,.278,.057*(1-s.target),0)
  }
  update(o)
  sceneCamera(s,dt)
 }
 s.end=()=>{
  clear()
  cam.near=prev.near;cam.fov=prev.fov;cam.updateProjectionMatrix()
  for(const p of parts)p.visible=true
  o.shade.visible=true
  o.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  return s.result||s.error||(s.slots.length?'Bugünkü işin kaldığı yer kaydedildi.':'')
 }
 farmTouch(s)
 return s
}
