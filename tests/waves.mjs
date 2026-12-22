import assert from 'node:assert/strict'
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
console.log('Wave response, shoreline and pool limits passed at 30, 60 and 120 Hz')
