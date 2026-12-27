import {cam,PI,hypot,min,max,aimSun} from './engine.js'
import {lineStops,cityLoop,offset} from './municipal-routes.js'
import {advance,before} from './career.js'
import {time} from './data.js'
import {byId} from './cast-list.js'
import {box,row,title,btn} from './ui.js'
import {atSeat} from './riders.js'
import {sound} from './audio.js'

export function lineBoard(line,index){
 const {state,v}=line
 const from=lineStops[index],n=lineStops.length
 const here=state.station===index&&state.hold>0
 const due=here?0:Math.ceil(cityLoop.gap(v.d,from.d)/4.45+(index-state.next+n)%n*5+state.hold)
 const closed=v.hidden||!line.accepting
 const label=closed?'05.24 – 23.28':here?'Durakta':'Yaklaşık '+due+' dk'
 return title('27A · '+from.name,'Merkez ve sahil')+
  row(byId.get(v.id).name,v.model.userData.plateText)+row('Geliş',label)+
  row('Yolcular',line.riders.length+' / 6')+
  '<p>'+(line.riders.map(({o})=>byId.get(o.id).name).join(' · ')||'İneceğin durağı seç. Beklerken ve yolda Boşluk ile süreyi hızlandırabilirsin.')+'</p>'+
  (closed?'':Array.from({length:n-1},(_,j)=>{
   const i=(index+j+1)%n
   const t=Math.round(cityLoop.gap(from.d,lineStops[i].d)/4.56+4.8*j)
   return box('shuttle:'+index+':'+i,lineStops[i].name,(j+1)+' durak · Yaklaşık '+t+' dk')
  }).join(''))+
  btn('contact:'+v.id,'Colm ile konuş','sub')
}

export function rideIssue(w,from,to){
 const {c}=w
 if(!lineStops[from]||!lineStops[to]||from===to||w.streets.line.v.hidden||!w.streets.line.accepting)return 'Sefer saatlerini kontrol et.'
 if(w.companion||c.hand!=null||c.riding||c.driving||w.auto.manual||c.swim)return 'Önce elini boşaltıp etkinliğini tamamla.'
 if(hypot(c.x-lineStops[from].x,c.z-lineStops[from].z)>1.61)return 'Biniş için durağa yaklaş.'
 if(before(c)<6)return 'Maç vakti yaklaştı.'
}
export class LineTrip{
 constructor(w,from,to){
  this.w=w;this.from=from;this.to=to
  this.line=w.streets.line
  this.passenger={q:w.player}
  this.savedFov=cam.fov
  this.start=w.c.date;this.speed=1
  this.exit=false;this.riding=false
 }
 info(){
  const {v}=this.line
  const stop=lineStops[this.riding?this.to:this.from]
  const distance=Math.round(cityLoop.gap(v.d,stop.d))
  return '27A · '+time(this.w.c.date)+' · '+(this.riding?stop.name+' · '+distance+' m':'Durakta bekliyorsun · '+distance+' m')+
   (this.speed>1?' · ×'+this.speed:'')
 }
 board(){
  const {state}=this.line
  const {w}=this
  if(!this.riding&&state.hold>.1&&state.station===this.from&&this.line.riders.length<6){
   this.riding=w.streets.aboard=true
   w.player.root.visible=false
   sound('doorOpen')
  }
  if(!this.riding)return
  const p=this.line.v.point
  w.c.x=p.x;w.c.z=p.z
  if(state.station===this.to&&state.hold>0)this.exit=true
 }
 step(dt,clock){
  const {w,line}=this,{c}=w
  const duration=min(dt*this.speed,before(c)/1.1)
  const n=max(1,Math.ceil(duration/.055))
  for(let i=0;i<n&&!this.exit;i++){
   const tick=duration/n
   advance(c,tick*1.1)
   this.board()
   if(this.exit)break
   if(line.v.hidden||before(c)<=.13||c.date-this.start>556){this.exit=true;break}
   if(i===n-1)w.update(tick,{},clock)
   else{
    w.routines?.update(tick,w.weather.climate)
    w.streets.update(c,tick,w.streets.darkness,w.snow)
   }
  }
  if(this.exit)return true
  if(!this.riding)return
  atSeat(w,this.passenger,line.v,1,dt)
  if(this.window)w.player.root.visible=false
  const p=line.v.point
  const target=offset(p,.66)
  let eye=offset(p,-5.76,-3.38),h=3.34
  if(this.window){
   eye=offset(p,.349,.639);h=1.68
   const q=offset(p,1.088,3.631)
   target.x=q.x;target.z=q.z
   cam.fov=65
  }else cam.fov=this.savedFov
  cam.up.set(0,1,0);cam.position.set(eye.x,h,eye.z)
  cam.lookAt(target.x,this.window?1.539:1.261,target.z)
  cam.updateProjectionMatrix()
  aimSun(w.sun,line.v.model.position)
 }
 leave(){
  const {w,line}=this,{state}=line,c=w.c
  if(this.riding){
   // If cancelled on the road, leave at the most recent actual stop.
   const stop=lineStops[state.station]||lineStops[this.from]
   c.x=stop.x;c.z=stop.z
   w.yaw=c.yaw=PI-stop.yaw
   w.streets.aboard=false
   if(w.player.motion)delete w.player.motion.seated
   if(w.player.shade)w.player.shade.visible=true
   w.player.root.position.set(c.x,0,c.z)
   w.player.root.rotation.set(0,PI-w.yaw,0)
   sound('doorClose')
  }
  cam.fov=this.savedFov;cam.updateProjectionMatrix()
  w.ready=w.pov=false;w.pace=0;w.player.root.visible=true
  return this.riding?'27A · '+lineStops[state.station].name+' durağında indin.':'27A · Duraktan ayrıldın.'
 }
}
