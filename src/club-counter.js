import {PI,group,finish,box,ell,cyl,mesh,T,poster,canvasMat,flat,label,blob,batch} from './engine.js'
import {cord} from './cedar.js'
import {byId} from './cast-list.js'

const navy='#152d42',cyan='#16767a',cream='#f6e8c7',gold='#cf9e5c'
function cards(){
 return canvasMat(768,512,(g,w,h)=>{
  g.fillStyle='#fcf3e0';g.fillRect(0,0,w,h)
  g.fillStyle=cyan;g.fillRect(0,0,28,h)
  g.fillStyle=navy;g.font='900 66px Arial';g.fillText('A A C',69,96)
  g.font='900 41px Arial';g.fillText('SPORCU LİSANSI',318,91)
  g.fillRect(62,129,651,9)
  for(let j=0;j<5;j++){
   g.fillRect(70,176+j*55,404,3)
   g.fillRect(70,170+j*55,85,12)
  }
  g.strokeStyle='#bd6845';g.lineWidth=8
  g.beginPath();g.arc(590,357,94,0,PI*2);g.stroke()
  g.save();g.translate(590,360);g.rotate(-.273)
  g.fillStyle='#bd6845';g.font='bold 29px Arial';g.textAlign='center'
  g.fillText('ONAYLANDI',0,10,147);g.restore()
 },false)
}
function workstation(){
 return canvasMat(768,400,(g,w,h)=>{
  g.fillStyle=navy;g.fillRect(0,0,w,h)
  g.fillStyle=cyan;g.fillRect(0,0,w,62)
  g.fillStyle=cream;g.font='900 32px Arial';g.fillText('ASTER AC    /    LİSANS ARŞİVİ',25,43)
  for(let i=0;i<9;i++){
   const y=84+i*35
   g.fillStyle=i===3?'#558685':'#204456';g.fillRect(22,y-7,722,32)
   g.fillStyle=cream
   for(let k=0;k<3;k++)g.fillRect(38+k*215,y+4,129+((k+1)*17*i)%71,5)
   g.fillStyle=i%3?'#f0c676':'#80ded3';g.fillRect(685,y+2,35,10)
  }
 })
}

export function reception(p){
 const q=group(p),black=finish('rubber','#10202a'),ivory=finish('paper',cream)
 const bronze=finish('bronze',gold),steel=finish('enamel',navy),pine=finish('timber','#895736')
 box(q,3.478,.067,.993,3.51,1.023,-3.17,finish('marble','#eedbb9',2.2,.719))
 box(q,3.446,.027,.033,3.51,.955,-2.67,bronze)
 box(q,3.301,.085,.869,3.51,.048,-3.17,steel)
 for(const j of [-1,1]){
  box(q,.044,.799,.045,3.51+j*1.531,.467,-2.689,bronze)
  box(q,.097,.068,.984,3.51+j*1.659,.979,-3.17,pine)
 }
 blob(q,3.51,.016,-3.176,5.07,2.518,.717)
 box(q,1.176,.147,.077,3.224,1.134,-2.798,bronze,.011)
 label(q,byId.get(243).name.toLocaleUpperCase('tr'),1.133,.109,3.224,1.135,-2.757,navy,cream)
 blob(q,2.272,1.059,-3.088,.921,.378,.726)
 blob(q,3.224,1.059,-2.798,1.677,.204,.805)
 blob(q,3.306,1.059,-3.186,.915,.659,.657)
 blob(q,4.446,1.059,-3.249,1.11,.716,.628)
 blob(q,3.806,1.059,-2.871,.288,.252,.671)
 const forms=cards()
 for(let i=0;i<3;i++){
  const card=group(q,3.25+.032*i,1.071+.014*i,-3.186)
  card.rotation.y=.093*i
  box(card,.439,.017,.303,0,0,0,ivory)
  poster(card,.43,.298,0,.009,0,forms).rotation.x=-PI*.5
 }
 for(let j=0;j<4;j++){
  const h=.203+.063*Math.cos(j)
  cyl(q,.006,.008,h,3.768+.024*j,1.062+h*.5,-2.871,j%2?cyan:gold,6).rotation.z=(1.42-j)*.143
 }
 cyl(q,.071,.058,.149,3.803,1.132,-2.873,pine,16)
 box(q,.421,.029,.221,4.46,1.074,-3.167,black,.013)
 box(q,.658,.021,.182,4.432,1.083,-3.49,black,.009)
 for(let j=0;j<4;j++)for(let k=0;k<14;k++)box(q,.036,.009,.032,4.157+.042*k,1.098,-3.552+.041*j,steel)
 ell(q,.057,.034,.088,4.952,1.084,-3.483,steel,10)
 cord(q,[[4.936,1.084,-3.435],[4.971,1.072,-3.26],[4.88,1.067,-3.15],[4.474,1.123,-3.126]],.007,black,13,5)
 poster(q,.784,.421,4.46,1.463,-3.191,workstation(),PI)
 box(q,.213,.17,.088,4.461,1.467,-3.085,black,.014)
 for(let i=0;i<7;i++)box(q,.048,.079,.013,4.141+i*.106,1.611,-3.088,steel)
 box(q,.037,.012,.012,4.777,1.317,-3.081,flat('#80ffb3',2))
 // A clock beside the crest, using the same minutes as the career.
 const clock=canvasMat(512,512,(g,w,h)=>{
  g.fillStyle='#fdf3d7';g.fillRect(0,0,w,h)
  g.translate(256,256);g.strokeStyle=navy;g.textAlign='center';g.textBaseline='middle'
  for(let j=0;j<60;j++){
   g.lineWidth=j%5?2:9;g.beginPath();g.moveTo(0,-232);g.lineTo(0,j%5?-216:-202);g.stroke();g.rotate(PI/30)
  }
  g.font='900 37px Arial';g.fillStyle=navy
  for(let j=1;j<=12;j++)g.fillText(String(j),174*Math.sin(j*PI/6),-174*Math.cos(j*PI/6))
  g.font='bold 30px Arial';g.fillStyle=cyan;g.fillText('AAC',0,85)
 },false)
 cyl(q,.399,.416,.103,5.025,2.397,-5.326,pine,32).rotation.x=PI/2
 mesh(q,new T.CircleGeometry(.366,44),clock,5.025,2.397,-5.265)
 cyl(q,.027,.027,.064,5.025,2.397,-5.23,bronze).rotation.x=PI/2
 batch(q)
}
// Put hands in their own group after joining the furniture so both are
// still able to rotate when time is advanced by a practice or a rest.
export function officeHands(inside,c){
 const h=group(inside,5.025,2.397,-5.246),m=group(inside,5.025,2.397,-5.234)
 for(const o of [h,m])o.userData.moving=true
 box(h,.029,.203,.018,0,.067,0,navy)
 box(m,.017,.314,.011,0,.112,0,'#ba4e37')
 return ()=>{
  const time=c.date%720
  h.rotation.z=-PI*time/360
  m.rotation.z=-PI*(time%60)/30
 }
}
