import {clamp} from './data.js'
import {distance,laneRisk,flight} from './football.js'

const {abs,max,min,sign,hypot}=Math

const smooth=x=>{const u=clamp(x,0,1);return u*u*(3-2*u)}
const mix=(a,b,f)=>a+(b-a)*f

// Forecast only the last few metres with the same bounce, spin and drag as
// the live ball. Once a foot leaves the turf the keeper cannot retarget.
function commit(m,p,t){
 const shot={...m.ball},dir=p.dir
 const contact=clamp(t*1.022,.19,.36)
 flight(shot,contact)
 const dx=shot.x-p.x,width=abs(dx),height=shot.y
 if(abs(shot.x)>4.48||height>2.89||shot.vz*dir>=0)return
 const jump=width<.62&&height>1.91
 if(!jump&&width<(height<.67?.52:.74))return
 const side=jump?0:sign(dx),lift=clamp((height-.23)/1.92,0,1)
 const hip=jump?.83+clamp(height-1.94,.08,.49):.31+.86*lift
 const angle=jump?0:clamp(Math.acos(clamp((height-hip)/1.19,-1,1)),.73,1.51)
 const reach=jump?0:Math.sin(angle)*1.03
 const push=contact-.065
 const grip=m.pitch.traction
 const travel=jump?0:clamp(width-reach,.12,push*(4.64+clamp(side*p.vx,-2,1)*.54)*Math.sqrt(grip))
 const land=contact+(jump?.31:.18+.24*lift)
 const duration=land+(jump?.23:.69)
 p.save={origin:p.x,line:p.z,start:m.clock,side,contact,land,duration,hip,angle,travel,
  slide:min(.56,travel*.46)/grip,
  target:jump?dx:side*clamp(width-travel,.51,reach+.04),height:clamp(height,.16,2.58)}
 p.keeper='saving'
 m.act(p,jump?'leap':height<.97?'diveLow':'diveHigh',duration)
}

// The collision envelope, held ball and skeleton all sample this one path.
// x,z are the pelvis projection. The hands extend independently of the hip.
export function advanceSave(m,p,dt){
 const s=p.save,t=m.clock-s.start
 const {contact,land,duration,side}=s
 const load=smooth(t/.083)*(1-smooth((t-.083)/.11))
 const extend=smooth((t-.044)/(contact-.044))
 const fall=clamp((t-contact)/(land-contact),0,1)
 const settle=smooth((t-land)/.14)
 const rise=smooth((t-land-(side?.17:.04))/(duration-land-(side?.17:.04)))
 const tuck=smooth((t-contact-.035)/(land-contact+.1))
 const push=clamp((t-.053)/(contact-.053),0,1)
 const slide=clamp((t-contact)/(land+.13-contact),0,1)
 const distance=s.travel*push*push*(1.72-.72*push)+s.slide*slide*(2-slide)
 const x=s.origin+side*distance,z=s.line+p.dir*(side?.16:.055)*extend
 p.vx=(x-p.x)/dt;p.vz=(z-p.z)/dt;p.x=x;p.z=z
 p.face=p.dir===1?0:Math.PI
 s.load=load;s.extend=extend;s.rise=rise;s.tuck=tuck
 s.roll=mix(s.angle,side?1.53:0,smooth(fall))*extend*(1-rise)
 const contactHip=mix(.83,s.hip,extend)-.11*load
 s.y=mix(mix(contactHip,side?.176:.69,fall*fall),.83,rise)
 const reach=extend*(1-tuck)
 s.handX=s.target*reach+side*.35*tuck*(1-rise)
 s.handY=mix(s.y+.32,s.height,reach)
 if(side)s.handY-=.29*tuck*(1-rise)
 s.handZ=.37+.09*extend-.13*settle+.04*rise
 if(t>=duration){
  p.save=null;p.vx=p.vz=0
  if(m.owner===p){p.age=0;p.catchHeight=1.15;p.gather=null}
  else p.keeper='ready'
 }
}

// Is a teammate between the carrier and either post? A trailing defender
// cannot cover the shot even when closer to the striker than the keeper.
function isolated(m,p,depth){
 const b=m.ball
 for(const q of m.players){
  if(q.side!==p.side||!q.j||q.stun||q.challenge?.slide)continue
  const ahead=(b.z-q.z)*p.dir
  if(ahead<=.08||ahead>=depth)continue
  const u=ahead/depth
  if(abs(q.x-b.x*(1-u))<1.22+3.66*u)return false
 }
 return true
}

// Advance on the line between the goal and the runner's next touch. Once
// set, hold the angle until a long touch makes the ball playable.
function closeAngle(m,p,depth,dist){
 const b=m.ball,q=m.owner,dir=p.dir
 const approach=clamp(-q.vz*dir,0,8)
 const step=clamp((dist-1.7)/15,0,.27)
 const nextX=b.x+q.vx*step,nextDepth=max(.5,depth-approach*step)
 const exposed=(b.z-q.z)*dir<-.57&&b.y<.6
 const commit=dist<1.94||exposed&&dist<3.28
 const current=52.5+p.z*dir
 const advance=clamp(depth*.48+1.32,3,10.2)
 const stand=clamp(max(current,min(advance,depth-2.05)),.7,10.2)
 const line=commit?clamp(depth-.38,.55,10.9):stand
 const x=commit?b.x:nextX*min(.97,line/nextDepth)
 p.keeper='rush'
 if(commit&&b.y<.75&&!p.action)m.act(p,'smother',.54)
 return {x:clamp(x,-9.6,9.6),z:dir*(line-52.5),pace:commit?6.55:5.65}
}

export function keeperPlan(m,p){
 const b=m.ball,dir=p.dir,depth=52.5+b.z*dir,dist=distance(p,b)
 const danger=clamp((22-depth)/16,0,1)
 // Close down a central attacker, but keep the near post protected
 // against a cutback from the byline.
 const wide=smooth((abs(b.x)-6)/9)*danger
 let x=clamp(b.x*(.17+.21*danger),-3.08,3.08)
 let z=dir*mix(-51.2+danger*2.17,-51.71,wide),pace=4.45
 if(m.owner===p){
  if(p.age>.48&&!p.action&&p.keeper==='hold')m.act(p,'distribute',.61)
  if(p.age>(p.keeper==='hold'?1.08:.67)){
   let target=null,best=-Infinity
   for(const q of m.players){
    if(q.side!==p.side||!q.j||distance(q,p)>46)continue
    const score=-laneRisk(m.players,p,q)*24-distance(p,q)*.24+(q.z-p.z)*dir*.17
    if(score>best){best=score;target=q}
   }
   m.pass(p,target||m.players[p.side*11+2],p.keeper==='hold'?'roll':'short')
  }
  return {x:p.x,z:p.z,pace:0}
 }
 const runner=m.owner
 if(!p.side&&runner?.side===1&&m.keys.through&&depth>0&&depth<29){
  p.keeper='rush'
  if(dist<2.1&&b.y<.75&&!p.action)m.act(p,'smother',.54)
  return {x:clamp(b.x+runner.vx*.15,-14,14),z:dir*(clamp(depth-.65,.55,15.7)-52.5),pace:6.15}
 }
 if(runner?.j&&runner.side!==p.side&&depth>.1&&depth<(p.keeper==='rush'?24:21.5)&&
    abs(b.x)<min(13,3.45+depth*.7)&&runner.vz*dir<1.55&&isolated(m,p,depth)){
  return closeAngle(m,p,depth,dist)
 }
 const close=depth<12&&abs(b.x)<min(12,3.8+depth*.81)
 const cross=!m.owner&&m.receiver&&m.target?.mode==='cross'
 p.keeper=depth<27?'ready':'idle'
 const towardsGoal=!m.owner&&m.last?.side!==p.side&&b.vz*dir<-.5&&depth<26
 const goalTime=towardsGoal?-depth/(dir*b.vz):Infinity
 const curlingIn=goalTime<.86&&abs(b.x+goalTime*(b.vx-.5*b.spin*b.vz*goalTime))<3.84
 if(towardsGoal&&(m.shot||curlingIn)){
  const t=(p.z+p.dir*.56-b.z)/b.vz
  const lateral=b.x+t*b.vx-.5*b.spin*b.vz*t*t
  z=p.z
  if(m.flightTime<.159){
   x=p.x;pace=0
  }else if(p.z*dir> -51.5&&(t<0||b.y+b.vy*t-4.905*t*t>2.52)){
   // Get back under a lob while it is still in flight. Diving commits
   // the player to the original path, so leave the ground only on descent.
   x=clamp(b.x+b.vx*goalTime,-3.25,3.25)
   z=-51.95*dir;pace=4.8
  }else{
   x=clamp(lateral*.71,-2.72,2.72);pace=2.34
   if(t>.042&&t<.356&&!p.action)commit(m,p,t)
  }
 }else if(cross&&depth<9&&abs(b.x)<7&&b.vy<0){
  p.keeper='claim';x=clamp(b.x+b.vx*.17,-5,5);z=clamp(b.z,-51,51);pace=5.9
  if(dist<2.7&&b.y>1.65&&!p.action)m.act(p,'leap',.59)
 }else if(close&&!m.owner&&!cross){
  p.keeper='rush'
  // Lead a live rebound instead of stepping back toward the centre while
  // the loose ball is already travelling across the six-yard box.
  const lead=!m.owner&&m.rebound?clamp(dist/8,.12,.32):0
  const ballX=b.x+b.vx*lead,ballDepth=52.5+(b.z+b.vz*lead)*dir
  x=clamp(ballX*(lead?.94:.78),-5.8,5.8)
  z=dir*(-52.5+clamp(ballDepth-.8,1,6.48));pace=6.38
  if(dist<2.26&&b.y<.8&&!p.action)m.act(p,'smother',.56)
 }
 return {x,z,pace}
}

export function catchBall(m,p){
 const height=m.ball.y
 p.gather={x:clamp(m.ball.x-p.x,-.62,.62),forward:clamp((m.ball.z-p.z)*p.dir,.23,.75)}
 m.impact('block','glove',hypot(m.ball.vx,m.ball.vz,m.ball.vy)/23)
 m.take(p)
 p.keeper='hold'
 p.catchHeight=clamp(height,.18,1.99)
 p.face=p.dir<0?Math.PI:0
 if(!p.save)m.act(p,height>1.74?'highCatch':height<.71?'scoop':'catch',.46)
 m.notify('nearMiss')
}

export function holdBall(m,p){
 const b=m.ball
 if(p.save){
  const s=p.save
  b.x=p.x+s.handX;b.y=s.handY;b.z=p.z+p.dir*s.handZ
  b.vx=b.vz=b.vy=0
  return
 }
 // Draw the ball in from the actual glove contact. A low scoop needs
 // more time to straighten up than a catch at chest height.
 const take=smooth(p.age/(p.catchHeight<.72?.52:.36)),roll=smooth((p.age-.63)/.45)
 b.x=p.x+(p.gather?.x??0)*(1-take)
 b.z=p.z+p.dir*(mix(p.gather?.forward??.38,.38,take)+.17*roll)
 b.y=mix(p.catchHeight,1.18,take)-.64*roll
 b.vx=b.vz=b.vy=0
}

export function keeperContact(p,b){
 const dx=b.x-p.x,dz=b.z-p.z
 const forward=dz*p.dir
 if(b.z*p.dir> -36||abs(b.x)>20.16||forward<-.17)return false
 if(p.save){
  const s=p.save
  if(hypot(dx-s.handX,b.y-s.handY,forward-s.handZ)<.285)return true
  // A shot can also strike the torso between the hip and shoulder.
  const x=s.side*Math.sin(s.roll),y=Math.cos(s.roll)
  const u=clamp(x*dx+y*(b.y-s.y),0,.61)
  return hypot(dx-x*u,b.y-s.y-y*u,forward-.09)<.335
 }
 if(b.y>(p.action?.kind==='leap'?2.47:2.01))return false
 const rush=p.keeper==='rush'
 return hypot(dx,forward-.32)<(rush?.79:b.y>1.7?.52:.61)
}
