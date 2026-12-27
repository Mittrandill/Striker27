import {T,group,PI,beam,cyl,ell,finish,batch,quality,cos,sin} from './engine.js'
import {clothPatch,cord} from './cedar.js'
import {flattenShell} from './house-fabric.js'
import {mill,turnMill} from './valley-layout.js'

const n=8
const end=mill.radius-.14
const cotton=colour=>{
 const m=finish('canvas',colour)
 m.side=T.DoubleSide
 return m
}

// Sailcloth is laced along the spar, pulled forward from the clew and
// billowed between the three edges. The seams follow the same surface.
function cloth(u,v){
 const w=1-u,lean=.29*Math.sin(Math.PI*u)
 const x=.078+w*v*2.516,y=1.108*w+end*u+3.282*w*v
 const billow=sin(PI*v)*Math.sqrt(w)*(.147+lean)
 const fold=.029*sin(32*v+u)*Math.sin(PI*v)*w
 return [x,y,.021+.244*w*v+billow+fold]
}
function wing(p,j){
 const q=group(p)
 q.rotation.z=j*2*PI/n
 const oak=finish('timber','#9a562a'),rope=finish('canvas','#795438')
 const iron=finish('enamel','#244345'),bronze=finish('bronze','#b68346')
 const flax=cotton(j%3?'#f8e7c4':'#ece6cd'),stripe=cotton('#b75336')
 cyl(q,.049,.094,mill.radius,0,mill.radius/2,0,oak,9)
 for(const y of [.633,.782,1.061,5.92,6.083]){
  const r=y>2?.061:.097
  cyl(q,r,r,.065,0,y,0,y<1?iron:rope,9)
 }
 const run=(u1,u2,m)=>clothPatch(q,Math.max(1,Math.round((u2-u1)*(quality?13:7))),quality?13:7,
  (t,v)=>cloth(u1+(u2-u1)*t,v),m)
 run(0,.061,stripe);run(.061,.103,flax);run(.103,.131,stripe);run(.131,.998,flax)
 const curve=f=>Array.from({length:13},(_,k)=>f(k/12))
 cord(q,curve(t=>cloth(0,t)),.023,rope,16,5)
 cord(q,curve(t=>cloth(t,1)),.021,rope,12,5)
 if(quality)for(const v of [.33,.66]){
  const points=curve(t=>{
   const [x,y,z]=cloth(t,v)
   return [x,y,z+.008]
  })
  cord(q,points,.008,finish('canvas','#c2aa7a'),12,4)
 }
 const tip=[0,mill.radius-.046,0]
 // Stay, perimeter wire and clew line transfer their tension to the hub.
 beam(q,[0,0,1.156],tip,.018,iron,5)
 beam(q,tip,[mill.radius*sin(PI/4),mill.radius*cos(PI/4),0],.014,iron,5)
 beam(q,cloth(0,1),[3.844,3.844,.012],.023,rope,5)
 ell(q,.058,.058,.062,...cloth(0,1),bronze,7)
 for(let i=0;i<9;i++){
  const y=1.121+.591*i
  beam(q,[-.044,y,.056],[.101,y-.049,.018],.019,rope,5)
 }
}

export function millSails(parent){
 const spindle=group(parent,mill.x,mill.hub,mill.z+mill.axle)
 spindle.userData.moving=true
 spindle.name='Yel değirmeni · Kanatlar'
 const brass=finish('bronze','#c2934b'),dark=finish('enamel','#213837'),wood=finish('walnut','#ca9d66')
 for(let i=0;i<n;i++)wing(spindle,i)
 for(const [z,r,d,m] of [[-.357,.284,1.67,wood],[0,.562,.461,dark],[.226,.506,.095,brass],[.301,.392,.223,wood],
  [.447,.302,.085,brass],[.76,.128,.782,dark],[1.117,.163,.096,brass]])
  cyl(spindle,r,r,d,0,0,z,m,16).rotation.x=PI/2
 for(let i=0;i<n;i++){
  const a=(i+.5)*PI/4
  cyl(spindle,.036,.036,.089,.448*cos(a),.448*sin(a),.282,dark,6).rotation.x=PI/2
 }
 ell(spindle,.104,.104,.116,0,0,1.175,brass,9)
 flattenShell(spindle);batch(spindle)
 const state={speed:.173,angle:.16}
 return {spindle,advance(gust,dt){spindle.rotation.z=-turnMill(state,gust,dt)}}
}
