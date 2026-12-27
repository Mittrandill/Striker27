import * as T from 'three'

// ANGLE may defer the final native shader until a draw uses its vertex
// layout and target format. An isolated pass prevents that pause when
// a different model first enters the street. Three r170 exposes the
// linked program on the material just after renderer.compile().
const prepared=new WeakSet()
export function primeMaterials(renderer,scene,camera,branch){
 const picks=new Map()
 branch.traverse(o=>{
  const m=o.material
  if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!m?.isMaterial||o.geometry.morphAttributes.position)return
  const lit=m.isMeshStandardMaterial||m.isMeshLambertMaterial
  if(branch===scene){
   if(!m.userData.prewarm&&!(lit&&m.map?.isCanvasTexture))return
  }else if(!lit)return
  const program=renderer.properties.get(m).currentProgram
  if(!program||prepared.has(program))return
  const old=picks.get(program)
  if(!old||o.geometry.attributes.position.count<old.geometry.attributes.position.count)picks.set(program,o)
 })
 if(!picks.size)return
 const sample=new T.Scene()
 sample.environment=scene.environment
 sample.fog=scene.fog
 sample.matrixWorldAutoUpdate=false
 // Reuse the light count and shadow defines. Never move live objects,
 // run their visibility callbacks or clear a cached street shadow map.
 scene.traverseVisible(o=>{
  if(o.isLight&&o.layers.test(camera.layers))sample.children.push(o)
 })
 for(const o of picks.values()){
  const mesh=new T.Mesh(o.geometry,o.material)
  mesh.frustumCulled=false
  sample.add(mesh)
 }
 const previous=renderer.getRenderTarget()
 const target=new T.WebGLRenderTarget(4,4,{
  type:previous?.texture.type??T.UnsignedByteType,
  colorSpace:previous?.texture.colorSpace??T.NoColorSpace
 })
 const shadows=renderer.shadowMap,{autoUpdate,needsUpdate}=shadows
 try{
  shadows.autoUpdate=shadows.needsUpdate=false
  renderer.setRenderTarget(target)
  renderer.render(sample,camera)
  for(const key of picks.keys())prepared.add(key)
 }finally{
  shadows.autoUpdate=autoUpdate
  shadows.needsUpdate=needsUpdate
  renderer.setRenderTarget(previous)
  target.dispose()
 }
}
