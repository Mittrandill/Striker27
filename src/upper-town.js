import {PI,group,box,cyl,beam,flat,label,floor,finish,batch,quality,random,sin} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {extension,courts} from './lots.js'
import {tree,shrub,palm} from './foliage.js'
import {surface} from './harbour.js'
import {starterHouse,isStarterLot} from './starter-house.js'
import {neighbourhood} from './neighbourhood.js'

const ivory='#f8ebd3',ink='#233437',oak='#83512d',brass='#b48d4f'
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
   box(fine,.203,.21,.214,side*x,1.27,e,flat('#ffda94',1.46))
   box(fine,.245,.043,.258,side*x,1.395,e,ink)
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
  for(let j=0;j<Math.floor(len/1.28);j++){
   const x=side*(pathWidth/2+.14),z=1+j*1.25
   box(fine,.097,.24,.099,x,.124,z,ink)
   box(fine,.078,.038,.081,x,.246,z,flat('#ffdc89',1.57))
  }
 }
 box(shell,pathWidth,.04,len,0,.003,len*.5,finish('concrete','#aa9481'))
 for(let k=0;k<Math.ceil(len/.71);k++){
  const step=len/Math.ceil(len/.71)
  box(shell,pathWidth-.054,.042,step-.046,0,.036,(k+.5)*step,finish('concrete',k%2?'#efe7d8':'#e4d9c7'))
 }
 box(shell,2.03,.129,1.04,0,.065,.52,stone)
 box(shell,1.86,.167,.78,0,.105,.375,ivory)
 clad(shell,1.25,2.49,.167,0,1.347,.064,finish('walnut','#f1cfb2'))
 for(const s of [-1,1])box(shell,.104,2.56,.15,s*.676,1.39,.114,ink)
 box(shell,1.456,.109,.158,0,2.644,.114,ink)
 box(fine,.044,.524,.099,.471,1.245,.188,brass)
 for(let j=0;j<4;j++)box(fine,.922,.032,.03,0,.506+j*.52,.162,oak)
 label(fine,String(2+style*2+(b>0?1:0)),.35,.24,-1.18,.89,e+.212,ink,ivory)
 if(villa)villaHouse({q,bank,shell,fine,wall,lot,m,wood,white,stone})
 else cottage({bank,shell,fine,wall,lot,m,wood,stone})
 flattenShell(shell);batch(shell);batch(fine)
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
function villaHouse({q,bank,shell:p,fine,wall,lot,m,wood,white}){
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
  windowUnit(p,m,dx,1.524,.086,span,2.431,ink,style===1&&large,large?3:2)
  windowUnit(p,m,dx,4.755,-.58,span-(large?.82:.05),2.391,ink,style===3&&!large,large?3:2)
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
 for(let j=0;j<31;j++)box(p,6.436,.096,.214,4.51,.018,1.213+j*.22,wood)
 for(let j=0;j<4;j++)box(p,.112,2.941,.119,-4.48+(j%2?2.29:-2.29),1.46,j<2?1.54:5.49,oak)
 for(const z of [1.54,5.49])box(p,5.157,.192,.195,-4.48,2.866,z,wood)
 for(let j=0;j<14;j++)box(p,.139,.146,4.45,-6.94+j*.38,3.002,3.52,wood)
 box(p,2.76,.108,1.19,-4.43,.797,3.39,wood)
 for(const side of [-1,1])for(const x of [-5.51,-3.35]){
  box(p,.1,.76,.104,x,.38,3.39+side*.39,ink)
  box(fine,.685,.39,.59,x,.214,3.39+side*.941,wood)
  box(fine,.719,.089,.633,x,.441,3.39+side*.941,finish('canvas',ivory))
  box(fine,.712,.63,.08,x,.63,3.39+side*1.211,wood)
 }
 wall(-4.43,3.39,3.33,2.65,false)
 for(const sign of [-1,1])for(const z of [1.54,5.49])wall(-4.48+sign*2.29,z,.12,.12)
 const x=4.55,z=4.545
 surface(false,{parent:q,bank,x,z})
 wall(x,z,5.94,3.693,false)
 for(const sign of [-1,1]){
  box(p,6.02,.137,.211,x,.078,z+sign*1.777,white)
  box(p,.211,.137,3.35,x+sign*2.899,.078,z,white)
  const a=x-2.15+sign*.237
  const chrome=finish('polished','#d9e7e8')
  for(let j=0;j<8;j++){
   const point=t=>[a,.148+.53*sin(PI*t),z+1.561+.235*Math.cos(PI*t)]
   beam(fine,point(j/8),point((j+1)/8),.03,chrome)
  }
 }
 for(const x of [2.88,5.97]){
  box(fine,2.173,.194,.824,x,.186,7.144,wood)
  box(fine,1.49,.115,.756,x+.27,.328,7.144,finish('canvas',ivory),.042)
  box(fine,.78,.126,.76,x-.762,.506,7.144,finish('canvas','#e2deb6'),.044).rotation.z=-.46
  wall(x,7.144,2.18,.82,false)
 }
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
 const p=group(t.root,x,0,z),wood=finish('timber','#975835')
 const grass=finish('lawn','#d6e4ad',3,5)
 floor(p,9,15.16,0,-.019,0,grass)
 floor(p,5.87,11,0,.002,b*2.09,finish('plaza','#efdabc',2,4))
 for(const dx of [-3.31,3.31]){
  tree(p,dx,1.69,1.02,b===1?'plane':'olive')
  t.world.wall(x+dx,z+1.69,.37,.36)
  for(let j=-4;j<=4;j++)shrub(p,dx*1.201,0,j*1.32,.783,1.13,49,j,j%3===0)
 }
 for(const sx of [-1,1]){
  const bx=sx*1.77,bz=-1.06
  for(const s of [-1,1]){
   box(p,.089,.485,.655,bx+s*.73,.238,bz,ink)
   box(p,.066,.543,.082,bx+s*.73,.714,bz-.261,ink)
  }
  for(let j=-2;j<=2;j++)box(p,1.939,.066,.108,bx,.472,bz+.121*j,wood)
  for(let j=0;j<3;j++)box(p,1.939,.113,.063,bx,.634+.132*j,bz-.248,wood)
  t.world.wall(x+bx,z+bz,1.97,.59,false)
  t.world.hotSpot(x+bx,z+bz,'parkseat','Avluda dinlen',1.54)
 }
 const f=b*2.606
 const marble=finish('stonework','#ddcdb4')
 cyl(p,.873,.973,.359,0,.176,f,marble,20)
 cyl(p,.74,.74,.117,0,.32,f,finish('enamel','#46808a'),24)
 cyl(p,.309,.427,1.715,0,.884,f,marble,8)
 cyl(p,.485,.539,.135,0,1.801,f,ivory,8)
 cyl(p,.064,.484,.324,0,2.017,f,finish('bronze','#52857c'),8)
 for(const side of [-1,1]){
  const dx=.575*side
  beam(p,[0,1.316,f],[dx,1.306,f],.042,brass)
  cyl(p,.051,.06,.144,dx,1.273,f,brass)
  cyl(p,.014,.023,.82,dx,.79,f,flat('#aed6e4',.869),6)
 }
 t.world.wall(x,z+f,1.8,1.8,false)
 t.world.hotSpot(x,z+f,'spring','Avlu çeşmesinden su iç',2.21)
 const labelX=-3.38,end=b*7.06
 cyl(p,.049,.083,2.58,labelX,1.28,end,ink)
 label(p,b>0?'EMEK AVLUSU':'DUTLU AVLU',2.63,.474,labelX,2.343,end+b*.086,'#2c575b',ivory,b>0?0:PI)
 batch(p)
 t.blocks.push({q:p,x,z,range:53})
}

export function upperTown(t){
 const p=group(t.root,0,0,-92)
 t.upperLamps=[-58.1,-40.51,-21.61,-2.45,12.19,31.17,49.93]
 // No vehicle lanes here. A continuous paved strip links all the front gates.
 floor(p,124,5.82,0,-.015,0,finish('plaza','#d3b998',37,2))
 for(const s of [-1,1]){
  for(let j=0;j<2;j++)box(p,120,.013,.088,0,.001,s*(2.61+j*.156),j?oak:ivory)
  for(const x of t.upperLamps){
   const z=s*3.842
   cyl(p,.061,.088,3.37,x,1.666,z,ink,9)
   cyl(p,.132,.248,.664,x,.331,z,ink,9)
   cyl(p,.194,.168,.39,x,3.481,z,flat('#ffcf7c',2.17),8)
   cyl(p,.032,.277,.231,x,3.771,z,ink,8)
   t.world.wall(x,-92+z,.27,.27)
   if(x===-2.45){
    label(p,s>0?'‹  SEDİR EVLERİ':'SEDİR EVLERİ  ›',2.29,.383,x,2.714,z+s*.099,'#315356',ivory,s>0?0:PI)
    label(p,s>0?'KİREMİT SOKAK  ›':'‹  KİREMİT SOKAK',2.29,.383,x,2.271,z+s*.099,'#9b4b36',ivory,s>0?0:PI)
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
 for(const court of courts)commonYard(t,court)
 for(const lot of extension)garden(t,lot)
 neighbourhood(t)
}
