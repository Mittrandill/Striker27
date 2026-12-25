import {cam,PI,sin,cos} from './engine.js'
import {trainingMotion} from './training-motion.js'
import {studyView,jugglingView} from './technique-view.js'
import {barbell} from './gym-equipment.js'

export function equipment(parent){
 const bar=barbell(parent)
 bar.visible=false
 return {bar}
}

export function mount(world,spot,set){
 const {c,home}=world
 const angle=home?c.home[+spot.id.split(':')[1]][3]*PI*.5:0
 let {x,z}=spot
 const club=!home&&x< -64
 if(set.kind==='touch'||set.kind==='study'){
  const item=set.kind==='touch'?world.items[+spot.id.split(':')[1]]:null
  if(item)item.visible=false
  return {x:c.x,z:c.z,angle,club,set,item,facing:Math.atan2(spot.x-c.x,spot.z-c.z)}
 }
 const machine=home?world.items[+spot.id.split(':')[1]]:world.machines?.get(spot)
 const item=machine?.rackedBar
 if(item)item.visible=false
 let facing=angle
 if(set.kind==='bike'){
  facing=PI+angle
  x+=.205*sin(angle);z+=.205*cos(angle)
 }else if(set.kind==='lift'){
  if(home){x=c.x;z=c.z}
  else{x+=1.63;z=Math.max(-35.16,Math.min(-34.78,z+.66))}
  facing=home?angle:.46
 }else facing=club?-.4:.58
 return {x,z,angle,facing,club,set,item,drive:machine?.drive}
}

// The floor coach (or a training partner) mirrors the pace of the set,
// signalling the hold and the return. Keep gestures in the free space in
// front of the chest when the player is close to the rack.
export function guideSet(npc,station,dt){
 const {x,z,set:w}=station,o=npc.q,b=o.bones
 if(!b||w.venue!=='gym')return
 const yaw=Math.atan2(x-npc.x,z-npc.z)-o.root.rotation.y
 o.root.rotation.y+=Math.atan2(sin(yaw),cos(yaw))*(1-Math.exp(-dt*6))
 const cardio=w.kind==='bike',pulse=cardio?.5+.5*cos(w.angle):w.effort
 const nod=w.phase==='return'&&w.valid?sin(PI*Math.min(1,w.time/.45)):0
 const strength=Math.min(1,w.age*3)*(w.phase==='finish'?Math.max(0,1-1.6*w.time):1)
 o.tilt(b.Head,(.058+.092*pulse+.138*nod)*strength,0,0)
 o.aim(b.RUpperArm,b.RForearm,-.37,-.87,.22+.19*pulse,strength)
 o.aim(b.RForearm,b.RHand,.24,.76-.99*pulse,1,strength)
 o.wrist(-1,.39,.23-.54*pulse,.87,strength,.21,.87)
 o.aim(b.LUpperArm,b.LForearm,.42,-.96,-.12,strength)
 o.aim(b.LForearm,b.LHand,-.67,-.43,.79,strength)
 o.wrist(1,-.54,-.49,.58,strength,.37,.27)
}

export function gymView(world){
 const {x,z,angle,facing,club,set}=world.station
 const {player,gear,home}=world,{root}=player
 const bike=set.kind==='bike',stretch=set.kind==='stretch'
 root.visible=true
 root.position.set(x,stretch?.036:.018,z)
 root.rotation.y=facing
 if(set.kind==='study')return studyView(world,set)
 if(set.kind==='touch')jugglingView(world,set)
 gear.bar.visible=set.kind==='lift'
 const {drive}=world.station
 if(drive)drive.rotor.rotation.x=set.angle*2.15
 trainingMotion(player,set,gear.bar,drive?.cranks)
 // Show the actual set next to a small coaching strip. Pick a free side
 // of the station, including rotated and wall-adjacent home equipment.
 const view=stretch?(club?-.81:1.07):bike?-1.9:1.33
 frameStation(world,x,z,angle+view,stretch?1.026:.91,stretch?2.86:2.6,club,bike)
}
export function frameStation(world,x,z,view,eye,range,club=false,bike=false,guide=true){
 const wide=cam.aspect>1.25
 const bounds=world.home?(world.c.starter?[-2.98,2.98,-3.32,3.32]:[-6.8,6.8,-4.78,4.78])
  :club?[-79.66,-68.34,-70.72,-64.86]:[-20.67,-7.33,-40.2,-33.27]
 let best=-1,dx,dz,distance
 for(const turn of [0,.36,-.36,.7,-.7,1.24,-1.24,2.53,-2.53,PI]){
  const a=view+turn,u=sin(a),v=cos(a)
  let d=range+(wide?0:.51)
  while(d>.7&&(x+d*u<bounds[0]||x+d*u>bounds[1]||z+d*v<bounds[2]||z+d*v>bounds[3]))d-=.08
  const score=d-.296*Math.abs(turn)
  if(score>best){best=score;distance=d;dx=u;dz=v}
 }
 const centre=wide&&guide?.46:0
 cam.position.set(x+dx*distance,bike?1.34:1.45,z+dz*distance)
 cam.lookAt(x+dz*centre,eye-(wide||!guide?0:.36),z-dx*centre-(bike?.16:0))
}
