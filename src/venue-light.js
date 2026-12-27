import {T,scene,PI,group,poster,box,cyl,beam,ell,mesh,canvasMat,flat,finish,batch,glow} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {clad,flattenShell} from './house-fabric.js'
import {signLight,frosted} from './lamp-fittings.js'

const cream='#ffe9c3',brass='#c09051',navy='#17314e',coal='#17252a',lime='#c1f560'
const black=()=>finish('enamel',coal)
const gold=()=>finish('bronze',brass)
const front={
 cafe:['C A F É    M I R A','#163832',cream,6.191,'Georgia'],
 store:['F O R M   H O M E','#563b2c',cream,5.218,'Georgia'],
 gym:['P U L S E','#16232c',lime,4.861,'Arial'],
 stadium:['A Z U R E    A R E N A','#112743','#fdf4d8',7.726,'Arial']
}
function logo(g,id,fill){
 g.fillStyle=g.strokeStyle=fill;g.lineWidth=9;g.lineJoin='round'
 g.beginPath()
 if(id==='gym'){
  g.moveTo(-135,-2);g.lineTo(-88,-2);g.lineTo(-52,-43);g.lineTo(-21,12)
  g.lineTo(14,-78);g.lineTo(56,64);g.lineTo(88,-2);g.lineTo(141,-2)
  g.stroke();return
 }
 if(id==='cafe'){
  g.arc(0,8,66,PI,PI*2);g.fill()
  for(let j=0;j<2;j++){
   g.beginPath()
   for(let i=-2;i<2;i++){
    const y=j*21+24
    g.moveTo(i*36,y);g.quadraticCurveTo(i*36+18,y+14,i*36+36,y)
   }
   g.stroke()
  }
  return
 }
 if(id==='store'){
  g.moveTo(-91,12);g.lineTo(0,-73);g.lineTo(91,12);g.lineTo(65,12);g.lineTo(65,63)
  g.lineTo(-65,63);g.lineTo(-65,12);g.closePath();g.stroke()
  g.fillRect(-33,11,66,21);g.fillRect(-23,-7,46,15)
  return
 }
 for(const s of [-1,1])g.fillRect(72*s-7,-69,14,118)
 g.moveTo(-117,-29);g.lineTo(-72,-58)
 g.bezierCurveTo(-42,24,42,24,72,-58);g.lineTo(117,-29);g.stroke()
 g.fillRect(-125,19,250,12)
 for(let i=-2;i<=2;i++)g.fillRect(23*i-2,-9,4,35)
}
function fascia(p,id){
 const [name,,color,w,font]=front[id]
 const emblem=canvasMat(2048,Math.round(1332/w),(g,width,h)=>{
  const offset=id==='cafe'?0:295
  if(offset){
   g.save();g.translate(144,h*.5);g.scale(h/269,h/269);logo(g,id,color);g.restore()
  }
  g.fillStyle=color;g.textAlign='center';g.textBaseline='middle'
  g.font='bold '+Math.floor(h*.839)+'px '+font
  g.fillText(name,(width+offset)/2,h*.562,width-offset-19)
 },false,true)
 emblem.alphaTest=.5;emblem.transparent=false;emblem.depthWrite=true
 emblem.emissiveMap=emblem.map
 const level=id==='gym'?.933:.595
 emblem.emissive.setRGB(level,level,level)
 const height=.658
 // A dark enamel relief separates the cut lettering from sunlit timber.
 const back=emblem.clone()
 back.emissive.set(0);back.color.setHex(0x112026)
 poster(p,w,height,.017,3.486,.298,back)
 poster(p,w,height,0,3.513,.321,emblem)
 if(id==='cafe')return
 const panel=finish('enamel',front[id][1])
 for(const s of [-1,1]){
  const span=6.601-w*.5,u=(6.84-span/2)*s
  for(let i=0;i<13;i++){
   const k=u+(i-6)*span/13
   box(p,.041,.732,.044,k,3.47,.272,panel)
  }
  for(const h of [3.416,3.492])box(p,span-.241,.015,.031,u,h,.317,gold())
  box(p,.091,.091,.059,(Math.abs(u)+.1)*s,3.454,.349,gold()).rotation.z=PI/4
  for(const dx of [1.691,4.506])signLight(p,dx*s,3.926,.281,.139)
 }
}

function cafeLamp(p,x){
 const q=group(p,x,2.932,-3),m=gold()
 const bell=new T.LatheGeometry([[.03,.327],[.083,.323],[.129,.239],[.197,.172],[.282,.131],[.328,.061],[.334,.022],[.328,0],[.304,0],[.267,.061],[.109,.123],[0,.134]].map(([a,b])=>new T.Vector2(a,b)),20)
 mesh(q,bell,finish('enamel','#27524a'),0,0,0)
 cyl(q,.339,.341,.024,0,.012,0,m,20)
 cyl(q,.043,.057,.173,0,.36,0,m)
 cyl(q,.009,.009,.544,0,.687,0,black())
 cyl(q,.093,.061,.065,0,.907,0,m)
 ell(q,.158,.115,.158,0,.022,0,frosted(),15).castShadow=false
 glow(q,0,-.059,0,1.117,.813,'#ffb16e',.346)
}
function strips(p,x,z,id){
 const gym=id==='gym',blue=flat(gym?'#f0fdff':'#a7dcfc',1.881)
 const rail=black()
 box(p,.183,.069,5.513,x,3.789,z,rail)
 for(let j=-1;j<=1;j++){
  const v=z+j*1.773
  for(const s of [-1,1]){
   cyl(p,.009,.01,.36,x,3.587,v+s*.579,rail,6)
   box(p,.231,.08,.041,x,3.37,v+s*.73,rail)
  }
  box(p,.229,.052,1.471,x,3.406,v,rail)
  box(p,.172,.061,1.419,x,3.352,v,blue).castShadow=false
  for(const k of [-.53,-.27,0,.27,.53])box(p,.206,.018,.013,x,3.317,v+k,rail)
 }
}
function galleryLamp(p,x,z){
 const q=group(p,x,3.437,z)
 cyl(q,.114,.019,.406,0,.225,0,gold())
 cyl(q,.202,.271,.23,0,0,0,finish('enamel','#3e594e'),16)
 cyl(q,.281,.283,.029,0,-.11,0,gold(),16)
 cyl(q,.228,.224,.012,0,-.129,0,frosted(),16).castShadow=false
}

export function venue(p,id,cx,cz){
 const q=group(p,cx,0,0)
 fascia(q,id)
 const clip=[cx-7,cx+7,cz-7.57,cz+.452]
 const lamp=(x,y,z,energy,range,width,cone=.739,angle=0)=>fixedLamp(scene,cx+x,y,cz+z,energy,range,{clip,width,cone,angle})
 const outdoors=(x,y,z,power,width,radius)=>fixedLamp(scene,cx+x,y,cz+z,power,radius,{width,cone:.657})
 for(const s of [-1,1]){
  const trim=finish('enamel',front[id][1])
  // Brass window divisions, a timber sill and the strip above the glass.
  if(id!=='cafe'){
   for(const x of [2.015,3.996,5.832]){
    box(q,.049,.613,.041,s*x,2.687,.123,trim)
    box(q,1.754,.024,.016,s*x,2.425,.151,gold())
   }
   box(q,5.411,.031,.367,s*3.819,.454,.097,gold())
   box(q,.067,2.484,.026,s*1.097,1.674,.132,gold())
   for(const h of [.585,2.683])box(q,.162,.067,.294,s*1.101,h,.037,gold())
   for(const x of [1.691,4.506])outdoors(s*x,3.892,.754,2.143,2.407,3.137)
  }
  outdoors(3.983*s,2.402,.869,2.582,3.961,4.01)
  if(id==='cafe'){
   for(const x of [1.65,4.8])cafeLamp(q,s*x)
   lamp(4.925*s,2.783,-2.674,5.026,4.624,1.467)
   lamp(5.154*s,2.654,-5.258,5.468,4.382,1.175)
   lamp(2.067*s,2.491,-6.528,2.451,2.519,2.472)
   lamp(1.803*s,1.736,-4.553,1.473,2.528,3.247,.956)
   outdoors(4.046*s,2.214,2.448,6.158,4.678,4.446)
   if(s<0)lamp(-2.463,2.813,-1.55,3.82,3.635,1.18,.76)
   for(const z of [-1.817,-5.475])lamp(6.053*s,2.947,z,3.156,3.474,1.755,.534,PI/2)
  }else if(id==='store'){
   galleryLamp(q,s*3.674,-1.477)
   lamp(s*3.674,3.279,-1.477,6.683,4.877,1.244)
   lamp(1.809*s,2.733,-4.573,3.564,4.817,1.142)
   lamp(3.874*s,2.891,-4.543,6.174,5.652,2.86)
   if(s>0){
    for(const x of [2,5.91])lamp(x,.937,-6.782,3.294,2.317,.24,.219)
    lamp(5.808,1.491,-1.071,2.717,2.85,.36,.182)
    lamp(.796,2.792,-4.541,2.796,2.421,2.84,.46,PI/2)
    lamp(-.123,1.857,-6.513,2.587,2.435,1.163,.338)
   }else for(const z of [-1.41,-3.71,-6])lamp(-6.324,3.012,z,2.281,2.532,.923,.761,PI/2)
  }else{
   const x=(id==='gym'?3.471:3.853)*s
   strips(q,x,-3.064,id)
   lamp(x,3.22,-3.126,11.631,5.673,4.865,.824,PI/2)
   lamp(s*5.963,2.515,-3.473,3.113,3.179,3.935,.381,PI/2)
   lamp(s*3.573,2.878,-6.482,6.264,4.783,3.81)
  }
 }
 outdoors(0,2.618,1.261,4.735,2.43,4.816)
 if(id==='gym'||id==='stadium')lamp(0,3.55,-3.731,6.829,5.574,5.421,.823,PI/2)
 flattenShell(q);batch(q)
}
