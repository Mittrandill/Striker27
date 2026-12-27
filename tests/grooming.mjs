import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Group} from 'three'
import {bundle} from '../bundle.cjs'
import {appearance} from '../src/identity.js'
import {playerStyle,haircuts,beards} from '../src/player-style.js'
import {detailAtCamera,registerDetail,releaseDetail} from '../src/human-detail.js'

const classic=process.argv.includes('--classic')
const mod={}
const out=await bundle({entryPoints:['src/heads.js'],platform:'node',format:'cjs',
 bundle:true,write:false,loader:{'.gz':'binary'}})
new Function('module',out.outputFiles[0].text)(mod)
if(!classic)globalThis.strikerMetaHuman=readFileSync('models/people/metahuman.bin').toString('base64')
const {headProfile,fittedHead,loadHeads}=mod.exports
await loadHeads()
const cam=new PerspectiveCamera(58,16/9,.05,300)
const scene=new Scene()
function distance(d,frames=1){
 cam.position.set(0,1.32,d)
 while(frames-->0)detailAtCamera(scene,cam,1)
}
function make(style,id=77,cabin=false){
 const joint=new Group()
 scene.add(joint)
 const seat=cabin?new Group():null
 if(seat)joint.add(seat)
 const a=appearance({identity:id,hero:!!style,skin:1})
 a.deferHair=true
 const f=fittedHead(seat||joint,[],headProfile(id,style&&playerStyle(style),21),a,{value:0})
 registerDetail(scene,joint,f.parts,false,seat)
 const parts=Object.fromEntries(f.parts.map(o=>[o.name,o]))
 return {joint,seat,f,...parts}
}
function inspect(o){
 const {geometry:g,name}=o
 const count=g.attributes.position.count
 assert.ok(g.index.count&&g.index.count%3===0,name+' incomplete triangles')
 for(const n of g.index.array)if(n>=count)assert.fail(name+' invalid index '+n+' / '+count)
 for(const a of [...Object.values(g.attributes),...Object.values(g.morphAttributes).flat()]){
  assert.equal(count,a.count,name)
  if(a.array instanceof Float32Array)for(const x of a.array)if(!Number.isFinite(x))assert.fail(name+' NaN')
 }
 const n=g.attributes.normal
 let unit=0
 for(let i=0;i<count;i++){
  const r=n.getX(i)**2+n.getY(i)**2+n.getZ(i)**2
  if(Math.abs(r-1)<.018)unit++
 }
 assert.ok(unit>count*.97,name+' invalid normals '+(count-unit)+' / '+count)
 g.computeBoundingBox()
 assert.ok(g.boundingBox.max.y<.5&&g.boundingBox.min.y>-.39,name+' outside head')
}
const signature=g=>g.attributes.position.array.filter((_,k)=>k%971===0).join(',')
const seen=new Set(),seenBeards=new Set()
const densities=[]
function checkFibres(o,cut){
 const g=o.geometry,{root,sweep}=g.attributes
 const {steps,rows,density}=g.userData
 assert.ok(g.isInstancedBufferGeometry&&g.index.count===steps*6)
 assert.ok(density>=5200&&density<=15500&&steps*density<=214000,cut+' strand budget')
 assert.equal(root.count,density)
 assert.equal(sweep.count,density)
 const paths=new Set()
 for(let i=0;i<density;i++){
  const j=root.getX(i)
  assert.ok(Number.isInteger(j)&&j>=0&&j<rows)
  assert.ok(sweep.getZ(i)>0&&sweep.getZ(i)<.34)
  paths.add(j)
 }
 assert.ok(paths.size>rows*.9,cut+' guide distribution')
 const shader={uniforms:{},vertexShader:'#include <beginnormal_vertex>\n#include <begin_vertex>\n#include <project_vertex>',fragmentShader:''}
 o.material.onBeforeCompile(shader)
 const texture=shader.uniforms.guidePath.value
 const {width,height,data}=texture.image
 assert.equal(height,rows)
 assert.equal(width,3*(steps+1))
 for(let i=0;i<data.length;i+=12){
  const size=Math.hypot(data[i],data[i+1],data[i+2])
  if(!Number.isFinite(size)||size>.5)assert.fail(cut+' unbounded strand')
  for(const k of [i+4,i+8]){
   const r=Math.hypot(data[k],data[k+1],data[k+2])
   if(!(Math.abs(r-1)<.002))assert.fail(cut+' invalid frame at '+k+' ('+r+')')
  }
 }
 cam.updateMatrixWorld()
 const sample=h=>{o.onBeforeRender({getCurrentViewport:v=>v.set(0,0,1280,h)},scene,cam,g);return g.instanceCount}
 const close=sample(2400)
 const far=sample(360)
 assert.equal(close,density)
 assert.ok(far>0&&far<close*.24)
 densities.push(density)
 return shader.uniforms.guidePath
}
for(const [i,cut] of Object.keys(haircuts).entries()){
 const beard=Object.keys(beards)[i%Object.keys(beards).length]
 const q=make({cut,beard,face:i%16,flip:!!(i%2),color:i%13,volume:i%3*100-100,beardLength:58})
 const {joint,sculpt,hairline,filaments}=q
 joint.visible=false
 distance(1)
 if(cut==='none')assert.ok(!sculpt&&!hairline&&!filaments)
 else{
  assert.ok(sculpt&&hairline&&filaments,cut)
  assert.equal(filaments.geometry.instanceCount,0)
  assert.equal(sculpt.geometry.index.count,0)
  assert.equal(sculpt.userData.cap,undefined)
 }
 joint.visible=true
 distance(5)
 if(sculpt){
  inspect(sculpt)
  assert.equal(sculpt.userData.cap.cut,cut)
  assert.equal(hairline.geometry.index.count,0)
 }
 const base=sculpt?.geometry
 let paths
 const regular=q.beard?.geometry
 distance(1)
 if(sculpt){
  inspect(sculpt)
  inspect(hairline)
  paths=checkFibres(filaments,cut)
  const state=signature(sculpt.geometry)
  assert.ok(!seen.has(state),'duplicate '+cut)
  seen.add(state)
 }
 q.f.pose(.51,0,0,.97)
 if(beard==='clean')assert.ok(!q.beard)
 else{
  inspect(q.beard)
  assert.ok(q.beard.geometry.index.count>regular.index.count)
  assert.deepEqual(q.beard.morphTargetInfluences,q.head.morphTargetInfluences.slice(1,3))
  assert.ok(q.beard.geometry.morphAttributes.position.every(a=>a.array.some(Math.abs)))
  seenBeards.add(beard)
 }
 distance(24)
 if(sculpt){
  inspect(sculpt)
  assert.ok(sculpt.geometry.index.count<base.index.count,cut+' lacks a distant shape')
  assert.equal(hairline.geometry.index.count,0)
 }
 releaseDetail(scene)
 if(paths)assert.equal(paths.value,null)
 scene.remove(joint)
}
assert.equal(seenBeards.size,Object.keys(beards).length-1)

// Walk away or hide the driver independently of their car. The light
// silhouette survives. A second visit must recover exactly the same
// roots and curls, without retaining the original heavy geometry.
for(const cabin of [true,false]){
 const {joint,seat,sculpt,hairline,filaments}=make(null,203,cabin)
 const actor=seat||joint
 actor.visible=false
 distance(1,150)
 assert.equal(sculpt.geometry.index.count,0)
 actor.visible=true
 distance(1)
 const first=sculpt.geometry,edge=hairline.geometry
 const copy=signature(first),tips=signature(edge)
 const fibres=filaments.geometry.attributes.root.array.slice()
 let evicted=0
 for(const g of [first,edge,filaments.geometry])g.addEventListener('dispose',()=>evicted++)
 distance(25)
 const far=sculpt.geometry
 actor.visible=false
 distance(1,160)
 assert.equal(evicted,3)
 assert.ok(!sculpt.userData.cap)
 actor.visible=true
 distance(25)
 assert.equal(sculpt.geometry,far)
 distance(1)
 assert.notEqual(sculpt.geometry,first)
 assert.equal(signature(sculpt.geometry),copy)
 assert.equal(signature(hairline.geometry),tips)
 assert.deepEqual(filaments.geometry.attributes.root.array,fibres)
 releaseDetail(scene)
 scene.remove(joint)
}
console.log('Individual strands at full scale',Math.min(...densities),'to',Math.max(...densities),'across',densities.length,'cuts')
const data=gunzipSync(readFileSync('models/people/heads.gz'))
const {people}=JSON.parse(data.subarray(4,4+data.readUInt32LE(0)).toString())
const ids=Object.keys(people)
for(let team=0;team<8;team++){
 const cuts=Array.from({length:11},(_,i)=>headProfile(team*11+i).cut)
 assert.equal(new Set(cuts).size,11,'teammates with same haircut in '+team)
}
console.log('Grooming ·',classic?'Classic':'MetaHuman',Object.keys(haircuts).length,'haircuts,',Object.keys(beards).length,'facial hair options,',
 ids.length,'identities, portrait, walking, distant and driver transitions passed.')
