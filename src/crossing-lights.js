import {scene,group,flat,cyl,box,batch,poster,canvasMat,finish,PI,combineInterior} from './engine.js'
import {signs,signal,stopLine,canCross,Warden,stopForSignal,gapTo} from './traffic-code.js'

const {abs,hypot,max,min}=Math
function roundel(limit){
 return canvasMat(192,192,g=>{
  g.beginPath();g.arc(96,96,94,0,2*PI);g.fillStyle='#bd332b';g.fill()
  g.beginPath();g.arc(96,96,76,0,2*PI);g.fillStyle='#fffcec';g.fill()
  g.textAlign='center';g.fillStyle='#161e29';g.font='900 91px Arial';g.fillText(limit,96,128)
 },false,true)
}
function build(w,site,dir,round){
 const coast=site.road==='coast'
 const {x,z,yaw}=site.at(site.d-2.278*dir,(coast?4.32:4.238)*dir)
 const frame=group(scene,x,0,z)
 frame.rotation.y=yaw+(dir>0?0:PI)
 const pole=group(frame),metal=finish('enamel','#404d4c'),shade=finish('rubber','#21272a')
 w.wall(x,z,.229,.229,true)
 scene.userData.contacts?.base(x,z,.148)
 cyl(pole,.141,.159,.049,0,-.018,0,metal,11)
 cyl(pole,.064,.086,3.27,0,1.612,0,metal,11)
 cyl(pole,.121,.142,.438,0,.217,0,metal,11)
 for(const y of [.41,1.063,1.108,1.869,3.22])cyl(pole,.091,.091,.039,0,y,0,y>2?metal:'#e6debb',11)
 box(pole,.161,.908,.384,-.102,2.819,0,shade,.042)
 box(pole,.052,.943,.422,-.032,2.812,0,metal,.028)
 const lens=[]
 for(const y of [3.103,2.826,2.551]){
  cyl(pole,.128,.129,.056,-.209,y,0,metal,15).rotation.z=PI/2
  box(pole,.209,.029,.303,-.285,y+.12,0,shade,.011)
  const bulb=cyl(frame,.095,.095,.024,-.24,y,0,'#23212b',18)
  bulb.rotation.z=PI/2;bulb.castShadow=false
  lens.push(bulb)
 }
 // The pedestrian indication faces the opposite pavement.
 box(pole,.238,.326,.131,0,1.756,-.131,shade,.028)
 const walk=box(frame,.121,.214,.052,0,1.756,-.197,metal)
 poster(pole,.531,.531,-.121,1.764,0,round,-PI/2)
 cyl(pole,.266,.266,.034,-.088,1.764,0,metal,19).rotation.z=PI/2
 const offset=(coast?1.96:1.801)*dir
 const line=site.at(site.d-dir*stopLine,offset)
 const strip=box(pole,.228,.006,coast?3.176:2.978,0,0,0,'#e6e2cf')
 strip.position.copy(pole.worldToLocal(strip.position.set(line.x,coast?.002:-.007,line.z)))
 strip.rotation.y=line.yaw-frame.rotation.y
 strip.castShadow=false
 batch(pole,true);combineInterior(pole)
 return {x,z,frame,lens,walk}
}

export class CrossingLights{
 constructor(w){
  this.w=w
  this.warden=new Warden()
  this.people=new Set()
  this.on=[flat('#ff3828',1.81),flat('#ffb72e',1.819),flat('#22fa99',1.671)]
  this.off=flat('#161b1e',.665)
  const round={ring:roundel(30),coast:roundel(40)}
  this.posts=signs.map(a=>[build(w,a,1,round[a.road]),build(w,a,-1,round[a.road])])
  this.yieldAt=[]
 }
 update(c,dt){
  const w=this.w,now=w.c.date
  this.people.clear()
  for(const s of signs){
   const pos=s.at(s.d)
   let crossing=false
   for(const o of w.walkers){
    if(o.closed||o.aboard||abs(o.x-pos.x)>5.9||abs(o.z-pos.z)>5.9)continue
    // A person waiting behind the tactile strip has not entered the
    // crossing yet. Keep the emergency lane open up to the stop line.
    const step=o.agenda?.step
    if(step&&step.path[step.j]?.[2]===s.id&&step.crossing!==s.id)continue
    const dx=o.x-pos.x,dz=o.z-pos.z
    if(abs(dx*Math.cos(pos.yaw)-dz*Math.sin(pos.yaw))<2.171&&abs(dx*Math.sin(pos.yaw)+dz*Math.cos(pos.yaw))<(s.road==='ring'?3.586:3.796)){
     this.people.add(s.id)
     crossing=true;break
    }
   }
   const color=signal(s,now)
   for(const post of this.posts[s.id]){
    const {frame,lens,x,z}=post
    frame.visible=(x-c.x)**2+(z-c.z)**2<4225
    if(!frame.visible)continue
    const k=color==='green'?2:color==='red'?0:1
    for(let i=0;i<3;i++)lens[i].material=k===i?this.on[i]:this.off
    post.walk.material=this.on[canCross(s,now)?2:0]
   }
   this.yieldAt[s.id]=crossing
  }
  if(!w.auto||!c.car)return
  const officer=w.walkers.find(o=>(o.id===810||o.id===811)&&!o.closed&&!o.aboard&&hypot(o.x-c.car.x,o.z-c.car.z)<23)
  const patrol=w.streets.patrol
  const police=officer?.id||(patrol?.point&&hypot(patrol.point.x-c.car.x,patrol.point.z-c.car.z)<26?patrol.id:null)
  const response=w.streets.priorityFor?.(c.car)
  this.emergency=!!response
  const message=this.warden.watch(c,dt,{officer:police,patrol:!!police,emergency:!!response,manual:w.auto.manual,
   speed:w.auto.drive.speed,walking:this.people})
  if(message){w.auto.message=message;w.auto.saveNeeded=true}
 }
 clearance(p,lane,dir,front,speed,priority=false){
  let d=priority?Infinity:stopForSignal(lane,dir,front,speed,this.w.c.date)
  for(const id of this.people){
   const sign=signs[id]
   if(sign.road!==lane.id)continue
   const gap=gapTo(lane,sign,dir)-front-stopLine
   if(gap>=-.15)d=min(d,max(0,gap-.23))
  }
  return d
 }
 description(){
  const {limit,nearest}=this.warden
  if(this.emergency)return ' · Ambulans yaklaşıyor · Yol ver'
  if(!limit)return ''
  const speed=' · Sınır '+limit
  if(!nearest||nearest.gap>29)return speed
  const color=signal(nearest.sign,this.w.c.date)
  return speed+' · '+({green:'Yeşil',amber:'Sarı',red:'Kırmızı'})[color]+' '+Math.max(0,Math.round(nearest.gap-2.25))+' m'
 }
}
