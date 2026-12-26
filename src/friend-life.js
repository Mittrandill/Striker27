import {T,V,box,group,PI,cos,sin,blob,canvasMat,poster,batch,ease} from './engine.js'
import {clamp} from './data.js'
import {smooth} from './boarding.js'
import {studyPose,tablet,jugglePose} from './technique-view.js'
import {trainingMotion} from './training-motion.js'
import {ball} from './props.js'
import {paper} from './passengers.js'
import {drawing} from './sketchbook.js'

// One activity per friend at their usual address. Props are parented to
// the actor, so no book, phone or ball stays behind when the actor leaves.
const point=V()
function streetBall(root,o){
 const gear={ball:ball(root,0,.11,.34,.11),shade:blob(root,0,.01,.34,.34,.23,.7)}
 const w={phase:'flight'}
 return (t)=>{
  // Alternate two high and two low volleys at the same contact height.
  const phase=t%3.12,beat=phase<1.712?.856:.704
  const cycle=phase<1.712?phase:phase-1.712
  const age=cycle%beat
  w.side=cycle<beat?1:-1
  w.time=age
  w.y=.339+4.905*age*(beat-age)
  w.vy=9.81*(beat*.5-age)
  w.angle=5.41*t
  jugglePose(o,w,gear)
 }
}
function tactics(root,o){
 const kit=tablet(root)
 const lanes=[{x:.143,y:.35,depth:.56},{x:.51,y:.19,depth:.69},{x:.831,y:.42,depth:.37}]
 const w={lanes}
 return t=>{
  w.age=t
  w.chosen=Math.floor(t/3.1)%3
  const age=t%3.1
  w.time=Math.max(0,age-1.78)
  w.phase=w.time?'pass':'read'
  w.flight=smooth(w.time,0,.69)*(1-smooth(w.time,.97,1.31))
  for(let i=0;i<3;i++)lanes[i].blocked=w.chosen!==i
  studyPose(o,w,kit)
 }
}
const hand=new T.Quaternion(),twist=new T.Quaternion()
const ear=V(),left=V(),across=V(),side=V(),vertical=V(),level=V(0,1,0)
const handset=new T.Quaternion(),lean=new T.Quaternion().setFromAxisAngle(V(0,0,1),.805),basis=new T.Matrix4()
const tilt=.586
const phoneGrip=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
 V(sin(tilt),cos(tilt),0),V(0,0,1),V(cos(tilt),-sin(tilt),0)))
function call(root,o){
 const phone=group(root),b=o.bones
 box(phone,.079,.158,.011,0,0,0,'#263436',.004)
 poster(phone,.074,.152,0,0,.0058,canvasMat(144,296,g=>{
  g.fillStyle='#204644';g.fillRect(0,0,144,296)
  g.fillStyle='#f8dca4';g.font='bold 13px Arial';g.textAlign='center'
  g.fillText('TELEFON',72,31);g.font='bold 23px Arial';g.fillText('Ofis',72,74)
  g.beginPath();g.arc(72,234,19,0,PI*2);g.fillStyle='#eb694b';g.fill()
  for(let j=0;j<15;j++){
   const h=6+24*sin(j*.7)**2
   g.fillStyle='#b8f9d8';g.fillRect(15+j*8,136-h*.5,4,h)
  }
 }))
 box(phone,.035,.038,.004,-.016,.051,-.006,'#132325',.002)
 batch(phone)
 return t=>{
  const lift=smooth(t%16,1.6,2.79)*(1-smooth(t%16,12.17,13.24)),nod=sin(t*3)
  const speaking=lift*(.13+.87*smooth(sin(t*1.62),-.31,.47))
  o.tilt(b.Head,.447*(1-lift)+.026*nod,-.008+.036*lift,-.108*lift)
  o.tilt(b.Spine1,.036,-.042,.055*lift)
  // Build a local ear frame from the eye joints so the receiver follows
  // the same turn and nod as the head, regardless of the idle clip.
  ear.copy(o.jointInRoot(b.LEye))
  left.copy(o.jointInRoot(b.REye))
  across.subVectors(left,ear).normalize()
  side.crossVectors(level,across).normalize()
  vertical.crossVectors(across,side)
  handset.setFromRotationMatrix(basis.makeBasis(side,vertical,across)).multiply(lean)
  ear.lerp(left,.5).addScaledVector(across,-.095).addScaledVector(side,-.082)
  ear.addScaledVector(point.copy(level).applyQuaternion(handset),-.057)
  phone.position.set(.082,1.247+.012*nod,.296).lerp(ear,lift)
  phone.rotation.set(-.599,PI,-.045,'YXZ')
  phone.quaternion.slerp(handset,lift)
  const grip=phone.localToWorld(point.set(-.058,-.115,-.032))
  o.reach(b.LUpperArm,b.LForearm,b.LHand,1,grip,1,0,.164+.536*lift,.61-.907*lift,-1-.335*lift)
  phone.getWorldQuaternion(hand).multiply(phoneGrip)
  b.LForearm.getWorldQuaternion(twist).invert().multiply(hand)
  b.LForearm.rotateX(2*Math.atan2(twist.x,twist.w))
  b.LHand.quaternion.copy(b.LForearm.getWorldQuaternion(twist).invert()).multiply(hand)
  b.LFinger0.rotation.set(.535,.165,.462,'ZYX')
  b.LFinger01.rotation.set(.042,.14,.173)
  b.LFinger02.rotation.set(.038,.119,.182)
  point.set(.04,.439,1).applyQuaternion(phone.quaternion)
  o.aim(b.LFinger0,b.LFinger01,point.x,point.y,point.z)
  point.set(.74,.32,.473).applyQuaternion(phone.quaternion)
  o.aim(b.LFinger01,b.LFinger02,point.x,point.y,point.z)
  for(let i=1;i<=4;i++){
   const name='LFinger'+i
   b[name].rotation.set(0,0,.26-.023*i)
   b[name+'1'].rotation.set(0,0,i===4?.31:.189)
   b[name+'2'].rotation.set(0,0,.118)
  }
  const gesture=speaking*(.5+.5*sin(t*4.81))
  o.aim(b.RUpperArm,b.RForearm,-.29-gesture*.18,-1,.176+.51*gesture)
  o.aim(b.RForearm,b.RHand,-.052-gesture*.314,-.64+gesture,.39+gesture*.28)
  o.wrist(-1,-.231,-.68+.978*gesture,.58,1,.15,-.57)
  o.faceControls?.(.29,0,.239*speaking,speaking*(.21+.19*sin(t*18)))
 }
}
function warmup(root,o){
 const w={kind:'stretch'}
 return t=>{
  w.reps=Math.floor(t/4.6)%4
  w.effort=smooth(t%4.6,.24,1.83)*(1-smooth(t%4.6,2.71,4.28))
  trainingMotion(o,w)
 }
}
function scores(root,o){
 const read=paper(root,1.237)
 return (t,c)=>read(c,o,t)
}
const tasks=[streetBall,drawing,scores,tactics,call,warmup]

export function idleFriend(world,npc,d2,dt,weather){
 const {c,conversation,pastime}=world
 const {i,q:o}=npc
 const available=!npc.pose&&!npc.aboard&&!c.positions[i]&&npc!==world.companion&&conversation?.i!==i&&
  pastime?.i!==i&&!(world.station&&npc.coach)&&d2<18*18&&o.bones
 const task=npc.task
 if(!available){
  if(task)task.root.visible=false
  return
 }
 const root=task?.root||group(o.root)
 const a=task||(npc.task={root,step:tasks[i](root,o),age:1.61*i+.51,notice:0,yaw:i===1?0:o.root.rotation.y})
 const wet=i<3&&(weather.rain>.41||weather.snow>.54)
 const glance=!c.driving&&d2<8.59?1:0
 a.age+=dt
 a.notice=ease(a.notice,glance,5.89,dt)
 const face=Math.atan2(c.x-npc.x,c.z-npc.z)
 const turn=clamp(Math.atan2(sin(face-a.yaw),cos(face-a.yaw)),-1.67,1.67)
 const direction=a.yaw+turn*.38*a.notice
 o.root.rotation.y+=Math.atan2(sin(direction-o.root.rotation.y),cos(direction-o.root.rotation.y))*(1-Math.exp(-dt*5.6))
 root.visible=!wet
 if(root.visible)a.step(a.age,c,a.notice)
 const b=o.bones
 if(i!==4)o.tilt(b.Head,root.visible?-[.217,.1,.231,.43,0,.078][i]*a.notice:0,turn*.42*a.notice,0)
}
