import {clamp} from './data.js'
import {distance,laneRisk,flight} from './football.js'
import {line} from './officials.js'

const {abs,max,min,sign,hypot}=Math

const smooth=x=>{const u=clamp(x,0,1);return u*u*(3-2*u)}
const mix=(a,b,f)=>a+(b-a)*f

// Forecast only the last few metres with the same bounce, spin and drag as
// the live ball. Once a foot leaves the turf the keeper cannot retarget.
export function commit(m,p,t){
 const shot={...m.ball},dir=p.dir
 // Close to the striker there isn't time for a full dive. Drop the
 // inside knee and spread one boot towards a low shot from the set step.
 if(t<.17&&m.shot&&52.5+p.z*dir>3.4){
  const probe={...shot}
  flight(probe,t)
  const dx=probe.x-p.x
  if(probe.y<1.02&&abs(dx)>.33&&abs(dx)<1.11&&probe.vz*dir<0){
   const duration=.71
   p.save={split:true,side:sign(dx),start:m.clock,origin:p.x,line:p.z,
    contact:clamp(t+.014,.145,.219),duration,roll:0}
   p.keeper='saving'
   m.act(p,'spreadSave',duration)
   return
  }
 }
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
 // A wrong-footed keeper must plant before pushing. A late dive cannot
 // borrow the travel of a full wind-up on a close-range drive.
 const reaction=clamp(((p.stats?.reflex??65)-65)*.002,-.027,.024)
 const budget=max(0,min(push,t-.052)+reaction)
 const travel=jump?0:clamp(width-reach,.08,budget*(4.07+clamp(side*p.vx,-2.6,1)*.46)*Math.sqrt(grip))
 const land=contact+(jump?.31:.18+.24*lift)
 const duration=land+(jump?.23:.72)
 p.save={origin:p.x,line:p.z,start:m.clock,side,contact,land,duration,hip,angle,travel,
  slide:min(.56,travel*.46)/grip,
  target:jump?dx:side*clamp(width-travel,.51,reach+.04),height:clamp(height,.16,2.58)}
 p.keeper='saving'
 m.act(p,jump?'leap':height<.97?'diveLow':'diveHigh',duration)
}

function spread(m,p,dt,s,t){
 const rise=smooth((t-.315)/(s.duration-.315))
 const extend=smooth(t/s.contact)*(1-rise)
 s.extend=extend;s.rise=rise
 s.y=.819-.348*extend
 s.bootX=s.side*(.19+.554*extend)
 s.bootY=.109+.064*extend;s.bootZ=.084+.194*extend
 s.handX=s.side*(.33+.36*extend)
 s.handY=1.06-.44*extend;s.handZ=.31+.117*extend
 const x=s.origin+s.side*.103*extend,z=s.line+p.dir*.119*extend
 p.vx=(x-p.x)/dt;p.vz=(z-p.z)/dt;p.x=x;p.z=z
 p.face=p.dir===1?0:Math.PI
 if(t>=s.duration){
  p.save=null;p.keeper='ready';p.vx=p.vz=0
 }
}

// The collision envelope, held ball and skeleton all sample this one path.
// x,z are the pelvis projection. The hands extend independently of the hip.
export function advanceSave(m,p,dt){
 const s=p.save,t=m.clock-s.start
 if(s.split)return spread(m,p,dt,s,t)
 const {contact,land,duration,side}=s
 const load=smooth(t/.083)*(1-smooth((t-.083)/.11))
 const extend=smooth((t-.044)/(contact-.044))
 const fall=clamp((t-contact)/(land-contact),0,1)
 const settle=smooth((t-land)/.14)
 const rest=side?(m.owner===p?.21:.13):.04
 const rise=smooth((t-land-rest)/(duration-land-rest))
 const tuck=smooth((t-contact-.035)/(land-contact+.1))
 const push=clamp((t-.053)/(contact-.053),0,1)
 const slide=clamp((t-contact)/(land+.13-contact),0,1)
 const distance=s.travel*push*push*(1.72-.72*push)+s.slide*slide*(2-slide)
 const x=s.origin+side*distance,z=s.line+p.dir*(side?.16:.055)*extend
 p.vx=(x-p.x)/dt;p.vz=(z-p.z)/dt;p.x=x;p.z=z
 p.face=p.dir===1?0:Math.PI
 s.load=load;s.extend=extend;s.rise=rise;s.tuck=tuck
 // Roll to the shoulder, then get the trunk upright before extending
 // the legs. Keep both gloves around the ball through the kneeling phase.
 s.roll=mix(s.angle,side?1.53:0,smooth(fall))*extend*(1-smooth(rise*1.45))
 const contactHip=mix(.83,s.hip,extend)-.11*load
 const ground=side?.176:.69
 s.y=mix(mix(contactHip,ground,fall*fall),.83,side?.44*rise+.56*rise**2:rise)
 const reach=extend*(1-tuck)
 s.handX=s.target*reach+side*.35*tuck*Math.sin(s.roll)
 s.handY=mix(s.y+.32,s.height,reach)
 if(side)s.handY-=.29*tuck*Math.sin(s.roll)
 s.handZ=.37+.09*extend-.13*settle+.04*rise
 if(t>=duration){
  p.save=null;p.vx=p.vz=0
  if(m.owner===p){p.age=0;p.catchHeight=1.15;p.gather=null;p.action=null}
  else p.keeper='ready'
 }
}

// Contact and possession are separate decisions. Catchability depends on
// relative velocity at the gloves, lateral stretch and a late bounce.
export function canCatch(m,p){
 const b=m.ball,s=p.save
 if(s?.split)return false
 const speed=hypot(b.vx-p.vx*.65,b.vz-p.vz*.45,b.vy)
 const spread=abs(b.x-p.x)
 const stretch=s?clamp(spread/.97,0,1):clamp((spread-.1)/.49,0,1)
 const high=clamp((b.y-1.48)/.87,0,1)
 const skid=b.y<.6&&b.vy>1.4
 const unstable=clamp(hypot(p.vx,p.vz)/5,0,1)
 const gloves=s&&hypot(b.x-p.x-s.handX,b.y-s.handY,(b.z-p.z)*p.dir-s.handZ)<.29
 const limit=25.7+((p.stats?.handling??65)-65)*.135-3.7*stretch-2.3*high-1.42*unstable+(gloves?1.94:s?-1.45:0)
  -(skid?2.8:0)-5*(1-m.pitch.traction)
 return speed<=limit
}

// Compare the recipient's space with the risk along the ground. A throw
// can clear the first press, a punt can find a free runner beyond midfield.
export function keeperOutlet(m,p){
 const limit=max(0,line(m.players,p.dir),m.ball.z*p.dir)
 let best=-Infinity,choice,fallback
 for(const q of m.players){
  if(q.side!==p.side||!q.j||q.z*p.dir>limit)continue
  const length=distance(p,q),gain=(q.z-p.z)*p.dir
  if(!fallback||length<fallback.length)fallback={q,length,mode:length<=20?'roll':length<=32?'overarm':'punt'}
  if(q.stun||q.challenge||length<5||length>62||gain< -1.5)continue
  const risk=laneRisk(m.players,p,q)
  let space=12
  for(const r of m.players)if(r.side!==p.side&&!r.stun){
   space=min(space,hypot(q.x-r.x+(q.vx-r.vx)*.43,q.z-r.z+(q.vz-r.vz)*.43))
  }
  const mode=length<=20&&risk<.45?'roll':length<=32?'overarm':'punt'
  const open=clamp((space-2)/7,0,1)
  const breaking=gain>19&&q.vz*p.dir>2&&open>.58
  const score=1.5*open+gain*.013+(breaking?.56:0)-risk*(mode==='roll'?1.45:mode==='overarm'?.38:.09)
   +(mode==='roll'?.83:mode==='overarm'?.18:-.34)-max(0,length-50)*.026
  if(score>best){best=score;choice={q,mode}}
 }
 return choice||fallback||{q:m.players[p.side*11+2],mode:'punt'}
}

function distribute(m,p){
 if(!p.delivery&&p.age>(p.catchHeight<.72?.66:.48)){
  const {q,mode}=keeperOutlet(m,p)
  const duration=mode==='roll'?.59:mode==='overarm'?.69:.89
  p.delivery={q,mode,start:m.clock,duration}
  m.act(p,'distribute',duration,{mode})
 }
 const a=p.delivery
 if(!a)return
 const t=(m.clock-a.start)/a.duration
 if(t>=1){
  holdBall(m,p)
  p.delivery=null
  m.pass(p,a.q,a.mode)
  return
 }
 // Approach the edge of the area for a drop kick. Never run out of
 // the penalty area with the ball in hand.
 if(a.mode==='punt'&&t<.72&&p.z*p.dir< -38){
  return {x:clamp(a.q.x,-15,15),z:a.q.z,pace:2.7*smooth(t*5)}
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
 // Read a planted striking foot. Shorten the final step so the keeper
 // can push laterally without running through the shot.
 const strike=q.action?.mode==='shot'||q===m.me&&m.charge>.14
 if(strike&&!commit)p.setUntil=m.clock+.43
 const stand=strike?current:clamp(max(current,min(advance,depth-2.05)),.7,10.2)
 const line=commit?clamp(depth-.38,.55,10.9):stand
 const x=commit?b.x:nextX*min(.97,line/nextDepth)
 p.keeper='rush'
 if(commit&&b.y<.75&&!p.action)m.act(p,'smother',.54)
 return {x:clamp(x,-9.6,9.6),z:dir*(line-52.5),pace:commit?6.55:strike?2.17:5.65}
}

export function keeperPlan(m,p){
 const b=m.ball,dir=p.dir,depth=52.5+b.z*dir,dist=distance(p,b)
 if(p.air){
  const a=p.air,t=m.clock-a.start
  a.lift=max(0,1-((t-a.peak)/a.peak)**2)
  if(t>=a.peak*2)p.air=null
  else if(p.action?.kind==='punch')return {x:p.x,z:p.z,pace:0}
 }
 const danger=clamp((22-depth)/16,0,1)
 // Close down a central attacker, but keep the near post protected
 // against a cutback from the byline.
 const wide=smooth((abs(b.x)-6)/9)*danger
 let x=clamp(b.x*(.17+.21*danger),-3.08,3.08)
 let z=dir*mix(-51.2+danger*2.17,-51.71,wide),pace=4.45
 if(m.owner===p){
  if(p.keeper==='hold')return distribute(m,p)||{x:p.x,z:p.z,pace:0}
  const rushed=p.keeper==='feet'&&m.players.some(q=>q.side!==p.side&&!q.stun&&distance(q,p)<5.4)
  if(p.age>(rushed?.32:.67)){
   let target=null,best=-Infinity
   for(const q of m.players){
    if(q.side!==p.side||!q.j||q.stun||q.challenge||distance(q,p)>46)continue
    const risk=laneRisk(m.players,p,q)
    const called=q===m.me&&m.request?.player===p&&m.request.until>m.clock&&risk<.43
    const score=-risk*24-distance(p,q)*.24+(q.z-p.z)*dir*.17+(called?8:0)
    if(score>best){best=score;target=q}
   }
   m.pass(p,target||m.players[p.side*11+2],rushed&&best< -12?'loft':'short')
  }
  return {x:p.x,z:p.z,pace:0}
 }
 if(m.receiver===p&&m.last?.side===p.side){
  p.keeper='feet'
  return {x:m.target.x,z:m.target.z,pace:4.62}
 }
 const runner=m.owner
 if(!p.side&&runner?.side===1&&m.keys.through&&depth>0&&depth<29){
  p.keeper='rush'
  if(dist<2.1&&b.y<.75&&!p.action)m.act(p,'smother',.54)
  return {x:clamp(b.x+runner.vx*.15,-14,14),z:dir*(clamp(depth-.65,.55,15.7)-52.5),pace:6.15}
 }
 if(runner?.j&&runner.side!==p.side&&depth>.1&&depth<(p.keeper==='rush'?24:p.style==='sweeper'?22.8:21.5)&&
    abs(b.x)<min(13,3.45+depth*.7)&&runner.vz*dir<1.55&&isolated(m,p,depth)){
  return closeAngle(m,p,depth,dist)
 }
 const close=depth<12&&abs(b.x)<min(12,3.8+depth*.81)
 const cross=!m.owner&&m.receiver&&m.target?.mode==='cross'&&m.last?.side!==p.side
 const claim=cross&&m.target.claim
 if(claim){
  const remaining=claim.time-m.flightTime
  if(remaining>-.12&&m.flightTime>.12){
   const gap=distance(p,claim)
   p.keeper='claim'
   if(!p.air&&!p.action&&remaining>.11&&remaining<.285&&gap<1.68){
    p.air={start:m.clock,peak:remaining,lift:0}
    m.act(p,'leap',2*remaining)
   }
   return {x:claim.x,z:claim.z,pace:min(5.8,gap/max(.075,remaining-.1)),claim:true}
  }
 }
 p.keeper=depth<27?'ready':'idle'
 const towardsGoal=!m.owner&&m.last?.side!==p.side&&b.vz*dir<-.5&&depth<26
 const goalTime=towardsGoal?-depth/(dir*b.vz):Infinity
 const curlingIn=goalTime<.86&&abs(b.x+goalTime*(b.vx-.5*b.spin*b.vz*goalTime))<3.84
 if(towardsGoal&&(m.shot||curlingIn)){
  const t=(p.z+p.dir*.56-b.z)/b.vz
  const lateral=b.x+t*b.vx-.5*b.spin*b.vz*t*t
  z=p.z
  const set=p.setUntil>=m.clock&&hypot(p.vx,p.vz)<2.6
  if(m.flightTime<(set?.156:.19)+(m.shot&&!isolated(m,p,depth)?.056:0)){
   x=p.x;pace=0
  }else if(p.z*dir> -51.5&&(t<0||b.y+b.vy*t-4.905*t*t>2.52)){
   // Get back under a lob while it is still in flight. Diving commits
   // the player to the original path, so leave the ground only on descent.
   x=clamp(b.x+b.vx*goalTime,-3.25,3.25)
   z=-51.95*dir;pace=4.8
  }else{
   x=clamp(lateral*.59,-2.72,2.72);pace=2.05
   if(t>.042&&t<.356&&!p.action)commit(m,p,t)
  }
 }else if(cross&&depth<9&&abs(b.x)<7&&b.vy<0){
  // A delivery beyond the claim radius calls for a set stance. Cover
  // the angle of the coming header instead of chasing behind the cross.
  x=clamp(m.target.x*.39,-2.7,2.7);z=-50.4*dir
 }else if(close&&!m.owner&&!cross&&(m.last!==p||m.rebound||b.vz*dir<0)&&
          !(m.rebound===p&&dist>3&&b.vz*dir>4)){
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
 const height=m.ball.y,shot=m.shot
 const range=shot&&m.launch?distance(m.launch,m.ball):0
 const leading=m.result.score[p.side]>m.result.score[1-p.side]
 const cradle=!p.save&&shot&&m.flightTime>.27&&range>=(leading?7:10)&&range<=(leading?33:28)
  &&height>(leading?.32:.47)&&height<(leading?1.69:1.49)&&abs(m.ball.x-p.x)<.52
  &&m.ball.vz*p.dir< -6&&abs(m.ball.vx)<abs(m.ball.vz)*.75
 p.delivery=null
 p.gather={x:clamp(m.ball.x-p.x,-.62,.62),forward:clamp((m.ball.z-p.z)*p.dir,.23,.75)}
 m.impact('block','glove',hypot(m.ball.vx,m.ball.vz,m.ball.vy)/23)
 m.take(p)
 p.keeper='hold'
 p.catchHeight=clamp(height,.18,p.air?2.45:1.99)
 p.face=p.dir<0?Math.PI:0
 if(cradle){
  // Secure first, collapse onto the forearms, then bring a foot through
  // to stand. A leading side can let the game clock run before rising.
  const pause=leading?.73+.72*smooth((m.minute-62)/22):.24
  const land=.49,up=land+pause,duration=up+.74
  p.cradle={start:m.clock,z:p.z,land,up,duration,down:0,rise:0,load:0}
  p.vx=p.vz=0
  m.act(p,'cradle',duration)
 }else if(!p.save)m.act(p,height>1.74?'highCatch':height<.71?'scoop':'catch',height<.71?.59:.46)
 holdBall(m,p)
 if(shot)m.notify('save',p.side)
}

export function advanceCradle(m,p,dt){
 const c=p.cradle,t=m.clock-c.start
 const fall=smooth((t-.08)/(c.land-.08)),rise=smooth((t-c.up)/(c.duration-c.up))
 c.down=fall*(1-rise);c.rise=rise
 c.load=smooth(t/.15)*(1-smooth((t-.15)/.23))
 const travel=.69*smooth(t/(c.land+.16))+.15*rise
 const z=min(max(c.z*p.dir,-36.94),c.z*p.dir+travel)*p.dir
 p.vz=(z-p.z)/dt;p.z=z
 if(t>=c.duration){
  p.cradle=p.gather=p.action=null;p.age=0;p.catchHeight=1.16;p.vz=0
 }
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
 const take=smooth(p.age/(p.catchHeight<.72?.52:.36)),a=p.delivery
 let forward=mix(p.gather?.forward??.38,.345,take),side=0
 b.y=mix(p.catchHeight,1.16,take)
 if(p.cradle){
  const c=p.cradle
  b.y=mix(b.y-.12*c.load,.137,c.down)
  forward=mix(forward,.55,c.down)
 }
 if(a){
  const t=clamp((m.clock-a.start)/a.duration,0,1)
  const wind=smooth(t/.56),release=smooth((t-.56)/.44)
  if(a.mode==='roll'){
   side=-.36*wind+.12*release
   b.y-=.92*smooth(t)
   forward+=-.59*wind+.91*release
  }else if(a.mode==='overarm'){
   side=-.43*wind+.21*release
   b.y+=.51*wind+.28*Math.sin(release*Math.PI)
   forward+=-.78*wind+1.04*release
  }else{
   forward+=.37*smooth(t)
   b.y+=.1*wind-.81*clamp((t-.57)/.43,0,1)**2
   side=-.15*wind
  }
 }
 b.x=p.x+(p.gather?.x??0)*(1-take)+Math.sin(p.face)*forward+Math.cos(p.face)*side
 b.z=p.z+Math.cos(p.face)*forward-Math.sin(p.face)*side
 b.vx=b.vz=b.vy=0
}

export function keeperContact(p,b){
 const dx=b.x-p.x,dz=b.z-p.z
 const forward=dz*p.dir
 if(b.z*p.dir> -36||abs(b.x)>20.16||forward<-.17)return false
 if(p.save){
  const s=p.save
  if(hypot(dx-s.handX,b.y-s.handY,forward-s.handZ)<.285)return true
  if(s.split){
   // Distance to the actual extended leg, from hip to instep.
   const x=s.bootX,y=s.bootY-s.y,z=s.bootZ
   const t=clamp((dx*x+(b.y-s.y)*y+forward*z)/(x*x+y*y+z*z),0,1)
   if(hypot(dx-t*x,b.y-s.y-t*y,forward-t*z)<.222)return true
   if(hypot(dx+(.19+.12*s.extend)*s.side,b.y-.25,forward-.14)<.24)return true
  }
  // A shot can also strike the torso between the hip and shoulder.
  const x=s.side*Math.sin(s.roll),y=Math.cos(s.roll)
  const u=clamp(x*dx+y*(b.y-s.y),0,.61)
  return hypot(dx-x*u,b.y-s.y-y*u,forward-.09)<.335
 }
 if(b.y>2.01+.45*(p.air?.lift??0))return false
 const rush=p.keeper==='rush'
 return hypot(dx,forward-.32)<(rush?.79:b.y>1.7?.52:.61)
}
