import {lightNewPart} from './street-lights.js'
import {clubs} from './data.js'
import {T} from './engine.js'
import {refreshment} from './refreshments.js'
import {smooth} from './boarding.js'
import {closeArms} from './arm-detail.js'
import {sound} from './audio.js'

const {sin,cos,exp,min,max,PI}=Math
const vec=()=>new T.Vector3()
const up=new T.Vector3(0,1,0),forward=new T.Vector3(0,0,1),axis=new T.Vector3(1,0,0)
const axes=(x,y,z)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
// Local hand axes run from wrist to knuckles, out of the palm and to the thumb.
const grip=axes(forward,new T.Vector3(1,0,0),up)
const leftGrip=axes(forward,new T.Vector3(-1,0,0),new T.Vector3(0,-1,0))
const support=axes(forward,up,new T.Vector3(-1,0,0))
const wheelGrip=[-1,1].map(side=>axes(new T.Vector3(1,0,0),new T.Vector3(0,0,-side),new T.Vector3(0,side,0)))
// Joint flexion in radians for the tapered paper cup. Fit to the skin of
// the palm and each fingertip, which extends past the last finger bone.
const cupGrip=[[.851,.527,.449],[.868,.637,.507],[.762,.695,.449],[.576,.646,.605]]

function fingers(bones,s,curl,supporting=false){
 const sign=s==='R'?1:-1
 for(let i=1;i<=4;i++){
  const b=s+'Finger'+i
  bones[b].rotation.set(0,0,supporting?.14:.69+curl*.32+i*.056)
  bones[b+'1'].rotation.set(0,0,supporting?.25:.59+curl*.53)
  bones[b+'2'].rotation.set(0,0,supporting?.19:.37+curl*.42)
 }
 const thumb=s+'Finger0'
 bones[thumb].rotation.set(-sign*1.36,-sign*(supporting?.62:.35),supporting?.51:.84+.22*curl,'ZYX')
 bones[thumb+'1'].rotation.set(0,0,supporting?.19:.42)
 bones[thumb+'2'].rotation.set(0,0,.29)
}

// Reuse the actual animated arm vertices in first person. Leave the shared
// template and the third-person index buffer untouched.
function sleeves(actor){
 const parts=[]
 actor.traverse(o=>{
  if(!o.isSkinnedMesh||o.userData.shelved||o.userData.neckline)return
  const whole=o.geometry,{skinIndex,skinWeight}=whole.attributes
  const arm=o.skeleton.bones.map(b=>/UpperArm|Forearm|Hand|Finger/.test(b.name))
  const keep=new Uint8Array(skinIndex.count)
  for(let i=0;i<keep.length;i++){
   let weight=0
   for(let j=0;j<4;j++)if(arm[skinIndex.getComponent(i,j)])weight+=skinWeight.getComponent(i,j)
   keep[i]=weight>.15
  }
  const indices=[],a=whole.index?.array
  for(let i=0;i<(a?.length??keep.length);i+=3){
   const u=a?a[i]:i,v=a?a[i+1]:i+1,w=a?a[i+2]:i+2
   if(keep[u]||keep[v]||keep[w])indices.push(u,v,w)
  }
  const cut=indices.length?closeArms(whole,indices):null
  const casts=o.castShadow
  parts.push(inside=>{
   o.visible=!inside||!!cut
   o.geometry=inside&&cut?cut:whole
   o.castShadow=!inside&&casts
  })
 })
 return inside=>parts.forEach(fn=>fn(inside))
}

export class Grasp{
 items=new Map()
 target=vec()
 offset=vec()
 lip=vec()
 source=vec()
 tip=vec()
 orientation=new T.Quaternion()
 parent=new T.Quaternion()
 frame=new T.Quaternion()
 spin=new T.Quaternion()
 wrist=new T.Quaternion()
 tilt=0
 velocity=0
 pace=0
 phase=0
 constructor(avatar){
  this.avatar=avatar
  const {bones,trackJoint}=avatar
  if(!bones)return
  trackJoint(bones.Spine)
  for(const [name,b] of Object.entries(bones))if(name.includes('Finger'))trackJoint(b)
 }
 view(inside){
  inside=!!inside
  if(!this.avatar.actor||this.inside===inside)return
  if(inside)this.sleeves??=sleeves(this.avatar.actor)
  this.sleeves?.(inside)
  // Eyes, teeth, hair and facial meshes are rigid attachments on the
  // head bone. The arm crop above handles only skinned geometry.
  if(inside){
   this.hiddenFace=this.avatar.faceParts.filter(o=>(!o.isSkinnedMesh||o.userData.neckline)&&o.visible)
   for(const o of this.hiddenFace)o.visible=false
  }else if(this.hiddenFace){
   for(const o of this.hiddenFace)o.visible=true
   this.hiddenFace=null
  }
  this.inside=inside
 }
 dress(id,stencil=0,c){
  if(id===this.outfit&&stencil===this.stencil||!this.avatar.changeLayer)return
  this.view(false)
  this.sleeves=null
  this.avatar.changeLayer(id,id==='support'?clubs[c.supportClub??c.club]:stencil?c.mavi?.lamps.find(p=>p.id===stencil):null)
  this.stencil=stencil
  this.outfit=id
 }
 steer(model,yaw){
  const {root,bones,reach}=this.avatar
  const {steering,radius=.17}=model.userData
  if(!steering||!bones)return false
  const column=steering.parent
  root.position.copy(column.position)
  const turn=steering.rotation.x
  // The shoulder comes forward on a tight turn, particularly under
  // the steeper columns of the compact cars.
  const lean=smooth(Math.abs(turn),.52,1.24)
  root.position.x-=.492-lean*(.014+(radius<.17?.022:0))
  root.position.z+=turn*.017
  root.position.y-=1.334
  column.parent.localToWorld(root.position)
  root.rotation.y=yaw+PI/2
  steering.getWorldQuaternion(this.frame)
  for(let i=0;i<2;i++){
   const side=i?1:-1,s=i?'R':'L',palm=bones[s+'Hand'],fore=bones[s+'Forearm']
   // The descending arm straightens. Roll the palm around the rim
   // while keeping the centre of the grip on the same point of the wheel.
   const lock=turn*side,low=max(0,lock),high=max(0,-lock)
   this.spin.setFromAxisAngle(axis,-side*(.366+i*.019))
   const orient=this.orientation.copy(this.frame).multiply(this.spin).multiply(wheelGrip[i])
   orient.multiply(this.wrist.setFromAxisAngle(forward,-.608+.52*low-.085*high))
   orient.multiply(this.wrist.setFromAxisAngle(up,-side*(.58-.3*low-.05*high)))
   orient.multiply(this.wrist.setFromAxisAngle(axis,-side*(.295-.11*low)))
   this.target.set(0,0,radius*side).applyQuaternion(this.spin)
   steering.localToWorld(this.target)
   this.offset.set(.072,.038,-side*.006).applyQuaternion(orient)
   reach(bones[s+'UpperArm'],fore,palm,-side,this.target.sub(this.offset),1,0,0,.115+.33*high-.17*low)
   // Extract pronation about the forearm's long axis. The wrist only
   // needs to bend after the forearm has turned into the grip.
   const relative=fore.getWorldQuaternion(this.parent).invert().multiply(orient)
   fore.rotateX(2*Math.atan2(relative.x,relative.w))
   palm.quaternion.copy(fore.getWorldQuaternion(this.parent)).invert().multiply(orient)
   fingers(bones,s,model.name==='m4'?.64:model.name==='w212'?.71:.86)
   bones[s+'Finger0'].rotation.set(-side*(.72+.4*low),-side*(.445-.183*low),.28+.4*low-.07*high,'ZYX')
   bones[s+'Finger01'].rotation.set(0,0,.66-.46*low+.187*high)
   bones[s+'Finger02'].rotation.set(0,0,.12)
  }
  return true
 }
 // Solve the wrist from the desired contact, then attach the prop back to
 // the solved wrist. Even at maximum arm extension the object cannot float.
 place(o,x,y,z,radius,left=false,raise=0,cup=false,release=0){
  const {bones,root,reach}=this.avatar
  const s=left?'L':'R',palm=bones[s+'Hand'],fore=bones[s+'Forearm']
  const orient=this.orientation.copy(o.quaternion).multiply(left?cup?leftGrip:support:grip)
  if(cup&&this.bend)orient.premultiply(this.wrist.setFromAxisAngle(axis,.29*this.bend))
  if(raise)orient.premultiply(this.wrist.setFromAxisAngle(axis,-.56*raise))
  const broad=radius>=.031
  if(cup)this.offset.set(.07,radius+.0286,left?.006:-.006)
  else this.offset.set(left?.084:broad?.065:.073,left?.044:radius+.016,left?0:-.006)
  this.offset.applyQuaternion(orient)
  this.target.set(x,y,z).sub(this.offset)
  root.localToWorld(this.target)
  reach(bones[s+'UpperArm'],fore,palm,left?1:-1,this.target,1,0,raise)
  fore.getWorldQuaternion(this.parent).invert()
  palm.quaternion.copy(this.parent).multiply(root.quaternion).multiply(orient)
  const curl=left&&!cup?.05:min(1,max(0,(.045-radius)/.036))
  fingers(bones,s,curl,left&&!cup)
  if(!left||cup){
   // Oppose the thumb on the near wall, clear of the open rim.
   const sign=left?-1:1,small=cup?min(1,max(0,(.041-radius)/.018)):0
   const open=cup&&this.pick?1-smooth(this.pick.model?.689-this.age:this.age,.106,.208):release
   bones[s+'Finger0'].rotation.set(-sign*1.54,-sign*.08,cup?1.65-.137*small-.463*open:(broad?1.68:1.56)-.57*curl,'ZYX')
   bones[s+'Finger01'].rotation.set(0,-.14*sign,cup?.731+.146*small:.38)
   bones[s+'Finger02'].rotation.set(0,-.23*sign,cup?.381+.129*small:.35)
   if(cup){
    // The tapered cup narrows below the index. The fourth metacarpal
    // starts closer to the palm and needs a much shallower first bend.
    for(let i=1;i<=4;i++){
     const finger=s+'Finger'+i
     const [base,middle,tip]=cupGrip[i-1]
     bones[finger].rotation.z=base+.18*small-.346*open
     bones[finger+'1'].rotation.z=middle+.367*small-.253*open
     bones[finger+'2'].rotation.z=tip+.22*small-.159*open
    }
   }
  }
  palm.getWorldPosition(o.position)
  root.worldToLocal(o.position).add(this.offset)
 }
 pickup(cup){
  this.finishReach()
  if(this.current)this.current.o.visible=false
  this.current=null
  this.pick={x:cup.x,y:cup.y+.057,z:cup.z}
 }
 putDown(cup,model){
  this.finishReach()
  if(!this.current?.drink||!this.avatar.bones)return
  // Ownership is already saved on the table. Show only the copy in hand
  // until it touches down, even if another action interrupts the reach.
  this.age=0
  this.pick={...cup,y:cup.y+.057,model}
  model.visible=false
 }
 finishReach(){
  if(this.pick?.model)this.pick.model.visible=true
  this.pick=null;this.crouch=this.bend=0
 }
 approach(w,dt){
  if(this.drop)return this.drop.face(w,dt)
  if(!this.pick)return
  if((this.pick.model?w.c.hand!=null:w.c.hand!==7)||w.c.driving||w.c.riding||w.pose)return this.finishReach()
  const {root}=this.avatar
  const p=this.pick
  if(this.current&&this.age>=.689||Math.hypot(p.x-root.position.x,p.z-root.position.z)>1.81)return this.finishReach()
  const angle=Math.atan2(p.x-root.position.x,p.z-root.position.z)+.25-root.rotation.y
  const facing=w.pov?smooth(this.age,.003,.191)*(1-smooth(this.age,.52,.689)):1-exp(-dt*16)
  root.rotation.y+=Math.atan2(sin(angle),cos(angle))*facing
 }
 update(w,dt,speed,scan){
  const {c,pose}=w,player=this.avatar
  const using=pose==='eat'||pose==='drink'
  const placing=this.pick?.model
  const id=scan||c.driving||c.riding||(!using&&pose&&!this.drop)?null:using?w.ate:placing?7:c.hand
  if(this.current?.o)this.current.o.visible=false
  if(id==null){this.current=null;this.using=false;this.lift=0;return}
  const herb=id>=11&&!!c.portion?.herb,key=herb?id+'herb':id
  if(!this.items.has(key)){
   const item=refreshment(player.root,id,herb)
   lightNewPart(item.o)
   this.items.set(key,item)
  }
  const item=this.items.get(key),{o,dish,spoon,tip,drink,radius}=item
  if(this.current!==item){
   this.current=item;this.age=0;this.tilt=this.velocity=0
   this.yaw=player.root.rotation.y
  }
  o.visible=true
  if(!player.bones){
   o.position.copy(player.hand?.position||this.target.set(-.2,1.42,.3))
   o.position.y-=.31
   return
  }
  if(this.drop)return this.drop.update(this,w,o)
  if(!using||!this.using){this.time=0;this.contact=false}
  this.using=using
  this.age+=dt;this.time+=dt
  const t=using?this.time/(id===7?1.28:1.52):0
  const lift=smooth(t,.06,.41)*(1-smooth(t,.68,.98))
  this.lift=lift
  const sip=smooth(t,.34,.56)*(1-smooth(t,.65,.87))
  const bread=id===5||id===10
  if(using&&player.faceControls){
   const open=smooth(t,.29,.409)*(1-smooth(t,.524,.664))
   const chew=drink?0:smooth(t,.54,.64)*(.143+.125*cos(34*t))
   player.faceControls(.24,0,0,open*(drink?.16:.704)+chew)
  }
  if(t>.416&&!this.contact){
   this.contact=true
   if(drink)sound('sip')
   else if(bread||id===9)sound(id===9?'apple':'crust')
  }
  const take=this.pick?0:1-smooth(this.age,0,.34)
  const yaw=player.root.rotation.y,turn=Math.atan2(sin(yaw-this.yaw),cos(yaw-this.yaw))
  this.yaw=yaw
  // Damped angular response to turning, acceleration and footfalls.
  this.pace+=(speed-this.pace)*(1-exp(-dt*9))
  this.phase+=dt*(7+this.pace*1.95)
  const gait=min(1,this.pace*.53),sway=sin(this.phase)*gait
  const goal=max(-.18,min(.18,-turn*.042/max(.001,dt)+sway*.044))
  this.velocity+=(goal-this.tilt)*135*dt
  this.velocity*=exp(-dt*15)
  this.tilt+=this.velocity*dt
  const {bones,root}=player
  if(this.pick&&w.pov){
   // First person renders only the sleeves. Keep the shoulder behind the
   // near plane as the eye tilts down, still reaching the same world point.
   const t=placing?.689-this.age:this.age
   const lean=this.bend=smooth(t,0,.163)*(1-smooth(t,.239,.662))
   root.worldToLocal(this.source.copy(this.pick))
   const shoulder=player.jointInRoot(bones.RUpperArm)
   player.actor.position.x+=lean*(this.source.x-.054-shoulder.x)
   player.actor.position.y+=lean*(this.source.y+.376-shoulder.y)
   player.actor.position.z+=lean*(this.source.z-.358-shoulder.z)
  }else if(this.pick){
   const t=placing?.689-this.age:this.age
   const lean=smooth(t,0,.199)*(1-smooth(t,.244,.683))
   const low=max(0,.966-this.pick.y)
   const bow=lean*(.654+low*.765)
   const d=Math.hypot(this.pick.x-root.position.x,this.pick.z-root.position.z)
   this.bend=lean
   this.crouch=lean*min(.526,low*.699)
   player.actor.position.y-=this.crouch
   player.actor.position.z+=lean*max(-.035,min(.384,.084+(d-.631)*.688))
   player.tilt(bones.Pelvis,.37*bow,0,0)
   player.tilt(bones.Spine,.34*bow,.176*lean,0)
   player.tilt(bones.Spine1,.29*bow,.171*lean,0)
   player.tilt(bones.Head,-.225*lean,-.096*lean,0)
   if(this.crouch>.002){
    const deep=smooth(this.crouch,.19,.52)
    player.plantFoot(1,.194,.105,.369*lean,0,lean,.24)
    player.plantFoot(-1,-.201,.112+.032*deep,-.038*lean,-.436*deep,lean,.264+.682*deep)
    // Brace the free palm above the leading knee.
    this.target.copy(player.jointInRoot(bones.LCalf))
    this.target.y+=.061;this.target.x+=.046;this.target.z+=.021
    player.reach(bones.LUpperArm,bones.LForearm,bones.LHand,1,root.localToWorld(this.target),lean,.023,.123,.92)
    player.wrist(1,.122,-.454,.916,lean,.241,1.44)
   }
  }
  player.head.rotateZ((drink?-.115:.08)*sip)
  bones.MBottomLip.getWorldPosition(this.lip)
  root.worldToLocal(this.lip)
  const eyeLevel=1.408-.19*min(.27,max(-.38,w.pitch))
  const x=-.172+this.tilt*.17+.021*sway,y=(w.pov?eyeLevel:1.18)+.012*cos(this.phase*2)*gait-.23*take+.004*sin(w.clock*2.7)
  const z=.398-.06*take+.013*sway+.016*(speed-this.pace)
  if(dish){
   this.place(dish,.087,y-.04,z,.06,true)
   const scoop=1-smooth(t,.04,.21)
   spoon.rotation.set(.18*lift,.12+.44*lift,this.tilt*.4)
   this.tip.set(.134,.008,-.067).applyQuaternion(spoon.quaternion)
   this.target.set(x+.083*scoop,y+.1-.069*scoop,z+.059).lerp(this.lip.sub(this.tip),lift)
   this.place(spoon,this.target.x,this.target.y,this.target.z,.009,false,lift)
   item.bite.visible=using&&t>.16&&t<.57
   return
  }
  const angle=drink?-.18*lift-(id===4?1.01:.68)*sip:(bread?.89:-.17)*lift
  o.rotation.set(angle+.021*(this.pace-speed)*(1-lift),0,this.tilt*(1-lift)+(bread?.678:-.085)*lift)
  this.tip.fromArray(tip).applyQuaternion(o.quaternion)
  this.lip.sub(this.tip)
  this.target.set(x,y,z).lerp(this.lip,lift)
  this.target.z+=.049*sin(lift*PI)
  if(id===7&&this.pick){
   root.worldToLocal(this.source.copy(this.pick))
   const at=placing?.689-this.age:this.age
   const taking=smooth(at,.208,.63)
   this.target.lerp(this.source,1-taking)
   this.target.y+=.075*sin(taking*PI)
   if(at<.208){
    // Approach the side first so the open fingertips clear the rim.
    const retract=1-smooth(at,.02,.173)
    this.target.lerp(this.tip.set(x,y-.16,z),retract)
    this.target.x-=.112*smooth(at,0,.098)*(1-smooth(at,.12,.208))
   }
  }
  this.place(o,this.target.x,this.target.y,this.target.z,radius,false,drink?0:lift,drink)
  if(id===7&&this.pick)o.position.lerp(this.source,1-smooth(placing?.689-this.age:this.age,.196,.213))
  const contents=placing?this.pick:c
  o.fill?.(contents.sips??2,smooth(t,.39,.69),-this.tilt*1.5,contents.brew)
 }
}
