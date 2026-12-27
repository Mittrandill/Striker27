import {T,PI,tau,group,finish,mat,cyl,box,beam,ell,poster,canvasMat,lightString,batch,cam,sin} from './engine.js'
import {canvas} from './canvas-shades.js'
import {fixedLamp} from './street-lights.js'
import {cord,clothPatch} from './cedar.js'
import {clamp} from './data.js'
import {crafts} from './blue-hour.js'
import {lampById} from './throwing.js'
import {lantern} from './lantern.js'
import {pier,blueWalk,publicHooks} from './evening.js'

const {abs,max}=Math
export const hookY=1.791
const spans=[0,1.106,-1.106,2.031,-2.031]
const belt=u=>hookY+abs(u)*.081
const bronze=()=>mat('#ad7940',.457,.442)
function script(){
 return canvasMat(1024,218,(g,w,h)=>{
  g.fillStyle='#15383d';g.fillRect(0,0,w,h)
  g.lineWidth=5;g.strokeStyle='#e0b57b';g.strokeRect(10,10,w-20,h-20)
  g.textAlign='center';g.fillStyle='#f5dbab'
  g.font='bold 124px Georgia';g.fillText('Mavi Saat',512,137)
  g.font='700 32px Arial';g.fillText('A S T E R     /     1 8 . 3 0',512,187)
  for(const x of [123,901]){
   g.beginPath();g.arc(x,103,51,0,tau);g.stroke()
   g.beginPath();g.arc(x-2,87,21,0,tau);g.fill()
   for(const y of [115,134]){
    g.beginPath();g.moveTo(x-36,y)
    g.bezierCurveTo(x-16,y-21,x+14,y+18,x+36,y-4);g.stroke()
   }
  }
 })
}

function pavilion(w){
 const {x,z}=pier
 const roof=group(undefined,x,0,z)
 const iron=mat('#304541',.568),brass=bronze(),oak=finish('timber','#804629'),paint=finish('enamel','#1c504f')
 const lights=group(roof),beads=[]
 const bulbs=new T.MeshBasicMaterial({color:0xffb562})
 const cream=canvas('#f1dfb6',.384,2.277),blue=canvas('#206766',.384,2.277)
 for(const side of [-1,1]){
  const u=side*2.706
  cyl(roof,.063,.101,3.223,u,1.61,.043,oak,14)
  for(const h of [.26,1.041,2.597,3.137]){
   cyl(roof,.105,.104,.061,u,h,.043,brass)
  }
  cyl(roof,.131,.154,.24,u,.124,.043,paint)
  ell(roof,.089,.152,.089,u,3.289,.043,brass)
  w.wall(x+u,z,.247,.223)
  beam(roof,[u,3.136,.367],[u,2.951,-1.941],.051,iron,10)
  beam(roof,[u,2.139,.051],[u,3.036,-1.328],.031,iron,10)
  beam(roof,[u,2.312,.052],[side*2.081,2.828,.05],.031,brass,9)
 }
 beam(roof,[-2.721,2.848,0],[2.721,2.848,0],.044,iron,10)
 // Catenary awning with a scalloped, stitched hem. Keep the bridge visible
 // underneath it and leave the whole promenade clear on the town side.
 for(let j=0;j<15;j++){
  const shade=(j%5===0||j%5===4)?blue:cream
  const x=-2.88+j*.384
  clothPatch(roof,8,9,(u,v)=>[x+.384*u,2.935+v*.206-.106*sin(v*PI)-.039*sin(u*PI),v*2.277-1.946],shade)
  clothPatch(roof,8,1,(u,v)=>[x+.384*u,2.964-v*(.155+.121*sin(PI*u)),-1.942-v*.063],shade)
  beam(roof,[x,2.929,-1.935],[x+.384,2.929,-1.935],.016,brass,6)
 }
 // Brass hooks along the hand rail. The centre is kept free during lighting.
 for(const u of spans){
  const y=belt(u)
  beam(roof,[u,2.854,0],[u,y+.106,0],.009,iron)
  for(let j=0;j<4;j++){
   const h=y+.2+.13*j
   ell(roof,.018,.026,.018,u,h,0,brass,7)
  }
  cord(roof,[[u,y+.116,0],[u,y+.061,.028],[u,y,.023],[u,y-.003,-.017],[u,y+.029,-.063]],.008,brass,15)
 }
 const plaque=script()
 const sign=group(roof,0,2.612,-1.942)
 box(sign,2.192,.475,.053,0,0,0,oak,.035)
 for(const d of [-1,1])poster(sign,2.123,.44,0,0,d*.028,plaque,d<0?PI:0)
 for(const u of [-.778,.778])beam(sign,[u,.11,0],[u,.355,0],.012,brass)
 function festoon(start,end,height,sag,z,n){
  const at=t=>[start+(end-start)*t,height-4*t*(1-t)*sag,z]
  cord(roof,Array.from({length:n+1},(_,i)=>at(i/n)),.008,iron,n*2,5)
  for(let i=1;i<n;i++){
   const [x,y,z]=at(i/n)
   const paper=n<13&&i%2
   const size=paper?.134:.034
   cyl(roof,.02,.023,.062,x,y-.035,z,brass,7)
   const h=y-.054-size
   if(paper){
    const m=i%3?finish('canvas','#dc7138'):finish('canvas','#c73528')
    for(const d of [-1,1])cyl(roof,.079,.069,.036,x,h+d*.144,z,brass,10)
    ell(roof,.122,.163,.122,x,h,z,m,12)
    beam(roof,[x,h-.118,z],[x,h-.256,z],.009,brass)
   }
   ell(lights,size,size*1.162,size,x,h,z,bulbs,paper?12:7)
   beads.push([x,h,z])
   if(paper)fixedLamp(w.static.parent,pier.x+x,h,pier.z+z,.821,4.312,{cone:.237})
  }
 }
 for(const d of [-1,1]){
  const u=d*6.85
  cyl(roof,.031,.049,2.945,u,1.462,.31,paint,10)
  ell(roof,.067,.104,.067,u,2.965,.31,brass)
  w.wall(x+u,z+.31,.118,.132)
  festoon(d*2.706,u,2.957,.642,.291,10)
 }
 festoon(-2.691,2.691,2.812,.462,.145,19)
 batch(lights)
 // Batch may combine static unlit colours. The strand halo is independent
 // so the lights also look like paper lanterns before sunset.
 lightString(lights,beads)
 const halos=lights.children.at(-1)
 const ink=halos.material
 halos.material=ink.clone()
 halos.material.onBeforeCompile=ink.onBeforeCompile
 halos.material.opacity=.245
 batch(roof)
 roof.traverse(o=>o.layers.enable(2))
 lights.traverse(o=>{o.castShadow=false;o.layers.enable(2)})
 fixedLamp(w.static.parent,x,2.64,z-1.106,2.23,5.68,{width:4.56,cone:.622})
 fixedLamp(w.static.parent,x,2.709,z-2.31,1.366,3.734,{width:1.81,cone:.51})
 return {roof,lights}
}

// A fixed set of hooks bounds draw calls even after years of collecting.
// Reuse each turning's geometry. Only re-paint when a slot actually changes.
export function fenerRow(w){
 const [,title,x,z]=blueWalk
 const {roof,lights}=pavilion(w)
 w.hotSpot(x,z,'evening',title,1.723)
 const rack=group()
 const slots=Array.from({length:publicHooks},()=>({id:null}))
 let held
 function refresh(){
  const m=crafts(w.c)
  for(let j=0;j<slots.length;j++){
   const id=m.hung[j]||0
   const slot=slots[j]
   if(slot.id===id)continue
   slot.id=id
   const piece=lampById(w.c,id)
   if(!piece){
    if(slot.model)slot.model.root.visible=false
    continue
   }
   const light=slot.model??=lantern(rack)
   light.set(piece)
   const x=spans[j]
   light.root.position.set(pier.x+x,belt(x)-light.height-.122,pier.z)
   light.root.traverse(o=>{o.layers.enable(2);o.castShadow=false})
   light.root.visible=true
  }
 }
 const scene={
  setup(piece){
   const lamp=held??=lantern(rack,true)
   lamp.set(piece)
   lamp.root.visible=true
   lamp.root.traverse(o=>o.layers.enable(2))
   return lamp
  },
  update(t,day,wind){
   const s=w.pastime?.type==='evening'?w.pastime:null
   const night=clamp((.874-day)*1.92,0,1)
   const range=(cam.position.x-pier.x)**2+(cam.position.z-pier.z)**2
   const show=s||range<2401
   roof.visible=!!s||range<13300
   lights.visible=night>.285||!!s
   rack.visible=!!show
   if(!show)return
   refresh()
   const flying=s&&!s.meeting.lit?s.meeting.piece.id:0
   for(let i=0;i<slots.length;i++){
    const {model,id}=slots[i]
    if(!id||!model)continue
    const x=spans[i],angle=(.011+.049*wind)*sin(t*1.993+i*.931)
    const {root,height}=model
    root.visible=!flying||i!==0&&id!==flying
    root.rotation.set(angle*.46,sin(t*.758+i)*.144,angle)
    root.position.x=pier.x+x+sin(angle)*(.122+height)
    model.animate(t+i,day<.75||s?max(night,.712):0)
   }
  },
  stop(){
   if(held)held.root.visible=false
   refresh()
  }
 }
 return scene
}
