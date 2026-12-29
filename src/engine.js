import {applyDetailShader,implicitFinish} from './detail.js'
import {renderScale} from './texels.js'
import {appearance} from './identity.js'
import {hairTones} from './groom.js'
import {person} from './people.js'
import {detailAtCamera,releaseDetail} from './human-detail.js'
import {bindWalker} from './crowd.js'
import {FrameBudget} from './frame-budget.js'
import {primeMaterials} from './first-draw.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {elements,joinMeshes} from './rigid-geometry.js'
import {clamp} from './data.js'
import {lightingEnvironment,finish} from './surfaces.js'
import {leafShadows,surfaceWeather} from './weather-surfaces.js'
import {installDayShadows} from './day-shadows.js'
import {Optics,Scaler} from './optics.js'
import {jersey} from './kit.js'
export {finish}
import turf from '../maps/turf.jpg'
import city from '../maps/city.jpg'
import court from '../maps/court.jpg'
const pics={turf,city,court}
export {T}
export const PI=Math.PI, tau=PI*2, {sin,cos,abs,max,min,sqrt,hypot}=Math
export const random=i=>{let v=sin(i*17.31+12.82)*6522;return v-Math.floor(v)}
export const ease=(a,b,s,dt)=>a+(b-a)*(1-Math.exp(-s*dt))
export const arc=(a,b)=>Math.atan2(sin(b-a),cos(b-a))
export let renderer,scene,cam
let materials={},shapes={},textures={},loader=new T.TextureLoader(),optics
export let quality=1
const budget=new FrameBudget()
let scale=1,shadowTime=0
const lastView=new T.Vector3(),lastRotation=new T.Quaternion()
const axis=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3()
// Translate both ends of the light ray. Only whole shadow texels move
// across stationary geometry, including during diagonal camera tracking.
export function aimSun({sun,offset},point){
 const target=sun.target.position.copy(point)
 if(quality){
  const step=2*sun.shadow.camera.right/sun.shadow.mapSize.x
  axis.copy(offset).normalize()
  right.crossVectors(sun.up,axis).normalize()
  up.crossVectors(axis,right)
  const x=right.dot(target),y=up.dot(target)
  target.addScaledVector(right,Math.round(x/step)*step-x)
  target.addScaledVector(up,Math.round(y/step)*step-y)
 }
 sun.position.copy(target).add(offset)
}
// Draw nearby opaque surfaces first, grouping by material within each
// depth band. This rejects hidden fragments before evaluating lights.
function frontToBack(a,b){
 return a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||
  Math.floor(240*a.z)-Math.floor(240*b.z)||a.material.id-b.material.id||a.z-b.z||a.id-b.id
}
export function draw(ms,adaptive=true){
 if(ms!=null){
  scale=budget.sample(ms,adaptive)
  const counter=document.getElementById('fps')
  if(!counter.hidden){
   const label=(budget.fps?Math.round(budget.fps):'…')+' FPS · %'+Math.round(scale*100)
   if(counter.textContent!==label)counter.textContent=label
  }
 }
 if(quality){
  // Limit the extra directional pass during sustained GPU load. Redraw
  // immediately on camera cuts and on any manually requested still.
  const shadow=renderer.shadowMap
  // In town the sun covers many streets at once. Reuse the depth texture
  // briefly on very fast frames. Still render a fresh one for turns and cuts.
  shadow.autoUpdate=ms==null||scale===1&&scene.userData.stadium
  const still=cam.position.distanceToSquared(lastView)<.0001&&Math.abs(cam.quaternion.dot(lastRotation))>.99999
  const interval=scale<=.75?72:scale<=.8?48:still&&!scene.userData.stadium?43:scale<1?32:20
  if(!shadow.autoUpdate&&(!shadowTime||ms-shadowTime>=interval||cam.position.distanceToSquared(lastView)>.36||Math.abs(cam.quaternion.dot(lastRotation))<.9986)){
   shadow.needsUpdate=true;shadowTime=ms;lastView.copy(cam.position);lastRotation.copy(cam.quaternion)
  }
 }
 const resolution=ms==null?1:scale
 renderScale(resolution)
 detailAtCamera(scene,cam,quality)
 if(scene.userData.arriving){
  scene.userData.arriving=false
  if(quality&&!scene.userData.leafDepth)scene.userData.leafDepth=leafShadows(scene)
  // Issue shader links together before the first draw asks for uniforms.
  // Include the reverse view and interiors to avoid pauses on a turn.
  if(renderer.extensions.has('KHR_parallel_shader_compile'))prepareModels(scene)
 }
 if(quality)scene.userData.horizon?.draw(renderer,cam.position,scene.userData.daylight)
 if(quality)scene.userData.district?.draw(renderer,cam.position,scene.userData.daylight)
 if(quality)scene.userData.water?.draw(renderer,cam,quality,resolution,ms)
 if(quality)scene.userData.polish?.draw(renderer,cam,quality,resolution,ms)
 scene.userData.gymGlass?.draw(renderer,cam,quality,resolution,ms)
 if(quality)scene.userData.window?.draw(renderer,cam,quality,resolution,ms)
 optics.draw(renderer,scene,cam,resolution)
}
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
// Keep one outdoor scene during a visit to a small interior. A room and
// the street can share model geometry and maps. Disposing the room must
// never evict the street's buffers while the player is inside.
let exterior
export function keepExterior(){
 if(!scene?.userData.town||exterior||navigator.deviceMemory<6||
   renderer.getContext().isContextLost())return false
 const shared=new WeakSet()
 scene.traverse(o=>{
  for(const item of [o.geometry,o.material,o.material?.map,o.material?.bumpMap,o.skeleton])if(item)shared.add(item)
 })
 exterior={scene,cam,quality,materials,shapes,shared}
 scene=cam=null
 return true
}
export function dropExterior(){
 if(!exterior)return
 const old=exterior.scene
 exterior=null
 disposeLevel(old)
}
export function disposeLevel(level){
 releaseDetail(level)
 level.userData.cleanup?.()
 for(const key of ['horizon','evening','leafDepth','water','polish','window','gymGlass'])level.userData[key]?.dispose()
 const done=new Set()
 const dispose=item=>{
  if(!item||done.has(item)||exterior?.shared.has(item))return
  item.dispose();done.add(item)
 }
 level.traverse(o=>{
  if(o.shadow)dispose(o.shadow)
  if(o.isInstancedMesh)dispose(o)
  if(o.isSkinnedMesh)dispose(o.skeleton)
  dispose(o.geometry)
  if(o.material&&!done.has(o.material)){
   for(const map of [o.material.map,o.material.bumpMap])if(map&&!map.userData.keep)dispose(map)
   dispose(o.material)
  }
 })
}
export function setup(q=1,returning=false){
 quality=q
 budget.reset();budget.level=0;scale=1
 if(!renderer){
  installDayShadows()
  renderer=new T.WebGLRenderer({canvas:document.querySelector('#view'),alpha:false,antialias:true,powerPreference:'high-performance'})
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.setOpaqueSort(frontToBack)
  renderer.shadowMap.type=T.PCFSoftShadowMap
  window.addEventListener('resize',resize)
 }
 renderer.shadowMap.enabled=q!==0
 shadowTime=0
 if(optics&&optics.q!==q){optics.dispose();optics=null}
 if(!optics)optics=q?new Optics(renderer,q):new Scaler(renderer)
 if(scene)disposeLevel(scene)
 if(returning&&exterior?.quality===q&&!renderer.getContext().isContextLost()){
  scene=exterior.scene;cam=exterior.cam
  materials=exterior.materials;shapes=exterior.shapes
  exterior=null
  resize()
  return true
 }
 if(returning||exterior&&exterior.quality!==q)dropExterior()
 materials={};shapes={}
 scene=new T.Scene()
 lightingEnvironment(renderer,scene,q)
 cam=new T.PerspectiveCamera(58,1,.05,370);resize()
}
// Once per new district, let the graphics driver finish linking in the
// background. The same first-draw pass and full shader checks still run.
export async function prepareTown(progress){
 const level=scene
 if(!level.userData.arriving||!(level.userData.town||level.userData.arena))return
 await progress('lights')
 if(!renderer.extensions.has('KHR_parallel_shader_compile'))return
 renderScale(1)
 detailAtCamera(level,cam,quality)
 if(quality&&!level.userData.leafDepth)level.userData.leafDepth=leafShadows(level)
 const previous=renderer.getRenderTarget()
 let linking
 try{
  renderer.setRenderTarget(optics.color)
  linking=renderer.compileAsync(level,cam,level)
 }finally{renderer.setRenderTarget(previous)}
 await linking
 if(scene!==level||renderer.getContext().isContextLost())return
 await progress('finish')
 const target=renderer.getRenderTarget()
 try{
  renderer.setRenderTarget(optics.color)
  primeMaterials(renderer,level,cam,level)
  level.userData.arriving=false
 }finally{renderer.setRenderTarget(target)}
}
// The target must match the colour space of the main pass. Late arriving
// vehicles use a temporary traversal list without reparenting any meshes.
export function prepareModels(level,models){
 if(level!==scene||!renderer||renderer.getContext().isContextLost())return
 // Vehicles loaded during a phased build will join the full scene pass.
 if(models&&level.userData.arriving&&!level.userData.evening)return
 const pending=models?new T.Group():scene,previous=renderer.getRenderTarget()
 if(models){
  pending.children.push(...models)
  level.userData.evening?.add(pending)
 }
 try{
  renderer.setRenderTarget(optics.color)
  renderer.compile(pending,cam,scene)
  if(models||level.userData.district||!quality&&level.userData.evening)primeMaterials(renderer,level,cam,pending)
 }finally{renderer.setRenderTarget(previous)}
}
export function resize(){
 if(!renderer||!cam)return
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 const density=min(devicePixelRatio,quality===2?2:1.3,(quality===2?2560:quality===1?1800:1040)/innerWidth)
 renderer.setPixelRatio(density)
 renderer.setSize(innerWidth,innerHeight,false)
}
export function light(indoor=false,field=false){
 scene.userData.stadium=field
 const hemi=new T.HemisphereLight(field?0xcfe6ff:0xfff8ef,field?0x87a589:0xb5aa9c,field?1.94:1.64)
 const sun=new T.DirectionalLight(field?0xd9eeff:0xffe2bd,field?2.32:2.1)
 scene.add(hemi,sun,sun.target)
 sun.castShadow=true
 scene.userData.keyShadow=sun.shadow
 const span=indoor?10:field?61:quality===1?16:20
 Object.assign(sun.shadow.camera,{left:-span,right:span,bottom:-span,top:span,near:1,far:field?165:indoor?62:96})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.setScalar(quality===2?4096:2048)
 sun.shadow.bias=field?-.000063:-.000072;sun.shadow.normalBias=field?.026:indoor?.004:.009
 const offset=field?V(-34,66,-31):indoor?V(12,10,-36):V(25,18,22)
 sun.position.copy(offset)
 return {hemi,sun,offset}
}
export function group(parent=scene,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
export function mat(c,rough=.82,metal=0){
 if(c?.isMaterial)return c
 if(rough===.82&&metal===0)return finish(implicitFinish(c),c)
 const key=(c?.isColor?c.getHex():c)+'/'+rough+'/'+metal
 return materials[key]??=(quality?new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal}):new T.MeshLambertMaterial({color:c}))
}
export const flat=(c,power=1)=>materials['lit'+c+power]??=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(power),side:T.DoubleSide})
export function mesh(p,geo,m,x,y,z,shadow=true){
 const o=new T.Mesh(geo,mat(m));o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;p.add(o);return o
}
export function box(p,w,h,d,x,y,z,c,r=0){
 if(r){
  const key=[w,h,d,r].join('/')
  return mesh(p,shapes[key]??=new RoundedBoxGeometry(w,h,d,1,r),c,x,y,z)
 }
 const o=mesh(p,shapes.cube??=new T.BoxGeometry(),c,x,y,z)
 o.scale.set(w,h,d);return o
}
export function cyl(p,a,b,h,x,y,z,c,n=12){
 const id='c'+[n,a,b,h]
 return mesh(p,shapes[id]??=new T.CylinderGeometry(a,b,h,n),c,x,y,z)
}
export function ell(p,w,h,d,x,y,z,c,n=12){
 const o=mesh(p,shapes['s'+n]??=new T.SphereGeometry(1,n,max(5,n*.64|0)),c,x,y,z)
 o.scale.set(w,h,d);return o
}
export function beam(p,from,to,r,c,n=8){
 const a=V(...from),b=V(...to),m=b.clone().add(a).multiplyScalar(.5)
 const o=cyl(p,r,r,a.distanceTo(b),m.x,m.y,m.z,c,n)
 o.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());return o
}
export function poster(p,w,h,x,y,z,m,ry=0){
 const o=mesh(p,shapes.plane??=new T.PlaneGeometry(),m,x,y,z,false)
 o.scale.set(w,h,1);o.rotation.y=ry;return o
}
export const floor=(p,w,d,x,y,z,m)=>{
 const o=poster(p,w,d,x,y,z,m);o.rotation.x=-PI/2
 if(w>=1&&d>=1&&!o.material.transparent)scene?.userData.walkingFloors?.plane(o)
 return o
}
export function tex(name,u=1,v=1,lit=false,tint=0xffffff){
 const key=name+[u,v,lit,tint]
 if(materials[key])return materials[key]
 const pic=textures[name+u+':'+v]??=loader.load(pics[name])
 pic.userData.keep=true;pic.colorSpace=T.SRGBColorSpace;pic.anisotropy=6
 pic.wrapS=pic.wrapT=T.RepeatWrapping;pic.repeat.set(u,v)
 const M=lit?T.MeshBasicMaterial:quality?T.MeshStandardMaterial:T.MeshLambertMaterial
 return materials[key]=new M({color:tint,map:pic,side:T.DoubleSide})
}
export function canvasMat(w,h,paint,lit=true,transparent=false){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const M=lit?T.MeshBasicMaterial:T.MeshStandardMaterial
 return new M({map,transparent,depthWrite:!transparent,side:T.DoubleSide})
}
export function label(p,text,w,h,x,y,z,bg='#101a27',color='#ffffff',angle=0){
 const key='sign'+text+w+h+bg+color
 // Fit the type to the physical plaque. A small house number or vehicle
 // plate should not allocate the same canvas as a storefront fascia.
 const density=quality===2?1072:quality?733:563
 const pixels=min(1024,max(224,32*Math.ceil(max(w*density,String(text).length*41)/32)))
 const m=materials[key]??=canvasMat(pixels,max(48,pixels*h/w|0),(q,a,b)=>{
   if(bg){q.fillStyle=bg;q.fillRect(0,0,a,b)}
   q.font='900 '+Math.floor(b*.65)+'px Arial';q.textAlign='center';q.textBaseline='middle';q.fillStyle=color;q.fillText(text,a*.5,b*.54,a*.92)
 },true,!bg)
 return poster(p,w,h,x,y,z,m,angle)
}
export function blob(p,x,y,z,w,d,alpha=.5){
 const m=materials['blob'+alpha]??=canvasMat(64,64,q=>{
  const g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(6,8,12,'+alpha+')');g.addColorStop(1,'rgba(6,8,12,0)')
  q.fillStyle=g;q.fillRect(0,0,64,64)
 },true,true)
 // A flat contact shadow never needs separate front/back transparency passes.
 m.forceSinglePass=true
 return floor(p,w,d,x,y,z,m)
}
export function glow(p,x,y,z,w,h,color,alpha=.45){
 const key='glow'+color+alpha
 if(!materials[key]){
  const m=canvasMat(128,128,q=>{
   const g=q.createRadialGradient(64,64,0,64,64,64)
   g.addColorStop(0,'white');g.addColorStop(.147,'#ffffff60')
   g.addColorStop(.369,'#ffffff29');g.addColorStop(.687,'#ffffff0c');g.addColorStop(1,'#ffffff00')
   q.fillStyle=g;q.fillRect(0,0,128,128)
  })
  materials[key]=new T.SpriteMaterial({map:m.map,blending:T.AdditiveBlending,transparent:true,opacity:alpha,color,depthWrite:false})
 }
 const s=new T.Sprite(materials[key]);s.scale.set(w,h,1);s.position.set(x,y,z);p.add(s);return s
}
// A strand of lantern halos is one instanced billboard draw. Keep the
// centres in local space and apply the corner offsets in camera space.
export function lightString(p,points){
 if(!materials.lanterns){
  const sample=glow(p,0,0,0,1,1,'#ffb05b',.41)
  sample.removeFromParent()
  const m=materials.lanterns=new T.MeshBasicMaterial({
   color:sample.material.color,map:sample.material.map,transparent:true,opacity:.41,
   depthWrite:false,blending:T.AdditiveBlending
  })
  m.onBeforeCompile=shader=>{
   shader.uniforms.weather=surfaceWeather
   shader.fragmentShader='uniform vec4 weather;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    diffuseColor.a*=1.-.979*smoothstep(.231,.871,weather.w);
   `)
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
    vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    mvPosition.xy+=position.xy;
    gl_Position=projectionMatrix*mvPosition;
   `)
  }
 }
 const strand=new T.InstancedMesh(shapes.bulb??=new T.PlaneGeometry(.73,.75),materials.lanterns,points.length)
 const pose=new T.Matrix4()
 points.forEach(([x,y,z],i)=>strand.setMatrixAt(i,pose.makeTranslation(x,y,z)))
 p.add(strand)
}

// Only for immobile furnishings. Their parent is still hidden as one room.
export function combineInterior(room){
 const byMaterial=new Map()
 room.updateWorldMatrix(true,true)
 const inv=room.matrixWorld.clone().invert()
 room.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||o.children.length)return
  if(o.material.transparent&&!o.material.isMeshBasicMaterial)return
  const key=[o.material.id,o.castShadow,o.receiveShadow,...Object.keys(o.geometry.attributes)].join(':')
  if(!byMaterial.has(key))byMaterial.set(key,[])
  byMaterial.get(key).push(o)
 })
 for(const list of byMaterial.values()){
  if(list.length<2)continue
  const first=list[0]
  const profile=first.material.userData.profile&&!first.geometry.attributes.surfaceProps
  const merged=joinMeshes(list,{inverse:inv,detail:!!profile})
  let m=first.material
  if(profile){
   const key='interior:'+m.id
   if(!materials[key]){
    materials[key]=m.clone()
    applyDetailShader(materials[key],true)
   }
   m=materials[key]
  }
  const combined=mesh(room,merged,m,0,0,0,first.castShadow)
  combined.receiveShadow=first.receiveShadow
  for(const part of list)part.removeFromParent()
 }
}
// Keep the structural parts first in large, static batches. A distant
// draw can stop at a primitive boundary. The close draw and its shadow
// still use every triangle, with no second copy of the vertex attributes.
const extent=new T.Vector3()
function partitionTrim(list){
 if(!scene?.userData.walkingFloors||list.length<5)return
 let count=0
 for(const o of list)count+=elements(o.geometry)
 if(count<1200)return
 const trim=[]
 let first=0,vertices=0
 for(let j=0;j<list.length;j++){
  const o=list[j],shape=o.geometry
  if(!shape.boundingBox)shape.computeBoundingBox()
  shape.boundingBox.getSize(extent).multiply(o.scale)
  const x=abs(extent.x),y=abs(extent.y),z=abs(extent.z)
  const length=max(x,y,z),width=x+y+z-length-min(x,y,z)
  if(length<.177||width<.071&&length<.452){
   trim.push(o)
  }else{
   list[first++]=o
   vertices+=elements(shape)
  }
 }
 for(const o of trim)list[first++]=o
 if(vertices<count*.903)return vertices
}

// Batch rigid parts by surface type, keeping per-vertex color.
export function batch(p,recurse=false){
 if(recurse)for(const o of p.children.slice())if(o.isGroup)batch(o,true)
 const groups={}
 for(const o of p.children){
  if(!o.isMesh||o.isInstancedMesh||o.material.vertexColors||o.material.transparent)continue
  const m=o.material
  if(!m.userData.surface&&(m.onBeforeCompile!==T.Material.prototype.onBeforeCompile||m.map||m.normalMap||m.isShaderMaterial))continue
  const surface=m.userData.surface||['solid',m.roughness,m.metalness].join(':')
  const k=m.isMeshBasicMaterial?'unlit':[surface,o.castShadow,o.receiveShadow,m.side].join(':')
  ;(groups[k]??=[]).push(o)
 }
 for(const [key,list] of Object.entries(groups)){
  if(list.length<2)continue
  const first=list[0]
  for(const o of list){o.updateMatrix();p.remove(o)}
  const structural=partitionTrim(list)
  const id='batched:'+key
  if(!materials[id]){
   const m=first.material.clone()
   m.onBeforeCompile=first.material.onBeforeCompile
   m.customProgramCacheKey=first.material.customProgramCacheKey
   if(m.userData.profile)applyDetailShader(m,true)
   m.color.set(0xffffff);m.vertexColors=true;materials[id]=m
  }
  const merged=mesh(p,joinMeshes(list,{tint:true}),materials[id],0,0,0,key!=='unlit'&&first.castShadow)
  merged.receiveShadow=first.receiveShadow
  if(structural!=null)merged.geometry.userData.structural=structural
 }
}
// Elliptical cross-sections form the tapered limbs, cheekbones and clothing.
function loft(parent,rows,c,n=12){
 const verts=[],idx=[],uv=[]
 rows.forEach(([y,w,d,z=0,x=0],i)=>{
  for(let j=0;j<=n;j++){
   const a=tau*j/n
   verts.push(x+sin(a)*w,y,z+cos(a)*d);uv.push(j/n,i/(rows.length-1))
   if(i&&j){const v=i*(n+1)+j;idx.push(v-n-2,v-n-1,v,v-n-2,v,v-1)}
  }
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return mesh(parent,g,c,0,0,0)
}
export const skins=['#e4b491','#bc805c','#864c32','#5a3326']
export function human(parent,config={}){
 const loaded=person(parent,config)
 if(loaded){
  loaded.shade=blob(loaded.root,0,.018,0,1.29,.91,.61)
  // Teams can join practice after the town's materials were bound.
  scene.userData.evening?.add(loaded.root)
  return loaded
 }
 const {shirt='#142338',trim='#c3f539',num=10,skin=1,hair=0,street=false,name='',boots='#e9ecde'}=config
 const identity=appearance(config)
 const derm=skins[skin]||skins[1],shorts=street?'#202834':shirt,black='#101115'
 const root=group(parent),hips=group(root,0,.96,0),body=group(hips),head=group(body,0,.642,.026)
 const arms=[],legs=[],fore=[],calves=[]
 const shade=blob(root,0,.018,0,1.29,.91,.61)
 jersey(body,shirt,trim,name,num,street,quality)
 const cloth=finish('canvas',shorts,1.8,1.7)
 const sleeve=finish('canvas',shirt,1,1)
 cyl(body,.061,.069,.146,0,.529,.013,derm)
 cyl(body,.086,.095,.027,0,.503,0,trim)
 ell(hips,.182,.124,.119,0,-.019,-.006,shorts)
 cyl(body,.084,.092,.013,0,.514,0,shirt,24)
 cyl(body,.092,.097,.008,0,.487,0,'#1e2839',24)
 for(const s of [-1,1]){
  beam(body,[.068*s,.485,-.058],[.212*s,.446,-.04],.012,trim)
  beam(body,[.078*s,.491,-.041],[.224*s,.453,-.026],.004,'#f8f2cc')
 }
 const hairColor=hairTones[hair]??hairTones[0]
 head.scale.set(1+.08*identity.width,1+.08*identity.chin,1+.06*identity.temple)
 if(config.longHair){
  ell(head,.103,.132,.079,0,-.017,-.063,hairColor,14)
  ell(head,.05,.154,.045,.008,-.094,-.149,hairColor,10).rotation.x=.26
  ell(head,.043,.052,.043,0,.022,-.146,hairColor,10)
  body.scale.x=.91;root.scale.setScalar(.955)
 }
 loft(head,[[-.105,.032+.008*identity.jaw,.042,.038],[-.081,.067+.01*identity.jaw,.077,.018],[-.04,.083+.006*identity.cheek,.094],[.005,.091,.104,-.003],[.06,.089,.104,-.009],[.108,.067,.081,-.012],[.132,.005,.013,-.01]],derm,16)
 ell(head,.096,hair===2?.078:.092,.114,0,.065,-.012,hairColor,18)
 ell(head,.091,.097,.068,0,.034,-.052,hairColor,18)
 if(name&&quality){
  const fleece=new T.Color(hairColor)
  for(let i=0;i<162;i++){
   const a=PI*(.48+1.04*random(i+40)),h=random(i+71)
   const r=.091*Math.sqrt(1-(h-.25)**2)
   const shade=fleece.clone().multiplyScalar(.65+random(i+777)*1.45)
   const tuft=ell(head,.012+h*.007,.02,.012,sin(a)*r,-.032+h*.158,cos(a)*r*1.08-.02,shade,6)
   tuft.rotation.x=-.26-.49*random(i+13);tuft.rotation.z=sin(a)*.73
  }
 }
 ell(head,.015+.004*identity.nose,.03,.018+.005*identity.bridge,0,-.01,.101,derm)
 ell(head,.027+.005*identity.lip,.004,.006,0,-.057,.094,'#7f493a')
 if(hair!==2)for(let j=0;j<(street?26:10);j++){
  const a=tau*random(j+12),r=random(j)*.065
  ell(head,.038,.029+random(j+8)*.017,.044,sin(a)*r,.119-r*.46,cos(a)*r+.014,hairColor,7)
 }
 for(const s of [-1,1]){
  ell(head,.015,.026,.019,s*.088,-.009,-.009,derm,8)
  const eye=s*(.038+.005*identity.eyes)
  ell(head,.017,.0055,.005,eye,.002,.091,'#ccaa91',9)
  ell(head,.0075,.006,.004,eye,.003,.094,identity.iris,9)
  ell(head,.009,.016,.009,s*.092,-.009,-.012,'#9b634c',7)
  ell(head,.02,.004,.007,eye,.018+.004*identity.brow,.092,hairColor,7).rotation.z=s*.21*identity.tilt
  const arm=group(body,s*.199,.421,0),elbow=group(arm,s*.012,-.293,0);arms.push(arm);fore.push(elbow)
  loft(arm,[[-.315,.042,.044],[-.23,.046,.052],[-.12,.059,.064],[.012,.056,.06]],derm)
  loft(arm,[[-.174,.068,.068],[-.149,.074,.071],[-.131,.068,.07],[-.052,.078,.082],[.013,.069,.068],[.048,.032,.028]],sleeve)
  cyl(arm,.071,.071,.013,0,-.166,0,trim)
  cyl(arm,.074,.073,.004,0,-.145,0,trim)
  loft(elbow,[[-.266,.026,.029],[-.169,.034,.04],[-.061,.046,.051],[.02,.037,.042]],derm)
  ell(elbow,.034,.071,.042,0,-.295,.006,derm,8)
  ell(elbow,.016,.039,.016,-s*.024,-.275,.035,derm,7)
  if(name)for(let finger=0;finger<4;finger++){
    ell(elbow,.011,.041-.004*abs(finger-1.4),.01,s*.002,-.339,.033-finger*.017,derm,7).rotation.z=-s*.08
  }
  const leg=group(hips,s*.092,-.034,0),knee=group(leg,0,-.422,0);legs.push(leg);calves.push(knee)
  loft(leg,[[-.457,.051,.058],[-.38,.059,.063],[-.226,.079,.089],[-.1,.089,.102],[.01,.08,.08]],street?shorts:derm)
  loft(leg,street?[[-.463,.062,.068],[-.33,.076,.081],[-.297,.073,.088],[-.234,.085,.099],[-.16,.092,.104],[-.088,.094,.119],[.035,.089,.111]]:[[-.263,.089,.104],[-.16,.101,.12],[-.05,.099,.119],[.046,.082,.106]],cloth)
  if(street){
   beam(leg,[s*.094,-.089,-.046],[s*.058,-.406,-.033],.005,'#7e8ca3')
   beam(knee,[s*.056,-.03,-.03],[s*.04,-.342,-.024],.004,'#75809a')
   loft(knee,[[-.405,.043,.046],[-.359,.044,.057],[-.344,.051,.057],[-.26,.051,.062],[-.147,.068,.077,-.018],[-.1,.061,.076],[.02,.063,.068]],cloth)
   cyl(elbow,.036,.032,.04,0,-.233,0,s===1?trim:'#202228')
   ell(arm,.073,.071,.079,0,-.022,0,sleeve)
  }
  if(!street)box(leg,.013,.211,.03,s*.092,-.14,0,trim)
  loft(knee,[[-.431,.035,.042],[-.295,.041,.053,-.008],[-.165,.057,.071,-.018],[-.084,.056,.067,-.013],[.031,.049,.059]],street?shorts:derm)
  if(!street){
    loft(knee,[[-.429,.042,.049],[-.29,.043,.056,-.008],[-.15,.06,.074,-.019],[-.082,.06,.069,-.012]],shirt)
    cyl(knee,.062,.062,.02,0,-.097,-.011,trim)
  }
  ell(knee,.056,.057,.14,0,-.424,.061,boots)
  ell(knee,.058,.018,.143,0,-.461,.063,street?'#eeeeed':black)
  box(knee,.116,.013,.043,0,-.419,.073,street?'#797979':trim)
  if(name){
   for(let j=0;j<4;j++)beam(knee,[-.034,-.371,.038+j*.023],[.034,-.371,.054+j*.023],.004,'#d0ccc2',5)
   box(knee,.094,.03,.03,0,-.424,-.063,shirt,.01)
   for(let t=0;t<3;t++)box(knee,.014,.014,.037,s*.051,-.422,.017+.042*t,shirt,.005).rotation.z=s*.33
  }
  leg.rotation.z=s*.04;arm.rotation.z=s*.12
 }
 cyl(body,.036,.036,.009,-.086,.383,.121,trim,16).rotation.x=PI*.5
 box(body,.042,.009,.008,.086,.388,.123,trim)
 if(street&&!name){
  const fabric=materials.crowd??=(quality?new T.MeshStandardMaterial({roughness:.81,vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}))
  bindWalker(root,fabric)
 }else batch(root,true)
 scene.userData.evening?.add(root)
 let phase=0,step=0
 return {root,body,head,identity,animate(dt,speed=0,kick=0,pose='',clock=0){
  step=ease(step,min(1,speed/1.3),16,dt)
  const race=clamp((speed-2)/4,0,1)
  phase+=dt*step*(6+race*7)
  const wave=sin(phase)*step,breath=sin(clock*2.7)*.006
  hips.position.y=.963+abs(wave)*.041+breath
  body.rotation.x=.025+step*.08+race*.17;body.rotation.y=-wave*.16
  head.rotation.y=-body.rotation.y*.55+.061*sin(clock*1.59)
  head.rotation.x=-body.rotation.x*.8
  legs.forEach((leg,i)=>{
    const s=i?1:-1
    leg.rotation.x=wave*s*(.43+race*.39)-step*.17-.042
    calves[i].rotation.x=.084+step*.21+max(0,cos(phase)*s)*step*(.62+race*.64)
    arms[i].rotation.x=-s*wave*(.36+race*.47)+race*.37
    arms[i].rotation.z=s*(.135+.055*step+.009*sin(clock*1.9))
    leg.rotation.y=s*(.11-.084*step)
    fore[i].rotation.x=-.16-step*(.36+race*.96)
    if(pose==='cheer'){arms[i].rotation.z=s*(2.3+.2*sin(clock*9));fore[i].rotation.x=-.45}
    if(pose==='dive'){arms[i].rotation.z=s*2.75}
    if(pose==='jump'){arms[i].rotation.z=s*1.23;legs[i].rotation.x=-.31-s*.37;calves[i].rotation.x=1.14}
    if(pose==='sit'){hips.position.y=.584;legs[i].rotation.x=-1.51;calves[i].rotation.x=1.54;fore[i].rotation.x=-1.12}
    if(pose==='swim'){
      arms[i].rotation.x=clock+i*PI;arms[i].rotation.z=s*.51
      fore[i].rotation.x=-.45;legs[i].rotation.x=s*sin(clock*3)*.22;calves[i].rotation.x=.26
      head.rotation.x=-.64
    }
    if(pose==='pedal'||pose==='ride'){
      hips.position.y=1.006+.012*sin(clock*12)
      body.rotation.x=.69;head.rotation.x=-.56
      const phase=(pose==='ride'?clock:clock*6)+i*PI
      const down=hips.position.y-.517+.158*cos(phase),forward=.344-.158*sin(phase)
      const knee=Math.acos(clamp(hypot(down,forward)/.844,-1,1))
      leg.rotation.x=-Math.atan2(forward,down)-knee
      calves[i].rotation.x=knee*2
      arms[i].rotation.x=-1.04;fore[i].rotation.x=-1.78
    }
  })
  if(kick>0){legs[1].rotation.x=sin(kick*PI*2)*1.14;calves[1].rotation.x=max(.09,kick*1.1);arms[0].rotation.z=-.84}
  if(pose==='drink'||pose==='eat'){arms[1].rotation.x=-.83;fore[1].rotation.x=-2.21;head.rotation.x=-.21}
  if(pose==='lift'){hips.position.y-=.31*abs(sin(clock*3));for(const i of [0,1]){arms[i].rotation.x=-1.3;fore[i].rotation.x=-1;legs[i].rotation.x=-1.13*abs(sin(clock*3));calves[i].rotation.x=2*abs(sin(clock*3))}}
 },hand:fore[1],shade}
}
