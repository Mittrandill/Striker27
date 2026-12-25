import {Vector3} from 'three'
import {clamp} from './data.js'

const {sin,cos,atan2,hypot,exp,min,max}=Math
const aim=new Vector3(),head=new Vector3(),target=new Vector3()
const arc=a=>atan2(sin(a),cos(a))

// Keep control yaw independent of body yaw. A sidestep, an inside-foot
// pass or a roulette must not steer the next movement input.
export function gameDirection(m,x,z){
 if(m.cam===1)return {x:z,z:-x}
 if(m.cam!==2)return {x,z}
 const s=sin(m.viewYaw),c=cos(m.viewYaw)
 return {x:-c*x-s*z,z:s*x-c*z}
}
export function setCamera(m,index){
 m.cam=index
 if(index===2){
  m.viewYaw=m.me.face
  m.manualUntil=m.clock+.48
  m.viewTilt=0
 }
}
export function lookAround(m,dx,dy){
 if(m.cam!==2||m.celebrate>0)return
 m.viewYaw=arc(m.viewYaw-dx*.0057)
 m.viewTilt=clamp(m.viewTilt+dy*.0039,-.65,.65)
 m.manualUntil=m.clock+2.5
}
export function trackPlay(m,dt){
 if(m.cam!==2||m.celebrate>0||m.over||m.clock<m.manualUntil)return
 const p=m.me,k=m.keys
 m.viewTilt*=exp(-dt*3.5)
 if(m.owner===p||p.kick||k.up||k.left||k.right||k.down||m.passLoad||m.charge)return
 const dx=m.ball.x-p.x,dz=m.ball.z-p.z
 if(hypot(dx,dz)<1.15)return
 const difference=arc(atan2(dx,dz)-m.viewYaw)
 m.viewYaw+=clamp(difference*2.86,-2.47,2.47)*dt
}

export class HeadView{
 constructor(field,cam){
  this.cam=cam
  this.o=field.humans[field.m.players.indexOf(field.m.me)]
  this.active=false
  this.origin=new Vector3()
  this.pitch=0
  this.roll=0
 }
 leave(){
  if(!this.active)return false
  const cam=this.cam
  cam.userData.headLens=0
  for(const part of this.parts)part.visible=true
  cam.fov=this.fov;cam.near=this.near;cam.updateProjectionMatrix()
  this.active=false
  return true
 }
 update(field,dt,snap){
  const {m}=field,p=m.me,b=m.ball,{cam,o}=this
  if(!this.active){
   this.fov=cam.fov;this.near=cam.near
   this.parts=(o.faceParts||[o.head]).filter(o=>o.visible)
   for(const part of this.parts)part.visible=false
   this.active=true
   snap=true
  }
  field.marker.visible=false
  o.head.getWorldPosition(head)
  const yaw=m.viewYaw,s=sin(yaw),c=cos(yaw)
  const height=(p.height||178)/178
  const drop=p.action?.kind==='slide'||p.action?.fall
  const y=clamp(head.y+.091*height,.33,2.61)
  // Dampen only motion relative to the moving pelvis. A low frame
  // rate should never cause the camera to lag behind the character.
  const x=clamp(head.x-p.x,-.178,.178),z=clamp(head.z-p.z,-.178,.178)
  target.set(x*.62+s*.104,drop?y:y*.7+1.65*height*.3,z*.62+c*.104)
  this.origin.lerp(target,snap?1:1-exp(-dt*(drop?18:12)))
  cam.position.copy(this.origin);cam.position.x+=p.x;cam.position.z+=p.z
  const dx=b.x-cam.position.x,dz=b.z-cam.position.z
  const range=hypot(dx,dz),elevation=atan2(cam.position.y-b.y,max(.14,range))
  const near=clamp((5.4-range)/4,0,1)
  const wide=clamp((cam.aspect-1.8)*2.6,0,1)
  const fov=(cam.aspect<1?95:84)+17.5*near+near*(cam.aspect<1?0:2+3*wide)
  if(Math.abs(cam.fov-fov)>.02||cam.near!==.037){
   cam.fov=snap?fov:cam.fov+(fov-cam.fov)*(1-exp(-dt*5.7))
   cam.near=.037;cam.updateProjectionMatrix()
  }
  cam.userData.headLens=.765*Math.tan(cam.fov*Math.PI/720)**2
  const auto=.15+.09*near+max(0,elevation-.659)*.461+min(0,elevation)*.51
  // Keep a boot and the whole ball in frame during a cut. Use depth
  // along the viewing axis, as a lateral touch can be under our chin.
  const depth=dx*s+dz*c
  const bottom=atan2(cam.position.y-b.y,max(-.3,depth))-cam.fov*Math.PI/360
  const close=m.owner===p&&b.y<.86
  const pitch=clamp((close?max(auto,min(.857,bottom+.175)):auto)+m.viewTilt,-.72,1.17)
  const roll=(drop?.123:.031)*p.bank+.029*p.bump+.022*p.brace
  this.pitch+=(pitch-this.pitch)*(snap?1:1-exp(-dt*(close&&pitch>this.pitch?16:9)))
  this.roll+=(roll-this.roll)*(snap?1:1-exp(-dt*8))
  const horizontal=cos(this.pitch)
  aim.set(s*horizontal,-sin(this.pitch),c*horizontal).add(cam.position)
  cam.lookAt(aim);cam.rotateZ(this.roll)
  field.aim.copy(aim)
 }
}
