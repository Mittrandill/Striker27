import {T,PI,group,mesh,cyl,box,poster,canvasMat,finish,random,beam,ell,flat,blob} from './engine.js'
import {catalog,colors,cash} from './data.js'
import {rug} from './interior-details.js'
import {clad} from './house-fabric.js'

const cream='#ffecc8',ink='#1a4142',terra='#c3603f',olive='#637b69',ochre='#e8a849'
const brass=()=>finish('bronze','#c4955d')
const oak=()=>finish('walnut','#eac595')
function workshop(g){
 const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
 const fill=(color,...v)=>{
  g.fillStyle=color;g.beginPath()
  for(let i=0;i<v.length;i+=2)g.lineTo(v[i],v[i+1])
  g.closePath();g.fill()
 }
 const line=(x,y,u,v,r,c)=>{
  g.strokeStyle=c;g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)}
 return {dot,fill,line,rect}
}
// Three cut-paper prints, the same coast at different times of day.
function print(n){
 return canvasMat(476,672,g=>{
  const {dot,fill,line,rect}=workshop(g)
  const sky=[cream,'#a6c7bf',terra][n],sun=[terra,cream,ochre][n],hill=[olive,'#597569','#a04635'][n]
  rect(0,0,476,672,'#f5e9d3')
  g.save();g.beginPath();g.rect(22,22,432,628);g.clip()
  rect(22,22,432,628,sky)
  dot([147,289,266][n],[171,217,261][n],96,sun)
  fill(hill,0,260,114,347,186,370,378,297,476,181,476,583,0,583)
  if(n===1){
   fill(ink,0,344,65,308,193,366,274,353,388,302,476,362,476,450,0,450)
   for(let i=0;i<7;i++){
    const x=21+64*i,y=277+48*Math.sin(i*.84)
    rect(x,y,57,173,i%2?cream:ochre)
    fill(terra,x-4,y,x+27,y-18,x+62,y)
    for(let j=0;j<4;j++)for(let k=0;k<2;k++)rect(x+12+22*k,y+11+j*27,11,16,ink)
   }
  }else{
   for(let i=0;i<4;i++){
    const x=(n?36:289)+i*42,y=24+129*random(i+1)
    g.fillStyle=ink;g.beginPath();g.ellipse(x,261+y*.45,18,151-y*.48,0,0,PI*2);g.fill()
   }
  }
  rect(0,399,476,286,n===1?terra:ink)
  for(let i=0;i<63;i++)rect(random(176+i)*471,406+random(91+i)*243,8+random(i)*52,2+i%4,i%2?'#f7ecbf5e':'#eab56876')
  const u=[128,281,207][n],v=[509,564,523][n],light=n===1?ink:cream
  fill(light,u-88,v,u+86,v,u+52,v+27,u-57,v+27)
  fill(light,u-6,v-170,u-6,v-11,u-79,v-11)
  fill(n===2?ochre:light,u+4,v-122,u+4,v-11,u+66,v-11)
  line(u-42,v+39,u+61,v+39,5,light)
  for(let j=0;j<4;j++){
   const x=132+n*31+j*31,y=81+Math.sin(j*1.52+n)*19
   line(x-9,y-4,x,y+1,3,ink);line(x,y+1,x+8,y-6,3,ink)
  }
  g.restore()
  for(let i=0;i<14779;i++)rect(random(i+537)*476,random(i)*672,1+i%3,1+i%2,i%2?'#331a171c':'#ffe4ae20')
 },false)
}
function ceramics(p,x,y,z,tint,h,w,twig=false){
 const ware=finish('enamel',tint)
 const outline=[[0,0],[.63,.01],[.79,.041],[1,.424],[.97,.571],[.69,.686],[.37,.743],[.311,.943],[.39,.977],[.37,1],[.26,1],[.26,.807],[.08,.382],[0,.381]]
 const lathe=new T.LatheGeometry(outline.map(([r,a])=>new T.Vector2(r*w,a*h)),16)
 mesh(p,lathe,ware,x,y,z)
 cyl(p,.32*w,.32*w,h*.048,x,y+.93*h,z,brass(),16)
 if(!twig)return
 for(let j=-1;j<=1;j++){
  const q=group(p,x,y+.884*h,z)
  q.rotation.z=-.44*j+.07;q.rotation.x=.134*j
  beam(q,[0,0,0],[0,.39,0],.0038,finish('timber','#6a482b'),5)
  for(let i=0;i<6;i++){
   const s=i%2?1:-1
   const leaf=ell(q,.026,.068,.007,.032*s,.14+i*.053,.004,finish('paint',[olive,'#4a755c','#6d8462'][j+1]),7)
   leaf.rotation.set(.28*s,.354*j,-s*.814)
  }
 }
}
function gallery(p){
 for(let i=0;i<3;i++){
  const wall=group(p,-6.598,1.91,-1.41-2.3*i)
  wall.rotation.y=PI/2
  box(wall,1.298,1.79,.093,0,0,0,oak())
  box(wall,1.248,1.74,.052,0,0,.034,brass())
  poster(wall,1.191,1.677,0,0,.062,print(i))
  box(wall,.587,.05,.051,0,1.134,.202,brass(),.009)
  box(wall,.524,.019,.043,0,1.101,.194,flat('#ffdca1',1.46))
  for(const s of [-1,1])box(wall,.02,.028,.214,s*.216,1.134,.08,brass())
 }
 for(const y of [1.911,2.719]){
  clad(p,1.905,.061,.226,3.968,y,-7.082,oak())
  for(const s of [-1,1])box(p,.026,.214,.21,3.968+s*.776,y+.073,-7.067,brass())
 }
 ceramics(p,3.433,1.944,-7.044,terra,.339,.093,true)
 ceramics(p,3.703,1.945,-7.06,cream,.222,.091)
 ceramics(p,4.508,2.75,-7.048,'#488378',.376,.106,true)
 for(const [i,c] of [ink,terra,olive,cream].entries()){
  const x=4.23+i*.095
  box(p,.086,.353-i*.026,.159,x,2.121-i*.013,-7.066,finish('canvas',c),.008)
  box(p,.071,.012,.006,x,2.201-i*.021,-6.986,brass())
 }
 // Record grooves and a thin gold inset on the two bedside units.
 for(const x of [2,5.91]){
  for(const y of [.142,.352]){
   clad(p,.653,.186,.04,x,y,-6.498,oak())
   box(p,.117,.017,.04,x,y,-6.468,brass())
  }
  for(const k of [-1,1])box(p,.019,.418,.018,x+k*.337,.239,-6.476,brass())
  cyl(p,.143,.146,.027,x,.484,-6.781,brass(),18)
 }
}

// The display window television runs an in-world paper panorama.
// Scroll a transparent film across the lit panel using the game clock.
// No second renderer, video download or per-frame canvas upload.
function panorama(p,w){
 const plate=canvasMat(1024,564,g=>{
  const {rect,dot,line,fill}=workshop(g)
  const sky=g.createLinearGradient(0,0,0,564)
  for(const [i,c] of ['#475274','#eb8863','#ffd27b','#ffc28a','#435668'].entries())sky.addColorStop(i/4,c)
  rect(0,0,1024,564,sky)
  dot(727,279,112,'#fff1b6')
  for(let j=0;j<2;j++){
   for(let i=0;i<99;i++){
    const y=321+Math.sin(i*.141+j)*29+Math.cos(i*.046+j*2)*53+j*53+random(i+1)*13
    rect(10.5*i,y,11,450,j?'#264358':'#8c6262')
    if(i%13===0)fill('#344c61',i*10.5-13,y+22,i*10.5-3,y-31,i*10.5+9,y+17)
   }
  }
  rect(0,409,1024,157,'#205262')
  for(let i=0;i<792;i++){
   const x=random(i)*1024,a=Math.abs(x-711)
   rect(x,415+random(i+941)*150,11+random(81+i)*51,1+i%4,a<124*random(i+14)?'#ffc681':'#cbe2c725')
  }
  for(const x of [195,892]){
   rect(x-10,107,22,316,ink);rect(x-21,397,44,27,ink)
   rect(x-10,107,22,5,terra)
  }
  rect(0,297,1024,14,ink)
  let prev=0
  for(let i=-10;i<=42;i++){
   const x=195+i*21.78,d=i-16
   const h=i>=0&&i<=32?259-.564*d*d:116+Math.abs(i<0?i:i-32)*18
   if(prev)line(x-21.78,prev,x,h,5,ink)
   line(x,h,x,297,2,ink);prev=h
  }
  for(let i=0;i<7;i++){
   const x=342+42*i,y=114+24*Math.sin(i*1.11)
   line(x-14,y-9,x,y,4,cream);line(x,y,x+16,y-6,4,cream)
  }
 })
 const ship=canvasMat(1332,156,g=>{
  const {rect,fill}=workshop(g)
  fill(cream,506,106,773,106,736,136,544,136)
  fill('#823745',500,118,763,118,734,137,533,137)
  rect(534,77,208,34,cream);rect(568,46,146,34,cream)
  rect(608,16,29,35,terra);rect(606,12,33,12,ink)
  rect(689,19,5,39,ink);rect(662,21,27,15,terra)
  for(let i=0;i<11;i++)rect(545+i*17,84,12,16,ink)
  for(let i=0;i<8;i++)rect(576+i*17,53,12,13,ink)
  rect(520,102,226,4,ink);rect(571,73,174,4,ink)
  for(let k=0;k<119;k++)rect(478+random(k)*392,135+random(k+8)*19,34*random(k+17)+6,k%3+1,'#f9f1bea8')
 },true,true)
 ship.map.wrapS=T.RepeatWrapping
 ship.map.repeat.x=1024/1332
 ship.forceSinglePass=true
 poster(p,1.841,1.015,-4,1.16,-5.961,plate)
 poster(p,1.841,.281,-4,.786,-5.957,ship)
 w.formFilm=t=>{ship.map.offset.x=(.668+t*.044)%1}
}
function swatches(p,wall){
 wall(1.205,-5.451,.212,2.768)
 // Show the same dye colours as the seven swatches in the home editor.
 const frame=group(p,1.257,1.717,-5.451)
 frame.scale.set(.878,.934,1)
 frame.rotation.y=-PI/2
 const leaf=finish('enamel',ink)
 box(frame,3.127,1.63,.061,0,0,0,oak())
 box(frame,3.041,1.542,.043,0,0,.043,leaf)
 const heading=canvasMat(1248,166,g=>{
  g.font='bold 83px Georgia';g.fillStyle=cream
  g.fillText('FORM  EV',29,114)
  g.font='56px Arial';g.fillText('Kumaş kartelası',719,111)
 },false,true)
 poster(frame,2.803,.373,0,.456,.073,heading)
 for(let j=0;j<colors.length;j++){
  const x=(j-3)*.403
  const mat=finish('canvas',colors[j],1.43,2.17)
  box(frame,.362,.749,.051,x,-.191,.107,mat,.012)
  for(const y of [-.512,.081]){
   box(frame,.324,.003,.003,x,y,.135,brass())
   box(frame,.324,.003,.003,x,y+.009,.135,brass())
  }
  for(const k of [-1,1])cyl(frame,.018,.019,.023,x+.129*k,.129,.14,brass(),8).rotation.x=PI/2
 }
}
function price(p,id,x,y,z,turn=0){
 const [name,w,d,amount]=catalog[id]
 const card=canvasMat(512,274,(g,a,b)=>{
  g.fillStyle='#fff3d6';g.fillRect(0,0,a,b);g.fillStyle=ink;g.fillRect(0,0,a,54)
  g.fillStyle=cream;g.font='bold 29px Georgia';g.fillText('F O R M    H O M E',21,37)
  g.fillStyle=ink;g.font='bold 49px Arial';g.fillText(name,19,122,a-38)
  g.font='28px Arial';g.fillText((w+' × '+d+' m').replaceAll('.',','),20,165)
  g.fillStyle='#a24931';g.font='bold 61px Arial';g.fillText(cash(amount),19,242)
  for(const [j,c] of colors.entries()){
   g.fillStyle=c;g.fillRect(293+29*j,199,23,35)
  }
 },false)
 const q=group(p,x,y,z)
 q.rotation.y=turn
 cyl(q,.127,.139,.024,0,.013,0,brass(),18)
 cyl(q,.016,.023,.646,0,.339,0,brass())
 box(q,.433,.241,.033,0,.689,0,finish('enamel',ink),.014).rotation.x=-.344
 poster(q,.406,.217,0,.696,.018,card).rotation.x=-.344
}
function bindBooks(p){
 // Bright cloth over book spines. A thin gold rule catches the shelf lamp.
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
  const x=-.55+i*.097,y=.08+j*.48,h=.235+random(i*8+j)*.16
  box(p,.078,h,.027,x,y+h*.5,-6.849,finish('canvas',colors[(i+j)%6]))
  for(const dy of [.045,h-.045])box(p,.071,.006,.008,x,y+dy,-6.832,brass())
 }
 for(let j=0;j<4;j++)box(p,1.308,.016,.029,0,.49+.48*j,-6.808,flat('#ffdc99',1.31))
 ceramics(p,.285,2.005,-6.968,'#9f5d43',.273,.123,true)
 ceramics(p,-.131,2.005,-6.933,ink,.196,.084)
}
export function showroom(p,w,wall){
 const sitting=group(p,-3.626,.01,-3.664)
 rug(sitting,4.27,4.08,'#914d39')
 const sleeping=group(p,3.979,.021,-5.207)
 rug(sleeping,3.49,3.68,'#b59368')
 gallery(p)
 panorama(p,w)
 swatches(p,wall)
 bindBooks(p)
 for(const [id,x,z,t] of [
  ['sofa',-2.564,-1.033,.396],['tv',-2.619,-5.863,.276],
  ['bed',5.399,-4.693,-.364],['book',-1.1,-6.686,.272],['light',5.112,-.706,-1.987]
 ]){
  price(p,id,x,.011,z,t)
  wall(x,z,.3,.28,false)
  blob(p,x,.029,z,.658,.617,.423)
 }
}
