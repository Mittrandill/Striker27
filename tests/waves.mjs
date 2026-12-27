import assert from 'node:assert/strict'
import * as T from 'three'
import {waveGrid,seaSampler,waterMaterial} from '../src/water-material.js'
import {boundaryPoint,lineFloats,swimLine} from '../src/swim-line.js'
import {breakerField} from '../src/tide-cells.js'
import {waveModes,waveHeight,shore,beachDepth,swimBounds,nearestLadder,floatBody} from '../src/waves.js'
const heights=[]
for(const pool of [false,true]){
 for(const [kx,kz,omega] of waveModes(pool)){
  assert.ok(Math.abs(omega**2-9.81*Math.hypot(kx,kz))<1e-6)
 }
 for(const hz of [30,60,120]){
  const body={}
  let change=0
  for(let i=0;i<4*hz;i++){
   const water=waveHeight(pool,1,28,i/hz,.85)
   const y=floatBody(body,water,1/hz)
   assert.ok(Number.isFinite(y)&&Math.abs(y-water)<.18)
   change=Math.max(change,Math.abs(y))
  }
  heights.push(change)
 }
}
assert.ok(Math.abs(heights[0]-heights[2])<.012)
assert.ok(heights[0]>heights[3]*3)
const x=-42.5,z=shore(x)
assert.equal(beachDepth(x,z-1),0)
assert.ok(beachDepth(x,z+2)>.05&&beachDepth(x,z+2)<.6)
assert.ok(!swimBounds(null,x,z+1)&&swimBounds(null,x,z+7))
assert.ok(!swimBounds(null,x,51)&&!swimBounds(null,22,25))
assert.equal(nearestLadder(41),45)
assert.ok(!swimBounds({x:0,z:0},2.6,0))
assert.ok(swimBounds({x:2,z:2},3.2,2.6))
const cells=breakerField(64)
assert.deepEqual(cells.data,breakerField(64).data)
assert.equal(cells.data.length,64*64*4)
assert.ok(cells.data.some((v,i)=>i%4===0&&v>235))
assert.ok(cells.data.some((v,i)=>i%4===0&&v<12))
for(const q of [0,1,2]){
 const pool=waterMaterial(true,q),inland=waterMaterial(false,q)
 assert.ok(pool.defines.POOL&&!pool.defines.HARBOUR&&!inland.defines.HARBOUR)
 const mat=waterMaterial(false,q,new T.Texture())
 const water=new T.Mesh(waveGrid(false,q),mat)
 water.scale.set(540,190,1)
 water.position.set(0,-.49,120.65)
 const y=seaSampler(water),root=new T.Group(),location=mat.uniforms.boundary.value
 assert.ok(mat.defines.HARBOUR&&!mat.defines.POOL)
 assert.equal(location.length,lineFloats)
 const update=swimLine(root,y,q,location)
 const [floats,rope]=root.children[0].children
 const transform=new T.Matrix4(),position=new T.Vector3()
 assert.equal(floats.count,41)
 for(let tick=0;tick<49;tick++){
  const t=tick/6,wind=tick/48
  update(t,wind)
  for(let i=0;i<lineFloats;i++){
   const home=boundaryPoint(i)
   floats.getMatrixAt(i,transform)
   position.setFromMatrixPosition(transform)
   assert.ok(Math.abs(y(position.x,position.z,t,wind)+.055-position.y)<1e-5)
   assert.ok(Math.hypot(home.x-position.x,home.z-position.z)<.194)
   assert.ok(Math.abs(position.x-location[i].x)+Math.abs(position.z-location[i].y)<1e-5)
   if(i<3)assert.ok(position.x> -52,'Kayak slip remains clear')
   assert.ok(Math.abs(transform.determinant()-1)<1e-5)
  }
  assert.ok(rope.instanceMatrix.array.every(Number.isFinite))
 }
 const far=root.children[0].children[2]
 update.view({x:0,z:10})
 assert.ok(!floats.visible&&far.visible&&rope.visible)
 assert.equal(far.instanceMatrix,floats.instanceMatrix)
 assert.ok(far.geometry.index.count<floats.geometry.index.count*.2)
 update.view({x:0,z:-105})
 assert.ok(!root.children[0].visible)
 update.view({x:0,z:10},4)
 assert.ok(root.children[0].visible&&floats.visible&&!far.visible)
 for(const o of [floats,rope,far]){
  o.geometry.dispose();o.material.dispose();o.dispose()
 }
 water.geometry.dispose();mat.uniforms.seaFloor.value.dispose()
 mat.dispose();pool.dispose();inland.dispose()
}
console.log('Swim lane, buoyancy sampler and water variants passed across all quality levels')
console.log('Wave response, shoreline and pool limits passed at 30, 60 and 120 Hz')
