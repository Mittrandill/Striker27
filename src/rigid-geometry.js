import {BufferAttribute,BufferGeometry} from 'three'
import {mergeAttributes} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Keep each UV seam and hard edge exactly as authored. A cylinder or
// a torus has many shared positions, normals and UVs inside each patch.
// Expanding them to a triangle list during batching wastes both memory
// and vertex shader invocations, especially in the sun's depth pass.
export const elements=g=>g.index?.count??g.attributes.position.count

export function joinRigid(pieces){
 const out=new BufferGeometry()
 let vertices=0,count=0,indexed=false
 for(const g of pieces){
  vertices+=g.attributes.position.count
  count+=elements(g)
  if(g.index)indexed=true
 }
 for(const key of Object.keys(pieces[0].attributes))
  out.setAttribute(key,mergeAttributes(pieces.map(g=>g.getAttribute(key))))
 if(!indexed)return out
 // Rounded bevels and flat faces can be unindexed in the same draw.
 // Leave restart index 65535 free on 16-bit element buffers.
 const ids=vertices>65535?new Uint32Array(count):new Uint16Array(count)
 let first=0,j=0
 for(const g of pieces){
  const n=g.attributes.position.count
  if(g.index){
   const src=g.index.array
   for(let i=0;i<src.length;i++)ids[j++]=src[i]+first
  }else for(let i=0;i<n;i++)ids[j++]=first+i
  first+=n
 }
 return out.setIndex(new BufferAttribute(ids,1))
}

// Never modify a shared primitive. Only attributes change when baking
// material properties and transforms. Read the source index in place.
export function copyRigid(g){
 const b=new BufferGeometry()
 for(const key of Object.keys(g.attributes))b.setAttribute(key,g.attributes[key].clone())
 return b.setIndex(g.index)
}
