import {clamp} from './data.js'
import {flight} from './football.js'

const {abs,min,max,hypot,sign}=Math

// Choose a point in the runner's stride. Let him peel away from a close
// marker, but keep the target reachable for a stationary or turning player.
function run(m,p,q){
 const b=m.ball,d=p.dir,range=hypot(b.x-q.x,b.z-q.z)
 const time=clamp(range/19,.86,1.94)
 const lead=clamp(time*.41,.24,.71)
 const x=clamp(q.x+q.vx*lead*.67-clamp(q.x*.18,-1.4,1.4),-8,8)
 const depth=clamp(q.z*d+clamp(1.95+q.vz*d*lead,.3,4.7),38,48.3)
 let best=-Infinity,target
 for(const offset of [0,1.65,-1.65]){
  const lateral=x+offset
  const forward=depth-abs(offset)*.27
  const travel=hypot(lateral-q.x,forward-q.z*d)
  let room=4
  for(const r of m.players){
   if(r.side===p.side||!r.j||r.stun)continue
   room=min(room,hypot(lateral-r.x-r.vx*.35,forward*d-r.z-r.vz*.35))
  }
  const score=min(room,2.8)-abs(offset)*.47-abs(lateral)*.058-max(0,travel-time*4.3)*2
  if(score>best){best=score;target={x:lateral,z:forward*d,mode:'cross'}}
 }
 return target
}

// Solve against live drag and wind at kick time. Keep the apex and the
// descending contact separate so the receiver can attack a curling ball.
export function cross(m,p,q){
 const b=m.ball,t=run(m,p,q),d=p.dir,corner=m.restart==='corner'
 const distance=hypot(t.x-b.x,t.z-b.z)
 const driven=!corner&&distance<17&&b.z*d>41
 const duration=clamp(distance/(driven?20:18.6),driven?.66:1.02,2.12)
 t.duration=duration
 const height=driven?.96:corner?1.99:1.82
 const spin=sign(b.x)*d*(b.z*d>44?.24:-.27)
 const lift=4.905*duration+(height-b.y)/duration
 let vx=(t.x-b.x)/duration,vz=(t.z-b.z)/duration
 for(let i=0;i<2;i++){
  const probe={...b,vx,vz,vy:lift,spin,dip:0}
  flight(probe,duration)
  vx+=(t.x-probe.x)/duration
  vz+=(t.z-probe.z)/duration
 }
 m.give(p,b.x+vx,b.z+vz,hypot(vx,vz),lift,'cross')
 b.spin=spin
 m.receiver=q;m.target=t
 if(driven)return
 // A keeper owns only the part of the arc he could actually reach.
 // Forecast one descent per cross, never per player or render frame.
 const probe={...b}
 const g=m.players[11*(1-p.side)]
 for(let i=1;i<=Math.ceil(duration*60);i++){
  flight(probe,1/60)
  if(probe.vy>=0||probe.y>2.36)continue
  const time=i/60,depth=52.5-probe.z*d
  const x=probe.x,z=probe.z+d*.31
  const dx=x-g.x,dz=z-g.z,gap=hypot(dx,dz)
  const towards=(g.vx*dx+g.vz*dz)/max(.1,gap)
  const reach=(time-.12)*5.7-clamp(5.7-towards,0,10)**2/(22*m.pitch.traction)
  if(depth>.65&&depth<7.6&&abs(x)<6.4&&gap<reach+.19){
   t.claim={x,z,time}
  }
  break
 }
}
