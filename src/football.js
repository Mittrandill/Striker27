import {clamp} from './data.js'

const {abs,sign,sqrt,sin,cos,hypot,max,min,exp}=Math
const radius=.12,iron=.069
export const distance=(p,q)=>hypot(p.x-q.x,p.z-q.z)

// Time to the intercept point matters more than proximity to the passer.
// Penalise defenders who can get into the passing lane before the ball.
export function laneRisk(players,p,q){
 const dx=q.x-p.x,dz=q.z-p.z,d2=dx*dx+dz*dz
 if(d2<.01)return 1
 const travel=sqrt(d2)/19
 let risk=0
 for(const o of players){
  if(o.side===p.side||o.stun>0)continue
  const u=clamp(((o.x-p.x)*dx+(o.z-p.z)*dz)/d2,0,1)
  if(u<.04)continue
  const time=u*travel
  const gap=hypot(o.x+o.vx*min(.34,time)-p.x-u*dx,o.z+o.vz*min(.34,time)-p.z-u*dz)
  risk=max(risk,1-gap/(1.25+2.4*time))
 }
 return risk
}

export function passTarget(players,p,aim,mode){
 let best=null,score=-Infinity
 const {x,z}=aim.x||aim.z?aim:{x:0,z:p.dir}
 for(const q of players){
  if(q===p||p.side!==q.side||!q.j||q.stun>0)continue
  const d=distance(q,p)
  if(d<.2)continue
  const forward=(q.z-p.z)*p.dir
  const alignment=((q.x-p.x)*x+(q.z-p.z)*z)/d
  let value=alignment*31-d*.55+forward*.19
  if(mode==='through')value+=forward*.53+q.vz*p.dir*1.1+(q.j>=8?4:0)
  if(mode==='loft')value+=min(20,d)*.83-abs(q.x)*.21
  else value-=laneRisk(players,p,q)*15
  if(value>score){score=value;best=q}
 }
 return best
}

// The first touch cushions the incoming velocity. Each subsequent touch
// pushes the ball ahead, with a longer stride when running into space.
export function carry(b,p,dt,skill,trick,close=false){
 const speed=hypot(p.vx,p.vz),run=min(1,speed/8)
 const pace=min(1,speed*1.9)*(1.5+run*.86+(close?.48:0))
 const old=p.stride
 p.stride+=dt*pace
 // Each half cycle is a real footfall. Stay on the dribbling foot until
 // a cut or an opponent on that shoulder calls for the other boot.
 const step=Math.floor(p.stride*2)
 const landed=step!==Math.floor(old*2)
 const outside=(p.bank||0)-(p.brace||0)
 const down=step%2?-1:1
 if(landed&&!trick&&p.stride>=(p.outsideUntil||0)&&abs(outside)>.34&&down*outside>0)p.dribbleFoot=down
 const foot=p.dribbleFoot||-1
 const touch=landed&&down===foot
 const phase=(p.stride+(foot<0?.5:0))%1
 const fx=sin(p.face),fz=cos(p.face)
 const marker=p.protect
 const shield=marker?clamp((p.x-marker.x)*fz-(p.z-marker.z)*fx,-1,1):0
 const cradle=p.trap?max(0,1-p.age/(p.trap+.08)):0
 // The outside boot moves the ball away from the loaded shoulder.
 const brace=p.brace||0
 const side=(.096+.033*cos(phase*Math.PI*2)+.16*cradle)*foot+shield*.21-brace*(close||marker?.23:.105)
 const alignment=(fx*p.vx+fz*p.vz)/max(.2,speed)
 const turning=clamp(1-alignment,0,1)*run
 const stride=run*(.235+.22*(1-skill))*(1-turning)*(close?.42:1)
 const lead=(close?.35:.405)+stride*(.27+.73*sin(phase*Math.PI))-.11*turning+(p.unsteady||0)*(close?.09:.32)
 let x=fx*lead+fz*side,z=fz*lead-fx*side
 const pressure=trick?.blend||0
 if(trick){
  x+=(trick.s*trick.forward+trick.c*trick.side-x)*pressure
  z+=(trick.c*trick.forward-trick.s*trick.side-z)*pressure
 }
 const dx=p.x+x-b.x,dz=p.z+z-b.z
 const settle=p.trap?clamp(p.age/p.trap,.15,1):1
 const pull=1-exp(-dt*(10+skill*7+turning*10+(close?4:0)+pressure*26)*settle)
 const control=10+3*skill+pressure*(7+11*skill)
 b.vx+=(p.vx+dx*control-b.vx)*pull
 b.vz+=(p.vz+dz*control-b.vz)*pull
 if(touch&&pressure<.19){
  b.vx+=fx*stride*6.4;b.vz+=fz*stride*6.4
 }
 b.x+=b.vx*dt;b.z+=b.vz*dt
 b.rollSpeed=hypot(b.vx,b.vz)
 if(b.y>.26){
  b.vy-=dt*9.81;b.y=max(radius,b.y+b.vy*dt)
 }else{
  b.vy=0
  b.y+=(radius+.024*sin(phase*Math.PI)*run-b.y)*(1-exp(-dt*18))
 }
 return touch
}

function rebound(b,dx,dy,dz){
 const d=hypot(dx,dy,dz)
 if(d>=radius+iron||d<.00001)return false
 const impulse=(b.vx*dx+b.vy*dy+b.vz*dz)/(d*d)
 if(impulse>=0)return false
 const out=(radius+iron+.002)/d-1
 b.x+=dx*out;b.y+=dy*out;b.z+=dz*out
 b.vx-=1.73*impulse*dx;b.vy-=1.73*impulse*dy;b.vz-=1.73*impulse*dz
 b.rollSpeed=hypot(b.vx,b.vz)*.24
 b.spin*=.48
 return true
}

// Subdivide fast shots so the centre can't jump over a post in a frame.
export function flight(b,dt,inNet=false){
 const pitch=b.pitch
 b.bounceSpeed=0
 const count=max(1,Math.ceil(dt*120-1e-8),Math.ceil(hypot(b.vx,b.vy,b.vz)*dt/.09))
 const step=dt/count
 let frame=false
 for(let i=0;i<count;i++){
  const ground=b.y<=radius+.001&&abs(b.vy)<.3
  const speed=hypot(b.vx,b.vz)
  // Surface speed at the bottom of the ball (radius times spin). At
  // contact, friction trades sliding momentum for rotation. Once matched,
  // resistance slows both together and the ball comes to a complete rest.
  let drag
  if(ground){
   const slip=speed-(b.rollSpeed??speed)
   const grip=step*2.85*(pitch?.traction??1)
   const friction=clamp(slip/3.5,-grip,grip)
   const dragLoss=step*(1.85+speed*.16)*(pitch?.roll??1)
   const after=max(0,speed-friction-dragLoss)
   drag=speed>.0001?after/speed:0
   b.rollSpeed=after>.01&&speed>.0001?after-(slip-friction*3.5):0
  }else{
   drag=exp(-step*(.036+.004*speed))
   b.rollSpeed=(b.rollSpeed??speed*.4)*exp(-step*.32)
  }
  const angle=b.spin*step*(ground?.24:1),u=b.vx,v=b.vz
  b.vx=(u*cos(angle)-v*sin(angle))*drag
  b.vz=(u*sin(angle)+v*cos(angle))*drag
  b.spin*=exp(-step*(ground?3:.68))
  b.x+=b.vx*step;b.z+=b.vz*step
  if(!ground&&pitch){
   const wind=step*min(1,(b.y-radius)*1.4)
   b.vx+=pitch.windX*wind;b.vz+=pitch.windZ*wind
  }
  const gravity=9.81+(b.dip||0)*min(1,speed/24)
  const startY=b.y,vertical=b.vy
  b.y+=step*(vertical-.5*gravity*step);b.vy-=step*gravity
  if(b.y<radius){
   b.y=radius
   if(b.vy<-.84){
    // Resolve at the instant of impact, then use the remainder of the
    // substep for the bounce. A skimming ball loses less speed to turf.
    const impact=sqrt(vertical*vertical+2*gravity*max(0,startY-radius))
    const rest=clamp(step-(vertical+impact)/gravity,0,step)
    b.bounceSpeed=max(b.bounceSpeed,impact)
    const sliding=speed-b.rollSpeed,grip=pitch?.traction??1
    const load=clamp(impact/5,.21,1)
    const skid=clamp(1-((1-(pitch?.skid??.93))+clamp(sliding*.003,-.02,.06))*load,.7,.998)
    b.rollSpeed+=sliding*clamp(impact*.084,.15,.72)*grip
    const lift=impact*clamp(.54-impact*.008,.38,.53)*(pitch?.bounce??1)
    b.y+=max(0,rest*(lift-rest*4.905))
    b.vy=lift-rest*9.81
    const kick=b.spin*load*grip*.053,dx=b.vx
    b.vx=(dx*cos(kick)-b.vz*sin(kick))*skid
    b.vz=(dx*sin(kick)+b.vz*cos(kick))*skid
    b.spin*=1-.46*load
   }
   else b.vy=0
   b.dip=0
  }
  const dz=b.z-sign(b.z)*52.5,dx=b.x-sign(b.x)*3.66
  if(abs(dz)<radius+iron){
   if(b.y<=2.44&&rebound(b,dx,0,dz))frame=true
   if(abs(b.x)<=3.66&&rebound(b,0,b.y-2.44,dz))frame=true
  }
  if(!inNet&&(abs(b.z)>52.5+radius||abs(b.x)>34+radius))break
 }
 return frame
}
