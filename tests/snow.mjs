import assert from 'node:assert/strict'
import {Climate,forecast,fogDensity} from '../src/climate.js'
import {SnowPack,snowDepth,footing,roll,cruise} from '../src/snow.js'

for(let sky=0;sky<=6;sky++){
 const density=fogDensity(forecast({date:640,climate:{season:3,sky}}))
 assert.ok(Math.exp(-((density*130)**2))>.4,'Retain contrast on the far bank')
}
const dry=footing(0,0),powder=footing(.21,0),ruts=footing(.21,.85)
for(const key of ['walk','run','bike','car','brake'])assert.ok(powder[key]<dry[key])
assert.ok(ruts.walk>powder.walk&&ruts.brake<powder.brake)
assert.equal(snowDepth(0,1,3),0)
assert.ok(snowDepth(1,1,3)>snowDepth(.85,1,3))
const biome={date:420,climate:{season:1,sky:0}}
const weather=new Climate(biome)
biome.climate.sky=6
for(let i=0;i<200;i++)weather.update(biome,.033)
const carry=new Climate(structuredClone(biome))
assert.ok(carry.cover>.2&&carry.cover<.7)
assert.equal(carry.cover,weather.cover)

function brake(hz,grip){
 let speed=5,travel=0
 for(let i=0;i<hz*3;i++){
  const next=roll(speed,0,grip,1/hz,true)
  travel+=(speed+next)*.5/hz
  speed=next
 }
 assert.equal(speed,0)
 return travel
}
for(const hz of [30,60,120]){
 assert.ok(brake(hz,powder)>brake(hz,dry)*1.4)
 assert.ok(Math.abs(brake(hz,ruts)-brake(120,ruts))<.01)
 let speed=7,gap=10
 for(let j=0;j<hz*4;j++){
  speed=cruise(speed,7,gap,ruts,1/hz)
  gap-=speed/hz
  assert.ok(gap>=-1e-6)
 }
 assert.ok(speed<.01&&gap<.002)
}
for(const n of [480,768]){
 const field=new SnowPack(n)
 field.foot(0,0,0,1)
 const pressure=field.read(.106,.145)
 assert.ok(pressure>.8)
 for(const [x,z] of [[2,0],[4,-2],[0,2],[-2,-2],[0,0]]){
  field.follow(x,z)
  assert.equal(field.read(.106,.145),pressure)
  assert.equal(field.read(x+11,z-10),0)
 }
 const wheel={}
 for(let x=-3;x<=3.1;x+=.27)field.wheel(wheel,x,3,.062,208)
 for(let x=-2.96;x<=2.9;x+=.013)assert.ok(field.read(x,3)>.45,'Tyre gap')
 field.refill(10,1,0)
 assert.ok(field.read(.106,.145)<pressure)
 field.refill(30,1,0)
 assert.equal(field.read(.106,.145),0)
 field.foot(1,1,0,-1)
 field.follow(0,93)
 assert.equal(field.data.some(v=>v),false)
}
console.log('Snow depth, traction, braking, tracks, visibility and thaw passed at 30/60/120 Hz')
