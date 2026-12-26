import {T,V,PI,group,box,beam,cyl,finish,flat,label,batch,quality,cos,sin,random} from './engine.js'
import {Leaves,GroundFlowers,sage,tree} from './foliage.js'
import {clad} from './house-fabric.js'

const limestone='#e4d2ac',glaze='#28716e',ink='#254945',copper='#c6934c',clay='#af5e39'
const colors=tones=>tones.map(c=>new T.Color(c))
const willow=colors(['#69884d','#9baa65','#71834c','#b3be8f','#587343'])
const rush=colors(['#9d984b','#688343','#ccc682','#668a61'])
const blue=colors(['#49797a','#759a90','#71a18c','#436c5d'])
const stem=new T.Color('#69814a')

// These sections are registered after Town has built its own distance list.
// Hardscape and crowns persist longer than flowers, grasses and small leaves.
function section(w,x,z,reach){
 const q=group(w.town.root,x,0,z),near=group(q)
 const plants=new Leaves(),crowns=new Leaves(),flowers=new GroundFlowers()
 w.town.blocks.push({q,x,z,range:reach})
 w.town.blocks.push({q:near,x,z,range:Math.min(reach,quality===2?45:quality?36:26)})
 return {q,near,plants,flowers,crowns,
  wall:(u,v,a,b,tall=false)=>w.wall(x+u,z+v,a,b,tall),
  hot:(u,v,...args)=>w.hotSpot(x+u,z+v,...args),
  finish(){
   plants.finish(near,false);flowers.draw(near)
   crowns.finish(q);batch(near);batch(q)
  }
 }
}

// Silvery, wind-shaped oleaster. Its fork starts above eye level to keep
// the water in view and the trunk stays within the planting strip.
function oleaster(b,x,z,size,seed){
 const {q,crowns,wall}=b,bark=finish('timber','#79654a')
 const lean=.14*sin(seed),fork=[x+lean,1.82*size,z+.05]
 beam(q,[x,-.15,z],fork,.118*size,bark,9)
 wall(x,z,.37,.37,true)
 const o=V(),d=V()
 for(let j=0;j<8;j++){
  const a=2.4*j+seed,r=size*(1.18-j*.108)
  const cx=fork[0]+r*cos(a),cz=z+r*sin(a),h=size*(2.29+j*.154)
  const elbow=[x+(cx-x)*.61,1.99*size+j*.071,z+.44*(cz-z)]
  beam(q,fork,elbow,.059*size,bark,6)
  beam(q,elbow,[cx,h,cz],.036*size,bark,6)
  for(let k=0;k<(quality?56:30);k++){
   const n=k+j*97+seed,v=n*2.399,f=size*Math.sqrt(random(n))*.865
   o.set(cx+f*cos(v),h+size*(.76*random(n+49)-.329)-.22*f,cz+f*sin(v))
   for(const side of [-1,1]){
    const angle=v+.793*side,len=size*(.21+.16*random(n+side))
    d.set(len*cos(angle),size*(.027+.217*random(n+23)),len*sin(angle))
    crowns.blade(o,d,len*.232,.105*size,willow[(j+k)%5],side*.56)
   }
  }
 }
}

// Sea daffodils and lavender have distinct upright scapes above drifts of
// arching dune grass. The smaller rosettes sit along the limestone edge.
function tuft(b,x,y,z,size,kind,seed){
 const {plants,flowers}=b,o=V(x,y,z),d=V()
 const blades=quality?21:13
 for(let i=0;i<blades;i++){
  const a=seed+i*2.399,t=i/blades,l=size*(.27+.64*t)
  const h=size*(.66+.45*random(seed+i)-.41*t)
  const palette=kind===0?blue:kind===1?sage:rush
  d.set(cos(a)*l,h,sin(a)*l)
  plants.blade(o,d,size*(kind===0?.127:.041),size*(kind===0?.136:.46)*t,palette[i%palette.length],sin(a)*.83)
 }
 if(!kind)return
 for(let j=0;j<(kind===1?5:3);j++){
  const a=seed+2.399*j,h=size*(1.07+.39*random(seed+2*j))
  d.set(.39*size*cos(a),h,.39*size*sin(a))
  plants.blade(o,d,.009,0,stem,a)
  const u=x+d.x,v=z+d.z
  if(kind===1){
   const n=quality?3:2
   for(let i=0;i<n;i++)flowers.add(u,y+h+.035*i,v,.05-i*.006,i?'#ae8ad8':'#724592',.41)
  }else flowers.add(u,y+h,v,.082,kind===2?'#fff5db':'#ecae36',.35)
 }
}

function border(b,x,z,length,width,seed,vertical=false){
 const {q,plants,wall}=b
 const place=(u,v)=>vertical?[x+v,z+u]:[x+u,z+v]
 function stone(l,d,h,u,y,v,m){
  const [cx,cz]=place(u,v)
  box(q,vertical?d:l,h,vertical?l:d,cx,y,cz,m)
 }
 stone(length,width,.205,0,.079,0,finish('stonework','#bfaf89'))
 stone(length+.018,width+.018,.049,0,.176,0,glaze)
 stone(length+.063,width+.063,.072,0,.225,0,finish('concrete',limestone))
 stone(length-.22,width-.2,.033,0,.251,0,finish('stonework','#685340'))
 wall(x,z,vertical?width:length,vertical?length:width)
 const count=Math.round(length/.46)
 for(let j=0;j<count;j++){
  const n=j+seed*37,u=(j-(count-1)*.5)*(length-.51)/count
  const [a,c]=place(u,(width-.44)*.24*sin(n*2.41))
  const h=.41+.18*random(n)
  plants.bush(a,.219,c,.367,h,quality?17:10,n,sage)
  const [dx,dz]=place(u+.046,(width-.46)*.36*(j%2?-1:1))
  tuft(b,dx,.257,dz,.305+.145*random(n+19),(j+seed)%4,n)
 }
}

function seat(b,x,z){
 const {q,wall,hot}=b,wood=finish('timber','#b97941')
 for(const s of [-1,1]){
  const u=x+s*.86
  box(q,.083,.49,.572,u,.235,z,ink)
  box(q,.061,.59,.07,u,.693,z-.236,ink)
  box(q,.081,.096,.589,u,.697,z,ink)
  beam(q,[u,.412,z+.148],[u,.683,z+.23],.032,ink)
 }
 for(let j=-2;j<=2;j++)box(q,2.2,.07,.091,x,.488,z+.105*j,wood)
 for(let j=0;j<3;j++)box(q,2.2,.1,.057,x,.658+.128*j,z-.247,wood)
 wall(x,z,2.2,.592)
 hot(x,z,'parkseat','İğde Parkı · Gölgede dinlen',1.58)
}

function drinkingFountain(b,x,z){
 const {q,wall,hot}=b,marble=finish('concrete','#f0e3cc'),brass=finish('bronze',copper)
 for(const [r,h,y,m] of [[.69,.12,.054,marble],[.572,.125,.163,glaze],[.294,1.12,.754,marble],[.373,.117,1.349,glaze],[.4,.108,1.437,limestone]]){
  cyl(q,r,r,h,x,y,z,m,8).rotation.y=PI/8
 }
 cyl(q,.071,.403,.226,x,1.6,z,brass,8).rotation.y=PI/8
 cyl(q,.043,.057,.236,x,1.773,z,brass)
 for(const s of [-1,1]){
  const v=z+s*.437
  beam(q,[x,1.09,z+s*.216],[x,1.09,v],.039,brass)
  cyl(q,.055,.04,.108,x,1.052,v,brass)
  cyl(q,.011,.016,.483,x,.757,v,flat('#afd9de',.88),6)
  cyl(q,.267,.14,.182,x,.416,v,marble,12)
  cyl(q,.223,.225,.019,x,.515,v,glaze,12)
 }
 wall(x,z,1.21,1.29,true)
 hot(x,z,'spring','İğde Çeşmesi’nden su iç',1.81)
}

function pergola(b,x,z){
 const {q,wall,crowns,flowers}=b,oak=finish('timber','#98603b'),rose=['#f0788a','#eb4367','#ffe3ce']
 for(const s of [-1,1]){
  for(const j of [-1,1]){
   const u=x+s*2.23,v=z+j*1.61
   box(q,.39,.42,.39,u,.203,v,limestone)
   box(q,.166,2.77,.166,u,1.435,v,oak)
   box(q,.229,.112,.235,u,.457,v,glaze)
   wall(u,v,.382,.382,true)
   beam(q,[u,2.1,v],[u-s*.685,2.694,v],.054,oak)
   for(let i=0;i<8;i++){
    const a=i*1.35+s
    crowns.bush(u+sin(a)*.146,.31+i*.307,v+.135*cos(a),.247,.53,11,i+u)
    if(i%2===1)flowers.cluster(u+sin(a)*.197,.65+i*.306,v+.159*cos(a),.189,.129,.144,5,rose[i%3])
   }
  }
  box(q,5.134,.186,.185,x,2.763,z+s*1.61,oak)
  box(q,.16,.151,3.88,x+s*2.23,2.76,z,oak)
 }
 for(let j=-5;j<=5;j++){
  const u=x+j*.47
  box(q,.118,.138,4.08,u,2.916,z,oak)
  for(const s of [-1,1]){
   const v=z+s*(1.65+.146*sin(j))
   crowns.bush(u,2.768,v,.506,.57,quality?29:17,j*41+s)
   flowers.cluster(u,2.914,v+.206*s,.27,.153,.214,quality?9:4,rose[(j+6)%3])
  }
 }
 for(const s of [-1,1]){
  const u=x+1.17*s
  cyl(q,.014,.014,.301,u,2.655,z,ink,6)
  cyl(q,.101,.176,.096,u,2.5,z,ink,8)
  cyl(q,.104,.121,.184,u,2.371,z,flat('#ffdea6',1.38),8)
 }
 seat(b,x,z-.6)
}

// The clear three-metre axis joins the two crossings. The drinking fountain
// has a wider apron, with a route around either side of the stone plinth.
function park(w){
 const b=section(w,130,-8,74),{q}=b
 const paving=finish('plaza','#eddaba')
 const path=(x,z,a,d,y)=>clad(q,a,.022,d,x,y-.011,z,paving)
 path(0,.45,3,25.5,-.003)
 path(1.45,0,24.5,2.76,-.008)
 path(4.7,.2,4.1,4.4,-.005)
 path(9.2,-4.76,5.65,6.94,-.006)
 path(-6,3.12,4.91,6.24,-.006)
 for(const s of [-1,1]){
  for(const [a,d] of [[-6.863,10.874],[7.313,11.774]])box(q,.083,.009,d,s*1.365,.001,a,glaze)
  for(const [x,a] of [[-6.145,9.29],[7.445,11.89]])box(q,a,.008,.082,x,-.001,s*1.253,clay)
 }
 // Blue ceramic wind rose where the two paths meet.
 for(const [r,y,m] of [[1.162,.002,glaze],[1.104,.005,limestone],[.984,.008,glaze]]){
  cyl(q,r,r,.004,0,y,0,m,40)
 }
 for(let j=0;j<8;j++){
  const a=PI*j/4,r=j%2?.34:.465
  box(q,.081,.007,1.78*r,sin(a)*r,.015,cos(a)*r,j%2?copper:limestone).rotation.y=a
 }
 cyl(q,.196,.196,.009,0,.021,0,copper,16)
 drinkingFountain(b,4.7,.2)
 seat(b,-6,4.4)
 pergola(b,9.2,-5.9)
 for(const [x,z,size] of [[-7.87,3.92,1.18],[-6.03,-6.71,1.26],[8.69,5.16,1.09],[3.64,-7.58,.94]]){
  oleaster(b,x,z,size,x+16)
 }
 // Staggered planting leaves open lawn for play and a clear view around turns.
 for(const [x,z,l,d,seed] of [[-5.64,-3.11,6.41,1.48,3],[4,-4.09,2.8,1.19,1],[7.5,8.42,6.28,1.46,4],[-6.11,8.28,4.96,1.32,2]]){
  border(b,x,z,l,d,seed)
 }
 for(const s of [-1,1]){
  const x=2.42*s
  for(const z of [-9.34,9.43]){
   cyl(q,.093,.122,.716,x,.33,z,ink,8)
   cyl(q,.125,.125,.167,x,.754,z,flat('#ffda98',1.32),8)
   cyl(q,.143,.143,.048,x,.856,z,ink,8)
   b.wall(x,z,.26,.26)
  }
 }
 box(q,3.42,.51,.146,-6,.85,8.989,ink)
 label(q,'İ Ğ D E    P A R K I',3.14,.411,-6,.859,9.071,ink,'#ffebbb')
 for(const x of [-7.33,-4.67])box(q,.083,.98,.071,x,.494,8.957,copper)
 b.finish()
}

export function coastGardens(w){
 // The quay street furniture occupies the gaps between these beds.
 for(const [i,x] of [76,91,111,131,148].entries()){
  const b=section(w,x,17.8,62)
  border(b,0,0,5.53,1.57,i)
  oleaster(b,i%2?1.15:-1.16,0,.9+.22*random(x),x)
  b.finish()
 }
 // Keep both pump lanes, market doors and the service apron completely open.
 const market=section(w,82,-14.6,46)
 border(market,-7.75,-.43,4.39,.95,2,true)
 border(market,7.79,-.43,4.39,1.02,3,true)
 border(market,-9.85,3.06,2.73,.96,1,true)
 market.finish()
 const workshop=section(w,113.2,-11.72,49)
 border(workshop,0,0,7.75,1.34,2,true)
 workshop.finish()
 for(const x of [97.4,121.5]){
  const b=section(w,x,-38.8,71)
  tree(b.q,0,0,1.056,'cypress')
  b.wall(0,0,.51,.51,true)
  b.finish()
 }
 park(w)
}
