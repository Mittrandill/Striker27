import {T,PI,V,scene,group,canvasMat,floor,ease,sin,cos,tau} from './engine.js'
import {clamp,smooth} from './data.js'
import {glass} from './blue-hour.js'
import {carried,windows,contour} from './throwing.js'
import {lantern} from './lantern.js'
import {palmAxes,gripAt} from './handcraft.js'
import {Pendant} from './pendulum.js'

const {min,max,exp}=Math
const forward=V(),palm=V(),at=V(),point=V(),down=V(0,-1,0),tip=V()
const hand=new T.Quaternion()
export function freeHand(w){
 const {c,grasp,auto}=w
 return c.hand==null&&!w.pastime&&!w.recovery&&!w.station&&!w.editing&&!w.pose&&
  !w.access?.scan&&!c.driving&&!c.riding&&!c.swim&&!auto?.manual&&!auto?.busy&&
  !grasp.pick&&!grasp.drop&&!w.swimming.active
}
export const inHand=w=>w.c.mavi?.carry&&freeHand(w)?carried(w.c):null

// The pattern on the ground is baked from the very same pane layout.
// Only the projector moves on normal frames, with no shadow-map pass.
function caustics(){
 const ink=canvasMat(256,256,()=>{},true,true)
 ink.blending=T.AdditiveBlending
 ink.depthWrite=false
 ink.polygonOffset=true
 ink.polygonOffsetFactor=-2
 const mark=floor(scene,1,1,0,0,0,ink)
 mark.castShadow=mark.receiveShadow=false
 function tint(piece){
  const ctx=ink.map.image.getContext('2d')
  ctx.clearRect(0,0,256,256)
  ctx.save()
  ctx.translate(128,128)
  ctx.globalCompositeOperation='lighter'
  windows(piece,(u,y,a,b,color,pattern)=>{
   const r=22+99*y
   ctx.beginPath()
   for(let i=0;i<=32;i++){
    const [dx,dy]=contour(pattern,tau*i/32)
    const angle=tau*(u+dx*a)
    const d=r+dy*166*b
    ctx.lineTo(d*sin(angle),d*cos(angle))
   }
   ctx.closePath()
   ctx.fillStyle=glass[color].hex
   ctx.globalAlpha=.305
   ctx.filter='blur(5px)'
   ctx.fill()
   ctx.globalAlpha=.141
   ctx.filter='blur(1.75px)'
   ctx.fill()
  })
  ctx.restore()
  ink.map.needsUpdate=true
 }
 return {mark,ink,tint}
}

export function nightWalk(w){
 const {player,home}=w
 const pivot=group()
 const model=lantern(pivot,true),pattern=caustics()
 const swing=new Pendant()
 const warm=new T.Color('#ffbf72'),tint=new T.Color()
 pivot.traverse(o=>{o.castShadow=false;o.layers.enable(2)})
 pivot.visible=pattern.mark.visible=false
 // Reuse an out-of-range light in the street. Keeping the same light
 // count avoids relinking every outdoor shader on the first evening.
 let bulb,original
 if(home){
  bulb=new T.PointLight(0xffbf72,0,3.25)
  scene.add(bulb)
 }
 let loaded=0,amount=0,age=0,phase=0,pace=0,raised=0
 function restore(){
  if(!original)return
  bulb.position.copy(original.position)
  bulb.intensity=original.intensity
  bulb.distance=original.distance
  bulb.color.copy(original.color)
  original=null
 }
 function lit(power){
  if(!home){
   const other=w.shopLights[0],near=Math.abs(w.c.x)<8&&Math.abs(w.c.z+3.2)<7
   const next=near?w.streetLight:other
   if(bulb!==next||!original){
    restore()
    bulb=next
    original={position:bulb.position.clone(),intensity:bulb.intensity,distance:bulb.distance,color:bulb.color.clone()}
   }
  }
  model.root.localToWorld(tip.set(0,model.height*.51,0))
  bulb.position.copy(tip)
  bulb.distance=3.85
  bulb.color.copy(tint)
  bulb.intensity=power*.517
 }
 function hide(){
  pivot.visible=pattern.mark.visible=false
  restore()
  if(home)bulb.intensity=0
  swing.reset()
  age=pace=raised=0
 }
 function update(piece,dt,speed,day,elevation){
  if(!piece){
   if(pivot.visible)hide()
   return
  }
  if(loaded!==piece.id){
   model.set(piece)
   model.root.position.y=-model.height-.122
   tint.set(glass[piece.beads[0]].hex).lerp(warm,.754)
   pattern.tint(piece)
   loaded=piece.id
   swing.reset()
  }
  const {root,bones:b}=player
  age+=dt
  pace=ease(pace,min(speed,6.87),7.9,dt)
  phase+=dt*(6.114+pace*1.78)
  raised=ease(raised,w.pov?1:0,9,dt)
  const stride=min(1,pace*.41),sway=stride*sin(phase)
  const lift=smooth(age,0,.494)
  const x=-.396+.139*raised-.036*stride+.013*sway
  const y=1.069+.103*stride+.027*stride*cos(2*phase)+.009*sin(age*2.2)
  const level=y+(1.531-.294*clamp(w.pitch,-.282,.456)-y)*raised
  const z=.249+.339*raised+.084*sway*(1-raised*.825)
  at.set(x,level-(1-lift)*.153,z-.087*(1-lift))
  palmAxes(hand,forward.set(.047+.202*raised,-.312+.488*raised,1).normalize(),palm.set(.116,-1,-.088))
  if(b){
   gripAt(player,-1,at,hand,1.031)
   b.RHand.localToWorld(point.set(.073,.042,-.006))
  }else root.localToWorld(point.copy(at))
  swing.step(point.x,point.z,dt,.122+model.height*.51)
  pivot.position.copy(point)
  pivot.quaternion.setFromUnitVectors(down,at.set(swing.x,-1,swing.z).normalize())
  pivot.rotateY(root.rotation.y+.034*sin(age*1.69))
  // Tilt around the metal loop, never around the base of the clay.
  pivot.visible=true
  amount+=(Number(!w.c.mavi.unlit)-amount)*(1-exp(-dt*8))
  const power=amount*(.98-.46*day)
  model.animate(age,power)
  const litLevel=power*(.917+.047*sin(4.28*age)+.033*sin(8.91*age))
  lit(litLevel)
  const {ink,mark}=pattern
  mark.visible=litLevel>.068&&day<.794
  if(mark.visible){
   const h=max(.53,tip.y-elevation)
   const r=2.26*h
   mark.position.set(tip.x+swing.x*h,.043+elevation,tip.z+swing.z*h)
   mark.scale.set(r,r,1)
   mark.rotation.set(-PI/2,0,root.rotation.y+.049*sin(2.75*age),'YXZ')
   ink.opacity=(.374-.325*day)*litLevel/max(.894,h)
  }
 }
 return {pivot,model,pattern,swing,update}
}
