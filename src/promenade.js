import {T,PI,V,group,scene,box,cyl,beam,ell,mesh,blob,batch,combineInterior,finish,quality,random,sin,cos} from './engine.js'
import {promenadePost} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {tree,Leaves,GroundFlowers,sage} from './foliage.js'

// Cast-iron armrests, split legs and a gently curved seat. The centre
// and height match the rest animation, including the east pergolas.
const seats=new WeakMap()
function makeSeat(fine){
 const p=new T.Group()
 const wood=['#934826','#a55529','#8e4323','#a35a32'].map(c=>finish('timber',c))
 const iron=finish('enamel','#1a3536'),brass=finish('bronze','#c19861')
 function tube(x,points,r,m=iron){
  const g=new T.CatmullRomCurve3(points.map(([z,y])=>V(0,y,z)))
  mesh(p,new T.TubeGeometry(g,fine?17:6,r,fine?7:4,false),m,x,0,0)
 }
 for(const s of [-1,1]){
  const x=s*.803
  for(const v of [-.216,.214]){
   box(p,.136,.043,.119,x,.016,v,iron,fine?.009:0)
   beam(p,[x,.039,v],[x,.431,v*.56],.042,iron,6)
   if(fine){
    for(const u of [-.049,.049])cyl(p,.008,.009,.018,x+u,.041,v,brass,6)
    cyl(p,.052,.058,.058,x,.063,v,iron,8)
    cyl(p,.049,.05,.015,x,.099,v*.955,brass,8)
   }
  }
  box(p,.094,.073,.561,x,.435,0,iron)
  tube(x,[[.153,.441],[.211,.542],[.236,.679],[.187,.746],[.016,.758],[-.201,.758],[-.304,.719]],.031)
  tube(x,[[-.113,.427],[-.259,.512],[-.295,.627],[-.342,.901],[-.387,1.063]],.033)
  box(p,.107,.044,.391,x,.779,-.023,wood[2],fine?.018:0).rotation.x=.022
  if(!fine)continue
  tube(x,[[.188,.712],[.101,.618],[.116,.59],[.166,.606]],.014,brass)
  tube(x,[[-.194,.721],[-.091,.615],[-.089,.594],[-.161,.58]],.014,brass)
  const arc=new T.TorusGeometry(.062,.011,6,18)
  mesh(p,arc,brass,x,.598,-.018).rotation.y=PI/2
  cyl(p,.047,.039,.076,x,1.029,-.38,brass,8)
  ell(p,.036,.043,.036,x,1.095,-.39,iron,7)
  beam(p,[x,.431,.203],[x,.184,-.163],.018,iron,6)
  beam(p,[x,.431,-.203],[x,.184,.163],.018,iron,6)
  mesh(p,new T.TorusGeometry(.095,.014,6,20),iron,x,.281,0).rotation.y=PI/2
  cyl(p,.033,.033,.105,x,.293,0,brass,10).rotation.z=PI/2
 }
 for(let i=0;i<6;i++){
  const v=i/5-.5,z=.51*v,h=.509+.063*v*v
  const plank=box(p,2.026,.057,.092,0,h,z,wood[(i+1)%4],fine?.007:0)
  plank.rotation.x=-v*.216
  if(fine)for(const s of [-1,1])cyl(p,.011,.011,.006,s*.803,h+.029,z,brass,7)
 }
 for(let i=0;i<4;i++){
  const y=.636+i*.122,z=-.234-.022*i
  box(p,2.026,.106,.047,0,y,z,wood[i],fine?.008:0).rotation.x=-.168
  if(fine)for(const s of [-1,1])
   cyl(p,.012,.012,.011,s*.803,y,z+.023,brass,8).rotation.x=PI/2
 }
 box(p,1.582,.091,.091,0,.371,-.121,iron)
 if(fine){
  box(p,.326,.081,.016,0,1.001,-.268,brass,.007).rotation.x=-.171
  for(const s of [-1,1]){
   ell(p,.009,.009,.005,s*.145,1.001,-.258,iron,6)
   box(p,.072,.007,.008,s*.077,1.001,-.258,iron)
  }
  mesh(p,new T.TorusGeometry(.023,.005,4,14),iron,0,1.001,-.256)
 }
 batch(p)
 return p.children[0]
}
export function quaySeat(p,x,z){
 if(!seats.has(scene)){
  const seat=makeSeat(true)
  seat.geometry.userData.distant=makeSeat(false).geometry
  seat.geometry.userData.switchDistance=quality?14:9
  seats.set(scene,seat)
 }
 const frame=seats.get(scene).clone()
 p.add(frame);frame.position.set(x,0,z)
 if(z>18)frame.layers.enable(2)
 blob(p,x,.009,z,3.28,1.602,.62)
}

// Colour comes in drifts instead of an identical row of six shrubs.
// Broader leaves sit behind the flowers, dry seed heads line the kerb.
function borderPlants(p,x,z,seed){
 const q=group(p),beds=new Leaves(),flowers=new GroundFlowers()
 const shades=[['#cb3445','#f38b65','#ffefc6'],['#8055aa','#ccc0ff','#fff0d6'],
  ['#eba243','#f2be51','#fff7c8'],['#c42560','#eb7d95','#fae8c1']][seed%4]
 const lime=new T.Color('#8e9e44'),green=new T.Color('#57823f'),ochre=new T.Color('#c69b45')
 const count=quality?27:16
 for(let i=0;i<count;i++){
  const f=i/(count-1),a=x+(f-.5)*4.854,b=z+1.094+.176*sin(i*1.529+seed)
  const h=.318+.258*random(seed*61+i)+.092*sin(i*.485)
  const tint=shades[Math.floor((f*3.74+random(4*i+seed)*.34)%3)]
  beds.bush(a,.042,b,.315,h,quality?22:12,i+seed*13,i%4?sage:undefined)
  flowers.cluster(a,h*.81+.093,b,.187,.131,.176,quality?9:6,tint)
  const n=seed*971+i*89
  for(let j=0;j<12;j++){
   const angle=j*2.398+i
   const y=.227+.447*random(n+j)
   const u=a+sin(angle)*.121,v=b-.26+.123*cos(angle)
   beds.blade(V(u,.047,v),V(.214*sin(angle),y,.238*cos(angle)),.026+.04*random(j+i),y*.21,j%5?green:lime,.441)
   if(j>=3)continue
   const r=.129*random(n-j)
   beds.blade(V(u,.048,v),V(r*sin(angle),y*1.429,r*cos(angle)),.007,.063,ochre)
   beds.blade(V(u+r*sin(angle),y*1.427-.021,v+r*cos(angle)),V(.021*sin(angle),.093,.019*cos(angle)),.025,.017,ochre)
  }
 }
 for(const side of [-1,1]){
  for(let j=0;j<8;j++){
   const a=x+side*(2.276+.083*sin(j+seed)),b=z-.141-j*.153
   beds.bush(a,.061,b,.22,.331+.166*random(j+x),13,j+x)
   if(j%3)flowers.cluster(a,.374,b,.141,.088,.127,7,shades[1])
  }
  // Bed edges stay low by the footpath. Keep a clear gap at the trunk.
  for(let i=0;i<6;i++){
   const a=x+side*(.644+.284*i),b=z-1.289+.146*sin(i)
   beds.bush(a,.057,b,.373,.356+.288*random(seed+i),19,seed+i,sage)
   flowers.cluster(a,.41,b,.164,.133,.184,8,shades[0])
  }
 }
 beds.finish(q,false);flowers.draw(q)
}

function bedEdge(p,x,z,i){
 const stone=finish('stonework','#c1aa80'),rim=finish('concrete','#e0c795')
 const blue=finish('enamel',i%3?'#2e6656':'#375e68')
 const q=group(p)
 box(q,5.49,.092,3.47,x,.027,z,finish('loam','#ae9167',3.18,2.21))
 for(const s of [-1,1]){
  const end=x+s*2.705,side=z+s*1.742
  scene.userData.walkingFloors?.add(x,.219,side,5.47,.211)
  scene.userData.walkingFloors?.add(end,.219,z,.211,3.27)
  box(q,5.456,.187,.154,x,.079,side,stone)
  box(q,.144,.188,3.509,end,.079,z,stone)
  box(q,5.486,.044,.161,x,.107,side,blue)
  box(q,.158,.041,3.543,end,.107,z,blue)
  for(let j=-3;j<=3;j++)
   box(q,.771,.057,.214,x+j*.779,.191,side,rim,.009)
  for(let j=-2;j<=2;j++)
   box(q,.214,.057,.647,end,.191,z+j*.655,rim,.009)
 }
 scene.userData.walkingFloors?.add(x,.073,z,5.468,3.46)
 blob(q,x,.076,z,3.868,3.663,.744)
 for(let j=0;j<11;j++){
  const t=j*2.4+i,r=.484+.611*random(j+x)
  const a=x+r*sin(t),b=z+r*cos(t)
  const size=.021+.042*random(j+281)
  const pebble=ell(q,size*1.531,size*.437,size,a,.081,b,stone,5)
  pebble.rotation.y=j
  pebble.castShadow=false
 }
 batch(q)
}

export function walkGarden(w,p,x,i){
 tree(p,x,18.02,.85+random(i)*.39)
 w.wall(x,18,.56,.56)
 bedEdge(p,x,18,i)
 borderPlants(p,x,18,i+8)
 quaySeat(p,x,21)
 w.wall(x,21,2,.54,false)
 w.hotSpot(x,21,'bench','Bankta dinlen')
}

export function walkwayLamps(w,parent){
 // A lower line of lanterns faces the water. Each post is rooted in a
 // bed, away from the benches, bins and the central strip of mosaic.
 const sections=new Map()
 for(const x of [-61.3,-25.34,-16.34,-7.34,1.66,10.66,19.66,28.66,37.66,46.66,55.66,64.66,74.11,86.92,96.47,107.37,118,128.7,138.31,148.46,155.73]){
  const k=Math.floor(x/27)
  if(!sections.has(k))sections.set(k,group(parent))
  const z=x<70?19.451:19.28
  const p=group(sections.get(k),x,0,z)
  const s=.832
  p.scale.setScalar(s)
  promenadePost(p,0,0,1)
  fixedLamp(scene,x,4.014*s,z+s*1.089,13.96,9.626,{cone:.713})
  w.wall(x,z,.256,.256)
  batch(p)
 }
 for(const group of sections.values()){
  combineInterior(group)
  group.traverse(o=>o.layers.enable(2))
 }
}
