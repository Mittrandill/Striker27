import {T,group,scene,box,batch,prepareModels,finish,flat,mesh,PI,cos,sin,abs,arc,hypot,min,max} from './engine.js'
import {cruise} from './snow.js'
import {car,showCar} from './vehicles.js'
import {contact} from './contacts.js'

// The map and both traffic lanes use the same centreline.
export const roadPoints=[[-32,10.1],[-20,9.8],[-5,10.18],[4,10.15],[21,9.45],[34,9.98],[41,7.7],[44.8,.1],[44.7,-13],[41.6,-25],[42,-39],[38,-47],[25,-50.9],[7,-50],[-9,-52.2],[-24,-50.1],[-37,-47],[-43.5,-40],[-43,-25],[-45,-10],[-44,1],[-40,8.2]]
export const parking=[[-10.7,5.18,.037,2],[36.22,-20,PI/2+.22,4],[-37.1,-29,-PI/2,5],[32.33,-42,.15,6],[-23.78,5.12,-.076,3],[30.61,4.86,.094,7]]
export class Streets{
 constructor(world){
  const curve=new T.CatmullRomCurve3(roadPoints.map(([x,z])=>new T.Vector3(x,0,z)),true)
  curve.arcLengthDivisions=1200
  this.length=curve.getLength()
  this.at=(d,side=0)=>{
   const t=(d/this.length%1+1)%1,p=curve.getPointAt(t),dir=curve.getTangentAt(t)
   return {x:p.x-dir.z*side,z:p.z+dir.x*side,yaw:Math.atan2(-dir.z,dir.x)}
  }
  const p=group()
  const road=finish('road','#998f88',2.2,this.length/3.3)
  const v=[],uv=[],idx=[]
  for(let j=0;j<=336;j++){
    for(const side of [-1,1]){
     const {x,z}=this.at(this.length*j/336,side*3.59)
     v.push(x,-.013,z);uv.push((side+1)/2,j/336)
    }
    const a=2*j
    if(j)idx.push(a-2,a-1,a,a,a-1,a+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  mesh(p,g,road,0,0,0,false)
  const stripe='#d6cdb6',steps=Math.ceil(this.length/1.21)
  // Align the crossings with the four pedestrian approaches, even on bends.
  const samples=curve.getSpacedPoints(1500)
  const crossings=[[0,10.2],[0,-51.2],[-43,-22.37],[42,-22.37]].map(([x,z])=>{
   let distance=Infinity,at=0
   samples.forEach((p,i)=>{
    const d=(p.x-x)**2+(p.z-z)**2
    if(d<distance){distance=d;at=i}
   })
   return this.length*at/(samples.length-1)
  })
  for(let j=0;j<steps;j++){
   const d=this.length*j/steps,c=this.at(d)
   const crossing=crossings.some(mid=>abs(mid-d)<2.72)
   if(j%3===0&&!crossing)box(p,1.26,.006,.081,c.x,-.005,c.z,stripe).rotation.y=c.yaw
   for(const side of [-1,1]){
    const u=this.at(d,3.62*side)
    if(u.x>39&&u.z>4.82&&u.z<13.18)continue
    const b=this.at(d-.5*this.length/steps,3.62*side),e=this.at(d+.5*this.length/steps,3.62*side)
    box(p,hypot(e.x-b.x,e.z-b.z)-.007,crossing?.051:.123,.173,u.x,-.014,u.z,['#bfb7a8','#cbc3b3','#ada99e'][j%3]).rotation.y=u.yaw
    const t=this.at(d,3.22*side)
    box(p,1.46,.005,.057,t.x,-.005,t.z,stripe).rotation.y=t.yaw
   }
  }
  for(const mid of crossings)for(let j=-3;j<=3;j++){
   const c=this.at(mid+j*.594)
   box(p,.348,.006,6.09,c.x,-.005,c.z,stripe).rotation.y=c.yaw
  }
  batch(p)
  this.parked=parking.concat([[-67.95,-29.6,0,3],[-67.95,-38.6,PI,4],[-67.95,-44.6,0,5],[-76.14,-26.6,PI,2]],
    [77,86,98,130,139,148].map((x,j)=>[x,[-65,-48.6,-59.4,-43,-65,-48.6][j],PI/2,2+j])
  ).map(([x,z,yaw,i])=>{
    const a=car(scene,i,true);a.position.set(x,0,z);a.rotation.y=yaw
    const {length,width}=a.userData
    world.wall(x,z,length*abs(cos(yaw))+width*abs(sin(yaw)),length*abs(sin(yaw))+width*abs(cos(yaw)),false)
    return a
  })
  this.traffic=[11,23,45,58,86,116,151,185,218,260].map((d,i)=>({
    d:d*this.length/280,dir:i%2?-1:1,speed:3,model:car(scene,i)
  }))
  // The taxi uses its own paint program even though the body is shared.
  const level=scene,fleet=new Map()
  for(const {model} of this.traffic)fleet.set(model.userData.taxi?'taxi':model.name,model)
  const models=[...fleet.values()]
  Promise.all(models.map(m=>m.userData.ready)).then(()=>prepareModels(level,models))
 }
 update(c,dt,darkness=0,snow){
  for(const p of this.parked){
   showCar(p,hypot(c.x-p.position.x,c.z-p.position.z))
   if(p.visible)p.position.y=snow?.active?snow.depth(p.position.x,p.position.z)*.18:0
  }
  for(const v of this.traffic){
   const point=this.at(v.d,v.dir*(1.73-(v.offset||0)))
   const dx=c.x-point.x,dz=c.z-point.z,x=cos(point.yaw)*v.dir,z=-sin(point.yaw)*v.dir
   const ahead=dx*x+dz*z,across=abs(dx*z-dz*x)
   const target=point.z>4?5.65:7.72
   let clearance=Infinity
   if(!c.driving&&across<1.69&&ahead>=0)clearance=max(0,ahead-v.model.userData.length/2-.86)
   let blocked=false
   if(c.car&&hypot(c.car.x-point.x,c.car.z-point.z)<16){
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
    const free=this.traffic.every(o=>{
     if(o===v)return true
     if(o.passing||o.offset>.04)return false
     const ahead=((o.d-v.d)*v.dir+this.length)%this.length
     return o.dir===v.dir||ahead>26&&ahead<this.length-5
    })
    if(free){v.passing=true;v.start=v.d;v.wait=0}
   }
   if(v.passing&&((v.d-v.start)*v.dir+this.length)%this.length>12)v.passing=false
   let targetOffset=v.passing?3.46:0
   if(c.car&&blocked&&!v.passing&&v.wait>.65&&v.shoulder==null){
    const lane=this.at(v.d,0)
    const sideways=(c.car.x-lane.x)*sin(lane.yaw)+(c.car.z-lane.z)*cos(lane.yaw)
    if(abs(sideways)<.45&&abs(sin(c.car.yaw-lane.yaw))<.23)v.shoulder=v.d
   }
   if(v.shoulder!=null){
    if(((v.d-v.shoulder)*v.dir+this.length)%this.length>12)v.shoulder=null
    else targetOffset=-.82
   }
   const shift=(v.offset||0)+max(-dt*2.4,min(dt*2.4,targetOffset-(v.offset||0)))
   if(shift!==v.offset){
    const trial=this.at(v.d,v.dir*(1.73-shift))
    const {length,width}=v.model.userData
    if(!c.car||!contact(c.car.x,c.car.z,c.car.yaw,trial.x,trial.z,length/2,width/2,trial.yaw,c.car))v.offset=shift
   }
   for(const other of this.traffic){
    if(other===v)continue
    const gap=((other.d-v.d)*v.dir+this.length)%this.length
    if(other.dir!==v.dir){
     if(other.passing||other.offset>.04){
      const travelled=((other.d-other.start)*other.dir+this.length)%this.length
      clearance=min(clearance,max(0,gap-max(6,26-travelled)))
     }
     continue
    }
    clearance=min(clearance,max(0,gap-5.54))
   }
   const grip=snow?.active?snow.grip(point.x,point.z):null
   v.speed=grip?cruise(v.speed,target,clearance,grip,dt):min(target,clearance*1.55,v.speed+dt*2.63)
   if(v.passing)v.speed=min(v.speed,4.2)
   v.d=(v.d+v.dir*dt*v.speed+this.length)%this.length
   const p=v.model
   v.point=point
   const distance=hypot(dx,dz)
   showCar(p,distance)
   if(!p.visible)continue
   p.position.set(point.x,grip?snow.depth(point.x,point.z)*.18:0,point.z)
   if(grip)snow.vehicle(v,point,v.speed,dt)
   p.rotation.y=point.yaw+(v.dir===1?0:PI)
   const {wheels,lights}=p.userData
   if(lights)lights.visible=darkness>.37
   const tangent=this.at(v.d+v.dir*2.5).yaw
   const turn=arc(point.yaw,tangent)
   for(const wheel of wheels){
    if(wheel.parent.position.x>0)wheel.parent.rotation.y=turn
    wheel.rotation.z-=dt*v.speed/wheel.userData.radius
   }
  }
 }
}
