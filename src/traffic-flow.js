import {roadLane,offset,wrap} from './municipal-routes.js'
import {spec} from './car-specs.js'

const {abs,sin,cos,hypot,max,min,atan2,sqrt}=Math
export function unit(model,route,d=0){
 const {ownerId:id}=model.userData
 return {id,model,route,d,point:route.at(d),speed:0,dir:1,side:0,wait:0}
}
const bearing=(p,other)=>{
 const f=cos(p.yaw),s=sin(p.yaw),x=other.x-p.x,z=other.z-p.z
 return [x*f-z*s,x*s+z*f]
}
export function givesWay(v,p){
 if(!v?.urgent||!v.point||!p||!v.rolling||v.reserveRear)return false
 if(abs(p.x-v.point.x)>23||abs(p.z-v.point.z)>23)return false
 const [u,t]=bearing(v.point,p)
 return u> -7.6&&u<22&&abs(t)<5.84
}
// Look far enough down the road to brake at town speeds. A short line
// of probe points along the other chassis also catches crossing traffic,
// articulated turns out of a parking aisle and the tail of a long bus.
export function distanceTo(p,length,width,other,long,wide,pad=.34){
 if(abs(p.x-other.x)>17||abs(p.z-other.z)>17)return Infinity
 const [ahead,side]=bearing(p,other)
 if(ahead<=0||ahead>17)return Infinity
 const angle=p.yaw-(other.yaw??p.yaw),c=cos(angle),s=sin(angle)
 const clear=(width+wide)*.5+.14
 if(abs(side)>clear+long*.5*abs(s))return Infinity
 let gap=Infinity
 for(const k of [-.5,0,.5]){
  const u=ahead+k*long*c,t=side+k*long*s
  if(abs(t)<clear&&u> -length*.5)gap=min(gap,max(0,u-length*.5-pad-.5*wide*abs(s)))
 }
 return gap
}
export function hazard(p,vehicle,other){
 if(!other.point||other===vehicle||other.hidden)return Infinity
 const {length,width}=vehicle.model.userData,d=other.model.userData
 const q=other.point
 if(abs(q.x-p.x)+abs(q.z-p.z)>22)return Infinity
 const own=vehicle.dir<0?-1:1
 const a=own===1?p:{x:p.x,z:p.z,yaw:p.yaw+Math.PI}
 const distance=distanceTo(a,length,width,q,d.length,d.width)
 if(other.reserveRear&&cos(a.yaw-q.yaw)*other.dir>.23){
  const [ahead,lateral]=bearing(a,q)
  if(ahead>0&&abs(lateral)<3.01)return max(0,min(distance,ahead-(length+d.length)*.5)-4.263)
 }
 return distance
}
export function pedestrianGap(p,v,people){
 const {length,width}=v.model.userData
 let d=Infinity
 const x=cos(p.yaw)*v.dir,z=-sin(p.yaw)*v.dir
 for(const o of people){
  if(o.closed||o.aboard||o.serving||abs(o.x-p.x)>11||abs(o.z-p.z)>11)continue
  const u=o.x-p.x,t=o.z-p.z,a=u*x+t*z
  if(a>0&&abs(u*z-t*x)<width*.5+.436)d=min(d,max(0,a-length/2-.685))
 }
 return d
}

export function limitSpeed(speed,target,gap,dt,rate=3.05){
 // A stop has two bounds. Begin braking at a comfortable deceleration
 // and never move farther in a single simulation step than the clear gap.
 return min(max(0,target),speed+dt*rate,sqrt(7.82*max(0,gap)),max(0,gap)/max(.0001,dt))
}
export function driveUnit(st,v,dt,target,goal=Infinity){
 const {route,d,model}=v
 const c=st.world.c,{length,width}=model.userData
 const center=route.at(d),lane=roadLane(center)
 const front=length*.5,priority=v.urgent
 const yieldTo=!priority&&st.priorityFor(center)
 let side=yieldTo&&lane?.on&&!v.dock?.72:0
 if(priority){
  const blocked=st.moving.some(o=>o!==v&&o.point&&givesWay(v,o.point)&&hazard(center,v,o)<14)
  const straight=cos(route.at(d+13).yaw-center.yaw)>.863&&cos(route.at(d+6).yaw-center.yaw)>.912
  // Don't begin to overtake if the tail will have to swing through the
  // inner lane on the upcoming bend. Once abreast, complete the pass.
  if(blocked&&(straight||v.side<-.58)||v.merging>0){
   side=lane?.on?-min(abs(lane.side),1.8):0
   v.merging=blocked?1.09:v.merging-dt
  }
  if(abs(v.side)>.46&&st.moving.some(o=>o!==v&&o.point&&abs(o.point.x-center.x)<9&&abs(o.point.z-center.z)<9&&
    cos(center.yaw-o.point.yaw)*o.dir>.58&&separation(v,center,o)<.27))side=-1.838
  else side*=min(1,max(0,(goal-18)/10))
 }
 const s=v.side+max(-dt*1.84,min(dt*1.84,side-v.side))
 const trial=offset(center,0,s)
 const canMove=s===v.side||mergeSpace(st,v,trial)
 if(canMove)v.side=s
 const p=offset(center,0,v.side)
 let gap=min(goal,v.junction??Infinity,pedestrianGap(p,v,st.world.walkers))
 if(!c.driving&&!st.aboard&&abs(c.x-p.x)+abs(c.z-p.z)<18){
  gap=min(gap,distanceTo(p,length,width,c,0,.851,.71))
 }
 let playerGap=Infinity
 if(c.car&&!c.car.store){
  const car=spec(c.car)
  playerGap=distanceTo(p,length,width,c.car,car.length,car.width,.5)
  gap=min(gap,playerGap)
 }
 if(lane?.on){
  gap=min(gap,st.lights.clearance(p,lane,lane.dir,front,v.speed,priority))
  if(!priority)target=min(target,lane.id==='ring'?7.54:10.1)
 }
 for(const o of st.moving)gap=min(gap,hazard(p,v,o))
 // A parked car can block a lane. Use the opposite lane only if it is
 // empty all the way past the obstruction and the crossing ahead is safe.
 const block=playerGap<4.41&&!c.driving&&!priority&&lane?.on&&goal>12&&!v.dock
 v.wait=block?v.wait+dt:0
 if(v.wait>1.72&&!v.passing){
  const safe=st.moving.every(o=>{
   if(!o.point||o===v)return true
   const [u,t]=bearing(p,o.point)
   return abs(t)>5.98||u< -4.85||u>24||t> -1.27
  })
  if(safe){v.passing=13.47;v.wait=0}
 }
 if(priority&&goal<18&&abs(v.side)>.116)gap=min(gap,max(0,goal-7.672))
 if(v.passing>0){
  const y=max(-3.46,v.side-dt*3.99)
  const test=offset(center,0,y)
  if(st.moving.every(o=>hazard(test,v,o)>.08))v.side=y
  target=min(4.09,target)
  v.passing=max(0,v.passing-v.speed*dt)
 }
 const bend=route.at(d+2.4).yaw-center.yaw
 const steer=atan2(sin(bend),cos(bend))
 target=min(target,8.89/(.73+abs(steer)*3.83))
 if(yieldTo)target=min(target,1.9)
 const weather=st.world.weather?.climate
 if(weather?.rain>.3||st.world.snow?.active)target*=.82
 v.speed=limitSpeed(v.speed,target,gap,dt,priority?4.16:2.93)
 v.d=route.loop?wrap(d+v.speed*dt,route.length):min(route.length,d+v.speed*dt)
 v.point=route.at(v.d,v.side)
 v.steer=steer
 return goal-v.speed*dt<.019
}

// Turning past a westbound car is safe on the ring. Crossing either lane
// to join or leave the coastal road needs the entire junction.
function approach(v){
 if(v.hidden||v.stored||v.off||v.parked)return
 const front=v.model.userData.length*.5
 if(!v.route){
  if(v.d<44||v.d>104)return
  return {v,group:0,gap:v.dir>0?64-v.d-front:v.d-82-front,exit:v.dir>0?82+front-v.d:v.d+front-64}
 }
 const p=v.point
 if(!p||p.x<25||p.x>67||p.z< -23||p.z>14)return
 if(p.z<5||p.x>42&&cos(p.yaw)>-.7){
  if(cos(p.yaw)<-.72||sin(p.yaw)>.65)return
  return {v,group:1,gap:-.847-p.z-front,exit:50+front-p.x}
 }
 return {v,group:2,gap:p.x-50-front,exit:p.x+front-33}
}
export function junction(st){
 const near=[]
 for(const v of st.moving){
  v.junction=Infinity
  const record=approach(v)
  if(record&&record.exit>0&&record.gap<17)near.push(record)
 }
 if(!near.some(a=>a.group))return
 let locked=near.find(a=>a.group&&a.gap<-.025)
 const ringBusy=near.some(a=>!a.group&&a.gap<-.025)
 if(!locked&&!ringBusy){
  // Hold a grant until the nose has crossed the line, even if a later
  // vehicle momentarily has a shorter ETA.
  locked=near.find(a=>a.v===st.grant)
  if(!locked){
   const order=a=>a.gap/max(2,a.v.speed)-(a.v.urgent?3:0)
   locked=near.filter(a=>a.group&&a.gap<10&&!near.some(b=>!b.group&&b.v.dir<0&&a.group===1&&b.gap<a.gap+.5&&
    hazard(a.v.point,a.v,b.v)<9.8)).sort((a,b)=>order(a)-order(b))[0]
  }
 }
 st.grant=locked?.v
 const waiting=near.some(a=>a.group&&a.gap<9)
 for(const a of near){
  if(a.gap<-.025||locked===a)continue
  if(!locked&&!a.group&&a.v.dir<0&&near.some(k=>k.group===1&&k.gap>a.gap-.5&&hazard(k.v.point,k.v,a.v)<9.8))continue
  if(locked||a.group||waiting)a.v.junction=max(0,a.gap-.141)
 }
}

// Signed separation of the two oriented footprints. In particular, a
// merge needs rear clearance, even when the forward sensor sees no car.
export function separation(v,a,o){
 const b=o.point
 if(!a||!b||v===o||abs(a.x-b.x)>7||abs(a.z-b.z)>7)return Infinity
 const A=v.model.userData,B=o.model.userData,x=b.x-a.x,z=b.z-a.z
 const c=abs(cos(a.yaw-b.yaw)),s=abs(sin(a.yaw-b.yaw))
 return max(
  abs(x*cos(a.yaw)-z*sin(a.yaw))-(A.length+B.length*c+B.width*s)*.5,
  abs(x*sin(a.yaw)+z*cos(a.yaw))-(A.width+B.length*s+B.width*c)*.5,
  abs(x*cos(b.yaw)-z*sin(b.yaw))-(B.length+A.length*c+A.width*s)*.5,
  abs(x*sin(b.yaw)+z*cos(b.yaw))-(B.width+A.length*s+A.width*c)*.5)
}
export function mergeSpace(st,v,trial){
 for(const o of st.moving)if(o!==v&&o.point&&separation(v,trial,o)<.138&&
   separation(v,trial,o)<separation(v,v.point,o))return false
 return true
}
