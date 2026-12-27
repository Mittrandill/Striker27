import {T,scene,PI,group,mesh,box,beam,cyl,ell,blob,finish,cos,sin,batch,combineInterior} from './engine.js'
import {clad,face} from './house-fabric.js'
import {fixedLamp} from './street-lights.js'
import {frosted,dropLantern} from './lamp-fittings.js'
import {pavilion} from './linden-layout.js'
import {quaySeat} from './promenade.js'
import {cord} from './cedar.js'

const {x:cx,z:cz,radius,eaves,posts,top}=pavilion
const step=PI/4,ja=step/2
const tone='#285346',honey='#d5a863'
const post=()=>finish('enamel',tone)
const trim=()=>finish('bronze',honey)

function cover(p){
 const copper=finish('oxide','#529080')
 const verdigris=finish('oxide','#509589')
 const timber=finish('clapboard','#e2b982'),gold=trim(),metal=post()
 const point=(i,r,h)=>[r*sin(ja+step*i),h,r*cos(ja+step*i)]
 const width=2*radius*sin(ja),uv=[0,0,width,0,width*.5,Math.hypot(radius*cos(ja),top-eaves)]
 for(let i=0;i<8;i++){
  const a=point(i,radius,eaves),b=point(i+1,radius,eaves)
  face(p,[a,b,[0,top,0]],uv,i%2?copper:verdigris)
  const c=point(i,radius,eaves-.094),d=point(i+1,radius,eaves-.094)
  face(p,[d,c,[0,top-.094,0]],uv,timber)
  beam(p,a,[0,top+.006,0],.044,metal)
  beam(p,c,[0,top-.197,0],.062,metal)
  beam(p,c,d,.104,metal)
  beam(p,a,b,.035,gold,7)
  for(let j=1;j<=5;j++){
   const f=j/6
   const pt=[a[0]+(b[0]-a[0])*f,eaves,a[2]+(b[2]-a[2])*f]
   beam(p,pt,[pt[0]*.085,top-(top-eaves)*.085,pt[2]*.085],.013,metal,5)
  }
 }
 for(const [r,h,y,m] of [[.424,.161,top-.081,metal],[.331,.076,top+.034,gold],[.199,.179,top+.153,metal]]){
  cyl(p,r,r*1.079,h,0,y,0,m,8).rotation.y=ja
 }
 ell(p,.14,.182,.14,0,top+.382,0,gold)
 cyl(p,.011,.059,.347,0,top+.639,0,metal)
}
function bay(w,p,i){
 const angle=i*step,q=group(p,posts*cos(ja)*sin(angle),0,posts*cos(ja)*cos(angle))
 q.rotation.y=angle
 const u=posts*sin(ja),dark=post(),gold=trim(),wood=finish('walnut','#e1b47a')
 const marble=finish('marble','#f6e0b8')
 const a=angle+ja,x=cx+posts*sin(a),z=cz+posts*cos(a)
 w.wall(x,z,.394,.394)
 box(q,.418,.104,.418,u,.057,0,marble)
 clad(q,.341,.679,.341,u,.428,0,wood)
 box(q,.388,.114,.389,u,.784,0,dark)
 cyl(q,.114,.137,2.238,u,1.936,0,dark,12)
 for(const h of [.197,.687,.887,1.074,2.426,2.591,2.769])
  cyl(q,h<.72?.195:.149,h<.72?.198:.148,.042,u,h,0,gold,12)
 box(q,.296,.256,.296,u,2.987,0,marble)
 box(q,2*u,.167,.192,0,3.078,0,dark)
 box(q,2*u,.031,.214,0,3.024,0,gold)
 for(const k of [-1,1]){
  const line=[[u*k,2.23,0],[.91*k,2.627,0],[.6*k,2.86,0],[0,2.971,0]]
  cord(q,line,.046,dark,16,6)
  for(const j of [0,1,2]){
   const x=(.507+j*.208)*k,h=2.98-.406*x*x
   beam(q,[x,h,0],[x,3.021,0],.016,gold,5)
  }
  mesh(q,new T.TorusGeometry(.124,.016,6,17),gold,k*.863,2.838,0)
 }
 if(i%2===1||i===4){
  for(const h of [.201,.873])box(q,u*2,.091,.163,0,h,0,dark)
  clad(q,u*2,.05,.191,0,.929,0,wood)
  for(let j=-5;j<=5;j++){
   const x=j*.183
   cyl(q,.023,.034,.655,x,.53,0,dark,8)
   cyl(q,.055,.056,.067,x,.538,0,gold,8)
  }
  // Three short blockers approximate a diagonal railing without
  // extending into the clear entrance at the adjacent post.
  for(const j of [-1,0,1]){
   const x=.706*j,d=posts*cos(ja)
   w.wall(cx+d*sin(angle)+x*cos(angle),cz+d*cos(angle)-x*sin(angle),
    Math.abs(cos(angle))*.745+.1,Math.abs(sin(angle))*.745+.1,false)
  }
 }
 for(const s of [-1,1]){
  const offset=.107*s
  box(q,.303,.352,.035,0,3.034,offset,dark).rotation.z=ja*2
  cyl(q,.088,.088,.027,0,3.041,offset+s*.037,gold,9).rotation.x=PI/2
  cyl(q,.048,.048,.028,0,3.041,offset+s*.054,frosted(),9).rotation.x=PI/2
 }
 batch(q)
}
export function gardenPavilion(w,parent){
 const p=group(parent,cx,0,cz)
 const base=group(p)
 const deck=new T.CircleGeometry(3.311,8,ja).rotateX(-PI/2)
 mesh(base,deck,finish('floor','#d6b489',2.813,2.813),0,.014,0,false)
 for(let j=0;j<8;j++){
  const a=j*step
  box(base,2.544,.057,.161,3.012*sin(a),-.006,3.012*cos(a),post()).rotation.y=a
  box(base,2.39,.009,.033,2.855*sin(a),.019,2.855*cos(a),trim()).rotation.y=a
 }
 cover(base);batch(base)
 for(let j=0;j<8;j++)bay(w,p,j)
 combineInterior(p)
 const shade=group(p)
 cyl(shade,.028,.028,1.96,0,3.954,0,post(),9)
 dropLantern(shade,0,2.702,0,1.673)
 for(let i=0;i<8;i++){
  const a=i*step
  beam(shade,[0,3.657,0],[2.639*sin(a),3.178,2.639*cos(a)],.024,trim(),7)
 }
 fixedLamp(scene,cx,2.644,cz,20.413,6.311,{cone:.229})
 batch(shade)
 blob(p,0,.009,0,8.787,8.784,.632)
 quaySeat(p,0,-2.037)
 w.wall(cx,cz-2.037,2.122,.77,false)
 w.hotSpot(cx,cz-2.037,'parkseat','Kameriyede dinlen',1.477)
 w.hot.at(-1).restPlace='Kameriye'
}
