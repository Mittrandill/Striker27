import assert from 'node:assert/strict'
import {skylineTest,shopWindow} from '../src/skyline-test.js'

const eye={x:0,y:1.7,z:0}
const wall=(centre,half,depth,height=3.8,across=true)=>({centre,half,depth,height,across})
const store=[wall(-3.68,2.24,4.2),wall(3.68,2.24,4.2)]
const sample=skylineTest(store)
sample.update(eye)
assert.ok(sample.hidden({x:7,y:.12,z:18},{x:12,y:3.5,z:19}))
assert.ok(!sample.hidden({x:7,y:.12,z:18},{x:12,y:11.4,z:19}))
assert.ok(!sample.hidden({x:7,y:-8,z:18},{x:12,y:3.5,z:19}))
assert.ok(!sample.hidden({x:2,y:.12,z:2},{x:2.4,y:1.5,z:3}))
assert.ok(!sample.hidden({x:-9,y:.12,z:18},{x:9,y:1.5,z:19}))
const wideBox=[{x:-8,y:0,z:15},{x:8,y:1.85,z:17}]
for(const delta of [-.00001,.01]){
 const layer=skylineTest([wall(-1.9,1.9+delta,6),wall(1.9,1.9+delta,6)])
 layer.update(eye)
 assert.equal(layer.hidden(...wideBox),delta>0,'Preserve even a sub-pixel opening')
 layer.update({x:0,y:6,z:0})
 assert.equal(layer.hidden(...wideBox),false)
}

// Compare the fast, conservative test against independent ray/rectangle
// intersections at the corners, edge midpoints and centroids of the boxes.
let seed=15127,rejected=0
const rand=()=>(seed=(seed*16807)%2147483647)/2147483647
const sym=r=>r*(rand()*2-1)
function intersects(w,from,to){
 const u=w.across?'x':'z',v=w.across?'z':'x'
 const t=(w.depth-from[v])/(to[v]-from[v])
 if(!(t>0&&t<1))return false
 const loc=from[u]+(to[u]-from[u])*t
 const y=from.y+(to.y-from.y)*t
 return y>=0&&y<=w.height&&Math.abs(loc-w.centre)<=w.half
}
for(let s=0;s<33;s++){
 const walls=Array.from({length:31},()=>wall(sym(39),1+rand()*7,sym(39),1.1+rand()*5,rand()>.5))
 const scene=skylineTest(walls)
 for(let n=0;n<5;n++){
  const camera={x:sym(37),y:.01+rand()*4,z:sym(41)}
  scene.update(camera)
  for(let j=0;j<81;j++){
   const a={x:sym(108),y:sym(2),z:sym(115)}
   const b={x:a.x+rand()*17,y:a.y+rand()*12,z:a.z+rand()*17}
   if(!scene.hidden(a,b))continue
   rejected++
   for(const x of [a.x,(a.x+b.x)/2,b.x])for(const y of [a.y,(a.y+b.y)/2,b.y])for(const z of [a.z,(a.z+b.z)/2,b.z]){
    assert.ok(walls.some(w=>intersects(w,camera,{x,y,z})),'A visible corner was rejected')
   }
  }
 }
}

// At the front and back corners, a ray through any point of glass
// must still see the street, even if most of its box is off to one side.
const door=shopWindow([['home','',-28,0],['gym','',-14,-33],['stadium','',28,0]])
const visible={intersectsBox:()=>true},away={intersectsBox:()=>false}
for(const room of [[-14,-33],[28,0]]){
 const [x,z]=room
 for(const side of [-1,1])for(const back of [-.18,-2.72,-7.29]){
  const e={x:x+side*6.69,y:1.5,z:z+back}
  door.update(e,visible)
  for(let i=0;i<1000;i++){
   const a=x+sym(6.65),b=rand()*3.09,f=1.041+rand()*16
   const point={x:e.x+f*(a-e.x),y:e.y+f*(b-e.y),z:e.z-f*back}
   assert.ok(!door.blocked(point,point))
   assert.ok(!door.blocked(point,{x:point.x+2,y:point.y+1,z:point.z+3}))
  }
  const inner={x,y:.03,z:z-7.41},rear={x,y:1,z:z-8},outside={x,y:1,z:z+7}
  assert.ok(!door.blocked(inner,inner))
  assert.ok(door.blocked(rear,rear))
  assert.ok(!door.blocked(outside,outside)||back> -1)
  door.update(e,away)
  assert.ok(door.blocked(outside,outside))
  assert.ok(!door.blocked(inner,inner))
  for(const e of [{x:x+7.11,y:1.7,z:z-3},{x,y:6,z:z-3},{x,y:1.7,z:z+.07},{x:-28,y:1,z:-3}]){
   door.update(e,away)
   assert.ok(!door.blocked(rear,rear))
  }
 }
}

for(const [cx,half,storeys] of [[134,16,3],[89,15,1]])for(let i=0;i<storeys;i++){
 const floor=i*4.6
 for(const side of [-1,1])for(const distance of [.18,3.22,19.78]){
  const e={x:cx+side*(half-.32),y:floor+1.645,z:-74-distance}
  door.update(e,visible)
  for(let j=0;j<600;j++){
   const x=cx+sym(half-.03),y=floor+rand()*3.43,f=1.003+rand()*10
   const point={x:e.x+(x-e.x)*f,y:e.y+(y-e.y)*f,z:e.z+distance*f}
   assert.ok(!door.blocked(point,point))
  }
  const outside={x:cx,y:floor+1,z:-69},inner={x:cx,y:floor+.32,z:-93.6}
  assert.ok(!door.blocked(outside,outside))
  door.update(e,away)
  assert.ok(!door.blocked(inner,inner))
  assert.ok(door.blocked(outside,outside))
 }
}

assert.ok(rejected>2000)
console.log('Visibility · doors, skylines and partial occlusion checked against',rejected*27,'sight lines')
