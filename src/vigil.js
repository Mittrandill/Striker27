import {T,PI,V,ell,cyl,group,batch,mat,flat,glow,cam,ease,sin,cos} from './engine.js'
import {clamp,smooth,contacts} from './data.js'
import {sound} from './audio.js'
import {captureFrame,subjectsNear} from './camera-view.js'
import {gripAt,palmAxes} from './handcraft.js'
import {hookY} from './fener-row.js'
import {pier,lightAtPier,conversation,promiseChoice} from './evening.js'
import {crafts} from './blue-hour.js'
import {vigilUI} from './evening-ui.js'

const {max,abs,tan,atan}=Math
const worldPoint=V(),grasp=V(),grip=new T.Quaternion(),across=V(),palm=V()
const aim=V(),position=V(),shaftDirection=V(),restAngle=V(-.617,.689,.39).normalize()

function taper(){
 const stick=group()
 const wood=mat('#8b6646',.643)
 const bronze=mat('#c28f45',.372,.559)
 cyl(stick,.017,.014,.097,0,0,0,wood,12)
 cyl(stick,.019,.021,.033,0,.039,0,bronze,12)
 cyl(stick,.006,.006,.188,0,.141,0,bronze,8)
 cyl(stick,.009,.008,.036,0,.241,0,'#342921',10)
 batch(stick)
 const spark=group(stick,0,.257,0)
 ell(spark,.009,.023,.009,0,.021,0,flat('#ff9533',2.92))
 ell(spark,.011,.013,.011,0,.009,0,flat('#ffce6b',3.18))
 glow(spark,0,.015,.001,.306,.32,'#ff7b34',.67)
 return {stick,spark}
}

// The wick and bail are distinct contacts. The carried lantern follows
// the player's wrist, then blends into the fixed hook before release.
function holdLight(s,w,light,match){
 const {age:t,charge,raise,lit,stage}=s
 const hero=w.player,{bones:b,root}=hero
 const power=smooth(charge,0,.596),a=smooth(raise,0,1.265),tilt=sin(a*PI)
 const rest=clamp((raise-1.172)*2.483,0,1)
 const x=pier.x-.107*(1-a),y=1.538+.01*sin(t*2.147)*(1-a)+(hookY-1.538)*a+.066*tilt
 const z=pier.z-.081*(1-a)
 const {stick,spark}=match
 if(!b)return
 hero.tilt(b.Spine,.069+.042*tilt,-.067,.013)
 hero.tilt(b.Spine1,.044,-.053,-.046*power)
 hero.tilt(b.Head,.18*(1-a)+.04,-.098,.033*sin(t*1.861))
 palmAxes(grip,across.set(.105,-.162,1).normalize(),palm.set(.11,-1,-.171))
 grasp.set(x,y,z)
 root.worldToLocal(grasp)
 grasp.lerp(worldPoint.set(-.224,.983,.206),rest)
 gripAt(hero,-1,grasp,grip,1-.681*rest)
 const contact=b.RHand.localToWorld(worldPoint.set(.073,.042,-.006))
 const pen=smooth(a,.77,1)
 const lamp=light.root
 lamp.position.copy(contact).lerp(grasp.set(pier.x,hookY,pier.z),pen)
 lamp.position.y-=light.height+.122
 lamp.rotation.set(.064*tilt,.262*sin(t*.758)*(1-a),.107*tilt-.046*power*(1-a))
 const toFlame=power*(1-smooth(raise,0,.423))
 // Clear the shoulder of the pot before easing the taper into the
 // opening, on the near side of the curved handle.
 const settle=smooth(toFlame,.72,1)
 const tip=lamp.localToWorld(worldPoint.set(.012+.222*(1-toFlame),light.height+.051-.058*settle,.019+.139*(1-toFlame)))
 grasp.set(root.position.x+.258-.15*toFlame,1.129+.382*toFlame+.036*sin(PI*toFlame),root.position.z+.36+.108*toFlame)
 const direction=shaftDirection.subVectors(tip,grasp).normalize()
 direction.lerp(restAngle,1-toFlame).normalize()
 // The taper runs across the palm. Keep the elbow low and the wrist
 // on this side of the opening so the flame never crosses the face.
 across.set(-.191,-.26,1)
 across.addScaledVector(direction,-across.dot(direction)).normalize()
 palm.crossVectors(direction,across)
 palmAxes(grip,across,palm)
 root.worldToLocal(grasp)
 gripAt(hero,1,grasp,grip,.923)
 stick.position.copy(b.LHand.localToWorld(grasp.set(.073,.042,.006)))
 const span=tip.sub(stick.position)
 const size=span.length()
 direction.copy(span).normalize().lerp(restAngle,1-toFlame).normalize()
 stick.quaternion.setFromUnitVectors(palm.set(0,1,0),direction)
 stick.scale.y=1+toFlame*(size/.269-1)
 stick.visible=stage==='wick'||raise<.824
 spark.visible=s.held||s.lit&&raise<.28
 spark.scale.set(1,.97+.26*sin(14.1*t),1)
 light.animate(t,lit?1.02:.75*smooth(charge,.5,1))
}
function attend(s,w,dt){
 const {q}=s.friend
 const {stage,age:t}=s,talk=stage==='chat'||stage==='reply'
 const speaking=talk&&s.timer<3.6
 q.animate(dt,0,0,speaking?'talk':'',t+.823)
 q.root.rotation.set(0,1.28-.17*cos(t*.74),0,'YXZ')
 q.root.position.set(pier.x-.804,.021,pier.z-.772)
 q.root.visible=q.shade.visible=true
 if(q.bones){
  q.tilt(q.bones.Head,talk?-.031+.073*sin(4.14*t):.18,.184+.087*sin(t*.761),.079*sin(2.79*t))
  q.tilt(q.bones.Spine1,0,.131*sin(t*1.141),.036*cos(t*1.94))
  q.faceControls?.(.52,0,speaking?.164:0,speaking?.44*abs(sin(t*7.2)*sin(t*14.8)):0)
 }
}
function frame(s,w,dt){
 const {age:t,stage,raise,meeting}=s
 const {x,z}=pier
 const portrait=cam.aspect<1.02
 let lens=46
 if(stage==='wick'||stage==='lift'){
  const a=smooth(raise,.16,1.394)
  position.set(x+.635+.396*a,1.826+.079*a,z+.8+.41*a)
  aim.set(x+.083,1.426+.06*a,z-.27)
  lens=38.5+3.9*a
 }else if(stage==='chat'||stage==='reply'){
  position.set(x+.229,1.647,z+1.232)
  aim.set(x-.342,1.41,z-.697)
  lens=38
 }else{
  const a=s.orbit,r=s.close?1.476:2.585
  const shift=meeting.i>=0?-.186:.072
  position.set(x+shift+sin(a)*r,1.61+s.look*r,z-.384+cos(a)*r)
  aim.set(x+shift,1.365,z-.428)
  lens=s.close?39.864:43
 }
 cam.fov=360/PI*atan(tan(lens*PI/360)*max(1,.944/cam.aspect))
 cam.updateProjectionMatrix()
 if(!s.eye){
  s.eye=position.clone()
  s.aim=aim.clone()
 }else{
  const step=1-Math.exp(-dt*6)
  s.eye.lerp(position,step)
  s.aim.lerp(aim,step)
 }
 cam.position.copy(s.eye)
 if(portrait)aim.copy(s.aim).addScaledVector(palm.set(0,-1,0),.12)
 else aim.copy(s.aim)
 cam.lookAt(aim)
 cam.updateMatrixWorld(true)
}

export function vigil(w,canvas,meeting){
 const {c,row,player}=w
 const friend=w.walkers.find(o=>o.friend&&o.i===meeting.i)
 const old=friend&&{at:friend.q.root.position.clone(),yaw:friend.q.root.rotation.y,visible:friend.q.root.visible}
 if(friend)friend.aboard=true
 const {fov}=cam
 const lamp=row.setup(meeting.piece)
 const lighter=row.lighter??=taper()
 const s={age:0,timer:0,charge:0,raise:0,held:false,lit:false,stage:'wick',
  angle:0,film:0,keys:{},orbit:.077,look:.018,meeting,friend,pose:'stand'}
 function stage(id){
  s.stage=id;s.timer=0;s.dirty=true
 }
 s.turn=(dx,dy)=>{
  if(s.stage!=='photo')return
  s.orbit+=dx*2.64
  s.look=clamp(s.look+dy,-.11,.224)
 }
 s.input=(pressed,cancelled)=>{
  if(cancelled){s.held=false;return}
  if(s.stage!=='wick')return
  if(pressed&&!s.held)sound('kindle')
  s.held=pressed
 }
 s.control=(k,pressed)=>{
  if(k==='KeyE'&&(s.stage==='wick'||!pressed))return s.input(pressed,false)
  if(!pressed)return
  if(k==='Space')return s.command('snap')
  if(s.stage==='photo'){
   if(k==='KeyV')return s.command('angle')
   if(k==='KeyE')return s.command('finish')
  }
  if(s.stage==='reply'&&k==='KeyE')return s.command('agree')
  if(s.stage==='chat'&&/^Digit[12]$/.test(k))return s.command('reply',+k.slice(-1)-1)
  if(s.stage==='chat'&&k==='KeyE')return s.command('continue')
 }
 s.command=(id,n)=>{
  if(s.stage==='photo'){
   if(id==='snap')return 'snap'
   if(id==='finish')s.done=true
   if(id==='angle')s.orbit+=PI
   if(id==='closeup')s.close=!s.close
  }
  if(s.stage==='chat'&&id==='reply'&&(n==0||n==1)){
   const offer=s.lines.options?.[n]
   if(!offer||crafts(c).friends[meeting.i].finished.includes(offer.id))return
   s.choice=+n;s.offer=offer
   stage('reply')
  }
  if(s.stage==='reply'){
   if(id==='agree'){
    const agreed=promiseChoice(c,meeting,s.choice)
    if(!agreed)return
    s.changed=true
    stage('photo')
   }else if(id==='revise')stage('chat')
  }
  if(id==='continue'&&['chat','reply'].includes(s.stage))stage('photo')
 }
 s.step=dt=>{
  s.age+=dt;s.timer+=dt
  const wind=w.weather.climate.now.wind
  if(s.stage==='wick'){
   const prev=s.charge
   s.charge=clamp(prev+(s.held?.849-.273*wind:-.739)*dt,0,1)
   if(prev<1&&s.charge>=1){
    s.lit=true;s.held=false
    sound('kindle')
    stage('lift')
   }
  }else if(s.stage==='lift'){
   s.raise+=dt
   if(s.raise>=1.264&&!meeting.lit){
    if(!lightAtPier(c,meeting)){s.done=true;return}
    s.changed=true
    sound('bead')
   }
   if(s.raise>1.629){
    s.lines=conversation(c,meeting)
    stage(s.lines&&friend?'chat':'photo')
   }
  }
 }
 s.view=(w,dt)=>{
  const last=s.stage==='photo'
  const paired=friend&&(last||s.stage==='chat'||s.stage==='reply')
  const phase=smooth(s.raise,1.249,1.627)
  s.angle=ease(s.angle,paired?last?-.761:-1.48:last?.541:.015,4.7,dt)
  const hero=player.root
  hero.visible=true
  hero.position.set(pier.x+.128+.311*phase,.021,pier.z-.508-.211*phase)
  hero.rotation.set(0,s.angle,0,'YXZ')
  if(friend)attend(s,w,dt)
  if(s.stage==='wick'||s.stage==='lift'){
   holdLight(s,w,lamp,lighter)
   if(meeting.lit)lamp.root.visible=false
  }else if(player.bones){
   player.tilt(player.bones.Head,.031*cos(2.57*s.age),-.131,.051*sin(2.42*s.age))
   player.faceControls?.(.533,0,0,0)
  }
  if(last&&friend)friend.q.root.rotation.y=.896
  frame(s,w,dt)
 }
 s.capture=()=>{
  const zoom=tan(PI*.15)/tan(PI*cam.fov/360)
  const frame=subjectsNear(w,cam.position,zoom).filter(p=>Number.isFinite(p.score))
  s.subject=frame.sort((a,b)=>a.score-b.score)[0]?.id||''
  s.name=(friend?contacts[meeting.i][0]+' ile ':'')+'Mavi Saat · '+meeting.piece.name
  return captureFrame(canvas,0,cam.fov)
 }
 s.end=()=>{
  meeting.closed=true
  lighter.stick.visible=false
  row.stop()
  if(friend){
   delete friend.aboard
   const {root}=friend.q
   root.position.copy(old.at);root.rotation.y=old.yaw;root.visible=old.visible
   friend.q.faceControls?.(0,0,0,0)
  }
  player.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  player.faceControls?.(0,0,0,0)
  cam.fov=fov;cam.updateProjectionMatrix()
  if(!meeting.lit)return 'Feneri yakmadın. Eşyan sende kaldı.'
  if(meeting.note.choice!==-1)return 'Kıyı Defteri · '+s.offer.title
  return meeting.piece.name+' sahilde asılı.'
 }
 vigilUI(s,c)
 return s
}
