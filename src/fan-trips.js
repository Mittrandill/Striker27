import {portraitCasting} from './residents.js'
import {familyCast} from './farm-life.js'
import {doorTravel} from './train-clock.js'
import {gatesOpen,matchGuest,gateMinutes,arenaTrainTime} from './match-day.js'
import {bays,gateZ,counters,coachX,coachZ,stationMouth} from './ground-plan.js'

// One timetable per fixture. A saved visitor rejoins the same queue instead
// of watching every passenger appear at the train when a save is resumed.
const pool=[664,213,224,236,209,237,667,217,220,233,219,665,212,803,222,216,235,208,239,218,221,238,210,809,215,801,806,234,211,666,232,223,568,569,802,807]
export const sellers=[805,214]
export const lanes=[0,-2.064,2.064]
export const wearsColours=(id,base,shopped=false)=>(shopped||id%3===1)&&!['blue','pink','jacket','rose','trainer'].includes(base)

// Keep one animated row, even when both the Solis family and a named
// supporter attend. The ticket holder lifts the scarf in the middle.
export function frontCast(family,guest){
 const friends=[664,665,666,667,213,224,236].filter(id=>id!==guest?.id)
 function neighbour(id=friends.shift()){
  return {street:true,serial:id,skin:id%3,hair:id%4,...portraitCasting(id)}
 }
 const row=family?[familyCast(1),familyCast(2),familyCast(0)]:[]
 if(guest)row.splice(family?1:0,0,neighbour(guest.id))
 if(!family)row.unshift(neighbour())
 while(row.length<7)row.push(neighbour())
 return row
}

export function supporterTrip(id,side,lane,kind,scan,invited=false){
 const sign=side?1:-1,bay=bays[side],x=bay+lanes[lane]
 const speed=1.162+.062*(id%6),stages=[]
 let seconds=0
 function move(u,v,action='walk',pace=speed,wait=0){
  const [a,b]=stages.at(-1)?.to||[u,v],delta=Math.hypot(u-a,v-b)
  const duration=wait||delta/pace
  stages.push({from:[a,b],to:[u,v],start:seconds,end:seconds+duration,action,pace:wait?0:pace})
  seconds+=duration
 }
 const stop=(x,z,wait,name)=>move(x,z,name,0,wait)
 const door=(id%2?12.759:2.661)*sign
 move(door,7.055)
 move(door,2.87)
 move(bay+lanes[lane]*.58,1.1)
 move(bay+lanes[lane]*.58,-11.92)
 stop(bay+lanes[lane]*.58,-11.92,.67+(id%4)*.31,'crossing')
 move(bay+lanes[lane]*.58,-20.648)
 if(kind==='ticket'){
  move(-25.581,-20.748)
  move(counters[1],-22.653)
  stop(counters[1],-22.653,2.94,'buy')
  move(-25.113,-21.787)
  move(-17.818,-21.84)
 }
 if(kind==='jersey'){
  move(26.394,-20.876)
  move(28.156,-23.87)
  move(28.156,-26.79)
  stop(28.156,-26.79,1.808,'browse')
  move(29.474,-29.122)
  stop(29.474,-29.122,3.03,'shop')
  move(30.295,-27.586)
  move(30.295,-23.041)
  move(26.567,-21.87)
  move(17.823,-21.684)
 }
 move(x,-22.598)
 move(x,gateZ+1.035,'queue',1.079)
 const trigger=seconds
 stop(x,gateZ+1.035,1.124,'scan')
 move(x,gateZ-1.035,'turnstile',1.22)
 const exit=lane?lane===1?-1:1:sign
 const hall=lane?-32.207:-33.588
 move(x,hall,'inside')
 move(bay+exit*6.681,hall,'inside')
 return {id,side,lane,kind,invited,scan,stages,start:scan-trigger,end:scan+seconds-trigger}
}
export function sampleTrip(t,clock){
 if(clock<t.start||clock>=t.end)return
 const elapsed=clock-t.start
 const stage=t.stages.find(p=>p.end>elapsed)
 if(!stage)return
 const progress=(elapsed-stage.start)/(stage.end-stage.start)
 const [x,z]=stage.from,dx=stage.to[0]-x,dz=stage.to[1]-z
 return {x:x+dx*progress,z:z+dz*progress,angle:dx||dz?Math.atan2(dx,dz):stage.action==='browse'?-Math.PI*.5:Math.PI,
  speed:stage.pace,action:stage.action,progress}
}

export const coachCentre=seconds=>coachX+Math.max(0,7-seconds)**2*1.061

// Fit the stagger to each walking speed. Compare only the common time on
// two straight segments, including the point of closest approach.
function near(a,b){
 if(a.side!==b.side||a.end<=b.start||b.end<=a.start)return false
 if(a.lane===b.lane&&Math.abs(a.scan-b.scan)<3.42)return true
 for(const u of a.stages)for(const v of b.stages){
  const lo=Math.max(a.start+u.start,b.start+v.start),hi=Math.min(a.start+u.end,b.start+v.end)
  if(hi<=lo)continue
  const pos=(stage,t,i)=>stage.from[i]+(stage.to[i]-stage.from[i])*((t-stage.start)/(stage.end-stage.start))
  const d=(time,i)=>pos(u,time-a.start,i)-pos(v,time-b.start,i)
  const x=d(lo,0),z=d(lo,1),dx=d(hi,0)-x,dz=d(hi,1)-z
  const t=Math.min(1,Math.max(0,-(x*dx+z*dz)/(dx*dx+dz*dz||1)))
  if((x+dx*t)**2+(z+dz*t)**2<.56**2)return true
 }
 return false
}
function nearCoach(a){
 if(!a.side)return false
 for(let t=0;t<7;t+=.08){
  const u=sampleTrip(a,t)
  if(u&&Math.abs(u.x-coachCentre(t))<6.46&&Math.abs(u.z-coachZ)<2.08)return true
 }
 return false
}
// Connect each visit to the arena station. Use a carriage only if its
// doors stay clear for the full descent. Other walkers arrive from the
// covered passages, without changing their turnstile appointment.
function access(trip,base){
 const {stages,start,side,lane}=trip
 const returning=stages.at(-1).action==='leave'
 const route=stages.slice(3,returning?-2:undefined)
 const pace=stages[1].pace
 const sign=side?1:-1
 const [door,z]=stages[1].from
 const seconds=2.76
 function link(back){
  const junction=back?route.at(-1).to:route[0].from
  let t=back?route.at(-1).end:route[0].start
  const time=base+1.1*(back?trip.end:start)
  const entry=back?time:time-seconds*1.1,exit=back?time+seconds*1.1:time
  const rail=doorTravel(entry)>.99&&doorTravel(exit)>.99
  const mouth=stationMouth+lanes[back?2:lane]*.317
  const path=rail?[[door,2.87],[door,z],[door,10.52]]:
   [[mouth*sign,2.121+(back?.632:0)],[mouth*sign,6.358],[sign*(stationMouth+3.024),6.358]]
  let p=junction
  for(const [i,q] of path.entries()){
   const aboard=rail&&i===2
   const dist=Math.hypot(q[0]-p[0],q[1]-p[1]),duration=aboard?seconds:dist/pace
   const action=aboard?back?'board':'alight':back?'leave':'walk'
   const speed=dist/duration
   if(back)route.push({from:p,to:q,action,start:t,end:t+=duration,pace:speed})
   else route.unshift({from:q,to:p,action,end:t,start:t-=duration,pace:speed})
   p=q
  }
 }
 link(false)
 if(returning)link(true)
 const first=route[0].start,last=route.at(-1).end
 return {...trip,start:start+first,end:start+last,
  stages:route.map(s=>({...s,start:s.start-first,end:s.end-first}))}
}

function stagger(list,coach=false,base=0){
 const result=[]
 for(const trip of list){
  let a=trip
  for(let i=0;i<50;i++){
   if(!coach)a=access(a,base)
   if(!result.some(b=>near(a,b))&&(!coach||!nearCoach(a))){
    result.push(a)
    break
   }
   const delta=.416*(i%2?-1:1)*(1+(i>>1))
   a={...trip,scan:trip.scan+delta,start:trip.start+delta,end:trip.end+delta}
  }
 }
 return result
}
export function fanSchedule(c,arriving){
 const invited=matchGuest(c)?.id
 const remembered=c.arena?.admission?.at===c.next?c.arena.admission.ids:[]
 const omit=arriving?remembered:[]
 const out=[],n=pool.length
 const offset=(c.round*7+c.season*5+c.club*3)%n
 const actors=Array.from({length:n},(_,i)=>pool[(offset+i)%n]).filter(id=>id!==invited&&!omit.includes(id))
 if(arriving){
  // Let the coach pass before anyone crosses the service lane on the
  // east side. A west-side closeup shows the guest using the ticket.
  const lead=invited&&!omit.includes(invited)?invited:actors.shift()
  if(lead)out.push(supporterTrip(lead,0,0,'pass',2.375,lead===invited))
  const spots=[[0,1,'ticket',1.28],[0,2,'pass',4.922],[1,2,'pass',2.51],[1,0,'pass',.275],[1,1,'pass',4.98],
   [0,0,'pass',6.931],[0,1,'pass',5.341],[0,2,'pass',8.98],[1,2,'pass',6.69],[1,0,'pass',4.59],
   [1,1,'pass',14.67],[0,1,'ticket',16.9],[0,0,'pass',12.407],[1,2,'jersey',23.4],[0,1,'ticket',21.71]]
  for(const [i,slot] of spots.entries())if(actors[i])out.push(supporterTrip(actors[i],...slot))
  return stagger(out,true)
 }
 if(gatesOpen(c)){
  const max=gateMinutes/1.1
  if(invited)out.push(supporterTrip(invited,0,0,'pass',max-11.2,true))
  for(const [i,id] of actors.entries()){
   const side=i%2,lane=(i>>1)%3,kind=i%8===2?'ticket':i%10===3?'jersey':'pass'
   out.push(supporterTrip(id,side,lane,kind,(i+.58)*(max-4.16)/actors.length))
  }
 }else{
  // Visitors on non-match days buy a tour or a shirt, then return to the
  // station. They never get through a closed match turnstile.
  // Anchor the whole day's visits to midnight. Rebuilding a rolling
  // slice of the timetable can change a pedestrian's earlier crossing
  // slot as soon as the previous group drops out of the slice.
  const day=Math.floor(c.date/1440)
  for(let k=0;k<actors.length;k++){
   const id=actors[(day*7+k)%actors.length]
   const side=(k+day)%2
   const t=supporterTrip(id,side,1,side?'jersey':'ticket',0)
   const start=(day*1440+415+k*24.5)/1.1
   const stop=t.stages.findIndex(v=>v.action===(side?'shop':'buy'))
   const seq=t.stages.slice(0,stop+1),back=[]
   let end=seq.at(-1).end
   // Leave on the other half of the crossing so shoppers can pass
   // the next group coming from the station.
   const outwards=supporterTrip(id,side,2,t.kind,0)
   for(const v of outwards.stages.slice(1,stop).reverse()){
    if(!v.pace)continue
    back.push({...v,from:v.to,to:v.from,action:'leave',start:end,end:end+=v.end-v.start})
   }
   out.push({...t,stages:[...seq,...back],start,scan:start+seq.at(-1).end,end:start+end})
  }
 }
 return stagger(out,false,arenaTrainTime(c,gatesOpen(c)?c.next-gateMinutes:0))
}

export function recordEntry(c,id){
 const arena=c.arena??={}
 if(arena.admission?.at!==c.next)arena.admission={at:c.next,ids:[]}
 const list=arena.admission.ids
 if(!list.includes(id))list.push(id)
}
export const fanTime=c=>gatesOpen(c)?(c.date-c.next+gateMinutes)/1.1:c.date/1.1
