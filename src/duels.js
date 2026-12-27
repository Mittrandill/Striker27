import {inspect,penaltyCheck,areaMargin} from './video-referee.js'
import {clamp} from './data.js'
import {distance,laneRisk} from './football.js'
import {setPiece} from './set-pieces.js'
import {signal,line} from './officials.js'
import {measureShot} from './shots.js'
import {blockShot} from './rebound.js'
import {tacklePose} from './tackle.js'
import {separate,headerJump,headerHeight} from './footwork.js'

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
 const read=clamp(((p.stats?.defence??60)-60)/20,-1,1)
 const poke=.086-.012*read
 const footX=dx+b.vx*poke,footZ=dz+b.vz*poke
 if(gap<1.69&&hypot(footX,footZ)<1.17+.072*read&&footX*ux+footZ*uz>.12){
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

export function challenge(m,p,slide,lead){
 const q=m.owner,b=m.ball
 if(p.stun||p.kick||p.challenge||m.dead||m.foul||m.clock<p.recover)return
 if(q?(q.side===p.side||!q.j&&q.keeper!=='feet'):(!m.last||m.last.side===p.side||b.y>.49||distance(p,b)>3.65))return
 const v=p===m.me?m.input():{x:0,z:0}
 const speed=hypot(p.vx,p.vz)
 const prediction=lead??min(slide?.13:.09,distance(p,b)/max(1,hypot(b.vx,b.vz))*.68)
 const dx=b.x+b.vx*prediction-p.x-p.vx*prediction*.37
 const dz=b.z+b.vz*prediction-p.z-p.vz*prediction*.37
 const directed=slide&&(v.x||v.z)
 const face=directed?atan2(v.x,v.z):atan2(dx,dz)
 const diff=atan2(sin(face-p.face),cos(face-p.face))
 const foot=dx*cos(p.face)-dz*sin(p.face)>.012?1:-1
 const wind=clamp((abs(diff)-.87)*.038,0,.075)
 const forward=max(0,p.vx*sin(face)+p.vz*cos(face))
 const power=slide?5.12+forward*.34:1.94+forward*.44
 const duration=(slide?.91:.41)+wind
 p.challenge={slide,face,target:q,power,foot,from:p.face,diff,start:m.clock+wind,duration,wind}
 p.recover=m.clock+duration+(slide?.4:.22)+p.unsteady*.18+(60-(p.stats?.defence??60))*.0024
 if(p===m.me)m.stamina=max(0,m.stamina-(slide?4:1))
 m.act(p,slide?'slide':'standing',duration,{foot,wind})
 if(slide)m.impact('wipe','slide',speed/6,p)
}

// Finish all players' movement before checking the boot against the ball.
// A missed tackle retains the run-in momentum and cannot track a late cut.
export function advanceChallenge(m,p,dt){
 const c=p.challenge,t=m.clock-c.start
 if(t+c.wind>=c.duration){p.challenge=null;return}
 p.face=c.from+c.diff*clamp((t+c.wind)/(.054+c.wind),0,1)
 const speed=t<0?0:c.power*max(0,1-t/(c.slide?.65/m.pitch.traction:.234))
 const blend=1-Math.exp(-dt*(c.slide?48:24))
 p.vx+=(sin(c.face)*speed-p.vx)*blend;p.vz+=(cos(c.face)*speed-p.vz)*blend
 p.x=clamp(p.x+p.vx*dt,-33.72,33.72);p.z=clamp(p.z+p.vz*dt,-52.08,52.08)
}

function trip(m,p,victim,foot,contact){
 m.result.teams[p.side].fouls++
 if(p===m.me)m.result.note-=.21
 const penalty=areaMargin(victim.x,victim.z,victim.dir)>=0
 const kind=penalty?'penalty':'freeKick'
 m.foul={kind,victim,fouler:p,x:victim.x,z:victim.z,at:m.clock,contact,until:m.clock+.76}
 // Transfer the remaining slide into a forward stumble. Both bodies
 // still collide during the whistle delay.
 const vx=p.vx*.43,vz=p.vz*.43
 p.vx-=vx;p.vz-=vz
 victim.vx+=vx;victim.vz+=vz
 m.charge=0;m.pendingShot=m.queued=m.passLoad=null
 m.act(victim,'stumble',.74,{foot,fall:true})
 signal(m,kind,victim.side,victim.x,victim.z)
}

function winBall(m,p,touch){
 const c=p.challenge,b=m.ball,victim=m.owner
 const {slide,face,foot}=c,x=sin(face),z=cos(face)
 const dx=b.x-p.x,dz=b.z-p.z
 const across=dx*z-dz*x
 const speed=hypot(b.vx-p.vx,b.vz-p.vz)
 // A glancing or overextended toe changes the ball's line. Only a
 // controlled hook keeps it with the tackler. Both teams can race a poke.
 const shear=abs((b.vx-p.vx)*z-(b.vz-p.vz)*x)
 const scrape=abs(across)>.254||shear>3.7&&abs(across)>.113||p.unsteady>.41||speed>15||!victim&&speed>12
 const poke=slide||scrape
 c.hit=true
 if(victim){
  m.result.teams[p.side].tackles++
  const footSide=(p.x-victim.x)*cos(victim.face)-(p.z-victim.z)*sin(victim.face)>0?1:-1
  const clips=slide&&distance(p,victim)<1.39
  if(clips){
   const side=sign((victim.x-p.x)*z-(victim.z-p.z)*x)||-foot
   victim.vx+=z*side*1.55;victim.vz-=x*side*1.55
  }
  victim.stun=clips?.32:poke?.11:.155
  victim.unsteady=max(victim.unsteady,clips?.83:poke?.32:.52)
  victim.recover=m.clock+(clips?.68:.49)
  m.act(victim,clips?'stumble':'lostBalance',clips?.51:.35,{foot:footSide,impact:clamp(speed/8,.42,1)})
  if(victim===m.me){m.result.note-=.09;m.notify('info','Top kaybı')}
 }
 const origin={x:b.x,z:b.z,height:b.y,foot,contact:touch}
 if(poke){
  // Retain some of the incoming tangent instead of kicking every
  // deflection straight through the opponent at a constant speed.
  const tangent=clamp((b.vx*z-b.vz*x)*.3+across*3,-3.6,3.6)
  const forward=(slide?4.75:2.4)+min(speed,13)*(slide?.31:.21)
  const vx=x*forward+z*tangent,vz=z*forward-x*tangent
  m.give(p,b.x+vx,b.z+vz,hypot(vx,vz),slide?.74+speed*.055:.34,'slide')
  m.passer=null
  p.face=face
  c.power*=.52
  if(slide)p.stun=.54
 }else{
  m.impact('touch','control',.95)
  m.take(p,false);m.block=.29
  p.dribbleFoot=foot;p.stride=foot>0?0:.5
  if(p===m.me){m.result.note+=.24;m.notify('info','Topu kazandın')}
 }
 if(!slide){
  p.challenge=null
  m.act(p,poke?'poke':'steal',.32,origin)
 }
}

export function contest(m){
 const b=m.ball,victim=m.owner
 let winner,contact,best=Infinity,foul,boot,foulPoint
 for(const p of m.players){
  const c=p.challenge
  if(!c||c.hit)continue
  const t=m.clock-c.start
  if(t<.037||t>(c.slide?.426:.205))continue
  // The ball can leave the attacker's foot while the defender is
  // extending a leg. It still has to clear the boot, even on a shot.
  const released=!victim&&c.target&&m.last===c.target&&!m.rebound&&!m.second
  if(victim!==c.target&&!released||!victim&&(!m.last||m.last.side===p.side)){c.hit=true;continue}
  const x=sin(c.face),z=cos(c.face),pose=tacklePose(c.slide,t)
  const tx=p.x+x*pose.reach+z*c.foot*pose.width
  const tz=p.z+z*pose.reach-x*c.foot*pose.width
  const ballGap=hypot(tx-b.x,tz-b.z)
  const ahead=(b.x-p.x)*x+(b.z-p.z)*z
  let blocked=false
  const body=victim||c.target
  if(body){
   const dx=body.x-p.x,dz=body.z-p.z
   const along=dx*x+dz*z,across=abs(dx*z-dz*x)
   // A torso between foot and ball stops a reach from behind. A ball
   // outside the hip on the open side is still playable.
   const width=body.protect===p?.41:.312
   blocked=along>0&&along<ahead-.092&&across<width
   if(victim&&c.slide&&along>.1&&hypot(tx-victim.x,tz-victim.z)<.314&&
      (p.vx-victim.vx)*x+(p.vz-victim.vz)*z>1.65){foul=p;foulPoint={x:tx,z:tz}}
  }
  if(blocked||ahead<.08||b.y>(c.slide?.37:.43))continue
  const gap=hypot(ballGap,max(0,b.y-.16))
  const accuracy=m.shot?0:clamp(((p.stats?.defence??60)-60)*.0012,-.028,.024)
  if(gap<(c.slide?.331:.306)+accuracy&&gap<best){
   best=gap;winner=p;contact=pose.reach
   if(m.shot)boot={x:tx,z:tz,vx:p.vx,vz:p.vz,dir:p.dir}
  }
 }
 if(winner){
  if(!victim&&m.isOffside(winner))return true
  if(m.shot)blockShot(m,winner,boot)
  else winBall(m,winner,contact)
  return true
 }
 if(foul){
  trip(m,foul,victim,foul.challenge.foot,foulPoint)
  return true
 }
 return false
}

// Let the whistle, the fall and the referee's gesture play at the point of
// contact before cutting to the restart. Match time is stopped throughout.
export function foulStep(m,dt){
 const {kind,victim,fouler,x,z,until}=m.foul
 for(const p of m.players){
  const drag=Math.exp(-dt*(p.challenge?.slide?5:8))
  p.vx*=drag;p.vz*=drag
  p.x+=p.vx*dt;p.z+=p.vz*dt
 }
 if(fouler)separate(fouler,victim)
 const b=m.ball
 b.vx*=Math.exp(-dt*4);b.vz*=Math.exp(-dt*4)
 b.x+=b.vx*dt;b.z+=b.vz*dt
 if(m.clock>=until){
  inspect(m,penaltyCheck(m.foul),check=>{
   const call=check?.decision||kind,spot=check?.spot||{x,z}
   if(check)m.foul=null
   setPiece(m,call,victim.side,spot.x,spot.z,victim)
   m.foul=null
  })
 }
}

export function crossTarget(m,p,power,aim){
 const limit=max(0,m.ball.z*p.dir,line(m.players,p.dir))+.04
 let best,score=-Infinity
 for(const q of m.players){
  if(q===p||q.side!==p.side||!q.j||q.stun||q.challenge||q.z*p.dir>limit)continue
  if(aim&&(aim.x||aim.z)&&aim.x*(q.x-p.x)+aim.z*(q.z-p.z)<.29*distance(q,p))continue
  const post=power==null?0:sign(p.x)*(4.8-power*10)
  const aimDepth=aim?aim.z*p.dir*clamp((q.z-p.z)*p.dir,-5,5)*.5:0
  const rank=q.z*p.dir-abs(q.x-post)*(power==null?.84:1.32)+(q.j===10?3:0)+aimDepth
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
 if(!p.action){
  const jump=headerJump(p,b,m.clock)
  if(jump)m.act(p,'riseHeader',jump.load+jump.up+jump.fall+.14,{jump})
 }
 const jump=p.action?.kind==='riseHeader'?p.action.jump:null
 const header=b.y>=1.38
 if(!header&&m.second)return false
 if(gap>(header?.425:.7)||b.y>2.43)return false
 if(b.y>2.13&&(!jump||b.y>1.98+headerHeight(jump,m.clock)))return false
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
  m.passOrRedirect(p,queued?.mode||'short',queued?.aim,queued?.power,queued?.placed)
 }else{
  m.give(p,p.x+(sign(p.x)||1)*9,p.z+19*p.dir,16,4.5,kind)
 }
 const landing=jump?jump.start+jump.load+jump.up+jump.fall-m.clock:0
 m.act(p,kind,header?max(.47,landing+.145):.48,{height,foot:p.action?.foot,x:b.x,z:b.z,jump})
 p.kick=.32
 if(hero)m.notify('info',header?'Kafa vuruşu':'Vole')
 return true
}
