import assert from 'node:assert/strict'
import {Group,Scene,PerspectiveCamera} from 'three'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {bundle} from '../bundle.cjs'
import {people} from '../src/cast-list.js'
import {appearance} from '../src/identity.js'
import {shapes,playerStyle,sliders} from '../src/player-style.js'
import {registerDetail,detailAtCamera,releaseDetail} from '../src/human-detail.js'

const module={}
const output=await bundle({entryPoints:['src/heads.js'],platform:'node',bundle:true,write:false,format:'cjs',loader:{'.gz':'binary'}})
new Function('module',output.outputFiles[0].text)(module)
const {loadHeads,fittedHead,headProfile}=module.exports
const read=file=>readFileSync('models/people/'+file)
const manifest=b=>JSON.parse(b.subarray(4,4+b.readUInt32LE(0)).toString())
const old=manifest(gunzipSync(read('heads.gz')))
const packed=read('metahuman.bin')
const cast=manifest(packed)
const keys=[...Object.keys(old.people),...shapes.map((_,i)=>'p'+i)]
assert.deepEqual(Object.keys(cast.people).sort(),[...keys].sort())
assert.ok(people.every(p=>cast.people[p.id]))
globalThis.strikerMetaHuman=packed.toString('base64')
await loadHeads()
assert.equal(globalThis.strikerMetaHuman,undefined)
const elapsed=performance.now()
function finite(a){
 for(let i=0;i<a.length;i++)if(!Number.isFinite(a[i]))return false
 return true
}
const topology={0:22523,2:5698,4:1245,5:529}
function figure(key,changes={}){
 const actor=key.startsWith('p')
 const id=actor?77:+key
 const style=actor?playerStyle({face:+key.slice(1),...changes}):null
 const joint=new Group()
 const p=headProfile(id,style,19)
 const a=appearance({identity:id,skin:1,hero:actor})
 const f=fittedHead(joint,[],p,a,{value:0})
 const parts=Object.fromEntries(f.parts.map(o=>[o.name,o]))
 assert.equal(parts.head.userData.metaId,key)
 return {f,joint,...parts}
}
const checkedTopology=new Set()
function closedSkull(g,key){
 const {seams,rim,level}=g.userData
 const p=g.attributes.position,count=p.count
 const weld=!checkedTopology.has(level)&&Uint16Array.from({length:count},(_,i)=>i)
 // Walk, speak, blink and look up or sideways. No variant of a point
 // along the hair part, lips, ears or nape may move on its own.
 const channels=[p,g.attributes.normal,g.attributes.depthField,...g.morphAttributes.position,...g.morphAttributes.normal||[]]
 for(let k=0;k<seams.length;){
  const n=seams[k++],a=seams[k]
  for(let j=1;j<n;j++){
   const b=seams[k+j]
   if(weld)weld[b]=a
   for(const attr of channels){
    const m=attr.itemSize,data=attr.array
    for(let d=0;d<m;d++){
     if(data[m*a+d]!==data[m*b+d])assert.fail(key+' split at LOD '+level+' '+a+'/'+b+' channel '+channels.indexOf(attr))
    }
   }
  }
  k+=n
 }
 for(const i of rim)for(const {array} of g.morphAttributes.position)
  assert.ok(!array[3*i]&&!array[3*i+1]&&!array[3*i+2],'jaw reaches collar '+key)
 if(!weld)return
 const boundary=new Set(),index=g.index.array
 function edge(i,j){
  const a=weld[i],b=weld[j]
  const id=Math.min(a,b)*count+Math.max(a,b)
  if(!boundary.delete(id))boundary.add(id)
 }
 for(let i=0;i<index.length;i+=3){
  edge(index[i],index[i+1]);edge(index[i+1],index[i+2]);edge(index[i+2],index[i])
 }
 assert.equal(boundary.size,rim.length)
 for(let i=0;i<rim.length;i++)edge(rim[i],rim[(i+1)%rim.length])
 assert.equal(boundary.size,0,'open edge outside collar')
 checkedTopology.add(level)
}
const seen=new Set()
let base
for(const key of keys){
 const {f,head,joint,eyes,teeth,lashes}=figure(key)
 for(const part of [head,eyes,teeth,lashes]){
  assert.ok(part&&part.parent===joint,key+' missing a face component')
  assert.ok(finite(part.geometry.attributes.position.array))
 }
 const opening=eyes.material.userData.opening
 assert.ok(opening.toArray().every(Number.isFinite)&&opening.y>0)
 f.pose(.55,.1,.3,.67);f.look(.92,.013,-.03)
 assert.equal(head.material.userData.closure.value,.92)
 assert.equal(head.morphTargetInfluences[0],lashes.morphTargetInfluences[0])
 assert.equal(head.morphTargetInfluences[1],teeth.morphTargetInfluences[0])
 assert.deepEqual(eyes.material.userData.look.toArray(),[.013,-.03,.92])
 const scene=new Scene(),cam=new PerspectiveCamera(58,16/9,.05,300)
 scene.add(joint)
 registerDetail(scene,joint,f.parts,false)
 const normal=head.geometry
 if(key==='p0')base=normal.attributes.position.array.slice()
 const mark=normal.attributes.position.array.filter((_,i)=>i%317===0).join(',')
 assert(!seen.has(mark),'duplicate sculpt '+key)
 seen.add(mark)
 const weights=head.morphTargetInfluences.slice()
 for(const [distance,level] of [[1,0],[3.58,0],[4.2,2],[13,4],[25,5],[5,2]]){
  cam.position.set(0,1.32,distance)
  detailAtCamera(scene,cam,1)
  const g=head.geometry,count=topology[level]
  assert.equal(g.userData.level,level)
  assert.equal(g.attributes.position.count,count)
  assert.deepEqual(head.morphTargetInfluences,weights)
  if(distance===3.58||distance===5)continue
  closedSkull(g,key)
  for(const name of ['normal','position','uv','mhUV','depthField','whisker']){
   const attr=g.attributes[name]
   assert.equal(attr.count,count)
   assert.ok(finite(attr.array),key+' / '+name)
  }
  if(key==='0')assert(g.index.array.every(i=>i<count))
  assert.equal(eyes.layers.isEnabled(0),true)
  assert.equal(lashes.layers.isEnabled(0),level<4)
  assert.equal(teeth.layers.isEnabled(0),level<5)
  assert.equal(eyes.geometry.attributes.position.count,level===5?100:level===4?244:1604)
  assert.equal(eyes.geometry.attributes.pivot.count,eyes.geometry.attributes.position.count)
  if(level===4)assert(teeth.geometry.index.count/3<280)
  f.look(.92,.013,-.03)
  assert.equal(head.morphTargetInfluences[0],lashes.morphTargetInfluences[0])
  assert.equal(g.morphAttributes.position.length,5)
  for(const a of [...g.morphAttributes.position,...g.morphAttributes.normal||[]]){
   assert.equal(a.count,count)
   assert.ok(finite(a.array))
  }
  for(const n of Object.values(g.userData.features))assert(n>=0&&n<count)
 }
 releaseDetail(scene)
 assert.equal(head.geometry,normal)
}
const materialOrScale=['faceWidth','faceHeight','warmth','freckles','volume','lipTone','beardLength','browSize']
const moves=Object.keys(sliders).filter(k=>!materialOrScale.includes(k))
const vector=style=>{
 const {head}=figure('p0',style)
 closedSkull(head.geometry,JSON.stringify(style))
 return head.geometry.attributes.position.array
}
for(const k of moves){
 const a=vector({[k]:-100}),b=vector({[k]:100})
 const diff=a.reduce((d,v,i)=>Math.max(d,Math.abs(v-b[i])),0)
 assert.ok(diff>.00004&&diff<.11,k+' '+diff)
}
for(const sign of [-100,100]){
 const extreme=figure('p7',Object.fromEntries(Object.keys(sliders).map(k=>[k,sign])))
 for(const level of [0,2,4,5])closedSkull(extreme.head.userData.metaLevel(level),'extreme '+sign)
 for(const {geometry} of extreme.f.parts){
  geometry.computeBoundingBox()
  assert.ok(geometry.boundingBox.max.length()<.9&&geometry.boundingBox.min.length()<.9)
 }
}
assert.deepEqual(vector({}),base)
console.log('MetaHuman ·',keys.length,'sculpts,',people.length,'named people,',moves.length,'shape sliders, eye and jaw movement, 4 detail levels and restoration passed in',Math.round(performance.now()-elapsed),'ms')
