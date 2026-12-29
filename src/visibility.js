import {arcade,grocery,retailFront,retailDepth,floorHeight} from './retail-layout.js'
import {skylineTest,shopWindow} from './skyline-test.js'
import {surfaceTest,reachesView} from './projected-bounds.js'
import {withinMirror} from './horizontal-view.js'
import {distantTrees} from './tree-distance.js'
import {districtShadows} from './day-shadows.js'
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
 for(const {x,width,levels} of [arcade,grocery]){
  const top=levels*floorHeight
  add(x,retailFront-retailDepth,true,width,top)
  for(const s of [-1,1])add(x+s*width/2,retailFront-retailDepth/2,false,retailDepth,top)
 }
 // The club has glass side panels. Only use its masonry cross walls
 // for occlusion, leaving the central aisle open to the tactics board.
 add(-74,-77.875,true,11.96,3.74)
 for(const z of [-64.5,-71])for(const side of [-1,1])add(-74+3.63*side,z,true,4.47,3.74)
 for(const shop of merchants){
  add(...localPoint(shop,0,-shop.depth+.09),!shop.angle,shop.width,3.85)
  // Wide shops have a recessed display. Cull against its backboard so
  // single prints just behind the glazing are visible from the street.
  const setback=shop.width>5?.18:.08
  for(const s of [-1,1])add(...localPoint(shop,s*(shop.width/2-setback),-shop.depth/2),!!shop.angle,shop.depth-.18,3.88)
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
 const staticParts=[],planes=barriers(sites)
 const occluders=[]
 world.throughWall=(eye,point)=>{
  prepare(planes,eye,occluders)
  return hidden(point,point,eye,occluders)
 }
 const frustum=new T.Frustum(),matrix=new T.Matrix4(),lastProjection=new T.Matrix4(),bounds=new T.Box3()
 const distance=quality===2?36:quality?25:16
 const size=new T.Vector3(),cutoff=quality===2?100:quality?62:34
 const shelfRange=quality===2?16:quality?10.5:7.8
 const stripRange=[26,39,86][quality]
 const batches=new WeakMap()
 const blocks=new Set(world.town.blocks.map(({q})=>q))
 const roots=[]
 function record(node,block=null,tree=null){
  if(blocks.has(node))block=node
  if(node.userData.moving||node===world.town.swing)return
  if(node.userData.species&&node.children.some(o=>o.geometry?.userData.leaves)){
   tree={root:node,far:false}
   roots.push(tree)
  }
  if(node.isMesh&&!node.isSkinnedMesh&&node.frustumCulled&&(!node.isInstancedMesh||node.geometry.userData.leaves||node.geometry.userData.distant||node.geometry.userData.maxDistance)){
   const geo=node.geometry
   if(!geo.boundingBox)geo.computeBoundingBox()
   if(node.isInstancedMesh)node.computeBoundingBox()
   const box=(node.isInstancedMesh?node:geo).boundingBox.clone().applyMatrix4(node.matrixWorld)
   const leaves=geo.userData.leaves
   if(leaves)box.expandByScalar(.21)
   // Retain silhouettes and the nearby shadow casters. Only cull
   // small isolated trim and props below their useful screen size.
   let range=geo.userData.maxDistance||Math.max(quality?25:16,box.getSize(size).length()*cutoff)
   let low=leaves?farLeaves(geo):geo.userData.distant
   let change=geo.userData.distant?geo.userData.switchDistance??shelfRange*.62:distance
   if(!low&&geo.userData.structural!=null){
    size.setFromMatrixScale(node.matrixWorld)
    change=stripRange*Math.max(1,size.x,size.y,size.z)
    if(!geo.userData.structural)range=Math.min(range,change)
    else{
     low=batches.get(geo)
     if(!low){
      low=new T.BufferGeometry()
      for(const [key,attribute] of Object.entries(geo.attributes))low.setAttribute(key,attribute)
      low.setIndex(geo.index)
      low.setDrawRange(0,geo.userData.structural)
      low.boundingBox=geo.boundingBox;low.boundingSphere=geo.boundingSphere
      batches.set(geo,low)
     }
    }
   }
   // Keep full silhouettes at sea. Trim that fits in a few pixels can
   // use the cheaper draw range until the lens deliberately zooms in.
   const span=box.getSize(size).length()
   staticParts.push({node,block,box,range,geo,low,change,tree,span})
  }
  node.matrixAutoUpdate=false;node.matrixWorldAutoUpdate=false
  for(const child of node.children)record(child,block,tree)
 }
 for(const root of [world.town.root,world.static,world.court.structure]){
  root.updateWorldMatrix(true,true)
  record(root)
 }
 const skipped=[],masked=[],castOnly=[],castMoving=[]
 const waterInFrame=surfaceTest()
 const scene=world.static.parent
 const crowns=distantTrees(scene,roots,quality)
 const shop=shopWindow(sites)
 const horizon=skylineTest(planes.concat(scene.userData.berms||[]))
 scene.userData.town=true
 if(quality)scene.userData.district=districtShadows(scene,staticParts,quality)
 // Three r170 collects opaque and transparent lists before the sun pass.
 // Restore off-camera casters for the light only. A cached sun texture
 // never triggers this hook. The other camera layers use their own lists.
 const shadow=scene.userData.keyShadow
 const update=shadow.updateMatrices
 let exposed=false
 if(quality)shadow.updateMatrices=function(light){
  update.call(this,light)
  const key=scene.userData.daylight?.key
  for(const {box,node} of castOnly)if(reachesView(box,frustum,key)){
   node.layers.enable(0)
   masked.push(node)
  }
  for(const root of castMoving)root.visible=true
  exposed=true
 }
 scene.onAfterRender=()=>{
  if(exposed){
   for(const node of masked)node.layers.disable(0)
   masked.length=0;exposed=false
  }
  for(const root of skipped)root.visible=true
  skipped.length=castMoving.length=0
 }
 scene.userData.cleanup=()=>{
  shadow.updateMatrices=update
  scene.userData.district?.dispose()
  const extra=new Set()
  for(const {node,geo,low} of staticParts)if(low){
   node.geometry=geo;extra.add(low)
  }
  for(const level of extra)level.dispose()
 }
 // The oblique water camera has its own frustum. Large hillsides and
 // slender quays often intersect a sphere despite being behind the lens.
 const reflected=staticParts.filter(part=>part.node.layers.isEnabled(2)).concat(scene.userData.banks)
 // The weights-room mirror also sees a strip of the plaza through the
 // shopfront. Select that strip once, then clip it to the mirror camera.
 const outsideGym=staticParts.filter(({box:{min,max}})=>min.x< -5.6&&max.x> -20.68&&max.z> -32.684&&min.z< -11.05)
 let polished
 const reflection=new T.Frustum()
 const ocean=scene.userData.water.planes.find(p=>!p.pool)
 const localShadow=quality?scene.userData.keyShadow.camera.right:0
 const cars=world.streets.cars||[...world.streets.parked,...world.streets.traffic.map(t=>t.model)]
 function moving(root,cam,r,h){
  if(!root.visible)return
  const {x,z}=root.position
  bounds.min.set(x-r,-.12,z-r);bounds.max.set(x+r,h+Math.max(0,root.position.y||0),z+r)
  const ride=world.harbour?.ride
  if(ride&&!ride.boarding&&bounds.distanceToPoint(cam)>(r>2.9?56:27)*Math.max(1,world.pastime?.zoom||1)){
   root.visible=false;skipped.push(root);return
  }
  if(!frustum.intersectsBox(bounds)||shop.blocked(bounds.min,bounds.max)||horizon.hidden(bounds.min,bounds.max)){
   if(quality&&bounds.distanceToPoint(cam)<localShadow&&reachesView(bounds,frustum,scene.userData.daylight?.key))castMoving.push(root)
   root.visible=false;skipped.push(root)
  }
 }
 return (renderer,scene,camera)=>{
  if(!camera.layers.isEnabled(0)){
   if(camera.layers.isEnabled(4)&&camera.userData.surface){
    // This layer is first populated lazily when the first tile is visible.
    // Cache all eligible parts once, including those hidden on the last pass.
    polished??=staticParts.concat(scene.userData.banks).filter(p=>p.node.layers.isEnabled(4))
    reflection.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    for(const {node,box} of polished){
     const visible=reflection.intersectsBox(box)&&withinMirror(box,camera.position,camera.userData.surface)
     node.layers.mask=(node.layers.mask&~16)|(visible?16:0)
    }
   }
   if(camera.layers.isEnabled(3)){
    reflection.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    for(const {node,box} of outsideGym)node.layers.mask=(node.layers.mask&~8)|(reflection.intersectsBox(box)?8:0)
   }
   if(camera.layers.isEnabled(2)){
    reflection.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    for(const {node,box} of reflected)node.layers.mask=(node.layers.mask&~4)|(reflection.intersectsBox(box)?4:0)
   }
   return
  }
  world.court.shades(camera,world.court.power)
  const cam=camera.position
  matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  if(!lastProjection.equals(matrix)){
   lastProjection.copy(matrix)
   horizon.update(cam)
   frustum.setFromProjectionMatrix(matrix)
   shop.update(cam,frustum)
   staticView(cam,Math.max(1,camera.projectionMatrix.elements[5]*Math.tan(29*Math.PI/180)))
  }
  world.town.trainView?.(cam,Math.max(1,camera.projectionMatrix.elements[5]*Math.tan(29*Math.PI/180)))
  for(const o of world.walkers)if(!o.aboard)moving(o.q.root,cam,1.05,2.5)
  for(const car of cars)moving(car,cam,car.userData.lights?.visible?9:3.06,2.4)
  scene.userData.contacts?.update(world,cam,frustum)
 }
 // The world matrices above are frozen. While browsing a stall or waiting
 // for a bite, only pedestrians and traffic need fresh visibility tests.
 function staticView(cam,zoom){
  // Use the lens and eye position, including when framing a postcard. Hold
  // detail a little longer on the way out so the window doesn't flicker.
  world.moveBuoys.view(cam,zoom)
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
  ocean.surface.visible=waterInFrame(ocean.bounds,frustum,cam)&&!shop.blocked(ocean.bounds.min,ocean.bounds.max)
  for(const {node,box} of scene.userData.banks)
   node.layers.mask=(node.layers.mask&~1)|(frustum.intersectsBox(box)&&!shop.blocked(box.min,box.max)&&!horizon.hidden(box.min,box.max)?1:0)
  const ride=world.harbour?.ride
  const fromDeck=ride&&!ride.boarding
  const deckReach=(quality===2?58:quality?36:25)*zoom
  const detailZoom=fromDeck&&zoom<1.62?zoom*(.73+.27*(zoom-1)/.62):zoom
  crowns?.(cam,detailZoom,frustum,shop,horizon)
  castOnly.length=0
  for(const part of staticParts){
   const {node,block,box,geo,low,range,change,tree}=part
   if(block&&!block.visible)continue
   if(tree?.far){node.layers.disable(0);continue}
   const near=box.distanceToPoint(cam)
   if(near>range*zoom||fromDeck&&near>deckReach*part.span&&near>22*zoom){
    node.layers.disable(0);continue
   }
   if(low){
    const threshold=change*detailZoom*(node.geometry===geo?1.09:1)
    node.geometry=near>threshold?low:geo
   }
   const level=geo.userData.coarse
   if(level)geo.setDrawRange(near>level.range?level.start:0,near>level.range?level.count:level.start)
   const visible=frustum.intersectsBox(box)&&!shop.blocked(box.min,box.max)&&!horizon.hidden(box.min,box.max)
   if(!visible&&quality&&node.castShadow&&near<localShadow)castOnly.push(part)
   node.layers.mask=(node.layers.mask&~1)|(visible?1:0)
  }
 }
}
