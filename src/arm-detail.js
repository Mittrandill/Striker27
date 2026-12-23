import * as T from 'three'

// One subdivision of the visible arms for the close camera. Keep separate
// texture coordinates across UV seams but use the same skin weights and
// positions there, or the knuckles split when the fingers close.
const cache=new WeakMap()
export function closeArms(whole,indices){
 if(cache.has(whole))return cache.get(whole)
 const {position,uv,skinIndex,skinWeight}=whole.attributes
 const points=new Map(),edges=new Map(),vertices=[],faces=[]
 const vertex=i=>{
  if(vertices[i])return vertices[i]
  const p=new T.Vector3().fromBufferAttribute(position,i)
  const key=p.toArray().join()
  if(!points.has(key))points.set(key,{p,i,ring:new Set()})
  return vertices[i]=points.get(key)
 }
 function edge(a,b,c){
  if(a>b)[a,b]=[b,a]
  const key=a*position.count+b
  if(!edges.has(key))edges.set(key,{a,b,opposite:[]})
  edges.get(key).opposite.push(c)
  vertex(a).ring.add(vertex(b))
  vertex(b).ring.add(vertex(a))
 }
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2]
  edge(a,b,c);edge(b,c,a);edge(c,a,b)
 }
 const coords=[],tex=[],joints=[],weights=[]
 function emit(a,b,stencil){
  const q=new T.Vector3(),influence=new Map()
  for(const [v,k] of stencil){
   q.addScaledVector(v.p,k)
   for(let j=0;j<4;j++){
    const id=skinIndex.getComponent(v.i,j)
    const w=k*skinWeight.getComponent(v.i,j)
    if(w)influence.set(id,(influence.get(id)||0)+w)
   }
  }
  const joint=[...influence].sort((a,b)=>b[1]-a[1]).slice(0,4)
  const sum=joint.reduce((s,p)=>s+p[1],0)
  for(let j=0;j<4;j++){
   joints.push(joint[j]?.[0]??0)
   weights.push(joint[j]?joint[j][1]/sum:0)
  }
  tex.push((uv.getX(a)+uv.getX(b))*.5,(uv.getY(a)+uv.getY(b))*.5)
  coords.push(q.x,q.y,q.z)
  return coords.length/3-1
 }
 const corners=vertices.map((v,i)=>{
  const n=v.ring.size
  const weight=n===3?.1875:.375/n
  return emit(i,i,[[v,1-n*weight],...[...v.ring].map(u=>[u,weight])])
 })
 for(const e of edges.values()){
  const a=vertices[e.a],b=vertices[e.b]
  const opposite=e.opposite.length===2?e.opposite.map(i=>vertices[i]):[...a.ring].filter(v=>b.ring.has(v))
  e.mid=emit(e.a,e.b,opposite.length===2?
   [[a,.375],[b,.375],[opposite[0],.125],[opposite[1],.125]]:[[a,.5],[b,.5]])
 }
 const mid=(a,b)=>edges.get(Math.min(a,b)*position.count+Math.max(a,b)).mid
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a)
  faces.push(corners[a],ab,ca,ab,corners[b],bc,ca,bc,corners[c],ab,bc,ca)
 }
 const cut=new T.BufferGeometry()
 cut.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 cut.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 cut.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4))
 cut.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 cut.setIndex(faces)
 cut.computeVertexNormals()
 cache.set(whole,cut)
 return cut
}
