import {T,PI,group,mesh,box,cyl,flat,finish,poster,canvasMat} from './engine.js'
import {floorHeight,floors,stores} from './retail.js'
import {clad} from './house-fabric.js'

const ink='#142733',cream='#fff0d2',sand='#e7b867'
const decks=['#884339','#24516a','#185444']
const brass=()=>finish('bronze','#dcad69')
const dark=()=>finish('enamel',ink)
const warm=()=>flat('#ffde9d',2.257)
const upper=s=>s.toLocaleUpperCase('tr-TR')
function symbol(g,x,y,r,tint){
 g.lineWidth=.134*r;g.strokeStyle=tint;g.lineJoin='round'
 for(const s of [-.39,.39]){
  g.beginPath()
  g.moveTo(x+(s-.716)*r,y+.77*r);g.lineTo(x+s*r,y-.71*r);g.lineTo(x+(s+.716)*r,y+.77*r)
  g.stroke()
 }
}
function directions(level){
 return canvasMat(1440,211,(g,w,h)=>{
  const [west,east]=stores[level]
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  g.fillStyle=decks[level];g.fillRect(0,0,166,h)
  g.textAlign='center';g.font='bold 118px Georgia';g.fillStyle=cream;g.fillText('0'+(level+1),81,143,137)
  g.font='bold 59px Arial';g.fillText(upper(floors[level]),805,82,986)
  g.fillStyle=sand;g.font='bold 44px Arial'
  g.fillText('‹   '+upper(west.name),412,163,382)
  g.fillText(upper(east.name)+'   ›',1189,163,404)
  g.font='bold 40px Arial';g.fillStyle=cream;g.fillText('↑   ASANSÖR',806,163,327)
  for(const x of [609,991]){g.fillStyle=sand;g.fillRect(x,123,3,45)}
 })
}
function directory(level){
 return canvasMat(713,1171,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  symbol(g,107,118,56,sand)
  g.fillStyle=cream;g.font='bold 62px Georgia';g.fillText('ALTIS   AVM',203,142,466)
  for(let row=0;row<3;row++){
   const y=235+249*row,deck=2-row
   g.fillStyle=level===deck?decks[level]:'#223641';g.fillRect(14,y,685,231)
   g.fillStyle=sand;g.font='bold 102px Georgia';g.fillText('0'+(deck+1),44,y+151,135)
   g.fillStyle=cream;g.font='bold 45px Arial';g.fillText(floors[deck],222,y+81,432)
   g.font='38px Arial';g.fillText(stores[deck].map(s=>s.name).join('   /   '),221,y+164,447)
  }
  g.fillStyle=cream;g.font='bold 45px Arial';g.textAlign='center'
  g.fillText(level?'Çıkış    /    01':'↑   Asansör koridor sonunda',w/2,1082,w-68)
 })
}
function arrows(g,tint,x,y,direction){
 g.fillStyle=tint;g.beginPath()
 g.moveTo(x-36,y+17*direction);g.lineTo(x,y-22*direction);g.lineTo(x+36,y+17*direction);g.fill()
}
function position(level){
 return canvasMat(594,154,(g,w,h)=>{
  g.fillStyle='#101b21';g.fillRect(0,0,w,h)
  arrows(g,level===2?'#566166':sand,113,75,1)
  arrows(g,level===0?'#566166':sand,482,75,-1)
  g.textAlign='center';g.fillStyle='#ffe6a6';g.font='bold 143px monospace';g.fillText('0'+(level+1),297,124)
 })
}
function elevator(p,lvl){
 const metal=dark(),trim=brass(),stone=finish('marble','#ceb797')
 clad(p,4.22,4.33,.37,0,2.17,-8.18,stone)
 box(p,2.802,2.873,.115,0,1.45,-7.941,metal)
 for(const s of [-1,1]){
  const x=.629*s
  const panel=finish('polished','#999893')
  box(p,1.235,2.683,.092,x,1.378,-7.83,panel)
  for(const u of [-1,1])box(p,.023,2.66,.014,x+u*.587,1.379,-7.777,trim)
  for(const y of [.28,1.08,1.16,2.473])box(p,1.143,.017,.011,x,y,-7.777,trim)
  box(p,.156,2.854,.323,1.346*s,1.427,-7.832,metal)
  box(p,.031,2.766,.031,1.333*s,1.411,-7.649,warm())
  box(p,1.456,.026,.299,.724*s,.024,-7.781,trim)
  for(const t of [-1,1])box(p,1.422,.009,.022,.724*s,.04,-7.781+t*.053,metal)
  // Reeded glass between the travertine shaft and the rear of the hall.
  for(let i=0;i<7;i++)box(p,.058,3.92,.093,s*(2.117+i*.085),1.967,-9.47,i%2===0?metal:trim)
 }
 const badge=canvasMat(512,250,g=>symbol(g,256,115,109,'#ffdf88'),false,true)
 for(const s of [-1,1]){
  const cut=badge.clone()
  cut.map=badge.map.clone()
  cut.map.repeat.x=.492;cut.map.offset.x=s>0?.508:0;cut.map.needsUpdate=true
  poster(p,.384,.384,s*.202,1.815,-7.768,cut)
 }
 const button=group(p,1.703,1.442,-7.939)
 box(button,.304,.742,.108,0,0,0,metal,.024)
 for(const s of [-1,1]){
  cyl(button,.091,.094,.034,0,.146*s,.07,trim,24).rotation.x=PI/2
  cyl(button,.071,.071,.052,0,.146*s,.071,metal,24).rotation.x=PI/2
  const lit=s>0?lvl<2:lvl>0
  for(const d of [-1,1])box(button,.015,.048,.016,d*.012,s*.146,.106,lit?warm():trim).rotation.z=d*s*.58
 }
 clad(p,3.792,.357,.464,0,2.959,-7.769,finish('walnut','#cbab73'))
 box(p,3.844,.036,.507,0,2.772,-7.762,trim)
 box(p,2.678,.026,.077,0,2.735,-7.563,warm())
 box(p,1.379,.358,.04,0,2.956,-7.533,metal,.018)
 poster(p,1.184,.307,0,2.956,-7.509,position(lvl))
}

function halo(p,z){
 const steel=dark(),m=brass()
 for(let k=0;k<2;k++){
  const r=1.648-k*.672,y=3.789-k*.33
  for(const [a,d,h] of [[steel,.072,0],[m,.021,.068],[warm(),.046,-.054]]){
   const rim=mesh(p,new T.TorusGeometry(r,d,7,44),a,0,y+h,z,k===0&&h===0)
   rim.rotation.x=PI/2
  }
  for(let i=0;i<4;i++){
   const a=i*PI/2+PI*.25
   const x=Math.sin(a)*r,u=z+Math.cos(a)*r
   cyl(p,.012,.012,4.378-y,x,(4.378+y)/2,u,m,6)
   cyl(p,.049,.049,.082,x,4.345,u,steel,10)
  }
 }
}
export function concourse(p,level){
 elevator(p,level)
 halo(p,2.925)
 const trim=brass(),metal=dark()
 for(const side of [-1,1]){
  const x=side*3.61
  box(p,.039,1.201,.039,side*2.721,3.82,-3.18,trim)
  box(p,.248,.054,.26,side*2.721,4.343,-3.18,metal)
  // Front and rear guide at eye level on the two existing pillars.
  const face=directory(level)
  for(const z of [-4.27,5.64]){
   const y=1.692
   box(p,.897,1.431,.142,x,y,z+.357,metal,.035)
   box(p,.864,1.395,.06,x,y,z+.401,trim)
   poster(p,.81,1.33,x,y,z+.433,face)
   box(p,.804,.024,.061,x,y+.727,z+.353,warm())
   for(const t of [-1,1]){
    box(p,.055,2.977,.683,x+t*.266,1.986,z,trim)
    box(p,.017,2.86,.021,x+t*.298,1.986,z,warm())
   }
  }
  // Flush guide stripes lead to the left and right departments.
  for(let k=0;k<3;k++)for(const t of [-1,1]){
   const dx=(1.743+.268*k)*side
   box(p,.424,.003,.041,dx,.011,t*.136,trim).rotation.y=t*side*.793
  }
 }
 box(p,6.336,1.004,.152,0,3.294,-3.18,metal,.037)
 poster(p,6.193,.906,0,3.294,-3.099,directions(level))
 for(const h of [2.813,3.774])box(p,6.147,.022,.049,0,h,-3.082,trim)
 const exit=canvasMat(1440,211,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  symbol(g,136,101,78,sand);g.textAlign='center';g.font='bold 91px Arial';g.fillStyle=cream
  g.fillText(level?'01   /   ÇIKIŞ   •   ASANSÖR   ↓':'↑   ANA ÇIKIŞ    /    OTOPARK',831,138,1091)
 })
 poster(p,6.193,.906,0,3.294,-3.263,exit,PI)
}
export function recessed(p,mall){
 const steel=dark(),light=flat(mall?'#ffe5c5':'#f2fff7',2.733)
 const y=floorHeight-.323
 for(const x of [-12,-6,0,6,12])for(const z of [-6,0,6]){
  box(p,3.79,.122,.497,x,y+.078,z,steel)
  for(const j of [-1,1]){
   box(p,3.523,.061,.126,x,y,z+j*.115,light).castShadow=false
   box(p,3.619,.062,.026,x,y,z+j*.217,steel)
   box(p,.095,.071,.474,x+j*1.828,y,z,steel)
  }
  for(let j=-5;j<=5;j++)box(p,.025,.092,.394,x+j*.317,y-.023,z,steel)
 }
}
