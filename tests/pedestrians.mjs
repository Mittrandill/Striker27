import assert from 'node:assert/strict'
import {followPath,groundStep,passPeople,pedestrian,walkerMotion} from '../src/pedestrians.js'

const person=(x,z)=>({x,z,q:{root:{position:{x,z},rotation:{y:0}}}})
const near=(actual,expected,tol=.00001)=>assert.ok(Math.abs(actual-expected)<tol,actual+' vs '+expected)
for(const hz of [24,30,60,120]){
 const dt=1/hz,s=walkerMotion(),ice=walkerMotion(),hop=walkerMotion()
 for(let i=0;i<Math.round(hz/4);i++){
  groundStep(s,0,1,5.16,dt)
  groundStep(ice,0,1,5.16,dt,1)
 }
 assert.ok(s.vz>2.95&&s.vz<=3.37&&ice.vz<2)
 Object.assign(hop,s)
 for(let i=0;i<Math.round(hz*.16);i++){
  groundStep(s,0,-1,5.16,dt)
  groundStep(hop,0,-1,5.16,dt,0,true)
 }
 assert.ok(s.vz<1&&hop.vz>2.45)
 const a=person(-6,0),b=person(6,0)
 const world={c:{x:0,z:-40},walkers:[a,b]}
 let closest=Infinity
 for(let i=0;i<hz*4;i++){
  pedestrian(world,a,1,0,3.76,dt)
  pedestrian(world,b,-1,0,3.76,dt)
  closest=Math.min(closest,Math.hypot(a.x-b.x,a.z-b.z))
 }
 assert.ok(closest>.61&&a.x>7&&b.x< -7)
 world.walkers=[person(0,0)]
 const slide=passPeople(world,.59,0,-.15,.09)
 near(slide.x,.57);near(slide.z,.09)
 assert.ok(world.walkers[0].flinch>0)
 near(passPeople(world,.46,0,.19,0).x,.65)
 // Occupy a turnaround and run multiple laps, including two sharp bends.
 const o=person(-4,0),v={o,path:[[-4,0],[3,0,1.25],[3,3],[-4,3]],j:1,rest:0}
 world.c={x:3,z:0};world.walkers=[o]
 let laps=0,slow=false
 for(let i=0;i<hz*32;i++){
  const old=o.x
  if(followPath(world,v,dt,3.76)&&v.j===1)laps++
  assert.ok(Math.abs(o.x-old)<3.77*dt)
  if(o.z>2.64&&o.x>2.8&&o.pace<2.7)slow=true
 }
 assert.ok(laps>=3&&slow)
}
console.log('Pedestrian inertia, snow, jumps, passing shoulders, sharp corners and occupied stops passed at 24/30/60/120 Hz')
