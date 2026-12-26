import {PI,T,cam,V,sin,cos} from './engine.js'
import {clamp,smooth} from './data.js'
import {LemonPress} from './lemonade.js'
import {palmAxes,gripAt} from './handcraft.js'
import {captureFrame} from './camera-view.js'
import {sound} from './audio.js'
import {juiceColor} from './sun-bottle.js'
import {pressHUD} from './juice-ui.js'

const home=V(),hand=V(),forward=V(),palm=V(),pose=new T.Quaternion()
const eye=V(),focus=V(),a=V(),b=V(),axis=V(),up=V(0,1,0)
const sat=n=>clamp(n,0,1)
function grip(o,side,point,along,normal,hold=.94){
 palmAxes(pose,along.normalize(),normal)
 gripAt(o,side,point.sub(home),pose,hold)
}
function arc(o,start,end,r){
 o.visible=r>.001
 if(!o.visible)return
 axis.subVectors(end,start)
 o.position.lerpVectors(start,end,.5)
 o.scale.set(r,axis.length(),r)
 o.quaternion.setFromUnitVectors(up,axis.normalize())
}

function freshJuice(s,o){
 const {kit:q,jug,pour}=s.counter
 const {stage,time:t,lever,age}=s
 const lift=stage==='lift',mix=stage==='mix'
 const handoff=mix?smooth(t,0,.286):stage==='press'||lift?0:1
 const run=mix?smooth(t,.224,.821)*(1-smooth(t,1.376,1.97)):0
 const tipping=mix?smooth(t,.667,.93)*(1-smooth(t,1.16,1.45)):0
 const mixed=mix?smooth(t,.805,1.283):+(s.squeeze>=2)
 const change=lift&&s.squeeze===0?smooth(t,.317,.901):1
 const pressed=smooth(lever,.726,1)
 q.crank.rotation.x=.391-lever*.977
 q.shaft.position.y=.389-.119*lever
 q.half.visible=s.squeeze<2&&(!lift||!s.squeeze||t<.58)
 q.half.scale.set(1+.049*pressed,1-.564*pressed,1+.049*pressed)
 q.half.position.set(.205*(1-change),.063+.037*sin(PI*change),-.171*(1-change))
 q.drip.visible=(lever>.786||lift&&t<.28)&&s.squeeze<2
 q.drip.scale.y=1+.16*cos(age*32)
 q.drip.position.y=.134
 q.cup.position.set(0,.071,-.11)
 q.cup.position.lerp(a.set(.192,.537,-.036),run)
 q.cup.position.z-=.153*sin(run*PI)
 q.cup.rotation.z=-1.437*tipping
 const amount=(s.squeeze+(s.squeeze<2?(lift?1:pressed):0))*.472
 q.fill.level(amount*(1-mixed))
 const used=(s.filled.reduce((sum,f)=>sum+f,0)+s.fill)/3
 jug.fill.body.material=juiceColor(s.herb)
 const level=.666+.287*mixed-.763*used
 jug.fill.level(level,.029*sin(19*age)*run+.013*sin(16*age)*s.flow)
 jug.herbs.visible=s.herb
 // Align the stream with the low edge of the tilted cup.
 a.set(.036,.069,0).applyQuaternion(q.cup.quaternion).add(q.cup.position).add(q.base.position)
 b.set(.096,1.224+.223*level,.63)
 arc(pour,a,b,mix?smooth(t,.782,.898)*(1-smooth(t,1.226,1.294)):0)
 if(s.squeeze===2&&!mix)return
 const gripLever=hand.set(-.073,0,-.34).applyQuaternion(q.crank.quaternion)
 gripLever.add(q.crank.position).add(q.base.position)
 const cupHand=a.copy(q.cup.position).add(q.base.position)
 cupHand.x-=.009;cupHand.y+=.035
 if(mix&&t>1.89)cupHand.lerp(b.set(-.164,1.17,.25),smooth(t,1.89,2.01))
 hand.lerp(cupHand,handoff)
 grip(o,-1,hand,forward.set(-.086+.394*handoff,-.23+.282*lever,1),
  palm.set(.17+handoff,-1+handoff*.914,-.067),.89-handoff*.31)
 const swap=lift&&s.squeeze===0?sin(PI*smooth(t,.234,.974)):0
 hand.set(.258,1.028,.334)
 if(swap>0)hand.lerp(a.set(-.201,1.246,.625).add(q.half.position),swap)
 grip(o,1,hand,forward.set(-.22,-.602+.606*swap,1),palm.set(-.29-.667*swap,-1+.879*swap,-.034),.138+.416*swap)
}

function bottleUp(s,o){
 const {jug:j,rack}=s.counter
 const {stage,time:t,filled,turn,flow,age}=s
 const cap=stage==='cap',pouring=stage==='fill',packed=stage==='packed'
 const bottle=j.bottle
 const seal=cap?smooth(t,.251,.475):0
 const pack=cap?smooth(t,.516,1.031):0
 const from=pouring?1-smooth(t,0,.38):0
 const n=filled.length
 j.valve.rotation.z=turn*.804
 j.stream.visible=flow>.005
 j.stream.material=juiceColor(s.herb)
 j.stream.scale.setScalar(Math.sqrt(flow))
 j.stream.scale.y=.86
 j.stream.position.y=.24
 rack.show(s,n)
 rack.handle.rotation.x=packed?1.31*(1-smooth(t,0,.535)):1.31
 rack.root.position.set(.426,.967,.529)
 if(packed){
  // Pull clear of the tap first, then centre the carrier in front of
  // the body. The handle stays in the same palm throughout the lift.
  const u=smooth(t,.51,1.394)
  rack.root.position.z-=.278*smooth(t,.51,1.037)
  rack.root.position.x-=.321*smooth(t,.848,1.394)
  rack.root.position.y+=.087*u+.067*sin(u*PI)+.004*sin(1.9*age)*u
  rack.root.rotation.y=.163-u*.26
 }else rack.root.rotation.y=.163
 bottle.root.visible=pouring||cap
 if(!pouring&&!cap&&!packed)return
 if(packed){
  const u=smooth(t,.124,.48)
  hand.set(.026,.172,0).applyQuaternion(rack.handle.quaternion).add(rack.handle.position)
  hand.applyQuaternion(rack.root.quaternion).add(rack.root.position)
  hand.lerp(a.set(.277,1.128,.36),1-u)
  grip(o,1,hand,forward.set(.25,-.08,1),palm.set(0,-1,-.025),.275+.639*u)
  const back=smooth(t,.701,1.316)
  grip(o,-1,hand.set(-.193+.134*back,1.091+.056*back,.3-.066*back),
   forward.set(.193+.312*back,-.55+.276*back,1),palm.set(.536+.42*back,-1+.65*back,0),.254+.185*back)
  return
 }
 bottle.root.position.set(.131+.234*from,.988+.023*sin(PI*from),.416-.074*from)
 if(cap)bottle.root.position.lerp(a.set(.126,.982,.325),smooth(t,0,.21))
 b.copy(rack.bottles[n].root.position).applyQuaternion(rack.root.quaternion).add(rack.root.position)
 bottle.root.position.lerp(b,pack)
 bottle.root.position.y+=.197*sin(PI*pack)
 bottle.root.rotation.y=.112*pack
 bottle.level(s.fill,s.herb,flow*.038*sin(18*age))
 bottle.cap.visible=cap&&t>.166
 bottle.cap.position.set(-.137*(1-seal),.22+.041*(1-seal),.001)
 hand.copy(bottle.root.position).add(a.set(.017,.081,-.002))
 grip(o,1,hand,forward.set(-.274+.32*pack,-.39,1),palm.set(-1,-.139,.159),.692)
 const lower=cap?smooth(t,.19,.493):0
 hand.set(-.099,0,0).applyQuaternion(j.valve.quaternion).add(j.valve.position).add(j.base.position)
 if(cap){
  a.copy(bottle.cap.position).add(bottle.root.position)
  a.y+=.021
  hand.lerp(a,smooth(t,0,.154)*(1-smooth(t,.492,.662)))
  hand.lerp(b.set(-.122,1.135,.346),smooth(t,.493,.73))
 }
 grip(o,-1,hand,forward.set(.366,-.373-.266*lower,1),
  palm.set(.158,-1,-.176),cap?.563:.813)
}

function camera(s,dt){
 const {stage,time}=s
 const filling=stage==='fill'||stage==='cap'
 const packed=stage==='packed',wide=s.wide
 const portrait=1-smooth(cam.aspect,.569,1.266)
 let fov=50
 if(wide){
  eye.set(1.209,1.788,-.628);focus.set(0,1.28,.524);fov=53
 }else if(packed){
  const lift=smooth(time,.526,1.349)
  eye.set(.208-.149*lift,1.583+.006*lift,.166-.192*lift)
  focus.set(.415-.319*lift,1.172+.024*lift,.481-.21*lift)
  fov=54-1.5*lift
 }else if(filling){
  eye.set(.172,1.569,.154)
  focus.set(.097,1.112,.457)
  fov=52
 }else{
  eye.set(.078,1.663,.078)
  focus.set(-.034,1.335,.566)
  fov=56
  if(stage==='mix'){
   eye.x+=.031;eye.z+=.071
   focus.set(.067,1.336,.609)
  }
 }
 focus.y+=portrait*(packed&&!wide?.028:-.049)
 const scale=Math.max(1,(packed&&!wide?.896:filling?1.054:1.319)/cam.aspect)
 const lens=360/PI*Math.atan(Math.tan(PI*fov/360)*scale)
 const mix=s.camSet&&dt>0?1-Math.exp(-9*dt):1
 s.camSet=true
 s.eye.lerp(eye,mix);s.aim.lerp(focus,mix)
 cam.position.copy(s.stand.p.localToWorld(eye.copy(s.eye)))
 cam.near=wide?.037:packed?.131:.104
 cam.fov+=(lens-cam.fov)*mix
 cam.updateProjectionMatrix();cam.lookAt(s.stand.p.localToWorld(focus.copy(s.aim)))
}

export function makingJuice(w,canvas){
 const {player:o,c,country:{stand}}=w
 const s=new LemonPress(c)
 const {near,fov}=cam
 s.counter=stand.setup();s.stand=stand
 s.eye=V();s.aim=V()
 s.pose='talk';s.arms=true
 s.film=0;s.name='Güneş Çiftliği · Limonata'
 s.capture=()=>captureFrame(canvas,0,cam.fov)
 s.onSound=sound
 const face=(o.faceParts||[o.head]).filter(p=>p.visible)
 s.view=(_,dt)=>{
  const mode=s.stage,serving=mode==='fill'||mode==='cap'
  const back=mode==='packed'?smooth(s.time,.49,1.325):0
  home.set(serving?.073:mode==='packed'?.073*(1-smooth(s.time,.38,1.146)):0,.027,.053-.247*back)
  o.root.visible=true;o.shade.visible=!!s.wide
  o.root.position.copy(stand.p.localToWorld(a.copy(home)))
  o.root.rotation.set(0,PI,0,'YXZ')
  for(const part of face)part.visible=!!s.wide
  if(o.bones){
   o.tilt(o.bones.Spine,.095+.068*s.lever,serving?.095:-.034,0)
   o.tilt(o.bones.Head,.314,-.092+.197*s.turn,.038*sin(s.age))
  }
  freshJuice(s,o);bottleUp(s,o)
  camera(s,dt)
 }
 s.end=()=>{
  cam.near=near;cam.fov=fov;cam.updateProjectionMatrix()
  stand.reset()
  o.root.rotation.set(0,PI-w.yaw,0,'YXZ')
  o.shade.visible=true
  for(const part of face)part.visible=true
  return s.result||s.error||(c.farm.juice?'Sıktığın limon ve kapattığın şişeler burada seni bekleyecek.':'')
 }
 pressHUD(s)
 return s
}
