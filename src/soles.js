import {Vector3,Quaternion} from 'three'

// Store the flat paving before batching. A walker only needs the few
// rectangles in its cell, including rotated paths and the curved road.
const cell=n=>Math.floor(n/8)
export class WalkingFloors{
 constructor(){this.cells=new Map()}
 plane(mesh){
  mesh.updateWorldMatrix(true,false)
  const e=mesh.matrixWorld.elements
  const width=Math.hypot(e[0],e[2]),depth=Math.hypot(e[4],e[6])
  if(width<1||depth<1||Math.abs(e[13])>.06||Math.abs(e[9])<.99)return
  this.add(e[12],e[13],e[14],width,depth,e[0]/width,e[2]/width)
 }
 add(x,y,z,w,d,c=1,s=0){
  const a=w/2,b=d/2,dx=Math.abs(a*c)+Math.abs(b*s),dz=Math.abs(a*s)+Math.abs(b*c)
  const part={x,y,z,a,b,c,s}
  for(let i=cell(x-dx);i<=cell(x+dx);i++)for(let j=cell(z-dz);j<=cell(z+dz);j++){
   const k=i*1024+j
   if(!this.cells.has(k))this.cells.set(k,[])
   this.cells.get(k).push(part)
  }
 }
 height(x,z){
  const parts=this.cells.get(cell(x)*1024+cell(z))
  if(!parts)return 0
  let y=-Infinity
  for(const p of parts){
   const u=x-p.x,v=z-p.z
   if(p.y>y&&Math.abs(u*p.c+v*p.s)<=p.a&&Math.abs(v*p.c-u*p.s)<=p.b)y=p.y
  }
  return y===-Infinity?0:y
 }
}

// The physics root includes a clearance. Move the rendered rig and its
// contact shadow together. Soften just the step between adjacent tiles.
export function alignFloor(q,height,clearance,dt){
 const {motion}=q
 if(!motion)return
 const old=motion.surface??height
 motion.surface=height+(old-height)*Math.exp(-dt*31)
 motion.groundOffset=clearance-motion.surface
 q.shade.position.y=.01-motion.groundOffset
}

// As in Yelburnu's walking rig, follow the actual shoe rather than the
// ankle. Rocketbox vertices are quantised and different outfits have
// different inverse bind matrices. Cache samples in the joints' frames.
const samples=new WeakMap()
function soleSamples(mesh){
 const {geometry,skeleton,bindMatrix}=mesh
 if(samples.has(geometry))return samples.get(geometry)
 const {position,skinIndex,skinWeight}=geometry.attributes
 const cells=new Map(),v=new Vector3()
 for(let i=0;i<position.count;i++){
  const joint=skinIndex.getX(i)
  if(!/(Foot|Toe0)$/.test(skeleton.bones[joint].name))continue
  v.fromBufferAttribute(position,i).applyMatrix4(bindMatrix)
  const key=Math.floor(v.x/.019)*64+Math.floor(v.z/.018)
  if(!cells.has(key)||cells.get(key).y>v.y)cells.set(key,{i,y:v.y,left:v.x>0})
 }
 const ids=new Set(),points=[]
 for(const {i,left} of cells.values()){
  const vertex=[]
  for(let k=0;k<4;k++){
   const w=skinWeight.getComponent(i,k)
   if(!w)continue
   const j=skinIndex.getComponent(i,k)
   ids.add(j)
   v.fromBufferAttribute(position,i).applyMatrix4(bindMatrix).applyMatrix4(skeleton.boneInverses[j])
   vertex.push({j,x:v.x*w,y:v.y*w,z:v.z*w,w})
  }
  points.push({vertex,left})
 }
 const result={ids:[...ids],points}
 samples.set(geometry,result)
 return result
}

// Only the vertical coordinate is needed. Avoid updating every world
// matrix or allocating temporary vectors on the animation tick.
export function shoeContact(mesh,root){
 const {ids,points}=soleSamples(mesh)
 const axes=[],origin=new Vector3(),rotation=new Quaternion()
 for(const j of ids)axes[j]={up:new Vector3(),bone:mesh.skeleton.bones[j],y:0}
 function sample(){
  for(const j of ids){
   const axis=axes[j]
   origin.set(0,0,0);rotation.identity()
   for(let p=axis.bone;p&&p!==root;p=p.parent){
    origin.applyQuaternion(p.quaternion).add(p.position)
    rotation.premultiply(p.quaternion)
   }
   axis.up.set(0,1,0).applyQuaternion(rotation.invert())
   axis.y=origin.y
  }
  let l=Infinity,r=Infinity
  for(const {vertex,left} of points){
   let h=0
   for(const {j,x,y,z,w} of vertex){
    const axis=axes[j],up=axis.up
    h+=axis.y*w+up.x*x+up.y*y+up.z*z
   }
   if(left)l=Math.min(l,h)
   else r=Math.min(r,h)
  }
  sample.left=l;sample.right=r
  return points.length?Math.min(l,r):0
 }
 return sample
}
