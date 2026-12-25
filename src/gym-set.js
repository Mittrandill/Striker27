import {blocks} from './training.js'

const ease=t=>t*t*(3-2*t)
const rpmZones=[[52,77],[71,96],[58,81]]
const interval=2.7

// The gauge and skeleton share one clock. Only returning to the starting
// position can add a repetition. Losing focus never generates a perfect rep.
export class GymSet{
 constructor(kind){
  this.kind=kind
  this.goal=blocks[kind].goal
  this.reps=this.hits=this.time=this.age=this.effort=this.progress=0
  this.phase='ready'
  this.pressed=this.done=false
  this.stretch=kind==='stretch'
  this.lower=this.stretch?1.2:.94
  this.hold=this.stretch?.79:.26
  this.tempo=this.stretch?.94:.67
  this.releaseAt=this.lower+this.hold
  this.releaseBy=this.releaseAt+this.tempo
  this.barDuration=this.releaseBy+.27
  this.rpm=this.angle=this.active=this.zoneTime=0
  this.feedback=''
 }
 get zone(){return rpmZones[Math.min(this.reps,rpmZones.length-1)]}
 get releaseNow(){return this.phase==='load'&&this.time>=this.releaseAt-1e-6}
 get onTime(){return this.releaseNow&&this.time<=this.releaseBy+1e-6}
 get button(){
  if(this.phase==='finish')return 'Set tamamlandı'
  if(this.kind==='bike'){
   if(this.phase==='rest')return this.pressed?'Bırak':'Nefeslen'
   if(this.rpm>this.zone[1])return this.pressed?'Bırak':'Yavaşla'
   return 'Pedal çevir'
  }
  if(this.phase==='return')return this.pressed?'Bırak':'Toparlan'
  if(this.releaseNow||this.phase==='ready'&&this.pressed)return 'Bırak'
  return 'Basılı tut'
 }
 get percent(){return (this.reps+(this.kind==='bike'?this.progress:0))/this.goal}
 get score(){
  if(this.kind==='bike')return Math.round(5*this.zoneTime/Math.max(.01,this.active))
  return Math.round(5*this.hits/this.goal)
 }
 get cue(){
  if(this.phase==='finish')return 'Soğuma'
  if(this.kind==='bike'){
   if(this.phase==='rest')return 'Bırak ve nefeslen'
   return this.rpm<this.zone[0]?'Hızlan':this.rpm>this.zone[1]?'Yavaşla':'Tempoyu koru'
  }
  if(this.phase==='return')return this.feedback
  if(this.phase==='ready')return this.stretch?['Sola uzan','Sağa uzan','Sol bacağı esnet','Sağ bacağı esnet'][this.reps]:'Dizlerini bük'
  if(this.time<this.lower)return this.stretch?(this.reps>=2?'Topuğu kaldır':'Uzan'):'Kontrollü in'
  if(!this.releaseNow)return 'Biraz daha tut'
  return 'Bırak'
 }
 input(down,interrupted=false){
  if(this.done||this.pressed===down)return
  this.pressed=down
  if(this.kind==='bike'||this.phase==='finish')return
  if(down&&this.phase==='ready'){
   this.phase='load';this.time=0;this.feedback=''
  }else if(!down&&this.phase==='load'){
   this.valid=!interrupted&&this.releaseNow
   this.clean=this.valid&&this.onTime
   this.feedback=this.clean?'Güzel tekrar':this.valid?'Biraz geç bıraktın':'Erken bıraktın · Tekrar dene'
   this.range=this.effort
   this.stopAt=Math.min(1,this.time/this.barDuration)
   this.recover=.2+this.range*(this.stretch?.78:.58)
   this.phase='return';this.time=0
  }
 }
 step(dt){
  if(this.done)return
  const was=this.reps
  // Substep the wheel so integration near an RPM boundary is independent
  // of the display refresh rate.
  while(dt>1e-8&&!this.done){
   const d=Math.min(dt,1/120)
   this.age+=d;this.time+=d;dt-=d
   if(this.kind==='bike')this.pedal(d)
   if(this.phase==='load'){
    this.effort=ease(Math.min(1,this.time/this.lower))
    this.progress=Math.min(1,this.time/this.releaseAt)
   }else if(this.phase==='return'){
    this.effort=this.range*(1-ease(Math.min(1,this.time/this.recover)))
    if(this.time>=this.recover){
     if(this.valid)this.reps++
     if(this.clean)this.hits++
     this.progress=this.time=0
     this.phase='ready'
    }
   }
   if(this.phase==='finish')this.done=this.time>=.66
   else if(this.reps>=this.goal){this.phase='finish';this.time=0}
  }
  return this.reps>was
 }
 pedal(dt){
  const driving=this.pressed&&this.phase==='ready'
  this.rpm+=((driving?110:0)-this.rpm)*(1-Math.exp(-(driving?1.15:.58)*dt))
  this.angle+=dt*this.rpm*Math.PI/30
  if(this.phase==='rest'){
   if(this.time>=1.34&&!this.pressed){this.phase='ready';this.time=0}
   return
  }
  if(this.phase!=='ready'||this.rpm<24)return
  this.active+=dt
  const [min,max]=this.zone
  if(this.rpm<min||this.rpm>max)return
  this.zoneTime+=dt;this.progress+=dt/interval
  if(this.progress>=1){
   this.progress=0;this.reps++;this.phase='rest';this.time=0
  }
 }
}
