import {cam,PI,sin,cos} from './engine.js'
import {moveOfficial} from './football-motion.js'
import {familyCut,endCut} from './home-end.js'

// Walk out from the west tunnel, then cut to the midfield presentation.
// Only visual transforms change. Kickoff positions and the clock stay intact.
export function ceremony(field,dt){
 field.pov.leave()
 const t=field.intro+=dt
 if(t>=11.6||field.greetingOnly&&t>=endCut)return false
 const {humans,officials,m,arena}=field,walk=t<7.1
 const narrow=cam.aspect<1
 const lead=-41.554+t*2.08
 const surface=x=>.017+.129*Math.max(0,Math.min(1,(-37.35-x)/.52))
 field.power.visible=field.receiver.visible=field.marker.visible=false
 field.ball.visible=field.shadow.visible=!walk
 if(!walk){
  field.ball.position.set(.55,.145,0)
  field.shadow.position.set(.55,.032,0)
 }
 for(const [i,u] of arena.fans.entries()){
  u.clock.value=t+i
  u.cheer.value=.26+.13*sin(t*2+i)
 }
 arena.sparkles.forEach((s,i)=>s.value=t+i)
 field.familyView=!!arena.guests&&t>=familyCut&&t<endCut
 if(field.familyView){
  // Pitch actors are behind this camera and outside the stand's lighting.
  // Skip their skeleton and shadow passes until the cut back to midfield.
  for(const o of officials)o.root.visible=false
  for(const o of humans)o.root.visible=false
  arena.guests.shot(t,dt)
  return true
 }
 for(const [i,o] of officials.entries()){
  const z=(i===0?0:i===1?-1:1)
  o.root.visible=true
  moveOfficial(o,{x:walk?lead+1.9:0,z,face:PI/2,vx:walk?2.08:0,vz:0,edge:i?z:0},{clock:t},dt)
  o.root.position.y=surface(o.root.position.x)
 }
 for(const [i,o] of humans.entries()){
  const p=m.players[i],s=p.side?1:-1
  const x=walk?lead-p.j*1.12:0
  const z=s*(walk?1.02+Math.max(0,x+38)*.068:2.45+p.j*1.16)
  o.root.visible=x>-47.12
  if(!o.root.visible)continue
  o.root.position.set(x,surface(x),z)
  o.root.rotation.y=PI/2-(walk?s*.06:0)
  o.animate(dt,walk?2.08:0,0,'',t)
  if(!o.bones)continue
  const {bones:b,aim,tilt}=o
  tilt(o.head,.05*cos(t*2+i),.18*sin(t*1.6+i),0)
  if(!walk){
   const salute=p.j===0||p===m.me
   const wave=salute?Math.max(0,sin((t-7.6)*1.16)):0
   for(const k of [-1,1]){
    const key=k<0?'R':'L',raise=k<0?wave:0
    aim(b[key+'UpperArm'],b[key+'Forearm'],k*(.24+.46*raise),-1+raise*1.7,-.18+.25*raise)
    aim(b[key+'Forearm'],b[key+'Hand'],-k*.59+raise*sin(t*9)*.38,-.83+1.88*raise,.12)
   }
  }
 }
 if(t<1.987){
  // Track between the two files, just behind the captains. Keep the
  // tunnel rails clear of the lens and the referee in the centre.
  cam.position.set(lead-1.879,1.423+.058*t,.091*sin(1.937*t))
  cam.lookAt(lead+6.718,1.18+.133*t,.027)
 }else if(t<3.7){
  cam.position.set(lead+(narrow?5.7:4.75),1.38+.08*t,-.38+.17*t)
  cam.lookAt(lead+.3,1.12,0)
 }else if(walk){
  cam.position.set(lead-1.35,1.36,narrow?6.7:4.5)
  cam.lookAt(lead-2.3,1.25,.82)
 }else if(t<9.55){
  const z=-11.5+(t-7.1)*3.4
  cam.position.set(3.1,1.48,z+1.65);cam.lookAt(0,1.33,z)
 }else{
  const width=Math.max(1,1.78/cam.aspect)
  cam.position.set((18.4+(t-9.55)*1.12)*width,3.4+(t-9.55)*.9,0)
  cam.lookAt(0,1.03,0)
 }
 arena.guests?.move(t,dt)
 return true
}
