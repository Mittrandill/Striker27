import {distance} from './football.js'
import {measureShot,traceShot} from './shots.js'
import {deflect} from './ball-physics.js'

const {abs,hypot,min,sign}=Math

// A save, block or the frame leaves the original offside snapshot intact.
// The last touch still decides corners, and a later finish is a new shot.
export function looseShot(m,contact){
 m.second={side:m.last.side,until:m.clock+2.45}
 m.rebound=contact
 if(contact)m.lastTouch=contact
 m.block=contact?(contact.j ? .2 : .29):0
 m.receiver=null;m.shot=false
}

// A boot, body block and keeper parry have the same scoring and rebound
// rules. A committed tackle must finish even if the ball strikes the leg.
export function blockShot(m,p,contact=p){
 const b=m.ball,keeper=!p.j,velocity=hypot(b.vx,b.vz)
 traceShot(m,keeper?'save':'block')
 looseShot(m,p)
 deflect(b,contact,keeper)
 if(p.challenge)p.challenge.hit=true
 else if(!p.save){
  const side=(b.x-p.x)*Math.cos(p.face)-(b.z-p.z)*Math.sin(p.face)
  m.act(p,keeper?'parry':'block',.43,{height:b.y,foot:side>0?1:-1,x:b.x,z:b.z})
 }
 m.impact('block',keeper&&!(p.save?.split&&b.y<.43)?'glove':'block',velocity/27)
 if(keeper)m.notify('save',p.side)
 else m.notify('nearMiss')
 m.notify('info',keeper?'Kaleci çeldi':'Savunmadan döndü')
}

// Prefer the wing with no opponent waiting on the edge of the area.
// Reward the natural side when both exits are equally clear.
function exitSide(m,p){
 const b=m.ball
 let best=-Infinity,side=sign(b.x)||1
 for(const s of [side,-side]){
  let space=10
  for(const q of m.players){
   if(q.side===p.side||q.stun)continue
   const x=q.x+q.vx*.48-b.x,z=(q.z+q.vz*.48-b.z)*p.dir
   if(z<2||z>24)continue
   space=min(space,abs(x-s*z*.93))
  }
  if(space>best){side=s;best=space+.8}
 }
 return side
}

export function punch(m,g){
 const b=m.ball,side=exitSide(m,g)
 const force=min(1,hypot(b.vx,b.vz)/19)
 looseShot(m,g)
 b.vx=side*(8+force*3.8);b.vz=g.dir*(9+force*3)
 b.vy=3.8+force*.9;b.spin=side*g.dir*.15;b.dip=b.rollSpeed=0
 m.act(g,'punch',.43,{height:b.y,side:side*g.dir})
 m.impact('block','glove',force)
 m.notify('nearMiss')
}

// Only the player who actually reached the ball can finish or clear it.
// Poor angles, unpressured defenders and off-balance runners favour control.
export function followUp(m,p){
 const b=m.ball,hero=p===m.me,attacking=m.second.side===p.side
 const height=b.y
 const queued=hero&&m.queued?.until>=m.clock?m.queued:null
 if(hero&&queued?.mode!=='shot'||p.kick>.17||b.y>=1.38)return false
 const range=52.5-b.z*p.dir
 if(attacking){
  if(!hero){
   if(range<.5||hypot(b.x,range)>15.4||abs(b.x)>range*.91+2.7)return false
   const facing=Math.cos(p.face)*p.dir
   if(facing<-.52&&range>6||hypot(b.vx,b.vz)>16||b.y>.9&&b.vy>1.4)return false
  }
  m.take(p,false)
  m.shoot(p,hero?.49:.41,queued?.aim,queued?.placed,queued?.style??'normal')
  const time=range/Math.max(1,abs(b.vz))
  if(height>.3)b.vy=min(b.vy,(1.12-height)/Math.max(.19,time)+4.9*time)
  measureShot(m,height>.53?'volley':null)
 }else{
  const goalDistance=52.5+b.z*p.dir
  if(!hero&&(goalDistance>18||!m.players.some(q=>q.side!==p.side&&!q.stun&&distance(q,b)<4.8)))return false
  const x=queued?.aim.x||exitSide(m,p)
  m.take(p,false)
  m.give(p,b.x+x*19,b.z+p.dir*23,21.5,5.9,'clearance')
 }
 if(height>.53)m.act(p,'volley',.47,{height,foot:p.action.foot,x:b.x,z:b.z})
 return true
}
