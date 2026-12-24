import {clamp} from './data.js'
import {forecast} from './climate.js'

const {abs,max,min,hypot,sign,sin,cos,exp}=Math

// Metres and seconds. Sample conditions at kick-off so weather rendering
// cannot change the result of a simulation or a keeper's forecast.
export function pitchConditions(c){
 const {rain,snow,wind,day}=forecast(c)
 const breeze=max(0,wind-.3),angle=day*1.91+.51
 return {
  traction:1-.105*rain-.23*snow,roll:1-.18*rain+.64*snow,
  bounce:1-.17*rain-.39*snow,skid:.93+.043*rain-.13*snow,
  windX:cos(angle)*breeze*1.58,windZ:sin(angle)*breeze*1.58
 }
}

// Resolve the velocity in the moving contact frame. A grazing deflection
// keeps most of the tangential component, a square block comes back out.
export function deflect(b,p,hand){
 const dx=b.x-p.x,dz=b.z-p.z,dir=p.dir
 const speed=hypot(b.vx,b.vz)
 const vx=b.vx-p.vx,vz=b.vz-p.vz
 let nx=dx,nz=dz
 if(hand){
  // Outstretched wrists send the ball wide. A reflex save against the
  // body absorbs more pace but often leaves the rebound in the box.
  const side=p.save?.side||sign(dx)||sign(b.x)||1
  nx=side*(.13+.33*clamp(abs(dx),0,1));nz=dir
 }
 const len=hypot(nx,nz)
 if(len<.01||nx*vx+nz*vz>=0){
  const d=max(.01,hypot(vx,vz))
  nx=-vx/d;nz=-vz/d
 }else{nx/=len;nz/=len}
 const toward=min(0,nx*vx+nz*vz)
 const tangent=hand?.43:.69,bounce=hand?.34:.38
 let x=p.vx+tangent*vx-(tangent+bounce)*toward*nx
 let z=p.vz+tangent*vz-(tangent+bounce)*toward*nz
 if(hand&&z*dir<speed*.12)z=dir*speed*.12
 const cap=min(1,speed*(hand?.48:.8)/max(.01,hypot(x,z)))
 b.vx=x*cap;b.vz=z*cap
 b.rollSpeed=hypot(b.vx,b.vz)*.23
 b.vy=clamp(-b.vy*.26+abs(toward)*(hand?.093:.052),.4,4.6)
 b.spin=clamp(b.spin*.35+(nx*vz-nz*vx)*.017,-.51,.51)
 b.dip=0
}

// The ball and the net share the contact time and the speed normal to the
// impacted panel. The rebound is damped to keep the ball inside the goal.
export function netContact(m,dt){
 const b=m.ball,s=m.goalSide?1:-1
 const depth=b.z*s-52.5
 if(depth<0)return
 const back=1.91-b.y*.056,roof=2.32-depth*.108
 function hit(panel,speed){
  if(speed<.65)return
  b.rollSpeed=0
  m.netImpact={panel,x:b.x,y:b.y,z:b.z,side:s,time:m.clock,force:clamp(speed/24,.13,1)}
 }
 if(depth>back&&b.vz*s>0){
  hit('back',b.vz*s)
  b.z=s*(52.5+back);b.vz*=-.135;b.vx*=.54;b.vy*=.36
 }
 if(abs(b.x)>3.54&&b.vx*b.x>0){
  hit('side',abs(b.vx))
  b.x=sign(b.x)*3.54;b.vx*=-.19;b.vz*=.61;b.vy*=.54
 }
 if(b.y>roof&&b.vy>0){
  hit('roof',b.vy)
  b.y=roof;b.vy*=-.18;b.vz*=.58
 }
 const drag=exp(-dt*1.12)
 b.vx*=drag;b.vz*=drag
}
