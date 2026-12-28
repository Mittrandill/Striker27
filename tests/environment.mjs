import {surfaceTest,reachesView} from '../src/projected-bounds.js'
import {copyRigid,elements,joinRigid,joinMeshes} from '../src/rigid-geometry.js'
import './pitch-scene.mjs'
import './first-draw.mjs'
import {turnMill,track,mill,trailStart,trailEnd} from '../src/valley-layout.js'
import {valleySoil} from '../src/valley-ground.js'
import './room-light.mjs'
import './retail-light.mjs'
import './skyline.mjs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {microFinish} from '../src/micro-finish.js'
import {distantTrees} from '../src/tree-distance.js'
import {forecast,skies} from '../src/climate.js'
import {daylight,positionLights,illuminate} from '../src/daylight.js'
import {installDayShadows,districtShadows} from '../src/day-shadows.js'
import {lightVolume,fixedLamp,eveningLights} from '../src/street-lights.js'
import {answerPerson,meetPerson,conversationPage,sceneChoice} from '../src/encounters.js'
import {flockSize,flightPose} from '../src/gull-flight.js'
import {course} from '../src/voyage.js'
import {ridgeShadows} from '../src/ridge-shadows.js'
import {foreshore,cliffFoot} from '../src/foreshore.js'
import {reach} from '../src/kayak.js'
import {terrain} from '../src/outer-ridges.js'
import {farmGroundMap} from '../src/farm-ground-map.js'
import {streetMaterial} from '../src/tailor.js'

// All fourteen civilian atlases share a linked program. Each material must
// retain its own uniform block, cut, skin tint and dye.
{
 const cuts='red tee grey denim coat track suit courier chef rose blue pink jacket trainer'.split(' ')
 const keys=new Set(),layouts=new Set(),sources=new Set()
 const source=new T.MeshStandardMaterial({map:new T.Texture()})
 for(const cut of cuts){
  const shaders=[202,0].map((seed,skin)=>{
   const material=streetMaterial(source,cut,{seed,skin})
   const shader={uniforms:{},fragmentShader:'#include <map_fragment>\n#include <color_fragment>'}
   material.onBeforeCompile(shader)
   keys.add(material.customProgramCacheKey())
   sources.add(shader.fragmentShader)
   assert.equal(material.map,source.map)
   assert.ok(shader.fragmentShader.includes('case '+shader.uniforms.clothLayout.value+':'))
   layouts.add(shader.uniforms.clothLayout.value)
   assert.equal(shader.uniforms.garment.value.r>0,!!seed)
   return shader.uniforms
  })
  assert.equal(shaders[0].clothLayout.value,shaders[1].clothLayout.value)
  assert.ok(!shaders[0].skinBalance.value.equals(shaders[1].skinBalance.value))
 }
 assert.equal(layouts.size,cuts.length)
 assert.equal(keys.size,1)
 assert.equal(sources.size,1)
}

// An inland diagonal view used to accept the entire ocean even when the
// left and right camera planes cut out disjoint halves of its footprint.
{
 const camera=new T.PerspectiveCamera(58,16/9,.05,370)
 const frustum=new T.Frustum(),vp=new T.Matrix4()
 const look=(x,y,z)=>{
  camera.lookAt(x,y,z);camera.updateMatrixWorld()
  frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 }
 const box=new T.Box3(new T.Vector3(-270,-.79,25.65),new T.Vector3(270,.03,215.65))
 const visible=surfaceTest()
 camera.position.set(7.155,1.694,-9.517)
 look(6.776,1.615,-10.439)
 assert.equal(frustum.intersectsBox(box),true)
 assert.equal(visible(box,frustum,camera.position),false)
 look(9,1,30)
 assert.ok(visible(box,frustum,camera.position,69))
 const sun=new T.Vector3(),point=new T.Vector3(),cast=new T.Box3(),size=new T.Vector3(.7,3,1)
 let retained=0,skipped=0
 for(let j=0;j<100;j++){
  camera.position.set(37*Math.sin(j),1.8+1.4*Math.cos(j),-9+29*Math.cos(j))
  look(4,1,0)
  sun.set(Math.cos(j*2.2),.109+Math.abs(Math.sin(j))*.71,Math.sin(j*2.2)).normalize()
  for(let i=0;i<200;i++){
   point.set(39*Math.sin(i*.364),1.5,34*Math.cos(i*.862))
   cast.setFromCenterAndSize(point,size)
   const reaches=reachesView(cast,frustum,sun)
   if(reaches)retained++
   else skipped++
   point.addScaledVector(sun,-1.5/sun.y)
   if(frustum.containsPoint(point))assert.ok(reaches)
   point.set(-266+532*(i%17)/16,i%2?-.79:.03,25.65+190*(i%11)/10)
   if(frustum.containsPoint(point))assert.ok(visible(box,frustum,camera.position))
  }
 }
 assert.ok(retained>5000&&skipped>5000)
}

// Shared positions, normal matrices, colour, hard edges and UV frequency
// must survive baking under both a room transform and a street transform.
{
 const root=new T.Group(),box=new T.BoxGeometry(.8,1.7,2.4)
 const source=box.attributes.uv.array.slice()
 root.position.set(-36,1,7)
 root.rotation.set(-.21,.8,.05)
 const list=[box,box,new T.SphereGeometry(.9,13,8).toNonIndexed(),new T.CylinderGeometry(.2,.3,.9,18)].map((geo,i)=>{
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xba8515+312*i}))
  o.scale.set(.32+i*.08,1.1,.71)
  o.rotation.set(.17*i,.52,-.76)
  o.position.set(-i,i*i,4+i)
  o.material.userData.profile={layer:i,r:.7,m:.19,u:1.2,v:2,size:.91}
  root.add(o)
  return o
 })
 root.updateMatrixWorld(true)
 const inverse=root.matrixWorld.clone().invert()
 for(const inv of [null,inverse]){
  const joined=joinMeshes(list,{inverse:inv,tint:!inv})
  const compare=joinRigid(list.map(o=>copyRigid(o.geometry).applyMatrix4(inv?
   new T.Matrix4().multiplyMatrices(inv,o.matrixWorld):o.matrix)))
  for(const name of ['position','normal'])assert.deepEqual(joined.attributes[name].array,compare.attributes[name].array)
  assert.deepEqual(joined.index.array,compare.index.array)
  assert.equal(!!joined.attributes.color,!inv)
  const {surfaceProps,uv}=joined.attributes
  assert.equal(surfaceProps.normalized,true)
  assert.deepEqual(Array.from(surfaceProps.array.subarray(72,75)),[1,179,48])
  assert.equal(uv.getX(1),Math.fround(1.2*2.4*.71/.91))
  assert.equal(uv.getY(0),Math.fround(2*1.7*1.1/.91))
  assert.deepEqual(box.attributes.uv.array,source)
 }
}
// Mixed indexed and unindexed parts must preserve the same triangle order,
// including the end of the draw range used by distant static shadows.
{
 const block=new T.BoxGeometry(.13,.24,.46),ring=new T.TorusGeometry(1,.13,12,32)
 const flat=new T.SphereGeometry(.33,8,6).toNonIndexed()
 const list=[block,flat,ring],built=list.map((g,i)=>copyRigid(g).translate(i,2*i,3*i))
 const batch=joinRigid(built)
 const unrolled=batch.toNonIndexed()
 assert.equal(elements(batch),built.reduce((total,g)=>total+elements(g),0))
 assert.ok(batch.getAttribute('position').count<elements(batch)/2)
 for(const key of ['position','normal','uv']){
  const want=built.flatMap(g=>[...(g.index?g.toNonIndexed():g).getAttribute(key).array])
  assert.deepEqual([...unrolled.getAttribute(key).array],want)
 }
 assert.notEqual(built[2].attributes.position.array[0],ring.attributes.position.array[0])
 assert.equal(built[2].index,ring.index)
 assert.equal(joinRigid([flat,flat]).index,null)
 for(const count of [65532,65535]){
  const large=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array(count*3),3))
  const fan=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3)).setIndex([0,1,2])
  const target=joinRigid([large,fan])
  assert.equal(target.index.array.BYTES_PER_ELEMENT,count===65532?2:4)
  assert.equal(target.index.getX(count+2),count+2)
 }
}

{
 function run(hz,level){
  const state={speed:.173,angle:.16}
  for(let n=0;n<hz*40;n++)turnMill(state,n<4*hz?.1:level,1/hz)
  return state
 }
 for(const gust of [0,.1,.5,1]){
  const a=run(30,gust),b=run(120,gust)
  assert.ok(Math.abs(a.angle-b.angle)<1e-10)
  assert.ok(Math.abs(a.speed-b.speed)<1e-10)
 }
 assert.ok(run(60,1).speed>run(60,.1).speed)
 assert.ok(mill.hub-mill.radius>2.16)
 assert.equal(track[0][1],trailStart)
 assert.equal(track.at(-1)[1],trailEnd)
 for(const q of [0,1,2]){
  const field=valleySoil(q)
  for(const [x,z] of track)assert.ok(field.cover(x,z)>.9)
  assert.ok(field.at(mill.x,-107.68,1)>.88)
  assert.ok(field.cover(189,-91)<.15)
  for(const z of [-47,-44,-42,-39])assert.ok(field.cover(326,z)>.9)
 }
}

// Crossed crowns keep the planted transform, restore when zooming in,
// and never leave detached trees when a whole district disappears.
{
 const scene=new T.Scene(),block=new T.Group()
 scene.add(block)
 const roots=['olive','plane','cypress'].map((species,i)=>{
  const root=new T.Mesh(new T.BoxGeometry(1,3,1))
  root.position.set(28*i,0,2)
  root.userData.species=species
  block.add(root)
  return {root}
 })
 scene.updateMatrixWorld(true)
 scene.userData.treetops={
  canopy(list){return new T.PlaneGeometry().setAttribute('variety',
   new T.InstancedBufferAttribute(new Float32Array(list.flatMap(p=>[p[8],1,.5])),3))},
  foliage:new T.MeshBasicMaterial()
 }
 const view=distantTrees(scene,roots,1)
 const group=scene.children.at(-1)
 const move=(x,zoom=1)=>view(new T.Vector3(x,2,2),zoom,{intersectsBox:()=>true},{blocked:()=>false},{hidden:()=>false})
 move(0)
 assert.equal(group.count,0)
 move(140)
 assert.equal(group.count,2)
 assert.equal(group.geometry.attributes.variety.getX(0),5)
 assert.equal(group.instanceMatrix.array[28],28)
 move(250)
 assert.equal(group.count,3)
 roots[0].root.visible=false
 move(250)
 assert.equal(group.count,2)
 assert.equal(group.geometry.attributes.variety.getX(0),0)
 assert.equal(group.geometry.attributes.variety.getX(1),3)
 move(250,3)
 assert.equal(group.count,0)
 block.visible=false
 move(250)
 assert.equal(group.visible,false)
}

// The three relief sheets should never give vertical posts an average
// tilt. Only the alloy should have strongly directional grooves.
const coating=microFinish()
assert.equal(coating,microFinish())
assert.equal(coating.image.depth,3)
assert.equal(coating.wrapT,T.RepeatWrapping)
assert.equal(coating.wrapS,T.RepeatWrapping)
const size=coating.image.width*coating.image.height,raw=coating.image.data
const spread=[]
for(let layer=0;layer<3;layer++){
 const tile=raw.subarray(layer*size*4,(layer+1)*size*4)
 const values=[]
 for(let c=0;c<4;c++){
  let total=0,total2=0
  for(let i=c;i<tile.length;i+=4){total+=tile[i];total2+=tile[i]*tile[i]}
  const mean=total/size
  assert.ok(Math.abs(mean-(c===2?155:127.5))<(c<2?.05:2))
  values.push(Math.sqrt(total2/size-mean**2))
 }
 assert.ok(values[2]>12&&values[3]>2)
 spread.push(values)
}
assert.ok(spread[0][0]<5&&spread[2][0]>16)
assert.ok(spread[1][1]>spread[1][0]*1.9)
assert.ok(Math.abs(spread[2][0]-spread[2][1])<.3)

for(const id of [224,241,242,243,244,245])for(const choice of [0,1]){
 const career={date:597}
 assert.equal(sceneChoice(career,id),undefined)
 meetPerson(career,id)
 assert.ok(answerPerson(career,id,choice))
 assert.equal(sceneChoice(career,id),undefined)
 career.date+=1440
 assert.equal(sceneChoice(career,id),choice)
 conversationPage(career,id,'news')
 assert.equal(sceneChoice(JSON.parse(JSON.stringify(career)),id),choice)
}

// Check the actual rotated footing of every house against the two
// triangles that will be drawn under it, on all terrain resolutions.
const repeat=i=>{const f=Math.sin(i*17.31+12.82)*6522;return f-Math.floor(f)}
for(const quality of [0,1,2]){
 const inland=terrain({length:86,rise:31,seed:27,taper:23,backSlope:true,quality,random:repeat})
 for(let u=-43;u<=43;u++){
  assert.ok(inland.sample(u,124)[1]<-.59)
  assert.ok(Number.isFinite(inland.sample(u,-5)[1]))
 }
 assert.ok(inland.sample(-20,66)[1]>25)
 inland.finish().dispose()
 const bank=terrain({length:436,rise:39,seed:12,far:true,quality,random:repeat})
 assert.equal(bank.houses.length,56)
 for(const {u,v,w,d,cx,cz} of bank.houses){
  const [,y,z]=bank.sample(u,v)
  for(const x of [-w*.5-.11,0,w*.5+.11])for(const f of [-d*.5-.145,0,d*.5+.145]){
   const X=u+x*cx+f*cz,Z=z+f*cx-x*cz
   const point=bank.sample(X,Z-bank.sample(X,0)[2])
   assert.ok(Math.abs(point[2]-Z)<1e-5&&y-point[1]<3.96&&point[1]-y<1.65)
  }
  bank.contact(u,v,w*.6,.64)
 }
 const g=bank.finish()
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 g.dispose()
}
const shoreMap=cliffFoot().image
assert.equal(shoreMap.height,2)
for(const s of [-1,1]){
 const rocks=foreshore(s)
 assert.ok(rocks.length>=100)
 for(const {x,z,w,h,d} of rocks){
  assert.ok([x,z,w,h,d].every(Number.isFinite)&&w>0&&d>0&&h>0)
  if(s<0)assert.ok(x+1.23*w+.36*d<reach.west-2,'Outside the kayak lane')
  else assert.ok(x-1.23*w-.36*d>100,'Beyond the ferry turn')
  const j=Math.floor((z-35)/116*shoreMap.width)+(s===1?shoreMap.width:0)
  const shore=86+23*shoreMap.data[j]/255
  assert.ok(shore<Math.abs(x-10)-.83*w+.12)
 }
}
const player={x:-43,z:33},bird={}
for(let frame=0;frame<=720;frame++){
 const time=frame*.1,ship=course(time)
 for(let j=0;j<flockSize;j++){
  flightPose(j,time,.53,1,player,bird,ship)
  assert.ok(Object.values(bird).every(Number.isFinite))
  assert.ok(bird.y>.32&&bird.effort>=0&&bird.effort<=1)
  if(Math.hypot(bird.x-player.x,bird.z-player.z)<.89)assert.ok(bird.y>2.12)
  if(Math.hypot(bird.x-ship.x,bird.z-ship.z)<12)assert.ok(bird.y>11.1)
  const after=flightPose(j,time+.001,.53,1,player,{},ship)
  const yaw=Math.atan2(after.x-bird.x,after.z-bird.z)
  assert.ok(Math.cos(yaw-bird.yaw)>.9999,'Gull looks into the turn')
 }
}

const scene=new T.Scene(),path=daylight()
const rig={sun:new T.DirectionalLight(),hemi:new T.HemisphereLight(),offset:new T.Vector3()}
scene.fog=new T.FogExp2()
function skyAt(date,sky,level=1){
 const v=forecast({date,climate:{season:1,sky}})
 positionLights(path,v)
 illuminate(scene,path,rig,v,0,false,level)
 return {sun:rig.sun.intensity,sky:rig.hemi.intensity,softness:path.softness,haze:path.haze}
}
for(let i=0;i<skies.length;i++){
 for(let date=0;date<1440;date+=11){
  const p=skyAt(date,i,date%3)
  for(const a of [path.sun,path.moon,path.key])assert.ok(Math.abs(a.length()-1)<1e-6)
  assert.ok(path.key.y>0&&path.haze>=0)
  assert.ok(p.sun>=0&&p.sky>0&&p.softness>0)
  assert.ok(Number.isFinite(scene.environmentIntensity)&&Number.isFinite(scene.userData.exposure))
  assert.ok(rig.offset.clone().normalize().distanceTo(path.key)<1e-6)
 }
}
const clear=skyAt(735,0),cloud=skyAt(735,4),night=skyAt(1413,0)
assert.ok(clear.sun>cloud.sun&&clear.sun>night.sun)
assert.ok(cloud.softness>clear.softness&&cloud.sky>clear.sky)
assert.ok(clear.haze>cloud.haze&&clear.haze>night.haze)

for(const quality of [0,1,2]){
 const m=farmGroundMap(quality)
 assert.equal(m.data.length,m.w*m.h*4)
 assert.ok(m.at(443,-70,0)>.8&&m.at(443,-63,1)>.9,'Paved gate into dirt track')
 assert.ok(m.at(443,-92.7,1)>.8,'Footpath to the house')
 assert.ok(m.at(465,-105.8,2)>.8&&m.at(466.4,-82,2)>.9,'Roots and vegetable bed')
 assert.ok(m.at(410.57,-99,0)>.73&&m.at(410.57,-99,3)<.01,'No tyre rut at the centre')
 assert.ok(m.at(411.32,-99,3)>.33,'Twin wheel tracks')
 assert.equal(m.cover(376,-71),0)
 assert.equal(m.cover(432,-137),0)
 if(quality===0)assert.deepEqual(m.data,farmGroundMap(quality).data)
}

// Test on a modest maximum 3D texture size as well as a discrete GPU.
// At equal distances from a wall-backed lamp, only the front is lit.
fixedLamp(scene,23,3,-14,8,8,{angle:Math.PI/2,width:3,front:true})
fixedLamp(scene,200,4,-60,9,8,{cone:1})
fixedLamp(scene,443,2,-103,11,8,{clip:[438,448,-104,-98]})
for(const [q,size] of [[0,256],[1,2048],[2,2048]]){
 const tex=lightVolume(scene.userData.fixtures,q,size)
 const {data,width:w,height:h,depth:d}=tex.image
 assert.equal(data.length,w*h*d*4)
 assert.ok(Math.max(w,h,d)<=size&&tex.isData3DTexture)
 function cell(x,y,z){
  const a=Math.floor((x+176)*w/704),b=Math.floor((y+1)*h/12),c=Math.floor((z+144)*d/224)
  const offset=(a+w*(b+h*c))*4
  return data.subarray(offset,offset+4)
 }
 const [r,g,b,energy]=cell(26,1,-14)
 assert.ok(energy>0&&r<energy/2&&g>energy/2&&b<=energy)
 assert.equal(cell(20,1,-14)[3],0)
 assert.ok(cell(200,1,-60)[3]>cell(200,7,-60)[3])
 assert.ok(cell(443,1,-102)[3]>0)
 assert.equal(cell(443,1,-106)[3],0)
 assert.equal(cell(-166,1,-63)[3],0)
 tex.dispose()
}

const material=new T.MeshStandardMaterial()
const block=new T.Mesh(new T.BoxGeometry(3,3,4),material)
block.castShadow=true
scene.add(block)
const renderer={getContext:()=>({getParameter:()=>256})}
const lighting=eveningLights(scene,renderer,0)
const fn=material.onBeforeCompile
lighting.add(block)
assert.equal(fn,material.onBeforeCompile,'One binding per material')
const shader={fragmentShader:'#include <opaque_fragment>',uniforms:{}}
fn.call(material,shader,renderer)
lighting.update(1)
assert.equal(shader.uniforms.streetLevel.value,0)
lighting.update(0)
assert.equal(shader.uniforms.streetLevel.value,1)
lighting.dispose()

installDayShadows()
const source=T.ShaderChunk.shadowmap_pars_fragment
installDayShadows()
assert.equal(T.ShaderChunk.shadowmap_pars_fragment,source)
assert.equal(source.match(/float districtShade\(/g)?.length,1)
let bound='surface',count=0
const mock={getRenderTarget:()=>bound,setRenderTarget:t=>{bound=t},render:()=>{count++}}
const cache=districtShadows(scene,[{node:block,geo:block.geometry,box:new T.Box3().setFromObject(block)}],1)
const camera=new T.Vector3(1,1.7,1)
skyAt(562,0)
cache.draw(mock,camera,path)
assert.equal(bound,'surface')
cache.draw(mock,camera,path)
assert.equal(count,1)
camera.x+=24
cache.draw(mock,camera,path)
skyAt(1023,0)
cache.draw(mock,camera,path)
assert.equal(count,3,'Movement and changed sun both invalidate the cached shadow')
cache.dispose()
const hills=ridgeShadows(scene,{map:null},1)
const corner=new T.Vector3(-40,25,90)
hills.draw(mock,camera,path)
const p=corner.clone().applyMatrix4(hills.uniforms.ridgeProjection.value)
hills.draw(mock,camera,path)
assert.equal(count,4)
camera.x=78
hills.draw(mock,camera,path)
assert.equal(count,5)
const p2=corner.clone().applyMatrix4(hills.uniforms.ridgeProjection.value)
for(const d of [p.x-p2.x,p.y-p2.y])
 assert.ok(Math.abs(2048*d-Math.round(2048*d))<.00001,'Hillside shadow kept its texel grid')
skyAt(622,0)
hills.draw(mock,camera,path)
assert.equal(count,6)
assert.equal(bound,'surface')
hills.dispose();block.geometry.dispose();block.material.dispose();material.dispose()
console.log('Environment · seasons, key light, terrain masks, nightly illumination and shadow cache passed')
