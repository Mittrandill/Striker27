import {T,PI,V,group,mesh,cyl,ell,box,beam,finish,batch,canvasMat,poster} from './engine.js'
import {clamp} from './data.js'
import {gripAt} from './handcraft.js'

const {sin,cos,atan,exp,max,min,abs}=Math
const stem=V(0,.825,.512)
const up=V(0,1,0),slope=V(.981,.032,-.19).normalize()
const left=V(1,0,0),down=V(0,-1,0),fore=V(0,0,1)
const pose=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(fore,down,left))

function bend(parent,nodes,r,m){
 const path=new T.CatmullRomCurve3(nodes.map(a=>V(...a)))
 mesh(parent,new T.TubeGeometry(path,nodes.length*4,r,7,false),m,0,0,0)
}
function speedMeter(parent,metal,black,brass){
 // A cable-driven needle above the stem. The dial is printed once, the
 // needle is a physical part and reads the bike's ground speed.
 const dial=group(parent,0,1.195,.52)
 dial.rotation.x=.764
 const frame=group(dial)
 cyl(frame,.054,.049,.046,0,0,0,metal,40).rotation.x=PI/2
 cyl(frame,.051,.052,.009,0,0,-.024,black,40).rotation.x=PI/2
 mesh(frame,new T.TorusGeometry(.047,.0028,8,40),brass,0,0,-.03)
 const face=canvasMat(448,448,(g,w)=>{
  const r=w/2
  g.translate(r,r)
  g.fillStyle='#fcf3d7'
  g.beginPath();g.arc(0,0,r,0,2*PI);g.fill()
  g.fillStyle='#052833';g.textAlign='center';g.textBaseline='middle'
  g.font='800 30px Arial';g.fillText('A S T E R',0,76)
  g.font='600 25px Arial';g.fillText('km/h',0,111)
  g.font='bold 35px Arial'
  for(let k=0;k<=40;k++){
   const a=(k-20)*.115
   g.fillStyle=k<31?'#10353e':'#b7422d'
   g.save();g.rotate(a)
   g.fillRect(-3,-r+14,k%5?4:7,k%5?17:33)
   g.restore()
   if(k%5===0)g.fillText(k,141*sin(a),-141*cos(a))
  }
 },true)
 face.alphaTest=.44;face.transparent=false
 poster(frame,.092,.092,0,0,-.031,face,PI)
 const needle=group(dial,0,0,-.033)
 box(needle,.0026,.046,.0017,0,.015,0,'#db321e')
 cyl(frame,.006,.006,.004,0,0,-.035,brass,12).rotation.x=PI/2
 for(const s of [-1,1])cyl(frame,.007,.007,.038,s*.021,-.038,.032,metal,8).rotation.x=-.44
 batch(frame)
 return needle
}

export function forkRig(q,blue,metal,black,brass){
 const steer=group(q,...stem.toArray()),front=group(steer,0,-stem.y,-stem.z)
 const cockpit=group(front),brakes=[],positions=[]
 const surface=finish('leather','#583623',2,1),edge=finish('leather','#a46238')
 const dark=finish('rubber','#212629')
 const grips=group(cockpit)
 for(const s of [-1,1]){
  const pipe=nodes=>nodes.map(([x,y,z])=>[x*s,y,z])
  bend(grips,pipe([[0,1.126,.544],[.082,1.126,.544],[.135,1.141,.547],[.183,1.15,.545],[.319,1.155,.519]]),.0153,metal)
  const grip=group(grips,s*.247,1.152,.5325)
  grip.quaternion.setFromUnitVectors(up,V(s*slope.x,slope.y,slope.z))
  cyl(grip,.022,.0235,.145,0,0,0,surface,26)
  for(let j=0;j<24;j++)cyl(grip,.0236,.0236,.002,0,(j-11.5)*.00584,0,j%3?dark:edge,18)
  for(const k of [-1,1]){
   cyl(grip,.025,.026,.007,0,k*.073,0,brass,18)
   cyl(grip,.022,.021,.005,0,k*.078,0,dark,18)
  }
  cyl(grip,.012,.012,.006,0,.081,0,metal,8)
  positions.push(grip.position.clone())
  const mount=group(grips,s*.151,1.139,.542)
  cyl(mount,.022,.022,.027,0,0,0,dark,18).rotation.z=PI/2
  beam(mount,[0,0,0],[-.021*s,-.034,.064],.011,dark,9)
  cyl(mount,.008,.008,.021,-.021*s,-.025,.064,metal,8)
  const lever=group(front,s*.13,1.105,.606)
  bend(lever,pipe([[0,0,0],[.035,-.004,.014],[.094,-.005,-.001],[.135,-.003,-.013],[.148,.001,-.011]]),.0069,metal)
  ell(lever,.01,.01,.01,s*.148,.001,-.011,metal,9)
  batch(lever)
  brakes.push(lever)
  bend(cockpit,pipe([[.135,1.099,.611],[.124,1.107,.667],[.054,1.113,.781],[-.097,1.045,.766],[-.104,.908,.655],[-.049,.743,.554]]),.0045,black)
  beam(cockpit,[s*.132,1.1,.619],[s*.124,1.103,.666],.007,metal)
  cyl(cockpit,.017,.017,.082,s*.047,.326,.63,metal,9)
 }
 beam(cockpit,[0,.778,.524],[0,1.126,.474],.022,metal)
 beam(cockpit,[0,1.126,.474],[0,1.126,.544],.024,blue)
 for(const [y,z] of [[.875,.508],[1.12,.473],[1.15,.474]])cyl(cockpit,.024,.024,.011,0,y,z,brass,18)
 for(const s of [-1,1]){
  cyl(cockpit,.022,.022,.014,.036*s,1.126,.544,dark,16).rotation.z=PI/2
  cyl(cockpit,.006,.006,.019,.036*s,1.146,.544,metal,6)
 }
 // Brass bell, real clapper and thumb lever to the left of the dial.
 cyl(cockpit,.033,.031,.022,.104,1.152,.546,dark,18)
 ell(cockpit,.039,.029,.039,.104,1.174,.546,brass,22)
 cyl(cockpit,.007,.007,.009,.104,1.202,.546,metal,8)
 beam(cockpit,[.12,1.151,.531],[.145,1.139,.491],.0048,metal)
 ell(cockpit,.017,.008,.008,.148,1.139,.487,dark,9)
 const needle=speedMeter(cockpit,metal,dark,brass)
 batch(cockpit,true)
 return {steer,front,brakes,positions,needle}
}

// Camera and hands are based on the same fork transform as the front
// wheel. Only body motion is filtered. World position never trails the bike.
export class RiderView{
 constructor(rig){
  this.rig=rig
  this.swing=this.bank=this.pull=this.speed=this.effort=0
  this.rig.needle.rotation.z=-2.3
  this.wrist=new T.Quaternion()
  this.twist=new T.Quaternion()
  this.at=V()
  this.eye=V()
 }
 update(w,speed,pedal,brake,dt){
  const {steer,brakes,needle}=this.rig
  const yaw=w.player.root.rotation.y
  const change=yaw-(this.yaw??yaw)
  const rate=clamp(Math.atan2(sin(change),cos(change))/max(.001,dt),-3.8,3.8)
  this.yaw=yaw
  this.swing+=(clamp(atan(1.12*rate/max(2.85,speed)),-.43,.43)-this.swing)*(1-exp(-dt*12))
  this.bank+=(clamp(rate*speed*.037,-.19,.19)-this.bank)*(1-exp(-dt*7))
  this.speed+=(speed-this.speed)*(1-exp(-dt*6.2))
  this.pull+=(Number(!!brake)-this.pull)*(1-exp(-dt*14))
  this.effort+=(Number(!!pedal)*min(1,speed*.33)-this.effort)*(1-exp(-dt*6))
  steer.rotation.y=this.swing
  for(let i=0;i<2;i++)brakes[i].rotation.y=(i?1:-1)*this.pull*.214
  needle.rotation.z=.115*(min(40,this.speed*3.6)-20)
 }
 ride(w){
  const {steer,positions}=this.rig
  const person=w.player,b=person.bones
  if(!b)return
  const {root}=person
  root.position.copy(w.bicycle.q.position)
  root.position.y+=.006
  root.rotation.set(0,this.yaw,-this.bank,'YXZ')
  person.tilt(b.Spine,.039+.074*this.pull,.49*this.swing,0)
  for(const s of [-1,1]){
   const i=s>0?1:0
   this.at.copy(positions[i]).sub(stem).applyQuaternion(steer.quaternion).add(stem)
   this.at.y-=.006
   this.twist.setFromAxisAngle(up,s*.19)
   this.wrist.copy(steer.quaternion).multiply(this.twist).multiply(pose)
   this.twist.setFromAxisAngle(fore,-.194)
   this.wrist.multiply(this.twist)
   gripAt(person,s,this.at,this.wrist,.91)
  }
 }
 view(w,cam){
  const q=w.bicycle.q,phase=w.bicycle.phase
  if(!this.lens)this.lens={fov:cam.fov,near:cam.near}
  const narrow=max(0,1.17-cam.aspect),sway=this.effort*sin(phase)
  const speed=clamp(this.speed/9.4,0,1)
  this.eye.set(.012*sway-.213*this.bank,1.578-.028*this.pull-.015*speed+.004*cos(2*phase)*this.effort,
   .145+.018*this.pull+.014*speed-narrow*.184)
  cam.position.copy(q.localToWorld(this.eye))
  const look=clamp(w.pitch-.079,-.48,.55)
  const pitch=.335+look+.033*this.pull-.009*speed
  const yaw=this.yaw-PI+.162*this.swing
  cam.rotation.set(-pitch,yaw,this.bank*.327+.003*sway,'YXZ')
  const fov=360/PI*atan(.745*max(1,.987/max(.48,cam.aspect)))+2.07*speed
  if(cam.near!==.028||abs(fov-cam.fov)>.025){
   cam.fov=fov;cam.near=.028;cam.updateProjectionMatrix()
  }
  cam.updateMatrixWorld(true)
 }
 release(cam){
  if(!this.lens)return
  Object.assign(cam,this.lens);cam.updateProjectionMatrix()
  this.lens=null
 }
}
