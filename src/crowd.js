import * as T from 'three'

// The procedural animation already drives one transform per joint. Bake rigid
// skin weights onto the unprinted parts once, so a pedestrian's limbs and face
// draw together. Leave the printed shirt and contact shadow on their own.
export function bindWalker(root,material){
 root.updateMatrixWorld(true)
 const inv=root.matrixWorld.clone().invert(),bones=[],pieces=[]
 let count=0
 root.traverse(part=>{
  if(!part.isMesh||part.material.map||part.material.transparent)return
  if(!bones.includes(part.parent))bones.push(part.parent)
  pieces.push(part)
  count+=part.geometry.attributes.position.count
 })
 const pos=new Float32Array(count*3),norm=new Float32Array(count*3),color=new Float32Array(count*3)
 const bone=new Uint8Array(count*4),weight=new Uint8Array(count*4),indices=[]
 const p=new T.Vector3(),n=new T.Vector3(),c=new T.Color()
 let k=0
 for(const part of pieces){
  const g=part.geometry,b=bones.indexOf(part.parent),attrs=g.attributes
  const m=inv.clone().multiply(part.matrixWorld),nm=new T.Matrix3().getNormalMatrix(m)
  if(g.index){
   for(let i=0;i<g.index.count;i++)indices.push(k+g.index.getX(i))
  }else for(let i=0;i<attrs.position.count;i++)indices.push(k+i)
  for(let i=0;i<attrs.position.count;i++,k++){
   p.fromBufferAttribute(attrs.position,i).applyMatrix4(m).toArray(pos,k*3)
   n.fromBufferAttribute(attrs.normal,i).applyNormalMatrix(nm).toArray(norm,k*3)
   c.copy(part.material.color)
   if(attrs.color)c.fromBufferAttribute(attrs.color,i).multiply(part.material.color)
   c.toArray(color,k*3)
   bone[k*4]=b;weight[k*4]=255
  }
  part.removeFromParent()
 }
 const g=new T.BufferGeometry()
 for(const [key,array] of [['position',pos],['normal',norm],['color',color]])g.setAttribute(key,new T.BufferAttribute(array,3))
 g.setAttribute('skinIndex',new T.BufferAttribute(bone,4))
 g.setAttribute('skinWeight',new T.BufferAttribute(weight,4,true))
 g.setIndex(indices)
 const surface=new T.SkinnedMesh(g,material)
 surface.castShadow=surface.receiveShadow=true
 surface.boundingSphere=new T.Sphere(new T.Vector3(0,.92,0),1.33)
 surface.bind(new T.Skeleton(bones),root.matrixWorld)
 root.add(surface)
}
