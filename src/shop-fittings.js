import {T,PI,scene,group,box,beam,cyl,ell,finish,poster,canvasMat,flat,random,sin,cos} from './engine.js'
import {clad} from './house-fabric.js'
import {fixedLamp} from './street-lights.js'
import {catalog,food} from './data.js'
import {counterWidth,localPoint} from './shops.js'
import {printCard} from './window-prints.js'
import {Blossoms} from './blossoms.js'
import {landscape,craftTile} from './shop-art.js'

const cream='#ffedc6',dark='#252c2c',gold='#e9b65f'
const brass=()=>finish('bronze',gold)
const names={
 bakery:['Peynirli açma','Alba Usta’nın fırınından','TAŞ FIRIN'],
 books:['Günün dergisi','Taktik ve oyun','KİTAP   •   SAHAF'],
 florist:['Deve tabanı','Flora’nın bahçesinden','MEVSİM ÇİÇEKLERİ'],
 roastery:['Çift espresso','Platform harmanı','KAVURMA EVİ'],
 pottery:['Saksıda kaktüs','Sırlı toprak','SERAMİK   •   CAM']
}
function lacquer(g,w,h,colour){
 g.fillStyle=colour;g.fillRect(0,0,w,h)
 g.lineWidth=3;g.strokeStyle=gold
 g.strokeRect(9,9,w-18,h-18)
 for(const u of [24,w-24])for(const v of [24,h-24]){
  g.beginPath();g.arc(u,v,4,0,2*PI)
  g.fillStyle=gold;g.fill()
 }
 g.textBaseline='middle';g.textAlign='center'
}
function lettering(m,power=.17){
 m.roughness=.52
 m.emissiveMap=m.map;m.emissive.setRGB(power,power*.83,power*.66)
 return m
}
function menu(q,s,w){
 const [title,subtitle,heading]=names[s.id]
 const price=s.item!=null?food[s.item][1]:s.goods?catalog[s.goods][3]:80
 const width=Math.min(w-.515,2.328),trim=brass()
 const plate=lettering(canvasMat(1024,222,(g,a,b)=>{
  lacquer(g,a,b,s.color)
  g.font='italic bold 49px Georgia';g.fillStyle='#f2c581'
  g.fillText(subtitle,388,64,634)
  g.font='bold 83px Georgia';g.fillStyle=cream
  g.fillText(title,388,143,656)
  g.fillStyle=gold;g.fillRect(751,39,3,144)
  g.font='bold 78px Arial';g.fillStyle=cream
  g.fillText('€'+price,877,118,197)
 },false),.35)
 box(q,width+.13,.618,.066,0,.519,-2.53,finish('timber','#785436'),.022)
 box(q,width+.046,.549,.028,0,.519,-2.486,trim,.012)
 poster(q,width,.505,0,.519,-2.469,plate)
 const led=canvasMat(384,167,(g,a,b)=>{
  g.fillStyle='#162525';g.fillRect(0,0,a,b)
  g.textBaseline='middle';g.textAlign='center';g.fillStyle='#a2dfb7'
  g.font='bold 35px Arial';g.fillText(title.toLocaleUpperCase('tr-TR'),192,48,349)
  g.font='bold 73px monospace';g.fillText('€'+price+',00',192,111,331)
  for(let y=1;y<167;y+=4){g.fillStyle='#10232e38';g.fillRect(0,y,384,2)}
 })
 const x=-w*.294
 poster(q,.297,.131,x,1.243,-2.796,led).rotation.x=.34
 box(q,.31,.019,.011,x,1.139,-2.766,trim)
 for(let i=0;i<3;i++)box(q,.011,.008,.009,x+.084+i*.019,1.342,-2.831,i?dark:flat('#95dfab'))
 // Carved fascia and a concealed grazing light above the back stock.
 const z=-s.depth+.502
 clad(q,w+.054,.295,.321,0,2.531,z-.078,finish('clapboard',s.color))
 for(const y of [2.392,2.676]){
  box(q,w+.154,.06,.405,0,y,z-.042,finish('timber','#a96539'))
  box(q,w+.18,.012,.024,0,y+.006,z+.166,trim)
 }
 box(q,w-.15,.016,.034,0,2.353,z+.117,flat('#ffca85',1.77))
 const header=lettering(canvasMat(1024,98,(g,a,b)=>{
  g.fillStyle=s.color;g.fillRect(0,0,a,b)
  g.fillStyle=cream;g.font='bold 57px Georgia';g.textAlign='center'
  g.fillText(heading,a/2,69,714)
  for(const u of [82,942]){
   g.save();g.translate(u,49);g.rotate(PI*.25)
   g.fillStyle=gold;g.fillRect(-9,-9,18,18);g.restore()
  }
 },false))
 poster(q,Math.min(2.46,w-.11),.22,0,2.532,z+.087,header)
 for(const side of [-1,1]){
  box(q,.079,2.345,.399,side*(w*.5+.007),1.189,z-.082,finish('timber','#895530'))
  box(q,.018,2.189,.014,side*(w*.5+.007),1.213,z+.122,trim)
 }
 for(let i=0;i<4;i++){
  const y=.407+i*.5
  box(q,w,.011,.018,0,y+.006,z+.108,trim)
  box(q,w-.071,.018,.056,0,y-.037,z+.064,dark)
 }
}
function workLights(q,s,w){
 const corners=[localPoint(s,-s.width*.5,-s.depth),localPoint(s,s.width*.5,0)]
 const [a,b]=corners
 const clip=[Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])]
 const spot=(x,y,z,power,range,width,angle=s.angle,cone=.56)=>{
  const [u,v]=localPoint(s,x,z)
  fixedLamp(scene,u,y,v,power,range,{width,angle,cone,clip,band:[0,3.72]})
 }
 const rim=brass()
 const shade=finish('enamel',s.color)
 for(const side of [-1,1]){
  const x=side*w*.31
  cyl(q,.082,.082,.112,x,2.876,-2.71,rim,16)
  cyl(q,.115,.148,.044,x,3.607,-2.71,shade,14)
  cyl(q,.223,.218,.032,x,2.677,-2.71,rim,20)
  cyl(q,.094,.211,.14,x,2.763,-2.71,shade,20)
  ell(q,.159,.053,.159,x,2.679,-2.71,flat('#ffdeae',2),12).castShadow=false
  spot(x,2.612,-2.71,w>4?3.91:2.586,3.494,.29)
 }
 spot(0,2.664,-s.depth+1.098,3.739,3.573,w*.773)
 if(w>4){
  const sign=s.id==='books'?1:-1
  spot(3.073*sign,sign===1?2.304:1.355,-4.416,sign===1?2.964:3.979,2.294,.54,s.angle,.05)
  spot(2.691*sign,2.793,-1.635,2.77,3.133,.943,s.angle+PI*.5)
  spot(-3.295*sign,2.601,-2.965,3.188,3.23,3.734,s.angle+PI*.5)
 }else{
  spot(0,2.638,-1.398,1.839,2.61,w*.88)
 }
}

export function dressCounter(q,s){
 const w=counterWidth(s),gilt=brass()
 const trim=finish('enamel',s.color)
 const bar=finish('timber','#815739')
 for(const x of [-1,1]){
  for(const [u,r] of [[.022,.058],[.135,.021]])box(q,r,.794,.046,x*(w*.5-u),.511,-2.524,bar)
  box(q,.012,.77,.015,x*(w/2-.1),.511,-2.504,gilt)
  box(q,.055,.079,.8,x*(w/2+.016),.989,-2.88,trim)
  box(q,.062,.016,.813,x*(w/2+.016),.995,-2.88,gilt)
 }
 for(const y of [.159,.855])box(q,w,.015,.04,0,y,-2.515,gilt)
 box(q,w+.09,.014,.013,0,.985,-2.484,gilt)
 box(q,w,.099,.708,0,.068,-2.88,bar)
 if(s.id!=='sports')menu(q,s,w)
 workLights(q,s,w)
}

function rail(q,x,y,w,wood){
 box(q,w,.057,.096,x,y,.033,wood)
 box(q,w,.013,.017,x,y+.009,.084,brass())
}
function hang(q,x,y,w,h,content){
 const trim=brass()
 box(q,w+.152,h+.152,.049,x,y,.059,finish('timber','#74482e'))
 box(q,w+.106,h+.106,.023,x,y,.092,trim)
 box(q,w+.082,h+.082,.022,x,y,.111,finish('paper','#fce6bb'))
 if(typeof content==='number')printCard(q,content,x,y,.124,w,h)
 else poster(q,w,h,x,y,.124,content)
}
function sconce(q,x,y){
 const enamel=finish('enamel','#2a3a33'),trim=brass()
 box(q,.123,.331,.064,x,y,.048,enamel,.017)
 for(const side of [-1,1]){
  cyl(q,.071,.071,.049,x,y+side*.113,.102,trim,12)
  cyl(q,.054,.054,.044,x,y+side*.148,.104,enamel)
 }
 cyl(q,.057,.057,.218,x,y,.103,flat('#ffcb8b',2))
}
function gallery(p,s,side){
 const books=s.id==='books',front=books?1:-1
 const q=group(p,side*(s.width*.5-.204),0,-s.depth*.5)
 q.rotation.y=-side*PI/2
 const trim=finish('timber',books?'#7a4e30':'#885134')
 const wood=finish('clapboard',s.color)
 const cloth=finish(books?'canvas':'plaster',books?'#478485':'#e2b274')
 // The two real display cases share their backs with the interior
 // panelling. Allow for the projecting sill and the reading arch.
 clad(q,4.935,1.916,.054,0,1.891,0,cloth)
 clad(q,4.945,.926,.059,0,.483,.001,wood,true)
 for(const y of [.108,.853,.97,2.867])rail(q,0,y,5.004,trim)
 for(let i=-5;i<=5;i++)box(q,.043,.71,.034,i*.488,.471,.039,trim)
 for(const u of [-2.449,2.449]){
  box(q,.103,1.91,.105,u,1.899,.034,trim)
  box(q,.016,1.91,.015,u,1.899,.094,brass())
 }
 if(side!==front){
  hang(q,0,1.902,3.564,1.426,landscape(books))
  for(const x of [-2.13,2.13])sconce(q,x,1.92)
  return
 }
 // A pair of framed book covers or pastry prints in the shallow lobby.
 hang(q,side*.939,1.926,.759,1.033,books?3:6)
 hang(q,side*1.89,1.926,.759,1.033,books?2:7)
 sconce(q,side*.288,1.943)
 if(books){
  hang(q,-1.356,1.757,.796,1.064,0)
  for(const x of [-2.056,-.674])sconce(q,x,1.922)
 }else{
  const iron=finish('enamel','#362e2b')
  beam(q,[.595,2.243,.14],[1.94,2.243,.14],.016,brass())
  for(const x of [.61,1.91])box(q,.068,.079,.177,x,2.24,.064,iron)
  for(let j=0;j<3;j++){
   const x=.836+j*.421,y=1.46+j*.091
   cyl(q,.029,.026,2.25-y,x,(2.25+y)/2,.121,finish('timber','#a36737'))
   box(q,.281,.318,.044,x,y,.127,j===1?iron:finish('timber','#ce8f4f'),.022)
   ell(q,.017,.017,.025,x,2.165,.144,brass(),6)
  }
 }
}
function bouquetRail(q){
 const stems=finish('canvas','#688348'),gilt=brass()
 const flowers=new Blossoms()
 // Rack sits within the existing wall margin. The exposed stems face
 // up, each bundle hanging from a separate ribbon and brass hook.
 for(const x of [-4.488,-2.831,-1.126]){
  box(q,.075,.194,.145,x,2.092,.065,finish('enamel','#234136'),.016)
  for(const h of [2.169,2.025])ell(q,.011,.011,.01,x,h,.14,gilt,6)
 }
 beam(q,[-4.565,2.092,.145],[-1.002,2.092,.145],.022,gilt,10)
 const palette=['#de8961','#e2bb52','#bb83ac','#e4dfb5','#d25a61','#ad8fb7','#fa9263']
 for(let i=0;i<9;i++){
  const x=-4.288+i*.374,y=1.512+.071*sin(i*1.268)
  const scarlet=i%3===2?'#d8834f':'#f0d29d'
  for(const s of [-1,1])beam(q,[x,2.114,.14],[x+s*.019,1.924,.159],.006,scarlet,5)
  for(let j=-2;j<=2;j++){
   const u=x+.042*j+.021*sin(j+i*2),v=y+.037*cos(j*2+i),z=.128+.037*sin(i*9+j)
   beam(q,[x-.009*j,1.996,.146],[u,v,z],.006,stems,5)
   ell(q,.022,.087,.014,x+.021*j,v+.166,z,i%2?'#68814b':'#79864a',6).rotation.z=.171*j
   for(let k=0;k<3;k++)flowers.add(u+.027*cos(k*2.11),v+.017*k,z+.038*sin(k*2.11),.043+.015*random(k+i),palette[i%7],2.41)
   flowers.add(u,v-.028,z+.019,.047,'#ffdf8d',2.96)
  }
  cyl(q,.038,.032,.048,x,1.923,.158,scarlet,9)
  for(const s of [-1,1])ell(q,.046,.018,.009,x+s*.034,1.924,.191,scarlet,6).rotation.z=s*.379
 }
 flowers.draw(q)
}
function sideWall(p,s,side){
 const q=group(p,side*(s.width*.5-.183),0,0)
 q.rotation.y=-side*PI/2
 const w=s.depth-.864,x=-side*(s.depth-.298)*.5
 const wood=finish('timber','#985e34')
 if(s.id!=='sports'&&!(s.id==='pottery'&&side===1)){
  clad(q,w,.882,.059,x,.462,.006,finish('clapboard',s.color),true)
  for(const y of [.126,.89,2.839])rail(q,x,y,w+.105,wood)
  for(let i=-4;i<=4;i++)box(q,.053,.685,.043,x+i*w*.11,.509,.049,wood)
 }
 if(side===-1){
  const u=s.id==='sports'?1.56:s.id==='pottery'?2.388:3.759
  hang(q,u,1.86,.847,1.082,craftTile(s.id))
 }else if(s.id==='sports')hang(q,-1.55,1.841,.827,1.116,1)
 else if(s.id!=='pottery'){
  if(s.id==='florist')bouquetRail(q)
  for(let i=-1;i<=1;i++)sconce(q,-2.945+i*1.61,2.411)
 }
 if(s.id==='sports'||s.id==='pottery')return
 if(side!==1)sconce(q,2.662,2.38)
}

export function interiorWalls(p,s){
 for(const side of [-1,1]){
  if(s.width>5)gallery(p,s,side)
  else sideWall(p,s,side)
 }
 const oak=finish('timber','#765032')
 // Continue the cornice above the shelves and across to the entrance.
 for(const side of [-1,1]){
  const left=side*(s.width*.5-.235)
  box(p,.135,.15,s.depth-.247,left,3.61,-s.depth*.5,oak)
  box(p,.149,.022,s.depth-.239,left,3.546,-s.depth*.5,brass())
 }
 for(const z of [-s.depth+.23,-.239])box(p,s.width-.29,.16,.126,0,3.611,z,oak)
}
