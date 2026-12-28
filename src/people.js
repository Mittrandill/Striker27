import {loadHeads,headProfile,fittedHead,skinTone} from './heads.js'
import {lightNewPart} from './street-lights.js'
import {shoeContact} from './soles.js'
import {movement,strideRate} from './stride.js'
import {preserveDetail} from './texels.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {teamKit,gloveWeights,dressPreview} from './team-kit.js'
import {spectacles} from './spectacles.js'
import {layers,streetMaterial,mendShirt} from './tailor.js'
import {appearance,dress,portrait,hairMesh,faceControls} from './identity.js'
import {classicMeasurements,fitWardrobe} from './physique.js'
import {bodyMeasurements} from './metahuman.js'
import {athleticBuild,registerDetail} from './human-detail.js'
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
import pink from '../models/people/Female_Adult_05.glb'
import jacket from '../models/people/Female_Adult_12.glb'
import trainer from '../models/people/Sports_Female_02.glb'
import female from '../models/people/motion-female.glb'
import male from '../models/people/motion-male.glb'

// One immutable glTF per person and one clip library per skeleton.
const files={striker,keeper,red,tee,coat,grey,denim,track,chef,suit,courier,rose,blue,pink,jacket,trainer}
const women=new Set(['chef','rose','blue','pink','jacket','trainer'])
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
 await Promise.all([motion(male,'m'),motion(female,'f'),loadHeads().catch(error=>console.warn('Yüz paketi yüklenemedi.',error))])
 const queue=Object.entries(files)
 async function worker(){
  while(queue.length){
   const [name,data]=queue.shift()
   const {scene}=await loader.parseAsync(data.buffer,'')
   scene.traverse(o=>{
    if(!o.isMesh)return
    if(name==='blue')mendShirt(o)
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
function physique(profile,a,config){
 return bodyMeasurements(profile,a.seed)||classicMeasurements(profile,a,config)
}
export function person(parent,config){
 const {look,serial=0}=config
 const identity=appearance(config)
 const profile=headProfile(identity.seed,config.hero?config.appearance:null,config.age)
 if(profile){
  identity.skin=profile.skin
  identity.complexion=skinTone(profile).getHex()
  identity.base=look||'striker'
  identity.cut=profile.cut
  identity.form=physique(profile,identity,config)
 }
 identity.street=!!(config.street&&config.hero)
 identity.deferHair=!!(parent.isScene&&config.street&&!config.hero&&!config.portrait)
 const id=look||'striker'
 const template=cast.get(id)
 if(!template)return null
 const root=new T.Group(),actor=clone(template),body=new T.Group(),hand=new T.Group()
 identity.swapped=identity.base!==id
 if(identity.swapped)dress(actor,cast.get(identity.base))
 root.name='Rocketbox · '+id
 if(config.height){
  const height=config.height/178,width=Math.sqrt((config.mass||74*height)/(74*height))
  root.scale.set(width,height,.34+.66*width)
 }
 root.add(actor,body);parent.add(root)
 body.position.y=.96
 const female=women.has(id),library=clips.get(female?'f':'m')
 const bones={},faceParts=[],costume=[]
 let changeBib
 actor.traverse(o=>{
  if(o.isBone)bones[o.name.replace(/^Bip01[ _]/,'').replaceAll('_','')]=o
  if(o.isSkinnedMesh)o.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.44)
  if(o.isSkinnedMesh&&!o.material.name.endsWith('_body'))faceParts.push(o)
  else if(o.isSkinnedMesh&&look&&profile)o.material=streetMaterial(o.material,id,identity)
  else if(o.isMesh&&!look){
   if(o.isSkinnedMesh&&o.material.name==='m301_body')athleticBuild(o,identity,config)
   if(config.gloves&&o.isSkinnedMesh&&o.material.name.endsWith('_body'))gloveWeights(o)
   const base=o.material
   o.material=preserveDetail(teamKit(base,{...config,skin:identity.skin,complexion:identity.complexion}))
   if(config.underBib&&base.name.endsWith('_body')){
    const bib=o.material
    let home
    changeBib=show=>{
     if(!show&&!home)home=preserveDetail(teamKit(base,{...config,...config.underBib,skin:identity.skin,complexion:identity.complexion}))
     o.material=show?bib:home
     lightNewPart(o)
    }
   }
  }
  if(o.isSkinnedMesh&&o.material.name.endsWith('_body'))costume.push(o)
 })
 const head=bones.Head
 const garment=costume[0]
 const unstretched=config.studio&&garment?.geometry
 if(garment)fitWardrobe(garment,identity.form,id)
 if(!profile&&identity.cut)for(let i=faceParts.length-1;i>=0;i--){
  if(!faceParts[i].material.name.endsWith('opacity'))continue
  faceParts[i].removeFromParent()
  faceParts.splice(i,1)
 }
 const heat={value:0}
 let fitted=profile&&fittedHead(head,faceParts,profile,identity,heat,null,costume[0])
 if(fitted)faceParts.splice(0,faceParts.length,...fitted.parts)
 else{
  for(const part of faceParts)portrait(part,head,bones,identity,!!look,heat)
  const haircut=hairMesh(head,identity)
  if(haircut)faceParts.push(haircut)
 }
 // In the dressing room keep the actor, skeleton, kit atlas and unchanged
 // hair alive. Retire the old face after the replacement has been drawn so
 // a slider drag reuses the same shader programs.
 let last=profile?.style
 function retouch(style,kit){
  const next=headProfile(identity.seed,style,config.age)
  if(!next||!fitted)return []
  const ink=skinTone(next)
  identity.complexion=ink.getHex()
  identity.skin=next.skin
  identity.cut=next.cut
  for(const o of costume)dressPreview(o.material,identity.complexion,kit)
  if(style===last)return []
  if(unstretched&&last?.face!==style.face){
   const prev=garment.geometry
   garment.geometry=unstretched
   identity.form=physique(next,identity,config)
   fitWardrobe(garment,identity.form,id)
   if(config.portrait)registerDetail(parent,root,[garment],true)
   if(prev!==unstretched)prev.dispose()
  }
  const reuse=last&&['face','color','cut','flip','temples','fullness','volume'].every(k=>last[k]===style[k])
  const crown=reuse&&faceParts.find(p=>p.name==='hair'||p.name==='sculpt')
  const fringe=crown&&faceParts.find(p=>p.name==='hairline')
  const collars=faceParts.filter(o=>o.material.name==='collar'&&!o.userData.neckline)
  for(const m of collars)m.material.color.copy(ink)
  const removed=faceParts.filter(o=>o!==crown&&o!==fringe&&o!==fringe?.userData?.filaments&&!collars.includes(o))
  for(const m of removed)m.removeFromParent()
  fitted=fittedHead(head,[],next,identity,heat,crown||null,costume[0],fringe)
  if(config.portrait)registerDetail(parent,root,fitted.parts,true)
  faceParts.splice(0,faceParts.length,...fitted.parts,...collars)
  last=style
  return removed
 }
 const control=bones.MJaw?faceControls(bones):null
 const expression=fitted?(...args)=>{control?.(...args);fitted.pose(...args)}:control
 if(identity.frames)faceParts.push(spectacles(head,bones,identity))
 registerDetail(parent,root,[...costume,...faceParts],config.portrait)
 const sides=['L','R'].map(s=>['Thigh','Calf','Foot','UpperArm','Forearm','Hand'].map(b=>bones[s+b]))
 const mixer=new T.AnimationMixer(actor)
 const idle=mixer.clipAction(!config.onPitch&&!config.friend&&serial%3===2?library.idle_look_around:library.idle).play()
 idle.time=(serial*.519)%idle.getClip().duration
 const walk=mixer.clipAction(library.walk).setEffectiveWeight(0).play()
 const seat=mixer.clipAction(library.sit_chair_idle).setEffectiveWeight(0).play()
 const talk=mixer.clipAction(library.talk).setEffectiveWeight(0).play()
 const blink=['LEyeBlinkTop','REyeBlinkTop','LEyeBlinkBottom','REyeBlinkBottom'].map(k=>bones[k]).filter(Boolean)
  .map((b,i)=>[b,b.position.x,i<2?-.0127:.0036])
 const eyes=[bones.LEye,bones.REye].filter(Boolean).map(b=>[b,b.quaternion.clone()])
 const eyeTurn=new T.Euler()
 let glance=0,dip=0,greeting=0,attention=0
 let blend=0,sit=0,chat=0,phase=(serial*.381966)%1,racing=0,pace=0,cadence=1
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
 // A world-space hand target lets a moving prop and a skinned hand meet.
 const motion={},shoulder=new T.Vector3(),bend=new T.Vector3(),axisHand=new T.Vector3()
 function reach(arm,fore,palm,side,target,weight,inset=.052,raise=0,spread=.52,elbowY=-1){
  arm.getWorldPosition(shoulder)
  const upper=fore.getWorldPosition(bend).distanceTo(shoulder)
  const lower=palm.getWorldPosition(axisHand).distanceTo(bend)
  axisHand.subVectors(target,shoulder).applyAxisAngle(up,-root.rotation.y)
  const d=max(Math.abs(upper-lower)+.001,min(upper+lower-.002,axisHand.length()-inset))
  axisHand.normalize()
  const along=(upper*upper-lower*lower+d*d)/(2*d)
  bend.set(side*(spread+raise*.45),elbowY,-.48+raise*1.52)
  bend.addScaledVector(axisHand,-bend.dot(axisHand)).normalize()
  bend.multiplyScalar(Math.sqrt(max(0,upper*upper-along*along))).addScaledVector(axisHand,along)
  aim(arm,fore,bend.x,bend.y,bend.z,weight)
  axisHand.multiplyScalar(d).sub(bend)
  aim(fore,palm,axisHand.x,axisHand.y,axisHand.z,weight)
 }
 const up=new T.Vector3(0,1,0)
 const gait=movement(root,actor,bones,aim)
 const street=!!(config.street&&costume.length)
 let wardrobe
 let shoes=costume[0],sole=street?shoeContact(shoes,root):null
 const changeLayer=street?(id,piece)=>{
  wardrobe??=layers(parent,root,costume[0],cast,identity,female,config.hero?config.num:undefined)
  const next=wardrobe(id,piece)
  if(next&&next!==shoes){shoes=next;sole=shoeContact(next,root);fitted?.dress?.(next);lightNewPart(next)}
 }:null
 // Personal cadence changes the distance of a step, never the speed
 // along the route. Keep the match's separate ball-contact timing.
 const stroll=street?{stride:1+.046*(identity.length-.5)+.029*identity.chin,
  width:(female?.062:.081)+.008*identity.jaw,arm:.95+.13*identity.temple,
  lean:.012*identity.brow,roll:.019+.006*identity.tilt}:null
 let immersion=0,swimAngle=0
 function animate(dt,speed=0,kick=0,pose='',clock=0,jump=null,snow=0,drive=min(1,speed/1.18),scan=0){
  motion.dt=dt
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
  const active=pose==='swim'||pose==='ride'||pose==='sit'||pose==='pedal'||pose==='lift'?0:motion.step||speed
  pace+=(active-pace)*response
  const stride=strideRate(active||pace,root.scale.y,female,stroll)
  racing+=(stride.run-racing)*response
  sit=motion.seated??(sit+((pose==='sit'?1:0)-sit)*response)
  chat+=((pose==='talk'?1:0)-chat)*response
  greeting=pose==='talk'?greeting+dt:0
  blend+=(min(1,active/.65)-blend)*response
  const move=blend*(1-sit)
  const old=phase
  const step=!jump||jump.air>=1?stride.rate*dt:0
  phase+=step
  if(motion.footPhase!=null&&step>0){
   const offset=motion.footPhase-phase
   // Catch the new touch on a later stride. A pass arriving halfway
   // through a step must never reverse the swing or skip a footfall.
   const adjust=(offset-Math.round(offset))*(1-Math.exp(-dt*19))
   phase+=max(-step*.22,min(step*.34,adjust))
  }
  const footstep=Math.floor(old*2)!==Math.floor(phase*2)
  // A dribble can shorten a stride to meet the next touch. Shorten the
  // ground-contact arc by the same ratio so the boot stays on its mark.
  cadence+=((step>0?(phase-old)/step:1)-cadence)*response
  phase%=1
  motion.phase=phase
  walk.time=((phase+contact)%1)*walk.getClip().duration
  walk.setEffectiveWeight(move);seat.setEffectiveWeight(sit)
  idle.setEffectiveWeight((1-sit-move)*(1-chat));talk.setEffectiveWeight((1-sit-move)*chat)
  mixer.update(dt)
  for(const [b,q] of rest)q.copy(b.quaternion)
  if(!rest.size)for(const b of [...sides.flat(),...gait.tracked,bones.LToe0,bones.RToe0,bones.Pelvis,bones.Spine1,head])if(b)rest.set(b,b.quaternion.clone())
  const time=clock+identity.seed*.693
  const cycle=time%(3.83+.92*identity.brow)
  const lid=config.portrait&&!config.studio?0:max(motion.shut||0,1-Math.abs(cycle-.076)/(cycle<.076?.073:.124))
  // Both eyes use the same small rotation relative to their own sockets.
  // The captured idle clip scans to the sides even while tracking a ball.
  const responseEyes=1-Math.exp(-dt*26)
  attention+=((motion.notice||0)-attention)*(1-Math.exp(-dt*7))
  const lookShift=.017*Math.tanh(7*sin(time*2.61+sin(time*.63)))
  const focus=(motion.glance??(pose==='talk'?.013:config.onPitch?.018:.048)*Math.tanh(6*sin(time*1.41)))+lookShift
  glance+=(focus-glance)*responseEyes
  dip+=((motion.dip??.011*sin(time*1.8))-dip)*responseEyes
  delta.setFromEuler(eyeTurn.set(glance,0,dip,'XZY'))
  for(const [b,rest] of eyes)b.quaternion.copy(rest).premultiply(delta)
  // Effort rises fast, while flushed skin and perspiration take longer
  // to subside. The same value drives the face material in every camera.
  const exertion=min(1,max(motion.load||0,pace/7.4))
  const intensity=min(1,exertion*.79+(motion.fatigue||0)*.77)
  heat.value+=(intensity-heat.value)*(1-Math.exp(-dt*(intensity>heat.value?.59:.083)))
  fitted?.look(lid*lid*(3-2*lid),glance,dip)
  const relax=.00274+.00061*identity.brow+.006*max(0,dip)+.00054*exertion
  for(const [b,x,travel] of blink){
   b.position.x=x+travel*lid*lid*(3-2*lid)-(travel<0?relax:-.00068)*(1-lid)
  }
  if(expression&&!config.onPitch){
   const strain=Math.max(.42*heat.value,exertion)
   const breath=.42+.18*sin(time*4.28)
   // A brief greeting with two bursts of syllables, then a listening
   // expression. Don't leave the shopkeeper mouthing words indefinitely.
   const speech=greeting<1.9?chat*max(0,sin(greeting*3.38)**2-.09):0
   const vowels=.34+.29*sin(greeting*21+sin(greeting*7.5))
   const smile=pose==='pet'?.49:chat*(.23+.07*identity.lip+.21*speech)+.34*(motion.encourage||0)+.27*Math.abs(attention)
   expression(smile,strain,0,max(strain*breath,speech*vowels))
  }
  actor.position.set(0,0,0)
  const walkWeight=move*(1-racing)*(1-(jump?.weight||0))
  if(walkWeight>.005)gait.walking(phase,stride.length,walkWeight,turn,min(1,pace/1.68),stroll)
  const strength=move*racing*(1-(jump?.weight||0))
  if(strength>.001)gait.running(phase,stride.length*root.scale.y/(root.scale.z*cadence),strength,stride.sprint,turn,motion)
  if(motion.bank||motion.flinch){
   const lean=(motion.bank||0)*.145-(motion.flinch||0)*.28
   gait.tilt(bones.Spine1,.24*Math.abs(lean),-.62*lean,-lean)
   gait.tilt(head,0,.93*lean,.71*lean)
  }
  if(snow>.035&&move>.01&&!jump)gait.powder(phase,snow*move)
  if(jump)gait.jump(jump,airSpeed,lead)
  immersion+=((pose==='swim'?1:0)-immersion)*(1-Math.exp(-dt*11))
  if(pose==='swim')swimAngle=clock
  if(immersion>.002)gait.swimming(swimAngle,drive,immersion)
  if(motion.lean){
   gait.tilt(bones.Spine1,motion.lean,0,0)
   gait.tilt(head,-motion.lean*.42,0,0)
  }
  if(pose==='ride'){
   gait.tilt(bones.Spine1,.34,0,.022*sin(clock))
   gait.tilt(head,-.28,0,0)
   gait.cycle(clock)
  }
  for(let i=0;i<2;i++){
   const [thigh,calf,foot,arm,fore,palm]=sides[i],s=i?-1:1
   if(motion.windup){
    const load=min(1,motion.windup*2.7),strike=s===motion.strikeFoot
    aim(thigh,calf,s*.13,-1,strike?-.32:.27,load)
    aim(calf,foot,s*.08,strike?-.42:-1,strike?-1:-.17,load)
    aim(arm,fore,s*(strike?.44:.93),strike?-.81:-.65,strike?.46:-.57,load)
    aim(fore,palm,s*.26,-.66,strike?.84:-.51,load)
   }else if(kick>0){
    // Plant the left leg, swing through contact and recover into the run.
    const weight=min(1,kick*3.7),swing=sin(PI*max(0,1-kick)**.63)
    if(i){
     const a=.29+swing*.99
     aim(thigh,calf,-.12,-cos(a),sin(a),weight)
     aim(calf,foot,0,-cos(a-.29),sin(a-.29),weight)
    }else{
     aim(thigh,calf,.16,-1,.18,weight)
     aim(calf,foot,.05,-1,-.22,weight)
    }
    aim(arm,fore,s*.83,-.51,i?-.64:.51,weight)
   }
   if(motion.target&&i===(motion.arm??1)){
    reach(arm,fore,palm,s,motion.target,motion.weight??1)
   }else if(scan&&i===1){
    const raise=min(1,sin(PI*scan/.91)*1.46)
    aim(arm,fore,-.39,-.44,.76,raise)
    aim(fore,palm,-.12,.58,.81,raise)
   }else if(pose==='push'){
    if(!i)gait.tilt(bones.Spine1,.21,0,0)
    aim(arm,fore,s*.18,-.48,.83)
    aim(fore,palm,-s*.06,-.12,1)
   }else if(pose==='ride'){
    aim(arm,fore,s*.17,-.72,.635);aim(fore,palm,-s*.08,-.49,.85)
   }else if(pose==='dive'){
    aim(arm,fore,s*.19,.91,.46)
    aim(fore,palm,-s*.03,.92,.35)
    aim(thigh,calf,s*.21,-1,-.15)
    aim(calf,foot,s*.15,-.84,-.58)
   }else if(pose==='cheer'){
    aim(arm,fore,s*.51,1,.07);aim(fore,palm,s*.21,1,.21+.15*sin(clock*9))
   }
  }
  if(attention)gait.tilt(head,0,attention,-.075*attention)
  if(sole&&(!pose||pose==='talk'||pose==='jump')&&sit<.01&&immersion<.01){
   if(stroll&&walkWeight>.967&&!snow&&!jump&&!kick&&!motion.windup){
    gait.fitShoes(sole,(walkWeight-.967)/.033,dt)
   }
   const correction=max(-.05,min(.085,.003-sole()))
   // Allow the flight phase of a run. Prevent toe penetration while
   // blending the walking and running poses at intermediate speeds.
   actor.position.y+=correction*(correction<0?1-racing**4:1)*(1-(jump?.weight||0))-(motion.groundOffset||0)
  }
  if(!look){
   // Attachment is in actor space so the cup stays upright while walking.
   const pivot=bones.RHand
   hand.position.set(0,0,0)
   for(let p=pivot;p&&p!==root;p=p.parent)hand.position.applyQuaternion(p.quaternion).add(p.position)
   hand.position.y+=.33;hand.position.z-=.038
   body.position.y=.96+actor.position.y
  }
  fitted?.sway?.(dt)
  if(landed)return 'land'
  if(footstep&&active>.24&&!jump)return speed>2.5?'run':'walk'
 }
 root.add(hand)
 animate(0)
 return {root,head,body,hand,animate,actor,motion,bones,aim,reach,faceParts,identity,changeBib,faceControls:expression,tilt:gait.tilt,plantFoot:gait.plantFoot,
  changeLayer,retouch:config.studio?retouch:null,
  jointInRoot:gait.point,wrist:gait.wrist,finishMotion:gait.finishMotion,
  trackJoint(b){if(!rest.has(b))rest.set(b,b.quaternion.clone())},
  get support(){return phase<.5?1:-1}}
}
