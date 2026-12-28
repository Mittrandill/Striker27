import {T,V,PI,cam,sin,cos,aimSun} from './engine.js'
import {palmAxes,gripAt} from './handcraft.js'
const q=new T.Quaternion(),v=V(),finger=V(),palm=V()
const row=[9,4,5,6,7,8,3,0,-1,1,2]
const middle=-112.45,z=-58
// The standing idle clip sometimes looks over a shoulder. Measure the
// actual heading of each face in its own rig before aiming at the lens.
export function watch(o,angle){
 const b=o.bones
 if(!b.MJaw||!b.MUpperLip)return 0
 v.copy(o.jointInRoot(b.MUpperLip)).sub(o.jointInRoot(b.MJaw))
 return angle-Math.atan2(v.x,v.z)
}
export function portraitStance(o,front,i,angle,energy,t){
 const b=o.bones
 if(!b)return
 const lean=(front?.524:.026)+.02*sin(t*1.26)
 const p=o.jointInRoot(b.Pelvis)
 o.actor.position.x-=p.x
 o.actor.position.y+=(front?.621:.939)-p.y
 o.actor.position.z+=(front?-.152:0)-p.z
 o.tilt(b.Spine,lean*.65,0,0)
 o.tilt(b.Spine1,lean*.35,0,-.014*sin(t))
 o.tilt(b.Head,-lean*.982+.068,watch(o,-angle*.41),.023*cos(t))
 o.faceControls?.(.602+.213*cos(i)+.152*energy,0,0,energy*(.26+.13*sin(t*3.566)))
 for(const side of [-1,1]){
  o.plantFoot(side,side*(front?.187:.128),.105,(side*(i%3-1))*.047,0,1,.193)
  const fist=energy&&side===(front?1:-1)
  if(fist){
   v.set(side*.179,front?1.201:1.817+.122*sin(i*1.15),front?.501:.247)
   palmAxes(q,finger.set(-side*.337,.908,.208).normalize(),palm.set(-side*.48,-.58,-.635))
  }else if(front){
   v.set(side*.205,.548,.367)
   palmAxes(q,finger.set(-side*.25,-.821,.531).normalize(),palm.set(-side*.48,-.476,-.79))
  }else{
   v.set(side*.246,.787,.085)
   palmAxes(q,finger.set(-side*.09,-1,.131).normalize(),palm.set(-side,-.19,-.145))
  }
  gripAt(o,side,v,q,fist?.964:front?.176:.291)
 }
}
export function squadPortrait(s,dt){
 const {player,court,sun}=s.world,{squad}=court
 const blend=dt&&s.framed?1-Math.exp(-dt*7):1
 s.framed=true
 const wide=+s.wide
 const distance=4.98+.79*wide
 for(const [i,j] of row.entries()){
  const front=i>=6
  const a=(i-(front?8:2.5))*(front?.677:.654)
  const yaw=.137*a
  const o=j<0?player:squad.players[j]
  o.root.visible=true
  o.root.position.set(middle+(front?.83:0)+.061*a*a,.023,z-a)
  o.root.rotation.set(0,PI/2-yaw,0,'YXZ')
  if(j>=0)o.animate(dt,0,0,'',s.age+i*.489)
  portraitStance(o,front,i,yaw,s.poseIndex,s.age+i*.71)
 }
 squad.secondBall.visible=true
 squad.secondBall.position.set(middle+1.322,.13,z)
 aimSun(sun,player.root.position)
 s.lens=35.8+wide*.29
 const fov=360/PI*Math.atan(Math.tan(s.lens*PI/360)*Math.max(1,1.59/cam.aspect))
 cam.fov+=(fov-cam.fov)*blend
 cam.position.lerp(v.set(middle+distance,1.562+.572*wide,z+.33*wide),blend)
 cam.near=.083;cam.updateProjectionMatrix()
 cam.lookAt(middle+.471,.914,z)
}
