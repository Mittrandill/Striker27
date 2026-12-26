import {clamp} from './data.js'
import {forecast} from './climate.js'
import {catchError} from './shore.js'

export function seaWarning(c){
 const weather=forecast(c)
 if(weather.thunder>.5||weather.index===6)return 'Bugün deniz sert. Hava açılınca uğra.'
 return catchError(c)
}
export const fishHabits=[
 'Kıyıya yakın, kısa atışlarda sürüyle gezer.',
 'Orta mesafede, özellikle durgun sularda.',
 'Açıkta, rüzgârda ve sonbaharda daha hareketli.',
 'Sabah erken ya da gün batarken uzağa at.'
]
const ranges=[[16,25,37],[22,35,68],[24,39,84],[29,47,99]]
const unit=n=>clamp(n,0,1)
function roll(i){
 const n=Math.sin(17.37*i+36.78)*45132.91
 return n-Math.floor(n)
}
export function school({wind,season,hour},power,seed){
 const golden=hour>5&&hour<9||hour>17&&hour<21
 const weights=[
  .1+4*(1-power)**3,
  .23+(1-wind*.66)*2.8*unit(1-Math.abs(power-.51)*2.7),
  .15+power*power*(1.27+wind*1.56+(season===2?1.85:0)),
  .05+power**4*(golden?3.47:.73)
 ]
 let p=roll(seed+3)*weights.reduce((a,b)=>a+b)
 const kind=weights.findIndex(v=>(p-=v)<=0)
 const [low,high,price]=ranges[kind]
 const cm=Math.round(low+(high-low)*roll(seed+5))
 return {kind,cm,price:Math.round(price*cm/low)}
}

// Input edges come from keyboard or pointer. The line is integrated at a
// bounded timestep so a missed frame cannot skip the bite or snap the line.
export class Cast{
 constructor(c){
  const w=this.weather=forecast(c)
  this.seed=c.shore.casts*29+Math.floor(c.date)*11+c.num
  this.target=.26+.59*roll(this.seed)
  this.tutor=!c.shore.catches
  this.power=this.time=this.distance=this.tension=this.stress=this.reel=this.loose=0
  this.dip=0;this.wind=w.wind
  this.phase='ready';this.held=false
 }
 go(phase){
  this.phase=phase
  this.time=0
 }
 input(down,cancel=false){
  if(cancel){
   if(this.phase==='charge'){this.go('ready');this.power=0}
   this.held=false
   return
  }
  if(down===this.held)return
  this.held=down
  if(this.phase==='ready'&&down)return this.go('charge')
  if(this.phase==='charge'&&!down){
   this.power=Math.max(.055,this.power)
   this.distance=3.2+this.power*9.6
   this.fish=school(this.weather,this.power,this.seed)
   this.onTarget=Math.abs(this.power-this.target)<.135
   this.wait=(this.onTarget?2.05:3.17)+roll(this.seed+7)*1.7
   this.go('throw')
  }else if(this.phase==='bite'&&down){
   this.dip=0;this.tension=.23
   this.go('reel')
  }else if(this.phase==='float'&&down){
   // Pulling on the quiet float scares the fish. Let the first nibble pass.
   if(this.time>.4){this.wait=Math.max(this.wait,this.time+1.72);this.spooked=this.time+.9}
  }
 }
 lose(why){this.reason=why;this.go('lost')}
 step(dt){
  for(let left=dt;left>1e-8;left-=1/120)this.integrate(Math.min(1/120,left))
 }
 integrate(dt){
  this.time+=dt
  const t=this.time
  switch(this.phase){
   case 'charge':
    this.power=1-Math.abs((t/1.24)%2-1)
    break
   case 'throw':
    if(t>=.96)this.go('float')
    break
   case 'float':
    this.dip=.43*Math.exp(-((t-this.wait+.94)**2)/.017)
    if(t>=this.wait)this.go('bite')
    break
   case 'bite':
    this.dip=.72+.28*Math.sin(t*17)
    if(t>(this.tutor?2.7:1.63))this.lose('Balık yemi aldı. Şamandıra suya gömülünce çek.')
    break
   case 'reel':{
    const effort=this.fish.kind/3
    this.rush=Math.max(0,Math.sin(t*2.46-1.42))**2
    this.tension=unit(this.tension+dt*((this.held?.308:-.69)+(.22+.12*effort)*this.rush+.028*this.wind))
    // Stress takes time to build. A momentary overshoot is recoverable.
    this.stress=unit(this.stress+dt*(this.tension>.91?1.14:-1.78))
    this.loose=unit(this.loose+dt*(this.tension<.06?.49:-1.33))
    if(this.stress>=1)return this.lose('Misina koptu. Gerilim yükselince sarmaya ara ver.')
    if(this.loose>=1)return this.lose('Misina boşta kaldı. Kısa aralıklarla sar.')
    const pace=this.held?(.31-.067*effort)*(1-.43*this.rush):-.024*this.rush
    this.reel=unit(this.reel+dt*pace)
    if(this.reel>=1)this.go('lift')
    break
   }
   case 'lift':
    if(t>=1.37)this.go('landed')
  }
 }
}
