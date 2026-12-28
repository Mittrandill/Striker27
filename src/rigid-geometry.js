import {BufferAttribute,BufferGeometry,Matrix3,Matrix4} from 'three'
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

// Write the finish before transforming normals. Its UV frequency depends
// on the original surface and on each mesh's scale in local space.
function surface(o,g,start,end){
 const p=o.material.userData.profile
 if(!p)return
 const {u,v,size}=p,{x,y,z}=o.scale
 const shape=o.geometry,params=shape.parameters||{}
 const {normal}=g.attributes
 const count=normal.count
 if(!g.attributes.surfaceProps)g.setAttribute('surfaceProps',new BufferAttribute(new Uint8Array(3*count),3,true))
 const data=g.attributes.surfaceProps.array
 if(!g.attributes.uv)g.setAttribute('uv',new BufferAttribute(new Float32Array(count*2),2))
 const uv=g.attributes.uv
 const curved=shape.type==='CylinderGeometry',round=shape.type==='SphereGeometry'
 const radius=Math.max(params.radiusTop||0,params.radiusBottom||0)
 const w=(params.width||1)*x,h=(params.height||1)*y,d=(params.depth||1)*z
 const rough=Math.round(p.r*255),metal=Math.round(p.m*255)
 for(let j=start;j<end;j++){
  let a=Math.abs(normal.getX(j))>.7?d:w,b=Math.abs(normal.getY(j))>.7?d:h
  if(curved){
   const cap=Math.abs(normal.getY(j))>.8
   a=radius*(cap?2:Math.PI*2)*x;b=cap?radius*2*z:h
  }else if(round){a=2*Math.PI*x;b=Math.PI*y}
  uv.setXY(j,uv.getX(j)*u*Math.max(.079,a)/size,uv.getY(j)*v*Math.max(.079,b)/size)
  data[j*3]=p.layer;data[j*3+1]=rough;data[j*3+2]=metal
 }
}

// Bake local transforms straight into the final buffer. Shared cylinders,
// spheres and box geometries remain immutable. No temporary geometry or
// vertex attribute per piece. Room batches use the room's inverse transform.
export function joinMeshes(list,{inverse=null,tint=false,detail=true}={}){
 const first=list[0].geometry.attributes
 const local=new Matrix4(),normalMatrix=new Matrix3()
 const matrix=o=>inverse?local.multiplyMatrices(inverse,o.matrixWorld):o.matrix
 for(const o of list){
  const {position:a,normal:n,uv,tangent}=o.geometry.attributes
  if(tangent||a.itemSize!==3||a.normalized||a.isInterleavedBufferAttribute||
     !!n!==!!first.normal||n&&(n.itemSize!==3||n.normalized||n.isInterleavedBufferAttribute)||
     !!uv!==!!first.uv){
   // Three also handles imported tangent frames and packed attributes.
   return joinRigid(list.map(mesh=>{
    const g=copyRigid(mesh.geometry),count=g.attributes.position.count
    if(detail)surface(mesh,g,0,count)
    g.applyMatrix4(matrix(mesh))
    if(tint){
     const color=new Float32Array(count*3)
     for(let j=0;j<color.length;j+=3)mesh.material.color.toArray(color,j)
     g.setAttribute('color',new BufferAttribute(color,3))
    }
    return g
   }))
  }
 }
 const out=joinRigid(list.map(o=>o.geometry))
 const {position,normal}=out.attributes,points=position.array,normals=normal?.array
 const color=tint?new Float32Array(position.count*3):null
 if(color)out.setAttribute('color',new BufferAttribute(color,3))
 let start=0
 for(const o of list){
  const transform=matrix(o),m=transform.elements
  const end=start+o.geometry.attributes.position.count
  if(detail)surface(o,out,start,end)
  const a=normals&&normalMatrix.getNormalMatrix(transform).elements
  const c=o.material.color
  for(let j=start*3;j<end*3;j+=3){
   const x=points[j],y=points[j+1],z=points[j+2]
   points[j]=m[0]*x+m[4]*y+m[8]*z+m[12]
   points[j+1]=m[1]*x+m[5]*y+m[9]*z+m[13]
   points[j+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
   if(a){
    const u=normals[j],v=normals[j+1],w=normals[j+2]
    const i=a[0]*u+a[3]*v+a[6]*w,k=a[1]*u+a[4]*v+a[7]*w,l=a[2]*u+a[5]*v+a[8]*w
    const r=1/(Math.sqrt(i*i+k*k+l*l)||1)
    normals[j]=i*r;normals[j+1]=k*r;normals[j+2]=l*r
   }
   if(color){color[j]=c.r;color[j+1]=c.g;color[j+2]=c.b}
  }
  start=end
 }
 return out
}
