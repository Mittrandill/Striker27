import {HeadView,setCamera,headScreen} from '../src/head-view.js'
import {trainingMotion,axle,finishingMotion,passingMotion} from '../src/training-motion.js'
import {Rondo} from '../src/rondo.js'
import {Finishing,radius} from '../src/drill.js'
import {animateFootballer} from '../src/football-motion.js'
import {makePlayer} from '../src/career.js'
import {challenge} from '../src/duels.js'
import {Match} from '../src/match.js'
import assert from 'node:assert/strict'
import {bundle as build} from '../bundle.cjs'
import fs from 'node:fs'
import {jumpDuration,jumpAt} from '../src/stride.js'
import {localCasting} from '../src/residents.js'
import {WalkingFloors,alignFloor} from '../src/soles.js'
import {familyCast} from '../src/farm-life.js'

// Exercise the production rig and clips without a browser texture decoder.
globalThis.self=globalThis
const bundle=await build({entryPoints:['src/people.js'],bundle:true,platform:'node',format:'cjs',
 write:false,metafile:true,loader:{'.glb':'binary','.gz':'binary'},plugins:[{name:'rig-only',setup(b){
  b.onLoad({filter:/people\.js$/},({path})=>({contents:fs.readFileSync(path,'utf8')
   .replace('let loading',"loader.register(p=>{p.assignTexture=async()=>null;return {name:'test'}});let loading")
   .replace('export function person','export { T,files };export function person')}))
 }}]})
// This older rig has cloth permanently joined to the head and shoulders.
// A new hairstyle alone cannot remove it from the body or its fallback.
assert.ok(!Object.keys(bundle.metafile.inputs).some(path=>path.endsWith('Female_Adult_06.glb')))
const mod={}
new Function('module',bundle.outputFiles[0].text)(mod)
const {loadPeople,person,T}=mod.exports
await loadPeople()
const at=(q,id)=>q.actor.getObjectByName('Bip01_'+id).getWorldPosition(new T.Vector3())
const distance=(a,b)=>a.distanceTo(b)
const rigs=Object.keys(mod.exports.files)

// A narrow lane crosses cell boundaries at an angle. The highest
// surface wins, and roof planes do not raise feet on the street below.
{
 const floors=new WalkingFloors(),p=new T.Group(),plane=new T.Group()
 p.position.set(-8,0,16);p.rotation.y=Math.PI/4;p.add(plane)
 plane.rotation.x=-Math.PI/2;plane.scale.set(16,2,1)
 floors.add(-8,-.028,16,20,20)
 plane.position.y=.008;floors.plane(plane)
 plane.position.y=3.6;floors.plane(plane)
 assert.equal(floors.height(-8,16),.008)
 assert.equal(floors.height(-3,11),.008)
 assert.equal(floors.height(-13,21),.008)
 assert.equal(floors.height(-9,15),-.028)
 assert.equal(floors.height(41,75),0)
 const walker={motion:{},shade:new T.Group()}
 alignFloor(walker,-.028,.025,1/60)
 assert.ok(Math.abs(walker.motion.groundOffset-.053)<1e-6)
 alignFloor(walker,.008,.025,1/60)
 assert.ok(walker.motion.surface>-.028&&walker.motion.surface<.008)
 assert.ok(Math.abs(walker.shade.position.y+.025-walker.motion.surface-.01)<1e-6)
}

// Compare the animated mesh itself, independent of the runtime's sparse
// sole samples. The support foot should stay on the ground as the root moves.
for(const [index,id] of rigs.entries()){
 const q=person(new T.Group(),{look:id,street:true,identity:200+index})
 let mesh
 q.actor.traverse(m=>{if(m.isSkinnedMesh&&m.material.name.endsWith('_body'))mesh=m})
 q.root.updateMatrixWorld(true)
 const p=mesh.geometry.attributes.position,v=new T.Vector3()
 const vertex=i=>mesh.applyBoneTransform(i,v.fromBufferAttribute(p,i)).applyMatrix4(mesh.matrixWorld)
 const shoes=[]
 for(let i=0;i<p.count;i++)if(vertex(i).y<.14)shoes.push(i)
 assert.ok(shoes.length,id+' shoe vertices')
 const dt=1/60
 for(const speed of [1.14,1.68,2.15]){
  const previous=new Float32Array(shoes.length)
  let slide=0,prevHead,prevFoot,dy,dz,vertical=0,forward=0
  for(let frame=-45;frame<90;frame++){
   q.animate(dt,speed,0,'',frame*dt)
   if(frame<0)continue
   q.root.updateMatrixWorld(true)
   // Abrupt changes of velocity used to occur at toe-off and on the
   // first sample of the incoming clip, even with a firmly planted shoe.
   const head=q.jointInRoot(q.bones.Head).y
   const foot=q.jointInRoot(q.bones.LFoot).z
   if(frame>1){
    vertical=Math.max(vertical,Math.abs(head-prevHead-dy))
    forward=Math.max(forward,Math.abs(foot-prevFoot-dz))
   }
   if(frame){dy=head-prevHead;dz=foot-prevFoot}
   prevHead=head;prevFoot=foot
   let low=Infinity,drift=0
   for(let j=0;j<shoes.length;j++){
    const {y,z}=vertex(shoes[j])
    if(y<low){low=y;drift=Math.abs(z-previous[j]+speed*dt)}
    previous[j]=z
   }
   assert.ok(low>-.006&&low<.012,id+' sole height '+low+' at '+speed)
   if(frame)slide+=drift
  }
  if(speed<=1.68){
   assert.ok(slide/89<.001,id+' planted shoe drift '+slide/89+' at '+speed)
   assert.ok(vertical<.006,id+' vertical head movement '+vertical+' at '+speed)
   assert.ok(forward<.028,id+' discontinuous swing '+forward+' at '+speed)
  }
 }
}

// Creation order differs in town, at home and in the stadium. Check the
// final sculpt, including two people who wear the same formal outfit.
{
 const profiles=[...Array.from({length:6},(_,i)=>localCasting(i)),...Array.from({length:3},(_,i)=>familyCast(i)),
  localCasting(0,'gate'),localCasting(0,'lobby')]
 const faces=profiles.map(profile=>{
  const spawn=serial=>person(new T.Group(),{...profile,serial,street:true})
  const a=spawn(0),b=spawn(59)
  assert.deepEqual(a.identity,b.identity)
  const head=q=>q.faceParts.find(p=>p.material.name.endsWith('_head')).geometry.attributes.position.array
  assert.deepEqual(head(a),head(b))
  return head(a)
 })
 for(let i=0;i<faces.length;i++)for(let j=0;j<i;j++)assert.notDeepEqual(faces[i],faces[j])
}
for(const id of rigs){
 const q=person(new T.Group(),{look:id,serial:0})
 assert.ok(q?.actor,id+' loaded')
 // The lid tracks move on the sockets' local X axis on these rigs.
 for(const mesh of q.faceParts)assert.ok(mesh.geometry.attributes.position.count>0,id+' face geometry')
 const face=q.faceParts.find(mesh=>mesh.name==='head')
 assert.ok(face?.morphTargetInfluences.length>=5,id+' facial expressions')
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
 const jaw=q.bones.MJaw.quaternion.clone()
 let speech=0
 for(let i=0;i<75;i++){
  q.animate(1/30,0,0,'talk',5+i/30)
  speech=Math.max(speech,jaw.angleTo(q.bones.MJaw.quaternion))
 }
 assert.ok(speech>.045&&speech<.109,id+' speaks briefly when greeting')
 assert.ok(jaw.angleTo(q.bones.MJaw.quaternion)<.002,id+' relaxes while listening')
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
// A backwards pass must not turn a continuing sprint into a backwards
// run. Observe the rendered hips throughout the follow-through, including
// the old 0.38 s lock, using the normal player-follow camera.
for(const hz of [30,60,120])for(const scene of ['pass','through','press','turn','rightFoot','leftFoot']){
 const m=new Match(makePlayer('Deniz',scene==='leftFoot'?1:0,1),()=>{},90,true,()=>.51)
 const p=m.me,dt=1/hz,checkBoot=scene.endsWith('Foot')
 const o=person(new T.Group(),{look:'striker',onPitch:true,serial:p.j,height:p.height,mass:p.mass})
 const ball={position:new T.Vector3()}
 for(const q of m.players)if(q!==p)Object.assign(q,{x:23,z:24,stun:8})
 if(scene==='press'){
  const rival=m.players[14]
  m.take(rival)
  Object.assign(rival,{x:.45,z:6})
  Object.assign(m.ball,{x:.45,z:6.42})
 }
 m.key('KeyW',true);m.key('ShiftLeft',true)
 if(scene==='press')m.key('KeyJ',true)
 assert.equal(m.cam,0)
 let backwards=0,frames=0,drift=0,contacts=0,previous
 if(checkBoot)assert.equal(p.foot,scene==='leftFoot'?1:-1)
 const ankle=o.bones[p.foot===1?'LFoot':'RFoot']
 for(let i=0;i<hz*2;i++){
  if(i===hz){
   if(scene==='turn'){
    m.key('KeyW',false);m.key('KeyS',true)
   }else if(scene==='pass'||scene==='through'){
    const q=m.players[6]
    Object.assign(q,{x:scene==='pass'?.77:10,z:10.5})
    m.pass(p,q,scene==='pass'?'short':'through')
    assert.ok(m.ball.vz>0&&p.vz<0,'ball actually went behind the runner')
   }
  }
  m.update(dt)
  animateFootballer(o,p,m,ball,null,dt,!i)
  const speed=Math.hypot(p.vx,p.vz)
  if(speed>2.4){
   const yaw=o.root.rotation.y
   const forward=p.vx*Math.sin(yaw)+p.vz*Math.cos(yaw)
   if(forward<speed*.65)backwards++
   frames++
  }
  if(checkBoot&&i>=hz*.68){
   const boot=ankle.getWorldPosition(new T.Vector3())
   const ground=.017+.129*o.root.scale.y
   if(previous&&boot.y<ground&&previous.y<ground){
    drift+=Math.abs(boot.z-previous.z)*hz
    contacts++
   }
   previous=boot
  }
 }
 if(process.argv.includes('--trace'))console.log('follow',hz,scene,frames,backwards,contacts,drift/Math.max(1,contacts))
 assert.ok(frames>hz&&backwards===0,scene+' running line at '+hz)
 if(scene==='turn')assert.ok(p.vz>5&&Math.cos(o.root.rotation.y)>.96,'turn into the new run')
 if(checkBoot)assert.ok(contacts>=2&&drift/contacts<.8,'boot holds its ground at '+hz)
}

// Close marking should still allow short backwards steps for all three
// player profiles. Turn out of that stance before picking up speed.
for(const hz of [30,60,120])for(const role of [0,1,2]){
 const m=new Match(makePlayer('Deniz',role,1),()=>{},90,true,()=>.51)
 const p=m.me,opponent=m.players[14],ball={position:new T.Vector3()}
 const o=person(new T.Group(),{look:'striker',onPitch:true,serial:p.j,height:p.height,mass:p.mass})
 for(const q of m.players)if(q!==p)Object.assign(q,{x:20,z:-21,stun:8})
 m.take(opponent)
 Object.assign(opponent,{x:0,z:3})
 Object.assign(m.ball,{x:0,z:3.2})
 p.face=0
 m.key('KeyW',true);m.key('KeyE',true)
 for(let i=0;i<2*hz;i++){
  if(i===hz)m.key('ShiftLeft',true)
  m.update(1/hz)
  animateFootballer(o,p,m,ball,null,1/hz,!i)
  const yaw=o.root.rotation.y
  const forward=p.vx*Math.sin(yaw)+p.vz*Math.cos(yaw)
  if(i===hz-1)assert.ok(p.jockey>.9&&forward<-1&&forward>-2.4,'controlled retreat')
  if(Math.hypot(p.vx,p.vz)>2.4)assert.ok(forward>0,'turn out of marking before sprinting')
 }
 assert.ok(p.jockey<.01&&p.vz<-4&&Math.cos(o.root.rotation.y)<-.96,'accelerate after pivot')
}

// Check solved hand/foot contacts through an entire cycle. The avatar
// does not face the global axes and may stand far from the scene origin.
{
 const o=person(new T.Group(),{look:'striker',serial:0})
 o.root.position.set(-14,0,-34);o.root.rotation.y=1.82
 const bar=new T.Group()
 const joint=k=>o.jointInRoot(o.bones[k]).clone()
 for(const kind of ['stretch','lift','bike'])for(let i=0;i<=120;i++){
  o.animate(1/60)
  const angle=i*Math.PI/60
  trainingMotion(o,{kind,age:i/60,reps:0,effort:.5-.5*Math.cos(angle),angle,rpm:72},bar)
  for(const s of [1,-1]){
   const p=s>0?'L':'R'
   const ankle=joint(p+'Foot')
   if(kind==='bike'){
    const crank=new T.Vector3(s*.151,axle.y+axle.r*s*Math.cos(angle)+.114,axle.z+axle.r*s*Math.sin(angle)-.115)
    assert.ok(ankle.distanceTo(crank)<.009,'foot follows the pedal')
   }else assert.ok(Math.abs(ankle.y-.105)<.002&&Math.abs(ankle.z)<.01,'flat planted foot')
   if(kind==='lift'){
    const knee=joint(p+'Calf'),toe=joint(p+'Toe0')
    assert.ok(Math.abs(ankle.x-.185*s)<.002&&toe.y<.009&&toe.y>0,'fixed heel and toe')
    assert.ok(bar.position.z>.018&&bar.position.z<.073,'load over midfoot')
    if(i===60)assert.ok(s*knee.x>=s*ankle.x&&Math.abs(knee.x-toe.x)<.025,'knees track toes in the squat')
   }
   const wrist=o.jointInRoot(o.bones[p+'Hand'])
   if(kind!=='stretch'){
    const grip=kind==='bike'?new T.Vector3(s*.234,1.212,.645):bar.position.clone().setX(s*.365)
    assert.ok(Math.abs(wrist.distanceTo(grip)-.082)<.004,'hand on '+kind)
   }else if(i===60&&s===-1)assert.ok(wrist.y>1.85&&wrist.x>0,'reach across head')
  }
 }
 for(const reps of [2,3])for(let i=0;i<=120;i++){
  const leg=reps===2?'L':'R',stand=reps===2?'R':'L'
  o.animate(1/60)
  trainingMotion(o,{kind:'stretch',reps,effort:i/120})
  assert.ok(joint(leg+'Toe0').y>=0,'raised boot never sinks through the mat')
  assert.ok(Math.abs(joint(stand+'Foot').y-.105)<.003,'balance on the other ankle')
  if(i===120)assert.ok(joint(leg+'Finger21').distanceTo(joint(leg+'Foot'))<.064,'fingers reach the ankle')
 }
 for(const dir of [-1,0,1]){
  const shot=new Finishing(65),spot={x:-120,z:-16.5}
  shot.shoot(true);shot.step(.55,dir)
  finishingMotion(o,shot,spot,.01)
  const charged=o.root.position.clone()
  shot.shoot(false)
  finishingMotion(o,shot,spot,.01)
  assert.ok(o.root.position.distanceTo(charged)<1e-6,'no backwards jump on release')
  shot.step(shot.windup,0)
  finishingMotion(o,shot,spot,.01)
  const distance=o.root.localToWorld(joint('RToe0')).distanceTo(new T.Vector3(spot.x,radius+.008,spot.z))
  assert.ok(Math.abs(distance-radius)<.028,'ball leaves the boot at contact')
 }
}

// Passing left and right must keep the resting ball visible. A short
// interception should not cut the kicker's follow-through in half.
for(const side of [-1,1]){
 const g=new Rondo(54),spot={x:-134,z:-44}
 const o=person(new T.Group(),{look:'striker',serial:0})
 const tee=new T.Vector3(spot.x,.119,spot.z)
 const toe=o.bones[side<0?'LToe0':'RToe0']
 const foot=new T.Vector3(),last=new T.Vector3()
 const mesh=[]
 o.actor.traverse(x=>{if(x.isSkinnedMesh&&x.material.name.endsWith('_body'))mesh.push(x)})
 g.select(side)
 for(let i=0;i<220;i++){
  if(i===31)g.input(true)
  if(i===51)g.input(false)
  const phase=g.phase
  g.step(1/60)
  passingMotion(o,g,null,spot,1/60,i===0)
  toe.getWorldPosition(foot)
  if(i)assert.ok(foot.distanceTo(last)<.17,'continuous support, turn and follow-through')
  last.copy(foot)
  if(i===30){
   o.root.updateMatrixWorld()
   for(const [height,range] of [[4.82,5.64],[4.82,6.74],[14.27,15.5]]){
    const camera=new T.Vector3(spot.x,height,spot.z+range)
    const aim=tee.clone().sub(camera)
    const ray=new T.Raycaster(camera,aim.clone().normalize(),.03,aim.length()-radius)
    assert.equal(ray.intersectObjects(mesh,false).length,0,'passing foot hides the ball')
   }
  }
  if(phase==='plant'&&g.phase==='out'||phase==='back'&&g.phase==='ready')
   assert.ok(Math.abs(foot.distanceTo(tee)-radius)<.04,'inside of boot reaches ball')
 }
 assert.equal(g.tries,1)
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
 const jersey=[],sight=new T.Raycaster()
 o.actor.traverse(x=>{if(x.isSkinnedMesh&&x.material.name.endsWith('_body'))jersey.push(x)})
 assert.ok(jersey.length)
 for(let i=0;i<180;i++){
  if(i===25)m.keys.up=m.keys.run=true
  m.update(1/60)
  const b=m.ball
  ball.position.set(b.x,b.y+.023,b.z)
  animateFootballer(o,p,m,ball,null,1/60,!i)
  eyes.update(field,1/60,!i)
  cam.updateMatrixWorld()
  // Screen bounds cannot tell whether a knee covers a perfectly framed
  // ball. The line of sight in world space is independent of aspect.
  if(ratio===16/9&&m.owner===p){
   o.root.updateMatrixWorld()
   sight.near=cam.near
   sight.far=projected.subVectors(ball.position,cam.position).length()-radius
   sight.set(cam.position,projected.normalize())
   assert.equal(sight.intersectObjects(jersey,false).length,0,'blocked running touch on frame '+i)
  }
  for(const axis of ['x','y','z'])for(const d of [-.115,.115]){
   projected.copy(ball.position);projected[axis]+=d
   headScreen(cam,projected,projected)
   edge=Math.max(edge,Math.abs(2*projected.y-1),Math.abs(2*projected.x-1))
  }
  if(i<60)continue
  frames++
  if(['LHand','RHand'].some(k=>{
   const pt=headScreen(cam,o.bones[k].getWorldPosition(projected),projected)
   return pt.z>0&&pt.x>0&&pt.x<1&&pt.y>0&&pt.y<1
  }))arms++
 }
 if(process.argv.includes('--trace'))console.log('camera',ratio,edge,arms,frames)
 assert.ok(arms/frames>.5&&edge<.97,'frame the ball and swinging arms')
 assert.ok(!field.marker.visible&&cam.userData.headLens>0&&o.faceParts.every(q=>!q.visible))
 assert.ok(eyes.leave()&&o.faceParts.every(q=>q.visible))
 assert.equal(cam.userData.headLens,0)
 assert.equal(cam.fov,58);assert.equal(cam.near,.05)
}
// Test the rig shown on the pitch, including the trigger between frames.
for(const hz of [24,30,60,120]){
 const m=new Match(makePlayer(),()=>{},90,true,()=>.47)
 m.awaiting=false;m.hold=0
 const p=m.me,d=m.players[15],ball=new T.Group()
 Object.assign(p,{x:1,z:-36.08,face:Math.PI})
 Object.assign(m.ball,{x:1,z:-36.55})
 Object.assign(d,{x:1,z:-34.38})
 for(const x of m.players)if(x!==d&&x!==p)x.stun=3
 const make=t=>person(new T.Group(),{look:'striker',serial:t.j,onPitch:true,height:t.height,mass:t.mass})
 const human=make(p),rival=make(d)
 const frame=dt=>{
  ball.position.set(m.ball.x,m.ball.y+.023,m.ball.z)
  animateFootballer(rival,d,m,ball,null,dt,!dt)
  animateFootballer(human,p,m,ball,null,dt,!dt)
 }
 frame(0)
 challenge(m,d,true)
 for(let i=0;i<hz&&!m.foul;i++){m.update(1/hz);frame(1/hz)}
 const {x,z}=m.foul.contact
 const gap=(o,k)=>{
  const at=o.bones[k].getWorldPosition(new T.Vector3())
  return Math.hypot(at.x-x,at.z-z)
 }
 assert.ok(gap(rival,(d.action.foot===1?'L':'R')+'Toe0')<.052,'toe and measured impact agree '+hz)
 assert.ok(Math.min(gap(human,'LFoot'),gap(human,'RFoot'))<.05,'contact at standing ankle '+hz)
}
console.log(rigs.length,'rigs · street soles and persistent faces · seven speeds · running direction, planted boots, head view, blinks, on-ball transitions, wrist and elbow angles, arm drive, footfalls, landing, crawl and tread passed')
