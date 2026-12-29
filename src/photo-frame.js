import {PI,box,poster,group,ell,batch,finish,canvasMat} from './engine.js'
import {studio} from './starter-layout.js'
import {merchants,localPoint} from './shops.js'
import {getRoll,photoData,printAt} from './postcards.js'
import {time} from './data.js'
import {framed} from './keepsakes.js'
import {drawPrint} from './street-print.js'

const ivory='#fff4d9',teal='#143e43',vermillion='#b04c34'
function seascape(g,x,y,w,h){
 g.save()
 g.translate(x,y);g.scale(w/800,h/500)
 g.fillStyle='#f8c68b';g.fillRect(0,0,800,500)
 g.fillStyle='#fff5cf';g.beginPath();g.arc(573,181,101,0,2*PI);g.fill()
 const polygon=(color,pts)=>{
  g.fillStyle=color;g.beginPath()
  for(const [x,y] of pts)g.lineTo(x,y)
  g.closePath();g.fill()
 }
 polygon('#cca06e',[[0,196],[124,248],[272,215],[561,315],[685,245],[800,203],[800,500],[0,500]])
 polygon('#65958a',[[0,223],[174,291],[350,271],[442,313],[754,243],[800,264],[800,500],[0,500]])
 g.fillStyle='#2b686d';g.fillRect(0,341,800,159)
 for(let j=0;j<48;j++){
  g.fillStyle=j%3?ivory:'#8cc4b3';g.globalAlpha=(j%5+2)/7
  const u=j*1787%734
  g.fillRect(u,348+j*59%149,8+53*(j%9)/9,2+j%5)
 }
 g.globalAlpha=1
 polygon(teal,[[130,363],[530,363],[471,411],[172,411]])
 g.fillStyle=vermillion;g.fillRect(310,230,44,69)
 g.fillStyle=teal;g.fillRect(310,223,44,17)
 g.fillStyle=ivory;g.fillRect(179,324,297,39);g.fillRect(208,284,234,42)
 g.fillStyle=teal;g.fillRect(162,319,326,7);g.fillRect(193,279,260,7)
 for(let i=0;i<10;i++){
  g.fillRect(193+i*28,334,16,15)
  if(i&&i<9)g.fillRect(193+i*28,293,16,15)
 }
 g.strokeStyle=teal;g.lineCap='round';g.lineWidth=5
 for(const [x,y] of [[102,90],[196,156],[235,84]]){
  g.beginPath();g.moveTo(x-37,y-13);g.quadraticCurveTo(x-8,y-15,x,y+4)
  g.quadraticCurveTo(x+14,y-17,x+44,y-10);g.stroke()
 }
 g.restore()
}

// Draw into the existing texture so changing prints never needs to reload a
// building or re-batch the street. Ignore slow decodes after a second change.
export function photoFrame(w){
 const home=w.home,tiny=w.c.starter,shop=merchants.find(s=>s.id==='books')
 const [x,z]=home?(tiny?[-studio.x+.009,1.09]:[-6.917,2.734]):localPoint(shop,2.62,.233)
 const q=group(w.static,x,home?1.735:1.568,z)
 q.rotation.y=home?PI/2:shop.angle
 const oak=finish('walnut',home?'#9e6442':'#533324'),gold=finish('bronze','#d3a75b')
 const width=home?1.396:1.858,height=width*.842
 box(q,width+.082,height+.085,.054,0,0,.034,oak)
 for(const s of [-1,1]){
  box(q,width+.1,.036,.048,0,s*(height/2+.026),.076,oak)
  box(q,.036,height+.096,.048,s*(width/2+.034),0,.076,oak)
  box(q,width+.033,.011,.012,0,s*height/2,.08,gold)
  box(q,.011,height,.012,s*width/2,0,.08,gold)
  for(const j of [-1,1])ell(q,.012,.012,.006,s*(width/2+.034),j*(height/2-.024),.101,gold)
 }
 batch(q)
 const mat=canvasMat(1024,862,()=>{})
 const tex=mat.map,g=tex.image.getContext('2d')
 poster(q,width,height,0,0,.069,mat)
 if(w.galleryPrint)poster(w.galleryPrint,2.82,2.372,0,0,0,mat)
 if(!home&&w.town?.courtPrint)poster(w.town.courtPrint,1.319,1.109,0,0,0,mat)
 let current=-1
 function change(){
  const card=home&&framed(w.c)
  const roll=getRoll(w.c),id=card?card.id:home?roll.pin:roll.cover
  if(id===current)return
  current=id
  const print=printAt(w.c,id)
  const text=(color,font,y,text)=>{
   g.fillStyle=color;g.font=font;g.textAlign='center';g.fillText(text,512,y,880)
  }
  g.fillStyle=ivory;g.fillRect(0,0,1024,862)
  if(card){
   text(vermillion,'700 24px Arial',72,card.visit?'K A L E    A R K A S I':'V İ T R İ N    I Ş I K L A R I')
   g.save();g.translate(32,121);drawPrint(g,w.c,card);g.restore()
   g.strokeStyle=teal;g.lineWidth=3;g.strokeRect(52,141,921,469)
   text(teal,'italic 38px Georgia',791,card.title+'      •      '+(Math.floor((card.visit?.at??card.arrival)/1440)+1)+'. gün')
   tex.needsUpdate=true
   return
  }
  text(vermillion,'700 24px Arial',53,home?'A S T E R    /    2 7':'O R B I T    B O O K S')
  text(teal,'bold 67px Georgia',131,home?(print?.name||'Sahilden'):'Kıyı Kartpostalları')
  g.strokeStyle=teal;g.lineWidth=3;g.strokeRect(42,163,940,592)
  seascape(g,48,169,928,580)
  const by=home?print?(1+Math.floor(print.date/1440))+'. gün   •   '+time(print.date):'Bir yaz sabahı':
    print?print.name+'   /   Sofia & '+w.c.name:'Mahalleden üç kare    •    Sofia'
  text(teal,'italic 38px Georgia',821,by)
  tex.needsUpdate=true
  if(!photoData(print?.src))return
  const image=new Image()
  image.onload=()=>{
   if(current!==id)return
   g.drawImage(image,48,169,928,580);tex.needsUpdate=true
  }
  image.src=print.src
 }
 change()
 return change
}
