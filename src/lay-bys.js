import {T,PI,group,box,cyl,finish,label,mesh,blob} from './engine.js'
import {bays,bayDepth} from './motor-pool.js'
const {hypot,ceil}=Math

// Join the actual ends of the adjacent kerbstones. The chamfered openings
// do not cut into the tactile paving or the walking strip behind the bay.
export function layBys(p,street,steps){
 const step=street.length/steps,paint=finish('paint','#e5deca')
 const edge=finish('concrete','#c7bba9'),metal=finish('oxide','#49565c')
 function segment(a,b,h,d,y,m){
  const length=hypot(b.x-a.x,b.z-a.z)
  const tile=box(p,length-.005,h,d,(a.x+b.x)/2,y,(a.z+b.z)/2,m)
  tile.rotation.y=Math.atan2(a.z-b.z,b.x-a.x)
  tile.castShadow=false
 }
 for(const b of bays){
  const start=(ceil((b.d-b.half)/step)-.5)*step,end=(Math.floor((b.d+b.half)/step)+.5)*step
  const x0=Math.min(b.d-3.06,start+.94),x1=Math.max(b.d+3.06,end-.94)
  const n=ceil((x1-x0)/.74)
  const vertices=[],uv=[],idx=[]
  let last
  const point=(d,across)=>street.at(d,-3.59-across)
  for(let i=-1;i<=n+1;i++){
   const d=i<0?start:i>n?end:x0+(x1-x0)*i/n
   const edgePoint=point(d,i<0||i>n?.025:bayDepth)
   const road=point(d,-.063)
   vertices.push(edgePoint.x,-.0146,edgePoint.z,road.x,-.0146,road.z)
   uv.push(d/3.3,i<0||i>n?0:.78,d/3.3,0)
   if(last){
    const k=2*(i+1)
    idx.push(k-2,k-1,k,k,k-1,k+1)
    segment(last,edgePoint,.125,.175,-.013,edge)
   }
   last=edgePoint
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  mesh(p,g,finish('road','#a19b94'),0,0,0,false)
  for(const s of [-1,1]){
   const d=b.d+s*2.956
   for(const across of [.19,bayDepth-.22]){
    const v=point(d,across)
    segment(v,point(d-s*.727,across),.009,.088,-.006,paint)
    segment(v,point(d,across+(across>1?-.38:.38)),.009,.088,-.006,paint)
   }
  }
  const post=point(x1+.22,bayDepth+.08)
  const q=group(p,post.x,0,post.z)
  q.rotation.y=post.yaw-.61
  cyl(q,.035,.044,2.22,0,1.08,0,metal,8)
  cyl(q,.083,.097,.17,0,.076,0,metal,8)
  box(q,.485,.582,.044,0,2.12,0,'#e9eded',.022)
  for(const side of [-1,1])label(q,'P',.442,.531,0,2.12,side*.024,'#1c5891','#ffffff',side===1?0:PI)
  blob(p,post.x,.001,post.z,.451,.415,.58)
  street.world.wall(post.x,post.z,.135,.135)
 }
}
