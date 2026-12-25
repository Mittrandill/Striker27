import {clamp} from './data.js'

const {abs,min,max,sin,cos,hypot,exp}=Math

// Resolve acceleration in the previous stride's forward/lateral frame.
// At speed, a change of direction requires a braking step before the cut.
export function drive(p,dx,dz,speed,dt,grip,hero){
 const v=hypot(p.vx,p.vz),d=hypot(dx,dz),desired=d?speed/d:0
 const ax=dx*desired-p.vx,az=dz*desired-p.vz
 const fx=v>.25?p.vx/v:sin(p.face),fz=v>.25?p.vz/v:cos(p.face)
 const along=ax*fx+az*fz,across=ax*fz-az*fx
 const sprint=clamp((v-3)/5,0,1)
 const burst=((p.stats?.pace??60)-60)*.058-( (p.mass??76)-76)*.033
 const limit=along<0?18+burst*.66:(hero?11.6:10.85)+burst
 const lateral=(hero?15:14)-3.2*sprint+((p.stats?.touch??60)-60)*.06
 const demand=hypot(along/limit,across/lateral)
 const scale=min(1,dt*grip*(1-.42*(p.unsteady||0))/max(1e-6,demand))
 p.vx+=ax*scale;p.vz+=az*scale
 const response=1-exp(-dt*12)
 const bank=clamp(across*scale/(dt*lateral),-1,1)*min(1,v/4)
 const brake=clamp(-along*scale/(dt*18),0,1)*min(1,v/4)
 p.bank+=(bank-p.bank)*response
 p.brake+=(brake-p.brake)*response
 p.push=(p.push||0)*(1-response)+clamp(along*scale/(dt*limit),0,1)*response
 p.x=clamp(p.x+dt*p.vx,-33.74,33.74);p.z=clamp(p.z+dt*p.vz,-52.1,52.1)
}

// A player can put a shoulder between the challenger and the ball, but a
// defender arriving from the open side can still play it.
export function shield(m,p){
 if(p.action?.kind==='prepare')return null
 let marker=null,best=p===m.me?2.35:1.49
 const rear=p===m.me?-.1:-.24
 for(const q of m.players){
  if(q.side===p.side||q.stun||!q.j)continue
  const behind=(q.x-p.x)*sin(p.face)+(q.z-p.z)*cos(p.face)
  const gap=hypot(p.x-q.x,p.z-q.z)
  if(behind>rear&&(behind>.07||gap>1.19||p!==m.me))continue
  if(gap<best){marker=q;best=gap}
 }
 return marker
}

export function resetContact(p){
 p.setUntil=-Infinity
 p.brace=p.push=p.unsteady=p.jockey=p.shuffle=0
 p.bump=p.bank=p.brake=p.trap=0
}

export function settleContact(p,dt){
 p.brace*=exp(-dt*8)
 p.bump*=exp(-dt*8)
 p.unsteady*=exp(-dt*5)
 if(p.challenge){
  p.push*=exp(-dt*14);p.bank*=exp(-dt*14);p.brake*=exp(-dt*14)
  p.jockey*=exp(-dt*14)
 }
}

function weight(p,other,nx,nz){
 const planted=1-min(1,hypot(p.vx,p.vz)/7)
 const protect=p.protect===other&&nx*sin(p.face)+nz*cos(p.face)>-.12
 const support=protect?.68:(p.jockey||0)*.26
 const fatigue=p.fatigue||0
 const base=p.job==='cb'?.1:p.job==='dm'||p.job==='st'?.05:0
 const leverage=((p.mass??76)-76)*.008+((p.stats?.strength??60)-60)*.007
 return (1+leverage+base+.24*planted+support+(p.keeper==='hold'?.82:0))
  *(p.stun?.74:1)*(1-.17*fatigue-.31*(p.unsteady||0))
}

// Lean into a moving shoulder, and absorb a hard hit on the outside foot.
// Keep both quantities in the player's frame so mirrored duels look alike.
function lean(p,nx,nz,pressure,dt){
 const side=nz*sin(p.face)-nx*cos(p.face)
 const load=clamp(side*1.45,-1,1)*pressure
 p.brace+=(load-p.brace)*(1-exp(-dt*27))
}
function absorb(p,nx,nz,impact){
 const side=nx*cos(p.face)-nz*sin(p.face)
 p.bump=impact*side
 p.unsteady=max(p.unsteady||0,impact*(.5+.5*abs(side)))
}

export function separate(a,b,m,dt){
 if(a.save||b.save)return
 const dx=a.x-b.x,dz=a.z-b.z
 if(abs(dx)>=.94||abs(dz)>=.94)return
 const low=a.challenge?.slide||b.challenge?.slide
 // Include the keeper's arms and the ball when shielding a clean catch.
 const clearance=a.keeper==='hold'||b.keeper==='hold'?.94:low?.635:.7
 const d=hypot(dx,dz)
 const nx=d>.001?dx/d:1,nz=d>.001?dz/d:0
 const closing=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz
 if(m&&!low&&a.side!==b.side&&a.j&&b.j&&
    (m.owner===a||m.owner===b||!m.owner&&hypot(a.x-m.ball.x,a.z-m.ball.z)<3)){
  const pressure=clamp((.94-d)*4.2,0,1)
  lean(a,nx,nz,pressure,dt)
  lean(b,-nx,-nz,pressure,dt)
 }
 if(d>=clearance)return
 const wa=weight(a,b,nx,nz),wb=weight(b,a,-nx,-nz)
 const share=a.cradle?0:b.cradle?1:wb/(wa+wb),gap=clearance-d
 a.x+=nx*gap*share;a.z+=nz*gap*share
 b.x-=nx*gap*(1-share);b.z-=nz*gap*(1-share)
 if(closing<=0)return
 // Limit lateral friction to a fraction of the normal impulse. Glancing
 // challenges scrub less speed than square shoulder-to-shoulder contact.
 const impulse=closing*(closing>3?1.065:1)
 const slide=(b.vx-a.vx)*nz-(b.vz-a.vz)*nx
 const friction=clamp(slide,-.14*impulse,.14*impulse)
 const x=nx*impulse+nz*friction,z=nz*impulse-nx*friction
 a.vx+=x*share;a.vz+=z*share
 b.vx-=x*(1-share);b.vz-=z*(1-share)
 if(a.side===b.side||closing<1.48)return
 const impact=min(1,closing/7)
 absorb(a,nx,nz,impact*share)
 absorb(b,-nx,-nz,impact*(1-share))
}

// Project just the time needed to put the unloaded boot down. A forceful
// lateral collision can move the hips out of reach of a sprint touch.
// A planted carrier, and a player already shielding, keep the close ball.
export function knockedLoose(p,b,close){
 if(close||p.protect||p.age<.235||abs(p.brace)<.11||p.unsteady<.235||b.y>.39)return false
 const dx=b.x-p.x,dz=b.z-p.z,vx=b.vx-p.vx,vz=b.vz-p.vz
 if((dx*cos(p.face)-dz*sin(p.face))*Math.sign(p.brace)<-.165)return false
 const gap=hypot(dx,dz)
 if(gap<.56||dx*vx+dz*vz<.31||hypot(vx,vz)<1.68)return false
 const step=.086+.12*p.unsteady
 return hypot(dx+vx*step,dz+vz*step)>.946
}

// Use the same reachable area for the approaching step and for control.
// The hips can open to the side, but the heel cannot reach as far back
// as the toe reaches forward. Return seconds until the first contact.
export function trappingStep(p,b){
 const fx=sin(p.face),fz=cos(p.face)
 const dx=b.x-p.x,dz=b.z-p.z
 const x=(dx*fz-dz*fx)/.715,z=(dx*fx+dz*fz-.235)/.635
 const miss=x*x+z*z-1
 if(miss<=0)return 0
 const vx=b.vx-p.vx,vz=b.vz-p.vz
 const u=(vx*fz-vz*fx)/.715,v=(vx*fx+vz*fz)/.635
 const approach=-(x*u+z*v)
 if(approach<=0)return Infinity
 const disc=approach*approach-(u*u+v*v)*miss
 return disc<0?Infinity:miss/(approach+Math.sqrt(disc))
}

export function trappingFoot(p,x,z){
 const across=(x-p.x)*cos(p.face)-(z-p.z)*sin(p.face)
 // Tiny corrections when a pass comes down the middle must not swap
 // both legs just as the support ankle is bearing the player's weight.
 return abs(across)<.075?p.dribbleFoot||-1:Math.sign(across)
}

// A header and a contested jump share one take-off, peak and landing.
// Retain the timeline even when a cross is cleared by the other player.
export function headerJump(p,b,clock){
 const x=p.x-b.x,z=p.z-b.z,u=b.vx-p.vx,v=b.vz-p.vz
 const v2=max(.1,u*u+v*v),closest=clamp((x*u+z*v)/v2,0,.34)
 const miss=hypot(x-u*closest,z-v*closest)
 if(miss>1.03)return
 const strike=max(.025,closest-Math.sqrt(max(0,.16-miss*miss)/v2))
 const y=b.y+b.vy*strike-4.905*strike*strike
 const head=1.71+((p.height??180)-180)*.009
 const spring=((p.stats?.jump??60)-60)*.004
 if(y<1.42||y>head+.8+spring)return
 const rise=clamp(y-head,.02,.59+spring)
 const fall=Math.sqrt(rise/4.905)
 // The planting step uses any spare time before take-off. A late
 // arrival can still contest a low ball, but not reach the highest one.
 const load=max(0,strike-fall)
 const up=min(fall,max(.145,strike-load))
 const lift=min(rise,up*(2.05+spring))
 const rear=p.vx*cos(p.face)-p.vz*sin(p.face)>0?1:-1
 return {start:clock,load,up,lift,fall:Math.sqrt(lift/4.905),height:y,rear}
}

export function headerHeight(jump,clock){
 const t=clock-jump.start-jump.load-jump.up
 const u=t/(t<0?jump.up:jump.fall)
 return jump.lift*max(0,1-u*u)
}

// A difficult reception can spill into space. Estimate the pace relative
// to the foot and how far across the body the ball has to be reached.
export function heavyTouch(p,b,skill,expected,braced){
 const x=b.vx-p.vx,z=b.vz-p.vz,speed=hypot(x,z)
 if(speed<12)return false
 const dx=b.x-p.x,dz=b.z-p.z
 const edge=abs(dx*z-dz*x)/speed
 const open=clamp(-(sin(p.face)*x+cos(p.face)*z)/speed,-1,1)
 const limit=14+skill*11+(expected?3:0)+(braced?4:0)+open*3
 const demand=speed+max(0,edge-.31)*10+max(0,b.y-.32)*3
 if(demand<=limit)return false
 const spill=clamp(.18+(demand-limit)*.018,.18,.46)
 b.vx=p.vx*.47+x*spill+dx*2.4
 b.vz=p.vz*.47+z*spill+dz*2.4
 b.vy=clamp(-b.vy*.27+edge*1.6,.42,2)
 b.dip=0;b.spin*=.42
 return true
}

// A trap takes longer at pace and with a closed body angle. The first few
// steps preserve the incoming direction instead of pinning the ball to a toe.
export function receive(p,b,skill){
 const x=b.vx-p.vx,z=b.vz-p.vz,speed=hypot(x,z)
 const facing=(sin(p.face)*x+cos(p.face)*z)/max(.01,speed)
 const carrying=hypot(p.vx,p.vz)>2&&facing>.42
 const cushion=clamp(.08+speed*.005-(skill*.09)+(carrying?.07:0),.06,.28)
 p.trap=clamp(.06+speed*.0035+(1-skill)*.067+(b.y>.51?.052:0),.075,.24)
 // Cushion the pass in the receiver's moving frame. Scaling world velocity
 // makes a runner overtake the trapped ball and produces a backwards snap.
 b.vx=p.vx+x*cushion;b.vz=p.vz+z*cushion
 b.vy=b.y>.28?min(0,b.vy*.23):0
}
