// A short, damped two-axis pendulum, driven by the movement of the grip.
// Integrate changes in *velocity* of the carrier rather than the frame's
// displacement. Turns, stops and camera cuts should behave differently.
const {exp,hypot,min,max,ceil}=Math
export class Pendant{
 x=0;z=0;vx=0;vz=0
 dx=0;dz=0;lastX=null;lastZ=null
 reset(){
  this.lastX=this.lastZ=null
  this.x=this.z=this.vx=this.vz=this.dx=this.dz=0
 }
 step(x,z,dt,length=.27){
  if(this.lastX==null||dt>.22||hypot(x-this.lastX,z-this.lastZ)>1.37){
   this.reset()
   this.lastX=x;this.lastZ=z
   return
  }
  if(dt<1e-6)return
  const k=1-exp(-dt*12),arm=max(.18,length)
  const ax=((x-this.lastX)/dt-this.dx)*k,az=((z-this.lastZ)/dt-this.dz)*k
  this.dx+=ax;this.dz+=az
  this.lastX=x;this.lastZ=z
  // The fingers damp the bail and keep the pot clear of a moving knee.
  const n=ceil(dt*120),d=dt/n,drag=exp(-5.18*d),g=d*9.81/arm
  for(let j=0;j<n;j++){
   this.vx=(this.vx-ax*.183/arm/n-this.x*g)*drag
   this.vz=(this.vz-az*.183/arm/n-this.z*g)*drag
   this.x+=this.vx*d
   this.z+=this.vz*d
   const scale=min(1,.326/max(.001,hypot(this.x,this.z)))
   if(scale<1){
    this.x*=scale;this.z*=scale
    this.vx*=.48;this.vz*=.48
   }
  }
 }
}
