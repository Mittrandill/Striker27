import {glazes,cleanName,radius,windows,contour} from './throwing.js'
import {standPrint,stampSun} from './stand-print.js'
import {glass} from './blue-hour.js'

// Cut-paper views from behind the five shop windows. Both the framed
// edition and the pocket print are drawn from the same saved turning.
const {PI,sin,cos,abs}=Math
const navy='#112f3c',ink='#174350',milk='#fff1cd',paper='#fff0ce',red='#bb4532',blue='#277f83'
const skies={
 bakery:['#253f5b','#e8704e','#ffc87d','#357981'],
 florist:['#56a799','#b4d7b1','#ffcc89','#3b8779'],
 books:['#243958','#53778b','#f3ab71','#325468'],
 sports:['#173853','#496e8e','#dc7963','#20625e'],
 roastery:['#5a4864','#d07362','#ffe69f','#41757b']
}
function tools(g){
 function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function patch(c,points){
  g.fillStyle=c;g.beginPath()
  for(const [x,y] of points)g.lineTo(x,y)
  g.closePath();g.fill()
 }
 function path(c,svg,width=0){
  const p=new Path2D(svg)
  if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke(p)}
  else{g.fillStyle=c;g.fill(p)}
 }
 function dot(c,x,y,r,w=r,tilt=0){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,w,tilt,0,PI*2);g.fill()
 }
 function label(c,font,x,y,line,width,align='left'){
  g.fillStyle=c;g.font=font;g.textAlign=align;g.fillText(line,x,y,width)
 }
 return {rect,dot,patch,path,label}
}
function tooth(g,dim=.95){
 g.save()
 let v=27231
 const value=()=>((v=Math.imul(16807,v)>>>0)%65536)/65536
 for(let j=0;j<13600;j++){
  g.globalAlpha=dim*(.044+.163*value())
  g.fillStyle=j%2?navy:paper
  g.fillRect(value()*960,value()*600,.44+value()*(j%9?2:9),.59+value()*1.828)
 }
 g.restore()
}
function light(g,piece){
 const {rect,dot,path}=tools(g)
 const {hex:color,detail}=glazes[piece.glaze]
 g.save()
 g.translate(168,130)
 rect(navy,-4,-140,8,100)
 path(navy,'M-54 6 Q0 -122 54 6',7)
 dot(navy,0,-54,8)
 const glow=g.createRadialGradient(0,92,4,0,92,202)
 glow.addColorStop(0,'#ffd264bc');glow.addColorStop(1,'#ffc24d00')
 dot(glow,0,92,202)
 const body=new Path2D(),width=t=>radius(piece.r,1-t)*.687
 for(let i=0;i<=48;i++)body.lineTo(width(i/48),i*4.26)
 for(let i=48;i>=0;i--)body.lineTo(-width(i/48),i*4.26)
 body.closePath()
 g.fillStyle=color;g.fill(body)
 g.strokeStyle=navy;g.lineWidth=7;g.stroke(body)
 g.save()
 g.clip(body)
 for(const t of [10,20,184,196]){
  rect(detail,-146,t,292,5)
  rect('#fff4ce6b',-146,t+4,292,2)
 }
 windows(piece,(u,v,a,b,tint,motif)=>{
  const x=(u-.5)*2*PI
  if(abs(x)>1.63)return
  const pane=new Path2D()
  for(let i=0;i<=44;i++){
   const [dx,dy]=contour(motif,i*PI/22)
   const y=1-v-dy*b
   pane.lineTo(sin(x+dx*a*5.7)*width(y),y*204)
  }
  pane.closePath()
  g.strokeStyle=detail;g.lineWidth=6;g.stroke(pane)
  g.fillStyle=glass[tint].hex;g.fill(pane)
  g.strokeStyle=milk;g.lineWidth=1.65;g.stroke(pane)
 })
 const shade=g.createLinearGradient(-84,0,93,0)
 shade.addColorStop(0,'#071725a0');shade.addColorStop(.56,'#925b2500');shade.addColorStop(.87,'#ffe6aa5d')
 rect(shade,-122,-20,244,260)
 g.restore()
 rect(navy,-73,205,146,10)
 dot(navy,0,-2,width(0)+4,8)
 g.restore()
}
function shore(g,id){
 const {rect,dot,patch,path}=tools(g)
 const [a,b,c,d]=skies[id]
 const sky=g.createLinearGradient(0,15,0,317)
 sky.addColorStop(0,a);sky.addColorStop(.75,b);sky.addColorStop(1,c)
 rect(sky,0,0,960,530)
 dot(milk,673,145,id==='books'?49:67)
 for(let i=0;i<57;i++){
  const x=(i*251)%959,y=18+i*79%202
  rect('#fff7cf74',x,y,i%3?2:48+i%23,i%4?2:4)
 }
 path('#805b65','M0 310L0 214Q90 198 175 252C340 206 446 164 606 243Q724 256 816 207L960 155V420Z')
 path(ink,'M0 348V245Q145 217 287 286Q362 249 431 253Q683 297 808 249L960 208V350Z')
 for(let j=0;j<35;j++){
  const x=27*j,y=247+17*sin((j-6)*.28)+18*sin(j*.58)
  if(j%3!==0){
   rect(j%2?c:red,x,y,22,78)
   patch(navy,[[x-4,y],[x+14,y-10],[x+28,y]])
   for(let r=0;r<3;r++)rect(j%5?navy:milk,x+6,y+7+r*16,9,9)
  }else{
   dot(navy,x+10,y+19,9,46)
  }
 }
 rect(d,0,307,960,200)
 for(let j=0;j<141;j++){
  const x=j*257%971,y=313+j*53%167
  rect(abs(x-649)<88?'#ffdc97bc':j%2?'#fff1d351':ink,x,y,9+j*3%57,2+j%3)
 }
 // Ferry in profile, with a pale wake to starboard.
 const ship=()=>{
  g.save();g.translate(id==='books'?190:222,id==='florist'?294:280)
  rect(navy,117,-36,24,43)
  rect(red,117,-29,24,23)
  rect(milk,61,0,143,25)
  rect(milk,23,21,215,23)
  rect(navy,54,-4,155,6)
  rect(navy,15,19,229,6)
  rect(navy,196,-52,4,72)
  patch(red,[[200,-52],[230,-41],[200,-32]])
  for(let j=0;j<13;j++){
   if(j>1&&j<10)rect(navy,36+j*15,4,10,11)
   rect(navy,33+j*15,29,10,9)
  }
  patch(navy,[[0,44],[269,44],[241,73],[34,73]])
  rect('#fff2d7',-53,72,310,5)
  g.restore()
 }
 if(id!=='sports')ship()
 for(const [x,y,k] of [[352,82,.8],[456,137,.49],[803,63,.91],[518,101,.76]]){
  g.save();g.translate(x,y);g.scale(k,k)
  path(milk,'M-38 -13 Q-12 -19 0 0 Q20 -18 43 -11',5)
  g.restore()
 }
}
function stillLife(g,id){
 const {rect,dot,path}=tools(g)
 rect(navy,0,431,960,100)
 rect('#bb6743',0,438,960,97)
 rect('#e69750',0,445,960,6)
 rect('#753c38',0,486,960,23)
 if(id==='bakery'){
  dot(navy,680,437,231,38)
  dot(milk,680,427,217,37)
  for(let i=0;i<3;i++){
   g.save()
   g.translate(576+i*110,372-28*(i%2))
   g.rotate(.14-.24*(i%2))
   dot('#853c2d',0,0,99,83);dot('#ed9c48',2,-5,93,70)
   for(let j=-1;j<=1;j++){
    g.save();g.translate(j*37,-18+j*3)
    dot('#ffdd8b',0,0,13,43,.54);dot('#bf5e32',-5,-5,6,38,.54);g.restore()
   }
   for(let k=0;k<13;k++)dot(milk,65*sin(k*21),22+13*cos(k*7),2,4,k)
   g.restore()
  }
  for(const x of [604,758,680]){
   g.save();g.translate(x,249)
   path('#ffe9beae','M0 0 Q-29 -24 -4 -49 Q18 -62 -3 -88',5);g.restore()
  }
 }else if(id==='florist'){
  for(let i=0;i<11;i++){
   const x=680+180*sin(i*7),y=147+94*cos(i*4.211)
   path(ink,'M675 389L'+x+' '+y,8)
   dot(i%2?blue:ink,(x+680)/2,248+37*cos(i*4.211),27,71,sin(i*7)*1.34)
   g.save();g.translate(x,y)
   for(let j=0;j<6;j++){
    g.rotate(PI/3);dot([red,milk,'#e8983c','#ec7558'][i%4],0,28,16,21)
   }
   dot(navy,0,0,13);dot('#ffd071',0,0,8)
   g.restore()
  }
  dot(navy,682,446,141,18)
  path('#17626c','M597 308H766Q756 321 775 352Q798 404 747 447H610Q560 402 589 354Q607 329 597 308Z')
  rect(milk,593,303,176,17)
  for(let k=0;k<6;k++)dot(milk,607+k*28,378,11,23,.64)
 }else if(id==='books'){
  dot(navy,678,454,246,18)
  for(let j=0;j<5;j++){
   g.save();g.translate(528+(j%3-1)*36,425-j*36)
   const cloth=[red,'#21686d','#c47b3e',navy,'#994533'][j]
   rect(cloth,0,0,306,37);rect(milk,6,6,273,25)
   rect('#bf9060',6,19,270,2);rect('#bf9060',6,26,270,2)
   rect('#ffc676',287,4,8,30)
   if(j===2)path(red,'M119 29H151V111L135 98L119 111Z')
   g.restore()
  }
  path(milk,'M502 280L476 217Q548 197 636 248Q717 198 827 226L807 285Q717 265 633 298Q557 265 502 280Z')
  path('#b37750','M474 217Q548 197 636 248V296Q704 262 808 284',4)
  for(let i=0;i<3;i++)path('#b47854','M502 '+(225+i*12)+'l89 14',2)
 }else if(id==='sports'){
  rect('#397660',0,315,960,121)
  path(milk,'M0 389H534L501 334H247M365 420L902 418',5)
  for(let i=0;i<11;i++)rect('#f5f3d876',373+i*22,205,2,140)
  for(let i=0;i<7;i++)rect('#f5f3d876',373,205+i*21,225,2)
  path(milk,'M366 355V200H646V355',12)
  g.save();g.translate(711,328);g.rotate(-.211)
  dot(navy,-31,125,187,24);dot(milk,0,0,135)
  path(navy,'M-39 -15L0 -46L44 -14L28 36H-27ZM-48 -124L-25 -92H29L51 -123Q-2 -147 -48 -124M-135 -30L-104 -50L-78 -8L-107 28L-134 14ZM135 -25L101 -47L79 -4L107 35L134 20ZM-96 94L-83 61L-37 82L-37 130ZM90 98L85 60L37 82L37 130Z')
  path(navy,'M-111 23L-83 72M-45 106L0 95L47 105M82 66L107 27M108 -39L28 -115M0 -34V-107M-29 -110L-122 -46M-88 -7L-28 -17M34 -13L104 -2M-65 86L-21 22M19 24L55 89',5)
  g.restore()
 }else{
  for(let j=0;j<4;j++){
   g.save();g.translate(393+136*j,270)
   rect(navy,0,0,127,55)
   rect(red,-3,0,132,8)
   for(let i=0;i<5;i++)rect(milk,9+i*23,14,16,18)
   for(const x of [20,101])dot(navy,x,55,10)
   g.restore()
  }
  rect(navy,397,328,569,10)
  dot(navy,681,444,182,28);dot(milk,690,432,179,24)
  dot(milk,809,364,54,48);dot(navy,809,362,38,28)
  path(milk,'M548 296H799Q795 414 722 435H621Q550 403 548 296Z')
  dot(milk,674,295,126,26);dot('#582f2d',674,295,111,18)
  dot('#c36b3c',677,295,91,12);dot('#713c2b',658,296,62,10)
  path(red,'M558 345H790L782 365H564Z')
  path('#fff3d7','M659 253C593 202 748 192 669 121M708 242C673 219 760 188 713 155',8)
 }
}
export function drawPrint(g,c,card){
 const {rect,label}=tools(g)
 const {piece,order}=card
 g.save()
 g.lineCap=g.lineJoin='round'
 rect(paper,0,0,960,600)
 if(card.visit){
  standPrint(g,card,tools(g))
  tooth(g);g.restore()
  return
 }
 g.save()
 g.beginPath();g.rect(23,23,914,463);g.clip()
 shore(g,order.id)
 light(g,piece)
 stillLife(g,order.id)
 g.restore()
 label(navy,'bold 49px Georgia',32,554,order.shop.name,414)
 label(red,'bold 18px Arial',925,522,'B E B E K      /      M A V İ   S A A T',400,'right')
 label(ink,'italic 29px Georgia',925,562,cleanName(piece.name)+'    •    '+cleanName(c.name),459,'right')
 tooth(g)
 g.restore()
}
export function drawNote(g,c,card){
 const {rect,dot,path,label}=tools(g)
 g.save()
 const {order:o,arrival,visit}=card
 rect('#fff1d5',0,0,960,600)
 // Printed frame and a perforated miniature repeat the same colours as
 // the storefront. Ink on the cancellation bleeds onto the paper.
 for(let i=-1;i<20;i++){
  for(const y of [9,581])rect(i%2?blue:red,47*i,y,31,10)
 }
 rect('#be9974',633,61,2,466)
 g.save();g.translate(740,49);g.rotate(.071)
 rect(milk,0,0,148,164)
 const seal=visit?navy:o.shop.color
 rect(seal,9,8,130,148)
 for(let i=0;i<12;i++)for(const x of [0,148])dot('#ecdabe',x,i*15,4)
 for(let i=0;i<11;i++)for(const y of [0,164])dot('#ecdabe',15*i,y,4)
 dot('#ffc66a',76,73,43)
 if(visit)stampSun(g,tools(g))
 else{g.save();g.translate(35,26);g.scale(.24,.24);light(g,card.piece);g.restore()}
 label(milk,'bold 19px Arial',74,143,'KIYI   27',117,'center')
 g.restore()
 g.save();g.translate(732,179);g.rotate(-.319)
 g.globalAlpha=.749
 g.strokeStyle=ink;g.lineWidth=4
 for(const r of [67,76]){
  g.beginPath();g.arc(0,0,r,0,PI*2);g.stroke()
 }
 label(ink,'bold 21px Georgia',0,-21,'BEBEK',106,'center')
 label(ink,'bold 28px Georgia',0,12,(Math.floor(arrival/1440)+1)+'. gün',112,'center')
 label(ink,'bold 18px Arial',0,40,'07.00',93,'center')
 for(const y of [-14,5,24])path(ink,'M61 '+y+'q37 20 73 -1t78 0',3)
 g.restore()
 label(red,'700 20px Arial',49,85,(visit?'K A L E   A R K A S I':'V İ T R İ N   I Ş I K L A R I')+'    /    '+card.title.toLocaleUpperCase('tr'),540)
 label(navy,'italic bold 42px Georgia',48,152,cleanName(visit?.name||c.name).split(' ')[0]+',',536)
 g.font='italic 36px Georgia'
 const lines=[]
 let line=''
 for(const word of card.message.split(' ')){
  if(line&&g.measureText(line+' '+word).width>525){lines.push(line);line=''}
  line+=(line?' ':'')+word
 }
 lines.push(line)
 lines.forEach((text,j)=>{
  rect('#c4baa2',48,223+j*51,536,1)
  label(ink,'italic 36px Georgia',48+2*sin(j),213+51*j,text,531)
 })
 label(red,'italic bold 34px Georgia',576,530,card.sender,477,'right')
 const to=visit?[cleanName(visit.name),'Forma no. '+visit.number,'Bebek']: [cleanName(c.name),c.starter?'Kiremit Sk. 3':'Riva 27', 'Bebek']
 to.forEach((t,i)=>{
  rect('#c4aa8b',680,361+i*64,219,2)
  label(navy,'italic 29px Georgia',683,349+i*64,t,218)
 })
 tooth(g,.566)
 g.restore()
}
