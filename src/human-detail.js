import {BufferAttribute,BufferGeometry,Vector3} from 'three'

const {abs,exp,min,max}=Math
const clamp=x=>min(1,max(0,x))
const bell=(d,w)=>exp(-d*d/(w*w))
const sources=new WeakMap(),patterns=new WeakMap(),cache=new WeakMap(),casts=new WeakMap()

export function skinVariant(mesh){
 const base=mesh.geometry
 const copy=mesh.geometry=base.clone()
 sources.set(copy,sources.get(base)||base)
 return copy
}

// The sports mesh has a symmetric A-pose in quantised model space.
// Shape the skin around the bones, leaving their lengths, the neck ring,
// palm positions, boot soles and all animation tracks unchanged.
export function athleticBuild(mesh,a,config){
 const g=skinVariant(mesh)
 const {position}=g.attributes
 const xyz=new Float32Array(position.count*3)
 const power=clamp(.48+((config.mass||74)-((config.height||178)-100)*.93)*.043+.19*a.jaw)
 const shoulders=.042+power*.114+a.temple*.035
 const cut=.084+.026*a.lip-.038*power
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  const k=x<0?-1:1,u=abs(x)
  const torso=clamp((.342-u)/.132)*clamp((y-.17)/.13)*clamp((.966-y)/.092)
  const chest=bell(y-.695,.16),waist=bell(y-.367,.19)
  let side=u*torso*(shoulders*chest-cut*waist)
  let depth=torso*(z+.035)*(chest*(.085+.09*power)-waist*.105)
  // Pectorals and a shallow fold below the ribs.
  depth+=torso*clamp((z-.016)/.061)*(.017*bell(y-.692,.094)*bell(u-.102,.082)-.007*bell(y-.566,.038))
  const thigh=bell(y+.085,.19),calf=bell(y+.519,.129)
  const leg=clamp((.34-u)*12)*clamp((u-.019)*19)
  side+=leg*((u-.125)*thigh*(.084+.11*power)+(u-.14)*calf*(.075+.135*power))
  depth+=leg*((z+.02)*thigh*(.122+.122*power)+(z+.057)*calf*(.054+.13*power)-calf*.014)
  // Radial deltoid, upper arm and forearm profiles along the A-pose.
  const arm=clamp((u-.214)/.092)*clamp((.783-u)/.135)*clamp((y-.21)/.141)
  const lateral=(u-.269+y-.85)*.5
  const muscle=arm*(bell(u-.339,.113)*.16+bell(u-.455,.09)*(.13+.17*power)+bell(u-.605,.077)*(.095+.13*power))
  side+=muscle*lateral
  depth+=muscle*(z+.063-.13*clamp((u-.53)/.225))
  xyz[i*3]=x+k*side
  xyz[i*3+1]=y+muscle*lateral
  xyz[i*3+2]=z+depth
 }
 g.setAttribute('position',new BufferAttribute(xyz,3))
 g.computeBoundingSphere()
}

// Split each triangle in four. Project the centre of each edge onto
// both endpoint tangent planes, retaining creases and UV boundaries.
// Duplicated seam vertices share the same curvature. The four strongest
// bone weights interpolate elbows, fingers and eyelids during movement.
function template(base){
 if(patterns.has(base))return patterns.get(base)
 const {position:p,normal:n,skinIndex,skinWeight}=base.attributes
 const index=base.index.array,count=p.count
 const ids=new Uint32Array(count),points=new Map(),smooth=[]
 for(let i=0;i<count;i++){
  const key=p.getX(i)+','+p.getY(i)+','+p.getZ(i)
  if(!points.has(key)){points.set(key,points.size);smooth.push(new Vector3())}
  const id=ids[i]=points.get(key)
  const v=smooth[id]
  v.x+=n.getX(i);v.y+=n.getY(i);v.z+=n.getZ(i)
 }
 for(const v of smooth)v.normalize()
 const edges=new Map(),ends=[]
 function mid(a,b){
  if(b<a)[a,b]=[b,a]
  const key=a*count+b
  let j=edges.get(key)
  if(j==null){
   j=count+ends.length/2
   edges.set(key,j);ends.push(a,b)
  }
  return j
 }
 const indices=new Uint32Array(index.length*4)
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a)
  indices.set([a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca],4*i)
 }
 const total=count+ends.length/2
 const fine=new BufferGeometry()
 fine.setIndex(new BufferAttribute(total<65536?new Uint16Array(indices):indices,1))
 for(const [key,attr] of Object.entries(base.attributes)){
  const size=attr.itemSize
  const array=key==='skinIndex'?new Uint16Array(total*size):new Float32Array(total*size)
  for(let i=0;i<count;i++)for(let k=0;k<size;k++)array[i*size+k]=attr.getComponent(i,k)
  if(key!=='skinIndex'&&key!=='skinWeight'){
   for(let i=0;i<ends.length;i+=2){
    const a=ends[i]*size,b=ends[i+1]*size,j=(count+i/2)*size
    for(let k=0;k<size;k++)array[j+k]=.5*(array[a+k]+array[b+k])
   }
  }
  fine.setAttribute(key,new BufferAttribute(array,size))
 }
 const offset=new Vector3(),influence=new Map()
 const out=fine.attributes
 for(let i=0;i<ends.length;i+=2){
  const a=ends[i],b=ends[i+1],j=count+i/2
  const na=smooth[ids[a]],nb=smooth[ids[b]]
  offset.set(p.getX(b)-p.getX(a),p.getY(b)-p.getY(a),p.getZ(b)-p.getZ(a))
  const k=.14*clamp((na.dot(nb)-.18)*2)
  const u=k*offset.dot(na),v=k*offset.dot(nb)
  out.position.setXYZ(j,out.position.getX(j)+nb.x*v-na.x*u,
   out.position.getY(j)+nb.y*v-na.y*u,out.position.getZ(j)+nb.z*v-na.z*u)
  offset.fromBufferAttribute(out.normal,j).normalize()
  out.normal.setXYZ(j,offset.x,offset.y,offset.z)
  influence.clear()
  for(const m of [a,b])for(let r=0;r<4;r++){
   const w=skinWeight.getComponent(m,r),bone=skinIndex.getComponent(m,r)
   if(w)influence.set(bone,(influence.get(bone)||0)+w)
  }
  const sorted=[...influence].sort((a,b)=>b[1]-a[1]).slice(0,4)
  const sum=sorted.reduce((s,q)=>s+q[1],0)
  sorted.forEach(([bone,w],r)=>{
   out.skinIndex.setComponent(j,r,bone)
   out.skinWeight.setComponent(j,r,w/sum)
  })
 }
 const result={fine,edges:new Uint16Array(ends)}
 patterns.set(base,result)
 return result
}

// Many players share one topology. Build edge connectivity, tangent
// offsets and joint weights once, before the first frame of the match.
// At a distance crossing, interpolate only the player's displacements.
export function refineSkin(base){
 if(cache.has(base))return cache.get(base)
 const source=sources.get(base)||base
 const {fine,edges}=template(source)
 const result=fine.clone()
 const p=source.attributes.position
 for(const key of ['position','portrait','glove']){
  const attr=base.attributes[key]
  if(!attr||attr===p)continue
  const size=attr.itemSize
  const out=result.attributes[key]||new BufferAttribute(new Float32Array(size*result.attributes.position.count),size)
  const data=out.array,change=attr.array
  if(key==='position'){
   // The prefix of the template contains the original corners.
   const delta=new Float32Array(change.length)
   for(let i=0;i<delta.length;i++)delta[i]=change[i]-data[i]
   for(let i=0,k=delta.length;i<edges.length;i+=2){
    const a=3*edges[i],b=3*edges[i+1]
    for(let j=0;j<3;j++)data[k++]+=(delta[a+j]+delta[b+j])*.5
   }
  }else{
   for(let i=0,k=change.length;i<edges.length;i+=2){
    const a=size*edges[i],b=size*edges[i+1]
    for(let j=0;j<size;j++)data[k++]=(change[a+j]+change[b+j])*.5
   }
  }
  data.set(change)
  result.setAttribute(key,out)
 }
 result.computeBoundingSphere()
 cache.set(base,result)
 return result
}

export function registerDetail(parent,root,parts,portrait){
 const levels=parts.filter(o=>o.isSkinnedMesh&&!o.material.name.endsWith('opacity')&&o.geometry.index)
  .map(mesh=>({mesh,base:mesh.geometry,near:null}))
 function update(close){
  for(const l of levels){
   const {mesh,base}=l
   // The car and item cameras can temporarily substitute cut sleeves.
   if(mesh.geometry!==base&&mesh.geometry!==l.near)continue
   if(close&&mesh.visible)mesh.geometry=l.near??=refineSkin(base)
   else mesh.geometry=base
  }
 }
 if(portrait){update(true);return}
 if(!parent.isScene)return
 for(const l of levels)template(sources.get(l.base)||l.base)
 if(!casts.has(parent))casts.set(parent,[])
 casts.get(parent).push({root,levels,update,close:false})
}

export function detailAtCamera(scene,cam,quality){
 const list=casts.get(scene)
 if(!list)return
 const pos=cam.position
 for(const actor of list){
  const root=actor.root,r=root.position
  const limit=(quality===2?5.6:quality?4.1:2.5)+(actor.close?.8:0)
  const close=root.visible&&root.parent&&
   (r.x-pos.x)**2+(r.y+1.32-pos.y)**2+(r.z-pos.z)**2<limit*limit
  // A change of camera can hide only part of a rig at the same distance.
  if(actor.close!==close||close)actor.update(close)
  actor.close=close
 }
}

export function releaseDetail(scene){
 for(const actor of casts.get(scene)||[]){
  actor.update(false)
  for(const l of actor.levels)l.near?.dispose()
 }
 casts.delete(scene)
}
