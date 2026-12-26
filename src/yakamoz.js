// A small moving window follows the swimmer or canoe. Cell centres are
// snapped to the world, so an eddy stays at the previous blade position
// when the hull turns. The water shader adds short-wave refraction.
const {ceil,min,max,floor,round,abs,sin,cos}=Math
const seconds=1/30
export const span=20
export const visibility=sky=>min(1,max(0,(.397-sky.daylight)*2.88))*(1-.87*sky.rain)*(1-sky.snow)*(.986-.286*sky.wind)

export class Yakamoz{
 constructor(size=160){
  this.size=size
  this.scale=size/span
  this.data=new Uint8Array(size*size)
  this.buffer=new Uint8Array(size*size)
  this.x=this.z=0
  this.left=this.acc=this.clock=0
 }
 // A stroke is deposited once, independently of render frame count.
 stir(x,z,radius,power){
  const {scale,size,data}=this
  const u=(x-this.x)*scale-.5,v=(z-this.z)*scale-.5
  const r=radius*scale,inv=1/(r*r)
  if(power<=.001||u+r<1||v+r<1||u-r>=size-1||v-r>=size-1)return
  for(let j=max(1,ceil(v-r));j<=min(size-2,v+r);j++){
   for(let i=max(1,ceil(u-r));i<=min(size-2,u+r);i++){
    const d=((i-u)**2+(j-v)**2)*inv
    if(d>=1)continue
    const n=i+j*size
    const force=min(1,power*(1-d)**2)
    data[n]+=round((255-data[n])*force)
   }
  }
  this.left=4.625
 }
 reset(x,z){
  this.data.fill(0)
  this.x=floor(x*this.scale)/this.scale-span/2
  this.z=floor(z*this.scale)/this.scale-span/2
  this.left=this.acc=0
 }
 disperse(x,z){
  const {size:n,scale,data,buffer}=this
  const dx=floor(x*scale)-round(this.x*scale)-n/2
  const dz=floor(z*scale)-round(this.z*scale)-n/2
  if(abs(dx)>=n-3||abs(dz)>=n-3){this.reset(x,z);return}
  this.x+=dx/scale
  this.z+=dz/scale
  if(!(this.left>0))return
  this.left=max(0,this.left-seconds)
  if(!this.left){data.fill(0);return}
  // One explicit diffusion step with a dissipative centre. Boundaries
  // remain zero, including the exposed strips when the window scrolls.
  const first=max(1,1-dx),last=min(n-1,n-1-dx)
  const top=max(1,1-dz),end=min(n-1,n-1-dz)
  const shift=dx+n*dz
  for(let j=top;j<end;j++){
   const pos=j*n
   for(let i=pos+first;i<pos+last;i++){
    const k=i+shift
    buffer[i]=data[k]*.753+(data[k+1]+data[k-1]+data[k+n]+data[k-n])*.055
   }
  }
  // Retain the address bound to the texture.
  data.set(buffer)
  buffer.fill(0)
 }
 step(dt,x,z,k){
  this.acc+=min(dt,.25)
  let dirty=false
  while(this.acc>=seconds-1e-9){
   this.acc-=seconds
   this.clock+=seconds
   this.disperse(x,z)
   dirty=true
   if(k&&k.speed>.12){
    const speed=min(1,k.speed/3.4)
    const dx=sin(k.yaw),dz=-cos(k.yaw)
    const sign=dx*k.vx+dz*k.vz<0?-1:1
    for(const side of [-1,1]){
     const s=side*(.319+.026*sin(17*this.clock+side))
     const aft=sign*(.668+.21*cos(this.clock*9+side))
     this.stir(x-dx*aft-dz*s,z-dz*aft+dx*s,.326+.084*speed,speed*.195)
    }
    this.stir(x-dx*1.83*sign,z-dz*1.83*sign,.392,.127*speed)
   }
  }
  return dirty
 }
}
