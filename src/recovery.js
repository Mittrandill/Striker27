import {PI,sin,cos,group,box,ell,cyl,batch,V,cam} from './engine.js'
import {frameStation} from './gym.js'
import {clamp,catalog} from './data.js'

const ease=t=>t*t*(3-2*t)
const hand=V()

// Anchor the visual pose to the actual, possibly rotated piece of
// furniture. Never save the character inside a solid bed or chair.
export function recover(world,id,spot){
 const {c}=world
 if(id==='cat'){
  const yaw=Math.atan2(spot.x-c.x,spot.z-c.z)
  const side=world.walkers.some(o=>{
   const x=o.x-spot.x,z=o.z-spot.z
   const across=z*sin(yaw)-x*cos(yaw),along=x*sin(yaw)+z*cos(yaw)
   return across>0&&across<2.9&&Math.abs(along+.39)<1.02
  })?-1:1
  return {id,x:spot.x,z:spot.z,yaw,side,progress:0}
 }
 const item=c.home[+spot.id.split(':')[1]]
 const sleeping=id==='sleep'
 const seat=sleeping||['sofa','chair'].includes(item?.[0])?item:
  c.home.find(r=>r[0]==='sofa')||c.home.find(r=>r[0]==='chair')
 let {x,z}=c,yaw=world.player.root.rotation.y,y=.021
 if(seat){
  const [name,u,v,quarter]=seat
  yaw=quarter*PI/2
  if(sleeping){
   // Sit on the long edge, facing into the room.
   const side=u*cos(yaw)-v*sin(yaw)
   yaw+=side>0?-PI/2:PI/2
   y=name==='cot'?.064:.219
  }else y=.043
  const edge=sleeping?catalog[name][1]/2-.164:.19
  x=u+edge*sin(yaw);z=v+edge*cos(yaw)
 }
 return {id,x,y,z,yaw,seated:!!seat,sleeping,progress:0}
}

function gamepad(parent){
 const body=group(parent)
 const dark='#101728'
 box(body,.164,.034,.088,0,0,0,'#e5e9f2',.016)
 for(const s of [-1,1]){
  ell(body,.029,.021,.062,s*.066,-.005,-.028,dark).rotation.y=-s*.24
  cyl(body,.013,.011,.016,s*.027,.021,-.018,dark)
  box(body,.044,.014,.014,s*.048,.007,.045,dark,.004)
 }
 for(const a of [0,PI/2])box(body,.034,.01,.011,.048,.019,.014,dark).rotation.y=a
 for(const [i,col] of ['#9cde6d','#dc616b','#74a3dc','#e9ba45'].entries()){
  cyl(body,.006,.006,.01,-.048+.012*cos(i*PI/2),.021,.014+.012*sin(i*PI/2),col)
 }
 batch(body)
 return body
}

function petView(world){
 const {player:o,recovery:{x,z,yaw,progress:t}}=world
 const {root,bones:b}=o
 const bend=ease(clamp(t*4.4,0,1))*ease(clamp((1-t)*4.4,0,1))
 const touch=ease(clamp((t-.15)*7,0,1))*ease(clamp((.85-t)*7,0,1))
 const sx=sin(yaw),sz=cos(yaw),wave=sin(t*27)
 root.visible=true
 root.position.set(x-.747*sx+.105*sz,.018,z-.747*sz-.105*sx)
 root.rotation.y=yaw
 if(b){
  const pelvis=o.jointInRoot(b.Pelvis)
  o.actor.position.y+=bend*(.438-pelvis.y)
  o.actor.position.z-=.082*bend
  o.trackJoint(b.Spine)
  o.tilt(b.Spine,.48*bend,0,0)
  o.tilt(b.Spine1,.37*bend,.129*bend,-.044*bend)
  o.tilt(b.Head,.37-.015*wave,-.088,0)
  o.plantFoot(1,.194,.105,.135*bend,0,1)
  o.plantFoot(-1,-.177,.105,-.176*bend,-.36*bend,1)
  hand.set(.184,.554,.396)
  o.reach(b.LUpperArm,b.LForearm,b.LHand,1,root.localToWorld(hand),bend,.072,.22,.82)
  o.wrist(1,.19,-.67,.87,bend,.21,.99)
  hand.set(-.109,.457+.018*wave,.479+.086*wave)
  o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,root.localToWorld(hand),touch,0,.03,.67)
  o.wrist(-1,.052,-.178+.1*wave,1,touch,.22,2.4)
 }
 const r=world.recovery.side*Math.max(2.07,1.29/cam.aspect)
 cam.position.set(x-sx*.22-sz*r,1.127,z-sz*.22+sx*r)
 cam.lookAt(x-.365*sx,.864-.251*bend,z-.365*sz)
}

export function recoveryView(world){
 if(world.recovery.id==='cat')return petView(world)
 const o=world.player,{bones:b,root}=o,a=world.recovery
 const {id,x,y,z,yaw,progress:t,seated,sleeping}=a
 root.visible=true;root.position.set(x,y,z);root.rotation.y=yaw
 const motion=ease(clamp(t*4,0,1))*ease(clamp((1-t)*5,0,1))
 if(b){
  o.tilt(b.Spine1,(sleeping?.33:.081)*motion,0,.012*sin(6.28*t))
  o.tilt(b.Head,(sleeping?.41:id==='watch'?-.08:.137)*motion,.078*sin(7.5*t),0)
  if(seated&&id!=='games')for(const s of [1,-1]){
   const side=s===1?'L':'R'
   hand.set(.155*s,.682,.305)
   o.reach(b[side+'UpperArm'],b[side+'Forearm'],b[side+'Hand'],s,root.localToWorld(hand),motion,.048,.06,.46)
   o.wrist(s,-s*.15,-.192,.93,motion,.21,1.5)
  }
  if(sleeping){
   const rub=Math.sin(PI*clamp((t-.07)*1.9,0,1))
   hand.set(-.077,1.166,.117)
   o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,root.localToWorld(hand),rub,.075,.22)
   o.wrist(-1,.21,.94,-.18,rub,.11,.06)
   o.wrist(1,0,-.19,1,.82,.19,1)
  }
  if(id==='games'){
   const pad=world.pad??=gamepad(root)
   pad.visible=true
   pad.position.set(0,seated?.843:1.099,.337)
   pad.rotation.set(-.16,.03*sin(t*26),.07*sin(t*20))
   for(const s of [1,-1]){
    const k=s>0?'L':'R'
    hand.set(s*.075,-.01,-.014)
    o.reach(b[k+'UpperArm'],b[k+'Forearm'],b[k+'Hand'],s,pad.localToWorld(hand),1,.087)
    o.wrist(s,-.32*s,.069,1,1,.81,.32)
    b[k+'Finger0'].rotateZ(.21*sin(t*42*s))
   }
  }
 }
 frameStation(world,x,z,yaw+(x>0?-.69:.69),seated?.76:.98,2.29,false,false,false)
}
