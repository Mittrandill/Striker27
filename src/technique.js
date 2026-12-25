import {blocks} from './training.js'
import {clamp} from './data.js'

// A descending ball is playable for the last part of its flight. Holding
// the button across touches cannot keep it in the air.
export class Juggling{
 constructor(){
  this.kind='touch';this.goal=blocks.touch.goal
  this.y=.11;this.vy=0;this.angle=0;this.side=-1
  this.reps=this.age=this.drops=this.time=0
  this.phase='ready';this.pressed=this.queued=this.done=false
 }
 get playable(){return this.phase==='flight'&&this.vy<0&&this.y<=1.08}
 get progress(){return this.phase==='flight'?clamp((this.y-.11)/1.36,0,1):0}
 get cue(){
  if(this.phase==='finish')return 'Topu kontrol et'
  if(this.phase==='ready')return this.drops?'Tekrar kaldır':'Topu kaldır'
  if(this.queued)return 'Hazır'
  return this.playable?'Şimdi dokun':'Düşüşü bekle'
 }
 input(down){
  if(down&&!this.pressed){
   if(this.phase==='ready'){this.phase='lift';this.time=0}
   if(this.playable)this.queued=true
  }
  this.pressed=down
 }
 step(dt){
  const before=this.reps
  while(dt>1e-7&&!this.done){
   const d=Math.min(dt,1/120)
   dt-=d;this.time+=d;this.age+=d
   if(this.phase==='lift'){
    this.y=.11+.18*(this.time/.21)**2
    if(this.time>=.21){this.phase='flight';this.vy=4.36;this.time=0}
   }else if(this.phase==='flight'){
    this.angle-=d*4.5
    this.y+=d*(this.vy-4.905*d);this.vy-=9.81*d
    if(this.queued&&this.vy<0&&this.y<=.296){
     this.reps++;this.queued=false;this.side*=-1;this.time=0
     this.y=.296;this.vy=4.22+.52*Math.sin(this.reps*1.7)
     if(this.reps===this.goal)this.phase='finish'
    }else if(this.y<=.11){
     this.drops++;this.side*=-1;this.phase='ready';this.time=0;this.y=.11;this.vy=0
    }
   }else if(this.phase==='finish'){
    this.y=Math.max(.11,.296-2*this.time*this.time)
    this.done=this.time>.79
   }
  }
  return this.reps>before
 }
}

// Two passing lanes are screened. Select the remaining one, review the
// interception or reception, then read a fresh shape. No answer is timed.
export class Tactics{
 constructor(seed){
  this.kind='study';this.goal=blocks.study.goal;this.seed=seed
  this.reps=this.tries=this.time=this.age=0
  this.done=this.hit=false
  this.reset()
 }
 reset(){
  this.phase='read';this.chosen=1;this.time=0
  // Vary the depth of each run and the defender's distance to the passer.
  // The printed puzzle stays put when you try again. The training
  // tablet instead redraws the run after each attempt.
  const turn=this.issue?0:this.tries
  this.open=(this.seed+turn*2+Math.floor(turn/3))%3
  this.lanes=[0,1,2].map((i)=>{
   const x=.5+(i-1)*.326,y=.196+.076*Math.cos(i*7+turn*2+this.seed)
   const depth=.53+.119*Math.sin(this.seed+turn*3+i*5)
   return {x,y,depth,blocked:i!==this.open}
  })
 }
 choose(i){
  if(this.phase!=='read'||![0,1,2].includes(i))return
  this.chosen=i;this.hit=i===this.open;this.phase='pass';this.time=0
 }
 input(down){
  if(down&&!this.pressed)this.choose(this.chosen)
  this.pressed=down
 }
 get cue(){
  if(this.phase==='read')return 'Boşta kalan oyuncuyu bul'
  if(this.time<.65)return 'Pas yolda'
  return this.hit?'Pas yerine ulaştı':'Araya girdi · Pas koridoruna bak'
 }
 get flight(){return clamp((this.time-.24)/.54,0,1)}
 step(dt){
  this.age+=dt;this.time+=dt
  if(this.phase!=='pass'||this.time<1.53)return
  this.tries++
  const hit=this.hit
  if(hit)this.reps++
  if(this.reps===this.goal){this.done=true;this.phase='finish'}
  else this.reset()
  return hit
 }
}
