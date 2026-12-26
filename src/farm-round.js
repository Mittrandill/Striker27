import {day} from './career.js'
import {clamp} from './data.js'
import {harvestLog,basketSlot,putInBasket,feeding,workIssue,knowsRecipe} from './farm-life.js'

// The same progression drives keyboard, a held finger and a drag on
// the branch. World objects only know about the visible part of the arc.
export class FarmRound{
 constructor(c,id,row){
  this.c=c
  this.id=id
  this.row=row
  this.today=day(c)
  this.feed=feeding(id)
  this.known=knowsRecipe(c)
  this.slots=harvestLog(c,id)
  this.duration=this.feed?.57:.65
  this.landing=this.feed?.91:.744
  this.stage='aim'
  this.target=[1,0,2].find(i=>this.available(i))
  this.charge=this.time=this.age=0
  this.down=false
  this.settled=this.changed=this.done=false
 }
 available(i){
  return basketSlot(this.c,this.id,this.row,i)>=0
 }
 choose(i){
  if(this.stage!=='aim'||this.down||this.charge>.05||!this.available(i))return false
  this.target=i
  return true
 }
 shift(dir){
  for(let j=1;j<=3;j++)if(this.choose((this.target+3+dir*j)%3))return true
 }
 hold(down){
  if(down&&this.stage==='packed'){this.done=true;return}
  this.down=!!down&&this.stage==='aim'
  if(this.down&&!this.charge)this.onSound?.(this.feed?'grain':'rustle')
 }
 tug(distance){
  if(this.down){
   this.charge=Math.max(this.charge,clamp(distance,0,1))
   if(this.charge===1)this.step(0)
  }
 }
 step(dt){
  this.age+=dt
  if(this.stage==='aim'){
   this.charge=clamp(this.charge+(this.down?dt/this.duration:-dt*3.7),0,1)
   if(this.charge<1)return
   this.down=false
   this.destination=basketSlot(this.c,this.id,this.row,this.target)
   if(this.destination<0){this.done=true;return}
   this.stage='pass'
   this.time=0
   this.turn={id:this.id,row:this.row,day:this.today,before:this.slots.length}
   this.onSound?.(this.feed?'scatter':'pick')
   return
  }
  if(this.stage!=='pass')return
  this.time+=dt
  if(this.turn&&this.time>=this.landing){
   const result=putInBasket(this.c,this.turn,this.target)
   this.turn=null
   if(!result){
    this.error=workIssue(this.c,this.id)||'Bir daha deneyelim.'
    this.done=true
    return
   }
   this.changed=true
   this.slots=harvestLog(this.c,this.id)
   this.onSound?.(this.feed?'grain':'basket')
   if(typeof result==='string'){
    this.result=result
    this.settled=true
    this.learned=!this.known&&knowsRecipe(this.c)
   }
  }
  if(this.time>=this.landing+.41){
   this.time=this.charge=0
   this.stage=this.settled?'packed':'aim'
   if(!this.settled)this.shift(1)
  }
 }
}
