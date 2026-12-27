import {passEvidence} from './video-referee.js'
import {clamp} from './data.js'
import {distance} from './football.js'

const {min,max,sign,atan2}=Math

export function officials(){
 return [0,-1,1].map(edge=>({edge,x:edge?edge*34.72:-7,z:edge?edge*32:4,face:0,vx:0,vz:0}))
}

// Measure in the direction of attack. The keeper is just another defender.
export function line(players,dir){
 let first=-53,second=-53
 for(const p of players)if(p.dir!==dir){
  const z=p.z*dir
  if(z>first){second=first;first=z}
  else if(z>second)second=z
 }
 return second
}
export function offsideAtPass(m,p){
 if(['throw','corner','goalKick'].includes(m.restart)){m.passFrame=null;return null}
 const exact=max(0,m.ball.z*p.dir,line(m.players,p.dir))
 passEvidence(m,p,exact)
 const limit=exact+.08
 return m.players.filter(q=>q!==p&&q.side===p.side&&q.z*p.dir>limit)
}

export function signal(m,kind,side,x,z){
 const dir=side?1:-1
 const judge=kind==='throw'?sign(x):kind==='offside'?-dir:sign(z)
 for(const o of m.officials){
  o.signal=null
  if(o.edge&&o.edge!==judge)continue
  if(o.edge&&['freeKick','penalty'].includes(kind))continue
  o.signal={kind,dir,until:m.clock+1.72}
 }
 if(kind!=='throw')m.notify('whistle')
}

// The assistants track opposite halves along the defensive line. The referee
// takes the other side of play and leaves a corridor for the next pass.
export function trackOfficials(m,dt){
 const b=m.ball
 for(const o of m.officials){
  if(o.signal&&m.clock>o.signal.until)o.signal=null
  let x,z
  if(o.edge){
   const dir=o.edge
   x=dir*34.72
   z=dir*clamp(max(b.z*dir,line(m.players,dir)),0,52.5)
  }else{
   x=clamp(b.x*.72+(b.x>2?-7:7),-26,26)
   z=clamp(b.z*.83-4*(m.owner||m.last||m.me).dir,-39,39)
   for(const p of m.players)if(distance(o,p)<1.85){
    x+=(o.x-p.x)*2;z+=(o.z-p.z)*2
   }
  }
  const gap=Math.hypot(x-o.x,z-o.z),speed=min(8.4,2.6*gap),v=speed/max(.01,gap)
  o.vx+=(v*(x-o.x)-o.vx)*dt*9;o.vz+=(v*(z-o.z)-o.vz)*dt*9
  o.x+=dt*o.vx;o.z+=dt*o.vz
  const face=o.signal?(o.edge?-o.edge*Math.PI/2:atan2(0,o.signal.dir)):
   speed>2?atan2(o.vx,o.vz):atan2(b.x-o.x,b.z-o.z)
  const delta=face-o.face
  o.face+=atan2(Math.sin(delta),Math.cos(delta))*min(1,dt*13)
 }
}
