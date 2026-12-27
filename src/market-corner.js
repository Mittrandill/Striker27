import {T,PI,scene,group,mesh,finish,canvasMat,box,beam,ell,cyl,poster,batch,blob,random,cos,sin} from './engine.js'
import {sceneChoice} from './encounters.js'
import {fixedLamp} from './street-lights.js'
import {dropLantern} from './lamp-fittings.js'
import {loaf} from './shop-bays.js'

function fibre(g,w,h){
 for(let i=0;i<6200;i++){
  g.fillStyle=i%3?'#32292113':'#fffefc53'
  g.fillRect(w*random(i),h*random(48+i),.8+random(i*7)*1.1,.9+random(i*5)*2.1)
 }
}

function gazette(){
 return canvasMat(512,672,(g,w,h)=>{
  g.fillStyle='#f2e8cb';g.fillRect(0,0,w,h)
  g.fillStyle='#793021';g.textAlign='center'
  g.font='bold 73px Georgia';g.fillText('AZURE FM',w*.5,91)
  g.font='bold 18px Arial';g.fillText('A S T E R   •   S A B A H   B A S K I S I',w*.5,127)
  g.fillRect(27,144,w-54,5)
  g.fillStyle='#263536';g.font='bold 42px Georgia';g.fillText('İlk vapura doğru',w*.5,203)
  g.fillStyle='#94acac';g.fillRect(29,231,w-58,136)
  g.fillStyle='#56737d';g.fillRect(29,329,w-58,38)
  g.fillStyle='#284a50'
  g.beginPath();g.moveTo(95,317);g.lineTo(377,317);g.lineTo(352,343);g.lineTo(128,343);g.closePath();g.fill()
  g.fillRect(225,247,21,41)
  g.fillStyle='#e6dbc4';g.fillRect(122,291,222,26);g.fillRect(159,274,142,18)
  for(let i=0;i<12;i++){
   g.fillStyle='#354d50';g.fillRect(134+17*i,295,10,14)
  }
  for(let i=0;i<3;i++)for(let j=0;j<26;j++){
   g.fillStyle=j%6?'#3c493ac9':'#3c493a6f'
   g.fillRect(29+i*155,389+j*9,140-random(i*36+j)*(j%8===7?75:7),j%8===7?3:5)
  }
  fibre(g,w,h)
 },false)
}

function notebook(){
 return canvasMat(768,512,(g,w,h)=>{
  g.fillStyle='#f7edcf';g.fillRect(0,0,w,h)
  g.fillStyle='#a4b2b0'
  for(let j=0;j<12;j++)g.fillRect(0,87+j*34,w,2)
  const ink=g.createLinearGradient(324,0,448,0)
  ink.addColorStop(0,'#83613b00');ink.addColorStop(.5,'#6b472b67');ink.addColorStop(1,'#80654700')
  g.fillStyle=ink;g.fillRect(304,0,163,h)
  g.fillStyle='#22495d';g.font='italic bold 42px Georgia'
  g.fillText('Yol defteri',48,73)
  g.font='italic 30px Georgia'
  g.fillText('Evden işe,',46,151)
  g.fillText('bugün uzun yoldan.',46,186)
  fibre(g,w,h)
 },false)
}

// Place the stools beside the table, leaving the market door, tills
// and both snack aisles clear. Each overlooks the window to the quay.
export function readingCorner(w,p){
 const q=group(p,75.145,0,-14.84)
 q.rotation.y=PI/2
 const wood=finish('timber','#ad6134'),iron=finish('enamel','#245252'),gold=finish('bronze','#c49850')
 const dark=finish('timber','#6b391d')
 box(q,2.147,.076,.715,0,.838,.337,wood,.016)
 box(q,2.142,.043,.079,0,.773,.647,dark)
 w.wall(75.471,-14.84,.711,2.144,false)
 for(const s of [-1,1]){
  const u=s*.71
  for(const v of [.112,.568])box(q,.077,.871,.083,s*.944,.414,v,iron,.009)
  beam(q,[u,.24,.104],[u,.804,.674],.044,iron)
  cyl(q,.245,.252,.071,u,.493,1.261,wood,28)
  cyl(q,.242,.248,.019,u,.455,1.261,gold,24)
  cyl(q,.21,.238,.039,u,.443,1.261,iron,22)
  mesh(q,new T.TorusGeometry(.188,.013,7,28),gold,u,.207,1.261).rotation.x=PI/2
  for(let j=0;j<4;j++){
   const a=j*PI*.5+.785
   beam(q,[u+.209*sin(a),.004,1.261+.209*cos(a)],[u+.128*sin(a),.449,1.261+.128*cos(a)],.019,iron)
  }
  blob(q,u,.006,1.261,1.242,1.23,.63)
  w.wall(76.406,-14.84-u,.445,.477,false)
  w.hotSpot(76.406,-14.84-u,'parkseat','Nadia’nın masasında dinlen',1.033)
  w.hot.at(-1).restPlace='Market'
  dropLantern(q,u,2.228,.392,.71)
  beam(q,[u,2.463,.389],[u,2.562,.02],.016,gold)
  fixedLamp(scene,75.583,2.228,-14.84-u,2.673,4.258,{cone:.528})
  // Two tea glasses and their saucers.
  cyl(q,.078,.064,.012,u,.884,.416,'#e7e5db',20)
  cyl(q,.062,.063,.008,u,.896,.416,'#206691',18)
  cyl(q,.026,.038,.049,u,.929,.416,'#973518',16)
  cyl(q,.035,.026,.045,u,.976,.416,'#af5121',16)
  cyl(q,.036,.035,.014,u,1.006,.416,'#e1ddd0',16)
  cyl(q,.033,.033,.007,u,1.011,.416,'#5f2413',16)
  beam(q,[u,.991,.413],[u+.038*s,1.069,.4],.003,iron,6)
 }
 box(q,.787,.941,.05,0,1.733,.026,wood,.024)
 box(q,.738,.891,.042,0,1.737,.048,finish('canvas','#ab824a'))
 for(const s of [-1,1]){
  const note=box(q,.181,.116,.007,s*.226,1.382,.076,s>0?'#f1be6d':'#d9e7df')
  note.rotation.z=s*.16
  ell(q,.011,.012,.014,s*.226,1.414,.085,iron,6)
 }
 batch(q)
 // These parts must stay separate from the stock batch. A saved choice
 // may change their visibility without rebuilding the rest of the room.
 const paper=group(q,0,1.803,.083),book=group(q,.021,.878,.421)
 poster(paper,.527,.691,0,0,0,gazette())
 beam(paper,[-.295,.344,.016],[.295,.344,.016],.016,iron)
 for(const s of [-1,1])box(paper,.066,.083,.022,s*.187,.32,.023,gold)
 batch(paper)
 book.rotation.y=.139
 box(book,.508,.018,.329,0,.009,0,iron,.007)
 box(book,.479,.023,.314,0,.022,0,'#eee3c9')
 poster(book,.478,.313,0,.035,0,notebook()).rotation.x=-PI/2
 beam(book,[.129,.043,.059],[.166,.043,-.082],.006,'#133c53')
 beam(book,[.167,.043,-.082],[.172,.043,-.094],.004,gold)
 batch(book)
 return c=>{
  const choice=sceneChoice(c,242)
  book.visible=choice===1
  paper.visible=choice===0
 }
}

export function counterGoods(p){
 const oak=finish('timber','#bc7540'),cream=finish('ceramic','#e8d8ba')
 const q=group(p,80.56,1.055,-15.92)
 box(q,1.122,.042,.638,0,.023,0,oak)
 for(const s of [-1,1]){
  box(q,1.126,.11,.039,0,.084,s*.295,oak)
  box(q,.037,.124,.611,s*.539,.08,0,oak)
 }
 for(let j=0;j<3;j++){
  for(const s of [-1,1])
   loaf(q,.34*(j-1),.136,s*.128,.911,j+s)
 }
 for(const s of [-1,1])loaf(q,.181*s,.266,-.014,.961,s+1)
 const tint=['#cf392b','#55946a','#247a97']
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  const x=83.455+.167*i,z=-15.913+j*.17
  cyl(p,.066,.061,.241,x,1.166,z,finish('enamel',tint[i]),12)
  cyl(p,.067,.066,.077,x,1.154,z,cream,12)
  cyl(p,.048,.064,.041,x,1.302,z,tint[i],12)
  cyl(p,.032,.036,.032,x,1.338,z,cream,12)
 }
 batch(q)
}
