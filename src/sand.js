import {onBeach,shore,sandHeight,waveHeight,seaLevel} from './waves.js'
import {slatHeight} from './beach-layout.js'
import {SnowPack} from './snow.js'

const {min,max,abs,sin,cos}=Math
export const sandy=(x,z)=>onBeach(x,z)&&z<40.5&&!(abs(x+42.5)<1.12&&z<21.03)
const clamp=a=>min(1,max(0,a))

// The wet strand is denser. Crossing an existing groove also costs less
// energy than breaking through dry, uncompressed sand.
export class SandBed extends SnowPack{
 constructor(resolution=1024){
  super(resolution,32)
  this.x=-42.5;this.z=28
  this.rain=0
  this.wash=0;this.tide=false;this.side=1;this.axles=[{},{}]
  this.sprayDistance=0;this.marked=false
 }
 softness(x,z){
  if(!sandy(x,z))return 0
  const dry=clamp((shore(x)-z-1.24+.19*sin(x*3.2+z))/3.32)
  return (.12+dry*.88)*(1-.65*this.rain)*(1-.6*this.read(x,z))
 }
 grip(x,z){
  const loose=this.softness(x,z)
  return {loose,slick:loose*.63,walk:1-.18*loose,run:1-.29*loose,
   bike:1-.48*loose,brake:1-.28*loose}
 }
 height(x,z){
  if(!sandy(x,z))return onBeach(x,z)&&abs(x+42.5)<1.12&&z<21.03?slatHeight(x,z):sandHeight(x,z)
  return sandHeight(x,z)-.033*this.read(x,z)-.021*this.softness(x,z)
 }
 update(dt,time,wind,rain){
  this.rain=rain
  if(!this.marked)return
  if(this.refill(dt*(1+wind*1.9),0,rain)===false){
   this.marked=this.tide=false
   return
  }
  if(!this.tide)return
  this.wash+=dt
  if(this.wash<.22)return
  // Only the intertidal strip needs wave sampling. The grid is stationary
  // so footprints survive leaving the beach and returning from the sea.
  const {data,n,scale}=this
  const amount=Math.ceil(270*this.wash)
  this.wash=0;this.tide=false
  for(let i=0;i<n;i++){
   const x=this.x+(i+.5-n/2)/scale
   const coast=shore(x)
   const j0=Math.floor((coast-this.z-2.55)*scale+n/2)
   for(let j=j0;j<j0+scale*5;j++){
    const k=i+j*n
    if(!data[k])continue
    const z=this.z+(j+.5-n/2)/scale
    const over=seaLevel+waveHeight(false,x,z,time,wind)-sandHeight(x,z)
    if(over<-.027){this.tide=true;continue}
    data[k]=max(0,data[k]-Math.ceil(amount*clamp(.32+over*9)))
    if(data[k])this.tide=true
    this.dirty=true
   }
  }
 }
 // Restrict the wave pass to periods with marks near the shoreline.
 stamp(x,z,...args){
  if(z>shore(x)-3.25)this.tide=true
  super.stamp(x,z,...args)
 }
 contact(c,angle,step,speed,dt,drops,side){
  const {x,z}=c,dx=sin(angle),dz=cos(angle)
  if(!sandy(x,z)||c.swim||z>shore(x)+1.5){
   this.axles[0].x=this.axles[1].x=undefined
   return
  }
  const loose=this.softness(x,z),y=sandHeight(x,z)
  if(c.riding){
   for(let i=0;i<2;i++){
    const k=i?.63:-.49,tx=x+dx*k,tz=z+dz*k
    if(sandy(tx,tz))this.wheel(this.axles[i],tx,tz,.052,170+loose*75)
   }
   this.sprayDistance+=dt*speed
   if(this.sprayDistance>.135){
    this.sprayDistance=0
    drops?.kick(x-dx*.53,y,z-dz*.53,-dx*.78,-dz*.78,loose*min(.82,speed*.16),6)
   }
  }else if(step){
   this.side=side||-this.side
   if(step==='land')this.foot(x,z,angle,-this.side)
   this.foot(x,z,angle,this.side)
   drops?.kick(x+dz*this.side*.1,y,z-dx*this.side*.1,-dx*.41,-dz*.41,
    loose*(step==='walk'?.44:step==='land'?1:.74),step==='land'?24:11)
  }
  if(c.riding||step)this.marked=true
 }
}
