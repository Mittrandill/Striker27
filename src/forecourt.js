import {T,group,box,beam,finish,batch,cam,arc} from './engine.js'
import {carPoint,relative} from './driving.js'
import {atPump,tank,fuelQuote,service} from './maintenance.js'
import {smooth} from './boarding.js'
import {windshieldPoint} from './car-specs.js'
import {sound} from './audio.js'

const {min,max,abs,sin,cos,atan2,hypot,PI}=Math
const mix=(x,y,k)=>x+(y-x)*k
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const vector=(a,y)=>new T.Vector3(a.x,y,a.z)

function equipment(){
 const rubber=finish('rubber','#151a1c'),steel=finish('polished','#a7b1b3')
 const nozzle=group(),wiper=group(),hose=group()
 box(nozzle,.112,.105,.255,0,.067,.036,finish('enamel','#0f995a'),.03)
 box(nozzle,.09,.18,.08,0,-.018,-.043,rubber,.014).rotation.x=.21
 beam(nozzle,[0,.076,.137],[0,.042,.295],.024,steel)
 beam(nozzle,[0,.016,.103],[0,-.07,.089],.013,rubber)
 beam(nozzle,[0,-.07,.089],[0,-.084,-.036],.014,rubber)
 beam(nozzle,[0,-.086,-.045],[0,-.166,-.105],.032,steel)
 batch(nozzle)
 box(wiper,.334,.025,.049,0,0,0,rubber)
 box(wiper,.317,.037,.034,0,.023,0,'#1d9b7e')
 batch(wiper)
 const shaft=beam(wiper,[0,0,0],[0,0,1],.017,steel)
 const axis=new T.Vector3(0,1,0),dir=new T.Vector3()
 const tube=Array.from({length:24},()=>beam(hose,[0,0,0],[0,1,0],.024,rubber,8))
 function segment(o,a,b){
  dir.subVectors(b,a)
  o.position.copy(a).lerp(b,.5)
  o.scale.y=dir.length()+.011
  o.quaternion.setFromUnitVectors(axis,dir.normalize())
 }
 const last=new T.Vector3(),point=new T.Vector3()
 function line(start,end){
  last.copy(start)
  const sag=max(.23,1.26-start.distanceTo(end)*.15)
  for(let i=0;i<tube.length;i++){
   const k=(i+1)/tube.length
   point.copy(start).lerp(end,k)
   point.y=max(.082,point.y-4*sag*k*(1-k))
   segment(tube[i],last,point)
   last.copy(point)
  }
 }
 nozzle.visible=wiper.visible=hose.visible=false
 return {nozzle,wiper,hose,line,shaft,segment}
}

// Emre moves on the island, then down into the gap between the dispenser
// and the near flank of the parked car. Return along the same route.
export class Forecourt{
 wait=0
 greeted=false
 constructor(auto){
  this.auto=auto
  this.worker=auto.w.walkers.find(o=>o.staff?.id==='attendant')
 }
 arrive(dt,keys){
  const {p,w,stopped,boarding}=this.auto
  if(!atPump(p)){this.greeted=false;this.wait=0;this.question=null;return}
  if(this.greeted||boarding||!w.c.driving||!stopped||keys.KeyW||keys.KeyS||keys.ArrowUp||keys.ArrowDown){
   this.wait=0;return
  }
  this.wait+=dt
  if(this.wait>.55&&p.fuel<tank-.01){
   this.greeted=true
   this.question='fuel'
  }
 }
 order(job){
  const {p,w,stopped}=this.auto,c=w.c
  if(!stopped||!atPump(p)||this.active)return 'Pompanın yanında dur.'
  const quote=fuelQuote(p,job)
  if(!quote)return p.fuel>=tank?'Depo dolu.':'Depoya sığacak bir tutar gir.'
  if(quote.fee>c.cash)return 'Bakiyen yetersiz.'
  const rear=carPoint(p,-this.auto.spec.length*.275,0)
  const choices=w.dispensers.filter(r=>r.s===(p.z> -2.25?1:-1))
  this.rack=choices.sort((a,b)=>distance(a,rear)-distance(b,rear))[0]
  this.side=relative(p,this.rack.x,this.rack.z)[1]<0?-1:1
  this.quote=quote;this.job=job;this.greeted=true
  this.rack.meter.display(0,0)
  this.start(false)
 }
 start(wash){
  const {p,drive}=this.auto,s=this.side,r=this.rack
  this.tools??=equipment()
  this.active=true;this.wash=wash;this.question=null
  drive.speed=drive.slip=0
  drive.cleaning=wash
  this.elapsed=0;this.amount=0;this.lastMeter=-1;this.lastSweep=-1
  this.origin=vector(this.worker.staff,.15)
  this.pick=vector({x:r.x+.52*r.dir,z:r.z},.15)
  this.lane=this.pick.clone()
  this.lane.z+=r.s*.67;this.lane.y=0
  this.mount=vector(r,1.22)
  this.anchor=this.mount.clone().add(new T.Vector3(-.1*r.dir,.48,0))
  const {length,width}=this.auto.spec
  this.inlet=vector(carPoint(p,-length*.275,s*width*.485),length<4?.675:.79)
  this.goal=vector(carPoint(p,wash?.68:-length*.275-s*.24,s*(width/2+(wash?.27:.5))),0)
  // Allow for a car parked very close to the raised island.
  this.goal.y=abs(this.goal.z+2.25)<.62?.15:0
  this.out=distance(this.origin,this.pick)/1.85
  this.walk=.36+distance(this.lane,this.goal)/1.89
  this.duration=wash?3.25:2.15+this.quote.litres*.121
  this.end=this.out+.35+this.walk+.55
  this.initialDirt=p.grime
  this.target=new T.Vector3()
  this.worker.serving=true
  this.worker.pose=''
  this.worker.q.shade.visible=true
  this.caption=wash?'Cam temizliği':'Pompa hazırlanıyor'
 }
 update(dt){
  const {w,p,drive}=this.auto,worker=this.worker,q=worker.q,s=this.side,r=this.rack
  const tools=this.tools,{nozzle,hose,wiper}=tools
  this.elapsed+=dt
  const t=this.elapsed,finish=this.end+this.duration
  const returning=t>=finish,route=returning?this.end-(t-finish):min(t,this.end)
  const step=smooth(route,this.out+.35,this.out+.71)
  const k=smooth(route,this.out+.71,this.out+.35+this.walk)
  const f=smooth(route,0,this.out),reach=smooth(route,this.end-.55,this.end)
  const progress=max(0,min(1,(t-this.end)/this.duration))
  const position=q.root.position
  position.copy(this.origin).lerp(this.pick,f).lerp(this.lane,step).lerp(this.goal,k)
  const speed=min(2.1,hypot(worker.x-position.x,worker.z-position.z)/max(.001,dt))
  const direction=atan2(position.x-worker.x,position.z-worker.z)
  worker.x=position.x;worker.z=position.z;worker.pace=speed
  const take=smooth(route,this.out-.18,this.out+.21)
  const atRack=atan2(r.x-this.pick.x,r.z-this.pick.z)
  const facing=p.yaw+(s>0?PI:0)
  const angle=speed>.15&&reach<.05?direction:route<this.out+.38?atRack:facing
  q.root.rotation.y+=arc(q.root.rotation.y,angle)*min(1,dt*9)
  const rot=q.root.rotation.y
  this.target.set(position.x+sin(rot)*.42-cos(rot)*.18,position.y+1.02,position.z+cos(rot)*.42+sin(rot)*.18)
  this.target.lerp(this.mount,1-smooth(route,this.out+.17,this.out+.61))
  const hold=route>this.out+.16
  if(this.wash){
   this.caption=progress===1?'Cam temizlendi':'Emre ön camı siliyor'
   const sweep=progress*PI*6
   const spread=.5-.5*cos(sweep)
   const car=this.auto.spec,h=.19+.36*(.5-.5*cos(sweep*.5)),z=s*(.55-1.06*spread)*car.glass[6]
   const [x,y]=windshieldPoint(car,z,h)
   const contact=vector(carPoint(p,x,z),y+.025)
   const handle=vector(carPoint(p,x-.08,s*(car.width/2-.1-.23*spread)),y+.11)
   wiper.visible=hold
   if(hold){
    this.target.lerp(handle,reach)
    wiper.position.copy(this.target).add(new T.Vector3(.03,.37,.02)).lerp(contact,reach)
    wiper.rotation.set(0,p.yaw,-.48,'YXZ')
    wiper.worldToLocal(handle.copy(this.target))
    tools.segment(tools.shaft,handle,handle.clone().set(0,.023,0))
   }
   if(progress>0&&progress<1&&Math.floor(progress*6)!==this.lastSweep){
    this.lastSweep=Math.floor(progress*6);sound('wipe')
   }
   p.grime=this.initialDirt*(1-progress)
  }else{
   const attached=this.inlet.clone().addScaledVector(new T.Vector3(sin(facing),0,cos(facing)),-.28)
   attached.y-=.038
   this.target.lerp(attached,reach)
   if(hold!==nozzle.visible)sound('latch')
   r.rack.visible=!hold
   hose.visible=nozzle.visible=hold
   if(hold){
    nozzle.position.copy(this.target)
    nozzle.rotation.y=rot+arc(rot,facing)*reach
    nozzle.rotation.x=-.12*(1-reach)
    tools.line(this.anchor,nozzle.localToWorld(new T.Vector3(0,-.158,-.103)))
   }
   if(progress>0){
    if(this.lastMeter<0)sound('pump')
    const tick=Math.floor(progress*50)
    if(tick!==this.lastMeter){
     this.lastMeter=tick;this.amount=this.quote.litres*progress
     r.meter.display(this.amount,Math.round(this.quote.fee*progress))
     this.caption=this.amount.toFixed(2)+' L  ·  ₺'+Math.round(this.quote.fee*progress)
    }
   }
   if(progress===1)this.caption='Dolum tamamlandı'
  }
  if(q.motion)Object.assign(q.motion,{arm:1,target:this.target,weight:take,lean:reach*(this.wash?.36:.29)})
  if(route<=0&&returning){
   this.active=false;drive.cleaning=false
   worker.serving=false;delete worker.pace
   if(q.motion)Object.assign(q.motion,{target:null,lean:0})
   q.root.position.copy(this.origin);worker.x=this.origin.x;worker.z=this.origin.z
   this.question=this.wash?'tip':'wash'
   if(!this.wash){
    const fuel=p.fuel,msg=service(w.c,this.job)
    if(p.fuel<=fuel){this.auto.message=msg;this.question=null;r.meter.display(0,0)}
   }
   this.auto.saveNeeded=true
  }
 }
 view(){
  const p=this.auto.p,s=this.side
  const front=this.wash
  const pos=carPoint(p,front?3.04:-4.34,s*(front?2.72:2.24))
  const goal=carPoint(p,front?.68:-1.1,s*.95)
  cam.position.set(pos.x,front?2.2:1.84,pos.z)
  cam.lookAt(goal.x,1.02,goal.z)
 }
}
