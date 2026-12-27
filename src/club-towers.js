import {T,PI,group,box,cyl,beam,batch,poster,canvasMat,finish,blob,combineInterior,label} from './engine.js'
import {mastX,mastZ,lightHeight} from './training-light.js'

function lens(){
 return canvasMat(448,448,(g,w,h)=>{
  g.fillStyle='#354558';g.fillRect(0,0,w,h)
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   const x=44+i*72,y=44+j*72
   const disk=g.createRadialGradient(x-3,y-7,2,x,y,34)
   disk.addColorStop(0,'#fffef4');disk.addColorStop(.246,'#f9fbff')
   disk.addColorStop(.35,'#bed3ec');disk.addColorStop(.51,'#7298bd')
   disk.addColorStop(.894,'#c4daff');disk.addColorStop(1,'#627c93')
   g.fillStyle=disk;g.beginPath();g.arc(x,y,33.75,0,PI*2);g.fill()
  }
 })
}
function glare(){
 const m=canvasMat(256,128,(g,w,h)=>{
  g.translate(w/2,h/2);g.scale(2,1)
  const glow=g.createRadialGradient(0,0,0,0,0,64)
  glow.addColorStop(0,'#c4ebff');glow.addColorStop(.457,'#b4dbff93');glow.addColorStop(1,'#a8cfff00')
  g.fillStyle=glow;g.fillRect(-64,-64,128,128)
 },true,true)
 m.blending=T.AdditiveBlending;m.side=T.FrontSide
 return m
}

function buildMast(root,x,z,i,light,halo){
 const p=group(root,x,0,z)
 const metal=finish('bronze','#aab7c1'),ink=finish('enamel','#1c3847')
 const gold=finish('enamel','#e8b265'),teal=finish('enamel','#0d7682')
 const dark=finish('rubber','#21343a')
 const angle=Math.atan2(-x/mastX*26,-z/mastZ*19)
 p.rotation.y=angle
 blob(p,0,.016,0,2.454,2.347,.727)
 cyl(p,.388,.444,.156,0,.083,0,finish('brushed','#e7dfce'),12)
 cyl(p,.375,.375,.056,0,.176,0,ink,12)
 for(let j=0;j<8;j++){
  const a=j*PI/4
  cyl(p,.022,.024,.057,.327*Math.sin(a),.218,.327*Math.cos(a),metal,6)
 }
 cyl(p,.115,.248,15.522,0,7.967,0,metal,16)
 cyl(p,.258,.26,.793,0,.628,0,ink,14)
 cyl(p,.269,.269,.073,0,.942,0,gold,14)
 for(let j=1;j<5;j++){
  const r=.265-j*.026
  cyl(p,r,r,.073,0,j*2.962,0,ink,14)
  cyl(p,r-.008,r,.028,0,j*2.962+.048,0,teal,14)
 }
 // A lockable service hatch above the concrete anchor.
 box(p,.34,.481,.157,0,1.415,.232,ink,.025)
 box(p,.282,.416,.043,0,1.418,.313,teal,.014)
 box(p,.023,.084,.024,.092,1.404,.334,metal)
 label(p,'P – 0'+i,.224,.083,0,1.544,.341,'#143043','#f9e8c0')
 const warning=canvasMat(128,115,g=>{
  g.fillStyle='#153548';g.fillRect(0,0,128,115)
  g.fillStyle='#f9c451';g.beginPath();g.moveTo(64,3);g.lineTo(123,111);g.lineTo(5,111);g.fill()
  g.fillStyle='#122325';g.beginPath();g.moveTo(61,36);g.lineTo(84,36);g.lineTo(65,62)
  g.lineTo(84,62);g.lineTo(53,98);g.lineTo(62,72);g.lineTo(45,72);g.fill()
 },false)
 poster(p,.119,.106,-.02,1.376,.34,warning)
 for(const side of [-1,1]){
  box(p,.031,11.21,.046,side*.167,8.806,-.323,ink)
  for(const h of [3.42,7.51,11.784,14.21])
   beam(p,[side*.094,h,0],[side*.167,h,-.331],.019,metal)
 }
 for(let j=0;j<36;j++)box(p,.362,.024,.029,0,3.397+j*.306,-.322,metal)
 box(p,3.932,.114,.981,0,14.497,-.214,finish('tread','#82939b'))
 for(const y of [14.997,15.512])box(p,3.933,.043,.041,0,y,-.688,metal)
 for(let j=-2;j<=2;j++){
  const u=.932*j
  box(p,.048,1.089,.048,u,14.991,-.689,metal)
  if(j!==0)beam(p,[0,13.086,-.013],[u,14.463,-.322],.036,ink)
 }
 for(const s of [-1,1]){
  beam(p,[0,13.933,0],[s*1.607,15.261,.183],.044,teal)
  box(p,.09,2.482,.113,s*1.411,15.708,.133,ink)
 }
 for(const row of [-1,1]){
  const y=lightHeight+.421*row
  box(p,3.873,.142,.175,0,y,.171,ink)
  for(let j=-2;j<=2;j++){
   const q=group(p,j*.762,y,.419)
   q.rotation.order='YXZ';q.rotation.set(.46-.129*row,.117*j,0)
   box(q,.714,.698,.254,0,0,0,ink)
   box(q,.674,.644,.064,0,0,.136,metal)
   box(q,.648,.628,.033,0,0,.172,dark)
   poster(q,.604,.599,0,0,.191,light)
   box(q,.721,.048,.381,0,.352,.048,teal)
   for(let k=0;k<6;k++)box(q,.554,.024,.053,0,.21-.084*k,-.143,metal)
   for(const s of [-1,1])cyl(q,.069,.069,.057,.363*s,0,0,gold,8).rotation.z=PI/2
   batch(q)
  }
 }
 poster(p,7.44,3.96,0,15.839,1.07,halo).rotation.x=.425
 batch(p);combineInterior(p)
}

export function fieldTowers(world,p,centre){
 const light=lens(),halo=glare()
 let i=0
 for(const x of [-mastX,mastX])for(const z of [-mastZ,mastZ]){
  buildMast(p,x,z,++i,light,halo)
  world.wall(centre.x+x,centre.z+z,.721,.721)
 }
 return level=>{
  light.color.setScalar(.536+level*10.73)
  halo.opacity=level*.452
 }
}
