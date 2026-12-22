import assert from 'node:assert/strict'
import {bundle as build} from '../bundle.cjs'
import fs from 'node:fs'
import {jumpDuration,jumpAt} from '../src/stride.js'

// Exercise the production rig and clips without a browser texture decoder.
globalThis.self=globalThis
const bundle=await build({entryPoints:['src/people.js'],bundle:true,platform:'node',format:'cjs',
 write:false,loader:{'.glb':'binary'},plugins:[{name:'rig-only',setup(b){
  b.onLoad({filter:/people\.js$/},({path})=>({contents:fs.readFileSync(path,'utf8')
   .replace('let loading',"loader.register(p=>{p.assignTexture=async()=>null;return {name:'test'}});let loading")
   .replace('export function person','export { T,files };export function person')}))
 }}]})
const mod={}
new Function('module',bundle.outputFiles[0].text)(mod)
const {loadPeople,person,T}=mod.exports
await loadPeople()
const at=(q,id)=>q.actor.getObjectByName('Bip01_'+id).getWorldPosition(new T.Vector3())
const distance=(a,b)=>a.distanceTo(b)
const rigs=Object.keys(mod.exports.files)
for(const id of rigs){
 const q=person(new T.Group(),{look:id,serial:0})
 assert.ok(q?.actor,id+' loaded')
 const knee=at(q,'L_Calf').distanceTo(at(q,'L_Foot'))
 for(const speed of [1.16,1.68,3.76,5.16,7.8]){
  const dt=1/60
  for(let i=0;i<60;i++)q.animate(dt,speed)
  let low=Infinity,high=-Infinity,steps=0,prior=null,jerk=0,contact=0,slide=0
  for(let i=0;i<180;i++){
   if(q.animate(dt,speed))steps++
   const toe=at(q,'L_Toe0'),foot=at(q,'L_Foot')
   const footHeight=Math.min(foot.y-.1,toe.y)
   low=Math.min(low,footHeight);high=Math.max(high,footHeight)
   if(prior){
    jerk=Math.max(jerk,distance(foot,prior))
    if(foot.y<.112&&prior.y<.112){
     contact++;slide+=Math.abs(foot.z-prior.z+speed*dt)
    }
   }
   prior=foot
   assert.ok(Math.abs(knee-distance(foot,at(q,'L_Calf')))<.001,id+' shin length')
  }
  if(process.argv.includes('--trace'))console.log(id,speed,...[low,high,jerk,steps,contact,slide/Math.max(1,contact)].map(n=>+n.toFixed(3)))
  assert.ok(steps>=3&&steps<16)
  assert.ok(low>-.084&&high>.044&&jerk<.37,id+' foot arc')
 }
 let highest=0,landings=0
 for(let i=0;i<75;i++){
  const state=jumpAt(jumpDuration-i/60)
  q.root.position.y=state?.height||0
  highest=Math.max(highest,q.root.position.y)
  if(q.animate(1/60,3.4,0,state?'jump':'',1+i/60,state)==='land'){
   assert.equal(state?.air,1,id+' lands at first ground contact')
   assert.ok(i===0||jumpAt(jumpDuration-(i-1)/60).air<1)
   landings++
  }
  assert.ok(at(q,'R_Toe0').y>-.08)
 }
 assert.equal(landings,1)
 assert.ok(highest>.48&&highest<.51)
 // Observe one complete stroke after the shoulder and hip blends settle.
 // In swimmer space +Y is along the direction of travel.
 for(const drive of [0,1]){
  let reach=-Infinity,back=Infinity,previous=null,maxDelta=0
  const upper=distance(at(q,'L_UpperArm'),at(q,'L_Forearm'))
  for(let i=0;i<152;i++){
   const angle=i*Math.PI/36
   q.animate(1/60,drive*1.3,0,'swim',angle,null,0,drive)
   const hand=at(q,'L_Hand'),shoulder=at(q,'L_UpperArm')
   assert.ok(Math.abs(upper-distance(shoulder,at(q,'L_Forearm')))<.001,id+' upper arm')
   if(i<76)continue
   reach=Math.max(reach,hand.y-shoulder.y)
   back=Math.min(back,hand.y-shoulder.y)
   if(previous)maxDelta=Math.max(maxDelta,distance(hand,previous))
   previous=hand
  }
  assert.ok(maxDelta<.19,id+' smooth stroke '+maxDelta)
  assert.ok(drive?reach>.39&&back<-.36:reach-back<.44,id+' reach or tread '+reach+' '+back)
 }
}
console.log(rigs.length,'rigs · five speeds · jump, landing, stride, limb lengths, crawl and tread passed')
