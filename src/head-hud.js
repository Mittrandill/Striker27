import {Vector3} from 'three'
import {headScreen} from './head-view.js'
import {clamp} from './data.js'

const point=new Vector3(),place=new Vector3()
const {sin,cos,abs,hypot,atan2}=Math
function position(el,x,y){
 el.style.left=(x*100).toFixed(2)+'%'
 el.style.top=(y*100).toFixed(2)+'%'
}

// Keep the centre clear when dribbling. Only mark a distant ball, a
// selected passing option or the direction of play outside the lens.
export function updateHeadHUD(field,el){
 const {m,pov,ball}=field,cam=pov.cam
 const hide=!pov.active||m.celebrate>0||m.over
 if(el.hidden!==hide)el.hidden=hide
 if(hide)return
 const [locate,pip,receiver,gauge]=el.children
 cam.updateMatrixWorld()
 const b=ball.position,p=m.me
 const dx=b.x-p.x,dz=b.z-p.z,d=hypot(dx,dz)
 const screen=headScreen(cam,b,point)
 const visible=screen.z>0&&abs(screen.x-.5)<.49&&abs(screen.y-.5)<.493
 const power=m.charge||m.passPower
 gauge.hidden=!power
 if(power){
  const passing=!!m.passLoad
  gauge.firstElementChild.style.width=(power*100).toFixed(1)+'%'
  gauge.firstElementChild.style.background=passing?'#86edff':'#ffad46'
  // Leave a ball diameter above the boots. For a queued pass, the ball
  // can still be in the air, so keep the gauge out of the play.
  if(visible&&m.owner===p)position(gauge,clamp(screen.x,.32,.68),clamp(screen.y-.103,.52,.81))
  else position(gauge,.5,.7)
 }
 const option=m.passLoad&&m.owner===p&&field.highlight
 receiver.hidden=!option
 if(option){
  place.set(option.x,option.height*.01+.17,option.z)
  const q=headScreen(cam,place,place)
  const outside=q.z<0||q.x<.035||q.x>.965||q.y<.095||q.y>.85
  receiver.classList.toggle('edge',outside)
  let label=String(option.number)
  if(!outside){
   position(receiver,q.x,q.y)
  }else{
   const x=option.x-p.x,z=option.z-p.z
   const angle=atan2(z*sin(m.viewYaw)-x*cos(m.viewYaw),x*sin(m.viewYaw)+z*cos(m.viewYaw))
   const side=angle<0?-1:1,back=abs(angle)>2.38
   position(receiver,back?.5+.31*sin(angle):.5+side*.41,back?.62:.434)
   label=back?'↓ '+label:side<0?'← '+label:label+' →'
  }
  if(receiver.textContent!==label)receiver.textContent=label
 }
 const behind=dx*sin(m.viewYaw)+dz*cos(m.viewYaw)
 const across=dz*sin(m.viewYaw)-dx*cos(m.viewYaw)
 locate.hidden=visible||m.recenter
 if(!locate.hidden){
  const bearing=atan2(across,behind)
  const back=abs(bearing)>2.43
  const vertical=abs(bearing)<.55
  // The arrow follows the pitch bearing even when the ball is behind
  // the near plane, where perspective projection would swap left/right.
  const side=across<0?-1:1
  const edge=Math.max(.066,38/innerWidth)
  const x=back?.5+.21*sin(bearing):vertical?.5:side<0?edge:1-edge
  const y=back?.77:vertical?screen.y<.5?.18:.77:.45
  const angle=back?bearing:vertical?y<.5?0:Math.PI:side*Math.PI*.5
  position(locate,x,y)
  locate.firstElementChild.style.transform='rotate('+angle.toFixed(3)+'rad)'
  const label=Math.round(d)+' m'
  if(locate.lastElementChild.textContent!==label)locate.lastElementChild.textContent=label
 }
 pip.hidden=!visible||d<8||m.owner===p
 if(!pip.hidden){
  position(pip,screen.x,screen.y)
  pip.style.opacity=clamp((d-8)/6,0,1).toFixed(2)
 }
}
