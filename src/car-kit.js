import {T,group,box,beam,flat,glow,PI,label,finish} from './engine.js'
import {driver,movingLights} from './vehicles.js'
import {ball} from './props.js'
import {carrier} from './sun-bottle.js'
import {coffeeCup} from './coffee.js'
import {espresso,capacity} from './belongings.js'
import {splitPanels,damageEffects} from './bodywork.js'
import {cockpit} from './cockpit.js'
import {cars,windshieldPoint} from './car-specs.js'

function hinge(local,{pivot,lid},car){
 if(car.length<4){
  local=group(local)
  lid=group(lid)
  for(const q of [local,lid])q.scale.set(car.length/4.78,.77,car.width/1.9)
 }
 const liner=finish('canvas','#21272e')
 box(lid,.41,.035,1.09,-2.008,1.022,0,liner,.012)
 box(lid,.036,.35,1.068,-2.185,.847,0,liner,.016)
 box(lid,.014,.146,.55,-2.326,.771,0,'#13181e',.008)
 label(lid,'PA  27  SK',.515,.115,-2.335,.77,0,'#f1f4e9','#132131',-PI/2)
 box(local,.75,.045,1.19,-1.9,.665,0,liner)
 box(local,.05,.356,1.18,-1.62,.86,0,liner)
 for(const s of [-1,1]){
  box(local,.646,.356,.055,-1.94,.85,.564*s,liner)
  beam(lid,[-1.797,.99,.51*s],[-2.125,1,.51*s],.021,'#484e53')
 }
 const boxes=Array.from({length:capacity},(_,i)=>{
  const spot=group(local,-2.117+Math.floor(i/3)*.27,.686,(i%3-1)*.346)
  const q=group(spot)
  box(q,.244,.168,.302,0,.085,0,finish('canvas',i%2?'#b37b46':'#377568'),.024)
  for(const side of [-1,1])box(q,.247,.17,.021,0,.086,side*.09,'#eac17b')
  let cup,football,juice
  return item=>{
   spot.visible=!!item
   if(!item)return
   if(item.id===espresso&&!cup){
    cup=coffeeCup(spot)
    cup.position.y=.074
   }
   if(item.goods==='ball'&&!football)football=ball(spot,0,.112,0,.112)
   if(cup){cup.visible=item.id===espresso;cup.fill(item.sips,0,0,item.brew)}
   if(football)football.visible=item.goods==='ball'
   if(item.crate&&!juice){
    juice=carrier(spot)
    juice.root.rotation.y=Math.PI/2
   }
   if(juice){
    juice.root.visible=!!item.crate
    if(item.crate)juice.show(item.crate)
   }
   q.visible=!item.crate&&item.goods!=='ball'&&item.id!==espresso
  }
 })
 return {pivot,boxes}
}

// Windshield coordinates in local metres. Keep both blades on the curved glass.
function windshield(parent,car){
 const span=car.glass[6]
 const glass=(u,h)=>windshieldPoint(car,u*span,h)
 const dir=new T.Vector3(),axis=new T.Vector3(0,0,1)
 const blades=[group(parent),group(parent)]
 for(const q of blades)box(q,.014,.012,.554*span,0,0,.276*span,'#121b23')
 const grit=new T.BufferGeometry(),marks=[]
 // Only the bottom seal and outer corners retain dry road dust.
 const specks=120
 for(let i=0;i<specks;i++){
  const u=(Math.random()-.5)*1.24
  const [x,y,z]=glass(u,.009+Math.random()**2*(.03+.24*(Math.abs(u)/.62)**12))
  marks.push(x+.008,y+.011,z)
 }
 grit.setAttribute('position',new T.Float32BufferAttribute(marks,3))
 const dust=new T.Points(grit,new T.PointsMaterial({color:'#cebda6',size:.0025,opacity:.18,transparent:true,depthWrite:false}))
 dust.name='sealDust'
 parent.add(dust)
 const drops=new T.BufferGeometry(),data=new Float32Array(440*3)
 const points=new T.Points(drops,new T.PointsMaterial({color:0xe4f5ff,size:.0036,transparent:true,opacity:.55,depthWrite:false}))
 drops.setAttribute('position',new T.BufferAttribute(data,3))
 points.frustumCulled=false;parent.add(points)
 const beads=Array.from({length:440},()=>({u:Math.random()*1.27-.635,h:Math.random()*.62,delay:0}))
 return (phase,rain,dt,inside,grime,cleaning)=>{
  dust.visible=grime>.35&&!inside
  grit.setDrawRange(0,Math.round(Math.max(0,grime-.35)/.65*specks))
  if(cleaning)for(const bead of beads)bead.delay=2
  const angle=.055+1.53*(.5-.5*Math.cos(phase*2*PI))
  for(const [i,z] of [-.01,.57].entries()){
   const a=glass(z,.007),b=glass(z-.55*Math.cos(angle),.55*Math.sin(angle)+.007)
   const q=blades[i];q.position.set(...a)
   q.quaternion.setFromUnitVectors(axis,dir.set(...b).sub(q.position).normalize())
  }
  points.visible=inside&&rain>.04
  if(!points.visible)return
  let n=0
  for(const bead of beads){
   const {u,h}=bead
   const z=u<-.01?-.01:.57
   if(phase&&Math.hypot(u-z,h)<.56&&Math.abs(Math.atan2(h,z-u)-angle)<.22)bead.delay=1+Math.random()*2
   bead.delay-=dt*rain
   if(bead.delay>0)continue
   data.set(glass(u,h),n++*3)
   bead.h-=dt*.022
   if(bead.h<0)bead.h=.62
  }
  drops.setDrawRange(0,n);drops.attributes.position.needsUpdate=true
 }
}
export function carKit(model,identity,owner){
 const {local}=model.userData
 const car=cars[model.name]
 const panels=splitPanels(local,local.getObjectByName('body'),car)
 model.userData.doors=panels.doors
 model.userData.radius=car.wheel[4]
 const instruments=cockpit(model,panels.steering,car)
 const effects=damageEffects(model,panels)
 const {pivot,boxes}=hinge(local,panels,car)
 const seat=driver(local,car.seat,0,identity,owner)
 const lamps=model.userData.lights=movingLights(local,car.head,car.tail)
 const signals=[-1,1].map(s=>{
  const q=group(local),amber=flat('#ff9409',3.1)
  for(const [x,y,z] of car===cars.m4?[[2.22,.708,.702],[-2.258,.903,.664]]:[car.head,car.tail]){
   box(q,.05,.052,.19,x,y,z*s,amber).rotation.y=-s*.41
   glow(q,x+.08*Math.sign(x),y,z*s,.69,.45,'#ff770a',.89)
  }
  const mirror=panels.mirrors[s<0?0:1]
  q.userData.blinker=box(mirror,.1,.026,.028,.012,-.007,s*.091,amber)
  return q
 })
 const brakes=group(local),reverse=group(local)
 for(const q of [brakes,reverse])q.scale.set(-car.tail[0]/2.27,car.tail[1]/.9,car.tail[2]/.691)
 for(const s of [-1,1]){
  box(brakes,.044,.045,.29,-2.261,.86,.528*s,flat('#ff1610',2)).rotation.y=-s*.18
  glow(brakes,-2.345,.86,.53*s,.68,.34,'#ff1f0f',.77)
  box(reverse,.048,.035,.116,-2.303,.81,.406*s,flat('#fffcce',2))
 }
 const wipe=windshield(local,car)
 return (d,p,dt,driving,inside,night,rain,clock)=>{
  const h=p.health
  model.userData.dents.set(1-h.front/100,1-h.rear/100,1-h.left/100,1-h.right/100)
  effects(p,d,dt,driving,inside)
  seat.visible=driving&&!inside
  if(seat.visible)seat.userData.observe?.(dt,d.steer||0)
  lamps.visible=h.front>8&&(d.lights??(driving&&night))
  instruments(d,p,inside,lamps.visible,clock)
  brakes.visible=driving&&d.braking&&h.rear>6
  reverse.visible=driving&&d.speed<-.02
  signals[0].visible=d.flash&&(d.signal==='left'||d.signal==='hazard')
  signals[1].visible=d.flash&&(d.signal==='right'||d.signal==='hazard')
  signals.forEach((q,i)=>{q.userData.blinker.visible=q.visible&&panels.mirrors[i].parent.parent===panels.doors[i]})
  const rear=Math.max(0,.7-h.rear/100)
  pivot.rotation.z+=((p.open?-1.31:-rear*.09)-pivot.rotation.z)*(1-Math.exp(-dt*7))
  pivot.rotation.x=rear*.034
  boxes.forEach((display,i)=>display(p.cargo[i]))
  wipe(d.sweep,rain,dt,inside,p.grime,d.cleaning)
 }
}
