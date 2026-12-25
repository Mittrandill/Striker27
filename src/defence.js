import {clamp} from './data.js'
import {distance,flight} from './football.js'
import {systems,PRESS,COUNTER} from './formations.js'

const {abs,max,min,hypot,sign}=Math
const available=(m,p)=>p.j&&p!==m.me&&!p.stun&&!p.challenge&&!p.kick

// Estimate the time to reach a point with a running start. A player already
// running the wrong way must brake before he can close the gap.
function arrival(p,x,z){
 const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz)
 const closing=(dx*p.vx+dz*p.vz)/max(.1,d)
 return max(0,d-.48)/7.2+clamp((6.9-closing)/32,0,.44)*min(1,d*.66)
}

// Choose a challenger by time to the carrier's path, not just distance to
// his back. Reassess immediately when beaten, otherwise favour continuity.
function assign(m,plan,q){
 const b=m.ball,dir=q.dir,forward=max(0,q.vz*dir)
 let first=Infinity,second=Infinity,press,cover
 const start=11*(1-q.side)
 for(let i=start+1;i<start+11;i++){
  const p=m.players[i]
  if(!available(m,p))continue
  const gap=distance(p,b),lead=clamp(gap/13,.04,1.18)
  const ahead=(p.z-b.z)*dir
  const behind=clamp((.5-ahead)/3,0,1)*forward*.21
  const recovery=clamp(p.recover-m.clock,0,1)
  const cost=arrival(p,b.x+q.vx*lead,b.z+q.vz*lead)+behind+recovery
    -(p===plan.press&&ahead>-.38?.22:0)
  if(cost<first){first=cost;press=p}
 }
 const depth=b.z*dir
 const x=clamp(b.x+q.vx*.55-clamp(b.x*.11,-1.65,1.65),-31,31)
 const z=dir*min(49,depth+clamp(4.8+forward*.37,3.4,7.8))
 for(let i=start+1;i<start+11;i++){
  const p=m.players[i]
  if(p===press||!available(m,p))continue
  const behind=clamp((b.z-p.z)*dir+.7,0,6)
  const cost=arrival(p,x,z)+behind*.49-(p===plan.cover?.23:0)
  if(cost<second){second=cost;cover=p}
 }
 plan.press=press;plan.cover=cover
 // A pressing midfielder screens the easiest outlet after a turnover.
 // Never pull the covering player or the last line out to double-team.
 const high=m.approaches[1-q.side]===PRESS
 plan.screen=null
 if(high&&m.clock-m.turnover<2.8&&depth<28||q.side===1&&m.keys.finesse){
  let cost=Infinity
  for(let i=start+1;i<start+11;i++){
   const p=m.players[i]
   if(!available(m,p)||p===press||p===cover||p.job==='cb'||p.job==='dm')continue
   const gap=distance(p,b)
   if(gap<14&&gap<cost){plan.screen=p;cost=gap}
  }
  if(plan.screen){
   let best=Infinity
   plan.outletMark=null
   for(let i=1;i<11;i++){
    const r=m.players[11*q.side+i]
    if(r===q||r.stun||r.challenge)continue
    const gap=distance(b,r)
    if(gap<3||gap>20)continue
    const cost=gap*.6+distance(plan.screen,r)*.5-1.5*clamp((r.z-b.z)*dir,-1,1)
    if(cost<best){plan.outletMark=r;best=cost}
   }
  }
 }
 // Predict the next stride, especially a runner attacking the back post.
 const runners=plan.runners
 runners.length=0
 for(let i=1;i<11;i++){
  const r=m.players[11*q.side+i]
  if(r===q||r.stun||r.challenge||r.z*dir<max(-5,depth-14))continue
  r.threat=r.z*dir-abs(r.x+r.vx*.42)*.38+max(0,r.vz*dir)*.76+(r.job==='st'||r.job==='ss'?3:0)
  runners.push(r)
 }
 runners.sort((a,b)=>b.threat-a.threat)
 for(let i=start+1;i<start+11;i++){
  const p=m.players[i]
  p.previousMark=p.mark;p.mark=null
 }
 for(const r of runners){
  let best=r.threat>29?22:17,marker
  for(let i=start+1;i<start+11;i++){
   const p=m.players[i]
   if(p.job==='ss'||p.job==='st'||p.job==='wing'&&depth<20)continue
   if(p.mark||p===press||p===cover||p===plan.screen||!available(m,p))continue
   const lane=abs(-p.ax*p.dir-r.x)
   const cost=hypot(p.x-r.x-r.vx*.37,p.z-r.z-r.vz*.4-dir)+lane*.24
    +(p.job==='cb'&&(r.z*dir<depth-4||abs(r.x)>19)?7:0)-(p.previousMark===r?2.8:0)
   if(cost<best){best=cost;marker=p}
  }
  if(marker)marker.mark=r
 }
}

// Sample the real trajectory (including drag, spin and bounces) once for
// both teams. The closest reachable interception can be well ahead of a pass.
function intercept(m,plan){
 const ball={...m.ball}
 const costs=[Infinity,Infinity]
 const chase=plan.chase
 for(const c of chase)c.player=null
 for(let n=0;n<=12;n++){
  const t=n*.09
  if(n)flight(ball,.09)
  if(abs(ball.x)>34.12||abs(ball.z)>52.62)break
  if(ball.y>2.18)continue
  for(const p of m.players){
   if(!available(m,p)||!m.second&&p===m.last&&m.block>-.23||p===m.rebound&&m.block>0)continue
   if(m.offside?.includes(p))continue
   if(p.side===m.last?.side&&m.receiver&&p!==m.receiver&&m.flightTime<.85)continue
   if(p.side!==m.last?.side&&m.flightTime<.12&&distance(p,m.ball)>3.4)continue
   const side=p.side,eta=arrival(p,ball.x,ball.z)
   const cost=t+max(0,eta-t)*1.72+(ball.y>1.25?.09:0)-(p===m.receiver?.18:0)
   if(cost>=costs[side])continue
   const c=chase[side]
   c.player=p;c.x=ball.x;c.z=ball.z;costs[side]=cost
  }
 }
}

// The primary pair contest the ball. A different forward attacks the
// opposite post while a spare defender protects the space behind the duel.
function boxRuns(m,plan){
 const b=m.ball,side=m.last?.side
 const cross=m.receiver&&m.target?.mode==='cross'
 if(side==null||!m.second&&!cross&&!m.shot)return
 const dir=m.last.dir
 if(b.z*dir<29||m.second&&(abs(b.x)>19||b.z*dir<34))return
 const primary=plan.chase[side]
 const ballSide=sign(cross?m.launch?.x:primary.player?primary.x:b.x)||sign(b.vx)||1
 const depth=cross?m.target.z*dir:primary.player?primary.z*dir:b.z*dir
 const far=-ballSide*3.65,run=dir*clamp(depth+1.2,44,48.1)
 const cover=dir*clamp(depth+3.7,45.6,50.5)
 let attackCost=2.9,coverCost=2.6
 for(const p of m.players){
  if(!available(m,p)||p===m.receiver||p===plan.chase[p.side].player||m.offside?.includes(p))continue
  if(p.side===side){
   if(p.job==='cb'||p.job==='dm'||p.z*dir<27)continue
   const cost=arrival(p,far,run)
   if(cost<attackCost){
    plan.farPost={p,x:far,z:run}
    attackCost=cost
   }
  }else{
   const cost=arrival(p,far*.51,cover)
   if(cost<coverCost){
    plan.guard={p,x:far*.51,z:cover}
    coverCost=cost
   }
  }
 }
}

export function shape(m){
 const plan=m.tactics??={runners:[],chase:[{},{}],next:0}
 const q=m.owner
 if(plan.owner===q&&plan.last===m.last&&plan.rebound===m.rebound&&plan.second===m.second&&m.clock<plan.next&&
    (!plan.press||available(m,plan.press)))return plan
 plan.owner=q;plan.last=m.last;plan.rebound=m.rebound;plan.next=m.clock+.091
 plan.guard=plan.farPost=null;plan.second=m.second
 if(q?.keeper==='hold'){
  plan.press=plan.cover=plan.screen=null
  for(const p of m.players)p.mark=null
 }else if(q)assign(m,plan,q)
 else{
  plan.press=plan.cover=plan.screen=null
  intercept(m,plan)
  boxRuns(m,plan)
 }
 return plan
}

export function defend(m,p,plan,pace){
 const b=m.ball,q=m.owner,dir=-p.dir,depth=b.z*dir
 const gap=distance(p,b),ahead=(p.z-b.z)*dir
 const approach=m.approaches[p.side]
 if(q&&plan.press===p){
  // Get across the run first, then step through the exposed ball. Braking
  // takes place before contact, not while chasing a moving target from behind.
  const lead=clamp((gap-.6)/12+abs(p.x-b.x)*.039,.035,1.04)
  const step=clamp((gap-1.25)/3,0,1)
  const x=b.x+q.vx*lead-clamp(b.x*.034,-.44,.44)*step
  const z=b.z+q.vz*lead+dir*step*.67
  const delay=approach===COUNTER&&depth< -9&&gap>9
  // When a winger closes the ball down, protect the cut inside. With
  // the ball tucked away jockey for one step instead of diving past him.
  const show=abs(b.x)>9&&ahead>-.4&&depth<39
  const loose=distance(q,b)>.56||q.action?.kind==='prepare'
  const contain=gap<4.2&&ahead>.7&&q.vz*dir<2.2&&!loose&&q.age<.61&&approach!==PRESS&&depth<31
  const inside=show?clamp(gap-1.15,0,1)*sign(b.x)*.38:0
  return {x:x-inside,z:z+dir*(delay?4:contain?.98:0),
   pace:delay?pace:contain?4.25:pace+1.73,watch:gap<4.1&&ahead>-.25}
 }
 if(q&&plan.screen===p){
  if(plan.outletMark){
   const r=plan.outletMark,u=min(.68,3.4/max(1,distance(b,r)))
   return {x:b.x+u*(r.x+r.vx*.25-b.x),z:b.z+u*(r.z+r.vz*.25-b.z),pace:pace+1.12,watch:gap<5}
  }
  const x=clamp(b.x+q.vx*.25-clamp(b.x*.23,-3.2,3.2),-31,31)
  const z=dir*min(49,depth+2.1)
  return {x,z,pace:pace+1.12,watch:gap<4}
 }
 if(q&&plan.cover===p){
  const run=max(0,q.vz*dir)
  // Hold a second line behind a teammate who is stepping out. Collapse
  // that gap only when the carrier has actually beaten the press.
  const front=plan.press?(plan.press.z-b.z)*dir:-1
  const exposed=front<-.3||abs(plan.press.x-b.x)>6.5
  const cushion=exposed?2.4:min(10,max(3.5+run*.31,front+3.4))
  const x=clamp(b.x+q.vx*.49-clamp(b.x*.12,-1.55,1.55),-31,31)
  const z=dir*min(49,depth+cushion)
  return {x,z,pace:pace+1.34,watch:gap<6&&ahead>1}
 }
 // Keep compact vertical gaps and a ceiling on how deep the line drops.
 // The far fullback tucks in; midfield protects the passing lanes.
 const flank=-sign(p.ax)*p.dir,near=flank*b.x>0
 const system=systems[p.system],job=p.job
 const shift=(approach===PRESS?-5.2:approach===COUNTER?4.4:0)+(p.system===7?4:p.system===1?2:0)
 const threat=q?max(0,q.vz*dir):0
 const line=clamp(18+depth*.54+shift*clamp((37-depth)/17,0,1)+max(0,threat-3)*.55,-8,42)
 const tuck=clamp((depth-19)/20,0,1)
 let x,z
 if(job==='cb'){
  x=flank*(system.trio?10:5.9)+b.x*.24
  z=line+(system.trio&&!flank?1:0)
 }else if(job==='fb'||job==='wb'){
  const high=job==='wb'&&p.system!==7&&depth<16
  x=flank*(near?19:14-4*tuck)+b.x*.27
  z=line-(high?6.2:job==='wb'?0:1.6)
 }else if(job==='dm'){
  x=flank*6.3+b.x*.24
  z=line-(near?8:6.5)
 }else if(job==='cm'||job==='am'){
  x=flank*(p.system===2?6.2:9.6)+b.x*(job==='am'?.48:.34)
  z=line-(job==='am'?13:9)
 }else if(job==='wide'||job==='wing'){
  x=flank*(18-tuck*4)+b.x*.27
  z=line-(job==='wide'?9:p.system===1?13:18)
 }else{
  const lateral=system.partnerSide*dir*(job==='ss'?1:-1)
  x=lateral*6+b.x*.31
  z=line-(system.pair?23:26)
 }
 // Continue tracking on the flight of the pass unless assigned to
 // intercept. A defender covering the cutback needn't chase the cross.
 if((q||m.receiver)&&p.mark&&p.mark.side!==p.side){
  const r=p.mark
  const danger=clamp((r.z*dir+4)/37,0,1)
  const weight=.33+.62*danger
  const inside=r.x*.92+r.vx*.31
  const goalSide=r.z*dir+clamp(r.vz*dir*.4,0,2.6)+1.36
  x+=(inside-x)*weight
  z+=(goalSide-z)*weight
 }
 const beaten=ahead<0||p.mark&&(p.mark.z-p.z)*dir> -1&&p.mark.vz*dir>2
 const recovery=m.clock-m.turnover<2.4&&(z-p.z*dir)>5
 return {x:clamp(x,-31,31),z:dir*clamp(z,-44,49),pace:pace+(beaten||recovery?.91:0)}
}
