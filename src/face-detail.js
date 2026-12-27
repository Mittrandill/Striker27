import {BufferGeometry,BufferAttribute} from 'three'

// The MakeHuman heads in both packs have exactly the same indices. Keep the
// subdivision pattern once. Positions, colour and expressions are per actor.
let shared
function pattern(source){
 if(shared)return shared
 const n=source.attributes.position.count
 const faces=source.index.array
 const tri=new Uint16Array(faces.length*4),edges=[],visits=[],byPair=new Map()
 function half(a,b){
  const key=a>b?b*n+a:a*n+b
  if(byPair.has(key)){
   const at=byPair.get(key)
   visits[at-n]++
   return at
  }
  const x=n+edges.length/2
  byPair.set(key,x)
  edges.push(a,b)
  visits.push(1)
  return x
 }
 for(let j=0;j<faces.length;j+=3){
  const a=faces[j],b=faces[j+1],c=faces[j+2]
  const x=half(a,b),y=half(b,c),z=half(c,a)
  tri.set([a,x,z,x,b,y,z,y,c,x,y,z],j*4)
 }
 const fix=new Uint8Array(n)
 for(let j=0;j<visits.length;j++){
  if(visits[j]!==2)fix[edges[2*j]]=fix[edges[2*j+1]]=1
 }
 return shared={tri,edges:new Uint16Array(edges),fix}
}

// Interpolate all five expression targets too. No change to the bone
// hierarchy or morph order when an actor moves past the camera.
export function refineFace(source){
 const {tri,edges,fix}=pattern(source)
 const n=fix.length,m=n+edges.length/2
 const g=new BufferGeometry()
 function interpolate(a){
  const size=a.itemSize,data=a.array,out=new data.constructor(size*m)
  out.set(data)
  for(let j=0,k=n*size;j<edges.length;j+=2){
   const x=edges[j]*size,y=edges[j+1]*size
   for(let u=0;u<size;u++)out[k++]=.5*(data[x+u]+data[y+u])
  }
  const attr=new BufferAttribute(out,size,a.normalized)
  attr.name=a.name
  return attr
 }
 for(const [name,attr] of Object.entries(source.attributes))if(name!=='normal')g.setAttribute(name,interpolate(attr))
 g.setIndex(new BufferAttribute(tri,1))
 g.morphTargetsRelative=source.morphTargetsRelative
 g.morphAttributes.position=source.morphAttributes.position.map(interpolate)

 const base=source.attributes.position.array,norm=source.attributes.normal.array
 const p=g.attributes.position.array
 const sum=new Float32Array(n*3),weight=new Uint8Array(n)
 for(let j=0;j<edges.length;j+=2){
  const ia=edges[j],ib=edges[j+1],a=3*ia,b=3*ib
  weight[ia]++;weight[ib]++
  for(let k=0;k<3;k++){
   const d=base[b+k]-base[a+k]
   sum[a+k]+=d;sum[b+k]-=d
  }
 }
 // Only temper the high-frequency corners of the silhouette. Pin UV
 // boundaries, paired lip seams and the contact zone around the eyelids.
 for(let i=0;i<n;i++){
  if(fix[i]||!weight[i])continue
  const j=3*i,x=Math.abs(base[j]),y=base[j+1],z=base[j+2]
  const soft=x>.064&&z<.036?.36:z>.074&&y>.031?.088:.21
  const inv=soft/weight[i]
  for(let k=0;k<3;k++)p[j+k]+=Math.min(.00113,Math.max(-.00113,sum[j+k]*inv))
 }
 // A cubic edge with endpoint tangents in the two vertex tangent planes.
 // Bound the bulge around tight folds and use straight edges on UV seams.
 for(let j=0,i=3*n;j<edges.length;j+=2,i+=3){
  const ia=edges[j],ib=edges[j+1],a=3*ia,b=3*ib
  if(fix[ia]&&fix[ib])continue
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
  const da=x*norm[a]+y*norm[a+1]+z*norm[a+2]
  const db=x*norm[b]+y*norm[b+1]+z*norm[b+2]
  for(let k=0;k<3;k++){
   const d=(db*norm[b+k]-da*norm[a+k])*.119
   p[i+k]=(p[a+k]+p[b+k])*.5+Math.min(.00088,Math.max(-.00088,d))
  }
 }
 g.computeVertexNormals()
 if(source.userData.rim){
  g.userData.rim=source.userData.rim
  g.userData.level=source.userData.level
  const normal=g.attributes.normal
  for(const i of g.userData.rim)normal.setXYZ(i,norm[3*i],norm[3*i+1],norm[3*i+2])
 }
 g.computeBoundingSphere()
 return g
}
