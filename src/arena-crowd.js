import {T,scene,cam,human,arc,box,group,quality,V} from './engine.js'
import {portraitCasting} from './residents.js'
import {clubs} from './data.js'
import {byId} from './cast-list.js'
import {pedestrianGear} from './umbrella.js'
import {alignFloor} from './soles.js'
import {gatesOpen,matchGuest} from './match-day.js'
import {gripAt,palmAxes} from './handcraft.js'
import {fanTime,fanSchedule,recordEntry,sampleTrip,sellers,wearsColours} from './fan-trips.js'
import {atShop,counters} from './ground-plan.js'

export function localActor(w,id){
 const club=clubs[w.c.club]
 const appearance=id===322?{identity:id,shirt:club[2],trim:club[3],pattern:w.c.club,club:club[1],name:'CISSÉ',num:w.c.num===6?8:6}:portraitCasting(id)
 const q=human(scene,{street:true,shirt:'#274452',trim:'#e4e6df',skin:id%3,hair:id%4,serial:id,
  ...appearance,age:byId.get(id).age})
 const o={id,i:id,q,onPlaza:true,x:0,z:0,elapsed:0,closed:true}
 w.walkers.push(o)
 return o
}
function entranceCard(o){
 const paper=group(o.q.bones.LHand,.124,.029,.004)
 box(paper,.161,.005,.084,0,0,0,'#fff6d9')
 box(paper,.023,.006,.086,-.052,0,0,'#1b90a1')
 for(let i=0;i<7;i++)box(paper,.003,.007,.059,.019+.008*i,0,0,'#1a2334')
 return paper
}
const pose=new T.Quaternion(),down=V(0,-1,0),along=V(),target=V()
function validateTicket(o){
 const {q,progress,action}=o
 const reach=action==='scan'?Math.min(1,progress*2.93,(1-progress)*3.38):0
 const weight=reach*reach*(3-2*reach)
 // Keep the paper attached to the left palm while the reader flashes.
 const p=.31+.291*weight
 palmAxes(pose,along.set(.17+.54*weight,-.64+.671*weight,.893).normalize(),down)
 gripAt(q,1,target.set(p,1.041+.289*weight,.238+.168*weight),pose,.23)
}
function stand(o,x,z){
 Object.assign(o,{x,z,staff:true,closed:false,action:'counter'})
 o.q.root.position.set(x,.023,z)
 return o
}
export class Crowd{
 constructor(w,club,arms){
  this.w=w;this.club=club;this.arms=arms
  this.lights=arms.map(row=>row.map(()=>0))
  this.actors=new Map()
  for(const [i,id] of sellers.entries()){
   const a=stand(localActor(w,id),i?29:counters[0],i?-31.196:-25.066)
   this.actors.set(id,a)
  }
 }
 update(dt,clock,arrival){
  const {w,actors}=this,{c}=w
  const open=w.arriving||gatesOpen(c)
  // Career time pauses at kickoff. People already at the readers still
  // need a few seconds to finish their walk clear of the gate.
  if(!w.arriving&&c.date>=c.next)this.extra=Math.min(32,(this.extra||0)+dt)
  const t=w.arriving?arrival:fanTime(c)+(this.extra||0)
  const day=open?'match':Math.floor(c.date/1440)
  const guest=open?matchGuest(c)?.id:undefined
  if(day!==this.day||guest!==this.guest){
   this.guest=guest
   this.schedule=fanSchedule(c,w.arriving)
   this.day=day
  }
  for(const line of this.lights)line.fill(0)
  for(const o of actors.values())if(!o.staff)o.closed=true
  for(const trip of this.schedule){
   const sample=sampleTrip(trip,t)
   if(!sample)continue
   const {action,progress,x,z,angle,speed}=sample,{side,lane,id}=trip
   let o=actors.get(id)
   if(!o){
    o=localActor(w,id)
    o.commuting=true
    if(o.q.bones?.LHand)o.ticket=entranceCard(o)
    actors.set(id,o)
   }
   if(action==='turnstile'||action==='scan'&&progress>.34)this.lights[side][lane]=action==='turnstile'?progress:.008
   if(!w.arriving&&action==='inside'&&o.action!=='inside')recordEntry(c,id)
   const buying=trip.kind==='jersey'
   if(!o.dressed&&open&&(!buying||t>trip.start+trip.stages.find(s=>s.action==='shop').end)&&wearsColours(id,o.q.identity?.base,buying)){
    o.q.changeLayer?.('support',this.club)
    o.dressed=true
   }
   if(o.ticket)o.ticket.visible=['scan','turnstile','queue','buy'].includes(action)
   const root=o.q.root
   if(o.action==null)root.rotation.y=angle
   root.rotation.y+=arc(root.rotation.y,angle)*(1-Math.exp(-dt*10))
   o.aboard=action==='alight'||action==='board'
   // Three steps from the vestibule floor to the paving.
   const step=o.aboard?Math.min(1,Math.max(0,(z-8.663)/.831)):0
   root.position.set(x,.023+.664*step,z)
   Object.assign(o,{x,z,action,progress,speed,closed:false,invited:trip.invited,kind:trip.kind})
  }
  for(const [i,row] of this.arms.entries())for(const [j,turn] of row.entries())turn(this.lights[i][j],open)
  for(const o of actors.values()){
   const {q,x,z}=o,root=q.root
   root.visible=!o.closed
   if(o.closed)continue
   const sq=(x-cam.position.x)**2+(z-cam.position.z)**2
   o.elapsed+=dt
   if(!o.awake||sq<(quality?245:144)||o.elapsed>.117){
    o.awake=true
    if(o.staff){
     const target=(x-c.x)**2+(z-c.z)**2<13?Math.atan2(c.x-x,c.z-z):.106*Math.sin(.6*clock+o.id)
     root.rotation.y+=arc(root.rotation.y,target)*(1-Math.exp(-o.elapsed*4))
    }
    const elapsed=Math.min(o.elapsed,.171)
    alignFloor(q,w.floors.height(x,z),.023,elapsed)
    q.animate(elapsed,o.speed||0,0,'',clock+o.id)
    if(!o.staff)pedestrianGear(w,o,w.weather.climate.now,elapsed,o.speed)
    if(o.ticket?.visible)validateTicket(o)
    o.elapsed=0
   }
  }
 }
 speaker(id){
  const {w}=this,{c}=w
  let best,score=Infinity
  for(const o of this.actors.values()){
   if(o.closed||o.aboard||id!=null&&id!==o.id||o.action==='inside'||atShop(o.x,o.z)!==atShop(c.x,c.z))continue
   const dx=o.x-c.x,dz=o.z-c.z,d=Math.hypot(dx,dz)
   if(d>(o.staff?3.53:2.477))continue
   const facing=(dx*Math.sin(w.yaw)-dz*Math.cos(w.yaw))/(d+.01)
   // A clerk behind a counter is farther away than a passing customer.
   // Prefer the clerk only while the player is looking straight at them.
   const k=d-.69*facing-(o.staff&&facing>.91&&Math.abs(dx)<.886?3.2:0)
   if(k<score){best=o;score=k}
  }
  return best
 }
}
