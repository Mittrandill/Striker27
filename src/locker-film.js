import {cam,aimSun,T} from './engine.js'
import {briefingPlan} from './coach-talk.js'
import {wearing,streetwear} from './wardrobe.js'
import {approaches} from './formations.js'
import {sound} from './audio.js'

const {sin,cos,PI,min,max}=Math
const clamp=t=>min(1,max(0,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
const hand=new T.Vector3(),at=new T.Vector3(-74,1.35,-74.6)
function frame(x,y,z,u,v,w,fov){
 cam.position.set(x,y,z)
 cam.up.set(0,1,0)
 cam.lookAt(u,v,w)
 cam.fov=min(83,fov*max(1,1.17/cam.aspect)**.67)
 cam.updateProjectionMatrix()
}

function put(o,x,z,angle,dt,t,seat=0,pace=0,speaking=false){
 o.root.visible=true
 o.root.position.set(x,.031,z)
 o.root.rotation.set(0,angle,0)
 if(o.motion)o.motion.seated=seat
 o.animate(dt,pace,0,seat?'sit':speaking?'talk':'',t)
 if(o.motion)delete o.motion.seated
}
function gesture(o,t,point){
 const b=o.bones
 if(!b)return
 const turn=.23*sin(t*1.49)+.17*cos(t*2.13),beat=.5+.5*sin(4.25*t)
 o.tilt(b.Head,-.028+.043*cos(5.6*t),turn-.47*point,.036*sin(3.4*t))
 o.tilt(b.Spine1,.056+.027*beat,-.23*point,0)
 o.aim(b.RUpperArm,b.RForearm,-.59,-.78,.18+.37*beat,.9)
 o.aim(b.RForearm,b.RHand,.26,.18+.89*beat,1,.96)
 o.aim(b.LUpperArm,b.LForearm,.73,-.24,.46,point)
 o.aim(b.LForearm,b.LHand,.97,.32+.31*cos(2.2*t),.5,point)
 const syllable=.31+.19*sin(t*18.7)+.095*sin(t*13.2)
 o.faceControls?.(.073+.09*beat,0,0,syllable*clamp(.9+.59*cos(4.13*t)))
}

function prepare(o,dt,t,progress,dressed){
 put(o,-78.433,-75.155,-PI/2+.033,dt,t)
 if(!o.bones)return
 const b=o.bones
 const reach=dressed?.04:smooth((progress-.36)*1.82)
 o.tilt(b.Spine1,.08*reach,.05*reach,.012*sin(t*3))
 o.tilt(b.Head,.122-.071*reach,.046*cos(t*2),.036)
 o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,hand.set(-78.976,1.58+.06*reach,-75.335),reach)
 o.reach(b.LUpperArm,b.LForearm,b.LHand,1,hand.set(-78.986,1.392,-75.017),reach*.84)
}
function collar(o,dt,t,p){
 put(o,-78.202,-75.04,.53+.49*smooth(p),dt,t)
 if(!o.bones)return
 const adjust=.17+.83*(1-smooth(p*1.22))
 o.tilt(o.bones.Head,.359*adjust,.12*sin(t*2),0)
 o.tilt(o.bones.Spine1,.12*adjust,0,0)
 for(const [k,s] of [['L',1],['R',-1]]){
  const b=o.bones
  const target=o.root.localToWorld(hand.set(.112*s,1.372-.173*smooth(p*1.25),.148+.016*sin(11*t)))
  o.reach(b[k+'UpperArm'],b[k+'Forearm'],b[k+'Hand'],s,target,adjust)
 }
}

function listen(o,s,z,i,dt,t){
 const phase=t*1.48+i*2.35
 put(o,-74+s*3.208,z,-s*(PI/2+.136),dt,t+i*.48,1)
 if(!o.bones)return
 const nod=.083*sin(phase*3)*smooth(cos(phase*.91))
 o.tilt(o.bones.Spine1,.114+.027*sin(phase),-.124*s,0)
 o.tilt(o.head,-.238+.033*cos(phase*1.6)+nod,-.44*s+.044*sin(phase),.021*cos(phase))
 o.faceControls?.(.108+.074*sin(phase),0,0,0)
}
function team(f,dt,t,id,p){
 const {players,coach,hero}=f
 const exit=id==='exit'
 for(let i=0;i<players.length;i++){
  const side=i%2?1:-1,row=Math.floor(i/2),o=players[i]
  if(exit){
   const z=-72.78-1.13*row+3.9*p
   put(o,-74+side*(.508+.039*sin(phaseOf(i,t))),z,.035*sin(phaseOf(i,t)),dt,t+i,0,1.49)
  }else if(row<3){
   listen(o,side,-73.222-.837*row,i,dt,t)
  }else{
   put(o,-74+side*(1.338+(row-3)*.934),-72.054+.09*cos(i),PI+side*(.281+(row-3)*.239),dt,t+i*.3)
   if(o.bones)o.tilt(o.head,.035*sin(t*2.2+i),.096*cos(1.6*t+i),0)
  }
 }
 if(exit){
  put(hero,-74,-71.796+4.21*p,.012,dt,t,0,1.6)
  put(coach,-75.865,-71.715,.78,dt,t)
 }else{
  if(id!=='rack'&&id!=='change')listen(hero,-1,-75.656,11,dt,t)
  const point=id==='board'?smooth(p*3)*(1-smooth((p-.77)*4.2)):0
  put(coach,-75.552+.29*sin(t*.79)-.18*point,-76.833+.116*sin(.889*t),.49+.19*cos(.79*t)+1.14*point,dt,t,0,0,true)
  gesture(coach,t,point)
 }
}
const phaseOf=(i,t)=>t*2.4+2.93*i

// Direct the real squad and coach inside the actual clubhouse. The
// simulation stays paused, and the saved street position is untouched.
export class LockerFilm{
 constructor(w,mode,overlay){
  this.w=w
  this.overlay=overlay
  this.plan=briefingPlan(w.c,mode)
  this.hero=w.player
  this.look=wearing(w.c)
  this.next=this.plan.out?'kit':streetwear(w.c)
  this.portrait={near:cam.near,fov:cam.fov}
  cam.near=.043
  this.index=0
  this.age=this.time=0
  w.briefing=this
  w.grasp.view(false)
  this.hidden=[]
  for(const n of [w.umbrella?.current?.shaft,w.card,...w.walkers.map(o=>o.q.root)]){
   if(n?.visible){n.visible=false;this.hidden.push(n)}
  }
  const {squad}=w.court
  w.court.view({...w.c,x:-74,z:-74.5},1-w.court.power)
  aimSun(w.sun,at)
  w.shopLight.intensity=9.8
  w.shopLight.position.set(-74.39,2.92,-74.68)
  if(mode!=='change'){
   squad.show(true)
   this.coach=mode==='match'?w.walkers.find(o=>o.id===323)?.q||squad.coach:squad.coach
   this.coachAt={position:this.coach.root.position.clone(),angle:this.coach.root.rotation.y}
   squad.coach.root.visible=this.coach===squad.coach
   this.players=squad.players
   for(const o of this.players)o.changeBib?.(false)
  }else squad.show(false)
  overlay.innerHTML='<div class="filmTop"><div><b></b><span></span></div><button data-act="cancelBrief" aria-label="Geri dön">Geri <kbd>Esc</kbd></button></div>'+
   '<div class="filmLine" role="status"><b></b><div></div></div>'+
   '<div class="filmFoot"><div class="filmPlan"></div><button data-act="skipBrief">Atla <kbd>Boşluk</kbd></button></div><i></i>'
  this.begin()
  this.step(0)
 }
 get shot(){return this.plan.shots[this.index]}
 choose(i){
  if(this.shot.id!=='board'||!approaches[i])return
  this.plan=briefingPlan(this.w.c,'match',i)
  this.time=0
  this.begin()
 }
 begin(){
  const {overlay,shot,plan}=this
  const {id,label,line,speaker}=shot
  if(id==='change')sound('cloth')
  if(id==='board')sound('paper')
  if(id==='exit')sound('go')
  const q=s=>overlay.querySelector(s)
  q('.filmTop b').textContent=plan.heading
  q('.filmTop span').textContent=label
  q('.filmLine').hidden=!line
  q('.filmLine b').textContent=speaker
  q('.filmLine div').textContent=line
  q('.filmPlan').innerHTML=id==='board'?approaches.map((a,i)=>'<button data-act="planBrief:'+i+'" aria-pressed="'+(plan.approach===i)+'">'+a.name+'</button>').join(''):''
  const shirt=id==='rack'?this.look:this.next
  this.w.grasp.dress(shirt,shirt==='craft'?this.w.c.mavi?.stencil:0,this.w.c)
  this.w.court.interior.userData.kit(shirt==='kit',id==='board'||id==='reaction'?plan.board:'')
 }
 step(dt){
  this.age+=dt
  this.time+=dt
  while(this.time>=this.shot.duration){
   this.time-=this.shot.duration
   if(++this.index>=this.plan.shots.length)return true
   this.begin()
  }
  const {shot:{id,duration},age:t,hero}=this
  const p=this.time/duration,a=smooth(p)
  this.overlay.querySelector('i').style.transform='scaleX('+((this.index+p)/this.plan.shots.length)+')'
  if(this.players)team(this,dt,t,id,p)
  switch(id){
   case 'rack':
    prepare(hero,dt,t,p,this.look==='kit')
    if(this.look==='kit')frame(-78.105,1.308+.13*a,-74.752,-79.078,1.881,-75.24,58-5*a)
    else frame(-78.196,1.623+.028*a,-74.55-.139*a,-79.115,1.496+.055*a,-75.237,60-7*a)
    break
   case 'change':
    collar(hero,dt,t,p)
    frame(-77.69-.035*a,1.496+.17*a,-73.882,-78.23,1.459+.073*a,-75.033,46-5*a);break
   case 'room':
    frame(-74.1+.31*a,1.984-.27*a,-70.285-.99*a,-74.17,1.167,-75.87,65-4*a);break
   case 'board':
    frame(-73.644-.53*a,1.57+.051*a,-73.592-.361*a,-74.201,1.499,-77.246,44+3*a);break
   case 'reaction':
    frame(-75.491-.286*a,1.167,-76.59+.202*a,-77.16,1.104,-75.556,30-2*a);break
   case 'coach':{
    const x=this.coach.root.position.x
    frame(x+1.05+.28*a,1.539,-74.788-.232*a,x,1.415,-76.83,32-2*a);break
   }
   case 'exit':
    frame(-73.665,.936+.42*a,-68.48+2.29*p,-74,1.11,-71.53+4.21*p,55+3*a);break
  }
  return false
 }
 end(){
  const {w,portrait,players,coach}=this
  const {squad}=w.court
  if(players){
   for(const o of [...players,coach]){
    o.changeBib?.(true)
    o.faceControls?.(0,0,0,0)
    o.root.visible=true
    o.animate(.01)
   }
   if(coach!==squad.coach){
    coach.root.position.copy(this.coachAt.position)
    coach.root.rotation.y=this.coachAt.angle
    coach.root.visible=false
   }
   squad.coach.root.visible=true
  }
  squad.show(false)
  squad.last=null
  for(const o of this.hidden)o.visible=true
  Object.assign(cam,portrait)
  cam.updateProjectionMatrix()
  this.hero.root.rotation.set(0,PI-w.yaw,0)
  w.briefing=null
  w.ready=false
 }
}
