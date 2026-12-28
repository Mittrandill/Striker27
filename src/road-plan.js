import {CatmullRomCurve3,Vector3} from 'three'
const {PI,sin,cos,abs}=Math

// Arc lengths are in metres. The centreline drives the mesh, road paint,
// traffic, passenger stops, navigation and the law shown on the dashboard.
export const roadPoints=[[-32,10.1],[-20,9.8],[-5,10.18],[4,10.15],[21,9.45],[34,9.98],[41,7.7],[44.8,.1],[44.7,-13],[41.6,-25],[42,-39],[38,-47],[25,-50.9],[7,-50],[-9,-52.2],[-24,-50.1],[-37,-47],[-43.5,-40],[-43,-25],[-45,-10],[-44,1],[-40,8.2]]
const curve=new CatmullRomCurve3(roadPoints.map(([x,z])=>new Vector3(x,0,z)),true)
curve.arcLengthDivisions=1200
export const ringLength=curve.getLength()
export function ringAt(d,side=0){
 const t=(d/ringLength%1+1)%1,p=curve.getPointAt(t),dir=curve.getTangentAt(t)
 return {x:p.x-dir.z*side,z:p.z+dir.x*side,yaw:Math.atan2(-dir.z,dir.x)}
}

export const half=3.8,begin=39.6
export const bend=143-begin,back=bend+PI*16.6,corner=back+65.7,spur=corner+5*PI
export const end=spur+19.4

// Distance along the two-lane road in metres. The east hairpin and west
// approach are tangent to their straights. Positive offset is the outer kerb.
export function coastPoint(d,offset=0){
 let x,z,yaw
 if(d<bend){x=begin+d;z=9;yaw=0}
 else if(d<back){
  yaw=(d-bend)/16.6
  x=143+16.6*sin(yaw);z=-7.6+16.6*cos(yaw)
 }else if(d<corner){x=143-(d-back);z=-24.2;yaw=PI}
 else if(d<spur){
  yaw=PI+(d-corner)/10
  x=77.3+10*sin(yaw);z=-14.2+10*cos(yaw)
 }else{x=67.3;z=-14.2+d-spur;yaw=1.5*PI}
 return {x:x+offset*sin(yaw),z:z+offset*cos(yaw),yaw}
}

export const coastCrossings=[57-begin,130-begin,back+13,back+48]
// The Riviera stop serves the beach. Its pedestrian crossing sits west
// of the boarding area and clear of the lay-bys on the straight.
const targets=[[0,10.2],[0,-51.2],[-43,-22.37],[42,-22.37],[-36.4,9.6]]
const stations=curve.getSpacedPoints(1500)
export const ringCrossings=targets.map(([x,z])=>{
 let distance=Infinity,at=0
 stations.forEach((p,i)=>{
  const d=(p.x-x)**2+(p.z-z)**2
  if(d<distance){distance=d;at=i}
 })
 return ringLength*at/(stations.length-1)
})

// Short segments let everybody ask which pavement or lane a point is on
// without projecting onto the whole spline, or confusing the two branches
// of the eastern junction.
const grid=new Map(),cell=n=>Math.floor(n/8)
function sample(id,at,length){
 let start=at(0)
 const steps=Math.ceil(length),span=length/steps
 for(let k=0;k<steps;k++){
  const finish=at((k+1)*span)
  const dx=finish.x-start.x,dz=finish.z-start.z
  const line={id,x:start.x,z:start.z,dx,dz,d:k*span,span,inv:1/(dx*dx+dz*dz),yaw:Math.atan2(-dz,dx)}
  for(let i=cell(start.x-8);i<=cell(start.x+8);i++)
   for(let j=cell(start.z-8);j<=cell(start.z+8);j++){
    const key=i+128*j
    if(!grid.has(key))grid.set(key,[])
    grid.get(key).push(line)
   }
  start=finish
 }
}
sample('ring',ringAt,ringLength)
sample('coast',coastPoint,end+3.8)
export function projectLane(x,z,road){
 const near=grid.get(cell(x)+128*cell(z))
 if(!near)return
 let span,part,error=49
 for(const line of near){
  if(road&&line.id!==road)continue
  const u=x-line.x,v=z-line.z
  const t=Math.max(0,Math.min(1,(u*line.dx+v*line.dz)*line.inv))
  const residual=(u-t*line.dx)**2+(v-t*line.dz)**2
  if(residual<error){span=line;part=t;error=residual}
 }
 if(!span)return
 const {id,yaw}=span
 const side=(x-span.x)*sin(yaw)+(z-span.z)*cos(yaw)
 return {id,side,yaw,d:span.d+part*span.span,distance:Math.sqrt(error),on:error<(id==='ring'?3.59:half)**2}
}
export function travelGap(from,to,dir=1){
 return ((to-from)*dir+ringLength)%ringLength
}
export function ringDistance(a,b){
 const d=abs(a-b)%ringLength
 return Math.min(d,ringLength-d)
}
