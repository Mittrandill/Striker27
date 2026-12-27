import {T,V,cam,PI,scene,mesh,canvasMat,cos,sin} from './engine.js'
import {time,cash} from './data.js'
import {smooth} from './boarding.js'
import {landing,fare} from './voyage.js'
import {sound} from './audio.js'

const width=.177,height=.082
function stock(){
 const mat=canvasMat(864,400,()=>{},false)
 mat.alphaTest=.5
 mat.roughness=.79
 const card=mesh(scene,new T.PlaneGeometry(width,height),mat,0,0,0,false)
 card.visible=false
 return card
}
function print(card,s,checked){
 const page=card.material.map.image,g=page.getContext('2d')
 const navy='#153d4c',rust='#ad4027',ivory='#fcecc6'
 g.fillStyle=ivory;g.fillRect(0,0,864,400)
 g.strokeStyle=navy;g.lineWidth=6;g.strokeRect(15,15,834,370)
 g.fillStyle=navy;g.fillRect(15,15,834,89)
 g.fillStyle=ivory;g.font='bold 48px Georgia';g.fillText('A S T E R   İ S K E L E S İ',48,76)
 g.fillStyle=navy;g.font='bold italic 101px Georgia';g.fillText('Bay 27',43,228,341)
 g.font='bold 45px Arial';g.fillText('AZURE TURU',49,308)
 g.font='31px Arial';g.fillText('GİDİŞ  •  DÖNÜŞ',48,358)
 g.fillStyle=rust;g.font='bold 114px Georgia';g.fillText(time(s.at),445,240,378)
 g.font='bold 41px Arial';g.fillStyle=navy
 const n=s.guest<0?1:2
 g.fillText(n+' kişi    '+cash(fare*n),472,312)
 g.fillStyle=rust;g.font='bold 31px monospace'
 g.fillText('№  '+String(s.count).padStart(6,'0'),486,361)
 g.strokeStyle=navy;g.lineWidth=3;g.setLineDash([13,8]);g.beginPath();g.moveTo(405,104);g.lineTo(405,393);g.stroke();g.setLineDash([])
 g.globalCompositeOperation='destination-out';g.fillStyle='#000'
 for(const y of [0,400]){g.beginPath();g.arc(405,y,21,0,PI*2);g.fill()}
 if(checked){
  g.beginPath();g.arc(397,295,31,0,PI*2);g.fill()
 }
 g.globalCompositeOperation='source-over'
 card.material.map.needsUpdate=true
}

const hand=V(),tip=V(),palm=new T.Quaternion(),parent=new T.Quaternion()
const grip=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
 V(.61,Math.sqrt(.6279),0),V(0,0,-1),V(-Math.sqrt(.6279),.61,0)))
function pinch(actor,card){
 const b=actor.bones,fore=b.LForearm
 palm.copy(card.quaternion).multiply(grip)
 const wrist=card.localToWorld(hand.set(-.154,-.064,.022))
 actor.reach(b.LUpperArm,fore,b.LHand,1,wrist,1,0,.062,.694)
 const twist=fore.getWorldQuaternion(parent).invert().multiply(palm)
 fore.rotateX(2*Math.atan2(twist.x,twist.w))
 b.LHand.quaternion.copy(fore.getWorldQuaternion(parent).invert()).multiply(palm)
 b.LFinger0.rotation.set(.535,.165,.462,'ZYX')
 b.LFinger01.rotation.set(.042,.14,.173)
 b.LFinger02.rotation.set(.038,.119,.182)
 for(let i=1;i<=4;i++){
  const name='LFinger'+i
  b[name].rotation.set(0,i<3?0:-.095,.224-.024*i+(i>2?.052*i:0))
  b[name+'1'].rotation.set(0,0,i<3?.208:.422+.095*i)
  b[name+'2'].rotation.set(0,0,i<3?.127:.183+.071*i)
 }
}
export const boardingTime=4.11
export function boardingPass(w,trip){
 const card=w.pier.card??=stock()
 const actor=w.player,gate=w.pier
 const px=landing.x
 let punched=false,lastStep=0
 print(card,trip,false)
 function update(t){
  const lift=smooth(t,.056,.55),check=smooth(t,.924,1.587),lower=smooth(t,1.859,2.373)
  const walk=smooth(t,2.069,4.324),turn=smooth(t,1.941,2.438)
  const swing=sin(t*2.68)*.007,retract=smooth(t,1.845,2.247)
  const x=px+.396-.633*smooth(t,2.171,2.767)
  const z=24.614+.115*check+3.836*walk
  actor.root.visible=card.visible=t<2.398
  if(card.visible){
   actor.root.position.set(x+.148*check,.027,z+.127*check)
   actor.root.rotation.y=.223*lift+.034*check
   const tilt=.832*lift-.773*check+.375*lower
   const f=1-check
   card.position.set(px+.542+.047*lift+.308*check-.152*retract,
    1.017+.373*lift-.106*check+swing*f-.296*lower+.053*sin(PI*retract),z+.214+.143*lift+.169*check-.328*retract)
   card.rotation.set(-PI*.5+tilt,PI+.125*f,.06*f,'YXZ')
   if(actor.bones)pinch(actor,card)
  }
  if(!punched&&check>.989){
   punched=true;print(card,trip,true)
   gate.flash(true);sound('punch')
  }
  gate.turn.rotation.x=-PI*2/3*smooth(t,2.045,3.04)
  const rise=.548*walk,feet=Math.floor(walk*5.39)
  if(feet>lastStep){lastStep=feet;sound('walk')}
  const bob=.031*cos(walk*33.4)*smooth(t,2.33,2.8)
  const fov=360/PI*Math.atan(.488*Math.max(1,1.42/cam.aspect))
  if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
  cam.position.set(x-.069+.133*check,1.621+.03*check+.022*turn+rise+bob,z-.028+.226*check)
  cam.lookAt(tip.set(px+.631+.193*check-.939*turn+.963*walk,1.314-.009*check+.23*turn+.746*walk,z+.472+.183*check+2.49*turn))
 }
 function end(){
  card.visible=false
  gate.turn.rotation.x=0;gate.flash(false)
 }
 return {update,end}
}
