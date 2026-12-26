import * as T from 'three'
import {district} from './lots.js'
import {merchants,localPoint} from './shops.js'

// Only solid walls. Doors, glazing, fences, open porches and roof slopes
// deliberately don't block the view. Each plane uses world X or Z as depth.
function barriers(sites){
 const planes=[]
 function add(x,z,across,span,h){
  planes.push({across,depth:across?z:x,centre:across?x:z,half:span*.5-.047,height:h-.04})
 }
 for(const [id,,x,z] of sites){
  if(id==='home')continue
  add(x,z-7.5,true,13.89,3.98)
  for(const s of [-1,1])add(x+6.9*s,z-3.74,false,7.26,3.96)
 }
 for(const shop of merchants){
  add(...localPoint(shop,0,-shop.depth+.09),!shop.angle,shop.width,3.85)
  for(const s of [-1,1])add(...localPoint(shop,s*(shop.width/2-.08),-shop.depth/2),!!shop.angle,shop.depth-.18,3.88)
 }
 for(const {u,v,a,b,d,w,h} of district){
  const x=u-a*d/2,z=v-b*d/2
  for(const side of [-.5,.5]){
   add(x+a*d*side,z+b*d*side,!a,w,h)
   add(x+b*w*side,z-a*w*side,!!a,d,h)
  }
 }
 return planes
}

// At the camera, an opaque rectangle defines four side planes and a near
// plane. Test the extremal corner against each. Keep all partial overlaps.
function hidden(min,max,camera,planes){
 for(let i=0;i<planes.length;i++){
  const p=planes[i],across=p.across
  const start=(across?min.z:min.x)-p.origin,end=(across?max.z:max.x)-p.origin
  const near=p.forward?start:-end
  if(near<=p.distance)continue
  const far=p.forward?end:-start
  if((across?min.x:min.z)<p.side+p.left*(p.left>0?far:near))continue
  if((across?max.x:max.z)>p.side+p.right*(p.right>0?near:far))continue
  if(max.y-camera.y>p.rise*near||min.y-camera.y<p.drop*near)continue
  return true
 }
 return false
}
function prepare(planes,camera,active){
 active.length=0
 for(const p of planes){
  if(camera.y>=p.height||camera.y<0)continue
  p.origin=p.across?camera.z:camera.x
  p.side=p.across?camera.x:camera.z
  const dz=p.depth-p.origin,dx=p.centre-p.side,d=Math.abs(dz)
  if(d<.055||d>38||Math.abs(dx)>p.half+Math.min(36,d*2.9))continue
  p.forward=dz>0;p.distance=d
  p.left=(dx-p.half)/d;p.right=(dx+p.half)/d
  p.rise=(p.height-camera.y)/d;p.drop=-camera.y/d
  active.push(p)
 }
}

// A leaf's two halves have identical outlines with or without its raised
// midrib. At distance keep the outline, UVs, normals and vertex colours.
const silhouettes=new WeakMap()
function farLeaves(geo){
 if(silhouettes.has(geo))return silhouettes.get(geo)
 const far=new T.BufferGeometry(),index=[]
 for(const [key,attribute] of Object.entries(geo.attributes))far.setAttribute(key,attribute)
 for(let j=0;j<geo.attributes.position.count;j+=5)index.push(j,j+3,j+1,j+1,j+3,j+4)
 far.setIndex(index)
 far.boundingBox=geo.boundingBox;far.boundingSphere=geo.boundingSphere
 silhouettes.set(geo,far)
 return far
}

export function townVisibility(world,sites,quality){
 const staticParts=[],planes=barriers(sites),active=[]
 const occluders=[]
 world.throughWall=(eye,point)=>{
  prepare(planes,eye,occluders)
  return hidden(point,point,eye,occluders)
 }
 const frustum=new T.Frustum(),matrix=new T.Matrix4(),lastProjection=new T.Matrix4(),bounds=new T.Box3()
 const distance=quality===2?36:quality?25:16
 const size=new T.Vector3(),cutoff=quality===2?100:quality?62:34
 const shelfRange=quality===2?16:quality?10.5:7.8
 const blocks=new Set(world.town.blocks.map(({q})=>q))
 function record(node,block=null){
  if(blocks.has(node))block=node
  if(node.userData.moving||node===world.town.swing)return
  if(node.isMesh&&!node.isSkinnedMesh&&node.frustumCulled&&(!node.isInstancedMesh||node.geometry.userData.leaves||node.geometry.userData.distant)){
   const geo=node.geometry
   if(!geo.boundingBox)geo.computeBoundingBox()
   if(node.isInstancedMesh)node.computeBoundingBox()
   const box=(node.isInstancedMesh?node:geo).boundingBox.clone().applyMatrix4(node.matrixWorld)
   const leaves=geo.userData.leaves
   if(leaves)box.expandByScalar(.21)
   // Retain silhouettes and the nearby shadow casters. Only cull
   // small isolated trim and props below their useful screen size.
   const range=Math.max(quality?25:16,box.getSize(size).length()*cutoff)
   staticParts.push({node,block,box,range,geo,low:leaves?farLeaves(geo):geo.userData.distant})
  }
  node.matrixAutoUpdate=false;node.matrixWorldAutoUpdate=false
  for(const child of node.children)record(child,block)
 }
 for(const root of [world.town.root,world.static]){
  root.updateWorldMatrix(true,true)
  record(root)
 }
 const skipped=[]
 const scene=world.static.parent
 scene.userData.town=true
 scene.onAfterRender=()=>{
  for(const root of skipped)root.visible=true
  skipped.length=0
 }
 scene.userData.cleanup=()=>{
  const extra=new Set()
  for(const {node,geo,low} of staticParts)if(low){
   node.geometry=geo;extra.add(low)
  }
  for(const level of extra)level.dispose()
 }
 const ocean=scene.userData.water.planes.find(p=>!p.pool)
 const cars=[...world.streets.parked,...world.streets.traffic.map(t=>t.model)]
 function moving(root,cam,r,h){
  if(!root.visible)return
  const {x,z}=root.position
  bounds.min.set(x-r,-.12,z-r);bounds.max.set(x+r,h,z+r)
  if(quality&&bounds.distanceToPoint(cam)<18)return
  if(!frustum.intersectsBox(bounds)||hidden(bounds.min,bounds.max,cam,active)){root.visible=false;skipped.push(root)}
 }
 return (renderer,scene,camera)=>{
  if(!camera.layers.isEnabled(0))return
  const cam=camera.position
  matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  if(!lastProjection.equals(matrix)){
   lastProjection.copy(matrix)
   prepare(planes,cam,active)
   frustum.setFromProjectionMatrix(matrix)
   staticView(cam,Math.max(1,camera.projectionMatrix.elements[5]*Math.tan(29*Math.PI/180)))
  }
  for(const o of world.walkers)if(!o.aboard)moving(o.q.root,cam,1.05,2.5)
  for(const car of cars)moving(car,cam,car.userData.lights?.visible?9:3.06,2.4)
 }
 // The world matrices above are frozen. While browsing a stall or waiting
 // for a bite, only pedestrians and traffic need fresh visibility tests.
 function staticView(cam,zoom){
  // Use the lens and eye position, including when framing a postcard. Hold
  // detail a little longer on the way out so the window doesn't flicker.
  const stock=world.cafeStock
  const range=shelfRange*zoom*(stock.fine.visible?1.09:1)
  const dx=Math.abs(cam.x)
  const atBar=Math.max(0,dx-2.9)**2+(cam.z+5.3)**2<range*range
  const byTable=(dx-5)**2+(cam.z-2.1)**2<range*range*.26
  stock.fine.visible=atBar||byTable
  stock.far.visible=!stock.fine.visible
  // Only mask the main view. A bank outside the view can still reflect in water.
  // A bounding sphere for the wide sea intersects the inland camera
  // even when the entire water plane is behind it.
  ocean.surface.visible=frustum.intersectsBox(ocean.bounds)
  for(const {node,box} of scene.userData.banks)
   node.layers.mask=(node.layers.mask&~1)|(frustum.intersectsBox(box)?1:0)
  for(const {node,block,box,geo,low,range} of staticParts){
   if(block&&!block.visible)continue
   const near=box.distanceToPoint(cam)
   if(near>range){node.layers.disable(0);continue}
   if(low){
    const threshold=geo.userData.distant?shelfRange*.62*zoom*(node.geometry===geo?1.09:1):distance
    node.geometry=near>threshold?low:geo
   }
   const level=geo.userData.coarse
   if(level)geo.setDrawRange(near>level.range?level.start:0,near>level.range?level.count:level.start)
   // The same layer is used by the shadow pass. Retain nearby occluded casters.
   const shadow=quality&&node.castShadow&&near<19
   const visible=shadow||frustum.intersectsBox(box)&&!hidden(box.min,box.max,cam,active)
   node.layers.mask=(node.layers.mask&~1)|(visible?1:0)
  }
 }
}
