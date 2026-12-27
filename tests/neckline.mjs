import assert from 'node:assert/strict'
import {playerStyle} from '../src/player-style.js'
import {bundle as build} from '../bundle.cjs'
import fs from 'node:fs'
// Exercise the production rig and clips without a browser texture decoder.
globalThis.self=globalThis
const bundle=await build({entryPoints:['src/people.js'],bundle:true,platform:'node',format:'cjs',
 write:false,metafile:true,loader:{'.glb':'binary','.gz':'binary'},plugins:[{name:'rig-only',setup(b){
  b.onLoad({filter:/team-kit\.js$/},({path})=>({contents:fs.readFileSync(path,'utf8')
   .replace('function print(', 'function print(){return null}\nfunction unused(')}))
  b.onLoad({filter:/people\.js$/},({path})=>({contents:fs.readFileSync(path,'utf8')
   .replace('let loading',"loader.register(p=>{p.assignTexture=async()=>null;return {name:'test'}});let loading")
   .replace('export function person','export { T,files,women };export {detailAtCamera,releaseDetail} from \'./human-detail.js\';export function person')}))
 }}]})

const mod={}
new Function('module',bundle.outputFiles[0].text)(mod)
const {T,files,women,person,loadPeople,detailAtCamera,releaseDetail}=mod.exports
const classic=process.argv.includes('--classic')
if(!classic)globalThis.strikerMetaHuman=fs.readFileSync('models/people/metahuman.bin').toString('base64')
await loadPeople()

const camera=new T.PerspectiveCamera(58,16/9,.05,300)
const point=(o,i)=>o.getVertexPosition(i,new T.Vector3()).applyMatrix4(o.matrixWorld)
let checks=0,maxGap=0
function check(q,level){
 const face=q.faceParts.find(o=>o.name==='head'),neck=q.faceParts.find(o=>o.name==='neck')
 const {links}=neck.geometry.userData
 let shirt
 q.actor.traverse(o=>{
  if(o.visible&&o.isSkinnedMesh&&o.material.name.endsWith('_body'))shirt=o
 })
 assert.ok(shirt)
 if(classic)level=2
 assert.equal(links.level,level)
 assert.equal(face.geometry.userData.level,level)
 function same(a,b){
  const d=a.distanceTo(b)
  assert.ok(d<.000005,shirt.material.name+' at LOD '+level+' gap '+d*1000+' mm')
  maxGap=Math.max(maxGap,d)
  checks++
 }
 for(const [k,i] of links.top.entries())same(point(neck,k),point(face,i))
 for(const [k,i] of links.hem.entries())same(point(neck,links.first+k),point(shirt,i))
}
function pose(q,scene,t){
 q.animate(1/30,t%5===0?4:1.33,0,'',t/30)
 q.faceControls(.79,.38,.67,1)
 q.tilt(q.head,.21*Math.cos(t),.81*Math.sin(t),.125*Math.cos(t*.71))
 scene.updateMatrixWorld(true)
}
for(const look of Object.keys(files)){
 const scene=new T.Scene()
 const cfg={look,identity:women.has(look)?810:814,skin:1}
 const q=person(scene,cfg)
 const distances=[[5,2],[1,0],[13,4],[24,5],[1,0],[5,2]]
 for(const [i,[d,lod]] of distances.entries()){
  camera.position.set(0,1.32,d)
  detailAtCamera(scene,camera,1)
  for(let j=0;j<6;j++){
   pose(q,scene,i*6+j)
   check(q,lod)
  }
 }
 releaseDetail(scene)
}
// Change the face and collar without replacing the bones in the
// portrait. Also exercise a change of costume during a walking cycle.
for(const studio of [true,false]){
 const scene=new T.Scene()
 const q=person(scene,{identity:77,skin:1,hero:true,portrait:studio,studio,street:true,appearance:playerStyle({face:0})})
 for(const [t,layer] of ['kit','brick','breeze','rain','kit'].entries()){
  const sign=t%2?-100:100
  if(studio)q.retouch(playerStyle({face:t+1,faceWidth:sign,faceHeight:-sign,volume:sign}))
  else{
   q.changeLayer(layer)
   camera.position.set(0,1.32,1)
   detailAtCamera(scene,camera,1)
  }
  pose(q,scene,t)
  check(q,0)
 }
 releaseDetail(scene)
}
console.log('Neckline ·',classic?'Classic':'MetaHuman',Object.keys(files).length,'rigs, distance changes, portrait changes and wardrobe passed.',checks,'seam pairs, max gap',+(maxGap*1e3).toFixed(6),'mm')
