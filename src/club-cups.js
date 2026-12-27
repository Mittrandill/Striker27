import {T,PI,scene,group,mesh,box,cyl,ell,finish,flat,canvasMat,poster,label,batch} from './engine.js'
import {cord} from './cedar.js'
import {fixedLamp} from './street-lights.js'
import {glassPane} from './surfaces.js'

const navy='#0a2637',gold='#ebc375'
function revolve(q,rings,m){
 const profile=rings.map(([r,h])=>new T.Vector2(r,h))
 return mesh(q,new T.LatheGeometry(profile,24),m,0,0,0)
}
function vessel(p,x,y,z,style,warm,scale){
 const q=group(p,x,y,z)
 q.scale.setScalar(scale)
 const foot=finish('rubber','#17242a')
 const trim=finish('polished',warm?'#f3c561':'#c2d3e2')
 const rim=finish('bronze',warm?'#ffe3a1':'#e6e6d9')
 const metal=finish('enamel',warm?'#94472f':'#1c6481')
 box(q,.323,.104,.281,0,.052,0,foot,.014)
 box(q,.346,.018,.294,0,.01,0,trim)
 box(q,.231,.061,.011,0,.054,.144,rim)
 for(const s of [-1,1])cyl(q,.006,.007,.011,.091*s,.053,.154,foot,7).rotation.x=PI/2
 for(let j=0;j<3;j++)box(q,.102+.057*(j%2),.003,.003,0,.044+.011*j,.151,foot)
 revolve(q,[[.127,.098],[.127,.125],[.106,.135],[.099,.156],[.049,.184],
  [.032,.247],[.043,.281],[.082,.301]],trim)
 cyl(q,.119,.119,.014,0,.134,0,rim,22)
 cyl(q,.038,.038,.044,0,.224,0,metal,20)
 if(style===2){
  for(let k=0;k<3;k++){
   const curve=[]
   for(let j=0;j<=10;j++){
    const t=j*.1,r=.071+.029*Math.sin(t*PI),a=k*PI*2/3+t*1.82
    curve.push([r*Math.sin(a),.293+t*.207,r*Math.cos(a)])
   }
   cord(q,curve,.019,trim,10,6)
  }
  cyl(q,.078,.046,.224,0,.387,0,rim,18)
  cyl(q,.128,.082,.052,0,.493,0,trim,20)
  mesh(q,new T.IcosahedronGeometry(.141,1),trim,0,.625,0)
  return
 }
 const bowl=style===0?[[.067,.297],[.118,.328],[.179,.412],[.188,.49],[.165,.585],[.204,.639]]:
  [[.063,.298],[.081,.367],[.139,.455],[.157,.519],[.148,.618],[.172,.691]]
 const [radius,h]=bowl.at(-1)
 revolve(q,[...bowl,[radius+.004,h+.014],[radius-.012,h+.018],[radius-.018,h-.019],
  ...bowl.slice(1,-1).reverse().map(([r,y])=>[r-.013,y+.003]),[.0,.317]],trim)
 revolve(q,[[radius+.001,h-.002],[radius+.007,h+.013],[radius-.011,h+.017]],rim)
 // A recessed disc catches the dark colour inside the rolled lip.
 cyl(q,.112,.112,.003,0,h-.134,0,finish('bronze',warm?'#765028':'#596276'),24)
 for(const s of [-1,1]){
  const start=style?.10:.167
  const path=[[s*start,.393,0],[s*.214,.433,0],[s*.257,h-.023,0],
   [s*(radius+.033),h+.012,0],[s*(radius-.037),h-.09,0]]
  cord(q,path,.015,rim,12,7)
  if(style===0){
   const cloth=finish('canvas',s<0?'#167977':'#faf0d1')
   box(q,.036,.239,.013,s*.226,h-.125,.027,cloth).rotation.z=s*.068
   ell(q,.032,.03,.031,s*.226,h-.013,0,cloth,7)
  }
 }
 cyl(q,.038,.038,.016,0,.483,style?.156:.19,metal,18).rotation.x=PI/2
 cyl(q,.024,.024,.017,0,.483,style?.161:.196,rim,5).rotation.x=PI/2
}
function record(c){
 const m=canvasMat(1536,168,()=>{},false)
 const g=m.map.image.getContext('2d')
 let last
 function update(){
  const key=[c.name,c.apps,c.trophies,c.goals,c.assists].join('|')
  if(last===key)return
  last=key
  g.fillStyle=navy;g.fillRect(0,0,1536,168)
  g.fillStyle=gold;g.fillRect(0,0,1536,4);g.fillRect(0,164,1536,4)
  g.textBaseline='middle'
  g.fillStyle='#fae9c6';g.font='900 54px Arial';g.textAlign='left'
  g.fillText(c.name,48,86,412)
  for(const [i,[name,n]] of [['MAÇ',c.apps],['GOL',c.goals],['ASİST',c.assists],['KUPA',c.trophies]].entries()){
   const x=522+i*247
   g.fillStyle='#bfa268';g.fillRect(x,26,2,116)
   g.fillStyle=gold;g.font='bold 35px Arial';g.textAlign='center';g.fillText(name,x+119,45)
   g.fillStyle='#ffffec';g.font='bold 62px Arial';g.fillText(String(n),x+119,109)
  }
  m.map.needsUpdate=true
 }
 update()
 return {map:m,update}
}

export function trophies(inside,c,ox,oz){
 const q=group(inside,-3.56,0,-4.935)
 const wood=finish('timber','#995533'),frame=finish('enamel',navy),golden=finish('bronze',gold)
 const lamp=flat('#ffdb89',2.471)
 box(q,3.326,2.361,.348,0,1.19,-.24,frame)
 box(q,3.329,.475,.832,0,.238,.009,wood)
 box(q,3.396,.087,.871,0,.069,.018,frame)
 const stats=record(c)
 poster(q,3.126,.342,0,.277,.432,stats.map)
 for(const h of [.479,1.363,2.287]){
  box(q,3.361,.057,.589,0,h,.167,wood)
  box(q,3.374,.023,.013,0,h,.469,golden)
  if(h>.5){
   box(q,3.083,.025,.053,0,h-.033,.343,lamp)
   fixedLamp(scene,ox-3.56,h-.131,oz-4.516,1.353,1.45,{cone:.673,width:2.958})
  }
 }
 for(const k of [-1,1]){
  box(q,.069,1.918,.62,k*1.624,1.411,.148,wood)
  box(q,.031,1.856,.029,k*1.619,1.393,.461,golden)
 }
 box(q,3.4,.303,.886,0,2.465,.024,frame)
 label(q,'A S T E R   A C    •    K U P A L A R',2.973,.233,0,2.468,.471,navy,'#ffe5ab')
 const shelf=group(q)
 for(let j=-2;j<=2;j++)for(let row=0;row<2;row++){
  const style=(j+2+row*2)%3
  vessel(shelf,j*.613,row?1.392:.508,.209,style,!!row,1.082-.133*Math.abs(j)-.042*row)
 }
 batch(shelf,true)
 // Merge all turned metalwork in local space. The glass remains one
 // transparent pass and never writes over a character standing nearby.
 const glass=glassPane({color:0xc3e7e4,transparent:true,opacity:.107,roughness:.11,metalness:.476,depthWrite:false})
 poster(q,3.195,1.788,0,1.386,.484,glass)
 return stats.update
}
