import {interruption,expired,dangerousRestart} from './match-time.js'
import {clamp} from './data.js'
import {distance as dist,laneRisk,passTarget} from './football.js'
import {signal} from './officials.js'
import {resetContact} from './footwork.js'

const {sin,cos,hypot,sign,abs,min,max,atan2}=Math
export const restarts={corner:'Korner',goalKick:'Kale vuruşu',throw:'Taç',freeKick:'Serbest vuruş',penalty:'Penaltı',offside:'Ofsayt'}

function place(p,x,z,face){
 Object.assign(p,{x,z,vx:0,vz:0,face})
}

export function setPiece(m,kind,side,x,z,victim){
 const dir=side?1:-1,spot={x,z},throwing=kind==='throw',corner=kind==='corner'
 const goal=dir*52.5,penalty=kind==='penalty'
 // No teleport to a throw or goal kick after the last attack.
 if(m.stoppage&&expired(m)&&!dangerousRestart({kind,range:hypot(x,z-goal)}))return m.finishPeriod()
 interruption(m,kind)
 if(m.stoppage)m.stoppage.last=null
 if(penalty){x=0;z=dir*41.5}
 const mates=m.players.filter(p=>p.side===side&&p.j).sort((a,b)=>dist(a,spot)-dist(b,spot))
 const back=m.players.filter(p=>p.side!==side&&p.j).sort((a,b)=>dist(a,spot)-dist(b,spot))
 const taker=kind==='goalKick'?m.players[side*11]:victim||mates[0]
 const others=mates.filter(p=>p!==taker)
 const range=hypot(x,z-goal)
 const facing=throwing?atan2(-x,-z*.27):corner?atan2(-x,dir*44-z):atan2(-x,goal-z)
 m.last=m.queued=m.passer=m.offside=null
 m.take(taker)
 m.turnover=-Infinity;m.tactics=null
 m.restart=kind;m.hold=0;m.skill=0
 const wall=[]
 for(const p of m.players){
  p.action=p.challenge=p.save=p.protect=p.mark=p.scanOwner=null
  resetContact(p);p.recover=0
  p.vx=p.vz=p.stun=p.kick=0
  if(!p.j){p.keeper='ready';p.delivery=p.gather=p.cradle=p.air=null}
 }
 const lead=throwing?0:corner?1.47:2.24
 const startX=throwing?sign(x)*34.23:x-lead*sin(facing),startZ=z-lead*cos(facing)-(corner?dir*.6:0)
 place(taker,startX,startZ,facing)
 Object.assign(m.ball,{x:throwing?startX:x,z,y:throwing?1.94:.12,vx:0,vz:0,vy:0,spin:0})
 const keeper=m.players[11*(1-side)]
 if(penalty||corner||range<33)place(keeper,penalty?0:sign(x)*.73,dir*(penalty?52.32:50.94),atan2(x,z-goal))
 if(corner){
  // Stagger the runs between near post, penalty spot and far post.
  for(const [i,u] of [3.3,-2.5,.28,6.7,-7.4].entries()){
   const a=others[i],q=back[i],dx=u*sign(x),dz=dir*(44.6-i*.9)
   place(a,dx,dz,facing+Math.PI);place(q,dx+.74*sign(x),dz+dir*1.24,facing+Math.PI)
  }
  place(others[5],x*.73,z*.91,facing+Math.PI)
 }else if(penalty){
  for(const [i,p] of [...others,...back].entries()){
   if(p.z*dir>32)place(p,1.26*(i-9),dir*(30+i%2),facing)
  }
 }else if(kind==='freeKick'&&range<33){
  for(let i=0;i<4;i++){
   const q=back[i],u=(i-1.5)*.65
   place(q,x+9.18*sin(facing)+u*cos(facing),z+9.18*cos(facing)-u*sin(facing),facing+Math.PI)
   wall.push(q)
  }
 }else if(throwing){
  place(others[0],x*.74,clamp(z+dir*5.3,-49,49),facing+Math.PI)
 }
 for(const p of back){
  const gap=hypot(p.x-x,p.z-z),clearance=throwing?2.15:9.15
  if(gap<clearance&&!wall.includes(p)){
   const a=atan2(p.x-x,p.z-z)
   place(p,clamp(x+sin(a)*clearance,-33,33),clamp(z+cos(a)*clearance,-51,51),a+Math.PI)
  }
 }
 m.dead={kind,x,y:m.ball.y,z,taker,others,startX,startZ,wall,facing,age:0,range,choice:null}
 if(kind==='freeKick'&&taker===m.me){
  m.dead.turn={base:facing,angle:0,held:0,direction:0}
  if(m.cam===2){m.viewYaw=facing;m.viewTilt=0}
 }
 if(!m.foul)signal(m,kind,side,x,z)
}

// Preserve the run-up bearing in pitch space. Brief taps make fine
// adjustments across the mouth of the goal. Holding the same direction
// lets the taker turn out wide and deliberately miss the posts.
export function turnKick(m,side,dt){
 const d=m.dead,k=d?.turn
 if(!k||d.run!=null||d.choice)return
 const first=side!==k.direction
 if(first){k.direction=side;k.held=0}
 if(!side)return
 const settle=clamp((k.held-.19)/.42,0,1)
 const wide=clamp((k.held-.81)/.63,0,1)
 const rate=(.162+settle*.144)*clamp(23/max(10,d.range),.61,1.47)+.773*wide
 const prev=k.angle
 k.angle=clamp(k.angle+side*(rate*dt+(first?.008:0)),-1.49,1.49)
 k.held+=dt
 d.facing=k.base-k.angle
 if(m.cam===2)m.viewYaw-=k.angle-prev
 d.startX=d.x-2.24*sin(d.facing)
 d.startZ=d.z-2.24*cos(d.facing)
 place(d.taker,d.startX,d.startZ,d.facing)
}

export function choose(m,mode,power=.6,aim=m.input()){
 const d=m.dead
 if(!d||d.run!=null)return
 if(d.kind==='throw')mode='throw'
 if(d.kind==='corner'&&(mode==='shot'||mode==='loft'))mode='cross'
 if(d.kind==='offside'&&mode==='shot')mode='short'
 if(d.kind==='penalty')mode='shot'
 if(d.turn&&mode==='shot')aim={bearing:d.facing,turn:d.turn.angle,range:d.range}
 d.choice={mode,power,aim,placed:d.taker===m.me&&m.keys.finesse,style:d.taker===m.me?m.shotStyle():'normal'}
 m.charge=0
}

function startRun(m,d){
 const p=d.taker,dir=p.dir
 if(!d.choice)choose(m,(d.kind==='corner'||d.kind==='goalKick')?'loft':d.kind==='freeKick'&&d.range<30?'shot':'short')
 const {mode,aim}=d.choice
 const manual=p===m.me
 if(mode!=='shot'){
  const available=d.others.filter(q=>dist(p,q)<(mode==='throw'?22:55))
  const best=available.sort((a,b)=>dist(a,p)-dist(b,p))[0]||d.others[0]
  let q
  if(d.request&&m.me!==p&&(mode!=='throw'||dist(p,m.me)<22))q=m.me
  else if(mode==='cross')q=d.others[aim.x*sign(d.x)<0?1:0]
  else if(manual&&(aim.x||aim.z))q=passTarget([...available,...m.players.filter(q=>q.side!==p.side)],p,aim,mode)
  else{
   let highest=-Infinity
   for(const a of available){
    const score=(a.z-p.z)*dir*.29-dist(a,p)*.3-12*laneRisk(m.players,p,a)
    if(score>highest){highest=score;q=a}
   }
  }
  d.target=q||best
  d.facing=atan2(d.target.x-p.x,d.target.z-p.z)
 }
 p.face=d.facing
 d.run=0;d.duration=mode==='throw'?.49:.58
 m.act(p,mode==='throw'?'throwIn':'runUp',d.duration)
}

export function restartStep(m,dt){
 const d=m.dead,p=d.taker
 d.age+=dt
 if(d.turn)turnKick(m,+!!m.keys.right-+!!m.keys.left,dt)
 if(m.charge){
  m.charge+=dt*1.09
  if(m.charge>=1)choose(m,'shot',1)
 }
 if(d.run==null&&d.age>=.59&&(d.choice||!d.turn&&d.age>(p===m.me?4.7:1.37))){
  if(m.passLoad)m.finishPass()
  startRun(m,d)
 }
 if(d.run==null)return
 d.run+=dt
 const u=min(1,d.run/d.duration),{mode,power,aim,placed}=d.choice
 if(mode!=='throw'){
  p.x=d.startX+(d.x-.38*sin(d.facing)-d.startX)*u
  p.z=d.startZ+(d.z-.38*cos(d.facing)-d.startZ)*u
 }else{
  m.ball.y=1.94+.14*sin(u*Math.PI)-.12*u
  m.ball.x=d.startX-.41*sign(d.startX)*u**3
 }
 if(u<1)return
 m.dead=null
 if(mode==='shot'){
  m.shoot(p,power,aim,placed||d.kind==='freeKick'&&!d.turn,d.choice.style)
  if(d.kind==='freeKick'){
   m.act(p,'freeKick',.56)
   for(const q of d.wall)m.act(q,'wallJump',.66)
  }
 }else m.pass(p,d.target,mode,p===m.me?power:undefined,aim,d.choice.placed)
 if(d.kind==='corner')m.act(p,'corner',.59)
 if(d.kind==='goalKick')m.act(p,'goalKick',.53)
 m.block=.28
}
