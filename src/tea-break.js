import {V,PI,group,scene,cam,ell,cyl,mat,sin,cos,ease,batch} from './engine.js'
import {meetTypes} from './career.js'
import {teaLines} from './tea-talk.js'
import {cupReach} from './table-view.js'
import {smooth} from './boarding.js'
import {rim,lathe} from './meals.js'
import {tulip} from './tulip.js'
import {sound} from './audio.js'

const hand=V(),lip=V(),edge=V()
function tray(){
 const root=group(scene),cup=group(root),saucer=group(root)
 const tea=tulip(cup),china=mat('#fff5da',.28),red=mat('#ad372a',.39)
 lathe(saucer,[[0,.005],[.04,.004],[.059,.009],[.063,.016],[.062,.018],[.046,.011],[.036,.009],[0,.009]],china,48)
 rim(saucer,.057,.0018,.015,red)
 for(let k=0;k<8;k++){
  const a=PI*k*.25
  ell(saucer,.004,.0017,.009,.047*sin(a),.012,.047*cos(a),red,8).rotation.y=a
 }
 cyl(saucer,.04,.036,.004,0,.004,0,china,36)
 batch(saucer)
 return {root,cup,tea,saucer}
}
function holdTea(o,gear,side,s){
 const {bones:b,root}=o
 const {age,home,chat,phase,time:t}=s
 const guest=side>0
 const {x,z,angle:a}=s.place
 const sit=home?1:smooth(age,.02,1)
 const across=side*(home?.602:.412)
 const front=home?0:.049+.242*(1-sit)
 root.visible=true
 root.position.set(x+across*cos(a)+front*sin(a),home?.023:.092+.031*sit,z-across*sin(a)+front*cos(a))
 root.rotation.y=a-side*(home?.897+.162*chat:.29+.083*chat)
 if(!b)return
 const leave=phase==='sip'||phase==='done'
 const drink=leave?t-(guest?.53:.04):-1
 const lift=smooth(drink,0,.822)*(1-smooth(drink,1.644,2.492))
 const tilt=smooth(drink,.702,1.139)*(1-smooth(drink,1.34,1.758))
 const reply=!guest&&phase==='answer'&&t<1.31
 const speaking=reply||guest&&(phase==='talk'&&t<3.9||phase==='answer'&&t>1.41&&t<4.41)
 const turn=(home?.27:.71)*chat
 const pulse=sin(age*1.363+side*.932)
 const nod=speaking?.046*sin(t*4.7):.028*pulse
 o.tilt(b.Spine1,.077+.03*lift,-side*.39*turn,.021*pulse)
 o.tilt(b.Head,.061+nod-.131*tilt+.178*(1-chat),-side*(turn+.113)+.052*pulse,side*.032)
 o.faceControls?.(.25+.164*chat,0,speaking?.18:0,speaking?.293*(.54+.46*sin(t*19+sin(t*6))):tilt*.194)
 if(!home)for(const k of [-1,1])o.plantFoot(k,.141*k,.019,.283+.053*side*k,.034,sit)
 const {cup,tea,saucer}=gear
 gear.root.visible=true
 gear.root.position.copy(root.position)
 gear.root.quaternion.copy(root.quaternion)
 const height=home?1.092:.762
 const reach=.326-.062*(1-sit)+.013*pulse-(home?0:.067*chat)
 const sway=.011*sin(age*3+side)
 saucer.position.set(.021-.066*lift,height+.016*pulse+sway+(home?0:.019*chat),reach)
 hand.copy(saucer.position).add(edge.set(-.102,-.047,-.036))
 o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,root.localToWorld(hand),1,.019,.13,.52)
 o.wrist(-1,.925,-.036,.386,1,0,-2.65)
 b.MBottomLip.getWorldPosition(lip)
 root.worldToLocal(lip)
 cup.rotation.set(-.045*lift-.611*tilt,.021,.022*pulse*lift)
 edge.set(0,.104,-.029).applyQuaternion(cup.quaternion)
 cup.position.copy(saucer.position).lerp(lip.sub(edge),lift)
 cup.position.x+=.132*sin(PI*lift)
 cup.position.y+=.031*sin(PI*lift)
 tea.fill(age+side*2.04,smooth(drink,.92,1.585),.05*sin(lift*PI))
 cupReach(o,gear,tilt,1)
}

// Look for a two-person space relative to the furniture, including the
// player's edits. The front of both flats is the first choice for the camera.
function reception(w){
 const trial=[[0,1.05,0],[0,1.43,0],[.528,.263,0],[0,-.257,0]]
 for(let z=-1.75;z<=1.75;z+=.67)for(let x=-1.66;x<1.66;x+=.67)
  for(const a of [0,PI/2,-PI/2,PI])trial.push([x,z,a])
 for(const [x,z,a] of trial){
  if(![-.74,-.51,-.24,0,.24,.51,.74].every(v=>w.can(x+v*cos(a),z-v*sin(a))))continue
  if(![.35,.9,1.44,1.94].every(v=>w.can(x+v*sin(a),z+v*cos(a))))continue
  return {x,z,angle:a}
 }
}
function view(s){
 const {x,z,angle:a}=s.place
 const {home,chat,age}=s
 const turn=smooth(age,.47,2.54)
 const aspect=Math.min(1,cam.aspect),mobile=aspect<.84
 const at=(u,y,v)=>hand.set(x+u*cos(a)+v*sin(a),y,z-u*sin(a)+v*cos(a))
 const high=home?1.36:1.103
 const aim=home?1.329:1.088
 const range=(home?1.891:1.517)+.208*(1-turn)
 const close=chat*(mobile?.12:1)
 const u=-(home?.435:.603)*close+.064*sin(age*.53)
 const v=range-(home?.604:.356)*close
 if(!home&&s.phase==='join'){
  // Establish the sea behind the two friends. Keep the lens clear of
  // the planter, bin and the artist who draws by the central bench.
  cam.position.copy(at(-1.246+.203*turn,1.728,-1.442))
  cam.lookAt(at(.033,1.075,.23))
  return
 }
 cam.position.copy(at(u,high+.211-.055*close,v))
 cam.lookAt(at((home?.344:.28)*close,aim-.025*close-(mobile?.153:0),.068))
}
export function teaBreak(w,i,bench){
 const home=w.home
 const place=home?reception(w):{x:bench.x,z:bench.z,angle:0}
 if(!place)return
 const friend=home?null:w.companion
 const q=friend?.q||((w.visitors??={})[i]??=w.resident(i))
 const saved={position:q.root.position.clone(),rotation:q.root.rotation.y,pose:friend?.pose}
 if(friend)friend.pose='sit'
 const settings=w.tea??=[tray(),tray()]
 const minutes=meetTypes[home?2:0][2],fov=cam.fov
 const s={
  i,home,place,duo:true,phase:'join',time:0,age:0,chat:0,lines:teaLines(w.c,i,home),
  sky:{date:w.c.date,climate:w.c.climate,snowCover:w.c.snowCover},
  go(phase){
   if(phase==='sip')this.progress=smooth(this.age,0,8.16)*.73
   this.phase=phase;this.time=0
  },
  say(n){
   if(this.phase!=='talk'||!this.lines.choices[n])return
   this.answer=this.lines.choices[n];this.go('answer')
  },
  step(dt){
   this.age+=dt;this.time+=dt
   if(this.phase==='join'&&this.time>=1.627)this.go('talk')
   if(this.phase==='sip'){
    if(this.time>=1.012&&!this.drank){this.drank=true;sound('sip')}
    if(this.time>=2.651&&!this.rested){this.rested=true;sound('plate')}
    if(this.time>=3.411)this.phase='done'
   }
   this.chat=ease(this.chat,this.phase==='talk'||this.phase==='answer'?1:0,3.294,dt)
   const u=this.phase==='sip'||this.phase==='done'?this.progress+(1-this.progress)*smooth(this.time,0,3.21):.73*smooth(this.age,0,8.16)
   this.sky.date=w.c.date+minutes*u
  },
  view(w,dt){
   const lens=360/PI*Math.atan(Math.tan(fov*PI/360)*Math.max(1,1.034/cam.aspect))
   if(lens!==cam.fov){cam.fov=lens;cam.updateProjectionMatrix()}
   if(home)q.animate(dt,0,0,'',this.age)
   holdTea(w.player,settings[0],-1,this)
   holdTea(q,settings[1],1,this)
   view(this)
  },
  end(){
   cam.fov=fov;cam.updateProjectionMatrix()
   for(const seat of settings)seat.root.visible=false
   if(friend){
    q.root.position.copy(saved.position);q.root.rotation.y=saved.rotation;friend.pose=saved.pose
   }else q.root.visible=false
  }
 }
 return s
}
