import {Walkways,walkGrid} from './walkways.js'
import {projectLane} from './road-plan.js'
import {signs,gapTo} from './traffic-code.js'

const {width,height,count,west,north}=walkGrid
const {abs,min,max,floor,round,ceil,hypot}=Math
const idAt=(x,z)=>round((x+west)*2)+round((z+north)*2)*width
const coords=id=>[id%width*.5-west,floor(id/width)*.5-north]
let roads
function roadMask(){
 if(roads)return roads
 const mask=roads=new Uint8Array(count)
 for(let z=-56.5;z<=14.5;z+=.5)for(let x=-50;x<=164;x+=.5){
  const p=projectLane(x,z)
  if(!p||p.distance>(p.id==='ring'?3.737:3.968))continue
  const sign=signs.find(s=>s.road===p.id&&abs(gapTo(p,s,1))<1.223)
  mask[idAt(x,z)]=sign?sign.id+1:255
 }
 // Do not shortcut across the beach or beyond the edges of town.
 for(let z=.5;z<=25.5;z+=.5)for(let x=-167;x< -62;x+=.5)mask[idAt(x,z)]=255
 for(let z=15;z<=25.5;z+=.5)for(let x=166;x<=505;x+=.5)mask[idAt(x,z)]=255
 for(let z=22;z<=25.5;z+=.5)for(let x=-57;x<=-28;x+=.5)mask[idAt(x,z)]=255
 return mask
}
function h(a,b){
 const x=abs(a%width-b%width),z=abs(floor(a/width)-floor(b/width))
 return max(x,z)+.414214*min(x,z)
}
const directions=[1,-1,width,-width,width+1,width-1,-width+1,-width-1]

// All residents share one heap and one generation-stamped grid. The HUD
// keeps its own flood and is not invalidated by somebody leaving work.
export class Pavements{
 constructor(walls){
  this.paths=new Walkways(walls,.285)
  this.blocked=this.paths.blocked
  this.mask=roadMask()
  for(let i=0;i<count;i++)if(this.mask[i]===255)this.blocked[i]=1
  this.stamp=new Uint32Array(count)
  this.cost=new Float32Array(count)
  this.heap=new Int32Array(8192)
  this.rank=new Float32Array(8192)
  this.serial=0
  this.cache=new Map()
 }
 offer(id,priority){
  let i=this.size++
  if(i>=this.heap.length){
   const bigger=new Int32Array(i*2),score=new Float32Array(i*2)
   bigger.set(this.heap);score.set(this.rank)
   this.heap=bigger;this.rank=score
  }
  const {rank,heap}=this
  while(i){
   const parent=(i-1)>>1
   if(rank[parent]<=priority)break
   rank[i]=rank[parent];heap[i]=heap[parent];i=parent
  }
  heap[i]=id;rank[i]=priority
 }
 take(){
  const {rank,heap}=this
  const id=heap[0],size=--this.size
  if(!size)return id
  const last=heap[size],value=rank[size]
  let i=0
  while(i*2+1<size){
   let k=i*2+1
   if(k+1<size&&rank[k+1]<rank[k])k++
   if(rank[k]>=value)break
   rank[i]=rank[k];heap[i]=heap[k];i=k
  }
  rank[i]=value;heap[i]=last
  return id
 }
 search(start,goal){
  const {cost,stamp,blocked,mask,paths:{next}}=this
  const active=this.serial+=2,closed=active+1
  this.size=0;this.expanded=0
  this.offer(start,0);stamp[start]=active;cost[start]=0
  while(this.size){
   const id=this.take()
   if(stamp[id]===closed)continue
   stamp[id]=closed
   if(id===goal)return true
   this.expanded++
   const col=id%width
   for(let k=0;k<8;k++){
    const step=directions[k],u=id+step
    if(u<0||u>=count||stamp[u]===closed||blocked[u])continue
    const x=u%width-col
    if(abs(x)>1||k>=4&&(blocked[id+x]||blocked[u-x]))continue
    const g=cost[id]+(k<4?1:1.414214)+(mask[u]&&!mask[id]?9:0)
    if(stamp[u]===active&&cost[u]<=g+.001)continue
    stamp[u]=active;next[u]=id;cost[u]=g
    this.offer(u,g+1.16*h(u,goal))
   }
  }
  return false
 }
 stoppingPoint(x,z){
  const id=idAt(x,z)
  if(!this.mask[id]&&!this.paths.hits(x,z,.285))return [x,z]
  const open=this.paths.nearest(x,z)
  if(open>=0&&!this.mask[open])return coords(open)
  return [x,z]
 }
 clear(a,b,cross=0){
  if(!this.paths.line(a,b))return false
  const dx=b[0]-a[0],dz=b[1]-a[1]
  const count=ceil(max(abs(dx),abs(dz))*4)
  for(let k=1;k<count;k++){
   const road=this.mask[idAt(a[0]+dx*k/count,a[1]+dz*k/count)]
   if(road&&road!==cross)return false
  }
  return true
 }
 route(a,b){
  const start=this.paths.nearest(a.x,a.z),goal=this.paths.nearest(b.x,b.z)
  if(start<0||goal<0)return []
  const from=[a.x,a.z],to=[b.x,b.z]
  if(!this.mask[start]&&!this.mask[goal]&&this.clear(from,to))return [to]
  const key=start*count+goal
  let path=this.cache.get(key)
  if(!path){
   if(!this.search(start,goal))return []
   const list=[]
   for(let id=goal;id!==start;id=this.paths.next[id])list.push(id)
   list.push(start);list.reverse()
   path=[]
   let i=0
   while(i<list.length-1){
    const cross=this.mask[list[i+1]]
    let j=i+1
    while(j<list.length-1&&this.mask[list[j+1]]===cross)j++
    if(cross&&j<list.length-1)j++
    const point=coords(list[i])
    // Look for a visible bend in this section only. Do not smooth a
    // diagonal path from one pavement onto another through a traffic lane.
    while(j>i+1&&!this.clear(point,coords(list[j]),cross))j--
    const p=coords(list[j])
    if(cross)p.push(cross-1)
    path.push(p);i=j
   }
   if(this.cache.size>536)this.cache.clear()
   this.cache.set(key,path)
  }
  const out=path.slice(),first=out[0]
  if(first&&!this.clear(from,first,(first[2]??-1)+1))out.unshift(coords(start))
  if(!this.mask[goal]&&this.paths.line(coords(goal),to)&&!this.paths.hits(b.x,b.z,.229)&&
     (!out.length||hypot(b.x-out.at(-1)[0],b.z-out.at(-1)[1])>.116))out.push(to)
  return out
 }
}
