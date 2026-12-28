import {T,V,box,cyl,group,PI,cos,sin,blob,canvasMat,poster,batch,ease} from './engine.js'
import {clamp} from './data.js'
import {smooth} from './boarding.js'
import {studyPose,tablet,jugglePose} from './technique-view.js'
import {trainingMotion} from './training-motion.js'
import {ball} from './props.js'
import {paper} from './passengers.js'
import {drawing} from './sketchbook.js'

// Props stay on the person who owns them and are created only in view.
const point=V()
function streetBall(root,o){
 const gear={ball:ball(root,0,.11,.34,.11),shade:blob(root,0,.01,.34,.34,.23,.7)}
 const w={phase:'flight'}
 return (t,c,notice,progress)=>{
  // Start with a lift, finish with a low trap, then let the ball settle.
  const flying=smooth(progress,0,.083)*(1-smooth(progress,.87,.987))
  // Alternate two high and two low volleys at the same contact height.
  const phase=t%3.12,beat=phase<1.712?.856:.704
  const cycle=phase<1.712?phase:phase-1.712
  const age=cycle%beat
  w.side=cycle<beat?1:-1
  w.time=age
  w.y=.113+flying*(.226+4.905*age*(beat-age))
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
function water(root,o){
 const bottle=group(root),b=o.bones
 cyl(bottle,.034,.033,.168,0,-.129,0,'#527984',12)
 cyl(bottle,.015,.034,.041,0,-.025,0,'#638e98',12)
 cyl(bottle,.014,.014,.022,0,0,0,'#92b5bd',12)
 cyl(bottle,.035,.035,.07,0,-.126,0,'#d2e3d7',12)
 cyl(bottle,.035,.035,.014,0,-.112,0,'#137474',12)
 batch(bottle)
 return (t,c,notice,f)=>{
  const sip=smooth(f,.14,.349)*(1-smooth(f,.622,.82))
  const raise=smooth(f,0,.22)*(1-smooth(f,.71,1))
  o.tilt(b.Head,-.164*sip-.013*sin(14*t),-.065*(1-sip),-.044*sip)
  o.root.worldToLocal(b.Head.getWorldPosition(point))
  const x=point.x-.186*(1-sip),y=point.y+.062,z=point.z+.106
  bottle.position.set(x,.913*(1-raise)+y*raise,z+.068*(1-sip))
  bottle.rotation.x=-.27-1.527*sip
  bottle.rotation.z=-.37
  const p=bottle.localToWorld(point.set(-.021,-.127,.014))
  o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,p,1,.063,.032+.357*sip,.56)
  o.wrist(-1,.69,.34,.46,1,.87,.83)
  o.faceControls?.(.035,0,0,.107*sip)
 }
}
function reading(root,o,screen){
 const b=o.bones,obj=group(root)
 const width=screen?.081:.173,h=screen?.149:.208
 box(obj,width,h,.017,0,0,0,screen?'#17282c':'#895634',.005)
 box(obj,width-.011,h-.019,.003,0,0,-.01,screen?'#729298':'#e8dfc9')
 for(let j=-2;j<=2;j++)box(obj,width*(j===2?.5:.69),.005,.003,0,j*.017,-.012,screen?'#dae6e3':'#48666e')
 batch(obj)
 return (t,c,notice,f)=>{
  const lift=smooth(f,0,.15)*(1-smooth(f,.839,1))
  const glance=smooth(.48+.52*sin(.93*t),.67,1)
  obj.position.set(-.147+.079*lift,1.019+.262*lift+.012*cos(1.8*t),.215+.116*lift)
  obj.rotation.set(-.463+.14*glance,-.109,.077*sin(.83*t))
  o.tilt(b.Head,.535-.328*glance,-.158,.035)
  o.tilt(b.Spine1,.057,-.047,.021)
  o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,obj.localToWorld(point.set(-width*.43,-h*.341,0)),1,.071,.046,.419)
  o.wrist(-1,.697,.279,.57,1,.67,.96)
  const touch=lift*(1-glance)
  o.reach(b.LUpperArm,b.LForearm,b.LHand,1,obj.localToWorld(point.set(.019,.02*sin(4*t),-.026)),touch,.13,.033,.679)
  o.wrist(1,-.643,.025,.71,touch,.173,.336)
 }
}
export function gesture(o,kind,t,weight,speaking){
 const b=o.bones
 if(kind==='watch'){
  o.tilt(b.Head,.467*weight,.201*weight,0)
  o.reach(b.LUpperArm,b.LForearm,b.LHand,1,o.root.localToWorld(point.set(-.089,1.21,.286)),weight,.013,.078,.813)
  o.wrist(1,-1,.041,.161,weight,.32,.17)
 }else if(kind==='chat'){
  const nod=sin(t*3.91)*.064
  o.tilt(b.Head,weight*(speaking?.031:nod),.043*sin(t*2.28),-.038)
  const offer=speaking?(.56+.42*cos(t*3.18))*weight:0
  o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,o.root.localToWorld(point.set(-.246,1.019+.17*offer,.329)),offer,.068,.047,.57)
  o.wrist(-1,.28,.44,.79,offer,.17,-.64)
  o.faceControls?.(.239,0,.16,speaking?weight*(.238+.162*sin(16*t)):0)
 }else{
  const turn=kind==='look'?.468:.192
  o.tilt(b.Head,weight*(kind==='rest'?.114:-.037),weight*turn*sin(t*.875),.033*weight)
  o.tilt(b.Spine1,.054*weight,weight*turn*.39*sin(t*.875),-.042*weight)
 }
}
const props={touch:streetBall,draw:drawing,paper:scores,tactics,call,stretch:warmup,drink:water,
 message:(root,o)=>reading(root,o,true),notes:(root,o)=>reading(root,o,false)}

export function sitBySea(w,npc,dt){
 const {bench:b,q:o}=npc
 if(!b||!npc.atStop||!o.motion)return
 const c=w.c,remaining=npc.agenda.plan.resume-c.date%1440
 const shared=c.outing?.k===0&&Math.hypot(c.x-b.x,c.z-b.z)<5
 const rise=shared||remaining<1.47||npc.chatting||npc.serving
 b.phase=clamp((b.phase||0)+(rise?-1.34:.79)*dt,0,1)
 const f=b.weight=smooth(b.phase,.25,.99)
 const turn=smooth(b.phase,0,.39)
 const a=b.yaw??=o.root.rotation.y
 const x=b.x+.396*b.side,z=b.z+.058
 const back=smooth(b.phase,.17,.84)
 o.root.position.x=npc.x+(x-npc.x)*back
 o.root.position.z=npc.z+(z-npc.z)*back
 o.root.position.y+=f*.121
 o.root.rotation.y=a+Math.atan2(sin(-a),cos(-a))*turn
 if(b.phase===0)delete o.motion.seated
 else o.motion.seated=f
}

export function idleResident(world,npc,d2,dt,weather){
 const {c,pastime}=world
 const {q:o,interlude:s,task}=npc
 const wet=weather.rain>.34||weather.snow>.24
 const busy=!s||npc.closed||npc.pose||npc.aboard||npc.commuting&&!npc.atStop||npc.chatting||npc.serving||npc.jump>0||
  npc===world.companion||npc.friend&&(pastime?.i===npc.i||world.station&&npc.coach)
 if(busy||d2>18*18||!o.bones||s.kind==='walk'||(npc.pace||0)>.12){
  if(task)task.root.visible=false
  return
 }
 if(npc.bench?.phase>0){
  if(task)task.root.visible=false
  const f=npc.bench.weight
  if(f>0){
   const t=c.date*.9+npc.id
   const tilt=.19*Math.sin(Math.PI*f)
   o.tilt(o.bones.Spine1,tilt,.035*sin(t*.534)*f,.022*f)
   o.tilt(o.bones.Head,.041*sin(t*.69)*f,.181*sin(t*.48)*f,.035*f)
   for(const k of [-1,1])o.plantFoot(k,.14*k,.018,.323+.04*k,.035,f)
   if(s.kind==='watch')gesture(o,'watch',t,f*smooth(c.date-s.start,0,1)*smooth(s.until-c.date,0,1),false)
  }
  return
 }
 const a=task||(npc.task={root:group(o.root),parts:{},notice:0})
 if(a.state!==s){
  a.state=s;a.age=0;a.yaw=o.root.rotation.y
  if(a.active)a.active.visible=false
  a.active=null
 }
 const b=o.bones
 a.age+=dt
 const span=Math.max(.1,s.until-s.start)
 const elapsed=Math.max(a.age,(c.date-s.start)/1.1)
 const f=clamp(elapsed*1.1/span,0,1)
 const weight=smooth(f,0,.125)*(1-smooth(f,.872,1))
 const near=!c.driving&&d2<7.84
 const peer=npc.peer
 a.notice=ease(a.notice,near||peer?1:0,5.89,dt)
 const aim=peer||c
 const face=Math.atan2(aim.x-npc.x,aim.z-npc.z)
 const turn=clamp(Math.atan2(sin(face-a.yaw),cos(face-a.yaw)),-1.67,1.67)
 const direction=peer?face:a.yaw+turn*.38*a.notice
 if(!npc.staff||npc.atStop)o.root.rotation.y+=Math.atan2(sin(direction-o.root.rotation.y),cos(direction-o.root.rotation.y))*(1-Math.exp(-dt*5.6))
 const kind=s.kind
 const build=props[kind]
 a.root.visible=!!build&&f<1&&(!wet||npc.staff||npc.friend&&npc.i>2)&&!(kind==='touch'&&near)
 if(a.root.visible){
  let item=a.parts[kind]
  if(!item){
   item=a.parts[kind]=group(a.root)
   item.act=build(item,o)
  }
  item.visible=true;a.active=item
  item.act(elapsed,c,a.notice,f)
 }else if(!build)gesture(o,kind,elapsed,weight,peer&&(npc.id<peer.id)===((c.date-s.start)%4.2<2.1))
 if(!peer&&kind!=='call')o.tilt(b.Head,a.root.visible?-.16*a.notice:0,turn*.38*a.notice,0)
}
