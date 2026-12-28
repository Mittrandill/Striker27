import {PI,sin,cos,cam,V} from './engine.js'
import {smooth} from './boarding.js'
import {forecast} from './climate.js'
import {time} from './data.js'
import {sound} from './audio.js'

const hand=V()
const mix=(a,b,t)=>a+(b-a)*t

// Work in bed space throughout. The save position remains in the aisle,
// including if the window closes in the middle of a rest.
export function bedtime(w,spot,minutes,alarm){
 const index=+spot.id.slice(5)
 const [kind,u,v,turn]=spot.row??w.c.home[index],yaw=turn*PI/2,wide=kind==='bed'
 const bed=spot.bed??w.items[index],sx=cos(yaw),sz=sin(yaw)
 const side=u*sx-v*sz>0?-1:1
 const centre=wide?side*.49:-.028
 const a={id:'sleep',sleeping:true,seated:true,progress:0,duration:7.4,
  sky:{date:w.c.date,climate:w.c.climate},minutes,alarm,bed,u,v,sx,sz,side,centre,yaw,wide}
 const motion=w.player.motion
 a.prepare=()=>{
  const t=a.progress
  const turn=a.turn=smooth(t,.127,.257)*(1-smooth(t,.687,.81))
  a.covered=turn>.5
  a.sit=smooth(t,0,.084)*(1-smooth(t,.919,1))
  const shut=a.shut=smooth(t,.264,.339)*(1-smooth(t,.632,.703))
  if(motion){
   motion.seated=a.sit*(1-turn)
   motion.shut=shut
  }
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

// Pivot at the hips before lowering the upper back. The hand nearest the
// pillow takes the player's weight while the heels clear the mattress.
export function sleepView(w){
 const a=w.recovery,o=w.player,{root,bones:b}=o
 const {progress:t,wide,side,u,v,sx,sz,yaw,centre,bed,sit,turn}=a
 const edge=wide?.89:.358,base=wide?.647:.517
 const h=wide?.207:.074
 const rub=smooth(t,.031,.079)*(1-smooth(t,.098,.155))
 const down=smooth(t,.213,.324)*(1-smooth(t,.651,.747))
 const pull=smooth(t,.253,.332)*(1-smooth(t,.659,.714))
 // Fold the duvet beyond the heels until both legs have turned in.
 const rolled=smooth(t,.076,.158)*(1-smooth(t,.219,.268))+smooth(t,.674,.729)*(1-smooth(t,.796,.884))
 const fold=smooth(t,.037,.159)*(1-smooth(t,.793,.89))
 const breath=sin((t-.327)*23)*.008*down
 const yawn=smooth(t,.781,.834)*(1-smooth(t,.877,.932))
 const brace=sin(turn*PI)
 const x=mix(side*(edge+.282*(1-sit)),centre,turn)
 root.visible=true
 root.position.set(u+x*sx,h*sit*(1-turn),v-x*sz)
 root.rotation.y=yaw+side*PI/2*(1-turn)
 if(fold>0)bed.drape(centre,pull,breath,turn,fold,down,rolled)
 else bed.drape()
 if(b){
  o.tilt(b.Pelvis,-PI/2*turn,0,0)
  if(turn>0){
   const p=o.jointInRoot(b.Pelvis)
   o.actor.position.x-=p.x*turn
   o.actor.position.y+=(base+.126-root.position.y-p.y)*turn
   o.actor.position.z-=(.046+p.z)*turn
  }
  const lean=(1-sit)*.18+.13*sit+.256*rub-.35*yawn
  o.tilt(b.Spine,(.009+.648*(1-down))*turn,0,0)
  o.tilt(b.Spine1,mix(lean,.074+.287*(1-down)+breath*2.25,turn),side*.124*brace,
   -.028*sin(25*t)*(1-turn)-side*.136*brace)
  o.tilt(b.Head,mix(.27*rub-.079*yawn,.141+.143*(1-down),turn),
   mix(.072*sin(15*t),.262*side*down,turn),-.069*yawn+.067*side*turn)
  o.faceControls?.(mix(.08,.042,turn),0,0,.48*yawn+(.036+.029*sin(23*t))*turn)
  for(const k of [-1,1]){
   const s=k>0?'L':'R'
   const delay=k===side?-.009:.009
   const leg=smooth(t,.12+delay,.233+delay)*(1-smooth(t,.705-delay,.818-delay))
   const arc=sin(PI*leg)
   const heel=mix(.094,base+.116,leg)+.106*arc
   o.plantFoot(k,k*(.151-.009*leg),heel-root.position.y,
    mix(.321-.047*k,.783,leg)+.126*arc,.04+1.507*leg,sit,.14-.067*leg)
   const touch=k===-1?rub:0
   const gesture=touch+yawn
   const support=k===side?brace:0
   const seatedX=mix(.166*k,touch?.091*k:.44*k,gesture)
   const seatedY=.664+.524*touch+1.074*yawn
   const seatedZ=.331-.174*touch-.28*yawn
   const raised=base+.419+.006*k+.031*(1-pull)+breath-root.position.y-.123*rolled
   hand.set(mix(seatedX,.194*k,turn)+support*k*.09,
    mix(mix(seatedY,raised,turn),base+.071-root.position.y,support),
    mix(mix(seatedZ,-.012-.369*pull+.034*k+.442*rolled,turn),-.127,support))
   o.reach(b[s+'UpperArm'],b[s+'Forearm'],b[s+'Hand'],k,root.localToWorld(hand),
    sit,.018-.012*turn,.11+.269*turn,.66+yawn*.19+.285*turn,-1+.56*turn)
   o.wrist(k,-k*mix(.11+.21*gesture,.72,turn),mix(-.26+1.18*gesture,-.065,turn)-support*.52,
    mix(.94-.97*gesture,.741,turn),sit,mix(.177+.22*touch,.034+.194*(1-pull),turn)*(1-support),.98+1.88*turn)
  }
 }
 const near=smooth(t,.263,.606)*(1-smooth(t,.669,.808))
 const narrow=Math.max(0,1-cam.aspect)
 frame(a,mix(2.07+.176*yawn,1.64-.669*near+.23*narrow,turn),
  mix(1.587+.59*narrow,1.524-.31*near+.31*narrow+.09*wide,turn),
  mix(.771,.547-.469*near,turn),side*(edge-Math.abs(centre))*(1-turn),
  mix(.957+.207*yawn,base+.256+.127*(1-down),turn),mix(.019,-.119-.295*near,turn))
}
