import {BufferAttribute,BufferGeometry,Float32BufferAttribute} from 'three'

// Preserve each person's actual haircut and colour. Beyond talking distance
// a centimetre covers about one pixel. Group strands at that scale only on
// rigid coloured meshes, retaining the seam, side part and free ends.
export function distantHair(source,cell=.0106){
 const {position:p,color:c,normal:n}=source.attributes
 if(!source.index||!p||!c||!n||source.index.count<16000||source.morphAttributes.position)return
 const clusters=new Map(),lookup=new Uint32Array(p.count)
 const sums=[],colours=[],normals=[],weights=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const key=Math.floor(x/cell)+512*Math.floor(y/cell)+262144*Math.floor(z/cell)
  let id=clusters.get(key)
  if(id==null){
   id=clusters.size
   clusters.set(key,id);weights.push(0)
   sums.push(0,0,0);colours.push(0,0,0);normals.push(0,0,0)
  }
  lookup[i]=id
  weights[id]++
  const j=id*3
  sums[j]+=x;sums[j+1]+=y;sums[j+2]+=z
  colours[j]+=c.getX(i);colours[j+1]+=c.getY(i);colours[j+2]+=c.getZ(i)
  normals[j]+=n.getX(i);normals[j+1]+=n.getY(i);normals[j+2]+=n.getZ(i)
 }
 // Several ribbons can collapse onto the same double-sided triangle.
 // Keep the final winding, just as a depth-tested draw of all copies does.
 const triangles=[],index=source.index.array,seen=new Set(),size=clusters.size
 for(let j=index.length-3;j>=0;j-=3){
  const a=lookup[index[j]],b=lookup[index[j+1]],c=lookup[index[j+2]]
  if(a===b||a===c||b===c)continue
  const lo=Math.min(a,b,c),hi=Math.max(a,b,c)
  const key=(lo*size+(a+b+c-lo-hi))*size+hi
  if(seen.has(key))continue
  seen.add(key)
  triangles.push(c,b,a)
 }
 if(triangles.length<12||triangles.length>index.length*.8)return
 for(let i=0;i<weights.length;i++){
  const j=3*i
  const length=Math.hypot(normals[j],normals[j+1],normals[j+2])
  for(let k=j;k<j+3;k++){
   sums[k]/=weights[i];colours[k]/=weights[i]
   normals[k]=length>1e-5?normals[k]/length:+(k===j+1)
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(sums,3))
 g.setAttribute('color',c.normalized?new BufferAttribute(Uint8Array.from(colours,v=>Math.round(v*255)),3,true):
  new Float32BufferAttribute(colours,3))
 g.setAttribute('normal',new BufferAttribute(Int8Array.from(normals,v=>Math.round(v*127)),3,true))
 if(source.attributes.comb){
  const raw=source.attributes.comb.array,dir=new Int8Array(clusters.size*3)
  for(let j=0;j<lookup.length;j++){
   const i=3*lookup[j]
   dir[i]=raw[j*3];dir[i+1]=raw[j*3+1];dir[i+2]=raw[j*3+2]
  }
  g.setAttribute('comb',new BufferAttribute(dir,3,true))
 }
 g.setIndex(triangles.reverse());g.computeBoundingSphere()
 return g
}
