import assert from 'node:assert/strict'
import * as T from 'three'
import {Scaler} from '../src/optics.js'
import {primeMaterials} from '../src/first-draw.js'

const camera=new T.PerspectiveCamera()
const level=new T.Scene(),fleet=new T.Group(),sun=new T.DirectionalLight()
level.add(fleet,sun)
const program={},next={},background={},active={texture:{type:T.HalfFloatType}}
let calls=0,dropped=0,fail=false,target=active
const slots=new Map()
function add(parent,g,p){
 const o=new T.Mesh(g,new T.MeshStandardMaterial())
 parent.add(o)
 slots.set(o.material,{currentProgram:p})
 return o
}
const body=add(fleet,new T.BoxGeometry(),program)
const trim=add(fleet,new T.PlaneGeometry(),program)
const store=add(level,new T.PlaneGeometry(),background)
const skipped=add(level,new T.BoxGeometry(),{})
store.material.userData.prewarm=true
body.visible=false
fleet.visible=false
const mock={
 shadowMap:{autoUpdate:true,needsUpdate:true},
 properties:slots,
 getRenderTarget:()=>target,
 setRenderTarget:t=>{target=t},
 render(scene,cam){
  calls++
  assert.equal(cam,camera)
  assert.equal(target.width,4)
  assert.equal(target.texture.type,T.HalfFloatType)
  target.addEventListener('dispose',()=>dropped++)
  assert.equal(this.shadowMap.needsUpdate,false)
  assert.equal(this.shadowMap.autoUpdate,false)
  assert.ok(scene.children.includes(sun))
  const visible=scene.children.filter(c=>c.isMesh)
  assert.equal(visible.length,1)
  const proxy=visible[0]
  assert.equal(proxy.frustumCulled,false)
  assert.notEqual(proxy,trim)
  assert.equal(proxy.geometry,calls===1?trim.geometry:calls===2?store.geometry:body.geometry)
  if(fail)throw Error('Synthetic draw failure')
 }
}
primeMaterials(mock,level,camera,fleet)
primeMaterials(mock,level,camera,fleet)
assert.equal(calls,1,'One draw per linked program')
primeMaterials(mock,level,camera,level)
assert.equal(calls,2)
assert.equal(!!skipped.material.userData.prewarm,false)
slots.get(body.material).currentProgram=next
fail=true
assert.throws(()=>primeMaterials(mock,level,camera,fleet),/Synthetic draw failure/)
assert.equal(target,active)
assert.deepEqual(mock.shadowMap,{autoUpdate:true,needsUpdate:true})
fail=false
primeMaterials(mock,level,camera,fleet)
assert.equal(calls,4)
assert.equal(dropped,calls)
assert.equal(sun.parent,level)
assert.equal(body.parent,fleet)
assert.ok(!body.visible&&!fleet.visible)

{
 // A full-size frame and its scaled counterpart must hit the same
 // render target and material program, including the first-person view.
 const scaler=new Scaler({capabilities:{maxSamples:8}})
 const passes=[]
 let width=800,height=500,active=null,releases=0
 const renderer={
  getDrawingBufferSize:v=>v.set(width,height),
  setRenderTarget:t=>{active=t},
  render:s=>passes.push([s===level,active,active?.samples])
 }
 scaler.color.addEventListener('dispose',()=>releases++)
 function check(scale,lens){
  passes.length=0
  camera.userData.headLens=lens
  scaler.draw(renderer,level,camera,scale)
  assert.equal(passes.length,2)
  assert.ok(passes[0][0]&&passes[0][1]===scaler.color)
  assert.equal(passes[0][2],scale===1?4:0)
  assert.equal(passes[1][1],null)
  assert.equal(scaler.color.texture.colorSpace,T.SRGBColorSpace)
  assert.equal(scaler.color.width,Math.round(width*scale))
  assert.equal(scaler.color.height,Math.round(height*scale))
 }
 check(1,0)
 check(.7,0)
 const count=releases
 width=560;height=350
 check(1,0)
 assert.equal(releases,count+1,'Same size, changed sample count')
 check(1,1)
 assert.equal(releases,count+1,'No reallocation on a head camera switch')
 check(.9,1)
 scaler.dispose()
}
level.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
console.log('First draw · program reuse, hidden vehicles, independent target, shadows, adaptive scaling and retry passed')
