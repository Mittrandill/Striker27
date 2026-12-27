import assert from 'node:assert/strict'
import {defaultSiren,passingAlert,passingSound} from '../src/passing-alert.js'
const w={c:{x:8,z:3},yaw:0}
const v={point:{x:0,z:0,yaw:0},urgent:true,rolling:true,speed:10}
const call={}
assert.equal(passingAlert(w,{...v,urgent:false},call),undefined)
assert.equal(passingAlert(w,{...v,rolling:false},call),undefined)
assert.equal(passingAlert(w,{...v,speed:1},call),undefined)
for(const flag of ['indoors','pastime','trip','recovery','conversation','station','home']){
 assert.equal(passingAlert({...w,[flag]:true},v,call),undefined)
}
for(const [x,z] of [[-8,1],[0,8],[9,8],[14,0],[55,2]])assert.equal(passingAlert({...w,c:{x,z}},v,call),undefined)
assert.deepEqual(call,{})
const cue=passingAlert(w,v,call)
assert.ok(cue.range>8&&cue.range<9&&cue.side<0)
for(let j=0;j<2000;j++)assert.equal(passingAlert(w,v,call),undefined)
assert.equal(passingAlert(w,v,JSON.parse(JSON.stringify(call))),undefined)
assert.ok(passingAlert({...w,c:{x:17,z:0,driving:true}},v,{}))
assert.ok(passingAlert({...w,c:{x:1,z:-11}},{...v,point:{x:0,z:0,yaw:Math.PI/2}},{}))
// A muted siren does not allocate any audio nodes.
passingSound(null,null,cue,0)
assert.ok(defaultSiren>0&&defaultSiren<30)
console.log('Street warning · quiet patrols, approaching traffic, one cue per call, mute and reload passed')
