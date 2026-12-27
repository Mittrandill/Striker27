import assert from 'node:assert/strict'
import {Mesh,MeshStandardMaterial} from 'three'
import {looseEnds} from '../src/hair-motion.js'

// A quick change of direction followed by a quiet second. At the same
// times in the turn the loose ends should remain within a few millimetres.
function trial(cut,hz){
 const mesh=new Mesh(undefined,new MeshStandardMaterial()),m=mesh.material
 const tick=looseEnds(cut,.105,mesh,null)
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>'}
 m.onBeforeCompile(shader)
 const v=shader.uniforms.swing.value
 const depth={uniforms:{},vertexShader:'#include <begin_vertex>'}
 mesh.customDepthMaterial.onBeforeCompile(depth)
 assert.equal(depth.uniforms.swing.value,v)
 assert.ok(depth.vertexShader.includes('transformed+=bendHair'))
 const vals=[]
 for (let i=0;i<=hz*3;i++){
  const t=i/hz
  mesh.position.x=t<2?.57*(1-Math.cos(t*Math.PI*2)):0
  mesh.rotation.y=t<2?.65*Math.sin(t*Math.PI*2):0
  tick(1/hz)
  vals.push(v.clone())
 }
 mesh.position.x+=18
 tick(1/hz)
 assert.equal(v.length(),0,'teleport must reset '+cut)
 return vals
}

const styles=['pony','rope','plait','loose','straight','bangs','mullet','highbun','flow','bob','bobtail','bobcut','round','page','dreads']
for(const cut of styles){
 let prev
 for(const hz of [30,60,120]){
  const a=trial(cut,hz)
  const max=Math.max(...a.map(v=>v.length()))
  const strong=['pony','rope','plait'].includes(cut)
  assert.ok(max>.004&&max<(strong?.054:.027),cut+' '+hz+' swing '+max)
  assert.ok(a.at(-1).length()<.0005,'hair must settle for '+cut+' at '+hz+' Hz')
  if(prev)assert.ok(prev.every((v,i)=>v.distanceTo(a[2*i])<.006),cut+' frame step')
  prev=a
 }
}
assert.equal(looseEnds('buzz',.1,new Mesh()),undefined)
console.log('Loose ends · 15 hairstyles at 30, 60 and 120 Hz, shadow motion, rest and reset passed')
