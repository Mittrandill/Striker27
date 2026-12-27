import {PI,T,box,cyl,canvasMat,ell,mesh,beam,flat,finish,poster,group,random,scene} from './engine.js'
import {byId} from './cast-list.js'
import {coffees} from './drinks.js'
import {cash} from './data.js'
import {sceneChoice} from './encounters.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'
import {clad} from './house-fabric.js'

const milk='#ffedc4',bottle='#123a36',leaf='#38786a',red='#b53f2a',gold='#efa943',ink='#192d34'
const bronze=()=>finish('bronze','#dbaa68')
const wood=()=>finish('walnut','#e3ad79')
const glaze=()=>finish('enamel',bottle)
function lettering(g){
 const shape=(tint,...v)=>{
  g.fillStyle=tint;g.beginPath()
  for(let j=0;j<v.length;j+=2)g.lineTo(v[j],v[j+1])
  g.closePath();g.fill()
 }
 const oval=(tint,x,y,a,b=a)=>{
  g.fillStyle=tint;g.beginPath();g.ellipse(x,y,a,b,0,0,PI*2);g.fill()
 }
 const line=(tint,w,...pts)=>{
  g.beginPath();g.strokeStyle=tint;g.lineWidth=w
  for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
  g.stroke()
 }
 const text=(s,size,color,x,y,width,type='bold',font='Georgia')=>{
  g.fillStyle=color;g.textAlign='center';g.font=type+' '+size+'px '+font;g.fillText(s,x,y,width)
 }
 const rect=(tint,x,y,w,h)=>{g.fillStyle=tint;g.fillRect(x,y,w,h)}
 const paper=(w,h)=>{
  for(let j=0;j<9405;j++)rect(j%2?'#5a181419':'#f8cc8d23',random(j+35)*w,random(j+1364)*h,1+j%4,1+(j%2))
 }
 return {shape,oval,line,text,rect,paper}
}
// Kıyı's west wall changes from a house poster to the first play by the
// Northhaven midfielder. His answer determines how the byline is printed.
function play(g,answer){
 const {shape,oval,line,text,rect,paper}=lettering(g)
 const premiere=answer!=null
 const back=premiere?ink:bottle,cup=premiere?milk:gold
 rect(milk,0,0,640,856)
 rect(back,19,19,602,818)
 if(premiere){
  shape('#d34d35',19,19,186,19,121,73,61,258,19,367)
  shape('#d34d35',621,19,454,19,528,79,579,258,621,367)
  for(let j=0;j<6;j++)line('#75232b',7,32+j*22,19,23+j*7,234-j*24)
  for(let j=0;j<6;j++)line('#75232b',7,608-j*22,19,617-j*7,234-j*24)
 }
 text(premiere?'BİR PERDELİK OYUN':'A S T E R    •    1 9 8 7',27,gold,320,92,353,'bold','Arial')
 text(premiere?'SON DÜDÜK':'MIRA',premiere?83:118,milk,320,209,497)
 oval(premiere?red:'#558276',319,428,182)
 if(!premiere){
  oval('#ffe3a1',319,381,123)
  for(let i=0;i<12;i++)rect(leaf,116,398+i*21,406,14)
 }else{
  for(let i=0;i<6;i++){
   const h=107+i*11
   line(milk,3,161,366+i*12,254,352+i*12,355,366+i*12,467,344+i*h*.108)
  }
  for(let i=0;i<4;i++)line(milk,9,218+i*52,321,233+i*52,433)
 }
 oval(ink,320,555,205,48)
 oval(milk,319,542,201,31);oval(back,321,537,173,19)
 oval(cup,449,458,77,61);oval(back,454,458,48,39)
 shape(cup,169,417,444,417,418,509,378,539,236,539,194,509)
 oval(cup,307,416,139,24);oval('#653824',307,417,122,14)
 text(premiere?'Y A Z A N':'K A H V E',premiere?29:69,milk,320,684,472)
 text(premiere?(answer?'Masa 7':byId.get(62).name):'İlk vapurdan önce',premiere?65:42,gold,320,771,548,'italic bold')
 paper(640,856)
}
function menu(g){
 const {text,line,rect,oval,paper}=lettering(g)
 rect(bottle,0,0,640,856)
 for(const n of [10,19]){g.strokeStyle='#c19352';g.lineWidth=3;g.strokeRect(n,n,640-2*n,856-2*n)}
 text('CAFÉ MIRA',69,milk,320,131,542)
 text('E S P R E S S O    B A R',25,gold,320,187,511)
 for(const [i,v] of coffees.entries()){
  const y=273+i*139
  text(v.name,46,milk,230,y,348)
  text(cash(v.price),46,gold,495,y,164)
  text(v.label,30,milk,233,y+43,345,'italic')
  line('#996f43',2,71,y+79,572,y+79)
 }
 for(let i=0;i<3;i++){
  g.save();g.translate(279+40*i,710);g.rotate(-.52)
  oval(gold,0,0,13,19);line(bottle,3,-2,-22,2,0,-3,21);g.restore()
 }
 text('Beş kahveden sonra bir fincan bizden',32,milk,320,792,549,'italic')
 paper(640,856)
}
function frame(p,x,y,z,wide,tall,m){
 box(p,wide+.123,tall+.123,.073,x,y,z,wood())
 box(p,wide+.064,tall+.064,.074,x,y,z+.014,bronze())
 box(p,wide+.038,tall+.038,.025,x,y,z+.046,glaze())
 poster(p,wide,tall,x,y,z+.061,m)
 for(const s of [-1,1])for(const t of [-1,1])ell(p,.009,.009,.007,x+s*(wide*.5+.028),y+t*(tall*.5+.028),z+.057,bronze(),6)
}
function wallPrint(p,u){
 let context
 const house=canvasMat(640,856,g=>{context=g;play(g)},false)
 frame(p,0,1.994,.083,1.284,1.722,house)
 u.sheets.push([62,(v)=>{play(context,v);house.map.needsUpdate=true}])
}
function lamp(p,x,y){
 const q=group(p,x,y,0),m=bronze()
 cyl(q,.109,.109,.059,0,.14,0,m,16).rotation.x=PI/2
 beam(q,[0,.14,.018],[0,.14,.249],.019,m)
 cyl(q,.026,.039,.142,0,.069,.249,m)
 cyl(q,.053,.123,.091,0,0,.249,glaze(),18)
 cyl(q,.125,.125,.016,0,-.047,.249,m,18)
 ell(q,.089,.114,.089,0,-.087,.249,frosted(),15).castShadow=false
}

function keepsake(g,choice){
 const {oval,text,line,rect,paper}=lettering(g)
 rect('#f5dfb0',0,0,896,420)
 text('B A Y    /    İ L K    S A B A H',33,bottle,448,57,808)
 line(red,3,43,82,849,82)
 oval(gold,691,212,109)
 // A vintage club coach at dawn. The first cup remained at the shop.
 rect(leaf,171,153,584,156)
 rect(red,171,235,584,22);rect(bottle,171,285,584,33)
 for(let i=0;i<9;i++)rect(ink,190+62*i,165,52,64)
 for(const x of [262,646]){oval(ink,x,316,45);oval(milk,x,316,19)}
 text('S    2    7',23,milk,437,282,308,'bold','Arial')
 text(choice==null?'Saat 05.00    /    Takım yola çıkıyor':choice?'İlk vardiyanın hatırası':'Diego’ya    /    İlk deplasman',34,ink,448,397,760,'italic bold')
 paper(896,420)
}
function casework(p){
 const gilt=bronze()
 clad(p,2.358,1.306,.113,0,1.966,.031,wood())
 box(p,2.22,1.228,.099,0,1.967,.073,glaze())
 for(const y of [1.318,2.619]){
  clad(p,2.38,.062,.401,0,y,.205,wood())
  box(p,2.388,.017,.023,0,y,.405,gilt)
 }
 for(const s of [-1,1]){
  box(p,.062,1.301,.384,1.149*s,1.97,.194,wood())
  for(const d of [-1,1])box(p,.012,1.291,.021,s*1.15+.012*d,1.97,.384,gilt)
 }
 box(p,2.014,.021,.057,0,2.579,.309,frosted()).castShadow=false
}
function firstCup(p,u){
 casework(p)
 let back,note
 const image=canvasMat(896,420,g=>{back=g;keepsake(g)},false)
 frame(p,0,2.062,.167,1.576,.739,image)
 const tag=canvasMat(592,178,g=>{note=g},false)
 const set=choice=>{
  keepsake(back,choice)
  image.map.needsUpdate=true
  const {rect,text,line}=lettering(note)
  rect(milk,0,0,592,178)
  text(choice==null?'Son fincan':choice?'İlk kahveyi kendine yap.':'İki elinle tut, Diego.',43,ink,296,79,546,'italic bold')
  line('#ae724b',2,37,103,550,103)
  text(byId.get(231).name,33,red,396,151,308,'italic bold')
  tag.map.needsUpdate=true
 }
 set()
 u.sheets.push([231,set])
 const q=group(p,.233,1.351,.322)
 box(q,.634,.182,.019,0,.095,0,finish('paper',milk)).rotation.x=-.191
 poster(q,.598,.18,0,.096,.011,tag).rotation.x=-.191
 const cup=group(p,-.432,1.348,.305)
 const china=finish('enamel','#ffe1b4'),azure=finish('enamel','#25687d')
 cyl(cup,.121,.091,.019,0,.016,0,azure,24)
 cyl(cup,.103,.114,.009,0,.025,0,china,24)
 const profile=[[0,.027],[.053,.027],[.076,.052],[.083,.123],[.084,.153],[.079,.154],[.077,.126],[.056,.054],[0,.048]]
 mesh(cup,new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),32),china,0,0,0)
 for(const y of [.123,.132,.151])mesh(cup,new T.TorusGeometry(.083,.0024,5,28),y===.151?bronze():azure,0,y,0).rotation.x=PI/2
 // A broken ear with only the two small glazed roots left.
 for(const y of [.073,.111])ell(cup,.018,.011,.013,.077,y,.01,china,8)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  ell(cup,.008,.014,.008,.079*Math.sin(a),.091,.079*Math.cos(a),azure,6)
 }
}
function archive(g,choice){
 const {oval,rect,line,text,paper}=lettering(g)
 rect('#172e32',0,0,1024,426)
 text('A S T E R    /    S E S    A R Ş İ V İ',32,gold,512,59,876,'bold','Arial')
 const name=choice==null?'Maç günü':choice?'Kale arkası':'Tünel'
 text(name,77,milk,512,153,909)
 // Three footfalls at the tunnel, or a crowd falling away after full time.
 for(let j=0;j<179;j++){
  const t=j/179
  const peaks=choice===0?Math.exp(-Math.pow(((t+.027)%.275-.052)*24,2))*(t<.796?1:0)
   :choice===1?.179+.801*(1-t)**2:.514+.337*Math.sin(j*.173)
  const x=67+j*5,h=3+(18+38*random(j+6))*peaks
  line(j%5?gold:milk,3,x,249-h,x,249+h)
 }
 line('#81a9a0',3,55,337,963,337)
 text(choice==null?'Saha kayıtları':byId.get(211).name,35,milk,283,393,419,'italic bold')
 text('01  /  01:00',29,gold,834,392,285,'bold','monospace')
 for(const x of [33,991])for(const y of [31,395])oval(gold,x,y,5)
 paper(1024,426)
}
function recorder(p,u){
 casework(p)
 let ctx
 const chart=canvasMat(1024,426,g=>{ctx=g;archive(g)},false)
 chart.emissiveMap=chart.map;chart.emissive.setRGB(.345,.345,.345)
 frame(p,0,2.134,.163,1.814,.755,chart)
 u.sheets.push([211,v=>{archive(ctx,v);chart.map.needsUpdate=true}])
 const m=bronze(),caseMat=finish('enamel',ink),pad=finish('rubber','#16191d')
 const q=group(p,0,1.356,.275)
 box(q,.632,.339,.167,0,.171,0,caseMat,.025)
 box(q,.611,.303,.02,0,.18,.084,m,.013)
 for(const s of [-1,1]){
  const x=s*.139
  cyl(q,.111,.112,.021,x,.207,.101,pad,24).rotation.x=PI/2
  cyl(q,.046,.048,.026,x,.207,.111,m,20).rotation.x=PI/2
  for(let j=0;j<6;j++){
   const k=j*PI/3
   cyl(q,.018,.017,.012,x+.077*Math.sin(k),.207+.077*Math.cos(k),.109,m,8).rotation.x=PI/2
  }
  const r=group(q,s*.647,.005,0)
  box(r,.256,.374,.213,0,.191,0,wood(),.014)
  for(const [h,d] of [[.129,.095],[.291,.041]]){
   cyl(r,d,d,.021,0,h,.107,pad,20).rotation.x=PI/2
   cyl(r,d*.479,d*.621,.026,0,h,.124,caseMat,14).rotation.x=PI/2
  }
  for(let j=-5;j<=5;j++)box(r,.007,.343,.01,j*.019,.19,.137,m)
 }
 for(let i=-3;i<=3;i++)box(q,.052,.027,.037,i*.061,.055,.107,i===-3?red:ink)
}

function lining(p,width){
 const m=bronze(),rail=wood()
 clad(p,width,1.091,.111,0,.568,.019,glaze())
 const count=Math.round(width/.297)
 for(let i=1;i<count;i++)box(p,.028,.943,.037,(i/count-.5)*width,.556,.083,rail)
 for(const y of [.091,1.049,3.319]){
  const upper=y>2
  box(p,width,.094,.144,0,y,.068,rail)
  box(p,width,.023,.029,0,y,.143,m)
  if(upper)box(p,width,.019,.068,0,y+.065,.09,flat('#ffa85d',1.218)).castShadow=false
 }
}
export function coffeeRoom(p,w,wall){
 const u={sheets:[]}
 for(const s of [-1,1]){
  const side=group(p,s*6.73,0,-3.741)
  side.rotation.y=-s*PI/2
  lining(side,7.091)
  for(const z of [-.727,-3.668,-6.906])lamp(side,s*(z+3.741),2.637)
  const forward=group(side,s*1.688,0,0)
  if(s<0)wallPrint(forward,u)
  else frame(forward,0,1.994,.083,1.284,1.722,canvasMat(640,856,menu,false))
  const back=group(side,-s*1.58,0,0)
  if(s<0)firstCup(back,u)
  else recorder(back,u)
  wall(s*6.547,-5.321,.41,2.421)
  // Light under the top plank only reaches this alcove.
  fixedLamp(scene,s*6.369,2.552,-5.321,2.104,1.653,{width:2.036,angle:PI/2,cone:.535,
   clip:s===1?[5.29,6.85,-6.631,-4.056]:[-6.85,-5.29,-6.631,-4.056]})
  for(const z of [-.727,-3.668,-6.906])fixedLamp(scene,6.428*s,2.561,z,2.071,2.925,{width:.203,cone:.32})
  const alcove=group(p,s*5.215,0,-7.23)
  lining(alcove,2.941)
  for(const dx of [-1.17,1.17])lamp(alcove,dx,2.584)
  // A high shelf clears the seated camera at the back of the booth.
  clad(alcove,2.061,.067,.248,0,2.781,.148,wood())
  for(let j=-5;j<=5;j++){
   const x=j*.169,h=.124+random(j+52)*.158
   cyl(alcove,.064,.064,h,x,2.817+h*.5,.142,finish('enamel',[red,milk,bottle][(j+6)%3]),12)
   cyl(alcove,.066,.066,.029,x,2.831+h,.142,bronze(),12)
   box(alcove,.071,.06,.01,x,2.819+h*.5,.207,finish('paper',milk))
  }
 }
 w.coffeeWall=()=>{
  const {c}=w
  if(Math.abs(c.x)>23||c.z>22||c.z< -9)return
  for(const sheet of u.sheets){
   const choice=sceneChoice(c,sheet[0])
   if(choice===sheet[2])continue
   sheet[1](choice);sheet[2]=choice
  }
 }
}
