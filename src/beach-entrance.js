import {PI,scene,cos,sin,group,box,cyl,beam,ell,batch,finish,canvasMat,poster,quality} from './engine.js'
import {dropLantern,festoon,signLight,frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {board} from './dockside.js'
import {walkway,slatHeight} from './beach-layout.js'
import {sandHeight} from './waves.js'

function lettering(){
 return canvasMat(1280,420,(g,w,h)=>{
  const cream='#ffeece',navy='#123c44',amber='#f9b464',white='#fffdf2',aqua='#71c8b8'
  g.fillStyle=navy;g.fillRect(0,0,w,h)
  for(let i=1;i<6;i++){
   g.fillStyle=i%2?'#42868126':'#011e1f45'
   g.fillRect(0,i*70-2,w,4)
  }
  g.strokeStyle=amber;g.lineWidth=5;g.lineJoin='round'
  g.beginPath();g.roundRect(19,19,w-38,h-38,29);g.stroke()
  g.lineWidth=2;g.strokeStyle=aqua
  g.beginPath();g.roundRect(31,31,w-62,h-62,23);g.stroke()
  for(const x of [47,w-47])for(const y of [47,h-47]){
   g.fillStyle=amber;g.beginPath();g.arc(x,y,6,0,2*PI);g.fill()
  }
  g.save();g.translate(224,210)
  g.fillStyle=amber;g.beginPath();g.arc(0,1,96,PI,2*PI);g.fill()
  for(let i=0;i<19;i++){
   const a=.016+PI*(i+.5)/19,u=-cos(a),v=-sin(a),r=i%2?122:137
   g.strokeStyle=amber;g.lineWidth=6;g.lineCap='round'
   g.beginPath();g.moveTo(107*u,107*v);g.lineTo(r*u,r*v);g.stroke()
  }
  for(let j=0;j<4;j++){
   g.strokeStyle=j%2?aqua:cream;g.lineWidth=11;g.beginPath()
   const span=143-12*j
   for(let k=-span;k<=span;k+=2)g.lineTo(k,22+28*j+8*sin(k*.051+.81*j))
   g.stroke()
  }
  g.restore()
  g.strokeStyle=white;g.lineWidth=4
  for(const [x,y,r] of [[1016,95,38],[1111,77,27],[961,78,21]]){
   g.beginPath();g.moveTo(x-r,y-r*.38);g.quadraticCurveTo(x-r*.12,y-.58*r,x,y)
   g.quadraticCurveTo(x+.33*r,y-.55*r,x+r,y-.412*r);g.stroke()
  }
  g.fillStyle=aqua;g.textAlign='left';g.font='bold 35px Georgia'
  g.fillText('P  O  R  T     A  Z  U  R  E',422,106)
  g.font='bold 138px Georgia'
  g.fillStyle='#031e27';g.fillText('Aster Plajı',419,260,758)
  g.fillStyle=white;g.fillText('Aster Plajı',415,253,758)
  g.fillStyle=amber;g.font='bold 34px Arial'
  g.fillText('Y Ü Z M E      •      K A N O      •      K U M S A L',422,334,764)
 },false)
}

function boardwalk(p){
 const screw=finish('bronze','#997442'),rim=finish('timber','#765035')
 const parts=group(p),planks=group(p)
 for(const [i,{x,z,dx,dz,top}] of walkway.entries()){
  const o=board(planks,x,top-.031,z,.331,.062,2.223,i+16,-PI/2,-Math.atan(dz))
  o.rotation.reorder('ZXY');o.rotation.z=Math.atan(dx)
  for(const s of [-1,1]){
   const u=x+.909*s
   box(parts,.125,.143,.348,u,slatHeight(u,z)-.131,z,rim).rotation.x=-Math.atan(dz)
   for(const side of [-1,1]){
    const v=z+side*.099
    cyl(parts,.013,.014,.011,u,slatHeight(u,v)+.001,v,screw,8).rotation.x=-Math.atan(dz)
   }
  }
 }
 for(const i of [0,7,15])for(const s of [-1,1]){
  const z=walkway[i].z,x=-42.5+s*1.155,h=sandHeight(x,z)+.221
  cyl(parts,.054,.065,.326,x,h-.183,z,rim,12)
  cyl(parts,.064,.062,.038,x,h-.037,z,screw,12)
  cyl(parts,.056,.059,.042,x,h,z,frosted(),12).castShadow=false
  cyl(parts,.03,.061,.028,x,h+.032,z,screw,12)
  fixedLamp(scene,x,h,z,.437,1.87)
 }
 batch(parts);batch(planks)
}

export function beachEntrance(world,parent){
 const pole=finish('timber','#975632'),iron=finish('enamel','#145052')
 const oak=finish('timber','#7b4226'),brass=finish('bronze','#bd8a43'),white=finish('enamel','#fff2cc')
 const x=-44.95,z=16.92,y=2.215
 const p=group(parent),sign=group(p,x,0,z)
 const text=lettering()
 boardwalk(p)
 for(const s of [-1,1]){
  const u=.932*s
  cyl(sign,.069,.083,2.905,u,1.339,0,pole)
  for(const h of [.342,.424,1.641,2.748]){
   cyl(sign,.085,.091,.041,u,h,0,brass,12)
   cyl(sign,.087,.088,.054,u,h+.048,0,iron,12)
  }
  cyl(sign,.034,.101,.079,u,2.852,0,brass,12)
  ell(sign,.069,.08,.069,u,2.932,0,white,9)
  world.wall(x+u,z,.153,.161)
  box(sign,.139,.126,.186,u,1.743,0,oak,.021)
  const tip=1.333*s
  beam(sign,[u,2.781,0],[tip,2.781,0],.023,iron)
  beam(sign,[u,2.604,0],[tip-s*.11,2.781,0],.016,brass)
  beam(sign,[tip,2.781,0],[tip,2.536,0],.011,brass,6)
  dropLantern(sign,tip,2.337,0,.688)
  poster(sign,2.272,.745,0,y,.103*s,text,s<0?PI:0)
  for(const a of [-1,1])for(const b of [-1,1])
   cyl(sign,.014,.014,.022,a*1.053,y+b*.289,.104*s,brass,8).rotation.x=PI/2
  const bracket=group(sign,0,y+.416,.069*s)
  if(s<0)bracket.rotation.y=PI
  signLight(bracket,0,0,0,.108)
  fixedLamp(scene,x,y+.28,z+s*.446,2.841,4.76,{width:1.69,cone:.581})
  batch(bracket)
 }
 box(sign,2.409,.889,.169,0,y,0,oak,.035)
 box(sign,2.355,.829,.187,0,y,0,brass,.025)
 box(sign,2.321,.784,.201,0,y,0,iron,.014)
 for(const r of [-1,1]){
  box(sign,2.511,.067,.231,0,y+.443*r,0,pole,.017)
  for(let i=0;i<4;i++){
   const a=r*1.117
   cyl(sign,.016,.016,.074,a,1.75,.051*r,brass,6).position.x+=-r*i*.054
  }
 }
 batch(sign)
 sign.traverse(o=>o.layers.enable(2))

 // Suspended over the dune garden, with the two strips separated at
 // the central view of the water. No cables over the swimming gate.
 const lights=group(p)
 for(const row of [[-56.847,-51.64,-46.92],[-38.73,-33.686,-28.143]]){
  let previous
  for(const [i,u] of row.entries()){
   const v=16.78+.27*sin(.87*u),h=2.46+.193*(i%2)+.09*cos(2*u)
   cyl(lights,.041,.067,h+.163,u,h*.5-.049,v,pole,10)
   cyl(lights,.063,.065,.071,u,h-.048,v,brass,10)
   cyl(lights,.023,.062,.08,u,h+.033,v,white,8)
   const hook=[u,h-.037,v]
   if(previous)festoon(lights,previous,hook,quality?8:5,.36,quality?.442:.658)
   previous=hook
   world.wall(u,v,.119,.119,false)
  }
 }
 batch(lights)
 lights.traverse(o=>o.layers.enable(2))
 return p
}
