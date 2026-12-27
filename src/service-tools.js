import {T,PI,group,mesh,beam,box,cyl,finish,batch,blob,canvasMat,quality,random} from './engine.js'
import {sceneChoice} from './encounters.js'

function rubber(){
 const tread=canvasMat(1024,384,(g,w,h)=>{
  g.fillStyle='#1b1b1b';g.fillRect(0,0,w,h)
  for(const k of [-2,-1,0,1,2]){
   const f=159+k*30
   g.fillStyle='#292929';g.fillRect(0,f-12,w,24)
   for(let i=-1;i<40;i++){
    g.lineWidth=6;g.strokeStyle='#101010'
    const x=i*32-k*13
    g.beginPath();g.moveTo(x-4,f-15)
    g.lineTo(x+7,f+2);g.lineTo(x+4,f+14);g.stroke()
   }
  }
  for(const f of [52,265,276,308])g.fillRect(0,f,w,3)
  g.textAlign='center'
  for(let j=0;j<4;j++){
   g.fillStyle='#303030';g.font='bold 19px Arial';g.fillText('205   /   55   R 16',j*256+123,302)
  }
  for(let i=0;i<9200;i++){
   g.fillStyle=i%2?'#4d483c31':'#0b10163a';g.fillRect(w*random(i),h*random(i+41),1.87,1.33)
  }
 },false)
 tread.roughness=.811;tread.bumpMap=tread.map;tread.bumpScale=.036
 return tread
}
export function serviceTyres(p){
 const profile=[
  [.222,-.079],[.229,-.103],[.284,-.114],[.339,-.109],[.367,-.094],
  [.376,-.061],[.378,.002],[.376,.068],[.37,.092],[.336,.11],
  [.281,.114],[.244,.109],[.224,.092],[.217,.073],[.222,-.079]
 ]
 const wheel=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),quality?38:24)
 wheel.userData.distant=new T.LatheGeometry([0,2,4,7,10,12,14].map(i=>new T.Vector2(...profile[i])),11)
 wheel.userData.switchDistance=[9,15,26][quality]
 const wheels=new T.InstancedMesh(wheel,rubber(),13)
 const pose=new T.Matrix4()
 let i=0
 for(const [x,z,count,base] of [[97.33,-10.24,2,.081],[98.13,-10.24,3,.081],[98.93,-10.24,4,.081],[109.2,-6.68,4,-.009]]){
  blob(p,x,base+.006,z,1.521,1.363,.766)
  for(let j=0;j<count;j++){
   pose.makeRotationY(j*1.382+x)
   pose.setPosition(x+.037*(random(i+5)-.5),base+j*.229+.114,z+.029*(random(i+9)-.5))
   wheels.setMatrixAt(i++,pose)
  }
 }
 p.add(wheels)
 wheels.castShadow=wheels.receiveShadow=true
}

// An open-end spanner forged at the old bench. One jaw is visibly worn
// and a small ring on the handle has darkened in the hands of two owners.
function spanner(p){
 const q=group(p),steel=finish('bronze','#958264'),dark=finish('rubber','#4f4536')
 box(q,.036,.316,.019,0,0,0,steel,.007)
 box(q,.016,.219,.003,0,.006,.01,dark,.001)
 for(const side of [-1,1]){
  box(q,.022,.053,.019,side*.028,.168,0,steel,.006).rotation.z=side*.21
  beam(q,[0,.128,0],[side*.023,.152,0],.014,steel,7)
 }
 mesh(q,new T.TorusGeometry(.033,.011,7,18),steel,0,-.183,0)
 batch(q)
 return q
}
function puller(p){
 const q=group(p),steel=finish('polished','#96aabc'),grip=finish('enamel','#d06934')
 cyl(q,.011,.01,.24,0,0,0,steel,8)
 box(q,.167,.024,.022,0,.037,0,steel,.004)
 box(q,.162,.019,.019,0,.112,0,grip,.007)
 for(const s of [-1,1]){
  box(q,.023,.128,.019,s*.072,-.014,0,steel,.004)
  box(q,.036,.026,.029,s*.062,-.086,0,grip,.004)
  cyl(q,.012,.012,.031,s*.071,.035,0,grip,6).rotation.x=PI/2
 }
 batch(q)
 return q
}
export function toolsForEmre(p){
 const support=group(p)
 const steel=finish('polished','#9cacb4'),graphite=finish('enamel','#29353a')
 const iron=finish('enamel','#a43726'),ivory=finish('enamel','#eee1c9')
 const holder=group(support,102.089,2.336,-17.128)
 beam(support,[102.089,2.691,-17.175],[102.089,2.511,-17.128],.013,steel)
 const worn=spanner(holder)
 const gauge=puller(support)
 gauge.position.set(102.424,1.913,-17.149)
 for(let j=0;j<8;j++){
  const x=102.372+j*.215,y=2.632-.031*j
  box(support,.072,.051,.061,x,2.681,-17.178,iron)
  box(support,.027,.267+.031*j,.026,x,y+.0155*j-.121,-17.102,steel,.003)
  mesh(support,new T.TorusGeometry(.037+.0016*j,.011,6,11),steel,x,y-.285,-17.102)
  for(const s of [-1,1])box(support,.017,.053,.014,x+s*.024,2.682,-17.102,steel).rotation.z=s*.24
 }
 beam(support,[101.944,2.654,-17.117],[104.009,2.654,-17.117],.017,steel)
 for(const s of [-1,1]){
  const a=104+1.972*s
  for(let j=0;j<4;j++){
   const y=.212+.24*j
   box(support,.427,.209,.059,a,y,-15.92,iron,.011)
   box(support,.232,.026,.048,a,y+.046,-15.873,steel)
  }
 }
 for(let j=0;j<3;j++){
  const x=102.998+1.024*j
  for(let i=0;i<3;i++){
   const h=.304+.281*i
   box(support,.994,.241,.019,x,h,-15.923,iron,.008)
   box(support,.691,.028,.067,x,h+.052,-15.881,steel,.009)
   box(support,.182,.056,.006,x-.272,h-.021,-15.909,ivory)
  }
 }
 // A small steel vice and a rail of sockets on the bench.
 box(support,.264,.052,.204,105.74,1.231,-16.423,graphite,.008)
 box(support,.198,.158,.201,105.74,1.319,-16.423,iron,.019)
 for(const s of [-1,1]){
  box(support,.186,.056,.061,105.74,1.42,-16.418+s*.077,steel,.007)
 }
 beam(support,[105.74,1.324,-16.372],[105.74,1.324,-16.125],.018,steel)
 beam(support,[105.594,1.207,-16.125],[105.836,1.407,-16.125],.009,steel)
 for(let i=0;i<9;i++){
  const r=.019+.0027*i,x=103.512+i*.114
  cyl(support,r,r,.069,x,1.239,-16.321,steel,10)
  cyl(support,r*.686,r*.686,.005,x,1.275,-16.321,graphite,6)
 }
 batch(support)
 const caseBody=group(support,83.466,.151,-2.148)
 box(caseBody,.664,.148,.372,0,.074,0,iron,.019)
 box(caseBody,.62,.044,.34,0,.134,0,graphite,.012)
 box(caseBody,.659,.194,.026,0,.225,-.205,iron,.011).rotation.x=-.282
 box(caseBody,.419,.056,.026,0,.219,-.179,graphite,.008)
 for(const s of [-1,1])box(caseBody,.036,.085,.016,s*.206,.083,.188,steel)
 for(let j=0;j<8;j++)cyl(caseBody,.019,.018,.053,.223-j*.054,.168,-.092,steel,8)
 batch(caseBody)
 const oldKey=spanner(caseBody)
 oldKey.position.set(0,.177,.053);oldKey.rotation.set(-PI/2,0,PI/2)
 const newTool=puller(caseBody)
 newTool.position.set(0,.186,.043);newTool.rotation.set(-PI/2,0,PI/2)
 return c=>{
  const choice=sceneChoice(c,241)
  worn.visible=choice!==0
  gauge.visible=newTool.visible=choice===1
  oldKey.visible=choice===0
  caseBody.visible=choice!=null
 }
}
