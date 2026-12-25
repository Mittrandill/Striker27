import {clamp} from './data.js'
import {distance,laneRisk} from './football.js'
import {setPiece} from './set-pieces.js'
import {signal,line} from './officials.js'
import {measureShot} from './shots.js'

const {abs,min,max,hypot,atan2,cos,sin,sign}=Math

// Press from the goal side. Only slide when the ball is exposed and the
// projected line of the tackle clears the carrier's planted foot.
export function press(m,p,q){
 const b=m.ball,dx=b.x-p.x,dz=b.z-p.z,gap=hypot(dx,dz)
 if(gap>2.31||gap<.01||b.y>.45)return
 const ux=dx/gap,uz=dz/gap
 const ahead=(q.x-p.x)*ux+(q.z-p.z)*uz
 const across=abs((q.x-p.x)*uz-(q.z-p.z)*ux)
 const shield=ahead<gap-.12&&across<.4
 if(shield||sin(p.face)*ux+cos(p.face)*uz<.48)return
 // A sprinting ball travels most of a metre before the tackling boot
 // extends. Aim at that touch, with enough time for a cut to beat the foot.
 const poke=.086
 const footX=dx+b.vx*poke,footZ=dz+b.vz*poke
 if(gap<1.69&&hypot(footX,footZ)<1.17&&footX*ux+footZ*uz>.12){
  challenge(m,p,false,poke)
  return
 }
 const speed=p.vx*ux+p.vz*uz
 const closing=speed-b.vx*ux-b.vz*uz
 if(q.z*q.dir>23&&gap>1.64&&speed>3.4&&closing>2.2&&closing<10.5&&
    across>.27&&ahead>gap-.13){
  const lead=clamp(gap/(closing+8),.09,.155)
  const tx=dx+b.vx*lead,tz=dz+b.vz*lead
  const range=hypot(tx,tz)
  if(range<2.62&&range>1.46)challenge(m,p,true,lead)
 }
}

export function challenge(m,p,slide,lead=0){
 const q=m.owner
 if(!q||q.side===p.side||!q.j||p.stun||p.challenge||m.dead||m.foul||m.clock<p.recover)return
 const v=p===m.me?m.input():{x:0,z:0}
 const face=slide&&(v.x||v.z)?atan2(v.x,v.z):atan2(m.ball.x+m.ball.vx*lead-p.x,m.ball.z+m.ball.vz*lead-p.z)
 const speed=hypot(p.vx,p.vz)
 p.face=face;p.challenge={slide,start:m.clock,face,target:q,power:slide?5.1+speed*.36:1.94}
 p.recover=m.clock+(slide?1.39:.64)
 if(p===m.me)m.stamina=max(0,m.stamina-(slide?4:1))
 m.act(p,slide?'slide':'standing',slide?.91:.41)
 if(slide)m.impact('wipe','slide',speed/6,p)
}

export function contest(m,p,dt){
 const {slide,start,face,power,target}=p.challenge,t=m.clock-start
 const duration=slide?.91:.41
 const speed=power*max(0,1-t/(slide?.67/m.pitch.traction:.23))
 const x=sin(face),z=cos(face)
 p.vx=x*speed;p.vz=z*speed;p.face=face
 p.x=clamp(p.x+p.vx*dt,-33.72,33.72);p.z=clamp(p.z+p.vz*dt,-52.08,52.08)
 if(t>duration){p.challenge=null;return}
 const victim=m.owner
 if(victim!==target||p.challenge.hit){p.challenge.hit=true;return}
 if(t<.042||t>(slide?.42:.21))return
 // The toe moves out with the leg, rather than testing the entire tackle
 // radius on the first frame. Resolve the closest obstruction first.
 const u=clamp((t-.035)/(slide?.127:.095),0,1)
 const reach=.15+(slide?.96:.64)*sin(u*Math.PI*.5)
 const toe={x:p.x+x*reach,z:p.z+z*reach}
 const dx=victim.x-p.x,dz=victim.z-p.z,ahead=dx*x+dz*z
 const ballAhead=(m.ball.x-p.x)*x+(m.ball.z-p.z)*z
 const shield=ahead<ballAhead-.1&&abs(dx*z-dz*x)<.34
 const clean=!shield&&m.ball.y<.46&&distance(toe,m.ball)<(slide?.4:.38)
 if(clean){
  m.result.teams[p.side].tackles++
  p.challenge.hit=true
  victim.stun=slide?.28:.14;victim.recover=m.clock+.69
  if(slide&&distance(toe,victim)<.54)m.act(victim,'stumble',.34)
  else m.act(victim,'lostBalance',.26)
  if(slide){
   m.give(p,p.x+x*6,p.z+z*6,6.7,1.3,'slide')
   p.stun=.56
  }else{
   p.challenge=null
   m.impact('touch','control',.95)
   m.take(p);m.block=.58;m.act(p,'steal',.38)
  }
  if(p===m.me){m.result.note+=.24;m.notify('info','Topu kazandın')}
  if(victim===m.me){m.result.note-=.09;m.notify('info','Top kaybı')}
 }else if(slide&&ahead>.1&&distance(toe,victim)<.33){
  const closing=speed-victim.vx*x-victim.vz*z
  if(closing<1.65)return
  m.result.teams[p.side].fouls++
  if(p===m.me)m.result.note-=.21
  const penalty=abs(victim.x)<=20.16&&victim.z*victim.dir>=36
  const kind=penalty?'penalty':'freeKick'
  m.foul={kind,victim,x:victim.x,z:victim.z,until:m.clock+.76}
  m.charge=0;m.queued=null
  m.act(victim,'stumble',.69)
  signal(m,kind,victim.side,victim.x,victim.z)
 }
}

// Let the whistle, the fall and the referee's gesture play at the point of
// contact before cutting to the restart. Match time is stopped throughout.
export function foulStep(m,dt){
 const {kind,victim,x,z,until}=m.foul
 for(const p of m.players){
  const drag=Math.exp(-dt*(p.challenge?.slide?5:8))
  p.vx*=drag;p.vz*=drag
  p.x+=p.vx*dt;p.z+=p.vz*dt
 }
 const b=m.ball
 b.vx*=Math.exp(-dt*4);b.vz*=Math.exp(-dt*4)
 b.x+=b.vx*dt;b.z+=b.vz*dt
 if(m.clock>=until){
  setPiece(m,kind,victim.side,x,z,victim)
  m.foul=null
 }
}

export function crossTarget(m,p){
 const limit=max(0,m.ball.z*p.dir,line(m.players,p.dir))+.04
 let best,score=-Infinity
 for(const q of m.players){
  if(q===p||q.side!==p.side||!q.j||q.stun||q.z*p.dir>limit)continue
  const rank=q.z*p.dir-abs(q.x)*.84+(q.j===10?3:0)
  if(rank>score){score=rank;best=q}
 }
 return best
}

// A wide or deep header can be knocked down to a supporting runner.
// Prefer an unobstructed, onside teammate within heading distance.
function layoff(m,p){
 const limit=max(0,m.ball.z*p.dir,line(m.players,p.dir))+.04
 let best=null,score=-Infinity
 for(const q of m.players){
  if(q.side!==p.side||q===p||!q.j||q.stun||q.challenge||q.z*p.dir>limit)continue
  const d=distance(p,q)
  if(d<2||d>16)continue
  const risk=laneRisk(m.players,p,q)
  if(risk>.68)continue
  const rank=(abs(p.x)-abs(q.x))*.41+(q.z-p.z)*p.dir*.23-d*.27-risk*9
  if(rank>score){best=q;score=rank}
 }
 return best
}

// Predict a short section of the descending arc. Begin the jump before
// contact, then use the actual ball height and reach to resolve the duel.
export function aerial(m,p,gap){
 const b=m.ball
 if(!p.j||gap>5.8||b.y<.53||b.vy>1.4||m.shot||p.challenge||m.rebound===p)return false
 const hero=p===m.me,attacking=p.side===m.last?.side
 const queued=hero&&m.queued?.until>=m.clock?m.queued:null
 if(hero&&!queued)return false
 if(attacking&&!hero&&p!==m.receiver&&!m.second)return false
 const t=clamp(gap/max(2,hypot(b.vx,b.vz)),0,.245)
 const y=b.y+b.vy*t-4.905*t*t
 const close=hypot(b.x+(b.vx-p.vx)*t-p.x,b.z+(b.vz-p.vz)*t-p.z)
 if(close<1.06&&y>1.38&&y<2.48&&!p.action){
  const peak=clamp(t,.08,.225)
  m.act(p,'riseHeader',peak+.28,{height:y,peak})
 }
 const header=b.y>=1.38
 if(!header&&m.second)return false
 if(gap>(header?.53:.7)||b.y>2.43)return false
 const depth=52.5-b.z*p.dir
 const open=abs(b.x)<3.2+depth*1.08&&hypot(depth,b.x)<(header?17:22)
 const toGoal=hero?queued.mode==='shot'&&(!m.second||attacking):attacking&&open
 const redirect=hero&&m.second&&queued.mode!=='shot'
 if(!hero&&!header&&!toGoal)return false
 const target=!hero&&attacking&&!toGoal?layoff(m,p):null
 if(!hero&&attacking&&!toGoal&&!target)return false
 if(m.isOffside(p))return true
 const kind=header?'header':'volley',height=b.y
 m.take(p,false)
 if(toGoal){
  m.shoot(p,header?.41:.71,queued?.aim,queued?.placed,'normal')
  if(header){b.vx*=.83;b.vz*=.83}
  const time=clamp(depth/max(.3,abs(b.vz)),.18,1.3)
  b.vy=clamp((1.02-height)/time+5.13*time,-4,5.6)
  measureShot(m,kind)
 }else if(target){
  m.pass(p,target,'short')
  const scale=min(1,13/hypot(b.vx,b.vz))
  b.vx*=scale;b.vz*=scale
  b.vy=clamp((.38-height)/max(.32,distance(p,target)/13),-3.6,0)
 }else if(attacking||redirect){
  m.passOrRedirect(p,queued?.mode||'short',queued?.aim)
 }else{
  m.give(p,p.x+(sign(p.x)||1)*9,p.z+19*p.dir,16,4.5,kind)
 }
 m.act(p,kind,header?.47:.48,{height,foot:p.action?.foot,x:b.x,z:b.z})
 p.kick=.32
 if(hero)m.notify('info',header?'Kafa vuruşu':'Vole')
 return true
}
