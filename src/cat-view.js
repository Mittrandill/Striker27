import {group,poster,box,ell,cyl,mat,canvasMat,finish,V,scene,batch,blob,PI,sin,cos,max,min,hypot,arc,ease,random} from './engine.js'
import {tabbyModel} from './tabby.js'
import {lathe,rim} from './meals.js'
import {sound} from './audio.js'
import {atHome,homeReady,squareCat} from './cat-care.js'
import {smooth} from './boarding.js'

function findBed(w){
 // Prefer a window or rug corner, but leave room for a custom furniture plan.
 const starts=w.c.starter?[[1.96,1.33],[-2.31,.04],[1.91,-.304]]:[[1.94,-1.46],[2.89,.11],[-4.2,1.83]]
 for(const [x,z] of starts){
  if(w.can(x,z)&&w.can(x-.375,z)&&w.can(x+.375,z)&&w.can(x,z+.375))return {x,z}
 }
 return {x:0,z:w.c.starter?1.64:2.22}
}
function cushion(parent,x,z){
 const p=group(parent,x,.049,z)
 const fabric=finish('canvas','#297d79',3,3)
 ell(p,.491,.064,.489,0,0,0,fabric,31)
 rim(p,.454,.039,.008,fabric)
 rim(p,.469,.006,.045,mat('#efbd77',.7))
 blob(p,0,-.037,0,1.31,1.29,.52)
 batch(p)
}
function bowl(parent){
 const q=group(parent,0,0,.381),glaze=finish('enamel','#19736d')
 lathe(q,[[0,.006],[.119,.006],[.099,.067],[.087,.067],[.069,.019],[0,.016]],glaze,32)
 rim(q,.108,.003,.03,mat('#ffcb72',.54))
 rim(q,.093,.004,.068,mat('#fff2c0',.46))
 const pile=group(q)
 for(let i=0;i<43;i++){
  const r=.011*Math.sqrt(i),a=i*2.399
  cyl(pile,.009,.01,.012,r*cos(a),.051-.002*random(i)-r*.159,r*sin(a),i%2?'#844329':'#c17c41',7).rotation.z=a
 }
 batch(q,true)
 return {q,pile}
}
function foodPacket(w){
 const bag=group(w.player.root)
 const tint=finish('canvas','#de9548',2,1)
 box(bag,.096,.181,.068,0,0,0,tint,.019)
 box(bag,.106,.026,.032,0,.097,0,tint,.007)
 box(bag,.102,.005,.026,0,.111,0,'#462a15')
 const print=canvasMat(256,304,(q,w,h)=>{
  q.fillStyle='#17645e';q.fillRect(0,0,w,h)
  q.fillStyle='#fce7ac';q.textAlign='center';q.font='italic bold 63px Georgia'
  q.fillText('Pati',128,248)
  for(const [x,y,r] of [[128,131,47],[58,84,22],[99,53,24],[156,51,22],[201,86,21]]){
   q.beginPath();q.arc(x,y,r,0,2*PI);q.fill()
  }
 },false)
 for(const j of [-1,1])poster(bag,.085,.119,0,0,j*.035,print,j<0?PI:0)
 batch(bag)
 const bits=group(scene)
 for(let j=0;j<17;j++)cyl(bits,.009,.009,.013,0,0,0,j%2?'#7f4522':'#c67b3b',6)
 return {bag,bits}
}
const start=V(),end=V()
export function pourKibble(w,a){
 const tools=w.packet??=foodPacket(w)
 const {bag,bits}=tools,t=a.progress
 const reach=smooth(t,.097,.351)*(1-smooth(t,.615,.86))
 const turn=smooth(t,.251,.398)*(1-smooth(t,.52,.711))
 bag.visible=t<.85
 bag.rotation.set(.082+1.98*turn,0,.05*turn)
 if(w.player.bones)w.grasp.place(bag,-.163,.65-.187*reach,.246+.046*reach,.033,false,.12)
 else bag.position.set(-.152,.458,.418)
 if(!a.poured&&t>.368){a.poured=true;sound('kibble')}
 bits.visible=t>.325&&t<.65
 if(!bits.visible)return
 bag.localToWorld(start.set(0,.11,0))
 end.set(a.x-.381*sin(a.yaw),.058+(w.home?.104:0),a.z-.381*cos(a.yaw))
 for(const [j,bit] of bits.children.entries()){
  const flight=(t-.326-.205*random(j))/.114
  bit.visible=flight>0&&flight<1
  if(!bit.visible)continue
  bit.position.lerpVectors(start,end,flight)
  bit.position.x+=(random(j+28)-.5)*.09*flight
  bit.position.z+=(random(j+58)-.5)*.09*flight
  bit.position.y=start.y+(end.y-start.y)*flight*flight
  bit.rotation.z=8*flight+j
 }
}
export function catAt(w,parent){
 const {x,z}=w.home?findBed(w):squareCat
 if(w.home)cushion(parent,x,z)
 const p=group(parent,x,w.home?.104:.004,z)
 p.userData.moving=true
 const animate=tabbyModel(p),dish=bowl(p)
 w.hotSpot(x,z,'cat','Tarçın’ı sev',w.home?1.286:1.83)
 const spot=w.hot.at(-1)
 w.catSpot=spot
 spot.open=()=>atHome(w.c)===w.home
 let nap=0,responding=0
 return (time,dt,c)=>{
  const dx=c.x-x,dz=c.z-z,dist=hypot(dx,dz)
  const pose=w.recovery?.id==='cat'?w.recovery:null
  p.visible=(spot.open()&&dist<18)||!!pose
  if(!p.visible)return
  const progress=pose?.progress||0,feeding=pose?.feed,pet=!!pose&&!feeding
  const close=dist<2.81||!!pose
  const goal=pose?pose.yaw+PI:Math.atan2(dx,dz)
  if(pose)p.rotation.y=goal
  else if(close)p.rotation.y+=arc(p.rotation.y,goal)*(1-Math.exp(-dt*4.31))
  const look=close?max(-.72,min(.72,arc(p.rotation.y,goal))):sin(time*.78)*.386
  nap=ease(nap,!close&&w.home?1:0,3.5,dt)
  if(pose&&!pose.purr&&progress>(feeding?.672:.231)){
   pose.purr=true;sound('purr')
  }
  if(feeding)responding=smooth(progress,.501,.694)
  else responding=ease(responding,0,pet?12:2.4,dt)
  const eat=responding*(.973+.067*sin(progress*82+time*3.2))
  dish.q.visible=!!feeding
  dish.pile.visible=progress>.422
  if(feeding){
   const amount=smooth(progress,.414,.606)*(1-smooth(progress,.665,.974))
   dish.pile.scale.setScalar(.14+.86*amount)
  }
  animate(time,{pet,eat,nap,close,look,progress,friend:homeReady(c),breath:sin(time*2.66)})
 }
}
