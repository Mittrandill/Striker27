import {PI,random,sin,cos,canvasMat} from './engine.js'

// Screen-printed gouache landscapes for the two shops in the square.
// All the inks share one paper grain, including the foreshore and the train.
const paper='#f7e4ac',amber='#e99843',green='#17454a',orange='#b24e34',blue='#2a6a73'
function shapes(g){
 const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const disk=(c,x,y,w,h=w,a=0)=>{
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,2*PI);g.fill()
 }
 const line=(c,r,...p)=>{
  g.beginPath()
  for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  if(r){g.lineWidth=r;g.strokeStyle=c;g.stroke()}
  else {g.fillStyle=c;g.closePath();g.fill()}
 }
 return {rect,disk,line}
}
function type(g,text,x,y,n,c,f='Georgia',w=970){
 g.font='bold '+n+'px '+f
 g.fillStyle=c;g.textAlign='center';g.fillText(text,x,y,w)
}
function grain(g,w,h){
 for(let i=0;i<w*h*.034;i++){
  const r=1+1.39*random(i+23)
  g.fillStyle=i%2?'#ffe6b437':'#5525151b'
  g.fillRect(w*random(i+3),h*random(i+41),r,r)
 }
}
function terraces(g,book){
 const {disk,rect,line}=shapes(g)
 rect('#e3af59',0,0,1280,512)
 disk('#ffe6ac',book?877:337,151,93)
 for(let j=0;j<3;j++){
  const c=['#d07d45','#a45435','#437065'][j]
  const p=[0,470]
  for(let i=0;i<=72;i++){
   const v=i*18
   p.push(v,123+j*51+32*sin(.014*v+1.9*j)+38*sin(.005*v-j*1.78)+12*random(i+j))
  }
  line(c,0,...p,1300,470)
 }
 for(let i=0;i<123;i++){
  const x=i*11,y=204+28*sin(.013*x)+18*cos(i*.33)+26*random(i+6)
  if(i%7===1){
   disk(green,x,y-7,9,40)
  }else{
   const w=18+17*random(i+17)
   rect(i%4?paper:'#e1a55d',x,y,w,128)
   line(i%5?orange:green,0,x-3,y+2,x+w*.45,y-11,x+w+4,y+2)
   for(let j=0;j<4;j++)rect(blue,x+5,y+6+j*14,5,8)
  }
 }
 if(book){
  rect(blue,0,275,1280,237)
  for(let j=0;j<246;j++)rect(j%4?'#6aa59a':'#edb060',1280*random(j),277+random(j+144)*223,7+31*random(j+7),3)
  // Suspension bridge and the striped beacons on the European bank.
  for(const x of [182,466]){
   rect(green,x-6,92,12,213);rect(paper,x,92,4,213)
   rect(green,x-17,278,34,29)
  }
  for(let j=-1;j<2;j++){
   for(let i=0;i<24;i++){
    const x=182+j*284+i*284/24
    const y=t=>97+83*(1-(t/12-1)**2)
    line(green,4,x,y(i),x+12,y(i+1))
    if(i%2===0)line(green,2,x,y(i),x,197)
   }
  }
  rect(green,0,193,751,11)
  line(green,0,548,325,760,337,1019,330,1135,304,1089,371,627,379)
  line(orange,0,604,367,1095,361,1088,374,624,383)
  rect(paper,630,259,407,75);rect(paper,686,229,283,30)
  rect(green,615,279,444,8);rect(green,673,223,306,6)
  for(let i=0;i<17;i++)rect(green,642+23*i,296,16,19)
  for(let i=0;i<11;i++)rect(blue,702+23*i,236,14,12)
  rect(green,826,163,44,64);rect(orange,826,174,44,26)
  line(green,4,770,227,770,117,1034,224)
  line(orange,0,769,118,716,126,769,141)
  for(const [x,y] of [[994,90],[1056,67],[1104,119],[98,104],[54,134]]){
   g.beginPath();g.moveTo(x-19,y-6);g.quadraticCurveTo(x-9,y-7,x,y+6)
   g.quadraticCurveTo(x+9,y-7,x+18,y-7);g.strokeStyle=green;g.lineWidth=4;g.stroke()
  }
 }else{
  // A flour mill with slatted sails, the morning train, and a wheat field.
  rect('#d38b37',0,279,1280,233)
  const x=391
  line(paper,0,x-30,128,x+30,128,x+52,282,x-57,282)
  line(orange,0,x-46,139,x,76,x+46,139)
  rect(green,x-10,236,20,46)
  for(let j=0;j<4;j++){
   g.save();g.translate(x,155);g.rotate(j*PI/2+.58)
   rect(green,-3,0,6,141);rect(green,-23,43,3,98)
   for(let i=0;i<8;i++)rect(green,-24,43+i*13,25,4)
   g.restore()
  }
  disk(green,x,155,9)
  for(let i=0;i<66;i++){
   const y=254+random(i)*96
   line('#92602d',2,i*21,343,i*21+(-21+random(i)*49),y)
  }
  rect('#533727',0,354,1280,12);rect(green,0,362,1280,20)
  for(let j=0;j<3;j++){
   const x=682+j*234
   rect(green,x,251,227,95)
   rect(orange,x,272,227,64)
   rect(paper,x,283,227,26)
   for(let i=0;i<8;i++)rect(green,x+8+i*27,282,21,25)
   for(const d of [22,42,179,199])disk(green,x+d,344,11)
  }
  rect(green,545,268,128,77);rect(green,612,237,61,66);rect(green,604,230,78,9)
  rect(green,561,232,21,64);rect(orange,555,222,32,12)
  rect(paper,624,247,37,28);rect(orange,546,319,121,7)
  for(let i=0;i<4;i++)disk(green,559+31*i,341,15)
  for(let i=0;i<16;i++)disk('#fff1ce98',582+i*21,209-9*i+sin(i)*8,15+i*2.1,13+i*1.17)
  for(let i=0;i<24;i++){
   const x=i<12?i*19:1066+(i-12)*22
   g.save();g.translate(x,594);g.rotate(-.15+random(i)*.39)
   const y=-156-random(i)*154
   rect(orange,0,y,5,-y)
   for(let k=0;k<6;k++)for(const s of [-1,1])disk(i%2?paper:green,11*s,y+18*k,7,21,s*.575)
   g.restore()
  }
 }
}
export function landscape(book){
 const m=canvasMat(1280,512,(g,w,h)=>{
  terraces(g,book)
  const {rect}=shapes(g)
  rect(book?green:'#863728',237,398,806,102)
  type(g,book?'KAYIP KİTAPLAR İSKELESİ':'SABAH TRENİ',640,460,48,paper,'Georgia',757)
  for(let j=0;j<2;j++){
   g.strokeStyle=j?green:paper;g.lineWidth=j?3:14
   g.strokeRect(10+9*j,10+9*j,w-20-18*j,h-20-18*j)
  }
  grain(g,w,h)
 },false)
 m.emissiveMap=m.map;m.emissive.setRGB(.124,.092,.061)
 return m
}

export function craftTile(id){
 const m=canvasMat(480,612,(g,w,h)=>{
  const {rect,disk,line}=shapes(g)
  rect(paper,0,0,w,h)
  let title,foot
  if(id==='pottery'){
   title='Deniz camı';foot='TERRA   •   1984'
   disk(green,240,309,174)
   for(let i=0;i<12;i++){
    g.save();g.translate(240,309);g.rotate(PI*i/6)
    for(const s of [-1,1])disk(s>0?amber:'#519d9b',13*s,123,8,28,s*.24)
    disk(paper,0,155,5);g.restore()
   }
   disk('#be6a45',240,323,80,87)
   rect('#bc6348',192,207,96,60)
   rect(amber,181,203,118,11);rect(amber,184,392,112,11)
   for(let i=0;i<5;i++)disk(paper,186+27*i,327,11,18,-.23)
   line('#79dfc0',7,226,214,241,265,221,289,252,334,211,392)
  }else if(id==='roastery'){
   title='Platform harmanı';foot='KAVURMA   •   ASTER'
   disk(orange,240,301,174)
   disk(green,236,411,128,25);disk(paper,236,402,135,18)
   disk(paper,318,317,62,55);disk(orange,320,317,47,42)
   disk(paper,216,318,101,85)
   rect(paper,115,293,202,34)
   disk(paper,216,293,101,28);disk('#683a28',216,293,89,19)
   disk('#cb733e',216,293,66,12);disk('#726046',206,293,52,9)
   for(let i=-1;i<=1;i++){
    const x=212+i*39
    g.strokeStyle=paper;g.lineWidth=8;g.beginPath();g.moveTo(x,257)
    g.bezierCurveTo(x+34,225,x-28,211,x+3,175);g.stroke()
   }
  }else if(id==='sports'){
   title='Eldiven tamiri';foot='AXEL   •   VECTOR'
   disk(green,240,299,174)
   g.save();g.translate(243,333);g.rotate(-.22)
   rect(amber,-66,19,132,67);disk(amber,0,-12,87,79)
   for(let i=0;i<4;i++){
    const x=(i-1.5)*42,y=-108-11*sin(i)
    rect(paper,x-18,y,36,79);disk(paper,x,y,18,24)
   }
   disk(amber,-85,-5,31,68,-.61)
   rect(paper,-66,82,132,22)
   for(let i=-3;i<=3;i++)line(orange,4,i*17-2,45,i*17+4,67)
   g.restore()
  }else{
   title='İğde dalı';foot='FLORA   •   ASTER'
   disk('#e7a13d',240,301,174)
   g.save();g.translate(235,323);g.rotate(.42)
   line(green,5,0,-157,0,147)
   for(let i=-3;i<=3;i++)for(const s of [-1,1]){
    disk(i%2?green:'#39704d',59*s,38*i-25+12*s,59-Math.abs(i)*6,14,-.433*s)
    if(i%3===0||i===1)disk(i===-3?orange:paper,s*16,38*i+9,10,17,.458*s)
   }
   g.restore()
  }
  type(g,title,240,84,53,green)
  type(g,foot,240,552,26,orange,'Arial')
  g.lineWidth=5;g.strokeStyle=green;g.strokeRect(14,14,452,584)
  grain(g,w,h)
 },false)
 m.emissiveMap=m.map;m.emissive.setRGB(.128,.103,.062)
 return m
}
