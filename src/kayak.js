// Coordinates in metres. Heading zero looks along -Z, the same as the
// walking camera. The ferry lane lies east of this buoyed reach.
const {hypot,min,max,abs,cos,sin,atan2,PI,exp}=Math
const clamp=(x,l=-1,h=1)=>max(l,min(h,x))
export const boathouse={x:-53.9,z:24.84}
export const slip={x:-54,z:36.4,yaw:PI,name:'Bebek Plajı'}
export const lanternRock={x:-75.7,z:62.2,r:4.1}
export const reefs=[
 lanternRock,{x:-79.9,z:65.1,r:1.88},{x:-71.83,z:60.5,r:1.31},
 {x:-31,z:104.6,r:2.17},{x:-28.3,z:105.7,r:1.06},{x:-76.2,z:39.2,r:2.58}
]
// Saffet's mesh baskets are fixed to moorings. Only the little marker
// floats; the rounded glass stays in the basket until the rope is pulled.
export const pots=[
 {x:-54,z:42.8,glass:0,name:'Kum dili'},
 {x:-65.2,z:54.6,glass:1,name:'Fener önü'},
 {x:-71.4,z:82.4,glass:2,name:'Batı kemeri'},
 {x:-47.1,z:94.3,glass:0,name:'Yalılar'},
 {x:-25.17,z:69.5,glass:2,name:'Kırmızı fener'},
 {x:-56.7,z:58.3,glass:1,name:'Martı taşı'}
]
export const piers=[43,73].map(d=>({
 x:10-d*cos(.146),z:91-d*sin(.146),w:d===43?1.5:.82,h:d===43?4.11:2.37
}))
export const reach={west:-83,east:-20,south:108,north:33.6,mouth:51.65,cut:-52.2}
const dt=1/120
const strokePeriod=.824
const {west,east,south,north,mouth,cut}=reach
export const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
export const relative=(a,b)=>{
 const yaw=atan2(b.x-a.x,a.z-b.z)-a.yaw
 return atan2(sin(yaw),cos(yaw))
}
const ca=cos(.146),sa=sin(.146)
const keys={KeyW:'ahead',KeyS:'back',KeyA:'left',KeyD:'right',
 ArrowUp:'ahead',ArrowDown:'back',ArrowLeft:'left',ArrowRight:'right'}
export function steer(input,code,pressed){
 const action=keys[code]
 if(!action)return false
 input[code]=pressed
 input[action]=Object.keys(keys).some(k=>keys[k]===action&&input[k])
 return true
}
export const rudder=input=>({
 drive:+!!input.ahead-+!!input.back,
 turn:+!!input.right-+!!input.left
})
export function paddleForce(f){
 if(f<.112||f>.712)return 0
 return sin(PI*(f-.112)/.6)**1.34
}

// Reject overlap and shed the normal component of momentum, keeping the
// tangent so a bow caught on masonry can slide back out. The footprint is
// sampled at both stems and amidships. At top speed one tick covers 3 cm.
function deflect(k,dx,dz,arm){
 const length=hypot(dx,dz)
 if(length<1e-7)return
 const nx=dx/length,nz=dz/length
 k.x+=dx;k.z+=dz
 const speed=k.vx*nx+k.vz*nz
 if(speed<0){
  k.vx-=speed*nx*1.09;k.vz-=speed*nz*1.09
  k.bump=max(k.bump,-speed)
 }
 const torque=(cos(k.yaw)*nx+sin(k.yaw)*nz)*arm
 k.spin+=torque*length*3.5
 if(k.spin*torque<0)k.spin*=.68
}
function boundaries(k){
 const dx=sin(k.yaw),dz=-cos(k.yaw)
 // The beach approach follows the gap west of the yellow swimming line.
 // A small fillet lets a glancing boat round the end without catching.
 k.x=clamp(k.x,west,east)
 k.z=clamp(k.z,north,south)
 for(let j=-2;j<=2;j++){
  const arm=j*.84,r=j===0?.47:abs(j)===1?.397:.238
  const x=k.x+dx*arm,z=k.z+dz*arm
  if(x<west+r)deflect(k,west+r-x,0,arm)
  if(x>east-r)deflect(k,east-r-x,0,arm)
  if(z>south-r)deflect(k,0,south-r-z,arm)
  if(z<north+r)deflect(k,0,north+r-z,arm)
  const across=x-cut,along=mouth-z
  if(across> -r&&along> -r){
   if(across<0&&along<0){
    const len=hypot(across,along)
    if(len<r)deflect(k,across*(r/len-1),-along*(r/len-1),arm)
   }else if(across<along)deflect(k,-across-r,0,arm)
   else deflect(k,0,along+r,arm)
  }
  for(const b of piers){
   if(abs(x-b.x)>7||abs(z-b.z)>7)continue
   const u=(x-b.x)*ca+(z-b.z)*sa,v=(z-b.z)*ca-(x-b.x)*sa
   const ax=b.w+r-abs(u),az=b.h+r-abs(v)
   if(ax<=0||az<=0)continue
   const du=ax<az?(u<0?-ax:ax):0,dv=ax<az?0:v<0?-az:az
   deflect(k,du*ca-dv*sa,du*sa+dv*ca,arm)
  }
  for(const b of reefs){
   const u=x-b.x,v=z-b.z,l=u*u+v*v
   if(l>=(r+b.r)**2)continue
   const s=(r+b.r)/Math.sqrt(max(l,.000001))-1
   deflect(k,u*s,v*s,arm)
  }
 }
}

const remember=(a,b)=>{a.x=b.x;a.z=b.z;a.yaw=b.yaw}
export class Kayak{
 constructor(start=slip){
  Object.assign(this,{vx:0,vz:0,spin:0,elapsed:0,metres:0,bump:0,acc:0,
   side:-1,phase:1,drive:0,yoke:0,pull:0,power:0,dip:0,catch:0,
   buffered:0,nextTurn:0,nextDrive:0})
  remember(this,start)
  this.last={};remember(this.last,this)
 }
 get speed(){return hypot(this.vx,this.vz)}
 // A tap during recovery requests one stroke. Do not queue up thrust
 // across a collision, a pause or the start of hauling.
 request(drive,turn){
  this.nextDrive=drive;this.nextTurn=turn;this.buffered=.136
 }
 stop(){
  this.vx=this.vz=this.spin=this.power=this.pull=this.yoke=0
  this.buffered=this.drive=this.acc=this.dip=0;this.phase=1
  remember(this.last,this)
 }
 pose(out){
  const t=clamp(this.acc/dt,0,1),p=this.last
  out.x=p.x+(this.x-p.x)*t
  out.z=p.z+(this.z-p.z)*t
  out.yaw=p.yaw+(this.yaw-p.yaw)*t
  return out
 }
 step(seconds,input,wind=.13){
  const {drive,turn}=rudder(input)
  this.bump=0
  this.acc+=clamp(seconds,0,.25)
  for(;this.acc>=dt-1e-10;this.acc-=dt){
   remember(this.last,this)
   this.move(drive,turn,wind)
  }
 }
 move(drive,turn,wind){
  this.elapsed+=dt
  this.buffered-=dt
  if(this.phase===1){
   if(this.buffered>0&&!drive&&!turn){drive=this.nextDrive;turn=this.nextTurn}
   if(drive||turn){
    this.side=turn&&!drive?-turn:-this.side
    this.phase=0;this.drive=drive;this.buffered=0
   }
  }
  const before=this.phase
  this.phase=min(1,this.phase+dt/strokePeriod)
  this.pull=paddleForce(this.phase)
  if(before<.112&&this.phase>=.112)this.catch++
  // A sweep on one side steers. A draw with no forward input pivots in place.
  const pivot=!this.drive&&this.pull>0
  const steer=turn||(pivot?-this.side:0)
  this.yoke+=(steer-this.yoke)*(1-exp(-dt*10))
  this.dip+=(+(this.phase<1)-this.dip)*(1-exp(-dt*12))
  const torque=this.yoke*(2.1+(pivot?5.15:2.87)*this.pull)-this.pull*this.drive*this.side*.655
  this.spin+=(torque-2.64*this.spin)*dt
  this.spin=clamp(this.spin,-1.98,1.98)
  this.yaw+=this.spin*dt
  const dx=sin(this.yaw),dz=-cos(this.yaw)
  let along=this.vx*dx+this.vz*dz
  let across=this.vz*dx-this.vx*dz
  const push=this.drive*this.pull*(this.drive<0?(along>.15?7.3:2.4):5.77)
  this.power=push
  along+=dt*(push-along*(.178+.117*abs(along)+abs(this.spin)*.132))
  across*=exp(-4.62*dt)
  // A sheltered reach with a weak, wind-driven set, strongest by the outer marks.
  const gust=wind*(.35+.65*clamp((this.z-38)*.04,0,1))
  this.vx=dx*along-dz*across+dt*gust*(.131+.068*sin(this.elapsed*.49))
  this.vz=dz*along+dx*across+dt*gust*.065*cos(this.elapsed*.36)
  const limiter=max(1,this.speed/3.92)
  this.vx/=limiter;this.vz/=limiter
  this.x+=this.vx*dt;this.z+=this.vz*dt
  boundaries(this)
  this.metres+=min(.034,distance(this.last,this))
 }
}

// Keep cameras and suggested headings on the navigable side of a pier.
// Five metres is enough to warn before the tip or camera overlaps.
export function clearance(x,z){
 return min(x-west,east-x,z-north,south-z,max(cut-x,z-mouth),hardEdge(x,z))
}
export function hardEdge(x,z){
 let space=Infinity
 for(const b of reefs)space=min(space,hypot(x-b.x,z-b.z)-b.r)
 for(const b of piers){
  const u=(x-b.x)*ca+(z-b.z)*sa,v=(z-b.z)*ca-(x-b.x)*sa
  space=min(space,max(abs(u)-b.w,abs(v)-b.h))
 }
 return space
}
const channel={x:-55.91,z:54.86}

// Use the same inflated obstacles for the steering aid as the physical
// hull. A small visibility graph covers both sides of the bridge, the
// lighthouse and the dog-leg at the swimming lane. Replan only after
// movement, a new target, or a collision.
const turns=[
 channel,{x:-55.6,z:45.7},{x:-59,z:55},{x:-80,z:54},{x:-80,z:72},
 {x:-66,z:60},{x:-69,z:70},{x:-55,z:72},{x:-68,z:92},{x:-55,z:92},
 {x:-39,z:77},{x:-39,z:97},{x:-26,z:77},{x:-26,z:97},...pots,slip
]
function clearLine(a,b){
 const l=distance(a,b),margin=a.z<mouth&&b.z<mouth?.92:1.91
 const n=Math.ceil(l/.81)
 for(let j=1;j<n;j++){
  const f=j/n
  const space=clearance(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f)
  if(space<min(margin,.38+l*f*.63))return false
 }
 return true
}
let routes
function allPairs(){
 const paths=turns.map(a=>turns.map(b=>clearLine(a,b)?distance(a,b):Infinity))
 for(let i=0;i<turns.length;i++)for(const costs of paths){
  const cost=costs[i]
  if(!Number.isFinite(cost))continue
  for(let j=0;j<turns.length;j++)costs[j]=min(costs[j],cost+paths[i][j])
 }
 return paths
}
export function guideTo(k,target){
 const was=k.course
 if(was?.target===target&&distance(k,was)<.586&&distance(k,was.next)>1.218)return was.next
 let next=target
 if(!clearLine(k,target)){
  routes??=allPairs()
  let best=Infinity
  const j=turns.indexOf(target)
  for(let i=0;i<turns.length;i++){
   const p=turns[i],d=distance(k,p)
   if(d<.861)continue
   const cost=d+routes[i][j]
   if(cost<best&&clearLine(k,p)){best=cost;next=p}
  }
 }
 k.course={x:k.x,z:k.z,target,next}
 return next
}
export function guidedStroke(k,keys,guide,mark,dt){
 if(!keys.ahead||keys.back||keys.left||keys.right)return keys
 const a=relative(k,guide)-k.spin*.267
 const near=distance(k,mark)
 const catchZone=near<2.941
 const brake=catchZone?1:near<5.3?.38:0
 if(brake){
  const scale=exp(-dt*6.16*brake)
  k.vx*=scale;k.vz*=scale;k.spin*=scale
 }
 if(catchZone){k.buffered=0;return {}}
 return {left:a<-.098,right:a>.098,ahead:abs(a)<.575}
}
export function mooring(k,b){
 const side=cos(k.yaw)*(b.x-k.x)+sin(k.yaw)*(b.z-k.z)>0?-1:1
 const berth={x:k.x,z:k.z,yaw:k.yaw,side}
 for(let j=0;j<=12;j++){
  const yaw=k.yaw+(j%2?-1:1)*Math.ceil(j/2)*PI/12
  const x=b.x+cos(yaw)*side*.799-sin(yaw)*.065,z=b.z+sin(yaw)*side*.799+cos(yaw)*.065
  if(clearance(x,z)>.52&&[-1,1].every(s=>clearance(x+sin(yaw)*s*1.75,z-cos(yaw)*s*1.75)>.3)){
   Object.assign(berth,{x,z,yaw})
   break
  }
 }
 return berth
}
