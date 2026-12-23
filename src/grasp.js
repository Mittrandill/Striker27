import {T} from './engine.js'
import {refreshment} from './refreshments.js'
import {smooth} from './boarding.js'
import {closeArms} from './arm-detail.js'

const {sin,cos,exp,min,max,PI}=Math
const vec=()=>new T.Vector3()
const up=new T.Vector3(0,1,0),forward=new T.Vector3(0,0,1),axis=new T.Vector3(1,0,0)
const axes=(x,y,z)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
// Local hand axes run from wrist to knuckles, out of the palm and to the thumb.
const grip=axes(forward,new T.Vector3(1,0,0),up)
const support=axes(forward,up,new T.Vector3(-1,0,0))
const wheelGrip=[-1,1].map(side=>axes(new T.Vector3(1,0,0),new T.Vector3(0,0,-side),new T.Vector3(0,side,0)))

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
  if(!o.isSkinnedMesh)return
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
  parts.push(inside=>{o.visible=!inside||!!cut;o.geometry=inside&&cut?cut:whole})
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
  for(const [name,b] of Object.entries(bones))if(name.includes('Finger'))trackJoint(b)
 }
 view(inside){
  if(!this.avatar.actor||this.inside===inside)return
  if(inside)this.sleeves??=sleeves(this.avatar.actor)
  this.sleeves?.(inside)
  this.inside=inside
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
 place(o,x,y,z,radius,left=false,raise=0){
  const {bones,root,reach}=this.avatar
  const s=left?'L':'R',palm=bones[s+'Hand'],fore=bones[s+'Forearm']
  const orient=this.orientation.copy(o.quaternion).multiply(left?support:grip)
  if(raise)orient.premultiply(this.wrist.setFromAxisAngle(axis,-.56*raise))
  const broad=radius>=.031
  this.offset.set(left?.084:broad?.065:.073,left?.044:radius+.016,left?0:-.006).applyQuaternion(orient)
  this.target.set(x,y,z).sub(this.offset)
  root.localToWorld(this.target)
  reach(bones[s+'UpperArm'],fore,palm,left?1:-1,this.target,1,0,raise)
  fore.getWorldQuaternion(this.parent).invert()
  palm.quaternion.copy(this.parent).multiply(root.quaternion).multiply(orient)
  const curl=left?.05:min(1,max(0,(.045-radius)/.036))
  fingers(bones,s,curl,left)
  if(!left){
   // Oppose the thumb on the near wall, clear of the open rim.
   bones.RFinger0.rotation.set(-1.54,-.08,(broad?1.68:1.56)-.57*curl,'ZYX')
   bones.RFinger01.rotation.set(0,-.14,.38)
   bones.RFinger02.rotation.set(0,-.23,.35)
  }
  palm.getWorldPosition(o.position)
  root.worldToLocal(o.position).add(this.offset)
 }
 pickup(cup){
  if(this.current)this.current.o.visible=false
  this.current=null
  this.pick={x:cup.x,y:cup.y+.057,z:cup.z}
 }
 approach(w,dt){
  if(!this.pick)return
  if(w.c.hand!==7||w.c.driving||w.pose){this.pick=null;return}
  const {root}=this.avatar
  const p=this.pick
  const angle=Math.atan2(p.x-root.position.x,p.z-root.position.z)+.25-root.rotation.y
  if(!w.pov)root.rotation.y+=Math.atan2(sin(angle),cos(angle))*(1-exp(-dt*16))
  if(this.current&&this.age>.5)this.pick=null
 }
 update(w,dt,speed,scan){
  const {c,pose}=w,player=this.avatar
  const using=pose==='eat'||pose==='drink'
  const id=scan||c.driving||c.riding||(!using&&pose)?null:using?w.ate:c.hand
  if(this.current?.o)this.current.o.visible=false
  if(id==null){this.current=null;this.using=false;this.lift=0;return}
  if(!this.items.has(id))this.items.set(id,refreshment(player.root,id))
  const item=this.items.get(id),{o,dish,spoon,tip,drink,radius}=item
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
  if(!using||!this.using)this.time=0
  this.using=using
  this.age+=dt;this.time+=dt
  const t=using?this.time/(id===7?1.28:1.52):0
  const lift=smooth(t,.06,.41)*(1-smooth(t,.68,.98))
  this.lift=lift
  const sip=smooth(t,.34,.56)*(1-smooth(t,.65,.87))
  const take=1-smooth(this.age,0,.34)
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
  if(this.pick){
   const lean=smooth(this.age,0,.14)*(1-smooth(this.age,.2,.49))
   player.tilt(bones.Spine1,min(.86,.92-this.pick.y*.59)*lean,0,0)
  }
  player.head.rotateZ((drink?-.115:.08)*sip)
  bones.MBottomLip.getWorldPosition(this.lip)
  root.worldToLocal(this.lip)
  const x=-.172+this.tilt*.17+.021*sway,y=(w.pov?1.37:1.18)+.012*cos(this.phase*2)*gait-.23*take+.004*sin(w.clock*2.7)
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
  const angle=drink?-.18*lift-(id===4?1.01:.68)*sip:-.17*lift
  o.rotation.set(angle+.021*(this.pace-speed)*(1-lift),0,this.tilt*(1-lift)-.085*lift)
  this.tip.fromArray(tip).applyQuaternion(o.quaternion)
  this.lip.sub(this.tip)
  this.target.set(x,y,z).lerp(this.lip,lift)
  this.target.z+=.049*sin(lift*PI)
  if(id===7&&this.pick){
   root.worldToLocal(this.source.copy(this.pick))
   const taking=smooth(this.age,.17,.49)
   this.target.lerp(this.source,1-taking)
   this.target.y+=.056*sin(taking*PI)
  }
  this.place(o,this.target.x,this.target.y,this.target.z,radius,false,drink?0:lift)
  if(id===7&&this.pick)o.position.lerp(this.source,1-smooth(this.age,.145,.32))
  o.fill?.((c.sips??2)+(id===7&&using?1:0),smooth(t,.39,.69),-this.tilt*1.5)
 }
}
