import {T,V,PI,scene,group,box,beam,cyl,ell,finish,label,batch,blob,quality,cos,sin,random} from './engine.js'
import {Leaves,GroundFlowers,sage,tree} from './foliage.js'
import {fixedLamp} from './street-lights.js'
import {quaySeat} from './promenade.js'
import {dropLantern,festoon,frosted,signLight} from './lamp-fittings.js'
import {drinkingFountain} from './park-spring.js'
import {oliveMedallion} from './park-tiles.js'
import {Meadow} from './meadow.js'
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
 blob(q,x,.011,z,3.173*size,3.102*size,.622)
 for(let j=0;j<5;j++){
  const a=seed+2.4*j
  beam(q,[x,.593,z],[x+.193*sin(a),.013,z+.209*cos(a)],.073,bark,6)
 }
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
 const {q,wall,hot}=b
 quaySeat(q,x,z)
 wall(x,z,2.2,.592)
 hot(x,z,'parkseat','Olive Parkı · Gölgede dinlen',1.58)
}

function lawnEdge(b){
 const lawn=new Meadow()
 const n=[670,1570,2280][quality]
 // Clear the two crossing paths, benches and fountain apron. Reuse the
 // meadow wind and frost at a shorter cut throughout the public park.
 for(let i=0;i<n;i++){
  const x=11.894-23.631*random(i+131),z=12.581-24.057*random(i+301)
  if(Math.abs(x)<1.6||Math.abs(z)<1.51)continue
  if(x>6.286&&z<-1.103&&z>-8.32||Math.abs(x+6)<2.57&&z>-.14&&z<6.32)continue
  if(Math.abs(x-4.7)<2.18&&Math.abs(z-.2)<2.29)continue
  const scale=.066+.172*random(i+543)**3
  const flower=i%18?null:i%5?'#fff8cf':'#febd31'
  lawn.grass(x,-.027,z,scale,.062+scale*.397,i,random(i+19),flower)
 }
 lawn.grow(b.near)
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
  cyl(q,.014,.014,.252,u,2.746,z,ink,6)
  dropLantern(q,u,2.419,z,.833)
  fixedLamp(scene,q.position.x+u,2.419,q.position.z+z,4.238,6.417,{cone:.491})
 }
 festoon(q,[x-2.248,2.636,z+1.589],[x+2.248,2.636,z+1.589],9,.229,0)
 fixedLamp(scene,q.position.x+x,2.385,q.position.z+z+1.579,1.917,5.004,{width:4.48,cone:.758})
 seat(b,x,z-.6)
}

// The clear three-metre axis joins the two crossings. The drinking fountain
// has a wider apron, with a route around either side of the stone plinth.
function park(w){
 const b=section(w,130,-8,74),{q}=b
 const paving=finish('setts','#e6ccaa',.289,.289)
 const path=(x,z,a,d,y)=>{
  clad(q,a,.022,d,x,y-.011,z,paving).castShadow=false
  w.floors.add(x+130,y,z-8,a,d)
 }
 path(0,.45,3,25.5,-.003)
 path(1.45,0,24.5,2.76,-.008)
 path(4.7,.2,4.1,4.4,-.005)
 path(9.2,-4.76,5.65,6.94,-.006)
 path(-6,3.12,4.91,6.24,-.006)
 for(const s of [-1,1]){
  for(const [a,d] of [[-6.863,10.874],[7.313,11.774]])box(q,.083,.009,d,s*1.365,.001,a,glaze)
  for(const [x,a] of [[-6.145,9.29],[7.445,11.89]])box(q,a,.008,.082,x,-.001,s*1.253,clay)
 }
 oliveMedallion(q)
 lawnEdge(b)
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
  for(const z of [-9.34,9.43,-2.539,2.771]){
   cyl(q,.093,.122,.716,x,.33,z,ink,8)
   cyl(q,.125,.125,.167,x,.754,z,frosted(),8).castShadow=false
   cyl(q,.143,.143,.048,x,.856,z,ink,8)
   cyl(q,.048,.147,.081,x,.907,z,ink,8)
   cyl(q,.135,.135,.027,x,.657,z,copper,8)
   ell(q,.043,.066,.043,x,.965,z,copper,8)
   for(let j=0;j<4;j++)cyl(q,.016,.015,.18,x+.122*sin(j*PI/2),.756,z+.122*cos(j*PI/2),ink,6)
   fixedLamp(scene,q.position.x+x,.882,q.position.z+z,2.934,4.417,{cone:.383})
   b.wall(x,z,.26,.26)
  }
 }
 box(q,3.42,.51,.146,-6,.85,8.989,ink)
 label(q,'O L I V E    P A R K I',3.14,.411,-6,.859,9.071,ink,'#ffebbb')
 for(const x of [-7.33,-4.67])box(q,.083,.98,.071,x,.494,8.957,copper)
 for(const u of [-7.046,-4.957]){
  signLight(q,u,1.111,9.051,.093)
  fixedLamp(scene,130+u,1.092,1.423,1.336,3.514,{cone:.759})
 }
 const a=-4.363,v=3.799
 cyl(q,.033,.071,2.58,a,1.257,v,ink,10)
 cyl(q,.118,.14,.321,a,.146,v,ink)
 beam(q,[a,2.495,v],[a-.45,2.496,v],.027,copper)
 beam(q,[a,2.105,v],[a-.371,2.479,v],.019,copper)
 dropLantern(q,a-.439,2.231,v,.974)
 b.wall(a,v,.261,.261,true)
 fixedLamp(scene,130+a-.439,2.231,-8+v,5.123,6.23,{cone:.536})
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
