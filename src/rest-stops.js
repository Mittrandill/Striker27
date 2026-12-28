// Each stop has a public approach. Reserve space there for residents
// already on the way as well as the ones who have arrived.
const {abs,hypot,cos,sin}=Math
const seatOf=o=>o.atStop?o.bench:o.agenda?.step?.dest?.bench
const present=o=>!o.closed&&!o.aboard

function clear(r,o,x,z){
 if(r.nav.paths.hits(x,z,.285))return false
 for(const q of r.people){
  if(q===o||!present(q))continue
  const p=q.agenda.step?.dest||q
  if(abs(p.x-x)<.71&&abs(p.z-z)<.71&&hypot(p.x-x,p.z-z)<.71)return false
 }
 return true
}

function availableSeat(r,o,goal){
 const {w}=r
 let best,cost=Infinity
 for(const s of w.hot){
  // The middle two benches stay open for seaside dates.
  if(s.id!=='bench'||s.z!==21||abs(s.x)<8)continue
  if(hypot(w.c.x-s.x,w.c.z-s.z)<2.4||w.destination?.(s))continue
  if(r.people.some(q=>q!==o&&present(q)&&seatOf(q)?.x===s.x))continue
  const d=abs(s.x-goal.x)
  if(d>=cost||d>26)continue
  const side=(o.id+o.agenda.plan.day)%2?1:-1
  for(const sign of [side,-side]){
   const x=s.x+.396*sign,z=s.z+.824
   if(!clear(r,o,x,z))continue
   best={...goal,x,z,bench:{x:s.x,z:s.z,side:sign}}
   cost=d
   break
  }
 }
 return best
}

export function restStop(r,o,goal){
 if(goal.sandSlot!=null||goal.other!=null||o.agenda.plan.excursion)return goal
 if(goal.seaside&&!o.agenda.plan.wet){
  const seat=availableSeat(r,o,goal)
  if(seat)return seat
 }
 const [x,z]=r.nav.stoppingPoint(goal.x,goal.z)
 const landing=x===goal.x&&z===goal.z?goal:{...goal,x,z}
 if(clear(r,o,x,z))return landing
 // Fan out on the same side of the wall or street as the entrance.
 for(const radius of [.84,1.28,1.77,2.27,2.89,3.46]){
  for(let j=0;j<16;j++){
   const a=(o.id+j)*Math.PI/8
   const u=x+radius*cos(a),v=z+radius*sin(a)
   if(clear(r,o,u,v)&&r.nav.clear([x,z],[u,v]))return {...goal,x:u,z:v}
  }
 }
 // A narrow shop may need a queue that bends around a counter.
 // Only take a place that connects back to this stop on foot.
 for(const radius of [1.2,2.25,3.7]){
  for(let j=0;j<12;j++){
   const angle=(o.id+j)*Math.PI/6
   const [u,v]=r.nav.stoppingPoint(x+radius*cos(angle),z+radius*sin(angle))
   if(!clear(r,o,u,v))continue
   const path=r.nav.route(landing,{x:u,z:v})
   let a=x,b=z,walk=0
   for(const [px,pz,id] of path){
    if(id!=null){walk=Infinity;break}
    walk+=hypot(px-a,pz-b)
    a=px;b=pz
   }
   if(walk<5.4&&hypot(u-a,v-b)<.15)return {...goal,x:u,z:v}
  }
 }
 return landing
}

// Keep the walking target in front of the bench. Only the rig moves
// backwards over the seat, so the next walk starts outside its collider.
export function takeSeat(o,goal){
 const s=goal?.bench
 if(s&&s.z===21&&abs(s.side)===1&&abs(o.x-s.x)<.85&&abs(o.z-s.z-.824)<.46)o.bench={...s}
}

export function leaveSeat(o){
 if(!o.bench)return
 const {root,motion}=o.q
 if(motion&&o.bench.weight!=null)delete motion.seated
 root.position.set(o.x,0,o.z)
 o.bench=null
}

export function spaceBeside(w,s){
 if(s.id==='bench')for(const o of w.walkers){
  const b=seatOf(o)
  if(present(o)&&b?.x===s.x&&b.z===s.z)return s.x-.396*b.side
 }
 return s.x
}
