import {scene,cam,PI,arc,prepareModels} from './engine.js'
import {platform} from './vine-slot.js'
import {liftHeight} from './civic-sites.js'
import {car,showCar} from './vehicles.js'
import {carKit} from './car-kit.js'
import {Boarding} from './boarding.js'
import {Forecourt} from './forecourt.js'
import {Drive,carPoint,garage,relative,parkedWalls} from './driving.js'
import {Walkways} from './walkways.js'
import {sound} from './audio.js'
import {bikeDestination} from './bicycle.js'
import {closing} from './contacts.js'
import {initialise,failure,atPump} from './maintenance.js'
import {limits} from './lots.js'
import {spec,cars} from './car-specs.js'

const {abs,cos,sin,hypot}=Math
export class PlayerCar{
 drive=new Drive()
 dir=1
 constructor(world){
  const c=world.c
  this.w=world
  this.p=c.car??={...garage,cargo:[],open:false}
  initialise(this.p)
  if(this.p.store)c.driving=false
  this.manual=0
  this.station=new Forecourt(this)
  this.fleet=new Map()
  this.mount(Object.hasOwn(cars,this.p.model)?this.p.model:'m4')
  this.blocked=(x,z,yaw)=>this.obstacle(x,z,yaw)
  this.paths()
 }
 mount(id){
  if(this.model)this.model.visible=false
  this.p.model=id
  this.spec=cars[id]
  let model=this.fleet.get(id)
  if(!model){
   const level=scene
   model=car(level,this.spec.index,true,true)
   this.fleet.set(id,model)
   model.userData.ready=model.userData.ready.then(()=>{
    model.userData.kit=carKit(model,this.w.player.identity.seed,this.w.c)
    prepareModels(level,[model])
   })
  }
  this.model=model
  this.pushDistance=this.spec.length/2+.593
 }
 get canChoose(){
  const {c}=this.w
  return this.nearby&&this.stopped&&!this.busy&&!this.manual&&!c.driving&&!c.riding&&!c.swim&&!this.p.open
 }
 choose(id){
  if(!this.canChoose||!Object.hasOwn(cars,id))return 'Aracın yanında dur ve bagajı kapat.'
  const {p,w}=this,{length,width}=cars[id]
  const [x,z]=relative(p,w.c.x,w.c.z)
  if(Math.abs(x)<length/2+.25&&Math.abs(z)<width/2+.25)return 'Yeni araç için biraz geriye çekil.'
  // A replacement has no previous pose to back out of. Require full clearance.
  if(this.obstacle(p.x,p.z,p.yaw,{model:id}))return 'Burada yeterli boşluk yok. Açık bir yere park et.'
  this.mount(id)
  this.paths()
  this.update(0,{},0,0)
 }
 paths(){
  const w=this.w
  this.near=null
  w.paths=new Walkways(w.c.driving||this.manual||this.p.store?w.walls:[...w.walls,...parkedWalls(this.p)])
 }
 spot(){
  const {c}=this.w
  if(this.busy||this.p.store)return
  if(c.driving&&this.stopped&&platform(this.p))return {id:'tower',name:'Vine · Park asansörü'}
  if(this.manual)return {id:'releaseCar',name:'Arabayı bırak'}
  if(c.driving)return {id:'driver',name:!this.stopped?'İnmek için dur':'Arabadan in'}
  const [along,side]=relative(this.p,c.x,c.z)
  const rear=this.spec.length/2
  if(along< .54-rear&&along> -rear-1.71&&abs(side)<1.56)
   return {id:'trunk',name:this.p.open?'Bagajı kapat':'Bagajı aç'}
  if(abs(along)<rear-.49&&abs(side)<2.28)return {id:'driver',name:'Arabaya bin'}
  if(along>rear-.55&&along<rear+1.61&&abs(side)<1.58)return {id:'push',name:'Arabayı it / çek'}
 }
 get busy(){return !!this.boarding||this.station.active===true}
 get stopped(){return Math.hypot(this.drive.speed,this.drive.slip)<.2}
 get nearby(){return !this.p.store&&Math.hypot(this.p.x-this.w.c.x,this.p.z-this.w.c.z)<4.42}
 moveByHand(){
  const w=this.w,c=w.c,p=this.p
  if(this.manual){
   this.manual=0;this.drive.speed=0;this.paths();w.pace=0
   return 'Arabayı bıraktın.'
  }
  if(!this.nearby||c.driving||c.riding||c.swim||w.companion||w.pose||c.hand!=null)return 'Arabaya elin boşken ve yaya yaklaş.'
  if(p.open)return 'Önce bagajı kapat.'
  const [front]=relative(p,c.x,c.z)
  const preferred=front>0?-1:1
  for(const dir of [preferred,-preferred]){
   const a=carPoint(p,-dir*this.pushDistance,0)
   if(!w.can(a.x,a.z)||this.inTraffic(a.x,a.z,.34))continue
   this.manual=dir
   Object.assign(c,a);w.pov=false;w.jump=w.pace=0;this.drive.steer=0
   this.paths()
   return 'W ile it · S ile çek · A / D ile yön ver · E ile bırak'
  }
  return 'Tamponların önü kapalı. Y ile yol yardımı çağır.'
 }
 tow(pump=false){
  const w=this.w,c=w.c,p=this.p,d=this.drive
  if(p.store)return 'Önce Vine otoparkından arabanı indir.'
  if(!this.stopped||c.swim||c.riding||w.companion||w.pose||w.trial?.active)return 'Önce dur ve etkinliği tamamla.'
  this.manual=0
  Object.assign(d,{speed:0,slip:0,spin:0,steer:0,braking:false,signal:'',impact:null})
  Object.assign(p,pump?{x:82,z:.8,yaw:0}:{x:104,z:-5.4,yaw:Math.PI/2})
  this.station.greeted=false
  p.open=false
  c.driving=false
  Object.assign(c,carPoint(p,0,1.75))
  w.pov=false;w.ready=false;w.yaw=-Math.PI/2;w.pace=w.jump=0
  this.paths()
  this.update(0,{},0,0)
  return pump?'Bay 27’ye geldin. Y ile benzin al.':'Çekici arabanı Apex Auto’ya getirdi. Y ile servisi aç.'
 }
 toggle(){
  const w=this.w,c=w.c,p=this.p,d=this.drive
  if(this.boarding||p.store)return
  const start={x:c.x,z:c.z},heading=w.player.root.rotation.y
  if(c.driving){
   if(!this.stopped)return 'Önce fren yap ve dur.'
   let exit
   for(const offset of [-.38,-.95,1.32]){
    const driver=Math.sign(this.spec.seat[2])
    for(const side of [driver,-driver]){
     const a=carPoint(p,offset,1.56*side)
     if(!w.can(a.x,a.z)||this.inTraffic(a.x,a.z,.35))continue
     exit=a;break
    }
    if(exit)break
   }
   if(!exit)return 'Kapılar engellendi. Y ile çekici çağırabilirsin.'
   Object.assign(c,exit)
   c.driving=false;d.speed=d.slip=d.steer=d.wipers=0;d.braking=false
   if(d.signal!=='hazard')d.signalTo('')
   w.player.root.rotation.y=PI-w.yaw
  }else{
   if(w.companion)return 'Önce yürüyüşünü tamamla.'
   if(c.hand!=null)return 'Önce elindekini bagaja koy veya elini boşalt.'
   if(p.open)return 'Önce bagajı kapat.'
   c.driving=true;c.x=p.x;c.z=p.z
   w.yaw=PI/2-p.yaw
  }
  this.paths()
  w.pov=false;w.pitch=.105;w.ready=false;w.jump=w.pace=0;w.pose=''
  this.boarding=new Boarding(this,c.driving?start:c,c.driving?heading:PI-w.yaw)
  if(c.driving&&failure(p))return failure(p)+' · Y ile yol yardımı, E ile in.'
  return c.driving?'W / S · Gaz ve geri　 A / D · Direksiyon　 V · Kamera':'Arabanı park ettin. Bagaj için arka tampona yaklaş.'
 }
 inTraffic(x,z,r){
  for(const v of this.w.streets.moving){
   if(!v.point||abs(v.point.x-x)>5||abs(v.point.z-z)>5)continue
   const [u,h]=relative(v.point,x,z)
   if(abs(u)<v.model.userData.length/2+r&&abs(h)<v.model.userData.width/2+r)return true
  }
  return false
 }
 obstacle(x,z,yaw,owner=this.p){
  const a=cos(yaw),b=sin(yaw),u=abs(a),v=abs(b)
  const car=spec(owner),l=car.length/2,r=car.width/2
  const width=l*u+r*v,depth=l*v+r*u
  if(x+width>166&&z+depth> -32)return true
  if(z-depth< -101.35&&z+depth> -114&&abs(x-443)<7.95+width)return true
  if(z-depth< -100&&z+depth> -126&&abs(x-280)<39+width)return true
  if(z-depth< -74&&z+depth> -94&&(Math.abs(x-89)<15+width||Math.abs(x-134)<16+width))return true
  if(this.w.access.carBlocked(x,z,width,depth)||x+width>limits.east||z+depth>15.3||z-depth< -limits.north)return true
  if(this.manual){
   const hand=carPoint({x,z,yaw},-this.manual*this.pushDistance,0)
   if(!this.w.can(hand.x,hand.z)||this.inTraffic(hand.x,hand.z,.34))return true
  }
  // Broad phase is refreshed only after the chassis has travelled a metre.
  if(!this.near||abs(this.lastX-x)>1||abs(this.lastZ-z)>1){
   this.lastX=x;this.lastZ=z
   this.near=this.w.walls.filter(([cx,cz,r,s])=>abs(cx-x)<r+4&&abs(cz-z)<s+4)
  }
  for(const [cx,cz,r,s] of this.near){
   const dx=cx-x,dz=cz-z
   if(abs(dx)>=width+r||abs(dz)>=depth+s)continue
   const hit=closing(owner,x,z,yaw,cx,cz,r,s)
   if(hit)return hit
  }
  const [, ,bx,bz]=bikeDestination(this.w.c)
  if(abs(bx-x)<3&&abs(bz-z)<3&&closing(owner,x,z,yaw,bx,bz,.36,.36))return true
  for(const o of this.w.walkers){
   if(!o.closed&&!o.aboard&&abs(o.x-x)<3&&abs(o.z-z)<3&&closing(owner,x,z,yaw,o.x,o.z,.23,.23))return true
  }
  for(const traffic of this.w.streets.moving){
   const point=traffic.point
   if(!point||abs(point.x-x)>5.5||abs(point.z-z)>5.5)continue
   const {length,width}=traffic.model.userData
   const hit=closing(owner,x,z,yaw,point.x,point.z,length/2,width/2,point.yaw)
   if(hit){
    hit.traffic=traffic
    hit.approach=(hit.nx*cos(point.yaw)-hit.nz*sin(point.yaw))*traffic.dir*traffic.speed
    return hit
   }
  }
  return false
 }
 control(key){
  const d=this.drive
  if(key==='horn')return sound('horn')
  if(key==='wipers')d.wipers=(d.wipers+1)%3
  else if(key==='lights')d.lights=!(d.lights??this.night)
  else d.signalTo(key)
  sound('indicator')
 }
 update(dt,keys,warm,rain){
  const w=this.w,c=w.c,p=this.p,d=this.drive,q=this.model
  this.night=warm>.37
  const distance=hypot(c.x-p.x,c.z-p.z)
  showCar(q,distance)
  if(!q.visible)return
  const was=d.flash
  d.accessories(dt)
  if(was!==d.flash&&d.signal&&distance<6)sound('indicator')
  if(this.station.active)this.station.update(dt)
  else if(!this.boarding&&(c.driving||this.manual)){
   const before=failure(p),fuel=p.fuel
   d.advance(p,dt,keys,w.snow.grip(p.x,p.z),w.weather.climate.wet,this.blocked,this.manual)
   const impact=d.impact
   if(impact){
    sound('crash')
    this.shake=Math.min(.19,impact.speed*.012)
    this.saveNeeded=true
    d.impact=null
   }
   if(!before&&failure(p)){
    this.saveNeeded=true
    if(!impact&&p.fuel<=0&&!atPump(p))this.message='Benzin bitti · Y ile yol yardımı.'
    d.signalTo('');d.signalTo('hazard')
   }else if(!impact&&fuel>5&&p.fuel<=5)this.message='Yedek yakıt · M ile Bay 27’yi bul.'
   const rider=this.manual?carPoint(p,-this.manual*this.pushDistance,0):p
   c.x=rider.x;c.z=rider.z
   if(this.manual){
    w.yaw=PI/2-p.yaw+(this.manual<0?PI:0)
    w.player.root.rotation.y=PI-w.yaw
    c.energy=Math.max(0,c.energy-abs(d.speed)*dt*.23)
   }else w.yaw+=arc(w.yaw,PI/2-p.yaw)*(1-Math.exp(-dt*(w.pov?40:6.5)))
   if(w.snow.active)w.snow.vehicle(this,p,abs(d.speed),dt)
   this.station.arrive(dt,keys)
  }
  this.shake=(this.shake||0)*Math.exp(-dt*7)
  q.position.set(p.x,p.store?liftHeight:w.snow.depth(p.x,p.z)*.18,p.z);q.rotation.y=p.yaw
  q.rotation.x=this.shake*.22*sin(w.clock*39)
  // Let the sprung body settle on braking and during cornering. Keep
  // the wheel centres at tyre height while the chassis rolls above them.
  const chassis=q.userData.local
  if(chassis){
   const response=1-Math.exp(-dt*8)
   const load=c.driving&&!this.busy
   chassis.rotation.x+=((load?d.lateral*.0028:0)-chassis.rotation.x)*response
   chassis.rotation.z+=((load?d.acceleration*.00165:0)-chassis.rotation.z)*response
  }
  for(const wheel of q.userData.wheels){
   const hub=wheel.parent.position
   hub.y=wheel.userData.radius+hub.z*chassis.rotation.x-hub.x*chassis.rotation.z
   if(wheel.parent.position.x>0)wheel.parent.rotation.y=d.steer
   wheel.rotation.z-=dt*d.speed/wheel.userData.radius
  }
  const aboard=this.boarding,driver=aboard?(aboard.entering?aboard.time:aboard.duration-aboard.time)>=1.44:c.driving
  if(distance<24)q.userData.kit?.(d,p,dt,!!driver,!!(c.driving&&w.pov&&!this.busy),this.night,rain,c.date)
 }
 settle(dt){
  if(!this.blend)return
  const blend=this.blend
  blend.time+=dt
  if(blend.time>=.39||this.w.pov){this.blend=null;return}
  const t=blend.time/.39,k=1-t*t*(3-2*t)
  cam.position.lerp(blend.eye,k)
  cam.quaternion.slerp(blend.rotation,k)
 }
 camera(){
  const w=this.w,p=this.p
  if(w.pov){
   const [x,y,z]=this.spec.eye
   const d=this.drive,eye=carPoint(p,x-d.acceleration*.0026,z+d.lateral*.0018)
   const aim=carPoint(p,14,z-d.steer*.66)
   cam.position.set(eye.x,y+this.model.position.y,eye.z)
   cam.lookAt(aim.x,-1.55+this.shake*4*sin(w.clock*43)-d.acceleration*.014,aim.z)
   cam.rotateZ(d.lateral*.0017)
   return
  }
  const dx=sin(w.yaw),dz=-cos(w.yaw)
  let distance=6.72+abs(this.drive.speed)*.067
  for(let r=1.1;r<distance;r+=.17)if(w.paths.hits(p.x-r*dx,p.z-r*dz,.38,true)){distance=r-.18;break}
  cam.position.set(p.x-distance*dx,2.68+distance*Math.max(-.12,w.pitch),p.z-distance*dz)
  cam.lookAt(p.x+dx*2.37,1.04+this.shake*sin(w.clock*43),p.z+dz*2.37)
 }
}
