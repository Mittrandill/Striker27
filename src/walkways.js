// Half-metre walkable cells, built once from the same collision boxes as the player.
// A single flood from the current destination also works while approaching it from another lane.
import {limits} from './lots.js'
const {side,north,south}=limits
const width=4*side+1,height=Math.floor(2*(north+south))+1,count=width*height
const index=(x,z)=>x+z*width
const point=id=>[id%width*.5-side,Math.floor(id/width)*.5-north]
const bucket=(i,j)=>i+j*width
const cell=n=>Math.floor(n/4)
export class Walkways{
 constructor(walls){
  this.walls=walls
  // Both the avatar and the chase camera make repeated point queries.
  // Pad the buckets for the larger of their two collision radii.
  this.buckets=new Map()
  const blocked=this.blocked=new Uint8Array(count)
  for(const wall of walls){
   const [x,z,w,d]=wall
   for(let row=cell(z-d-.435);row<=cell(z+d+.435);row++)
    for(let col=cell(x-w-.435);col<=cell(x+w+.435);col++){
     const k=bucket(col,row)
     if(!this.buckets.has(k))this.buckets.set(k,[])
     this.buckets.get(k).push(wall)
    }
   const lo=Math.max(0,Math.ceil((x+side-w-.36)*2)),hi=Math.min(width-1,Math.floor((x+side+w+.36)*2))
   const a=Math.max(0,Math.ceil((z+north-d-.36)*2)),b=Math.min(height-1,Math.floor((z+north+d+.36)*2))
   for(let j=a;j<=b;j++)if(hi>=lo)blocked.fill(1,index(lo,j),index(hi+1,j))
  }
  this.next=new Int32Array(count)
  this.queue=new Int32Array(count)
 }
 hits(x,z,pad=.209,camera=false){
  const walls=this.buckets.get(bucket(cell(x),cell(z)))
  if(!walls)return false
  for(let i=0;i<walls.length;i++){
   const w=walls[i]
   if((!camera||w[4])&&Math.abs(w[0]-x)<w[2]+pad&&Math.abs(w[1]-z)<w[3]+pad)return true
  }
  return false
 }
 nearest(x,z){
  const cx=Math.round((x+side)*2),cz=Math.round((z+north)*2)
  let best=-1,d=Infinity
  for(let r=0;r<12&&best<0;r++)for(let j=Math.max(cz-r,0);j<=Math.min(height-1,cz+r);j++){
   for(let k=Math.max(0,cx-r);k<=Math.min(width-1,cx+r);k++){
    const i=index(k,j),dist=(x+side-k*.5)**2+(z+north-j*.5)**2
    if(!this.blocked[i]&&dist<d){best=i;d=dist}
   }
  }
  return best
 }
 flood(end){
  this.end=end
  const {blocked,next,queue}=this
  next.fill(-1);queue[0]=end;next[end]=end
  let head=0,tail=1
  while(head<tail){
   const id=queue[head++],x=id%width
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    const j=id+u+v*width
    if(x+u<0||x+u>=width||j<0||j>=count||next[j]>=0||blocked[j])continue
    if(u&&v&&(blocked[id+u]||blocked[id+v*width]))continue
    next[j]=id;queue[tail++]=j
   }
  }
 }
 line(a,b){
  // Exact segment / expanded box intersection. Rounding to the nearest
  // grid cell here can cut through the edge of a table or a corner.
  const dx=b[0]-a[0]||1e-9,dz=b[1]-a[1]||1e-9
  for(const [x,z,w,d] of this.walls){
   const x0=(x-a[0]-w-.285)/dx,x1=(x-a[0]+w+.285)/dx
   const z0=(z-a[1]-d-.285)/dz,z1=(z-a[1]+d+.285)/dz
   if(Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<Math.min(1,Math.max(x0,x1),Math.max(z0,z1)))return false
  }
  return true
 }
 route(x,z,goal){
  const start=this.nearest(x,z),end=this.nearest(goal.x,goal.z)
  const dest=[goal.x,goal.z],from=[x,z]
  if(start<0||end<0||this.line(from,dest))return [from,dest]
  if(this.end!==end)this.flood(end)
  if(this.next[start]<0)return [from,dest]
  if(this.start!==start||this.lastEnd!==end||!this.bends?.length){
   const list=[]
   for(let k=start;k!==end;k=this.next[k])list.push(point(k))
   list.push(point(end))
   const bends=[]
   list[0]=from
   for(let i=0;i<list.length-1;){
    let j=list.length-1
    while(j>i+1&&!this.line(list[i],list[j]))j--
    bends.push(list[j]);i=j
   }
   this.bends=bends;this.start=start;this.lastEnd=end
  }
  return [from,...this.bends.filter(([a,b])=>Math.hypot(a-x,b-z)>.55),dest]
 }
}
