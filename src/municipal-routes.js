import {CatmullRomCurve3,Vector3} from 'three'
import {ringAt,ringLength,begin,coastPoint,back,spur,projectLane} from './road-plan.js'
import {ambulanceBay} from './civic-sites.js'

const {atan2,cos,sin,hypot,min,max,floor,round}=Math
export const wrap=(d,length)=>(d%length+length)%length
export function offset(p,x,z=0){
 const a=cos(p.yaw),b=sin(p.yaw)
 return {x:p.x+x*a+z*b,z:p.z-x*b+z*a,yaw:p.yaw}
}

// All distances are measured along the driven lane. Sample by arc length
// so a hairpin or a junction doesn't change a vehicle's speed.
export class Route{
 constructor(points,loop=false){
  const knots=[]
  for(const p of points){
   const a=knots.at(-1)
   if(!a||hypot(p.x-a.x,p.z-a.z)>.04)knots.push(new Vector3(p.x,0,p.z))
  }
  const curve=new CatmullRomCurve3(knots,loop)
  curve.arcLengthDivisions=knots.length*36
  this.length=curve.getLength()
  this.loop=loop
  this.size=Math.ceil(this.length*4)
  this.points=curve.getSpacedPoints(this.size)
  this.step=this.length/this.size
 }
 gap(d,target){
  return this.loop?wrap(target-d,this.length):target-d
 }
 nearest({x,z}){
  let best=Infinity,at=0
  for(let i=0;i<=this.size;i++){
   const p=this.points[i],r=(p.x-x)**2+(p.z-z)**2
   if(r<best){at=i;best=r}
  }
  return at*this.step
 }
 sample(d){
  const t=(this.loop?wrap(d,this.length):min(this.length,max(0,d)))/this.step
  const i=min(floor(t),this.size-1),a=this.points[i],b=this.points[i+1]
  return {x:a.x+(b.x-a.x)*(t-i),z:a.z+(b.z-a.z)*(t-i)}
 }
 at(d,side=0){
  const p=this.sample(d),a=this.sample(d-.56),b=this.sample(d+.56)
  p.yaw=atan2(a.z-b.z,b.x-a.x)
  return side?offset(p,0,side):p
 }
 leg(start,end,step=1.35){
  const dist=this.gap(start,end),n=max(1,round(dist/step))
  return Array.from({length:n+1},(_,i)=>this.at(start+dist*i/n))
 }
}
const pt=(x,z)=>({x,z})
function trace(fn,a,b,side){
 const n=Math.ceil(Math.abs(b-a)/1.35)
 return Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n,side))
}

// West along Aster Avenue, around Vine and the club, south alongside
// the police station, then the coast, Altis and back via the T junction.
export const cityLoop=new Route([
 ...trace(ringAt,64,83-ringLength,-1.73),
 pt(43.14,1.26),pt(43.11,4.44),pt(43.76,7.17),pt(45.48,9.28),pt(47.89,10.45),
 ...trace(coastPoint,50.6-begin,spur+14.63,1.8),
 pt(65.23,2.87),pt(64.22,5.05),pt(62.37,6.59),pt(59.92,7.2),
 pt(54,7.2),pt(47,7.2),pt(41.56,7.29),pt(38.3,7.68),pt(35.59,8.01),pt(33.65,8.32)
],true)
export const roadLane=p=>{
 const lane=projectLane(p.x,p.z)
 if(!lane)return
 lane.dir=cos(p.yaw-lane.yaw)<0?-1:1
 return lane
}
const ring=d=>ringAt(d,-1.73)
const east=x=>coastPoint(x-begin,1.8)
const west=x=>coastPoint(back+143-x,1.8)
export const lineStops=[
 ['Mira',ring(39.6)],['Riviera',ring(4)],['Vine',ring(244.7)],['Pine',ring(199.4)],
 ['Oliva',ring(142.7)],['Karakol',ring(96.6)],['Aster İskelesi',east(75)],
 ['Laguna',east(108)],['Altis',west(139)],['Meridian',west(118)],['Altis Batı',west(91)]
].map(([name,p],i)=>{
 const d=cityLoop.nearest(p),point=cityLoop.at(d)
 return {name,d,point,i,...offset(point,1.62,i>=8?2.99:3.49)}
})
export const pierStop=lineStops[6]

// The ambulance reverses neither on the main road nor over the footpath.
// Its two swept curves join the marked emergency apron at a tangent.
const depart=cityLoop.nearest(west(95.9)),arrive=cityLoop.nearest(west(122.9))
export const ambulanceRoute=new Route([
 ambulanceBay,pt(107.56,-29.06),pt(106.39,-28.68),pt(105.29,-28.17),pt(101.89,-26.94),pt(98.9,-26.14),
 ...cityLoop.leg(depart,arrive),
 pt(119.5,-26.08),pt(116.6,-26.47),pt(114.35,-27.23),pt(111.66,-28.26),pt(109.61,-29.08),ambulanceBay
])
export const responseSites=[
 ['Café Mira',ring(37.91)],['Riviera',ring(8.22)],['Vine',ring(244.7)],
 ['Pine Yolu',ring(200.1)],['Oliva',ring(142.61)],['Atlas Geçidi',ring(26.23)],
 ['Laguna Kordonu',east(107.4)],['Altis AVM',west(137.4)]
].map(([name,p],i)=>{
 const d=ambulanceRoute.nearest(p),point=ambulanceRoute.at(d)
 return {name,i,d,point,patient:offset(point,-.15,3.31)}
})
