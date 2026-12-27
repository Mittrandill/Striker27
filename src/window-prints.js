import {T,PI,scene,canvasMat,mesh,random} from './engine.js'

// Original window prints. Eight designs share a single sheet and draw call.
const sheets=new WeakMap()
const ivory='#f8e9bd',navy='#153e47',orange='#c95f32',ochre='#eaa747'
function disk(g,x,y,r,color){
 g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()
}
function polygon(g,color,...xy){
 g.fillStyle=color;g.beginPath()
 for(let i=0;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1])
 g.closePath();g.fill()
}
function type(g,text,y,px,color=ivory,family='Georgia',max=327){
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=color
 g.font='bold '+px+'px '+family
 g.fillText(text,192,y,max)
}
function sea(g){
 g.fillStyle='#e6a857';g.fillRect(0,0,384,512)
 disk(g,265,227,78,ivory)
 polygon(g,'#c66944',0,219,48,226,139,288,236,280,347,221,384,216,384,372,0,372)
 polygon(g,'#8f503a',0,288,49,274,86,282,112,259,166,291,225,286,384,251,384,374,0,374)
 g.fillStyle='#206576';g.fillRect(0,315,384,197)
 for(let i=0;i<142;i++){
  g.fillStyle=i%2?'#62a597':'#12495a'
  g.fillRect(random(i+10)*384,322+random(i+238)*180,11+random(i)*52,2.9)
 }
 polygon(g,ivory,37,325,333,322,307,361,72,361)
 polygon(g,navy,37,325,333,322,317,344,54,344)
 g.fillStyle=ivory;g.fillRect(73,283,240,42);g.fillRect(93,260,185,25)
 g.fillStyle=navy
 for(let i=0;i<11;i++)g.fillRect(82+i*20.5,291,14,16)
 for(let i=0;i<8;i++)g.fillRect(106+i*20.5,264,12,14)
 g.fillRect(63,281,257,6);g.fillRect(83,255,209,6);g.fillRect(155,212,35,46)
 g.fillStyle='#d34929';g.fillRect(155,223,35,20)
 g.fillStyle=navy;g.fillRect(241,189,4,68)
 polygon(g,orange,244,189,277,199,243,210)
 for(const [x,y] of [[92,149],[117,185],[284,143]]){
  g.strokeStyle=navy;g.lineWidth=4;g.beginPath();g.moveTo(x-12,y-4)
  g.quadraticCurveTo(x-6,y-5,x,y+4);g.quadraticCurveTo(x+6,y-6,x+12,y-5);g.stroke()
 }
 type(g,'SON VAPUR',85,55,navy)
 type(g,'O R B I T   •   S A H A F',452,22)
}
function game(g){
 g.fillStyle='#265c50';g.fillRect(0,0,384,512)
 g.strokeStyle='#74a48b';g.lineWidth=5;g.strokeRect(39,116,306,350)
 g.strokeRect(126,116,132,66);g.strokeRect(126,400,132,66)
 g.beginPath();g.arc(192,286,79,0,PI*2);g.stroke()
 g.fillStyle='#74a48b';g.fillRect(39,285,306,6)
 disk(g,192,269,88,ivory)
 for(let n=0;n<6;n++){
  g.save();g.translate(192,269)
  g.rotate((n-1)*2*PI/5)
  if(n)g.translate(0,-73)
  const v=[]
  for(let i=0;i<5;i++)v.push(24*Math.sin(i*2*PI/5),-24*Math.cos(i*2*PI/5))
  polygon(g,navy,...v)
  g.restore()
 }
 type(g,'90. DAKİKA',78,54)
 type(g,'M A Ç   G Ü N Ü',433,23)
}
function citrus(g){
 g.fillStyle=ivory;g.fillRect(0,0,384,512)
 for(const [x,y,a] of [[122,243,-.74],[233,321,.32],[242,178,.71]]){
  g.save();g.translate(x,y);g.rotate(a)
  g.fillStyle='#286851';g.beginPath();g.ellipse(26,-65,44,15,-.4,0,PI*2);g.fill()
  g.fillStyle='#eba629';g.beginPath();g.ellipse(0,0,50,62,.18,0,PI*2);g.fill()
  disk(g,-17,-16,12,'#f6c847')
  g.restore()
 }
 type(g,'Limon Çiçekleri',75,43,navy)
 type(g,'Ö Y K Ü L E R',440,26,orange)
}
function cat(g){
 g.fillStyle='#b3513c';g.fillRect(0,0,384,512)
 disk(g,189,269,127,ochre)
 polygon(g,navy,106,435,104,197,155,239,230,238,282,186,274,435)
 for(const x of [156,221]){
  disk(g,x,282,18,ivory);disk(g,x,282,10,navy)
 }
 for(const s of [-1,1])for(let j=-1;j<=1;j++){
  g.strokeStyle=ivory;g.lineWidth=3;g.beginPath()
  g.moveTo(192+34*s,318+j*5);g.lineTo(192+s*122,310+24*j);g.stroke()
 }
 type(g,'Elm Sokak',85,53)
 type(g,'B İ R   K E D İ   M A S A L I',461,17)
}
function bakery(g,side){
 g.fillStyle=side?'#722f22':'#16494b';g.fillRect(0,0,384,512)
 disk(g,192,264,123,ivory)
 for(let i=0;i<49;i++){
  const a=i*2*PI/49
  disk(g,192+134*Math.cos(a),264+134*Math.sin(a),3,ochre)
 }
 disk(g,192,264,98,'#af4d16')
 disk(g,192,264,87,'#d9862c')
 disk(g,192,264,39,'#9f401a')
 disk(g,192,264,32,ivory)
 for(let i=0;i<84;i++){
  const a=i*2*PI/84,r=45+random(i)*37
  g.save();g.translate(192+r*Math.cos(a),264+r*Math.sin(a));g.rotate(i)
  g.fillStyle=ivory;g.fillRect(-2,-5,4,10);g.restore()
 }
 type(g,side?'Sıcacık açma':'Taş fırından',77,48)
 type(g,side?'A L B A   U S T A':'H E R   S A B A H',449,21)
}
function ticket(g){
 g.fillStyle='#ead8a6';g.fillRect(0,0,384,512)
 g.fillStyle='#9b422e';g.fillRect(26,36,332,93)
 type(g,'ŞEHİR VAPURU',86,41)
 type(g,'TEK GEÇİŞ',189,47,navy)
 type(g,'İSKELE  02',250,31,navy)
 for(let i=0;i<26;i++)disk(g,i*16,305,4,navy)
 g.save();g.rotate(-.05)
 type(g,'Burada tanıştık',393,38,'#464240','cursive')
 g.restore()
 type(g,'0 2 7   4 6 0   3',458,21,orange)
}
function paper(g){
 g.fillStyle='#eed9b5';g.fillRect(0,0,384,512)
 type(g,'GÜNÜN GAZETESİ',54,31,navy)
 g.fillStyle=navy;g.fillRect(21,79,343,5)
 type(g,'Atlas’ta derbi',121,42,'#763333')
 for(let j=0;j<3;j++)for(let n=0;n<33;n++){
  g.fillStyle='#574635'
  g.fillRect(28+j*111,164+n*9,93-random(j*23+n)*15,n%11===0?6:3)
 }
}
function art(){
 if(sheets.has(scene))return sheets.get(scene)
 const m=canvasMat(1536,1024,g=>{
  const painters=[sea,game,citrus,cat,ticket,paper,q=>bakery(q,true),q=>bakery(q,false)]
  painters.forEach((paint,j)=>{
   g.save()
   g.translate(j%4*384,Math.floor(j/4)*512)
   g.beginPath();g.rect(0,0,384,512);g.clip()
   paint(g)
   g.strokeStyle=j===2||j===4?navy:ivory;g.lineWidth=3
   g.strokeRect(15,15,354,482)
   g.restore()
  })
 },false)
 m.emissiveMap=m.map;m.emissive.setRGB(.053,.04,.025)
 m.roughness=.77;m.userData.surface='shop-prints'
 sheets.set(scene,m)
 return m
}

export function printCard(q,index,x,y,z,width,height,turn=0,tilt=0,roll=0){
 const g=new T.PlaneGeometry(width,height)
 const uv=g.getAttribute('uv')
 for(let i=0;i<uv.count;i++){
  const u=.008+uv.getX(i)*.984,v=.006+uv.getY(i)*.988
  uv.setXY(i,(u+index%4)*.25,(v+1-Math.floor(index/4))*.5)
 }
 const p=mesh(q,g,art(),x,y,z,false)
 p.rotation.set(tilt,turn,roll,'YXZ')
 return p
}
