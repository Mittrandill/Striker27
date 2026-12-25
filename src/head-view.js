import {Vector3} from 'three'
import {clamp} from './data.js'

const {sin,cos,atan2,hypot,exp,min,max}=Math
const aim=new Vector3(),head=new Vector3(),target=new Vector3()
const arc=a=>atan2(sin(a),cos(a))
const halfFar=Math.atan(.662),halfNear=1.014
const tilt=.19

// Resolve a wide first-person view in the existing colour pass. Reserve
// the top half for reading play at eye level. Below it the sampling angle
// opens progressively to show the boots, without zooming the horizon.
export const headProjection=`
 uniform vec3 headGate;
 vec2 headSample(vec2 p,float halfFov){
  float closeUp=clamp((halfFov-${halfFar})/(${halfNear}-${halfFar}),0.,1.);
  float down=-p.y;
  float low=atan(.662*down);
  float wide=${halfNear}*(down+.38*(sqrt(down*down+.16)-1.077033));
  float theta=mix(low,wide,closeUp)-${tilt}*closeUp;
  float width=mix(.662*cos(low),.716+.246*(down+.50)*(down+.50),closeUp);
  float focus=1./cos(theta);
  float scale=width*focus*headGate.x;
  float u=p.x*scale*inversesqrt(1.+max(0.,scale*scale-1.)*p.x*p.x);
  return .5+.5*vec2(u,-sin(theta)*focus*headGate.y-headGate.z);
 }
`

// Inverse of headSample for the ball and selected pass receiver. Return
// screen fractions from the top left, including points past each edge.
export function headScreen(cam,point,out){
 out.copy(point).applyMatrix4(cam.matrixWorldInverse)
 const gate=cam.userData.headGate
 const near=(cam.userData.headLens-halfFar)/(halfNear-halfFar)
 const angle=atan2(-out.y,-out.z),theta=angle+tilt*near
 let lo=-1.08,hi=1.08
 for(let i=0;i<12;i++){
  const y=(lo+hi)*.5
  const low=Math.atan(.662*y)
  const wide=halfNear*(y+.38*(Math.sqrt(y*y+.16)-1.077033))
  if(low+(wide-low)*near<theta)lo=y
  else hi=y
 }
 const y=(lo+hi)*.5
 const width=.662/Math.sqrt(1+.662*.662*y*y)*(1-near)+(.716+.246*(y+.5)**2)*near
 const scale=width*gate.x/max(.001,cos(angle))
 const u=out.x*gate.x/(cam.aspect*max(.001,-out.z))
 const x=u/Math.sqrt(max(.0001,scale*scale-max(0,scale*scale-1)*u*u))
 return out.set(.5+.5*x,.5+.5*y,-out.z)
}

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
 m.recenter=false
 if(index===2){
  m.viewYaw=m.me.face
  m.manualUntil=m.clock+.48
  m.viewTilt=0
 }
}
export function lookAround(m,dx,dy){
 if(m.cam!==2||m.celebrate>0)return
 m.recenter=false
 m.viewYaw=arc(m.viewYaw-dx*.0057)
 m.viewTilt=clamp(m.viewTilt+dy*.0039,-.65,.65)
 m.manualUntil=m.clock+2.5
}
export function faceBall(m){
 if(m.cam!==2||m.celebrate>0||m.over)return
 m.recenter=true
 m.manualUntil=m.clock
}
export function trackPlay(m,dt){
 if(m.cam!==2||m.celebrate>0||m.over||m.clock<m.manualUntil)return
 const p=m.me,k=m.keys
 m.viewTilt*=exp(-dt*(m.recenter?12:3.5))
 if(m.recenter){
  const dx=m.ball.x-p.x,dz=m.ball.z-p.z
  const turn=arc((m.owner===p||hypot(dx,dz)<.45?p.face:atan2(dx,dz))-m.viewYaw)
  m.viewYaw=arc(m.viewYaw+clamp(turn*(1-exp(-dt*11)),-6*dt,6*dt))
  if(Math.abs(turn)<.02&&Math.abs(m.viewTilt)<.03)m.recenter=false
  return
 }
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
  this.gate=new Vector3()
  this.pitch=0
  this.roll=0
 }
 leave(){
  if(!this.active)return false
  const cam=this.cam
  cam.userData.headLens=0
  delete cam.userData.headGate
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
  const y=clamp(head.y+.094*height,.33,2.61)
  // Dampen only motion relative to the moving pelvis. A low frame
  // rate should never cause the camera to lag behind the character.
  const x=clamp(head.x-p.x,-.248,.248),z=clamp(head.z-p.z,-.248,.248)
  const anchor=1.66*height
  const lift=y-anchor
  const steady=anchor+lift*(.32+.6*clamp((Math.abs(lift)-.08)*4,0,1))
  // Read contact slightly ahead of time so the camera leans away from
  // the opposing shoulder instead of entering the other player's hair.
  let pressure=0,side=0
  for(const q of m.players){
   if(q===p)continue
   const dx=q.x-p.x,dz=q.z-p.z
   if(dx*dx+dz*dz>4)continue
   const ahead=(dx+.055*(q.vx-p.vx))*s+(dz+.055*(q.vz-p.vz))*c
   const across=dz*s-dx*c
   const amount=clamp((1.52-ahead)*1.17,0,1)*clamp(ahead*3,0,1)*clamp(1.18-Math.abs(across)*1.78,0,1)
   if(amount>pressure){pressure=amount;side=clamp(across*4,-1,1)}
  }
  // Lean into the first few running touches. At eye height the lifting
  // knee otherwise passes directly between the viewer and the ball.
  const close=m.owner===p&&b.y<.86
  const drive=close?clamp((p.vx*s+p.vz*c)*.78,0,1)*(1-pressure):0
  const lean=.134-.132*pressure+.087*drive,follow=.79-.53*pressure
  const shift=side*pressure*.157
  target.set(x*follow+s*lean+c*shift,drop?y:steady+.078*pressure,z*follow+c*lean-s*shift)
  this.origin.lerp(target,snap?1:1-exp(-dt*(drop?20:14)))
  cam.position.copy(this.origin);cam.position.x+=p.x;cam.position.z+=p.z
  const dx=b.x-cam.position.x,dz=b.z-cam.position.z
  const range=hypot(dx,dz),elevation=atan2(cam.position.y-b.y,max(.14,range))
  const down=close?1:clamp((elevation-.24)/.78,0,1)
  const near=down*down*(3-2*down)
  if(snap)this.focus=near
  // A pass arriving at speed needs the near field sooner than a ball
  // rolling away needs to release it. Keep pitch and lens on one clock.
  this.focus+=(near-this.focus)*(1-exp(-dt*(near>this.focus?17:4.4)))
  const half=halfFar+(halfNear-halfFar)*this.focus
  const fov=half*360/Math.PI
  if(Math.abs(cam.fov-fov)>.008||cam.near!==.037||this.aspect!==cam.aspect||cam.projectionMatrix.elements[9]!==this.gate.z||snap){
   this.aspect=cam.aspect
   cam.fov=fov
   cam.near=.037
   // An off-centre frustum puts more source pixels on distant faces
   // and the goal mouth. Keep the depth buffer and culling in sync.
   const top=Math.tan(half+this.focus*tilt),base=Math.tan(half-this.focus*tilt)
   const width=.662+.461*this.focus
   const w=width*cam.aspect*cam.near
   cam.projectionMatrix.makePerspective(-w,w,top*cam.near,-base*cam.near,cam.near,cam.far)
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
   this.gate.set(1/width,2/(top+base),(top-base)/(top+base))
   cam.userData.headGate=this.gate
  }
  cam.userData.headLens=cam.fov*Math.PI/360
  // Keep a boot and the whole ball in frame during a cut. Use depth
  // along the viewing axis, as a lateral touch can be under our chin.
  const depth=dx*s+dz*c
  const bottom=atan2(cam.position.y-b.y,max(-.3,depth))-half
  const auto=.14+.47*this.focus
  const liftBall=min(0,elevation)*.77*clamp(depth/max(.25,range)*1.4,0,1)
  const offset=clamp((close?clamp(bottom+.19-auto,0,.16):liftBall)+m.viewTilt,-1.22,.71)
  const roll=(drop?.076:.011)*p.bank+.016*p.bump+.009*p.brace
  if(snap)this.offset=offset
  this.offset+=(offset-this.offset)*(1-exp(-dt*(close?14:10)))
  this.pitch=clamp(auto+this.offset,-1.08,1.82-half)
  this.roll+=(roll-this.roll)*(snap?1:1-exp(-dt*8))
  const axis=this.pitch+tilt*this.focus
  const horizontal=cos(axis)
  aim.set(s*horizontal,-sin(axis),c*horizontal).add(cam.position)
  cam.lookAt(aim);cam.rotateZ(this.roll)
  field.aim.copy(aim)
 }
}
