import {clamp} from './data.js'

// Each recipe has its own pace and sweet spots. Ingredients are committed
// when the last movement finishes so cancelling never spends them twice.
const timing=[
 [[.48,1.44],[.72,1.77],[.41,1.38]],
 [[.61,1.84],[.76,2.15],[.35,1.33]],
 [[.55,1.51],[.65,1.81],[.84,2.16]]
]
export class Stove{
 constructor(recipe,herb=false){
  this.recipe=recipe;this.herb=herb
  this.phase='ready';this.index=0
  this.time=0;this.heat=0;this.scores=[]
 }
 get target(){return timing[this.recipe.id-11][this.index][0]}
 get width(){return this.index===0?.173:.136}
 get grade(){
  const total=this.scores.reduce((a,b)=>a+b,0)
  return total>=5?2:total>=3?1:0
 }
 input(down,cancel=false){
  if(this.phase==='ready'&&down){
   this.phase='heat';this.time=0
  }else if(this.phase==='heat'&&!down){
   if(cancel||this.time<.08){
    this.phase='ready';this.time=0;this.heat=0
    return
   }
   const miss=Math.abs(this.heat-this.target)
   this.scores.push(miss<=this.width?2:miss<=this.width+.146?1:0)
   this.phase='turn';this.time=0
  }
 }
 step(dt){
  this.time+=dt
  if(this.phase==='heat'){
   this.heat=clamp(this.time/timing[this.recipe.id-11][this.index][1],0,1)
   if(this.heat===1)this.input(false)
  }else if(this.phase==='turn'&&this.time>=1.41){
   this.time=0;this.heat=0
   if(this.index===2)this.phase='done'
   else{this.index++;this.phase='ready'}
  }
 }
}
