import {T,quality,PI,group,box,cyl,flat,finish,poster,canvasMat,label,blob,random,batch,combineInterior} from './engine.js'
import {fruitStack,peel,balance} from './market-goods.js'
import {clad,flattenShell} from './house-fabric.js'
import {goods} from './shore.js'
import {food,cash} from './data.js'

const green='#115148',ink='#143931',ochre='#e0a953',paper='#ffebc7'
const veg=['tomato','lemon','apple','orange','lime','apple']
const signs={
 apple:[food[9][0],food[9][1]],lemon:[goods.lemon.name,goods.lemon.price],
 tomato:[goods.veg.name,goods.veg.price],orange:['Portakal'],lime:['Misket limonu']
}

function slate(id){
 const [name,cost]=signs[id]
 return canvasMat(486,186,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  g.strokeStyle='#afa37a';g.lineWidth=3;g.setLineDash([11,6]);g.strokeRect(10,10,w-20,h-20)
  g.fillStyle=paper;g.textAlign='center'
  g.font='italic bold 59px Georgia';g.fillText(name,243,cost?77:113,427)
  if(cost){
   g.fillStyle='#ffc273';g.font='bold 61px Arial';g.fillText(cash(cost),243,149,350)
  }
  for(let i=0;i<2200;i++){
   g.fillStyle=i%2?'#ffece42a':'#0736214a'
   g.fillRect(13+458*random(i),13+156*random(i+88),1.91,2.58)
  }
 },false)
}
// Screen-printed landscape for the two end walls. Keep the inks close to
// the shelf paint and the fruit stands. Grain is baked once at load time.
function harvest(s){
 return canvasMat(1992,473,(g,w,h)=>{
  g.fillStyle='#f4d89b';g.fillRect(0,0,w,h)
  const disk=(x,y,a,b,color)=>{
   g.fillStyle=color;g.beginPath();g.ellipse(x,y,a,b,0,0,2*PI);g.fill()
  }
  disk(386,126,88,88,'#ed9b35')
  for(let i=0;i<34;i++){
   const x=random(i)*w,y=48+random(i+333)*123
   disk(x,y,41,5,'#f9e7bc')
  }
  for(let k=0;k<3;k++){
   const color=['#b6b270','#7f9551','#36694d'][k]
   g.fillStyle=color;g.beginPath();g.moveTo(0,h)
   for(let x=0;x<=w+3;x+=3)g.lineTo(x,222+k*56+45*Math.sin(x*.007+1.72*k)+31*Math.cos(x*.011+k))
   g.lineTo(w,h);g.fill()
  }
  for(let i=0;i<21;i++){
   const x=108+random(82+i)*1867,y=252+82*random(i*337)
   g.fillStyle=ink;g.fillRect(x-2,y-63,5,77)
   disk(x,y-64,14,41+48*random(i*4+89),i%3?ink:green)
  }
  for(let k=0;k<3;k++){
   const x=[228,366,1663][k],y=[257,273,242][k]
   g.fillStyle=paper;g.fillRect(x,y,125,82)
   g.fillStyle='#b1542e';g.beginPath();g.moveTo(x-9,y);g.lineTo(x+56,y-45);g.lineTo(x+134,y);g.fill()
   g.fillStyle=green;g.fillRect(x+20,y+18,33,64);g.fillRect(x+73,y+18,27,28)
  }
  for(let i=0;i<15;i++){
   g.fillStyle=i%2?'#d99c47':'#efc56c'
   const y=349+Math.sin(i*.4)*16,x=i*158-440
   g.beginPath();g.moveTo(x,y);g.lineTo(x+169,y-3);g.lineTo(x*1.36+168,h);g.lineTo(x*1.36-62,h);g.fill()
  }
  g.fillStyle=ink;g.fillRect(578,73,833,318)
  g.strokeStyle=ochre;g.lineWidth=5;g.setLineDash([22,7]);g.strokeRect(597,92,795,280)
  g.textAlign='center';g.fillStyle=paper;g.font='bold 106px Georgia';g.fillText('PANORA',996,245,702)
  g.font='bold 45px Arial';g.fillStyle='#edbf74'
  g.fillText(s<0?'BAHÇEDEN  •  MEYVE VE SEBZE':'ÇİFTLİKTEN  •  GÜNLÜK ÜRÜNLER',996,320,695)
  for(let i=0;i<22000;i++){
   g.fillStyle=i%3?'#ffecd533':'#3d1e131f'
   g.fillRect(w*random(i*37),h*random(i*13),1.9,2.6)
  }
 },false)
}

function frieze(q,s){
 const trim=finish('bronze','#d4a76c'),dark=finish('enamel',ink),wood=finish('clapboard','#b7885b')
 clad(q,14.37,2.39,.137,0,2.393,-2.703,wood,true)
 box(q,9.141,2.215,.079,0,2.389,-2.588,dark)
 poster(q,8.944,2.122,0,2.39,-2.544,harvest(s))
 for(const y of [1.241,3.533])box(q,14.43,.052,.143,0,y,-2.597,trim)
 for(let j=-4;j<=4;j++){
  const x=1.417*j,z=-2.167
  box(q,.036,.326,.609,x,3.469,z-.142,dark)
  box(q,.874,.119,.341,x,3.623,z,green)
  box(q,.81,.041,.284,x,3.551,z,flat('#ffdda5',1.919))
 }
 for(const t of [-1,1]){
  const x=t*5.789
  for(let i=-5;i<=5;i++)box(q,.071,2.236,.085,x+.21*i,2.401,-2.592,dark)
  label(q,s<0?'MANAV':'GÜNLÜK',2.268,.618,x,2.549,-2.52,ink,paper)
  box(q,1.798,.04,.054,x,2.107,-2.536,trim)
 }
}
function produce(q,skin,slates,s){
 const board=finish('walnut','#d4975b'),steel=finish('enamel',green)
 const fine=group(q),hulls=group(q)
 const beam=finish('bronze',ochre)
 blob(q,0,.029,0,11.76,3.477,.871)
 box(q,8.047,.216,1.184,0,.132,0,ink)
 clad(q,8.142,.498,1.213,0,.46,0,finish('clapboard','#ae7749'),true)
 for(const t of [-1,1]){
  for(const y of [.224,.525,.669])box(q,8.19,.056,.091,0,y,t*.603,steel)
  for(let j=-3;j<=3;j++)box(q,.089,.614,.073,j*1.37,.439,t*.596,steel)
 }
 for(let i=0;i<6;i++){
  const id=veg[s<0?i:5-i],x=(i-2.5)*1.37,seed=i+(s<0?724:449)
  const crate=group(hulls,x,.815,0)
  const tops=group(fine,x,.815,0)
  crate.rotation.x=tops.rotation.x=.218
  box(crate,1.311,.14,1.323,0,-.061,0,board)
  box(crate,1.275,.051,1.261,0,.03,0,'#432e18')
  for(const t of [-1,1]){
   for(const d of [-1,1])box(crate,.063,.242,.065,t*.626,.079,d*.617,board)
   for(const y of [.044,.136]){
    box(crate,1.328,.074,.043,0,y,t*.648,board)
    box(crate,.044,.074,1.306,t*.642,y,0,board)
   }
  }
  // Leave the two versions as LOD children when batching the crate faces.
  const holder=new T.Object3D()
  crate.add(holder)
  fruitStack(holder,tops,id,seed,skin,7)
  for(const t of [-1,1]){
   box(q,.032,.327,.028,x+t*.179,.765,.697,beam)
   box(q,.064,.068,.047,x+t*.566,.635,.619,beam)
  }
  box(q,.745,.314,.042,x,.878,.711,steel).rotation.x=-.237
  poster(q,.699,.269,x,.885,.734,slates[id]).rotation.x=-.237
 }
 flattenShell(hulls);batch(hulls)
 flattenShell(fine);batch(fine);combineInterior(fine)
 const level=new T.LOD()
 level.addLevel(fine,0);level.addLevel(new T.Group(),quality?8.67:5.28,.11)
 q.add(level)
}
function pendants(q){
 const dark=finish('enamel',green),metal=finish('bronze',ochre)
 for(let j=-2;j<=2;j++){
  const x=j*1.628,y=2.833+(j%2===0?.178:0)
  cyl(q,.014,.014,4.386-y,x,(4.386+y)/2,0,dark,6)
  cyl(q,.061,.074,.171,x,y+.114,0,metal)
  cyl(q,.109,.295,.227,x,y,0,dark,22)
  cyl(q,.297,.307,.03,x,y-.119,0,metal,22)
  cyl(q,.284,.291,.018,x,y-.139,0,flat('#ffe2a1',2.441),22)
 }
}
export function vegetableStands(p){
 const skin=peel(),slates=Object.fromEntries(Object.keys(signs).map(k=>[k,slate(k)]))
 for(const s of [-1,1]){
  const q=group(p,11.87*s,0,.225)
  q.rotation.y=-s*PI/2
  produce(q,skin,slates,s);frieze(q,s);pendants(q)
  batch(q)
 }
 const scale=group(p,-9.8,0,-6.45)
 balance(scale,0,1.345,0)
 cyl(scale,.021,.024,2.038,0,3.417,0,finish('bronze','#dfba77'))
 flattenShell(scale);batch(scale)
}
