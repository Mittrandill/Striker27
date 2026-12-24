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
 const limit=along<0?18:hero?11.6:10.85
 const lateral=(hero?15:14)-3.2*sprint
 const demand=hypot(along/limit,across/lateral)
 const scale=min(1,dt*grip/max(1e-6,demand))
 p.vx+=ax*scale;p.vz+=az*scale
 const response=1-exp(-dt*12)
 const bank=clamp(across*scale/(dt*lateral),-1,1)*min(1,v/4)
 const brake=clamp(-along*scale/(dt*18),0,1)*min(1,v/4)
 p.bank+=(bank-p.bank)*response
 p.brake+=(brake-p.brake)*response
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
  if(behind>rear)continue
  const gap=hypot(p.x-q.x,p.z-q.z)
  if(gap<best){marker=q;best=gap}
 }
 return marker
}

function weight(p,other,nx,nz){
 const planted=1-min(1,hypot(p.vx,p.vz)/7)
 const protect=p.protect===other&&nx*sin(p.face)+nz*cos(p.face)>.1
 return (1+.24*planted+(protect?.58:0)+(p.keeper==='hold'?.82:0))*(p.stun?.74:1)
}

export function separate(a,b){
 if(a.save||b.save||a.challenge?.slide||b.challenge?.slide)return
 const dx=a.x-b.x,dz=a.z-b.z
 if(abs(dx)>=.94||abs(dz)>=.94)return
 // Include the keeper's arms and the ball when shielding a clean catch.
 const clearance=a.keeper==='hold'||b.keeper==='hold'?.94:.7
 const d=hypot(dx,dz)
 if(d>=clearance)return
 const nx=d>.001?dx/d:1,nz=d>.001?dz/d:0
 const wa=weight(a,b,nx,nz),wb=weight(b,a,-nx,-nz)
 const share=a.cradle?0:b.cradle?1:wb/(wa+wb),gap=clearance-d
 a.x+=nx*gap*share;a.z+=nz*gap*share
 b.x-=nx*gap*(1-share);b.z-=nz*gap*(1-share)
 const closing=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz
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
 a.bump=impact*share*(nx*cos(a.face)-nz*sin(a.face))
 b.bump=-impact*(1-share)*(nx*cos(b.face)-nz*sin(b.face))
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
