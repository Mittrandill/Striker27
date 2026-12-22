// Count presented frames in time windows. Skip tab changes, loading stalls and
// menu pauses. Demand a longer run of fast frames before increasing resolution.
const steps=[1,.9,.8,.75,.70]
export class FrameBudget{
 constructor(){
  this.level=0
  this.reset()
 }
 reset(){
  this.last=0;this.elapsed=0;this.frames=0;this.fps=0
  this.slow=0;this.fast=0
 }
 sample(now,adaptive){
  if(!adaptive)this.level=0
  const delta=now-this.last
  if(!this.last||delta<=0||delta>250){
   this.reset();this.last=now
   return steps[this.level]
  }
  this.last=now
  this.elapsed+=delta;this.frames++
  if(this.elapsed>=850){
   this.fps=1000*this.frames/this.elapsed
   this.elapsed=this.frames=0
   this.slow=adaptive&&this.fps<49?this.slow+1:0
   this.fast=adaptive&&this.fps>57?this.fast+1:0
   const next=this.level+(this.slow>=2?1:this.fast>=6?-1:0)
   if(next!==this.level&&next>=0&&next<steps.length){
    this.level=next;this.fast=this.slow=0
   }
  }
  return steps[this.level]
 }
}
