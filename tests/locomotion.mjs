import {HeadView,setCamera} from '../src/head-view.js'
import {animateFootballer} from '../src/football-motion.js'
import {makePlayer} from '../src/career.js'
import {Match} from '../src/match.js'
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
 // The lid tracks move on the sockets' local X axis on these rigs.
 for(const mesh of q.faceParts)assert.equal(mesh.geometry.attributes.portrait?.count,mesh.geometry.attributes.position.count,id+' portrait')
 const lids=['LEyeBlinkTop','REyeBlinkTop','LEyeBlinkBottom','REyeBlinkBottom'].map(k=>q.bones[k])
 const rest=lids.map(b=>b.position.clone())
 let closed=0
 for(let i=0;i<=150;i++){
  q.animate(1/30,0,0,'',i/30)
  const travel=lids.map((b,j)=>b.position.x-rest[j].x)
  assert.ok(Math.abs(travel[0]-travel[1])<.0001&&Math.abs(travel[2]-travel[3])<.0001,id+' symmetric blink')
  closed=Math.max(closed,travel[2]-travel[0])
 }
 assert.ok(closed>.012&&closed<.017,id+' full blink')
 const knee=at(q,'L_Calf').distanceTo(at(q,'L_Foot'))
 for(const speed of [1.16,1.68,2.37,3.76,5.5,6.9,7.8]){
  const dt=1/60
  for(let i=0;i<60;i++)q.animate(dt,speed)
  let low=Infinity,high=-Infinity,steps=0,prior=null,jerk=0,contact=0,slide=0
  const sample=[],last={}
  const elbow=q.bones.LForearm.position.length(),forearm=q.bones.LHand.position.length()
  let floor=Infinity,ceiling=-Infinity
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
   if(speed<3)continue
   const head=at(q,'Head')
   floor=Math.min(floor,head.y);ceiling=Math.max(ceiling,head.y)
   for(const side of ['L','R']){
    const joint=name=>q.bones[side+name].getWorldPosition(new T.Vector3())
    const arm=joint('UpperArm'),e=joint('Forearm'),hand=joint('Hand'),k=joint('Calf')
    assert.ok(Math.abs(arm.distanceTo(e)-elbow)<.001&&Math.abs(e.distanceTo(hand)-forearm)<.001,id+' arm length')
    const angle=arm.clone().sub(e).angleTo(hand.clone().sub(e))
    const wrist=hand.clone().sub(e).angleTo(joint('Finger2').sub(hand))
    assert.ok(angle>1.19&&angle<2.04&&wrist<.27,id+' elbow and wrist alignment')
    if(last[side]){
     assert.ok(last[side].k.distanceTo(k)<.15,id+' continuous knee swing at '+speed)
     assert.ok(last[side].hand.distanceTo(hand)<.105,id+' continuous arm drive at '+speed)
    }
    sample.push([k.z-joint('Thigh').z,e.z-arm.z])
    last[side]={hand,k}
   }
  }
  if(process.argv.includes('--trace'))console.log(id,speed,...[low,high,jerk,steps,contact,slide/Math.max(1,contact)].map(n=>+n.toFixed(3)))
  assert.ok(steps>=3&&steps<16)
  assert.ok(low>-.084&&high>.044&&jerk<.37,id+' foot arc')
  if(sample.length){
   const mean=i=>sample.reduce((n,row)=>n+row[i],0)/sample.length
   const a=mean(0),b=mean(1)
   const cov=sample.reduce((n,[k,e])=>n+(k-a)*(e-b),0)
   const scale=Math.sqrt(sample.reduce((n,[k])=>n+(k-a)**2,0)*sample.reduce((n,[,e])=>n+(e-b)**2,0))
   assert.ok(cov/scale<-.8,id+' opposite knee and elbow motion')
   assert.ok(ceiling-floor<.105,id+' steady head')
  }
 }
 // Incoming passes should not skip a step, even on the opposite foot.
 for(const hz of [30,60,120]){
  let prev=at(q,'L_Hand'),count=0
  for(let i=0;i<hz*2;i++){
   q.motion.footPhase=(i/hz*2.15+(i>hz?.49:0))%1
   if(q.animate(1/hz,6.4))count++
   const hand=at(q,'L_Hand')
   assert.ok(prev.distanceTo(hand)<7.7/hz,id+' received without snapping '+hz)
   prev=hand
  }
  assert.ok(count>=6&&count<=11)
 }
 q.motion.footPhase=null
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

// Exercise the actual pitch motion stack. A one-frame switch from the
// running clip to a pass used to move a wrist half a metre in one tick.
for(const hz of [30,60,120])for(const standing of [false,true]){
 for(const action of ['short','reverse','shield','fake','spin','strike']){
  const m=new Match(makePlayer(),()=>{},90,true,()=>.51),p=m.me
  const o=person(new T.Group(),{look:'striker',serial:0,onPitch:true})
  o.pivot=new T.Group();o.root.add(o.pivot);o.pivot.add(o.actor)
  const ball={position:new T.Vector3()},dt=1/hz
  m.awaiting=false;m.hold=0;m.block=0
  for(const q of m.players)if(q!==p)q.stun=9
  if(standing)setCamera(m,2)
  else m.keys.up=m.keys.run=true
  const peak=[0,0,0,0]
  let last,contact=0,foot,turn=0
  for(let i=-hz;i<Math.round(.35*hz);i++){
   if(i===-Math.round(.16*hz)&&action==='short')m.command('pass',true,true)
   if(!i){
    if(action==='short')m.command('pass',false,true)
    else if(action==='reverse')m.pass(p,m.players[6])
    else if(action==='shield'){
     Object.assign(m.players[13],{x:p.x+.68,z:p.z+.4,vz:p.vz,stun:0})
     m.keys.shield=true
    }else if(action==='strike')m.shoot(p,.69)
    else m.dribble(action,1)
    foot=p.action?.foot
   }
   m.update(dt)
   animateFootballer(o,p,m,ball,null,dt,i===-hz)
   const joints=['LHand','RHand','LFoot','RFoot'].map(k=>o.jointInRoot(o.bones[k]).clone())
   if(i>=0){
    joints.forEach((v,j)=>peak[j]=Math.max(peak[j],v.distanceTo(last[j])))
    if(foot&&i===0){
     const atKick=o.root.worldToLocal(new T.Vector3(p.action.x,p.action.height,p.action.z))
     const ankle=joints[foot===1?2:3]
     contact=ankle.distanceTo(atKick)
     turn=Math.abs(o.root.rotation.y-Math.PI)
    }
   }
   last=joints
  }
  assert.ok(peak[0]*hz<14&&peak[1]*hz<14,action+' arm transition at '+hz)
  if(standing)assert.ok(Math.max(peak[2],peak[3])*hz<16,action+' boot continuity from rest at '+hz)
  if(foot){
   assert.ok(peak[foot===1?3:2]*hz<16,action+' plant at '+hz)
   assert.ok(contact<.36,action+' boot on the ball')
  }
  if(action==='reverse')assert.ok(turn<.3,'keep facing the running line at impact')
  if(process.argv.includes('--trace'))console.log(hz,standing?'standing':'running',action,peak.map(n=>+(n*hz).toFixed(2)),+contact.toFixed(3),+turn.toFixed(3))
 }
}
// The player's actual head and hands drive the close camera. Quantify
// clipping through a live sprint, then check that leaving restores the rig.
for(const ratio of [390/844,16/9,844/390]){
 const m=new Match(makePlayer(),()=>{},90,true,()=>.51),p=m.me
 setCamera(m,2);m.awaiting=false;m.hold=0
 for(const q of m.players)if(q!==p)q.stun=9
 const o=person(new T.Group(),{look:'striker',serial:0,onPitch:true})
 const field={m,humans:[],marker:{visible:true},aim:new T.Vector3()}
 field.humans[m.players.indexOf(p)]=o
 const cam=new T.PerspectiveCamera(58,ratio,.05,370),eyes=new HeadView(field,cam)
 const ball={position:new T.Vector3()}
 let edge=0,arms=0,frames=0
 const projected=new T.Vector3()
 for(let i=0;i<180;i++){
  if(i===25)m.keys.up=m.keys.run=true
  m.update(1/60)
  const b=m.ball
  ball.position.set(b.x,b.y+.023,b.z)
  animateFootballer(o,p,m,ball,null,1/60,!i)
  eyes.update(field,1/60,!i)
  cam.updateMatrixWorld()
  const f=Math.tan(cam.fov*Math.PI/360)
  const size=.125/(-projected.copy(ball.position).applyMatrix4(cam.matrixWorldInverse).z*f)
  projected.copy(ball.position).project(cam)
  edge=Math.max(edge,Math.abs(projected.y)+size*1.6,(Math.abs(projected.x)+size/cam.aspect))
  if(i<60)continue
  frames++
  if(['LHand','RHand'].some(k=>{
   const pt=o.bones[k].getWorldPosition(projected).project(cam)
   return pt.z>0&&pt.z<1&&Math.abs(pt.x)<1&&Math.abs(pt.y)<1
  }))arms++
 }
 if(process.argv.includes('--trace'))console.log('camera',ratio,edge,arms,frames)
 assert.ok(arms/frames>.5&&edge<.97,'frame the ball and swinging arms')
 assert.ok(!field.marker.visible&&cam.userData.headLens>0&&o.faceParts.every(q=>!q.visible))
 assert.ok(eyes.leave()&&o.faceParts.every(q=>q.visible))
 assert.equal(cam.userData.headLens,0)
 assert.equal(cam.fov,58);assert.equal(cam.near,.05)
}
console.log(rigs.length,'rigs · seven speeds · head view, blinks, on-ball transitions, wrist and elbow angles, arm drive, footfalls, landing, crawl and tread passed')
