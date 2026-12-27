import assert from 'node:assert/strict'
import * as T from 'three'
import {horizontalView,withinMirror} from '../src/horizontal-view.js'
import {polishedFloors} from '../src/polished-floors.js'
import {tables,nearestTable,overhang} from '../src/cafe-layout.js'
import {carpAt,shoalSize} from '../src/koi-path.js'
import {floorHeight} from '../src/retail.js'

for(let tick=0;tick<3600;tick++){
 const shoal=[]
 for(let j=0;j<shoalSize;j++){
  const t=tick*.179,a=carpAt(j,t,{}),b=carpAt(j,t+.001,{})
  assert.ok(Math.abs(a.x)+.429<5.28&&Math.abs(a.z)+.417<1.85&&a.y<.321&&a.y>.181)
  assert.ok((b.x-a.x)*Math.sin(a.yaw)+(b.z-a.z)*Math.cos(a.yaw)>0)
  for(const p of shoal)assert.ok(Math.hypot(p.x-a.x,p.z-a.z)>.317)
  shoal.push(a)
 }
}
// Include every ray through the pond, including grazing rays, high
// objects behind a bank and boxes straddling the edge of the water.
const surface={box:new T.Box3(new T.Vector3(-5.2,.425,-1.85),new T.Vector3(5.2,.475,1.85)),pool:true,y:.45}
const bounds=new T.Box3(),extent=new T.Vector3(.26,.56,.195)
for(const u of [-11,-3,6,10])for(const v of [-8,-2,0,9])for(const h of [.11,1.59,7.12]){
 const eye=new T.Vector3(u,surface.y-h,v)
 for(const x of [-5.2,-1,0,5.2])for(const z of [-1.85,0,1.85])for(const t of [1,1.68,6,21]){
  const point=new T.Vector3(x,surface.y,z).sub(eye).multiplyScalar(t).add(eye)
  bounds.setFromCenterAndSize(point,extent)
  assert.ok(withinMirror(bounds,eye,surface))
 }
 bounds.setFromCenterAndSize(new T.Vector3(0,-.1,0),extent)
 assert.ok(!withinMirror(bounds,eye,surface))
 bounds.setFromCenterAndSize(new T.Vector3(167,1.1,-135),extent)
 assert.ok(!withinMirror(bounds,eye,surface))
}
const view=horizontalView(4)
// A world point on the mirror has a matching projection, reversed
// horizontally. A shelf on another storey must be behind the near clip.
for(const level of [0,1,2])for(const fov of [34,58,86])for(const aspect of [.59,1.6,2.11]){
 const cam=new T.PerspectiveCamera(fov,aspect,.029,430)
 const y=level*floorHeight+.006
 cam.position.set(134,y+1.63,-76)
 cam.lookAt(135,y+.715,-82)
 cam.rotateZ(.114)
 cam.updateMatrixWorld()
 const mirror=view.position(cam,y,cam.position,cam.getWorldDirection(new T.Vector3()))
 for(const dx of [-1,0,2]){
  const q=new T.Vector3(135+dx,y,-82)
  const a=q.clone().project(cam),b=q.clone().project(mirror)
  assert.ok(Math.abs(a.x+b.x)<1e-6&&Math.abs(a.y-b.y)<1e-6)
  assert.ok(Math.abs(b.z+1)<1e-6)
  q.y-=.05
  assert.ok(q.clone().project(mirror).z< -1)
  q.y+=1.78
  assert.ok(q.clone().project(mirror).z> -1)
 }
}

const scene=new T.Scene(),w={walkers:[],player:{root:new T.Group()},grasp:{inside:true,view(v){this.inside=v}}}
const cam=new T.PerspectiveCamera(58,1.6,.026,520)
const slabs=polishedFloors(scene,w)
const shop=new T.Group(),column=new T.Mesh(new T.BoxGeometry())
shop.add(column);scene.add(shop);slabs.parts.push(shop)
for(const level of [0,1,2,-1]){
 const mall=level>=0
 const tile=new T.MeshStandardMaterial()
 slabs.register(tile,mall?134:89,Math.max(0,level)*floorHeight+.006,mall?32:30)
 shop.add(new T.Mesh(new T.PlaneGeometry(),tile))
}
const pond=new T.MeshStandardMaterial()
slabs.registerPool(pond,new T.Box3(new T.Vector3(120,.43,-119),new T.Vector3(132,.46,-114)),.45)
shop.add(new T.Mesh(new T.PlaneGeometry(),pond))
const matShader={uniforms:{},fragmentShader:''}
pond.onBeforeCompile(matShader)
assert.ok(matShader.uniforms.slabLive&&matShader.uniforms.slabImage&&matShader.uniforms.slabReflected)
w.player.root.visible=false
const out={saved:true}
let calls=0,target=out,fail=false,disposed=false
const renderer={
 shadowMap:{autoUpdate:true,needsUpdate:true},
 extensions:{has:()=>true},
 getRenderTarget:()=>target,
 setRenderTarget:t=>{target=t},
 render(s,eye){
  calls++
  assert.equal(s,scene);assert.ok(eye.layers.isEnabled(4)&&!eye.layers.isEnabled(0))
  assert.ok(eye.layers.test(column.layers))
  assert.equal(shop.children.slice(1).some(n=>eye.layers.test(n.layers)),false)
  assert.equal(slabStates().length,1)
  assert.equal(eye.userData.surface,slabStates()[0])
  assert.equal(w.player.root.visible,true)
  assert.equal(w.grasp.inside,false)
  assert.equal(this.shadowMap.autoUpdate||this.shadowMap.needsUpdate,false)
  if(fail)throw Error('unavailable')
  if(calls===1)target.addEventListener('dispose',()=>disposed=true)
 }
}
function slabStates(){return slabs.floors.filter(f=>f.slabLive.value===1)}
function restored(){
 assert.equal(target,out)
 assert.ok(renderer.shadowMap.autoUpdate&&renderer.shadowMap.needsUpdate)
 assert.ok(!w.player.root.visible&&w.grasp.inside)
}
for(const [index,floor] of slabs.floors.entries()){
 const x=index===3?89:floor.pool?126:134
 cam.position.set(x,floor.y+1.59,floor.pool?-113:-76.5)
 cam.lookAt(x,floor.y+.63,floor.pool?-116:-84)
 slabs.draw(renderer,cam,1,1,230)
 slabs.draw(renderer,cam,1,1,238)
 assert.equal(calls,index+1)
 assert.equal(slabStates()[0],floor)
 restored()
}
cam.position.set(88,2,-112)
slabs.draw(renderer,cam,1,1,339)
assert.equal(calls,5);assert.equal(slabStates().length,0)
cam.position.z=-63
slabs.draw(renderer,cam,2,1,448)
assert.equal(calls,5);assert.equal(slabStates().length,0)
cam.position.z=-77;fail=true
assert.throws(()=>slabs.draw(renderer,cam,2,1,566),/unavailable/)
restored()
slabs.dispose()
assert.ok(disposed)

assert.equal(tables.length,7)
for(const t of tables){
 for(const sign of [-1,1]){
  const c={x:t.x,z:t.z+.901*sign}
  assert.equal(nearestTable(c,1.68),t)
 }
 if(t.z>0){
  assert.ok(t.z+.57<overhang.depth)
  assert.ok(Math.abs(Math.abs(t.x)-overhang.centre)+1.027<overhang.width*.5)
 }
}
assert.ok(!nearestTable({x:-2.463,z:.004},1.68))
console.log('Floor reflections · 3 levels, pool, clipping, visibility, renderer restoration and all seven tables passed')
