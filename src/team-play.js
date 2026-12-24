import {clamp} from './data.js'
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
 if(t.mode==='cross'&&m.flightTime<t.duration)return t
 if(t.mode==='loft'||t.mode==='cross'||t.mode==='throw'||t.mode==='punt'||t.mode==='overarm')return b.y>1.44||b.vy>2?t:b
 const ux=b.vx/speed,uz=b.vz/speed
 const along=(p.x-b.x)*ux+(p.z-b.z)*uz
 const target=(t.x-b.x)*ux+(t.z-b.z)*uz
 const eta=max(0,target/speed)
 const run=input?input.x*ux+input.z*uz:0
 const checking=run<0?min(1.28,eta*2.2)*run:run*.54
 // When the ball comes from behind, stay moving in the same direction
 // at a speed the pass can overtake. Don't pivot back towards the passer.
 const overrun=max(0,along-target)
 const stride=max(0,run)*min(5.1/(1+overrun*1.35),speed*.53)
 const ahead=max(0,target+checking,stride>0?along+stride/5.6:0)
 const point=t.mode==='through'?ahead:clamp(ahead,max(0,along-1.8),max(0,along+4.8))
 const side=input?(input.x*uz-input.z*ux)*min(1.1,eta*eta):0
 const x=b.x+ux*point+uz*side,z=b.z+uz*point-ux*side
 const moving=input&&(input.x||input.z)
 const pace=moving?max(stride,hypot(x-p.x,z-p.z)/max(.18,eta-.05)):Infinity
 return {x,z,pace}
}

// Solve the lead and pace together using the rolling resistance of the
// pitch. Longer passes must still reach the receiver on a snowy surface.
export function groundPass(p,q,through,origin=p){
 const roll=origin.pitch?.roll??1
 // A teammate sprinting back towards their own goal cannot instantly
 // reverse. Put a requested through pass into that runner's actual path.
 const turningBack=through&&q.vz*p.dir< -2.2
 let x=q.x,z=q.z,length,pace
 for(let i=0;i<3;i++){
  length=hypot(x-origin.x,z-origin.z)
  const base=clamp(6.55+length*.48,8.6,22)
  const resistance=(1.85+.13*base)*roll
  // The launch has 79% of pure rolling speed. On a long pass the
  // remaining slip consumes up to 6% of the ball's forward speed.
  const transfer=1-.06*min(1,length/28)
  pace=(max(base,Math.sqrt(25+2*length*resistance))+(through?1.05:0))/transfer
  if(i===2)break
  const arrival=2*length/(pace+Math.sqrt(max(1,pace*pace-2*length*resistance)))
  const lead=min(1.45,arrival*.81)
  // A runner changing direction needs time to shed lateral momentum.
  const turn=through&&!turningBack?min(.32,lead*.53):lead
  const burst=through?clamp((lead-turn)*6.3,0,6.7):0
  x=clamp(q.x+q.vx*turn,-32.8,32.8)
  z=clamp(q.z+q.vz*turn+burst*p.dir,-50.5,50.5)
 }
 return {x,z,pace,length}
}

function lane(m,p,x,z,speed,shot=false){
 const dx=x-m.ball.x,dz=z-m.ball.z,length2=max(1,dx*dx+dz*dz)
 const time=Math.sqrt(length2)/speed
 let risk=0
 for(const o of m.players){
  if(o.side===p.side||o.stun||shot&&!o.j)continue
  const px=o.x-m.ball.x,pz=o.z-m.ball.z
  const u=clamp((px*dx+pz*dz)/length2,0,1)
  if(u<.035)continue
  const t=u*time,lead=min(t+.09,.32)
  const rx=px+o.vx*lead,rz=pz+o.vz*lead
  const along=clamp((rx*dx+rz*dz)/length2,0,1)
  const clearance=hypot(rx-along*dx,rz-along*dz)
  const reach=shot?.68+.82*t:1.3+max(0,t-.22)*3.4
  risk=max(risk,clamp(1-(clearance-.47)/reach,0,1))
 }
 return risk
}

// Score the actual lane after leading the run. A short pass should favour
// a nearby outlet over a teammate directly behind a pressing opponent.
export function groundTarget(m,p,aim,through){
 const dir=p.dir,limit=max(0,m.ball.z*dir,line(m.players,dir))+.04
 const v=aim.x||aim.z?aim:{x:0,z:dir}
 let best=null,score=-Infinity
 for(const q of m.players){
  if(q===p||q.side!==p.side||!q.j||q.stun||q.challenge||q.z*dir>limit)continue
  const {x,z,length,pace}=groundPass(p,q,through,m.ball)
  if(length<1.05)continue
  const dx=x-m.ball.x,dz=z-m.ball.z
  const facing=(dx*v.x+dz*v.z)/length
  const risk=lane(m,p,x,z,pace)
  const space=spaceAt(m,p,x,z,min(.44,length/pace))
  const progress=dz*dir
  const value=facing*23-risk*32+min(5,space)*1.4-length*(through?.46:.77)
   +progress*(through?.42:.09)+(through?max(0,q.vz*dir)*.92:0)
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
  const score=.47*(1-risk)+.28*min(1,open/6)+.25*run/5.2
   -(abs(tx)-abs(p.x))*.014+(p.runSide===sign(offset)?.06:0)
  if(score>best){best=score;x=tx;z=tz;side=sign(offset)}
 }
 p.runSide=side
 return {x,z,pace:best>.57?6.22:5.22,score:best}
}

function prepare(m,p,mode,target){
 const shot=mode==='shot',duration=shot?.19:mode==='cross'?.17:.118
 m.act(p,'prepare',duration,{mode,target,power:shot?.46+m.random()*.31:0})
}

// A defender can still nick the ball during the plant step.
export function release(m,p,action){
 if(m.owner!==p||m.foul||m.dead||p.stun)return
 if(action.mode==='shot'){
  const keeper=m.players[11*(1-p.side)]
  const space=52.5-p.dir*keeper.z,range=52.5-p.dir*p.z
  const style=space>4.7&&range>11&&range<22?'chip':range<11&&abs(p.x)>2?'driven':'normal'
  m.shoot(p,action.power,undefined,false,style)
 }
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

function decide(m,p,defenceLine){
 const dir=p.dir,depth=p.z*dir,range=52.5-depth
 const run=carryPlan(m,p)
 if(p.age<.205)return run
 const gap=spaceAt(m,p,p.x+p.vx*.23,p.z+p.vz*.23,.23)
 const pressure=clamp((5.3-gap)/4,0,1)
 const angle=abs(p.x)/max(3,range)
 const goal=hypot(range,p.x)
 let shot=-1
 if(goal<27.8&&angle<1.8){
  const block=min(lane(m,p,-2.6,dir*52.5,27,true),lane(m,p,2.6,dir*52.5,27,true))
  shot=.94-.023*(goal-10)-.24*min(1,angle)-.52*block+.12*pressure
  shot-=.036*max(0,goal-17)*(1.16-.42*pressure)
  if(goal<11&&angle<.83)shot+=.23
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
   const flank=depth>9&&depth<38&&abs(p.x)<12&&abs(x)>12&&forward>1&&q.job!=='cb'?(1-danger)*.32:0
   const breakLine=through?(channel?.23:dart?.1:0):0
   const value=.3+.37*gain+.16*min(1,open/7)+.29*finish+.085*escape
    +.08*pressure-.53*danger-.13*max(0,(length-19)/17)+inside*.11
    +(q===m.me?.055+m.c.bonds[0]*.001:0)+(through?.062:0)
    +(q===m.passer&&forward>2?.1:0)-(back?.12:0)
    +(1-danger)*(breakLine+(counter?.14*gain:0)+(wide&&inside>.4&&forward<0?.12:0)+(switchPlay?.17:0))
    -contested*(through?.19:.115)+flank
   if(value>best){best=value;ally=q;mode=through?'through':'short'}
  }
 }
 const carry=.29+.49*run.score-.17*pressure-.14*clamp((p.age-1.2)/1.6,0,1)+(gap>5.5&&run.score>.73?.09:0)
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
 if(p.action?.kind!=='prepare'&&(!p.run||m.clock>=p.think)){
  p.run=decide(m,p,defenceLine)
  p.think=m.clock+.108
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

// Keep one diagonal run and one short outlet at a time. Scan before the
// players move so the result doesn't depend on shirt order.
export function coordinate(m,plan,limit){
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
 if(call?.player===p&&m.clock<call.until){
  x=call.x;z=call.depth;burst=true
 }else if(giveAndGo){
  x=clamp(p.runX,-24,24);z=max(z,min(45,p.runZ+10));burst=true
 }else if(owner&&plan?.outlet===p){
  x=plan.outX;z=plan.outZ*dir
 }else if(owner&&plan?.runner===p&&!cross){
  x=plan.runX;z=plan.runDepth;burst=true
 }else if(owner&&job!=='cb'&&job!=='fb'&&job!=='wb'){
  if(p.scanOwner!==owner||m.clock>=p.scan){
   p.shift=findSpace(m,p,x,z,limit)
   p.scanOwner=owner;p.scan=m.clock+.32
  }
  x+=p.shift*(system.pair||job==='dm'||cross?.52:1)
 }
 // Brake before the offside line while waiting for the pass. The intended
 // receiver switches to meetPass as soon as the ball leaves the foot.
 z=min(z,limit)
 return {x:clamp(x,-30,30),z:dir*clamp(z,-46,47),burst:burst&&(giveAndGo||counter||depth>10||owner?.vz*dir>1.2||call?.player===p&&m.clock<call.until)}
}
