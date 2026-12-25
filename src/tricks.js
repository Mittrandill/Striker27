import {clamp} from './data.js'

const {sin,cos,hypot,PI,min,max,abs,sign}=Math
const pulse=t=>sin(PI*clamp(t,0,1))
function ease(t){t=clamp(t,0,1);return t*t*(3-2*t)}
const times={body:.5,fake:.49,roll:.51,drag:.51,step:.56,heel:.46,spin:.815,elastic:.535,switch:.555,vcut:.581}
export const trickNames={body:'Vücut çalımı',fake:'Şut aldatması',roll:'Tabanla çekme',drag:'Geri çekme',
 step:'Makas',heel:'Topuk dokunuşu',spin:'Rulet',elastic:'Elastiko',switch:'Çift iç',vcut:'V dönüşü'}

// One timeline feeds locomotion, ball control and pose. Side is in
// footballer space, so the same gesture works from either touchline.
export function beginTrick(m,p,kind,side,extra={}){
 const timing=clamp(1+(60-p.stats.touch)*.004+(p.fatigue||0)*.08,.907,1.14)
 const face=extra.face??p.face,dir=sign(side)||p.foot
 const action={kind,side:dir,start:m.clock,duration:times[kind]*timing,face,
  speed:hypot(p.vx,p.vz),foot:p.dribbleFoot,ai:p!==m.me}
 p.trick=action
 p.action=null
 p.protect=null
 p.trap=0
 m.lastSkill={...action,p,x:p.x,z:p.z}
 return action
}

export function localSide(p,aim){
 return sign(aim.x*cos(p.face)-aim.z*sin(p.face))||p.foot
}

// A lone tap is a contextual move on both keyboard and touch. Scan for
// the defender and space to take the exit, never teleport through contact.
export function automaticTrick(m){
 const p=m.me,v=m.input(),x=sin(p.face),z=cos(p.face)
 const along=x*v.x+z*v.z,lateral=z*v.x-x*v.z
 let gap=3.52,mark
 for(const q of m.players){
  if(q.side===p.side||q.stun||!q.j)continue
  const d=hypot(p.x-q.x,p.z-q.z)
  if(d<gap){gap=d;mark=q}
 }
 const across=mark?(mark.x-p.x)*z-(mark.z-p.z)*x:0
 const front=mark?(mark.x-p.x)*x+(mark.z-p.z)*z:0
 const side=abs(lateral)>.36?sign(lateral):-sign(across)||p.foot
 const fast=hypot(p.vx,p.vz)>4.1
 const kind=along<-.66?'drag':mark&&front<.51&&gap<1.85?'spin':
  mark&&gap<2.2?'switch':abs(lateral)>.56?(fast?'body':'roll'):fast?'step':mark?'elastic':'body'
 m.dribble(kind,side)
}

// Local offsets are from the pelvis projection, in metres. Use a
// weighted velocity target rather than moving the ball onto a spline.
export function trickAt(p,clock){
 const a=p.trick
 if(!a)return null
 const t=(clock-a.start)/a.duration
 if(t<0||t>=1)return null
 const k=a.side,kind=a.kind
 const blend=ease(t*6)*(1-ease((t-.76)/.24))
 const cut=ease((t-.28)/.36),peak=pulse(t)
 let side=0,forward=.42,lean=0,yaw=0,boot=k,pass=0,lift=0
 let across=0,run=0,auto=true
 switch(kind){
  case 'body':
  case 'fake':{
   const fake=kind==='fake'
   lean=-pulse(t/.53)+.86*pulse((t-.36)/.64)
   side=-.08+cut*.47
   forward=(fake?.35:.47)+.09*cut
   boot=fake?-k:k
   pass=fake?pulse(t/.69):.64*pulse((t-.29)/.63)
   auto=false
   break
  }
  case 'step':
   side=.054+.34*cut
   lean=-pulse(t/.56)+.84*pulse((t-.4)/.61)
   forward=.43+.13*cut
   boot=-k;lift=pulse(t/.614);pass=peak
   across=3.95*cut;run=clamp(a.speed*.88,1.46,5.43)*(1-.26*cut)
   break
  case 'roll':
   side=-.22+.68*ease(t/.8)
   lean=-.39+.87*cut;forward=.372-.092*peak
   boot=k;pass=pulse(t/.88);lift=pass
   across=3.29;run=.23
   break
  case 'drag':
   side=.16;forward=.44-.53*ease(t/.56)+.31*ease((t-.54)/.46)
   lean=.31*peak;boot=k;lift=pulse(t/.65);pass=peak
   run=-3.85;break
  case 'heel':
   side=.16-.31*ease(t/.41)+.28*ease((t-.46)/.49)
   forward=.36-.19*pulse(t/.51)+.36*ease((t-.31)/.42)
   boot=t<.37?k:-k;pass=pulse((t<.37?t/.37:(t-.37)/.56))
   lean=.49*sin(2*PI*t);run=1.27+5.36*ease((t-.23)/.24);break
  case 'spin':
   yaw=-k*2*PI*ease((t-.04)/.92)
   side=.132+.35*peak
   forward=.397-.511*peak+.193*cut
   lean=.62*peak;boot=t<.49?k:-k
   pass=pulse((t<.49?t/.49:(t-.49)/.49));lift=pass
   across=2.82*peak;run=1.24+3.42*ease((t-.48)/.44)
   break
  case 'elastic':
   side=-.407*pulse(t/.6)+.49*ease((t-.37)/.4)
   forward=.364+.173*cut
   lean=-.88*pulse(t/.51)+.86*pulse((t-.36)/.64)
   boot=-k;pass=peak;across=-1.2+5.16*cut;run=1.9+1.35*cut
   break
  case 'switch':
   side=-.278+.674*ease((t-.16)/.4)
   forward=.38+.12*cut
   lean=.74*peak;boot=t<.405?-k:k
   pass=pulse(t<.405?t/.405:(t-.405)/.595)
   across=2.54+1.4*cut;run=1.45+1.08*cut
   break
  case 'vcut':
   forward=.48-.46*pulse(t/.85)+.087*cut
   side=-.155+.596*cut;lean=peak*.73
   boot=-k;lift=pulse(t/.58);pass=peak
   across=3.7*cut;run=-1.81+5.29*cut
 }
 const s=sin(a.face),c=cos(a.face)
 return {kind,k,t,blend,lean:lean*k,side:side*k,forward,boot,pass,lift,yaw,auto,
  dx:s*run+c*across*k,dz:c*run-s*across*k,s,c}
}

export function advanceTricks(m){
 for(const p of m.players){
  const a=p.trick
  if(!a)continue
  if(p!==m.owner||p.stun||m.dead||m.foul||m.celebrate>0||p.challenge||p.action?.kind==='prepare'){
   p.trick=null
   continue
  }
  const t=(m.clock-a.start)/a.duration
  if(t>.47)p.dribbleFoot=a.side
  if(t>=1){
   // Finish the first full stride on the exit side. Turning back up
   // the pitch must not pull the ball across the defender's boots.
   p.outsideUntil=p.stride+1
   p.trick=null
  }
 }
}

export function driveTrick(m,p,dt,input,speed){
 const v=trickAt(p,m.clock)
 if(!v)return false
 const facing={x:p.x+v.s,z:p.z+v.c}
 if(v.auto){
  const pace=hypot(v.dx,v.dz)
  m.move(p,v.dx,v.dz,pace*(1+(p.stats.touch-60)*.005),dt,facing)
 }else{
  const exit=ease((v.t-.15)/.31)*(1-ease((v.t-.78)/.22))
  const moving=hypot(input.x,input.z)
  const cut=v.k*(moving?.65:.83)*exit
  const dx=input.x+v.c*cut,dz=input.z-v.s*cut
  m.move(p,dx,dz,moving?speed*(v.kind==='fake'?.81:1):3.4*exit,dt,facing)
 }
 return true
}
