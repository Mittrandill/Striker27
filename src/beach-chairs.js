import {T,PI,scene,sin,cos,group,mesh,box,cyl,beam,ell,batch,finish,quality} from './engine.js'
import {clothPatch,cord} from './cedar.js'
import {parasol,canvas} from './canvas-shades.js'
import {dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'

const brass=()=>finish('bronze','#c48946')
const walnut=()=>finish('timber','#8f4829')
const stripe=()=>finish('canvas','#fae4af')
const seat=.287,hinge=-.268
// Straps are stretched between the rails. Keep the same slight sag on
// the edge binding, on the striped towel and under a resting character.
const sag=u=>.038*sin(u*PI)
function canvasSeat(q,x,tint,coarse=false){
 const make=(a,b)=>{
  const u=a,v=b
  return [x+(u-.5)*.638,seat-sag(u)+.014*v,.96-(.96-hinge)*v]
 }
 const slope=(u,v)=>[x+(u-.5)*.638,seat+.014+.637*v-sag(u),hinge-.697*v]
 const edging=canvas('#ffeac8',.026,.77)
 const fabric=canvas(tint,.617,.829)
 for(const p of [make,slope]){
  clothPatch(q,coarse?3:10,coarse?1:7,p,fabric)
  for(const s of [0,1]){
   const at=(u,v)=>{
    const [a,y,z]=p(.041*u+.959*s,v)
    return [a,y+.003,z+.003]
   }
   clothPatch(q,1,coarse?1:7,at,edging)
  }
 }
 const bar=finish('timber','#b36d3c')
 const metal=brass(),oak=walnut()
 for(const s of [-1,1]){
  const a=x+s*.334
  box(q,.052,.059,1.979,a,seat-.029,-.013,bar,coarse?0:.009)
  beam(q,[a,seat,hinge+.041],[a,seat+.673,-.991],.032,bar,9)
  beam(q,[a,seat-.069,-.974],[a,seat+.421,-.749],.024,oak,7)
  if(!coarse)for(const [v,z,r] of [[-.02,hinge,.048],[.379,-.691,.031],[-.056,-.925,.037]]){
   cyl(q,r,r,.086,a,seat+v,z,metal,10).rotation.z=PI/2
   cyl(q,r*.39,r*.491,.096,a,seat+v,z,oak,7).rotation.z=PI/2
  }
  for(const b of [-1,1]){
   const z=.653*b
   beam(q,[a,-.128,z-b*.234],[a,seat-.044,z+.114*b],.039,bar,7)
   beam(q,[a,-.139,z+b*.237],[a,seat-.044,z-.132*b],.043,oak,7)
   if(coarse)continue
   cyl(q,.031,.031,.107,a,.114,z,metal,7).rotation.z=PI/2
   cyl(q,.015,.015,.12,a,.114,z,oak,6).rotation.z=PI/2
  }
  const pad=box(q,.073,.036,.561,a,seat+.187,-.089,bar,coarse?0:.016)
  pad.rotation.x=.085
  if(!coarse)for(const z of [-.326,.115])beam(q,[a,seat-.037,z-.037],[a,seat+.179,z],.019,metal,7)
 }
 for(const [z,h] of [[.942,seat-.029],[hinge,seat-.035],[-.963,seat+.617]]){
  beam(q,[x-.337,h,z],[x+.337,h,z],.031,oak,10)
 }
 for(let j=0;j<3;j++)box(q,.729,.031,.05,x,seat-.064,-.81-.066*j,bar)

 // Roll and tie a small headrest across the upper pair of spars.
 const linen=finish('canvas','#fff1d3')
 const bolster=cyl(q,.074,.074,.553,x,seat+.603,-.809,linen,coarse?7:20)
 bolster.scale.z=1.117;bolster.rotation.set(.46,0,PI/2)
 if(coarse)return
 for(const s of [-1,1]){
  for(const u of [.196,.229])
   cyl(q,.076,.076,.015,x+s*u,seat+.603,-.809,finish('canvas',tint),20).rotation.z=PI/2
  if(quality){
   const spiral=Array.from({length:34},(_,i)=>{
    const t=i*.587,r=.067*(1-i/36)
    return [x+s*.279,seat+.603+r*cos(t),-.809+r*sin(t)]
   })
   cord(q,spiral,.004,finish('canvas',tint),38,4)
  }
 }
}

function beachTowel(q,x,hue,side,coarse=false){
 const point=(u,v,layer=0)=>{
  const a=.513*(u-.5),b=v*.761
  const turn=Math.max(0,b-.55)
  const crease=.006*sin(16*u+3.7*v)+.003*sin(29.3*u-v)
  const y=seat+.031-sag(.5+a/.638)+crease+.012*v
  // Wrap over the foot rail. The last few centimetres hang free.
  const z=.399+Math.min(.55,b)+.049*Math.sin(Math.min(PI*.507,turn*37))
  return [x+a+.029*side*(v-.5),y-turn+layer,z+layer+.027*side*a]
 }
 clothPatch(q,coarse?4:14,coarse?8:24,(u,v)=>point(u,v),canvas('#ffeed0',.59,.681))
 for(const [t,w] of [[.023,.012],[.052,.018],[.091,.038],[.166,.011],[.724,.028],[.871,.044],[.937,.013]]){
  clothPatch(q,coarse?4:14,coarse?1:2,(u,v)=>point(u,t+v*w,.003),canvas(hue,.511,.031))
 }
 if(quality&&!coarse)for(let j=0;j<21;j++){
  const [a,y,z]=point(.024+j*.0476,1)
  beam(q,[a,y,z],[a+.006*sin(j),y-.023-.008*cos(j),z+.009],.004,stripe(),4)
 }
}

function strawBag(parent,k){
 const q=group(parent,.247,.017,-.345)
 q.rotation.set(-.049,k*1.16,-.039)
 q.scale.z=.689
 const woven=finish('canvas','#bb813b'),binding=finish('canvas','#e6b367')
 cyl(q,.182,.124,.252,0,.158,0,woven,19)
 cyl(q,.178,.17,.011,0,.286,0,finish('rubber','#5a3419'),21)
 const colors=[woven,binding,finish('canvas','#23736c')]
 for(let i=0;i<17;i++){
  const y=.041+.0154*i,r=.127+.00351*i
  mesh(q,new T.TorusGeometry(r,.008,5,24),colors[i>10&&i<15?2:i%2],0,y,0).rotation.x=PI/2
 }
 for(const s of [-1,1]){
  const z=s*.093
  cord(q,[[-.128,.263,z],[-.113,.374,z*1.55],[0,.449,z*1.57],[.107,.378,z*1.28],[.131,.263,z]],.01,binding,21)
 }
 const book=box(q,.18,.157,.056,-.028,.31,-.017,finish('paper','#faf0ce'),.014)
 book.rotation.set(-.211,.411,-.172)
 ell(q,.059,.068,.114,.077,.276,.051,finish('canvas','#fb7050'),8)
 batch(q)
}

// One draw per finish on both sides of the distance threshold. Only
// substitute a mesh when the batched shader and the vertex layout match.
function chairDetail(group,background){
 batch(group);batch(background)
 for(const child of group.children){
  const same=background.children.find(o=>o.material===child.material)
  if(!same)continue
  const g=child.geometry
  g.userData.distant=same.geometry
  g.userData.switchDistance=[8,13,20][quality]
 }
}

// The paired chairs on a flat timber deck have the same seat height
// and hinge as the ones on the sand. Share the two meshes by fabric.
const deckSets=new WeakMap()
export function deckChair(parent,x,y,z,tone,side){
 if(!deckSets.has(scene))deckSets.set(scene,new Map())
 const sets=deckSets.get(scene),key=tone+side
 if(!sets.has(key)){
  const seat=new T.Group(),low=new T.Group()
  for(const board of [seat,low]){
   canvasSeat(board,0,tone,board===low)
   beachTowel(board,0,tone,side,board===low)
  }
  chairDetail(seat,low)
  sets.set(key,seat)
 }
 const chair=sets.get(key).clone()
 chair.position.set(x,y,z)
 chair.rotation.y=PI/2
 parent.add(chair)
}

export function shadePair(world,p,{x,y,z,tone,angle},index){
 const q=group(p,x,y,z)
 q.rotation.y=angle
 const top=group(q),low=new T.Group(),ribs=new T.Group()
 parasol(top,0,0,2.48,1.356,.51,tone)
 parasol(ribs,0,0,2.48,1.356,.51,tone,12,true)
 world.wall(x,z,.19,.19,false)
 const frames=group(q)
 for(const s of [-1,1]){
  const u=s*.844
  for(const board of [frames,low]){
   canvasSeat(board,u,tone,board===low)
   if(s<0||index%2===0)beachTowel(board,u,tone,s,board===low)
  }
  const cx=x+u*cos(angle),cz=z-u*sin(angle)
  world.wall(cx,cz,.91,2.08,false)
  world.hotSpot(cx,cz,'parkseat','Şezlongda dinlen',1.752)
  const spot=world.hot.at(-1)
  spot.restPlace='Plaj'
  spot.lounge={cx,cz,y,angle,side:s}
 }
 const lamp=group(q,0,0,.217)
 beam(lamp,[0,1.953,-.221],[0,1.953,0],.023,brass(),6)
 cyl(lamp,.012,.012,.118,0,1.903,0,brass(),6)
 dropLantern(lamp,0,1.641,0,.69)
 fixedLamp(scene,x+.217*sin(angle),y+1.641,z+.217*cos(angle),4.682,5.413,{cone:.774})
 if(index%2===0)strawBag(q,index)
 chairDetail(top,ribs);chairDetail(frames,low);batch(lamp)
 top.traverse(o=>o.layers.enable(2))
 frames.traverse(o=>o.layers.enable(2))
 lamp.traverse(o=>o.layers.enable(2))
}
