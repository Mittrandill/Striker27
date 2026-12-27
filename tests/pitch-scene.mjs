import assert from 'node:assert/strict'
import * as T from 'three'
import {forecast} from '../src/climate.js'
import {daylight,positionLights} from '../src/daylight.js'
import {trainingLamps,lightHeight} from '../src/training-light.js'
import {lightVolume,lampLevel} from '../src/street-lights.js'
import {arenaMix,matchLight} from '../src/match-light.js'
import {wearMap,trackStuds} from '../src/pitch-wear.js'
import {projectedShades} from '../src/field-shades.js'
import {fibreTile} from '../src/turf-fibres.js'

const scene=new T.Scene()
scene.fog=new T.FogExp2()
const rig={sun:new T.DirectionalLight(),hemi:new T.HemisphereLight(),offset:new T.Vector3()}
const path=daylight(),banks=matchLight(scene,rig,1)
for(let sky=0;sky<7;sky++){
 let prev=0
 for(let date=0;date<1440;date+=2){
  const v=forecast({date,climate:{sky,season:1,time:-1}})
  const {power}=arenaMix(v)
  assert.ok(power>=0&&power<=1)
  if(date)assert.ok(Math.abs(prev-power)<.08,'lamp fade')
  if(!sky&&date===724)assert.equal(power,0)
  if(date<300||date>1280)assert.equal(power,1)
  positionLights(path,v)
  banks.update(v,path,0)
  assert.ok(rig.sun.position.y>20)
  assert.ok(rig.sun.intensity+rig.hemi.intensity>2.24)
  assert.ok(Number.isFinite(scene.fog.density))
  prev=power
 }
}
// The illuminated rectangle follows the four practice poles. Check
// both goal mouths, the touchlines, and the spill outside each corner.
const ground=new T.Scene()
const sources=trainingLamps(ground,{x:-120,z:-58})
assert.equal(sources.length,4)
assert.deepEqual(sources,ground.userData.fixtures.map(p=>[p.x,p.z]))
assert.equal(lampLevel(.96),0)
assert.equal(lampLevel(0),1)
assert.ok(lampLevel(.47)>lampLevel(.52))
for(let q=0;q<=2;q++){
 const volume=lightVolume(ground.userData.fixtures,q,512,{minimum:[-168,-1,-122],extent:[96,12,128]})
 const {width:w,height:h,depth:d,data:raw}=volume.image
 const energy=(x,z)=>{
  const cell=Math.floor((x+48)*w/96)+w*(Math.floor(h/12)+h*Math.floor((z+64)*d/128))
  const alpha=raw[cell*4+3]
  if(!alpha)return 0
  const cosine=Math.max(0,2*raw[cell*4+1]/alpha-1)
  return 3.6*(alpha/255)**2*(.172+.865*cosine)
 }
 for(let j=-8;j<=8;j++)for(let i=-6;i<=6;i++){
  const lux=energy(i*34/6,j*52.5/8)
  assert.ok(lux>.46&&lux<1.37,'Uniform coverage across the training pitch')
 }
 for(const s of [-1,1]){
  assert.equal(energy(s*42,2),0)
  assert.equal(energy(1,s*61),0)
 }
 volume.dispose()
}
const pixels=fibreTile()
assert.deepEqual(fibreTile(),pixels)
for(let c=0;c<4;c++){
 const stripe=pixels.filter((n,i)=>i%4===c)
 const mean=stripe.reduce((a,b)=>a+b)/stripe.length
 assert.ok(mean>88&&mean<168)
 assert.ok(stripe.reduce((a,n)=>Math.max(a,n))-stripe.reduce((a,n)=>Math.min(a,n))>87)
}
const wear=wearMap()
assert.ok(!wear.upload())
wear.stamp(0,0,21,23,.5,1)
assert.equal(wear.upload(),false,'ignore a teleport')
wear.stamp(-1.44,1.51,-1.96,1.53,.16,.63)
assert.equal(wear.upload(),true)
const data=wear.map.image.data
const average=()=>data.reduce((a,b)=>a+b)
const first=average()
assert.ok(first>160)
wear.stamp(-1.44,1.51,-1.96,1.53,.16,.63)
assert.ok(average()>first&&average()<2*first)
wear.stamp(-159,-66,-158.2,-66,.13,.36)
assert.ok(wear.upload())
assert.ok(!wear.upload())

const root=new T.Group(),bones={}
for(const name of ['LFoot','LToe0','LCalf','Spine1','Pelvis','Head']){
 const joint=bones[name]=new T.Object3D()
 joint.position.y={LFoot:.097,LToe0:.039,LCalf:.45,Spine1:1.3,Pelvis:.894,Head:1.67}[name]
 if(name==='LToe0')joint.position.z=.23
 root.add(joint)
}
const actors=[{root,bones}],paint=wearMap(),tread=trackStuds(actors,paint)
const {mesh,update}=projectedShades(actors,1)
root.updateMatrixWorld()
update(0,path.key)
assert.equal(mesh.geometry.instanceCount,1,'one grounded foot')
update(1,path.key)
assert.equal(mesh.geometry.instanceCount,21,'five limb segments and four lamps')
const projected=mesh.geometry.attributes.endpoints
assert.ok(projected.array.every(Number.isFinite))
const tip=projected.getY(0)
root.position.y=1;root.updateMatrixWorld()
update(1,path.key)
assert.equal(mesh.geometry.instanceCount,20,'no airborne boot print')
assert.notEqual(projected.getY(0),tip)
root.visible=false;update(1,path.key)
assert.equal(mesh.visible,false)
root.visible=true;root.position.y=0
for(let i=0;i<=6;i++){
 root.updateMatrixWorld();tread(i/10,.5,.5)
}
assert.ok(!paint.map.image.data.some(Boolean),'standing still')
for(let i=7;i<=19;i++){
 root.position.z+=.29
 root.updateMatrixWorld();tread(i/10,.5,.5)
}
const previousPosition=root.position.clone()
const parent=new T.Group()
parent.add(root)
parent.updateMatrixWorld(true)
const practice=projectedShades([],1,.015,sources,lightHeight,14)
practice.bind(actors)
root.position.set(-120,0,-58)
parent.updateMatrixWorld(true)
practice.update(1,path.key)
assert.equal(practice.mesh.geometry.instanceCount,21)
parent.visible=false
practice.update(1,path.key)
assert.equal(practice.mesh.visible,false)
parent.remove(root);root.position.copy(previousPosition);root.updateMatrixWorld(true)
const marks=paint.map.image.data.filter(Boolean).length
assert.ok(marks>10&&marks<300)
bones.Pelvis.position.y=.28;bones.Spine1.position.y=.34
root.updateMatrixWorld();tread(2,.9,0)
assert.ok(paint.map.image.data.filter(Boolean).length>marks,'keeper landing')
console.log('Arena · sun and floodlight transition, grass texture, stud marks, landings and projected shadows passed')
