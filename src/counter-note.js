import {PI,group,box,poster,finish,canvasMat,sin,cos,random} from './engine.js'
import {byId} from './cast-list.js'
import {sceneChoice} from './encounters.js'

// A little drawing in each shopkeeper’s hand. A decision only reaches
// the counter on the day its reply arrives, even after loading a save.
const notes={
 bakery:[
  ['Sabah treni','Kardeşimi bekliyorum.'],
  ['Yarım açma','Büyük parça bana kaldı.'],
  ['İki tepsi','İstasyonda hepsi bitti!']
 ],
 books:[
  ['Vapur bileti','Annemin el yazısı.'],
  ['Aynı sayfa','Arkasında bir durak daha.'],
  ['Seyir defteri','İki saat sis beklemişler.']
 ],
 florist:[
  ['İğde dalı','İki yeni sürgün verdi.'],
  ['Okul bahçesi','Çevresine taş dizmişler.'],
  ['Vapur iskelesi','İlk yolcu kokusunu aldı.']
 ],
 sports:[
  ['Eski krampon','İki numara büyük.'],
  ['Ödünç çift','İlk maçında iki gol!'],
  ['İki renk bağ','Biri babasından kaldı.']
 ],
 roastery:[
  ['Arden treni','Eski ekip geliyor.'],
  ['Bir cezve sade','Vagondaki gibi.'],
  ['Ayrı harmanlar','Edgar kendi fincanını bildi.']
 ],
 pottery:[
  ['İlk kandil','Çatlağında deniz camı.'],
  ['İki imza','Dedemle adımız tavanda.'],
  ['Işığın izi','Eski sundurmayı çizdim.']
 ]
}
const ink='#173f42',red='#a53a27',gold='#db9030',paper='#fff1c8'
function sketch(g,id,n){
 g.save();g.translate(110,135);g.rotate(-.093)
 const fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=c;g.fill()}
 const stroke=(c,r,...p)=>{
  g.beginPath();g.lineWidth=r;g.strokeStyle=c
  for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  g.stroke()
 }
 g.lineCap='round'
 const oval=(x,y,a,b,rot,c)=>{g.beginPath();g.ellipse(x,y,a,b,rot,0,2*PI);g.fillStyle=c;g.fill()}
 dot(0,0,74,n===1?'#dbdab1':n===2?'#f6d883':'#ebc18e')
 if(id==='books'){
  if(n===2){
   fill(ink,-56,-43,112,95);fill(paper,-51,-39,102,85);fill(red,-2,-39,4,85)
   for(let i=-1;i<=1;i+=2)for(let j=-2;j<3;j++)fill(j===1?red:ink,i*26-16,j*13,32,3)
   g.rotate(.28)
   for(let j=-1;j<2;j++)stroke('#5095aa',5,-42,24+j*12,16,18+j*12,43,24+j*12)
  }else{
   g.rotate(n?.212:-.4)
   fill(red,-64,-39,128,78);fill(paper,-58,-33,116,66)
   for(let i=-2;i<=2;i++)dot(34,11*i,3,ink)
   fill(ink,-45,-6,66,14);fill(red,-28,-22,11,17)
   stroke(ink,4,-40,15,-30,18,0,14,13,17)
   if(n===1)for(const u of [-51,18])dot(u,24,11,red)
  }
 }else if(id==='bakery'){
  const bun=(x,y,r)=>{
   dot(x,y,r,red);dot(x,y,r*.87,gold);dot(x,y,r*.414,red);dot(x,y,r*.323,paper)
   for(let i=0;i<16;i++)dot(x+r*.63*sin(i*.394),y+r*.63*cos(i*.394),r*.066,paper)
  }
  if(n===2)for(const side of [-1,1]){
   fill(ink,-65,side*32-29,130,58)
   for(let i=-1;i<=1;i++)bun(i*41,side*32,19)
  }else{
   bun(0,0,55)
   if(n===1)stroke(paper,13,-16,-63,-8,-31,-15,13,11,58)
  }
 }else if(id==='sports'){
  const shoe=(x,y,flip)=>{
   g.save();g.translate(x,y);g.scale(flip,1)
   oval(0,11,54,21,-.083,ink);fill(ink,-51,-20,52,31)
   for(let j=-2;j<3;j++)stroke(n===2&&j>=0?red:paper,5,8+j*10,0,4+j*10,15)
   fill(red,-52,27,103,6);g.restore()
  }
  if(n===1){shoe(-8,-33,1);shoe(6,22,-1)}
  else shoe(0,0,1)
 }else if(id==='florist'){
  stroke(ink,5,-19,53,20,-55)
  for(let j=-2;j<3;j++)for(const d of [-1,1])oval(d*22+j*6,-19*j,23,8,-.62*d,ink)
  if(n===1)for(let j=0;j<6;j++)dot(-42+j*17,49,8,'#8e6c55')
  if(n===2){fill(red,-53,26,106,31);for(let j=0;j<4;j++)fill(gold,-49+26*j,29,20,24)}
 }else if(id==='pottery'){
  oval(0,-1,51,50,0,ink)
  for(const y of [-45,43])fill(red,-42,y,84,11)
  stroke('#5fe4bc',7,-13,-33,-4,-12,-14,7,8,40)
  if(n===1)for(const x of [-38,13])stroke(paper,4,x,8,x+13,-7,x+12,5,x+23,-3)
  if(n===2)stroke(red,7,-65,-21,0,-65,67,-21)
 }else{
  if(n===1){
   fill(red,-46,-14,68,50);fill(ink,-40,-36,58,26)
   stroke(ink,10,14,-23,62,-44)
  }else if(n===2){
   for(let j=0;j<3;j++){dot(36*cos(j*2.1),36*sin(j*2.1),29,[ink,red,paper][j]);dot(36*cos(j*2.1),36*sin(j*2.1),17,'#68341c')}
  }else{
   fill(ink,-57,-29,114,57);fill(red,-62,-36,124,10)
   for(let i=-2;i<=2;i++)fill(paper,i*21-8,-15,15,23)
   for(const x of [-35,35])dot(x,32,12,ink)
  }
 }
 g.restore()
}

export function counterNote(q,shop,owner){
 const id=owner.id
 const note=group(q,shop.width>5?-.518:-.316,1.034,-2.688)
 note.rotation.y=.127
 const metal=finish('bronze','#e8ae5c')
 box(note,.482,.024,.149,0,.013,0,finish('timber','#8f5737'),.009)
 const frame=group(note,0,.159,-.012)
 frame.rotation.x=-.32
 box(frame,.454,.284,.023,0,0,0,finish('enamel',shop.color),.009)
 box(frame,.436,.266,.017,0,0,.014,metal,.006)
 const card=canvasMat(630,365,()=>{},false)
 card.emissiveMap=card.map;card.emissive.setRGB(.161,.134,.082)
 const face=poster(frame,.422,.246,0,0,.024,card)
 face.name='shop-note-'+id
 box(frame,.076,.033,.046,0,.141,.012,metal,.005)
 const g=card.map.image.getContext('2d'),name=byId.get(id).name
 let previous
 return c=>{
  const n=(sceneChoice(c,id)??-1)+1
  if(previous===n)return
  const [title,line]=notes[shop.id][n]
  previous=n
  g.fillStyle=paper;g.fillRect(0,0,630,365)
  for(let i=0;i<1833;i++){
   g.fillStyle=i%2?'#9e704225':'#67381513'
   g.fillRect(random(i+23)*630,random(i+92)*365,1+random(i)*4,1.5)
  }
  sketch(g,shop.id,n)
  g.textAlign='center'
  g.fillStyle=ink;g.font='bold 61px Georgia';g.fillText(title,396,113,386)
  g.fillStyle=red;g.font='bold 38px Georgia';g.fillText(line,392,183,401)
  g.fillStyle=gold;g.fillRect(44,236,542,3)
  g.fillStyle=ink;g.font='italic bold 51px Georgia';g.fillText(name,315,317,493)
  card.map.needsUpdate=true
 }
}
