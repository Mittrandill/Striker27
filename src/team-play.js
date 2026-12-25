import {clamp} from './data.js'
import {beginTrick} from './tricks.js'
import {distance} from './football.js'
import {crossTarget} from './duels.js'
import {line} from './officials.js'
import {systems,COUNTER} from './formations.js'

const {abs,min,max,hypot,sign}=Math

// Run to the passing lane. Allow the receiver to check towards the ball
// or continue upfield, trimming sideways movement as contact approaches.
export function meetPass(m,p,input){
 const b=m.ball,t=m.target,speed=hypot(b.vx,b.vz)
 if(speed<1)return b
 if((t.mode==='cross'||t.mode==='loft')&&m.flightTime<t.duration)return t
 if(t.mode==='loft'||t.mode==='cross'||t.mode==='throw'||t.mode==='punt'||t.mode==='overarm')return b.y>1.44||b.vy>2?t:b
 const ux=b.vx/speed,uz=b.vz/speed
 const along=(p.x-b.x)*ux+(p.z-b.z)*uz
 const target=(t.x-b.x)*ux+(t.z-b.z)*uz
 const eta=max(0,target/speed)
 // Keep running through a pass from behind. Slowing to a stop at the
 // predicted target lets the marker catch up and turns the runner around.
 const forward=uz*p.dir,alongRun=p.vx*ux+p.vz*uz
 const burst=t.mode==='through'&&forward>.12
 // When a sprint is checked to let a soft pass catch up, don't start
 // running backwards just because the runner has slowed below a threshold.
 const range=speed*speed/((3.7+.24*speed)*(b.pitch?.roll??1))
 const coast=forward>.46&&(alongRun>1.82||t.inStride&&range>along+.25)
 const strideIn=burst?.97:coast?.68:0
 const steering=input&&(input.x||input.z)
 const run=steering?input.x*ux+input.z*uz:strideIn
 const checking=run<0?min(1.28,eta*2.2)*run:run*.54
 // When the ball comes from behind, stay moving in the same direction
 // at a speed the pass can overtake. Don't pivot back towards the passer.
 const overrun=max(0,along-target)
 const stride=max(0,run)*min(5.1/(1+overrun*1.35),speed*.53)
 const ahead=max(0,target+checking,stride>0?along+stride/5.6:0)
 const point=t.mode==='through'?ahead:clamp(ahead,max(0,along-1.8),max(0,along+4.8))
 const side=input?(input.x*uz-input.z*ux)*min(1.1,eta*eta):0
 const x=b.x+ux*point+uz*side,z=b.z+uz*point-ux*side
 const moving=steering||strideIn
 const pace=moving?max(stride,hypot(x-p.x,z-p.z)/max(.18,eta-.05)):Infinity
 return {x,z,pace,onward:run>.3}
}

// Solve the lead and pace together using the rolling resistance of the
// pitch. Longer passes must still reach the receiver on a snowy surface.
export function groundPass(p,q,through,origin=p,power,aim,driven=false){
 const roll=origin.pitch?.roll??1
 // A teammate sprinting back towards their own goal cannot instantly
 // reverse. Put a requested through pass into that runner's actual path.
 const manual=power!=null
 const force=manual?power-.31:0
 const directed=through&&(aim?.x||aim?.z)
 // Split a defence along the runner's path. A diagonal input opens the
 // channel, but a checking receiver still has to slow down before turning.
 const forward=max(0,q.vz*p.dir)
 const lateral=clamp(q.vx/(4+forward),-.8,.8)
 const sx=directed?aim.x*.68+lateral*.32:lateral*.63
 const sz=directed?aim.z*.68+p.dir*.32:p.dir
 const scale=1/max(.1,hypot(sx,sz))
 const start=(q.vx*sx+q.vz*sz)*scale
 const range=distance(origin,q)
 // The receiving foot checks its stride on a short pass. Without this
 // cap a gentle ball causes a longer flight, leading the runner even
 // farther and making the next iteration aim still farther ahead.
 const check=min(.76,.278+range*.018)
 const channel=.53+min(26,range)*.084
 const push=manual?channel*(.89+power*1.23):max(2.18,channel*1.62)
 let x=q.x,z=q.z,length,pace
 for(let i=0;i<3;i++){
  length=hypot(x-origin.x,z-origin.z)
  const base=clamp(6.55+length*.48,manual?6.7:8.6,22)
  const resistance=(1.85+.13*base)*roll
  // The launch has 79% of pure rolling speed. On a long pass the
  // remaining slip consumes up to 6% of the ball's forward speed.
  const transfer=1-.06*min(1,length/28)
  const desired=base+force*min(11,4.55+length*.31)*(through?.78:1)
  // Keep some roll at the far foot on wet turf or snow. Use the same
  // launch speed for lead, lane selection and the actual kick.
  const terminal=manual?2.9+power*4.7:5
  const minimum=Math.sqrt(terminal*terminal+2*length*resistance)
  const launch=(max(desired,minimum)+(through?clamp((length-5)*.32,0,1.05):0))/transfer
  pace=driven?min(29,launch*1.26):min(28,launch)
  if(i===2)break
  const arrival=2*length/(pace+Math.sqrt(max(1,pace*pace-2*length*resistance)))
  const turn=through?min(.32,arrival*.66):min(check,arrival*.76)
  const burst=through?push+max(0,start)*max(0,check-turn):0
  let dx=q.vx*turn+burst*sx*scale,dz=q.vz*turn+burst*sz*scale
  if(through&&i>0){
   // Bound how far the runner can bend away from the current sprint.
   // A fast ball across a wet pitch can arrive before a full cut.
   const ax=dx-q.vx*arrival,az=dz-q.vz*arrival
   const bend=5.65*(origin.pitch?.traction??1)*arrival*arrival+.34
   const keep=max(0,1-bend/max(.01,hypot(ax,az)))
   dx-=keep*ax;dz-=keep*az
   const reach=min(1,(6.6*arrival+.23)/max(.01,hypot(dx,dz)))
   dx*=reach;dz*=reach
  }
  // Have the keeper step off the goal line to meet a deliberate back-pass.
  // Do not project a retreating goalkeeper into the goal.
  if(q.j===0){
   dx=clamp(dx,-.48,.48)
   dz=p.dir*min(1.82,range*.13)
  }
  x=clamp(q.x+dx,-32.8,32.8)
  z=clamp(q.z+dz,-50.5,50.5)
 }
 return {x,z,pace,length}
}

// A player between passer and receiver opens their stance or sidesteps
// a ground ball. If it runs out of pace, they can still pick it up.
export function clearLane(m,p){
 const b=m.ball,t=m.target,q=m.receiver
 if(!q||p===q||p===m.last||p.side!==q.side||!p.j||b.y>.32||
    t?.mode!=='short'&&t?.mode!=='through'&&t?.mode!=='roll')return
 const speed=hypot(b.vx,b.vz)
 if(speed<4.2)return
 const x=b.vx/speed,z=b.vz/speed
 const ahead=(p.x-b.x)*x+(p.z-b.z)*z
 if(ahead<-.64||ahead>speed*.51||((t.x-p.x)*x+(t.z-p.z)*z)<1.65)return
 const eta=max(0,ahead/speed),side=(p.x-b.x)*z-(p.z-b.z)*x
 const drift=(p.vx*z-p.vz*x)*min(.25,eta)
 if(abs(side+drift)>.82&&abs(side)>.68)return
 const signOut=sign(side+drift)||sign(p.x)||p.dir
 if(eta<.17&&!p.action&&!p.kick)m.act(p,'dummy',.38,{foot:signOut*(Math.cos(p.face)*z+Math.sin(p.face)*x>0?1:-1)})
 const offset=signOut*.94-side
 return {x:p.x+z*offset,z:p.z-x*offset}
}

function lane(m,p,x,z,speed,shot=false){
 const dx=x-m.ball.x,dz=z-m.ball.z,length2=max(1,dx*dx+dz*dz)
 const time=Math.sqrt(length2)/speed
 let risk=0
 for(const o of m.players){
  if(o.side===p.side||o.stun||shot&&!o.j)continue
  const px=o.x-m.ball.x,pz=o.z-m.ball.z
  const u=clamp((px*dx+pz*dz)/length2,0,1)
  if(u<.035&&px*dx+pz*dz<-.08*Math.sqrt(length2))continue
  const t=u*time,lead=min(t+.09,.32)
  const rx=px+o.vx*lead,rz=pz+o.vz*lead
  const along=clamp((rx*dx+rz*dz)/length2,0,1)
  const clearance=hypot(rx-along*dx,rz-along*dz)
  const reach=shot?.68+.82*t:1.24+max(0,t-.19)*3.85
  risk=max(risk,clamp(1-(clearance-.47)/reach,0,1))
 }
 return risk
}

// Score the actual lane after leading the run. A short pass should favour
// a nearby outlet over a teammate directly behind a pressing opponent.
export function groundTarget(m,p,aim,mode,power,driven,focus){
 const through=mode==='through',loft=mode==='loft'
 const dir=p.dir,limit=max(0,m.ball.z*dir,line(m.players,dir))+.04
 const directed=!!(aim.x||aim.z)
 const v=directed?aim:{x:Math.sin(p.face),z:Math.cos(p.face)}
 const range=power==null?0:(loft?9:through?8:5)+power*(loft?34:through?26:23)
 let best=null,score=-Infinity
 for(const q of m.players){
  if(q===p||q.side!==p.side||q.stun||q.challenge||q.z*dir>limit)continue
  // Only an explicitly aimed ground pass in our own third may select
  // the goalkeeper. A neutral tap must never play towards our own net.
  if(!q.j&&(!directed||through||loft||power==null||q.save||q.cradle||
     p.z*dir> -18||aim.z*dir>-.5||distance(q,p)>33))continue
  const now=((q.x-p.x)*v.x+(q.z-p.z)*v.z)/max(.1,distance(p,q))
  if(directed&&power!=null&&now<(q.j?.4:.87))continue
  const {x,z,length,pace}=groundPass(p,q,through,m.ball,power,aim,driven)
  if(length<1.05)continue
  // Without a direction a longer press should add weight to the same
  // pass. Still drop a target who has gone offside or into a challenge.
  if(q===focus&&!directed)return q
  const dx=x-m.ball.x,dz=z-m.ball.z
  const strike=(dx*v.x+dz*v.z)/length
  if(directed&&power!=null&&strike<.29)continue
  const facing=.62*now+.38*strike
  const risk=loft?0:lane(m,p,x,z,pace)
  const space=spaceAt(m,p,x,z,min(.44,length/pace))
  const progress=dz*dir
  // Aim selects a sector first. Power can separate two options in
  // that sector without turning a pass through a right angle.
  const offAxis=directed?max(0,.72-facing)*34:0
  const distanceCost=range?abs(length-range)*(loft?.63:.86):length*(through?.46:.77)
  const value=facing*(directed?34:through?18:9)-offAxis-risk*(directed?19:26)
   +min(5,space)*(directed?.83:1.32)-distanceCost+(q===focus?3.4:0)
   +progress*(through?.29:.066)+(through?max(0,q.vz*dir)*.72:0)
  if(value>score){best=q;score=value}
 }
 return best
}

function spaceAt(m,p,x,z,time){
 let space=9
 for(const o of m.players)if(o.side!==p.side&&!o.stun){
  space=min(space,hypot(x-o.x-o.vx*time,z-o.z-o.vz*time))
 }
 return space
}

// The carrier rates several forward runs and can cut across a pressing
// player's momentum. Prefer staying on the same run when scores are close.
function carryPlan(m,p){
 const dir=p.dir,depth=p.z*dir
 let best=-Infinity,x=p.x,z=p.z,side=0
 for(const offset of [0,-.75,.75,-1.9,1.9]){
  const slope=clamp(-p.x/max(9,52-depth),-.68,.68)+offset
  const run=5.2/hypot(1,slope),tx=p.x+slope*run,tz=p.z+dir*run
  if(abs(tx)>33||abs(tz)>52)continue
  const open=spaceAt(m,p,tx,tz,.42)
  const risk=lane(m,p,tx,tz,9)
  const preference=p.style==='inside'?.027:p.style==='wide'?-.017:0
  const score=.47*(1-risk)+.28*min(1,open/6)+.25*run/5.2+preference*(abs(p.x)-abs(tx))
   -(abs(tx)-abs(p.x))*.014+(p.runSide===sign(offset)?.06:0)
  if(score>best){best=score;x=tx;z=tz;side=sign(offset)}
 }
 p.runSide=side
 return {x,z,pace:best>.57?6.22:5.22,score:best}
}

// Read the defender's momentum once per decision. A tight marker on
// the back calls for a protected half turn. A defender arriving at speed
// can be beaten across his run, but a covering player closes that exit.
function escapePlan(m,p,run){
 if(p.cut||p.unsteady>.31||p.job==='cb'||p.z*p.dir< -34||p.age>1.85)return
 const dir=p.dir,fx=Math.sin(p.face),fz=Math.cos(p.face)
 let mark,gap=3.7
 for(const q of m.players){
  if(q.side===p.side||!q.j||q.stun||q.challenge)continue
  const d=distance(p,q)
  if(d<gap){gap=d;mark=q}
 }
 if(!mark||gap<.48)return
 const x=(mark.x-p.x)/gap,z=(mark.z-p.z)/gap
 const behind=x*fx+z*fz<-.21&&gap<2.42
 const closing=(p.vx-mark.vx)*x+(p.vz-mark.vz)*z
 const free=p.job==='wing'||p.job==='ss'||p.job==='am'||p.job==='wide'||p.job==='st'
 if(!behind&&(!free||closing<2.7||gap<1.45||z*dir<-.15||p.z*dir< -8))return
 const distanceToGoal=52.5-p.z*dir
 if(distanceToGoal<14&&abs(p.x)<10)return
 let best=-Infinity,exit
 const lateral=(mark.vx-p.vx)*z-(mark.vz-p.vz)*x
 for(const side of [-1,1]){
  const away=behind?-.8:.24
  const dx=x*away+z*side,dz=z*away-x*side
  const tx=p.x+dx*2.9,tz=p.z+dz*2.9
  if(abs(tx)>32.9||abs(tz)>51)continue
  const space=spaceAt(m,p,tx,tz,.52)
  if(space<1.99)continue
  const inside=abs(p.x)-abs(tx)
  const score=space*.28+.21*inside+dz*dir*.68-side*lateral*.13+.18*(dx*fx+dz*fz)
  if(score>best){
   const lean=dx*fz-dz*fx
   best=score;exit={x:tx,z:tz,pace:behind?3.31:5.81,score:run.score,
    side:sign(lean)||side,shield:behind}
  }
 }
 return exit
}

function prepare(m,p,mode,target){
 const shot=mode==='shot',dx=(target?.x??0)-p.x,dz=(target?.z??52.5*p.dir)-p.z
 const open=(dx*Math.sin(p.face)+dz*Math.cos(p.face))/max(.1,hypot(dx,dz))
 const plant=clamp((.39-open)*.133,0,.17)
 const duration=(shot?.19:mode==='cross'?.17:.118)+plant
 const foot=(m.ball.x-p.x)*dz-(m.ball.z-p.z)*dx>.052*hypot(dx,dz)?1:-1
 m.act(p,'prepare',duration,{mode,target,foot,power:shot?.46+m.random()*.31:0})
}

// Read the angle left open by the keeper. A chip needs room, a settled
// touch and a keeper well off his line. A diagonal run favours a low
// finish across the goalkeeper, particularly while he is still moving.
function finish(m,p,power){
 const g=m.players[11*(1-p.side)],range=52.5-p.dir*p.z
 const out=52.5+g.dir*g.z,closing=g.vz*g.dir,gap=distance(p,g)
 const offset=g.x-p.x*out/max(1,range)
 const across=abs(p.x)/max(1,range)
 const rushed=p.unsteady>.17||abs(p.brace)>.16||p.brake>.55
 const drawn=out>7.1||out>6.21&&closing>2&&gap<9.25
 if(!rushed&&drawn&&range>11&&range<21&&across<.29&&abs(offset)<.72){
  m.shoot(p,power,undefined,false,'chip')
  return
 }
 const low=range<11||gap<9.4||across>.21&&range<17
 const curl=!low&&range<23&&across>.23&&!rushed
 const aim=abs(offset)>.65?{x:-sign(offset)}:undefined
 m.shoot(p,power,aim,curl,low?'driven':'normal')
}

// A defender can still nick the ball during the plant step.
export function release(m,p,action){
 if(m.owner!==p||m.foul||m.dead||p.stun)return
 if(action.mode==='shot')finish(m,p,action.power)
 else{
  // A runner can cross the line while the passer is planting the foot.
  const q=action.target
  if(q.stun||q.challenge||q.z*p.dir>max(0,m.ball.z*p.dir,line(m.players,p.dir))+.04){
   p.run=null
   return
  }
  m.pass(p,q,action.mode)
 }
}

// Read the runner *before* a low ball arrives. The pass still has to
// reach the boot, and the lane is checked again at the instant of contact.
export function scanReturn(m,p){
 const b=m.ball,from=m.last
 if(!from?.j||from.side!==p.side||m.shot||m.flightTime<.08||b.y>.34||p.kick||p.unsteady>.24)return
 if(m.target.mode!=='short'&&m.target.mode!=='through')return
 const request=m.request?.player===p&&m.clock<m.request.until?m.request:null
 const old=m.nextTouch
 if(old?.player===p&&old.request===request)return old.look
 const dx=p.x-b.x,dz=p.z-b.z,gap=hypot(dx,dz)
 if(gap>6)return
 const closing=(dx*(b.vx-p.vx)+dz*(b.vz-p.vz))/max(.1,gap)
 const time=(gap-.5)/max(.1,closing)
 if(closing<3||closing>19.5||time<.063||time>.31)return
 const d=p.dir,depth=p.z*d,range=52.5-depth
 const step=m.nextTouch={player:p,request}
 const across=abs(b.vx)>abs(b.vz)*.77||b.vz*d<0
 if(!request&&across&&range>2&&hypot(p.x,range)<15.2&&abs(p.x)<range*.83+2){
  step.mode='shot'
  step.look={x:0,z:52.5*d}
  return step.look
 }
 if(!request&&m.target.oneTouch)return
 const runner=request?m.me:from
 const progress=(runner.z-p.z)*d
 const rush=runner.vz*d
 const gapToRunner=distance(runner,p)
 if(gapToRunner<2.4||gapToRunner>(request?21:14)||runner.stun||runner.challenge)return
 if(!request&&(rush<3.35||progress+time*rush< -2.4||progress>5.6||abs(runner.x-p.x)<2.1))return
 if(request?.mode==='loft')return
 step.mode=request?.mode||(progress+time*rush>-.25?'through':'short')
 step.target=runner
 step.look={x:runner.x+runner.vx*.4,z:runner.z+runner.vz*.4}
 return step.look
}

export function playReturn(m,p,step){
 if(!step?.look||p.stun||p.challenge||p.unsteady>.28||m.ball.y>.4)return false
 if(step.request&&m.request!==step.request)return false
 const d=p.dir
 if(step.mode==='shot'){
  if(Math.cos(p.face)*d<.1||min(lane(m,p,-2.4,d*52.5,25,true),lane(m,p,2.4,d*52.5,25,true))>.78)return false
  finish(m,p,.41+m.random()*.17)
 }else{
  const q=step.target
  if(q.stun||q.challenge||q.z*d>max(0,m.ball.z*d,line(m.players,d))+.04)return false
  if(!step.request&&q.vz*d<2.1)return false
  const path=groundPass(p,q,step.mode==='through',m.ball)
  const {x,z,pace,length}=path
  const facing=((x-p.x)*Math.sin(p.face)+(z-p.z)*Math.cos(p.face))/max(.1,length)
  if(length<2.2||facing<.18||lane(m,p,x,z,pace)>(step.request?.68:.42))return false
  if(spaceAt(m,p,x,z,min(.47,length/pace))<(step.request?1.35:2.65))return false
  m.pass(p,q,step.mode)
  m.target.oneTouch=true
 }
 p.action.oneTouch=true
 return true
}

// A defender chasing from behind is not a blocker between the runner
// and the keeper. Exploit the lane until the keeper or a covering run
// makes the next touch too risky.
function breakaway(m,p){
 const d=p.dir,depth=p.z*d,wide=abs(p.x)>14
 if(depth<13||depth>=36||abs(p.x)>29.5)return
 const g=m.players[11*(1-p.side)]
 const gap=distance(p,g)
 if(gap<7.6||g.keeper==='rush'&&gap<10.7)return
 const lead=min(8,46-depth),tx=clamp(-p.x*(wide?.23:.18),-3.5,3.5)
 for(const r of m.players){
  if(!r.j||r.side===p.side||r.stun||r.challenge)continue
  const ahead=(r.z-p.z)*d
  if(ahead<-1.18||ahead>lead+2)continue
  const offset=r.x-p.x
  const t=clamp(ahead/6.4,.05,.66)
  const gap=abs(offset+r.vx*t-tx*clamp(ahead/lead,0,1))
  if(ahead<0&&p.vz*d>3.2&&r.vz*d<p.vz*d+1.2)continue
  if(gap<1.72+t*2.6)return
 }
 return {x:p.x+tx,z:p.z+lead*d,pace:6.22,score:1}
}

function decide(m,p,defenceLine){
 const dir=p.dir,depth=p.z*dir,range=52.5-depth
 const clear=breakaway(m,p)
 if(clear)return clear
 const run=carryPlan(m,p)
 if(p.age<.205||p.action?.kind==='steal'&&p.age<.27)return run
 const gap=spaceAt(m,p,p.x+p.vx*.23,p.z+p.vz*.23,.23)
 const pressure=clamp((5.3-gap)/4,0,1)
 const angle=abs(p.x)/max(3,range)
 const goal=hypot(range,p.x)
 let shot=-1
 if(goal<27.8&&angle<1.8){
  const block=min(lane(m,p,-2.6,dir*52.5,27,true),lane(m,p,2.6,dir*52.5,27,true))
  shot=.94-.023*(goal-10)-.24*min(1,angle)-.52*block+.12*pressure
  shot-=.049*max(0,goal-17)*(1.33-.5*pressure)
  if(goal<11&&angle<.83)shot+=.23
  shot+=((p.stats?.shot??60)-60)*.0036+(p.style==='poacher'&&goal<16?.059:0)
 }
 const wide=abs(p.x)>12&&range<22
 const counter=m.approaches[p.side]===COUNTER&&m.clock-m.turnover<3
 let best=-Infinity,ally,mode
 for(const q of m.players){
  if(q.side!==p.side||q===p||!q.j||q.stun||q.challenge)continue
  const d=distance(q,p)
  if(d>36||d<3.6||q.z*dir>max(0,defenceLine,m.ball.z*dir)+.04)continue
  const forward=q.z*dir-depth
  const dart=q===m.tactics?.runner
  // A forward who has checked his stride to stay onside can still
  // attack the space beyond the last defender once the pass is hit.
  const channel=depth>12&&depth<33&&forward>2&&forward<13&&q.vz*dir>-.5&&abs(q.x)<19&&defenceLine-q.z*dir<5
  const running=channel||q.job!=='cb'&&q.vz*dir>1.25&&forward>max(1,d*.28)&&q.z*dir<42
  for(let step=0;step<=(running?1:0);step++){
   const through=step===1
   const target=groundPass(p,q,through,m.ball)
   const {x,z,pace,length}=target
   const open=spaceAt(m,p,x,z,.34)
   const danger=lane(m,p,x,z,pace)
   // A free lane can end at a covered foot. Compare the receiver's run
   // with a defender arriving from the side before forcing a through ball.
   const arrival=length/max(6,pace-.095*length)
   const contested=clamp((arrival*.85+.16-open/6.2),0,1)
   const switchPlay=abs(p.x)>10&&x*p.x<0&&abs(x)>8&&open>5.5
   const gain=clamp((z*dir-depth)/14,-1,1)
   const finish=clamp((29-hypot(52.5-z*dir,x))/18,0,1)
   const escape=clamp((open-gap)/5,-1,1)
   const inside=clamp((abs(p.x)-abs(x))/15,-1,1)
   const back=forward<-5&&depth<30
   const facing=((x-p.x)*Math.sin(p.face)+(z-p.z)*Math.cos(p.face))/max(.1,length)
   const blind=clamp(.19-facing,0,1)*(.14+.19*pressure)
   const flank=depth>9&&depth<38&&abs(p.x)<12&&abs(x)>12&&forward>1&&q.job!=='cb'?(1-danger)*.32:0
   const breakLine=through?(channel?.31:dart?.19:0):0
   const pullBack=wide&&depth>34&&abs(x)<12&&z*dir>=31&&z*dir<depth+1&&open>2.5
   const value=.3+.37*gain+.16*min(1,open/7)+.29*finish+.085*escape
    +((p.stats?.vision??60)-60)*(through||switchPlay?.0048:.0017)*(1-danger)
    +(q.style==='target'&&forward>6&&length<22?.041:0)
    +.08*pressure-.53*danger-.13*max(0,(length-19)/17)+inside*.11
    +(q===m.me?.055+m.c.bonds[0]*.001:0)+(through?.062:0)
    +(q===m.passer&&forward>2?.1:0)-(back?.12:0)
    +(1-danger)*(breakLine+(counter?.14*gain:0)+(pullBack?.58:wide&&inside>.4&&forward<0?.12:0)+(switchPlay?.17:0))
    -contested*(through?.22:.138)+flank-blind
   if(value>best){best=value;ally=q;mode=through?'through':'short'}
   // Loft over a narrow midfield line when the receiving pocket is clear.
   if(through||danger<.48||d<16||d>33||open<5.9||facing<.43||forward<9||q.job==='cb')continue
   const room=spaceAt(m,p,q.x+q.vx*.72,q.z+q.vz*.72,.61)
   if(room<5.75)continue
   const lob=.28+.26*gain+.21*finish+.19*min(1,room/8)+(dart?.12:0)-.13*pressure
   if(lob>best){best=lob;ally=q;mode='loft'}
  }
 }
 const flair=p.style==='dribbler'?.079:p.style==='creator'||p.style==='builder'?-.054:0
 const carry=.29+.49*run.score+flair-.17*pressure-.14*clamp((p.age-1.2)/1.6,0,1)+(gap>5.5&&run.score>.73?.09:0)
 if(shot<.51&&best<.86&&pressure>.32&&(!wide||range>13)){
  const exit=escapePlan(m,p,run)
  if(exit){
   const flair=p.style==='dribbler'||p.stats.touch>66
   const trick=exit.shield?(flair?'spin':'drag'):flair?(abs(p.x)>12?'elastic':'step'):p.style==='inside'?'switch':'body'
   const {duration}=beginTrick(m,p,trick,exit.side)
   p.cut={side:exit.side,shield:exit.shield,start:m.clock,duration}
   return exit
  }
 }
 if(shot>.41&&shot>=best-(goal<19?.18:.08)&&shot>=carry-.16)prepare(m,p,'shot')
 else if(wide&&p.age>.25&&best<.97){
  const striker=crossTarget(m,p)
  if(striker&&striker.z*dir>31.5&&abs(striker.x)<12&&
     (range<18||pressure>.32))prepare(m,p,'cross',striker)
 }
 if(p.action?.kind!=='prepare'&&ally&&(best>carry||pressure>.82&&best>.21||p.age>2.85&&best>.16)&&(pressure>.42||p.age>(counter?.31:.44)))prepare(m,p,mode,ally)
 return run
}

export function attackPlan(m,p,defenceLine){
 const request=m.request
 if(request?.player===p&&p.action?.kind!=='prepare'&&p.age>.108&&m.clock<request.until){
  const q=m.me,dir=p.dir,gap=distance(p,q)
  const mode=request.mode==='loft'&&p.z*dir>21&&abs(p.x)>12&&abs(q.x)<11&&q.z*dir>29?'cross':request.mode
  const ground=mode==='short'||mode==='through'
  if(!q.stun&&!q.challenge&&q.z*dir<=max(0,defenceLine,m.ball.z*dir)+.04&&
   gap>1.45&&gap<(ground?36:49)){
   const t=ground&&groundPass(p,q,mode==='through',m.ball)
   if(!ground||lane(m,p,t.x,t.z,t.pace)<.95){
    m.request=null
    prepare(m,p,mode,q)
   }
  }
 }
 if(p.action?.kind!=='prepare'&&(!p.run||m.clock>=p.think)){
  p.run=decide(m,p,defenceLine)
  p.think=m.clock+(p.run.shield!=null?p.cut.duration:.11+(60-(p.stats?.vision??60))*.0017)
 }
 if(p.action?.kind==='prepare'){
  const q=p.action.target||{x:0,z:p.dir*52.5}
  return {x:q.x,z:q.z,pace:2.15}
 }
 return p.run
}

// Check the passing angle and the nearest marker before picking a pocket
// either side of the nominal position. Hold that choice between scans.
function findSpace(m,p,x,z,line){
 let best=-Infinity,shift=0
 const dir=p.dir
 for(const offset of [0,-4.2,4.2,-7.4,7.4]){
  const tx=x+offset
  if(abs(tx)>30.5)continue
  const tz=dir*min(line,z)
  const gap=hypot(tx-m.ball.x,tz-m.ball.z)
  const risk=lane(m,m.owner,tx,tz,17)
  const room=spaceAt(m,p,tx,tz,.29)
  let space=min(6,gap-3)
  for(const mate of m.players){
   if(mate===p||mate.side!==p.side)continue
   space=min(space,hypot(mate.x-tx,mate.z-tz))
  }
  const score=room*.08+space*.09-risk*.84-abs(offset)*.064+(offset===p.shift?.15:0)
  if(score>best){shift=offset;best=score}
 }
 return shift
}

// Start the runs as the pass goes wide. Split the two posts and
// keep a later midfielder available for a low ball back from the byline.
function fillBox(m,plan){
 const q=m.owner||m.receiver
 const old=plan.box
 if(!q?.j||m.second||m.shot){plan.box=null;return}
 const origin=m.owner?q:m.target
 const depth=origin.z*q.dir,flank=sign(origin.x)
 if(depth<18||abs(origin.x)<12){plan.box=null;return}
 if(old?.source===q&&old.flank===flank&&m.clock<old.next)return
 const box=plan.box={source:q,flank,next:m.clock+.3,runs:[]}
 const front=min(46.6,depth+12.3),late=min(37.4,depth-2.6)
 for(const [slot,x,z] of [['near',flank*4.4,front],['far',-flank*5.1,front-1.42],['late',flank*1.6,late]]){
  let best=slot==='late'?21:31,winner
  for(let i=1;i<11;i++){
   const p=m.players[q.side*11+i],job=p.job
   if(p===q||p.stun||p.challenge||job==='cb'||job==='fb'||job==='dm'||box.runs.some(r=>r.p===p))continue
   const striker=job==='st'||job==='ss'
   const midfield=job==='am'||job==='cm'
   if(slot==='late'&&!midfield&&job!=='wide'||slot!=='late'&&job==='wb')continue
   const travel=hypot(p.x-x,z-p.z*q.dir)
   if(travel>31||p.z*q.dir<depth-17||p===m.me&&travel>9.5)continue
   const incumbent=old?.runs.some(r=>r.p===p&&r.slot===slot)
   const cost=travel-(incumbent?4:0)-(slot==='near'&&striker?6:slot==='late'&&midfield?5:0)
    +(slot==='far'&&p.x*flank>3?6:0)+(slot!=='late'&&midfield?4.5:0)-clamp(p.vz*q.dir,0,5)*.5
   if(cost<best){winner=p;best=cost}
  }
  if(winner)box.runs.push({p:winner,x,z,slot})
 }
}

// Keep one diagonal run and one short outlet at a time. Scan before the
// players move so the result doesn't depend on shirt order.
export function coordinate(m,plan,limit){
 fillBox(m,plan)
 const q=m.owner
 if(!q?.j){plan.runner=plan.outlet=plan.carrier=null;return}
 if(plan.carrier===q&&m.clock<plan.scanRuns)return
 const d=q.dir,depth=q.z*d,counter=m.approaches[q.side]===COUNTER&&m.clock-m.turnover<3
 const release=counter||q.vz*d>1||depth>6||m.clock-m.turnover<1.65
 const ceiling=max(0,limit-1.2,depth-.9)
 const behind=min(45,ceiling,depth+(counter?19:14))
 const old=plan.carrier===q?plan.runner:null
 plan.carrier=q;plan.scanRuns=m.clock+.29
 plan.runner=plan.outlet=null
 let best=-Infinity
 if(release&&behind>depth+5&&depth<34)for(const p of m.players){
  if(p.side!==q.side||p===q||p===m.me||p.stun||p.challenge||p.job==='cb'||p.job==='fb'||p.job==='dm')continue
  const ahead=p.z*d-depth
  if(ahead< -3||ahead>26||abs(p.x-q.x)>28||p.vz*d< -2)continue
  // Test the channels on either shoulder of the nearest defender.
  for(const side of [-1,1]){
   const x=clamp(p.x+side*4.4,-24,24)
   const room=spaceAt(m,q,x,d*behind,.54)
   const score=room*.48-lane(m,q,x,d*behind,17)*3.6-abs(x)*.08-abs(behind-p.z*d)*.16
    +(p.job==='st'||p.job==='ss'||p.job==='wing'?1.65:0)
    +(p===old?(abs(plan.runX-x)<4?1.65:.85):0)
   if(score>best){best=score;plan.runner=p;plan.runX=x;plan.runDepth=behind}
  }
 }
 // When pressed, offer a diagonal return ball that doesn't drag a centre
 // back out of the last line. Keep the other side free for the switch.
 if(spaceAt(m,q,q.x,q.z,.15)>5.3)return
 best=-Infinity
 for(const p of m.players){
  if(p.side!==q.side||p===q||p===m.me||p===plan.runner||!p.j||p.stun||p.challenge||p.job==='cb')continue
  const gap=distance(p,q)
  if(gap>19||gap<2||p.z*d>depth+6)continue
  const x=clamp(q.x+(p.x<q.x?-1:1)*7,-30,30),z=d*clamp(depth-4,-46,39)
  const score=spaceAt(m,q,x,z,.3)*.32-lane(m,q,x,z,13)*3-distance(p,{x,z})*.27
  if(score>best){best=score;plan.outlet=p;plan.outX=x;plan.outZ=z}
 }
}

// Both controller layouts can ask a teammate in the aimed direction to
// break or check back. The same offside and movement rules still apply.
export function callRun(m,short){
 if(m.owner!==m.me||m.dead||m.foul)return
 const p=m.me,v=m.input(),dir=p.dir
 let best=-Infinity,player
 for(const r of m.players){
  if(r.side||!r.j||r===p||r.stun||r.challenge||r.job==='cb')continue
  const gap=max(.1,distance(p,r)),ahead=(r.z-p.z)*dir
  if(gap>35||!short&&ahead< -8)continue
  const alignment=(v.x||v.z)?((r.x-p.x)*v.x+(r.z-p.z)*v.z)/gap:ahead/gap
  const value=alignment*16-gap*.36+(!short&&r.job==='st'?2:0)
  if(value>best){player=r;best=value}
 }
 if(!player)return
 const flank=sign(player.x-p.x)||dir
 m.call={player,short,x:short?p.x+flank*5.6:player.x+flank*3.2,
  depth:short?p.z*dir+1.3:max(player.z*dir+11,p.z*dir+12),until:m.clock+2.3}
}

export function support(m,p,defenceLine){
 const b=m.ball,dir=p.dir,depth=b.z*dir,job=p.job,system=systems[p.system]
 const flank=-sign(p.ax)*dir,wide=abs(b.x)>12,near=flank*b.x>0
 const cross=wide&&depth>20,deep=system.name==='5-3-2'
 const plan=m.tactics,owner=m.owner
 if(owner?.keeper==='hold'){
  // Split the centre backs and give the keeper staggered lines to play into.
  const back=job==='cb',full=job==='fb'||job==='wb',pivot=job==='dm'||job==='cm'
  const width=back?(system.trio?16:12):full?26:pivot?10:job==='wing'||job==='wide'?22:7
  const lane=flank||(job==='st'&&system.pair?dir*system.partnerSide:0)
  const depth=back?-34:full?-25:pivot?-19:job==='am'?-10:3
  return {x:lane*width,z:depth*dir,burst:false}
 }
 const counter=m.approaches[p.side]===COUNTER&&m.clock-m.turnover<3
 let x=-p.ax*dir+b.x*.21,z,burst=false
 if(job==='st'||job==='ss'){
  if(system.pair){
   const signSS=-system.partnerSide*dir
   const side=job==='ss'?signSS:-signSS
   const check=b.x*side>0||b.x===0&&job==='ss'
   x=side*(cross?4.3:counter?11:8.5)+b.x*.12
   z=min(check?46:44,max(-3,depth+(check&&!wide?6:17)))
   burst=wide||!check
  }else{
   x=clamp(b.x*.29,-6,6)
   z=min(46,max(-4,depth+16));burst=true
  }
 }else if(job==='wide'){
  const backPost=cross&&!near&&!system.pair
  x=backPost?flank*5.2:flank*(near?25:15)+b.x*.1
  z=backPost?min(44,depth+12):min(39,depth+(near?4:1.5))
  burst=near||backPost
 }else if(job==='wing'){
  if(cross){
   x=near?b.x*.7:flank*5.3
   z=near?depth-3.4:min(45,depth+12);burst=!near
  }else{
   x=flank*clamp((system.trio?16:21)-max(0,depth-14)*.26,12,22)+b.x*.09
   z=min(45,depth+(near?8.5:13));burst=!near||depth>12
  }
 }else if(job==='am'){
  x=(b.x>0?-1:1)*4.8+b.x*.18
  z=min(system.pair?36:39,depth+(wide?3.4:7.8))
 }else if(job==='dm'){
  x=flank*7.4+b.x*(flank?.27:.31)
  z=min(near?25:17,depth-(near?(system.trio?3.2:5.2):11))
 }else if(job==='cm'){
  const late=near&&depth>21&&!system.roles.includes('am')
  x=flank*(late?6.5:11)+b.x*.25
  z=late?min(38,depth+3.5):min(33,depth+(near&&!wide?1.8:near?-5:-8))
  burst=late
 }else if(job==='cb'){
  x=flank*(system.trio?11.5:7.6)+b.x*.21
  z=min(deep?14:21,depth-(deep?26:23))
 }else{
  const wb=job==='wb',high=wb&&!deep
  // Keep the overlap alive while the pass travels to the winger.
  const carrier=owner||m.receiver
  const overlap=near&&depth>(deep?4:high?-24:p.system===2?19:1)&&
   (wide||wb||p.system===6)&&carrier?.job!=='cb'&&carrier?.j
  x=flank*(overlap?28:high?24:near?21:16)+b.x*.09
  z=overlap?min(39,depth+(high?12:7)):high?min(30,depth-1):min(21,depth-(deep?19:14))
  burst=overlap
 }
 const limit=owner||m.receiver?max(0,defenceLine-1.5,depth-.64):47
 const giveAndGo=job!=='cb'&&p.runZ!=null&&(m.last===p&&!!m.receiver||m.passer===p&&owner?.age<1.22)
 const call=m.call
 const box=plan?.box?.runs.find(r=>r.p===p)
 if(call?.player===p&&m.clock<call.until){
  x=call.x;z=call.depth;burst=true
 }else if(box){
  x=box.x;z=box.z;burst=true
 }else if(giveAndGo){
  x=clamp(p.runX,-24,24);z=max(z,min(45,p.runZ+10));burst=true
 }else if(owner&&plan?.outlet===p){
  x=plan.outX;z=plan.outZ*dir
 }else if(owner&&plan?.runner===p&&!cross){
  x=plan.runX;z=plan.runDepth;burst=true
 }else if(owner&&job!=='cb'&&job!=='fb'&&job!=='wb'){
  if(p.scanOwner!==owner||m.clock>=p.scan){
   p.shift=findSpace(m,p,x,z,limit)
   p.scanOwner=owner;p.scan=m.clock+.32+(60-(p.stats?.vision??60))*.0034
  }
  x+=p.shift*(system.pair||job==='dm'||cross?.52:1)
 }
 // Brake before the offside line while waiting for the pass. The intended
 // receiver switches to meetPass as soon as the ball leaves the foot.
 z=min(z,limit)
 return {x:clamp(x,-30,30),z:dir*clamp(z,-46,47),burst:burst&&(giveAndGo||counter||depth>10||owner?.vz*dir>1.2||call?.player===p&&m.clock<call.until)}
}
