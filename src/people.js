import {movement,strideRate} from './stride.js'
import {preserveDetail} from './texels.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {teamKit} from './team-kit.js'
import striker from '../models/people/Sports_Male_02.glb'
import keeper from '../models/people/Sports_Male_03.glb'
import red from '../models/people/Male_Adult_06.glb'
import tee from '../models/people/Male_Adult_09.glb'
import coat from '../models/people/Male_Adult_12.glb'
import grey from '../models/people/Male_Adult_14.glb'
import denim from '../models/people/Male_Adult_04.glb'
import track from '../models/people/Male_Adult_17.glb'
import chef from '../models/people/Chef_Female_01.glb'
import suit from '../models/people/Business_Male_02.glb'
import courier from '../models/people/Delivery_Male_01.glb'
import rose from '../models/people/Female_Adult_01.glb'
import blue from '../models/people/Female_Adult_08.glb'
import sage from '../models/people/Female_Adult_06.glb'
import pink from '../models/people/Female_Adult_05.glb'
import jacket from '../models/people/Female_Adult_12.glb'
import trainer from '../models/people/Sports_Female_02.glb'
import female from '../models/people/motion-female.glb'
import male from '../models/people/motion-male.glb'

// One immutable glTF per person and one clip library per skeleton.
const files={striker,keeper,red,tee,coat,grey,denim,track,chef,suit,courier,rose,blue,sage,pink,jacket,trainer}
const women=new Set(['chef','rose','blue','sage','pink','jacket','trainer'])
const guests=['tee','blue','coat','grey','pink','trainer']
const passers=['jacket','track','red','sage','denim','pink','trainer','courier','tee','rose','grey','coat','blue','suit']
export function localCasting(id,friend,serial){
 return friend?guests[id]:passers[serial%passers.length]
}
const cast=new Map(),clips=new Map()
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
let loading
async function motion(data,gender){
 const {animations}=await loader.parseAsync(data.buffer,'')
 const bank={}
 for(const clip of animations){
  const track=clip.tracks.find(t=>t.name.endsWith('Pelvis.position'))
  if(track){
   // Keep the natural hip sway, remove only the displacement along the path.
   const a=track.values
   for(let k=0;k<track.times.length;k++){
    const t=track.times[k]/clip.duration
    for(const j of [0,2])a[k*3+j]-=t*(a[a.length-3+j]-a[j])
   }
  }
  bank[clip.name]=clip
 }
 clips.set(gender,bank)
}
async function load(){
 await Promise.all([motion(male,'m'),motion(female,'f')])
 const queue=Object.entries(files)
 async function worker(){
  while(queue.length){
   const [name,data]=queue.shift()
   const {scene}=await loader.parseAsync(data.buffer,'')
   scene.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    for(const t of Object.values(m))if(t?.isTexture){t.userData.keep=true;t.anisotropy=4}
    if(m.name.endsWith('opacity')){
     m.transparent=false;m.alphaTest=.48;m.depthWrite=true;m.side=T.DoubleSide
    }
    m.metalness=0;m.roughness=m.name.endsWith('head')?.61:.8
    preserveDetail(m)
    o.castShadow=o.receiveShadow=true
   })
   cast.set(name,scene)
  }
 }
 await Promise.all([worker(),worker(),worker()])
}
export function loadPeople(){
 return loading??=load().catch(err=>{
  console.warn('3B karakterler yüklenemedi, yedek modeller kullanılıyor.',err)
  cast.clear()
 })
}

const {sin,cos,PI,min,max}=Math
export function person(parent,config){
 const {street=false,name='',look,hair=0,skin=1,serial=0}=config
 const id=look||((skin===3&&hair!==2||hair===4)?'keeper':'striker')
 const template=cast.get(id)
 if(!template)return null
 const root=new T.Group(),actor=clone(template),body=new T.Group(),hand=new T.Group()
 root.name='Rocketbox · '+id
 root.add(actor,body);parent.add(root)
 body.position.y=.96
 const female=women.has(id),library=clips.get(female?'f':'m')
 const bones={}
 actor.traverse(o=>{
  if(o.isBone)bones[o.name.replace(/^Bip01[ _]/,'').replaceAll('_','')]=o
  if(o.isSkinnedMesh)o.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.44)
  if(o.isMesh&&!look)o.material=preserveDetail(teamKit(o.material,config))
 })
 const head=bones.Head
 const sides=['L','R'].map(s=>['Thigh','Calf','Foot','UpperArm','Forearm','Hand'].map(b=>bones[s+b]))
 const mixer=new T.AnimationMixer(actor)
 const idle=mixer.clipAction(serial%3===2?library.idle_look_around:library.idle).play()
 idle.time=(serial*.519)%idle.getClip().duration
 const walk=mixer.clipAction(library.walk).setEffectiveWeight(0).play()
 const seat=mixer.clipAction(library.sit_chair_idle).setEffectiveWeight(0).play()
 const talk=mixer.clipAction(library.talk).setEffectiveWeight(0).play()
 const blink=['LEyeBlinkTop','REyeBlinkTop'].map(k=>bones[k]).filter(Boolean).map(b=>[b,b.position.y])
 let blend=0,sit=0,chat=0,phase=(serial*.381966)%1,racing=0,pace=0
 let yaw=root.rotation.y,turn=0,wasJump=false,wasAir=false,lead=1,airSpeed=0
 const contact=female?.319:.773
 walk.timeScale=0
 // Resolve a limb direction in the avatar's own frame. This also works while
 // its parent turns, dives or changes scale. The bone's twist is retained.
 const rotation=new T.Quaternion(),inverse=new T.Quaternion(),delta=new T.Quaternion()
 const from=new T.Vector3(),to=new T.Vector3()
 function aim(b,child,x,y,z,amount=1){
  rotation.identity()
  for(let p=b.parent;p&&p!==root;p=p.parent)rotation.premultiply(p.quaternion)
  inverse.copy(rotation).invert()
  from.copy(child.position).applyQuaternion(b.quaternion).normalize()
  to.set(x,y,z).normalize().applyQuaternion(inverse)
  delta.setFromUnitVectors(from,to).multiply(b.quaternion)
  b.quaternion.slerp(delta,amount)
 }
 const rest=new Map()
 const gait=movement(root,actor,bones,aim)
 let immersion=0,swimAngle=0
 function animate(dt,speed=0,kick=0,pose='',clock=0,jump=null,snow=0,drive=min(1,speed/1.18),scan=0){
  // Restore the previous unmodified sample before mixing clips. Some
  // constant tracks aren't rewritten by AnimationMixer on every frame.
  for(const [b,q] of rest)b.quaternion.copy(q)
  const response=1-Math.exp(-dt*15)
  const heading=root.rotation.y-yaw
  yaw=root.rotation.y
  const targetTurn=dt>0&&blend>.2?min(1,max(-1,Math.atan2(sin(heading),cos(heading))/(dt*5))):0
  turn+=(targetTurn-turn)*response
  if(jump&&!wasJump){lead=phase>=.5?1:-1;airSpeed=speed}
  const landed=wasAir&&(!jump||jump.air===1)
  wasAir=!!jump&&jump.air>0&&jump.air<1
  wasJump=!!jump
  const active=pose==='swim'||pose==='ride'||pose==='sit'||pose==='pedal'||pose==='lift'?0:speed
  pace+=(active-pace)*response
  const stride=strideRate(active||pace,root.scale.y,female)
  racing+=(stride.run-racing)*response
  sit+=((pose==='sit'?1:0)-sit)*response
  chat+=((pose==='talk'?1:0)-chat)*response
  blend+=(min(1,active/.65)-blend)*response
  const move=blend*(1-sit)
  const old=phase
  if(!jump||jump.air>=1)phase+=stride.rate*dt
  const footstep=Math.floor(old*2)!==Math.floor(phase*2)
  phase%=1
  walk.time=((phase+contact)%1)*walk.getClip().duration
  walk.setEffectiveWeight(move);seat.setEffectiveWeight(sit)
  idle.setEffectiveWeight((1-sit-move)*(1-chat));talk.setEffectiveWeight((1-sit-move)*chat)
  mixer.update(dt)
  for(const [b,q] of rest)q.copy(b.quaternion)
  if(!rest.size)for(const b of [...sides.flat(),bones.LToe0,bones.RToe0,bones.Spine1,head])if(b)rest.set(b,b.quaternion.clone())
  const cycle=(clock+serial*.693)%4.18
  for(const [b,y] of blink)b.position.y=y-.006*max(0,1-Math.abs(cycle-.13)/.083)
  actor.position.x=actor.position.y=0
  const walkWeight=move*(1-racing)*(1-(jump?.weight||0))
  if(walkWeight>.005)gait.walking(phase,stride.length,walkWeight,turn,min(1,pace/1.68))
  const strength=move*racing*(1-(jump?.weight||0))
  if(strength>.001)gait.running(phase,stride.length,strength,stride.sprint,turn)
  if(snow>.035&&move>.01&&!jump)gait.powder(phase,snow*move)
  if(jump)gait.jump(jump,airSpeed,lead)
  immersion+=((pose==='swim'?1:0)-immersion)*(1-Math.exp(-dt*11))
  if(pose==='swim')swimAngle=clock
  if(immersion>.002)gait.swimming(swimAngle,drive,immersion)
  if(pose==='ride'){
   gait.tilt(bones.Spine1,.34,0,.022*sin(clock))
   gait.tilt(head,-.28,0,0)
   gait.cycle(clock)
  }
  for(let i=0;i<2;i++){
   const [thigh,calf,foot,arm,fore,palm]=sides[i],s=i?-1:1
   if(kick>0&&i===1){
    const a=-sin(2*PI*kick)*1.19+.24
    aim(thigh,calf,-.12,-cos(a),sin(a))
    aim(calf,foot,0,-cos(a-kick),sin(a-kick))
   }
   if(scan&&i===1){
    const raise=min(1,sin(PI*scan/.91)*1.46)
    aim(arm,fore,-.39,-.44,.76,raise)
    aim(fore,palm,-.12,.58,.81,raise)
   }else if(pose==='ride'){
    aim(arm,fore,s*.17,-.72,.635);aim(fore,palm,-s*.08,-.49,.85)
   }else if(pose==='stretch'){
    const t=sin(clock*2)*.16
    if(i===0)bones.Spine1.rotateZ(t)
    aim(arm,fore,s*.27+t,1,.16)
    aim(fore,palm,-s*.34+t,1,.03)
   }else if(pose==='cheer'||pose==='dive'){
    aim(arm,fore,s*.51,1,.07);aim(fore,palm,s*.21,1,.21+.15*sin(clock*9))
   }else if(pose==='lift'||pose==='pedal'){
    const pedal=pose==='pedal',a=clock*6+i*PI,h=Math.abs(sin(clock*3))
    actor.position.y=pedal?.105:-.306*h
    const u=pedal?1.12+.45*sin(a):1.03*h,v=pedal?-.56+.54*cos(a):-1.013*h
    aim(thigh,calf,.095*s,-cos(u),sin(u));aim(calf,foot,0,-cos(v),sin(v))
    aim(arm,fore,s*.16,-.49,.77);aim(fore,palm,s*.22,pedal?-.37:1,.41)
   }else if((pose==='drink'||pose==='eat')&&i===1){
    aim(arm,fore,-.04,-.81,.57)
    aim(fore,palm,.66,1,.13);head.rotateY(-.075)
   }
  }
  if(!look){
   // Attachment is in actor space so the cup stays upright while walking.
   const pivot=bones.RHand
   hand.position.set(0,0,0)
   for(let p=pivot;p&&p!==root;p=p.parent)hand.position.applyQuaternion(p.quaternion).add(p.position)
   hand.position.y+=.33;hand.position.z-=.038
   hand.rotation.x=pose==='drink'?-.38:0
   body.position.y=.96+actor.position.y
  }
  if(landed)return 'land'
  if(footstep&&active>.24&&!jump)return speed>2.5?'run':'walk'
 }
 root.add(hand)
 animate(0)
 return {root,head,body,hand,animate,actor,get support(){return phase<.5?1:-1}}
}
