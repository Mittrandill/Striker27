import assert from 'node:assert/strict'
import {bundle} from '../bundle.cjs'
import {Group} from 'three'
import {refineFace} from '../src/face-detail.js'
import {createCareer} from '../src/career.js'
import {upgradeCareer} from '../src/career-upgrade.js'
import {footballer} from '../src/squad.js'
import {roleSlot} from '../src/formations.js'
import {appearance} from '../src/identity.js'
import {playerStyle,previousStyle,shuffleStyle,shapes,complexions,eyes,beards,haircuts,cutGroups,studioTiles,adjustments,sliders} from '../src/player-style.js'

const mod={}
const code=await bundle({entryPoints:['src/heads.js'],platform:'node',bundle:true,write:false,format:'cjs',loader:{'.gz':'binary'}})
new Function('module',code.outputFiles[0].text)(mod)
const {loadHeads,headProfile,fittedHead}=mod.exports
await loadHeads()
const who=appearance({hero:true,identity:95,skin:1,hair:0})
const head=style=>headProfile(who.seed,playerStyle(style),19)
const invalid=playerStyle({skin:78,volume:400,freckles:-18,beard:'toString',cut:'constructor',iris:-54,face:Infinity,brows:NaN,color:'pink'})
assert.deepEqual(invalid,{...playerStyle(),volume:100})
assert.deepEqual(Object.values(adjustments).flat().sort(),Object.keys(sliders).sort())
assert.equal(Object.keys(sliders).length,42)
assert.equal(shapes.length,16)
assert.equal(Object.keys(haircuts).length,36)
assert.deepEqual(Object.values(cutGroups).flat().sort(),Object.keys(haircuts).sort())
assert.deepEqual(studioTiles,{face:0,cut:16,beard:52,brows:68,count:80,columns:8,rows:10})
assert.equal(Object.keys(beards).length,16)
assert.equal(complexions.length,14)
assert.equal(new Set(eyes.map(e=>e[1])).size,10)
assert.equal(head({linked:true,color:4,beardColor:2}).col,head({linked:true,color:4,beardColor:2}).whiskers)
assert.notEqual(head({linked:false,color:4,beardColor:2}).col,head({linked:false,color:4,beardColor:2}).whiskers)

// The 34 local features move vertices in the actual skinned face. The
// remaining controls are independent scales, pigments and grooming.
const shading=new Set(['faceWidth','faceHeight','warmth','freckles','volume','lipTone','beardLength','browSize'])
const dimensions=Object.keys(sliders).filter(k=>!shading.has(k))
const original=head({}).position('skin')
const maxDifference=(a,b)=>a.reduce((best,v,i)=>Math.max(best,Math.abs(v-b[i])),0)
for(const k of dimensions){
 const left=head({[k]:-100}).position('skin'),right=head({[k]:100}).position('skin')
 const range=maxDifference(left,right)
 assert.ok(range>.00005&&range<.1,k+' range '+range)
}
const bases=shapes.map((_,face)=>head({face}).position('skin'))
for(const [i,a] of bases.entries())for(const b of bases.slice(i+1))assert.ok(maxDifference(a,b)>.001)
function fit(p){
 const joint=new Group()
 const face=fittedHead(joint,[],p,{...who,cut:p.cut},{value:0})
 face.pose(.2,.4,.15,.1)
 assert.ok(face.parts.some(o=>o.name==='eyes')&&face.parts.some(o=>o.name==='head'))
 for(const part of face.parts){
  const g=part.geometry
  g.computeBoundingBox()
  assert.ok(Number.isFinite(g.boundingBox.max.length()+g.boundingBox.min.length())&&g.boundingBox.max.length()<.9,p.cut+' invalid part '+part.name)
  if(g.index)assert.ok(g.index.array.every(v=>v<g.attributes.position.count))
  else assert.equal(g.attributes.position.count%3,0)
  assert.ok(part.scale.x>.75&&part.scale.y>.72)
 }
 return face
}
let seed=178
const roll=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
for(const [i,cut] of Object.keys(haircuts).entries()){
 const style=playerStyle({...shuffleStyle(roll),cut,beard:Object.keys(beards)[i%Object.keys(beards).length],face:i%16,
  volume:i%2?100:-100,faceWidth:i%3?100:-100,faceHeight:i%2?-100:100})
 const f=fit(head(style))
 assert.equal(f.parts.some(p=>['hair','sculpt'].includes(p.name)),cut!=='none',cut)
}
for(const sign of [-100,100])fit(head(Object.fromEntries(dimensions.map(k=>[k,sign]))))
assert.deepEqual(head({}).position('skin'),original)
// The eye pivots and matching depth field must survive both a portrait
// refinement and a change of face between close and distance views.
for(let face=0;face<shapes.length;face++){
 const f=fit(head({face,eyeHeight:face%2?-100:100,eyeSpace:face%3?100:-100}))
 const skin=f.parts.find(o=>o.name==='head').geometry
 const eye=f.parts.find(o=>o.name==='eyes')
 const opening=eye.material.userData.opening
 assert.ok(opening.toArray().every(Number.isFinite)&&opening.y>0&&Math.abs(opening.z)<.3)
 f.look(.93,.08,.04)
 assert.deepEqual(eye.material.userData.look.toArray(),[.08,.04,.93])
 const fine=refineFace(skin)
 assert.equal(fine.index.count,skin.index.count*4)
 assert.equal(fine.attributes.depthField.count,fine.attributes.position.count)
 assert.equal(fine.attributes.depthField.normalized,true)
 assert.ok(fine.attributes.depthField.array.some(x=>x>92))
 assert.ok(fine.attributes.position.array.every(Number.isFinite))
 assert.ok(fine.attributes.normal.array.every(Number.isFinite))
 assert.equal(fine.morphAttributes.position.length,5)
 for(const [i,target] of fine.morphAttributes.position.entries()){
  assert.equal(target.count,fine.attributes.position.count)
  assert.equal(target.name,skin.morphAttributes.position[i].name)
 }
}
const leagueCuts=new Set()
for(let club=0;club<8;club++){
 const team=new Set()
 for(let i=0;i<11;i++){
  const p=headProfile(11*club+i)
  assert.equal(p.light.length,original.length/3*2)
  team.add(p.cut);leagueCuts.add(p.cut)
 }
 assert.equal(team.size,11,'repeated haircut in club '+club)
}
assert.ok(leagueCuts.size>=30)
for(let skin=0;skin<4;skin++)for(let hair=0;hair<5;hair++){
 const c=createCareer('Alex Rowan',0,0,7,skin,hair)
 const style=previousStyle(c),id=footballer(c.club,roleSlot(c.role),c).id
 const before=headProfile(id),after=head(style)
 assert.equal(after.cut,before.cut)
 assert.equal(after.skin,before.skin)
 const old=fit(before).parts.find(o=>o.name==='head').geometry.attributes.position.array
 const next=fit(after).parts.find(o=>o.name==='head').geometry.attributes.position.array
 assert.ok(maxDifference(old,next)<.000065,'existing career face '+skin+'/'+hair)
 const custom={...c,appearance:shuffleStyle(roll)}
 const back=upgradeCareer(JSON.parse(JSON.stringify(custom)))
 assert.deepEqual(footballer(c.club,roleSlot(c.role),back),footballer(c.club,roleSlot(c.role),c))
 assert.deepEqual(previousStyle(back),custom.appearance)
}
console.log('Player studio · 16 distinct bases, 34 real mesh controls, 36 cuts, 16 beard styles, 20 old appearances, save and gameplay invariants passed')
