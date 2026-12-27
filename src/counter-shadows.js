import {T,PI,mesh,cos,sin} from './engine.js'
import {counterWidth} from './shops.js'

// Short-range skylight occlusion. Build the soft edges in metres and keep
// all of a shop's different receiver planes in one draw. No per-frame ray
// queries or large light maps for tiny objects on the counter.
function contacts(){
 const xyz=[],tint=[],indices=[]
 const add=(point,a)=>{
  const k=xyz.length/3
  xyz.push(...point);tint.push(3,2,1,Math.round(255*a))
  return k
 }
 function stamp(map,w,h,blur,density,radius){
  const halfW=w*.5,halfH=h*.5
  const r=Math.min(halfW,halfH,radius)
  const centre=add(map(0,0),density)
  const curves=3,span=4*(curves+1)
  let ring=0
  for(const [scale,alpha] of [[0,1],[.26,.528],[.658,.139],[1,0]]){
   const d=r+blur*scale,base=xyz.length/3
   for(let k=0;k<4;k++)for(let i=0;i<=curves;i++){
    const a=PI*.5*(k+i/curves)
    const u=(k===1||k===2?-1:1)*(halfW-r)+cos(a)*d
    const v=(k<2?1:-1)*(halfH-r)+sin(a)*d
    const j=add(map(u,v),density*alpha)
    const next=base+(j-base+1)%span
    if(ring===0)indices.push(centre,j,next)
    else indices.push(j-span,j,next,next,next-span,j-span)
   }
   ring++
  }
 }
 return {
  horizontal(x,y,z,w,h,blur,density,r=.015){
   stamp((u,v)=>[x+u,y,z-v],w,h,blur,density,r)
  },
  upright(x,y,z,w,h,blur,density,angle=0){
   const c=cos(angle),s=sin(angle)
   stamp((u,v)=>[x+u*c,y+v,z-u*s],w,h,blur,density,.013)
  },
  attach(parent){
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   geometry.setAttribute('color',new T.Uint8BufferAttribute(tint,4,true))
   geometry.setIndex(indices)
   const m=new T.MeshBasicMaterial({vertexColors:true,depthWrite:false,transparent:true,side:T.DoubleSide})
   m.forceSinglePass=true
   const o=mesh(parent,geometry,m,0,0,0,false)
   o.receiveShadow=false
  }
 }
}

function top(sh,s,w){
 const pad=(x,z,a,b,blur=.077,r=.023)=>sh.horizontal(x,1.0324,z-2.88,a,b,blur,.725,r)
 pad(-w*.294,.026,.328,.259,.104)
 pad(s.width>5?-.518:-.316,.192,.491,.176,.085)
 switch(s.id){
 case 'books':
  pad(-1.781,-.027,.252,.252,.123,.126)
  pad(.784,.067,.651,.263,.114)
  pad(1.492,.144,.286,.18,.117)
  pad(1.864,-.044,.276,.093)
  break
 case 'bakery':
  pad(1.052,-.022,1.176,.562,.088)
  pad(-1.798,-.132,.328,.181)
  pad(-1.62,.103,.306,.191)
  pad(-.204,-.065,.32,.075,.055)
  pad(1.888,-.014,.299,.486,.066)
  for(const [mid,z,n] of [[-.148,-.116,3],[.426,-.116,1],[-.036,.109,4]]){
   for(let i=0;i<n;i++){
    const dx=mid+(i-(n-1)/2)*.247
    sh.horizontal(1.052+dx-.042*z,1.086,z-2.902+.042*dx,.157,.148,.055,.636,.071)
   }
  }
  break
 case 'florist':
  pad(.839,-.034,.233,.235,.119,.112)
  for(const [x,z] of [[.222,-.104],[.381,-.092],[.317,.168]])pad(x,z,.159,.159,.045,.079)
  break
 case 'sports':
  pad(.287,.056,.418,.389,.113)
  pad(.774,-.041,.347,.342,.099)
  pad(1.149,-.008,.127,.36,.107)
  break
 case 'roastery':
  pad(.846,-.005,1.09,.696,.04)
  pad(-1.556,-.018,.274,.281,.091)
  pad(1.599,-.082,.221,.218,.096,.102)
  break
 case 'pottery':
  pad(.95,-.064,.291,.295,.109,.135)
  pad(.344,.066,.439,.441,.087,.211)
  pad(1.532,-.02,.153,.155,.086,.076)
 }
}

export function shopContacts(room,s){
 const sh=contacts(),w=counterWidth(s)
 top(sh,s,w)
 sh.horizontal(0,.016,-2.878,w+.029,.734,.461,.872,.045)
 sh.upright(0,.918,-2.54,w-.216,.03,.123,.662)
 sh.upright(0,.139,-2.54,w-.138,.026,.063,.48)
 if(s.id!=='sports'){
  for(const y of [.408,.908,1.408,1.908,2.391]){
   sh.upright(0,y-.031,-s.depth+.434,w-.129,.018,.16,.651)
  }
  for(const y of [.408,.908,1.408,1.908]){
   sh.horizontal(0,y+.028,-s.depth+.457,w-.264,.133,.086,.59)
  }
 }
 for(const side of [-1,1]){
  const small=s.width<5,edge=small?.773:1.086
  const span=s.width*.5-edge
  sh.horizontal(side*(edge+span*.5),.016,-.454,span-.145,.67,.226,.748)
  if(small){
   const right=s.width*.5-.171
   if(side===1&&s.id==='florist')for(let j=0;j<9;j++){
    sh.upright(right,1.587,-4.288+j*.374,.175,.311,.171,.29,-PI/2)
   }
   if(side===1&&s.id==='roastery')sh.upright(right,1.589,-2.467,1.84,1.121,.166,.68,-PI/2)
   continue
  }
  const wall=(u,y,w,h,blur)=>sh.upright(side*(s.width*.5-.234),y,-s.depth*.5+side*u,w,h,blur,.633,-side*PI/2)
  if(side===(s.id==='books'?1:-1)){
   for(const u of [.939,1.89])wall(u*side,1.89,.915,1.203,.122)
   if(s.id==='books')wall(-1.356,1.731,.953,1.21,.142)
  }else wall(0,1.873,3.705,1.598,.13)
  for(const y of [.957,2.835])wall(0,y,4.823,.034,.08)
 }
 sh.attach(room)
}
