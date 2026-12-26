import {T,group,scene,cam,cyl,box,ell,mat,finish,batch,blob,V,PI,sin,max,min,ease} from './engine.js'
import {table,packedMeal} from './shore.js'
import {dinnerLines,answerAtTable,freshBite} from './shore-talk.js'
import {tulip} from './tulip.js'
import {plate,spoon,rim} from './meals.js'
import {smooth} from './boarding.js'
import {sound} from './audio.js'
import {Grasp} from './grasp.js'

const yt=.752,hand=V(),lip=V(),tip=V()

export function setting(at=table,height=yt,spread=.228){
 const root=group(scene,at.x,height,at.z)
 const settings=[-1,1].map(side=>{
  const q=group(root,spread*side,0,-.008)
  q.rotation.y=-side*PI/2
  const cup=group(q,.153,0,.079),tea=tulip(cup),saucer=group(q,.153,0,.079),porcelain=mat('#fef7de',.28)
  cyl(saucer,.056,.046,.009,0,.005,0,porcelain,24)
  rim(saucer,.048,.002,.011,'#af483a')
  blob(q,0,.001,.01,.366,.347,.63)
  const napkin=finish('canvas','#b85232')
  box(q,.093,.008,.196,-.143,.006,.02,napkin,.003)
  for(const x of [-.181,-.172])box(q,.004,.001,.195,x,.0102,.02,'#f3e8ce')
  batch(q)
  const tool=group(q)
  spoon(tool)
  const bite=ell(tool,.017,.006,.013,.134,.006,-.067,'#e0ad51',10)
  return {q,tool,bite,cup,tea,saucer,plates:{}}
 })
 return {root,settings}
}

const hands=new WeakMap(),bias=new T.Quaternion(),xAxis=V(1,0,0),yAxis=V(0,1,0)
export function cupReach(actor,set,sip,weight){
 if(!weight)return
 if(!hands.has(actor)){
  const arm=new Grasp(actor),proxy={position:V(),quaternion:new T.Quaternion()}
  const blend=Object.entries(actor.bones).filter(([name])=>/^L(UpperArm|Forearm|Hand|Finger)/.test(name))
   .map(([,bone])=>({bone,from:new T.Quaternion()}))
  hands.set(actor,{arm,proxy,blend})
 }
 const {arm,proxy,blend}=hands.get(actor)
 if(weight<1)for(const {bone,from} of blend)from.copy(bone.quaternion)
 const {cup,radius=.029}=set
 const v=cup.localToWorld(hand.set(0,.056,0))
 actor.root.worldToLocal(v)
 const raise=.58*sip
 const orientation=cup.getWorldQuaternion(proxy.quaternion)
 orientation.premultiply(actor.root.getWorldQuaternion(bias).invert())
 orientation.multiply(bias.setFromAxisAngle(yAxis,-.287-.152*sip))
 // Undo the automatic wrist pitch. The glass already tilts at the lip.
 orientation.premultiply(bias.setFromAxisAngle(xAxis,.56*raise))
 arm.place(proxy,v.x,v.y,v.z,radius,true,raise,true)
 if(weight<1)for(const {bone,from} of blend)bone.quaternion.copy(from.slerp(bone.quaternion,weight))
}

// The cutlery moves between the actual dish and lip joints of both actors.
// The underlying seated clip supplies the pelvis, blink and breathing motion.
export function dine(o,set,side,s){
 const {root,bones:b}=o
 const {tool,bite,q,cup}=set
 const sit=smooth(s.age,0,1.22)
 const joining=1-sit
 const at=s.booth||table
 const height=side===1&&[1,4].includes(s.i)?.008:.025
 root.position.set(at.x+(s.booth?.818:.684)*side,height+(s.booth?.022:0),at.z-.113*joining)
 root.rotation.y=-side*PI/2+side*(.058+.48*joining)
 root.visible=true
 const phase=s.phase,t=s.time
 const biteAt=phase==='eat'?t+(side===1?.07:-.65):-1
 const teaAt=phase==='share'?t+(side===1?-.39:.07):-1
 const drinking=smooth(teaAt,-.041,.304)*(1-smooth(teaAt,2.26,2.718))
 const sip=smooth(teaAt,.36,1.02)*(1-smooth(teaAt,1.611,2.26))
 const eating=smooth(biteAt,0,.539)*(1-smooth(biteAt,1.812,2.56))
 const lift=smooth(biteAt,.49,1.18)*(1-smooth(biteAt,1.501,2.131))
 const chew=smooth(biteAt,1.37,1.49)*(1-smooth(biteAt,2.47,2.88))
 const speech=phase==='answer'||phase==='talk'||phase==='remark'
 const speaking=speech&&side===1&&t<2.53
 const smile=(phase==='share'||phase==='portrait'||phase==='photo')?.69:.24
 const look=s.forward
 if(!b)return
 const nod=speech?.045*sin(s.age*5):0
 o.tilt(b.Spine1,.156+.167*eating+.077*drinking,-side*look*.37,.012*sin(s.age*2.1))
 o.tilt(b.Head,-.057+nod+.264*eating-.249*lift-.146*sip,-side*(look*.697+.055*sin(s.age*1.8)),.024*Math.cos(s.age*3.5))
 for(const sign of [1,-1])o.plantFoot(sign,.144*sign,.101,.284+.032*sign,0,sit)
 const opening=smooth(biteAt,.93,1.196)*(1-smooth(biteAt,1.36,1.558))
 const mouth=speaking?.38*(.56+.44*sin(t*17+sin(t*5))):opening*.74+chew*(.123+.109*sin(t*18))
 o.faceControls?.(smile,0,speaking?.32:0,mouth)
 b.MBottomLip.getWorldPosition(lip);q.worldToLocal(lip)
 if(set.plate)set.plate.scale.y=1-smooth(biteAt,1.28,1.55)*.081
 // The tea glass lifts off its own saucer and pivots around the rim.
 cup.rotation.x=-.62*sip
 tip.set(0,set.rimHeight||.102,set.rimDepth||-.028).applyQuaternion(cup.quaternion)
 hand.copy(lip).sub(tip)
 cup.position.set(.153,0,.079).lerp(hand,sip)
 if(set.tea.visible)set.tea.fill(s.age+side*1.74,phase==='portrait'||phase==='photo'?1:smooth(teaAt,.947,1.84),sin(PI*sip)*.048)
 q.localToWorld(hand.set(.124,.029,-.174))
 o.reach(b.LUpperArm,b.LForearm,b.LHand,1,hand,sit,.041,.038,.68)
 o.wrist(1,-.18,-.39,.88,sit,.16,2.29)
 cupReach(o,set,sip,drinking)
 // Move the end of the spoon through the serving before lifting the bite.
 tool.rotation.set(.075+.022*lift,-2.034+1.33*eating+1.47*lift,.023+.18*lift)
 tip.set(.134,.006,-.067).applyQuaternion(tool.quaternion)
 lip.sub(tip)
 hand.set(-.149+.034*eating,.022+.044*eating,-.076+.024*eating)
 hand.lerp(lip,lift);hand.y+=.028*sin(PI*lift)
 tool.position.copy(hand)
 q.localToWorld(hand)
 q.localToWorld(tip.set(-.118,.032,-.176))
 hand.lerp(tip,1-eating)
 o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,hand,sit,.046,.097+.46*lift,.58)
 o.wrist(-1,.239,.87*lift-.34,.96,sit,.18+.731*eating,1.94-1.52*eating)
 bite.visible=biteAt>.56&&biteAt<1.33
}

export function supper(w,i){
 const actor=w.walkers.find(o=>o.friend&&o.i===i)
 const {x,z,q}=actor
 const saved={x,z,position:q.root.position.clone(),rotation:q.root.rotation.y,pose:actor.pose}
 const {root,settings}=w.serving??=setting()
 const meal=packedMeal(w.c)
 root.visible=true
 for(const set of settings){
  const id=meal.id+(meal.herb?'b':'')
  set.plate=set.plates[id]??=plate(set.q,meal.id,meal.herb)
  for(const p of Object.values(set.plates))p.visible=p===set.plate
 }
 actor.pose='sit';actor.x=table.x+.7;actor.z=table.z
 const s={
  i,meal,firstBite:freshBite(i,meal),lines:dinnerLines(w.c,i),phase:'join',age:0,time:0,forward:0,
  go(p){this.time=0;this.phase=p},
  say(n){
   if(this.phase!=='talk')return
   const answer=answerAtTable(w.c,i,n)
   if(!answer)return
   this.answer=answer;this.go('answer')
  },
  step(dt){
   this.time+=dt;this.age+=dt
   const {time:t,phase:p}=this
   if(p==='join'&&t>=1.32){sound('plate');this.go('eat')}
   if(p==='eat'&&t>=3.52)this.go('talk')
   if(p==='share'&&t>=3.17)this.go('portrait')
   else if(p==='share'&&t>=1.046&&!this.sipped){this.sipped=true;sound('sip')}
   if(p==='portrait'&&t>=1.72)this.go('photo')
   const look=p==='portrait'||p==='photo'
   this.forward=ease(this.forward,look?1:0,3.71,dt)
  },
  view(){
   dine(w.player,settings[0],-1,this)
   dine(q,settings[1],1,this)
   const look=this.forward,chat=(this.phase==='talk'||this.phase==='answer')
   this.chat=ease(this.chat||0,chat?1:0,3.52,w.player.motion?.dt||0)
   const h=this.chat
   const distance=max(1.87,2.32/cam.aspect)+.395*(1-smooth(this.age,0,2.93))
   const x=.16*sin(this.age*.45)*(1-look)-.721*h
   cam.position.set(table.x+x,1.326+.236*(1-look)-.182*h,table.z-distance+.602*h)
   cam.lookAt(table.x+.396*h,1.014-.068*look-.062*h,table.z+.051)
  },
  end(){
   actor.x=saved.x;actor.z=saved.z;actor.pose=saved.pose
   q.root.position.copy(saved.position);q.root.rotation.y=saved.rotation
   root.visible=false
  }
 }
 return s
}

// Copy only the rendered scene. No UI, personal name or external service.
// One small frame per friend bounds the career storage cost.
export function snapshot(canvas,width=480,height=292,filter='none'){
 try{
  const image=document.createElement('canvas')
  image.width=width;image.height=height
  const {width:w,height:h}=canvas
  const ratio=image.width/image.height,dw=min(w,h*ratio),dh=dw/ratio
  const g=image.getContext('2d')
  g.imageSmoothingQuality='high'
  g.filter=filter
  g.drawImage(canvas,(w-dw)*.5,(h-dh)*.5,dw,dh,0,0,width,height)
  const jpg=image.toDataURL('image/jpeg',width>480?.86:.79)
  return jpg.length>=254000?image.toDataURL('image/jpeg',.69):jpg
 }catch{return null}
}
