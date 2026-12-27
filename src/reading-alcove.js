import {PI,box,cyl,ell,group,canvasMat,poster,beam,finish,sin,cos,flat} from './engine.js'
import {printIssue} from './technique-view.js'
import {dailyIssue} from './shops.js'
import {day} from './career.js'
import {stack,deskLamp,volume,bindings} from './shop-bays.js'
import {printCard} from './window-prints.js'

const red='#b63b25',ink='#204748',paper='#f2deb5'
const brass=()=>finish('bronze','#e0ad59')
function spread(p,m,w){
 const h=w*.625
 const leather=finish('leather','#274948')
 const board=finish('timber','#885732')
 for(const s of [-1,1]){
  box(p,w*.506,h+.041,.033,s*w*.251,0,-.027,leather,.009)
  box(p,w*.491,h+.009,.036,s*w*.248,0,0,paper,.005)
 }
 box(p,w+.073,.035,.108,0,-h*.5-.021,-.015,board,.006)
 box(p,w+.077,.009,.015,0,-h*.5-.012,.038,brass())
 poster(p,w,h,0,0,.019,m).name='daily-spread'
 for(const s of [-1,1])box(p,.047,.036,.013,s*w*.358,-h*.473,.025,brass())
}
function armchair(q){
 const cover=finish('canvas','#1f665c')
 const seat=finish('canvas','#8f3626'),trim=brass()
 box(q,1.607,.069,.196,0,.848,-.016,cover,.024)
 box(q,1.593,.443,.126,0,.645,.079,seat,.038)
 for(const s of [-1,1]){
  const pillow=group(q,s*.513,.775,.237)
  pillow.rotation.set(-.166,-s*.241,-s*.112)
  box(pillow,.448,.416,.183,0,0,0,s===1?cover:finish('canvas','#da9c48'),.083)
  ell(pillow,.022,.023,.013,0,.012,.093,trim,7)
  for(let j=0;j<3;j++)box(pillow,.29,.008,.006,0,-.109+j*.017,.092,paper)
 }
}
function brassClock(q){
 const rim=brass()
 cyl(q,.219,.227,.048,0,2.389,-.201,rim,34).rotation.x=PI/2
 cyl(q,.194,.194,.017,0,2.389,-.176,finish('paper','#f7deae'),34).rotation.x=PI/2
 for(let j=0;j<12;j++){
  const a=j*PI/6
  box(q,.009,j%3?.019:.033,.008,.166*sin(a),2.389+.166*cos(a),-.164,ink).rotation.z=-a
 }
 ell(q,.017,.017,.013,0,2.389,-.146,red,6)
 const hands=group(q.parent,q.position.x,q.position.y+2.389,q.position.z-.155)
 hands.userData.near=14
 hands.userData.moving=true
 const minute=group(hands),hour=group(hands,0,0,.004)
 box(minute,.012,.154,.005,0,.069,0,ink)
 box(hour,.019,.108,.005,0,.048,0,ink)
 return date=>{
  minute.rotation.z=-2*PI*(date%60)/60
  hour.rotation.z=-2*PI*(date%720)/720
 }
}
function pressWall(p,x,z){
 const q=group(p,x,0,z),oak=finish('timber','#995929'),trim=brass()
 q.rotation.y=PI/2
 for(const y of [.911,1.449,1.991,2.537]){
  box(q,1.995,.048,.211,0,y,.097,oak)
  box(q,1.997,.012,.014,0,y+.006,.203,trim)
 }
 for(const side of [-1,1])box(q,.053,1.659,.217,side*1.006,1.729,.103,oak)
 for(let i=0;i<3;i++){
  const h=.944+i*.541
  const line=group(q,0,h,.125)
  bindings(line,i%2?-.319:.32,0,1.269,69+i*89)
  volume(line,[1,3,2][i],i%2?.626:-.621,0,.403)
 }
}
// Reading corner and counter share an impression of today's issue.
// The same print layout follows the reader into the tactics exercise.
export function newspaper(p){
 const bronze=brass(),x=3.073
 const q=group(p,x,0,-5.306)
 const issue=canvasMat(1152,720,()=>{},false)
 issue.emissiveMap=issue.map;issue.emissive.setRGB(.077,.061,.046)
 armchair(q)
 const turn=brassClock(group(p,x,.325,-5.306))
 pressWall(p,2.217,-4.399)
 const frame=group(q,0,1.624,-.237)
 box(frame,1.442,.941,.068,0,0,-.057,finish('timber','#7c4c2b'),.014)
 box(frame,1.38,.887,.038,0,0,-.012,bronze,.012)
 box(frame,1.354,.868,.022,0,0,.008,ink)
 spread(group(frame,0,0,.063),issue,1.2)
 for(const side of [-1,1]){
  box(q,.094,.088,.331,side*.513,2.263,-.167,bronze)
  box(q,.201,.048,.068,side*.513,2.201,-.028,flat('#ffdfac',2.17))
 }
 box(q,1.287,.059,.071,0,2.259,-.023,ink)
 const counter=group(p,.791,1.034,-2.832)
 counter.rotation.y=-.222
 const book=group(counter,0,.204,.017)
 book.rotation.x=-.613
 spread(book,issue,.637)
 for(const s of [-1,1])beam(counter,[s*.219,.016,-.161],[s*.219,.208,-.039],.013,bronze)
 const other=group(p,-1.782,1.036,-2.868)
 other.rotation.y=.232
 deskLamp(other,0,0)
 const stock=group(p,1.491,1.035,-2.736)
 stock.rotation.y=-.163;stack(stock,0,0,5,861)
 printCard(stock,2,0,.244,0,.176,.269,-.011,-PI*.5,-PI*.5)
 const novels=group(p,1.873,1.035,-2.953)
 novels.rotation.y=-.368
 volume(novels,0,0,0,.358)
 // An old ferry ticket makes the alcove legible from the door.
 const panel=group(p,1.988,0,-3.987)
 panel.rotation.y=-PI*.5
 box(panel,.083,.903,.044,0,1.826,-.132,bronze)
 box(panel,.63,.796,.063,0,1.826,-.126,finish('timber','#7b4930'))
 box(panel,.598,.764,.018,0,1.826,-.084,bronze)
 printCard(panel,4,0,1.826,-.073,.547,.709)
 let edition
 return c=>{
  turn(c.date)
  if(edition===day(c))return
  const story=dailyIssue(c)
  edition=story.n
  const g=issue.map.image.getContext('2d')
  g.save();g.scale(.75,.75)
  printIssue(g,story)
  // Diagram on the facing page, with a different route for each lesson.
  const targets=[[987,368,1261,493],[1128,556,1320,307],[1311,541,1346,398],[1314,612,934,338]][edition%4]
  const [u,v,a,b]=targets
  g.strokeStyle='#f9eab2';g.lineWidth=9;g.setLineDash([24,15])
  g.beginPath();g.moveTo(1160,736);g.lineTo(u,v);g.lineTo(a,b);g.stroke()
  for(const [x,y,color] of [[1160,736,'#eaf884'],[u,v,'#ffec8e'],[a,b,'#ffec8e'],[1140,378,red],[967,504,red],[1268,451,red]]){
   g.fillStyle=color;g.beginPath();g.arc(x,y,25,0,PI*2);g.fill()
  }
  g.restore()
  issue.map.needsUpdate=true
 }
}
