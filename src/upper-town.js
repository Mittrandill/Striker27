import {PI,scene,group,box,cyl,beam,label,floor,finish,batch,quality,random,sin} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {reflectingWall} from './facade-light.js'
import {extension,courts} from './lots.js'
import {tree,shrub,palm} from './foliage.js'
import {gateLight,doorstep,patio,pathLight,litRoom} from './sedir-details.js'
import {promenadePost,dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {oliveMedallion} from './park-tiles.js'
import {quaySeat} from './promenade.js'
import {yardCase} from './yard-cases.js'
import {drinkingFountain} from './park-spring.js'
import {poolDeck} from './pool-deck.js'
import {starterHouse,isStarterLot} from './starter-house.js'
import {neighbourhood} from './neighbourhood.js'

const ivory='#f8ebd3',ink='#233437',oak='#83512d'
const trim=['#305757','#a34d37','#4f6b89','#497274','#65512f','#39755b']
const plaster=['#f5d9aa','#eab78d','#e4c896','#c1d9cf','#dfbfac','#e5d9b5']

// A local frame keeps the front steps, boundary and collision boxes aligned
// on both sides of the street. The pool and its coping share one footprint.
function garden(t,lot){
 if(isStarterLot(lot))return starterHouse(t,lot)
 const {u,v,b,w,d,angle,frontage,len,style,villa}=lot
 const q=group(t.root,u,0,v)
 q.rotation.y=angle
 const bank=group(q),shell=group(bank),fine=group(bank)
 const wall=(x,z,width,depth,tall=true)=>t.world.wall(u+b*x,v+b*z,width,depth,tall)
 const half=frontage*.5-.18
 const m=t.materials
 const stone=finish('stonework','#dbcbb6'),white=finish('plaster',ivory),wood=finish('timber','#925731')
 const pathWidth=villa?1.87:1.29
 const e=len-.16
 wall(0,-d*.5,w,d)
 for(const side of [-1,1]){
  const span=half-1.17,dx=side*(half-span*.5)
  const ht=villa?.51:.34
  box(shell,span,ht,.24,dx,ht*.5,e,stone)
  box(shell,span+.04,.08,.29,dx,ht+.035,e,white)
  wall(dx,e,span,.26,false)
  const depth=lot.depth-.32
  box(shell,.18,.69,depth,side*half,.34,e-depth*.5,stone)
  wall(side*half,e-depth*.5,.18,depth,false)
  for(const x of [1.18,half]){
   box(shell,.38,1.11,.41,side*x,.55,e,stone)
   box(shell,.45,.071,.48,side*x,1.13,e,ivory)
   gateLight(fine,lot,side*x,e)
  }
  if(villa){
   for(let j=0;j<4;j++)box(shell,span,.075,.084,dx,ht+.138+j*.119,e,wood)
   for(let j=0;j<6;j++)shrub(bank,side*(1.94+j*1.244),.04,e-.48,.86,.81,58,j+style,j%2===0)
   for(let j=0;j<10;j++)shrub(bank,side*(half-.43),0,e-.79-j*1.72,.94,1.48,64,style+j)
  }else{
   for(let j=0;j<10;j++)box(fine,.117,.64,.054,side*(1.436+j*(span-.38)/9),.67,e,trim[style%6])
   box(shell,span,.089,.08,dx,.84,e-.04,trim[style%6])
   for(let j=0;j<4;j++)shrub(bank,side*(1.475+.71*j),0,e-.46,.58,.74,54,style+j,true)
  }
  const count=villa?4:3
  for(let j=0;j<count;j++){
   pathLight(fine,lot,side*(pathWidth/2+.14),1+j*(len-2.19)/(count-1))
  }
 }
 box(shell,pathWidth,.04,len,0,.003,len*.5,finish('fieldstone','#aa9481',1,3))
 for(let k=0;k<Math.ceil(len/.71);k++){
  const step=len/Math.ceil(len/.71)
  clad(shell,pathWidth-.054,.042,step-.046,0,.036,(k+.5)*step,finish('marble',k%2?'#efe7d8':'#e4d9c7'))
 }
 box(shell,2.03,.129,1.04,0,.065,.52,stone)
 box(shell,1.86,.167,.78,0,.105,.375,ivory)
 clad(shell,1.25,2.49,.167,0,1.347,.064,finish('walnut','#f1cfb2'))
 for(const s of [-1,1])box(shell,.104,2.56,.15,s*.676,1.39,.114,ink)
 box(shell,1.456,.109,.158,0,2.644,.114,ink)
 doorstep({fine,shell,lot})
 if(villa)villaHouse(t.world,{q,bank,shell,fine,wall,lot,m,wood,white,stone})
 else cottage({bank,shell,fine,wall,lot,m,wood,stone})
 flattenShell(shell);flattenShell(fine);batch(shell);batch(fine)
 fine.userData.near=quality?31:21
 t.blocks.push({q,x:u,z:v+b*3,range:quality?62:52})
}

// Recessed joinery, transoms, deep reveals and curtains for both house types.
function windowUnit(p,m,x,y,z,w,h,frame,lit,bays=2){
 box(p,w+.18,h+.19,.163,x,y,z,frame)
 m.windows(p,x,y,z+.108,w-.058,h-.04,lit)
 for(let j=0;j<bays;j++){
  const u=x-w*.5+w*(j+.5)/bays
  if(j)box(p,.058,h,.06,u-w/(2*bays),y,z+.113,frame)
  box(p,w/bays,.048,.097,u,y+.264*h,z+.111,frame)
 }
 box(p,w+.33,.102,.314,x,y-.5*h-.123,z+.062,ivory)
}
function villaHouse(world,parts){
 const {bank,shell:p,fine,wall,lot,m,wood,white}=parts
 const {w,d,h,style}=lot,s=style%2?-1:1
 const brick=finish('brick',style%3?'#e2d3be':'#d7c4b4')
 const lime=finish('limewash',['#fff6df','#f7ead5','#f0dfce'][style%3])
 clad(p,w,3.21,d,0,1.59,-d*.5,lime)
 clad(p,w-.84,h-3.16,d-.66,s*.42,(h+3.16)*.5,-d*.5-.33,lime)
 clad(p,2.11,h+.19,d+.17,s*(w*.5-1.02),h*.5,-d*.5,brick)
 clad(p,1.968,h+.63,1.26,s*(w*.5-.955),h*.5+.15,-1.63,brick)
 box(p,2.12,.14,1.436,s*(w*.5-.955),h+.514,-1.63,ink)
 const cap=group(p,s*.42,0,-d*.5-.33)
 if(style%3!==2)pitchedRoof(cap,m,w-.78,d-.63,h,style%2?1:4,lime,false)
 else{
  box(cap,w+.08,.26,d+.42,0,h+.04,0,white)
  for(const sign of [-1,1]){
   box(cap,w,.31,.18,0,h+.29,sign*(d*.5+.102),white)
   box(cap,.18,.31,d,sign*(w*.5-.102),h+.29,0,white)
  }
 }
 const bx=-s*.481
 box(p,w-1.12,.226,2.59,bx,3.17,.27,white)
 box(p,w-1.09,.085,2.547,bx,3.015,.27,wood)
 for(const x of [-1,1]){
  const large=x!==s
  const dx=x*(large?3.16:2.26),span=large?3.96:2.45
  windowUnit(p,m,dx,1.524,.086,span,2.431,ink,litRoom(style,large,0),large?3:2)
  windowUnit(p,m,dx,4.755,-.58,span-(large?.82:.05),2.391,ink,litRoom(style,large,1),large?3:2)
  const edge=group(p,x*(w*.5-.07),0,-d*.5)
  edge.rotation.y=x*PI/2
  for(let j=0;j<2;j++)windowUnit(edge,m,.19,j*3.13+1.65,j&&!large?.085:j?-.75:.086,3.21,1.91,ink,false,3)
  box(p,.261,3.18,.263,x*(large?5.195:3.512),1.55,1.26,wood)
 }
 const back=group(p,0,0,-d)
 back.rotation.y=PI
 for(const x of [-2.48,2.48])for(let j=0;j<2;j++)windowUnit(back,m,x,1.62+3.17*j,.083,2.52,1.91,ink,false)
 for(let j=-3;j<=3;j++)box(p,.088,5.85,.132,j*.112,3.29,-.52,wood)
 const span=w-1.39
 for(let j=0;j<26;j++)box(p,.045,1.014,.052,bx+span*(j/25-.5),3.78,1.456,ink)
 for(const y of [3.346,4.314])box(p,span+.11,.078,.096,bx,y,1.456,y>4?wood:ink)
 for(const sign of [-1,1]){
  const x=bx+sign*span*.5
  box(p,.089,.093,2.139,x,4.314,.425,wood)
  for(let i=0;i<6;i++)box(fine,.044,1.017,.043,x,3.78,i*.35-.56,ink)
 }
 for(let j=0;j<10;j++)box(fine,.131,2.78,.16,(-4.64+j*.161)*s,4.715,-.355,wood)
 // Shaded dining terrace and timber pool deck on separate sides of the path.
 poolDeck(world,parts)
 patio(parts)
 wall(-4.43,3.39,3.33,2.65,false)
 for(const sign of [-1,1])for(const z of [1.54,5.49])wall(-4.48+sign*2.29,z,.12,.12)
 for(const x of [-7.41,7.51]){
  tree(bank,x,-2.6,.97,'cypress')
  wall(x,-2.6,.29,.29)
 }
 tree(bank,-5.69,7.433,.914,style%2?'olive':'plane')
 wall(-5.69,7.433,.33,.33)
 palm(bank,1.379,1.855,.93)
 palm(bank,-1.422,1.117,1.12)
}

function cottage({bank,shell:p,fine,wall,lot,m,wood,stone}){
 const {w,d,h,style}=lot,k=style%6,paint=trim[k]
 const lime=finish(k===3?'painted':'limewash',plaster[k])
 clad(p,w,h,d,0,h/2,-d/2,lime)
 box(p,w+.105,.443,d+.102,0,.207,-d/2,stone)
 const cap=group(p,0,0,-d/2)
 pitchedRoof(cap,m,w,d,h,k,lime)
 const back=group(p,0,0,-d)
 back.rotation.y=PI
 for(const side of [-1,1]){
  const x=side*(w*.5-1.33)
  windowUnit(p,m,x,1.708,.092,1.293,1.416,paint,k===4&&side===1)
  windowUnit(back,m,x,1.708,.092,1.25,1.416,paint,false)
  const edge=group(p,side*w*.5,0,-d*.5)
  edge.rotation.y=side*PI/2
  for(const u of [-1.64,1.64])windowUnit(edge,m,u,1.72,.084,1.35,1.42,paint,false)
  if(k!==3)for(const sign of [-1,1]){
   const dx=x+sign*.942
   box(p,.334,1.57,.079,dx,1.711,.075,paint)
   for(let i=0;i<9;i++)box(fine,.31,.072,.057,dx,1.066+i*.16,.131,paint).rotation.x=-.396
  }
  box(fine,1.43,.209,.266,x,.839,.336,wood)
  for(let i=-1;i<=1;i++)shrub(bank,x+.434*i,.882,.334,.303,.365,36,style+i,true)
  beam(p,[side*.834,2.19,.133],[side*.834,2.69,1.19],.051,wood)
 }
 box(p,2.194,.109,1.45,0,2.782,.647,k%2?paint:oak).rotation.x=.14
 // A small vine trellis, drying line and vegetable bed along the side of the yard.
 const dir=k%2?1:-1,x=2.59*dir
 for(const j of [-1,1])cyl(fine,.034,.05,2.134,x+j*1.125,1.044,3.059,oak)
 for(let j=0;j<5;j++){
  const u=x+(j-2)*.435,y=1.91+.031*(j-2)**2
  beam(fine,[u-.233,y+.024,3.059],[u+.233,y-.017,3.059],.018,ink)
  if(j===style%5)continue
  const tint=[ivory,'#96b0bb','#c07b65','#e9be77','#a1b3a4'][j],len=.42+.374*random(j+style)
  box(fine,.386,len,.029,u,y-len*.5,3.059,finish('canvas',tint)).rotation.z=.058*sin(j*1.7)
  for(const dx of [-.126,.126])box(fine,.029,.078,.052,u+dx,y,3.074,oak)
 }
 const bedX=-dir*2.92
 box(p,1.59,.208,2.81,bedX,.091,2.594,wood)
 box(fine,1.415,.055,2.64,bedX,.204,2.594,finish('stonework','#4b3727'))
 for(let j=-1;j<=1;j++)for(const i of [-1,1])shrub(bank,bedX+i*.339,.222,2.613+j*.795,.407,.59,42,j+i+style,true)
 wall(bedX,2.594,1.59,2.81,false)
 wall(x,3.059,2.29,.14,false)
 const tx=dir*3.24
 tree(bank,tx,4.421,.648,k%3===0?'olive':'lemon')
 wall(tx,4.421,.28,.28)
}

function commonYard(t,{x,z,b}){
 const p=group(t.root,x,0,z)
 const name=b===1?'Muse Avlusu':'Linden Avlu'
 const water=b===1?'Muse Çeşmesi':'Linden Çeşmesi'
 const grass=finish('lawn','#d6e4ad',3,5)
 floor(p,9,15.16,0,-.019,0,grass)
 floor(p,5.87,11,0,.002,b*2.09,finish('setts','#e4d1ae',2,4))
 for(const s of [-1,1]){
  const dx=s*3.31
  tree(p,dx,1.69,1.02,b===1?'plane':'olive')
  t.world.wall(x+dx,z+1.69,.37,.36)
  for(let j=-4;j<=4;j++)shrub(p,dx*1.201,0,j*1.32,.783,1.13,49,j,j%3===0)
  const bx=s*1.77,bz=-1.06
  quaySeat(p,bx,bz)
  t.world.wall(x+bx,z+bz,1.97,.59,false)
  t.world.hotSpot(x+bx,z+bz,'parkseat','Avluda dinlen',1.54)
  t.world.hot.at(-1).restPlace=name
  for(const edge of [-1,1]){
   const v=edge>0?1.916:2.837
   box(p,.058,.018,10.997,s*v,.005,b*2.09,edge>0?'#be8955':'#375952')
  }
  const iron=finish('enamel','#294446'),bronze=finish('bronze','#ce9d56')
  const a=3.38*s,end=b*7.06
  cyl(p,.043,.086,3.144,a,1.548,end,iron,9)
  cyl(p,.119,.187,.423,a,.205,end,iron,9)
  cyl(p,.155,.166,.056,a,.413,end,bronze)
  for(const y of [2.079,2.608,2.79])cyl(p,.1,.1,.067,a,y,end,bronze)
  dropLantern(p,a,3.036,end,1.119)
  fixedLamp(scene,x+a,2.981,z+end,6.764,7.964,{cone:.43})
  if(s<0){
   box(p,2.71,.532,.116,a,2.343,end,bronze)
   for(const sign of [-1,1])label(p,name.toLocaleUpperCase('tr-TR'),2.646,.474,a,2.343,end+sign*.064,'#2c575b',ivory,sign>0?0:PI)
  }
 }
 drinkingFountain({q:p,wall:(u,v,w,d)=>t.world.wall(x+u,z+v,w,d),
  hot:(u,v,id)=>{
   t.world.hotSpot(x+u,z+v,id,water+'’nden su iç',2.087)
   t.world.hot.at(-1).springName=water
  }},0,b*2.606)
 batch(p)
 t.blocks.push({q:p,x,z,range:53})
 return yardCase(t,p,b)
}

export function upperTown(t){
 const p=group(t.root,0,0,-92)
 t.upperLamps=[-58.1,-40.51,-21.61,-2.45,12.19,31.17,49.93]
 // No vehicle lanes here. A continuous paved strip links all the front gates.
 floor(p,124,5.82,0,-.006,0,finish('setts','#dfccac',39,1.831))
 const rosette=group(t.root,0,0,-92)
 oliveMedallion(rosette)
 t.blocks.push({q:rosette,x:0,z:-92,range:41})
 for(const s of [-1,1]){
  for(const [offset,w,m] of [[2.244,.258,finish('tesserae','#6e988a',134,.279)],[2.404,.054,ivory],
   [2.089,.054,ivory],[2.814,.19,finish('quay','#b27e60',47,1)]]){
   floor(p,124,w,0,.001,s*offset,m)
  }
  for(const x of t.upperLamps){
   const z=s*3.842
   promenadePost(p,x,z,-s)
   scene.userData.contacts?.base(x,-92+z,.195)
   fixedLamp(scene,x,3.92,-92+s*2.753,13,8.7,{cone:.75})
   t.world.wall(x,-92+z,.27,.27)
   if(x===-2.45){
    label(p,s>0?'‹  CEDAR EVLERİ':'CEDAR EVLERİ  ›',2.29,.383,x,2.714,z+s*.099,'#315356',ivory,s>0?0:PI)
    label(p,s>0?'TERRA SOKAK  ›':'‹  TERRA SOKAK',2.29,.383,x,2.271,z+s*.099,'#9b4b36',ivory,s>0?0:PI)
   }
  }
 }
 batch(p)
 t.blocks.push({q:p,x:0,z:-92,range:82})
 // Stone caps and irregular banks of rosemary soften the northern retaining wall.
 for(const mid of [-48,-24,0,24,48]){
  const verge=group(t.root,mid,0,-137.92)
  const rock=finish('stonework','#c4b297')
  box(verge,24,1.04,.411,0,.518,.97,rock)
  box(verge,24,.106,.482,0,1.065,.971,ivory)
  for(let j=0;j<4;j++){
   const x=-11.94+6*j
   box(verge,.459,1.537,.482,x,.76,1.016,rock)
   box(verge,.57,.091,.585,x,1.579,1.016,ivory)
   tree(verge,x-1.215,-1.53,.659+.277*random(x+mid),j%3?'cypress':'olive')
  }
  for(let j=0;j<33;j++)shrub(verge,-11.577+j*.728,1.063,.79,.657,.47+.91*random(j+mid),43,j,j%7===0)
  batch(verge)
  t.blocks.push({q:verge,x:mid,z:-137,range:49})
 }
 t.yardCases=courts.map(court=>commonYard(t,court))
 for(const lot of extension){
  const {u,v,b,d,w,h,villa,style}=lot
  reflectingWall(scene,u,v-b*d*.5,w,d,h,villa?ivory:plaster[style%6])
  garden(t,lot)
 }
 neighbourhood(t)
}
