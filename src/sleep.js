import {PI,sin,cos,cam,V} from './engine.js'
import {smooth} from './boarding.js'
import {forecast} from './climate.js'
import {time} from './data.js'
import {sound} from './audio.js'

const hand=V()
const mix=(a,b,t)=>a+(b-a)*t

// Stage both shots in bed space. The save position remains in the aisle,
// including if the window closes in the middle of a rest.
export function bedtime(w,spot,minutes,alarm){
 const index=+spot.id.slice(5)
 const [kind,u,v,turn]=w.c.home[index],yaw=turn*PI/2,wide=kind==='bed'
 const bed=w.items[index],sx=cos(yaw),sz=sin(yaw)
 const side=u*sx-v*sz>0?-1:1
 const centre=wide?side*.49:-.028
 const a={id:'sleep',sleeping:true,seated:true,progress:0,duration:7.4,
  sky:{date:w.c.date,climate:w.c.climate},minutes,alarm,bed,u,v,sx,sz,side,centre,yaw,wide}
 const motion=w.player.motion
 a.prepare=()=>{
  const t=a.progress
  const covered=a.covered=t>=.202&&t<.736
  const shut=a.shut=smooth(t,.264,.339)*(1-smooth(t,.632,.703))
  if(motion){
   motion.seated=covered?0:smooth(t,0,.084)*(1-smooth(t,.918,1))
   motion.shut=shut
  }
  if(!covered)bed.drape()
  const f=smooth(t,.333,.655)
  a.sky.date=w.c.date+f*minutes
  // Keep the live clock and attendance unchanged until the final frame.
  if(f>0&&f<1)Object.assign(w.weather.climate.now,forecast(a.sky))
  if(!a.rang&&t>=.642){
   a.rang=true
   if(alarm)sound('alarm')
  }
  for(const at of [.063,.225,.704,.914]){
   if(t>=at&&at>(a.rustle||0)){a.rustle=at;sound('duvet')}
  }
  if(a.dial){
   const day=Math.floor(a.sky.date/1440)+1
   a.dial.querySelector('b').textContent=time(a.sky.date)
   a.dial.querySelector('small').textContent='Gün '+day
   a.dial.style.setProperty('--passed',(f*100).toFixed(2)+'%')
  }
 }
 a.end=()=>{
  if(motion){delete motion.seated;delete motion.shut}
  bed.drape()
  a.dial?.remove()
  w.ready=false
 }
 return a
}

function frame(a,dist,h,z,at,aim,depth){
 const {side,centre,u,v,sx,sz}=a
 const x=centre+side*dist
 cam.position.set(u+x*sx+z*sz,h,v-x*sz+z*sx)
 cam.lookAt(u+(centre+at)*sx+depth*sz,aim,v-(centre+at)*sz+depth*sx)
}

function settle(w,a){
 const {player:o}=w,{root,bones:b}=o
 const {progress:t,wide,side,u,v,sx,sz,yaw,centre}=a
 const edge=wide?.89:.358
 const up=smooth(t,0,.084)*(1-smooth(t,.918,1))
 const start=side*(edge+.282*(1-up))
 const h=wide?.207:.074
 root.position.set(u+start*sx,h*up,v-start*sz)
 root.rotation.y=yaw+side*PI/2
 const yawn=smooth(t,.758,.823)*(1-smooth(t,.866,.931))
 if(b){
  const rub=smooth(t,.033,.105)*(1-smooth(t,.137,.202))
  const lean=(1-up)*.18+.13*up+.256*rub-.35*yawn
  o.tilt(b.Spine1,lean,0,-.028*sin(25*t))
  o.tilt(b.Head,.27*rub-.079*yawn,.072*sin(15*t),-.069*yawn)
  o.faceControls?.(.08,0,0,.48*yawn)
  for(const k of [-1,1]){
   const s=k>0?'L':'R'
   const touch=k===-1?rub:0
   const ease=touch+yawn
   hand.set(mix(.166*k,touch?.091*k:.44*k,ease),.664+.524*touch+1.074*yawn,.331-.174*touch-.28*yawn)
   o.reach(b[s+'UpperArm'],b[s+'Forearm'],b[s+'Hand'],k,root.localToWorld(hand),up,.018,.11,.66+yawn*.19)
   o.wrist(k,-k*(.11+.21*ease),-.26+1.18*ease,.94-.97*ease,up,.177+.22*touch,.98)
   o.plantFoot(k,.151*k,.094-root.position.y,.321-.047*k,.04,up,.14)
  }
 }
 const tall=Math.max(0,1-cam.aspect)
 frame(a,2.07+.176*yawn,1.587+.59*tall,.771,side*(edge-Math.abs(centre)),.957+.207*yawn,.019)
}

function tucked(w,a){
 const {player:o}=w,{root,bones:b}=o
 const {progress:t,wide,u,v,centre,sx,sz,side,yaw,bed}=a
 const pull=smooth(t,.206,.326)*(1-smooth(t,.672,.756))
 const down=smooth(t,.202,.307)*(1-smooth(t,.681,.758))
 const breath=sin((t-.327)*23)*.008
 const base=wide?.647:.517
 root.rotation.y=yaw
 root.position.set(u+centre*sx,0,v-centre*sz)
 bed.drape(centre,pull,breath)
 if(b){
  o.tilt(b.Pelvis,-PI/2,0,0)
  const p=o.jointInRoot(b.Pelvis)
  o.actor.position.x-=p.x;o.actor.position.y+=base+.126-p.y;o.actor.position.z-=.046+p.z
  o.tilt(b.Spine,.009+.648*(1-down),0,0)
  o.tilt(b.Spine1,.074+.287*(1-down)+breath*2.25,0,0)
  o.tilt(b.Head,.141+.143*(1-down),.262*side*down,.067*side)
  o.faceControls?.(.042,0,0,.036+.029*sin(23*t))
  for(const k of [-1,1]){
   const s=k>0?'L':'R'
   // On this skeleton the thighs also inherit the lower spine's turn.
   // Keep the knees and heels on the mattress while the back rises.
   const thigh=b[s+'Thigh'],calf=b[s+'Calf'],foot=b[s+'Foot']
   const hip=o.jointInRoot(thigh)
   o.aim(thigh,calf,.134*k-hip.x,base+.171-hip.y,.338-hip.z)
   const knee=o.jointInRoot(calf)
   o.aim(calf,foot,.142*k-knee.x,base+.116-knee.y,.743-knee.z)
   o.aim(foot,b[s+'Toe0'],.022*k,.124,.093)
   hand.set(.194*k,base+.426+.006*k+.031*(1-pull)+breath,-.012-.369*pull+.034*k)
   o.reach(b[s+'UpperArm'],b[s+'Forearm'],b[s+'Hand'],k,root.localToWorld(hand),1,.006,.379,.945,-.44)
   o.wrist(k,-k*.72,-.065,.741,1,.034+.194*(1-pull),2.86)
  }
 }
 const near=smooth(t,.243,.606)*(1-smooth(t,.682,.776))
 const narrow=Math.max(0,1-cam.aspect)
 frame(a,1.64-.669*near+.23*narrow,1.524-.31*near+.31*narrow+.09*wide,.547-.469*near,0,base+.256+.127*(1-down),-.119-.295*near)
}

export function sleepView(w){
 w.player.root.visible=true
 if(w.recovery.covered)tucked(w,w.recovery)
 else settle(w,w.recovery)
}
