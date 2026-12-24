import {clamp} from './data.js'
import {distance,flight} from './football.js'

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
 // Match the dangerous runners first, one marker per runner. Start from
 // the back four and pivots, leaving a winger available for the outlet.
 const runners=plan.runners
 runners.length=0
 for(let i=1;i<11;i++){
  const r=m.players[11*q.side+i]
  if(r===q||r.stun||r.challenge||r.z*dir<max(-5,depth-14))continue
  r.threat=r.z*dir-abs(r.x)*.32+(i===10?4:0)
  runners.push(r)
 }
 runners.sort((a,b)=>b.threat-a.threat)
 for(let i=start+1;i<start+11;i++)m.players[i].mark=null
 for(const r of runners){
  let best=17,marker
  const pair=m.players[start].system===2
  for(let i=start+1;i<=start+(pair?9:7);i++){
   const p=m.players[i]
   if(pair&&p.j===7)continue
   if(p.mark||p===press||p===cover||!available(m,p))continue
   const lane=abs(-p.ax*p.dir-r.x)
   const cost=distance(p,r)+lane*.29+(p.j<=4&&r.z*dir<depth-4?7:0)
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
   if(!available(m,p)||p===m.last&&m.block>-.23||p===m.rebound&&m.block>0)continue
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

export function shape(m){
 const plan=m.tactics??={runners:[],chase:[{},{}],next:0}
 const q=m.owner
 if(plan.owner===q&&plan.last===m.last&&plan.rebound===m.rebound&&m.clock<plan.next&&
    (!plan.press||available(m,plan.press)))return plan
 plan.owner=q;plan.last=m.last;plan.rebound=m.rebound;plan.next=m.clock+.091
 if(q?.keeper==='hold'){
  plan.press=plan.cover=null
  for(const p of m.players)p.mark=null
 }else if(q)assign(m,plan,q)
 else{
  plan.press=plan.cover=null
  intercept(m,plan)
 }
 return plan
}

export function defend(m,p,plan,pace){
 const b=m.ball,q=m.owner,dir=-p.dir,depth=b.z*dir
 const gap=distance(p,b),ahead=(p.z-b.z)*dir
 if(q&&plan.press===p){
  // Get across the run first, then step through the exposed ball. Braking
  // takes place before contact, not while chasing a moving target from behind.
  const lead=clamp((gap-.6)/12+abs(p.x-b.x)*.039,.035,1.04)
  const approach=clamp((gap-1.25)/3,0,1)
  const x=b.x+q.vx*lead-clamp(b.x*.034,-.44,.44)*approach
  const z=b.z+q.vz*lead+dir*approach*.67
  return {x,z,pace:pace+1.73,watch:gap<3.6&&ahead>-.25}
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
 const pair=p.system===2,pivots=p.system===1
 const line=clamp((pivots?20:18)+depth*.54,-8,40)
 let x,z
 if(p.j<=4){
  const full=abs(p.ax)>15
  x=flank*(full?(near?19:14):5.9)+b.x*(full?.27:.24)
  z=line-(full?1.6:0)
 }else if(pair){
  const striker=p.j===7||p.j===10
  x=striker?(p.j===7?p.dir:-p.dir)*6+b.x*.31:flank*(p.j>=8?18:6.2)+b.x*.25
  z=line-(striker?23:9)
 }else if(pivots&&p.j<=6){
  x=flank*6.3+b.x*.24
  z=line-(near?8:6.5)
 }else if(p.j<=7){
  x=flank*9.6+b.x*(p.j===7?.48:.34)
  z=line-(p.j===7?13:8.7)
 }else{
  x=flank*17+b.x*.29
  z=line-(p.j===10?26:pivots?13:18)
 }
 if(q&&p.mark){
  const r=p.mark
  const danger=clamp((r.z*dir+4)/37,0,1)
  const weight=.5+.45*danger
  const inside=r.x*.92+r.vx*.22
  const goalSide=r.z*dir+clamp(r.vz*dir*.32,0,2.4)+1.36
  x+=(inside-x)*weight
  z+=(goalSide-z)*weight
 }
 return {x:clamp(x,-31,31),z:dir*clamp(z,-44,49),pace:pace+(ahead<0?.91:0)}
}
