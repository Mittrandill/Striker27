import {cruise} from './snow.js'
import {contact} from './contacts.js'
import {hazard,pedestrianGap,mergeSpace} from './traffic-flow.js'

const {min,max,hypot,abs,cos,sin}=Math

export function ringStep(st,v,c,dt,snow){
 const point=st.at(v.d,v.dir*(1.73-(v.offset||0)))
 const dx=c.x-point.x,dz=c.z-point.z,x=cos(point.yaw)*v.dir,z=-sin(point.yaw)*v.dir
 const ahead=dx*x+dz*z,across=abs(dx*z-dz*x)
 const rescue=st.priorityFor(point)
 const target=rescue?1.937:point.z>4?5.65:7.72
 let clearance=st.lights.clearance(point,{id:'ring',d:v.d},v.dir,v.model.userData.length/2,v.speed)
 clearance=min(clearance,v.cabGap??Infinity,v.junction??Infinity,pedestrianGap(point,v,st.world.walkers))
 for(const other of st.others||[])clearance=min(clearance,hazard(point,v,other))
 if(!st.aboard&&!c.driving&&across<1.69&&ahead>=0)clearance=min(clearance,max(0,ahead-v.model.userData.length/2-.86))
 let blocked=false
 if(c.car&&!c.car.store&&hypot(c.car.x-point.x,c.car.z-point.z)<16){
  for(const d of [-1.52,0,1.52]){
   const u=c.car.x+d*cos(c.car.yaw)-point.x,h=c.car.z-d*sin(c.car.yaw)-point.z
   const front=u*x+h*z
   if(front>=0&&abs(u*z-h*x)<2.03){
    blocked=true
    clearance=min(clearance,max(0,front-v.model.userData.length/2-1.55))
   }
  }
 }
 // Wait for a gap and pass a stationary obstruction one vehicle at a time.
 // The opposing lane yields until the passing car has fully merged back.
 v.wait=blocked&&clearance<2.8?(v.wait||0)+dt:0
 if(v.wait>1.35&&!v.passing&&v.shoulder==null){
  const free=st.traffic.every(o=>{
   if(o===v||o.parked||o.route)return true
   if(o.passing||o.offset>.04)return false
   const ahead=((o.d-v.d)*v.dir+st.length)%st.length
   return o.dir===v.dir||ahead>26&&ahead<st.length-5
  })
  if(free){v.passing=true;v.start=v.d;v.wait=0}
 }
 if(v.passing&&((v.d-v.start)*v.dir+st.length)%st.length>12)v.passing=false
 let targetOffset=rescue?-.78:v.passing?3.46:0
 if(c.car&&blocked&&!v.passing&&v.wait>.65&&v.shoulder==null){
  const lane=st.at(v.d,0)
  const sideways=(c.car.x-lane.x)*sin(lane.yaw)+(c.car.z-lane.z)*cos(lane.yaw)
  if(abs(sideways)<.45&&abs(sin(c.car.yaw-lane.yaw))<.23)v.shoulder=v.d
 }
 if(v.shoulder!=null){
  if(((v.d-v.shoulder)*v.dir+st.length)%st.length>12)v.shoulder=null
  else targetOffset=-.82
 }
 const shift=(v.offset||0)+max(-dt*2.4,min(dt*2.4,targetOffset-(v.offset||0)))
 if(shift!==v.offset){
  const trial=st.at(v.d,v.dir*(1.73-shift))
  const {length,width}=v.model.userData
  if((!c.car||c.car.store||!contact(c.car.x,c.car.z,c.car.yaw,trial.x,trial.z,length/2,width/2,trial.yaw,c.car))&&
    mergeSpace(st,v,trial))v.offset=shift
 }
 for(const other of st.traffic){
  if(other===v||other.parked||other.route)continue
  const gap=((other.d-v.d)*v.dir+st.length)%st.length
  if(other.dir!==v.dir){
   if(other.passing||other.offset>.04){
    const travelled=((other.d-other.start)*other.dir+st.length)%st.length
    clearance=min(clearance,max(0,gap-max(6,26-travelled)))
   }
   continue
  }
  clearance=min(clearance,max(0,gap-5.54))
  if(gap<13)clearance=min(clearance,hazard(point,v,other))
 }
 const grip=snow?.active?snow.grip(point.x,point.z):null
 v.speed=grip?cruise(v.speed,target,clearance,grip,dt):min(target,clearance*1.55,v.speed+dt*2.63)
 if(v.passing)v.speed=min(v.speed,4.2)
 if(Number.isFinite(v.cabGap))v.speed=min(v.speed,v.cabGap/max(.00001,dt))
 v.d=(v.d+v.dir*dt*v.speed+st.length)%st.length
 v.point=st.at(v.d,v.dir*(1.73-(v.offset||0)))
 return grip
}
