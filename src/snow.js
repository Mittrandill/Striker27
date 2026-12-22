// The same height profile is sampled by the ground mesh and the controls.
// All distances (including the thickness of the compressed layer) are metres.
const {sin,cos,min,max,abs,hypot,floor,round,exp}=Math
export const depthProfile=`
float snowDepth(float cover,vec2 p){
 return .255*cover*cover*(.87+.09*sin(.73*p.x+.48*p.y)+.04*cos(1.61*p.y-.81*p.x));
}`
export function snowDepth(cover,x,z){
 return .255*cover*cover*(.87+.09*sin(.73*x+.48*z)+.04*cos(1.61*z-.81*x))
}
export function footing(depth,packed){
 const loose=min(1,depth/.21)*(1-.69*packed)
 // A treaded path is easier to push through, but slipperier when braking.
 const slick=min(1,depth/.15)*(.68+.32*packed)
 return {loose,slick,walk:1-.42*loose,run:1-.51*loose,bike:1-.57*loose,
  car:1-.36*loose-.14*slick,brake:1-.62*slick}
}

// A sliding local height field. Grid cells stay fixed in world space as the
// player moves. Shift only on 2 m boundaries, clear newly revealed ground.
export const span=24
export class SnowPack{
 constructor(resolution=768,extent=span){
  this.n=resolution;this.scale=resolution/extent
  this.data=new Uint8Array(resolution*resolution)
  this.x=this.z=0
  this.fade=0;this.dirty=true
 }
 follow(x,z){
  x=round(x/2)*2;z=round(z/2)*2
  const {data,n,scale}=this,dx=(x-this.x)*scale,dz=(z-this.z)*scale
  if(!dx&&!dz)return
  this.x=x;this.z=z;this.dirty=true
  if(abs(dx)>=n||abs(dz)>=n){data.fill(0);return}
  if(dz>0){data.copyWithin(0,dz*n);data.fill(0,n*(n-dz))}
  if(dz<0){data.copyWithin(-dz*n,0);data.fill(0,0,-dz*n)}
  if(dx>0)data.copyWithin(0,dx)
  if(dx<0)data.copyWithin(-dx,0)
  if(dx)for(let j=0;j<n;j++){
   const i=j*n+(dx>0?n-dx:0)
   data.fill(0,i,i+abs(dx))
  }
 }
 refill(dt,snow,rain){
  this.fade+=dt*(1+snow*8+rain*15)
  if(this.fade<6)return
  const amount=floor(this.fade)
  this.fade-=amount
  const d=this.data
  let remaining=0
  for(let j=0;j<d.length;j++)if(d[j])remaining|=d[j]=max(0,d[j]-amount)
  this.dirty=true
  return remaining!==0
 }
 read(x,z){
  const u=floor((x-this.x)*this.scale+this.n/2),v=floor((z-this.z)*this.scale+this.n/2)
  return u<0||v<0||u>=this.n||v>=this.n?0:this.data[u+this.n*v]/255
 }
 // Oriented ellipses for soles. A capsule between wheel samples keeps
 // narrow bicycle tracks continuous even at a low frame rate.
 stamp(x,z,angle,width,length,force,tyre=false){
  const {scale,n,data}=this
  const u=(x-this.x)*scale+n/2-.5,v=(z-this.z)*scale+n/2-.5
  const range=(length+width)*scale,a=cos(angle),b=sin(angle)
  const left=max(0,Math.ceil(u-range)),right=min(n-1,floor(u+range))
  const top=max(0,Math.ceil(v-range)),bottom=min(n-1,floor(v+range))
  if(left>right||top>bottom)return
  for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
   const side=((i-u)*a-(j-v)*b)/scale
   const along=abs((i-u)*b+(j-v)*a)/scale
   const end=tyre?max(0,along-length)/width:along/length
   const r=side*side/(width*width)+end*end
   if(r>=1)continue
   const k=j*n+i
   const tread=tyre&&width>.1?.81+.19*cos(side*143):1
   data[k]=max(data[k],round(force*tread*min(1,(1-r)*1.65)))
  }
  this.dirty=true
 }
 wheel(previous,x,z,r,force){
  const dx=x-previous.x,dz=z-previous.z,d=hypot(dx,dz)
  if(d<.018)return
  if(d<1.25)this.stamp(x-dx/2,z-dz/2,Math.atan2(dx,dz),r,d/2,force,true)
  else this.stamp(x,z,0,r,.035,force,true)
  previous.x=x;previous.z=z
 }
 foot(x,z,yaw,side){
  const a=cos(yaw),b=sin(yaw),angle=yaw+side*.079
  const u=x+side*.105*a,v=z-side*.105*b
  this.stamp(u+.149*b,v+.149*a,angle,.088,.132,236)
  this.stamp(u-.021*b,v-.021*a,angle,.071,.088,207)
 }
}

// Limit speed changes while maintaining a hard clearance for pedestrians.
export function cruise(speed,target,clearance,grip,dt){
 const decel=6.8*grip.brake
 const safe=Math.sqrt(2*decel*max(0,clearance))
 const desired=min(target*grip.car,safe)
 return min(max(0,clearance)/max(.00001,dt),
   max(speed-dt*decel,min(desired,speed+dt*2.63*grip.brake)))
}

// Exponential damping for acceleration and side slip. Decelerating after
// key release is bounded so getting off the bike can always stop it.
export function roll(speed,target,grip,dt,braking=false){
 if(braking)return max(0,speed-dt*13.8*(grip?.brake??1))
 const rate=target>speed?3.1*(1-.44*(grip?.loose||0)):5.8*(grip?.brake??1)
 const next=target+(speed-target)*exp(-rate*dt)
 return next<.018?0:next
}
