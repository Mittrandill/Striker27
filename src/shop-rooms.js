import {T,group,box,beam,cyl,ell,floor,mesh,finish,flat,label,PI,batch} from './engine.js'
import {stoneOven} from './stone-oven.js'
import {coffeeRoom} from './coffee-room.js'
import {showroom} from './showroom.js'
import {printCard} from './window-prints.js'
import {pulseRoom} from './pulse-room.js'
import {clad,flattenShell} from './house-fabric.js'

const coal='#222932',gold='#bb8754',paper='#f2d8b1'
// A barrel opening with a solid spandrel. The collision strips flank its clear span.
function arch(p,x,z,r,start,top,d,plaster,trim){
 const path=new T.Shape()
 path.moveTo(-r,top);path.lineTo(r,top);path.lineTo(r,start)
 path.absarc(0,start,r,0,PI,false);path.closePath()
 mesh(p,new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:false,curveSegments:13}),plaster,x,0,z-d/2)
 mesh(p,new T.TorusGeometry(r,.042,6,28,PI),trim,x,start,z+d/2)
 for(const s of [-1,1])box(p,.083,start,.075,x+s*r,start/2,z+d/2,trim)
}
function panel(p,wall,x,z,w,d,m){
 clad(p,w,3.87,d,x,1.935,z,m)
 wall(x,z,w,d)
}
function ring(p,x,z,r,y){
 const metal=finish('bronze',gold)
 mesh(p,new T.TorusGeometry(r,.043,8,36),metal,x,y,z).rotation.x=PI/2
 mesh(p,new T.TorusGeometry(r,.028,6,36),flat('#ffce91',3),x,y-.036,z).rotation.x=PI/2
 for(let i=0;i<3;i++){
  const a=i*2*PI/3
  beam(p,[x,y+.7,z],[x+r*Math.cos(a),y,z+r*Math.sin(a)],.009,coal)
 }
}
function changingRoom(p,wall,w){
 pulseRoom(p,w,wall)
 for(const y of [.882,2.916]){
  box(p,.122,.082,4.071,-6.686,y,-2.647,coal)
  box(p,.022,.019,4.041,-6.617,y,-2.647,flat('#bafb62',1.123))
 }
 for(const z of [-.637,-4.657])box(p,.122,2.116,.076,-6.686,1.899,z,coal)
 for(const z of [-1.989,-3.305])box(p,.032,1.978,.017,-6.661,1.899,z,coal)
 const pine=finish('walnut','#ffd4aa'),tile=finish('ceramic','#bdc9cf',1.36,.85)
 const casing=finish('painted','#9eabb5'),light=flat('#cdff6a',1.8)
 floor(p,5.12,2.48,4.15,.023,-6.08,tile)
 panel(p,wall,1.57,-6.09,.16,2.6,casing)
 panel(p,wall,1.84,-4.83,.68,.17,casing)
 panel(p,wall,5.29,-4.83,2.99,.17,casing)
 arch(p,2.99,-4.83,.81,2.02,3.87,.17,casing,coal)
 for(let i=0;i<14;i++)clad(p,.103,3.77,.128,3.97+i*.202,1.89,-4.701,pine,true)
 label(p,'SOYUNMA',1.94,.39,5.24,2.16,-4.602,coal,'#deff8b')
 box(p,4.53,.04,.06,4.17,2.94,-7.21,light)
 for(let i=0;i<9;i++){
  const x=2.005+i*.532
  box(p,.523,2.17,.51,x,1.13,-7.07,i%3?'#224151':'#36606a')
  for(const y of [.23,1.86,1.92,1.98])box(p,.29,.023,.016,x,y,-6.804,coal)
  box(p,.043,.205,.075,x+.164,1.13,-6.79,gold)
 }
 wall(4.14,-7.07,4.85,.56)
 for(let i=0;i<4;i++)clad(p,2.15,.07,.1,5.23,.48,-6.15+.116*i,pine)
 for(const x of [4.4,6.06])box(p,.086,.46,.418,x,.23,-5.99,coal)
 wall(5.23,-5.99,2.17,.46,false)
 for(let j=-6;j<=6;j++)box(p,.011,.004,7.351,j,.012,-3.713,coal)
 for(let j=1;j<=7;j++)box(p,13.68,.004,.013,0,.012,-j,coal)
 // Stretching bay with a sprung floor and wall bars.
 floor(p,5.61,2.36,-3.91,.023,-6.09,finish('floor','#e1bc94',3,1.5))
 for(let i=0;i<3;i++){
  const x=-5.74+i*1.71
  for(const s of [-1,1])clad(p,.08,2.53,.124,x+s*.55,1.32,-7.17,pine)
  for(let j=0;j<10;j++)cyl(p,.026,.026,1.09,x,.32+j*.235,-7.1,pine,8).rotation.z=PI/2
 }
 for(const z of [-.93,-2.63,-4.33,-6.03]){
  box(p,2.76,.078,.214,0,3.76,z,coal)
  box(p,2.59,.019,.161,0,3.712,z,flat('#eaffff',3))
 }
 for(const s of [-1,1]){
  box(p,.042,.009,6.56,.97*s,.019,-3.44,light)
  for(let i=0;i<14;i++)box(p,.11,.009,.026,.85*s,.019,-.42-i*.466,light)
 }
}
function bedrooms(p,wall,w){
 showroom(p,w,wall)
 const plaster=finish('limewash','#ffe7c8'),timber=finish('walnut','#bb895c')
 panel(p,wall,1.39,-4.86,.18,5.02,plaster)
 panel(p,wall,1.96,-2.37,1.31,.18,plaster)
 panel(p,wall,5.74,-2.37,2.08,.18,plaster)
 arch(p,3.66,-2.37,1.045,1.89,3.87,.18,plaster,timber)
 floor(p,5.24,4.87,4.12,.02,-4.89,finish('floor','#e3b080',3,3))
 for(let i=0;i<23;i++)clad(p,.158,3.312,.12,1.66+i*.22,1.656,-7.29,timber,true)
 for(const x of [2,5.91]){
  clad(p,.74,.45,.61,x,.247,-6.82,timber)
  cyl(p,.042,.042,.38,x,.65,-6.78,gold)
  cyl(p,.154,.225,.31,x,.874,-6.78,flat('#ffd79d',1.43),18)
  wall(x,-6.82,.75,.65,false)
 }
 for(const z of [-1.41,-3.71,-6])clad(p,.128,2.94,1.992,-6.69,1.78,z,finish('lining','#395249'))
 ring(p,4.01,-4.99,1.04,2.98);ring(p,-3.6,-4.52,1.33,3.02)
}
function cafe(p,wall,w){
 coffeeRoom(p,w,wall)
 const oak=finish('walnut','#f4c293'),tile=finish('ceramic','#4f8e80',2.7,1)
 box(p,7.15,2.84,.083,0,1.45,-7.35,tile)
 clad(p,7,.96,.538,0,.48,-7.023,oak)
 wall(0,-7.02,7,.54,false)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const x=s*2.14,y=1.37+j*.59
   clad(p,2.7,.058,.363,x,y,-7.09,oak)
   box(p,2.67,.021,.033,x,y-.031,-6.944,flat('#ffc17d',2))
  }
  clad(p,.14,2.91,3.284,s*3.704,1.455,-5.686,finish('clapboard','#25443b'))
  wall(s*3.704,-5.686,.14,3.284)
  for(let i=0;i<12;i++)clad(p,.21,2.9,.069,3.704*s,1.45,-7.21+i*.269,oak)
  box(p,2.97,1.32,.11,5.21*s,.67,-7.243,tile)
  floor(p,2.98,3.16,5.23*s,.022,-5.64,finish('ceramic','#dab786'))
  ring(p,5.23*s,-5.38,.55,2.735)
 }
}
function gallery(p,wall,w){
 const oak=finish('walnut','#875632'),brass=finish('bronze',gold),plaster=finish('limewash','#faf5e7')
 for(let i=-2;i<=2;i++){
  const x=i*2.61
  box(p,.082,.106,6.9,x,3.697,-3.695,coal)
  for(const z of [-5.91,-1.48]){
   cyl(p,.051,.05,.19,x,3.531,z,brass)
   cyl(p,.114,.115,.25,x,3.392,z,coal).rotation.x=z< -3?.6:-.6
   cyl(p,.093,.093,.018,x,3.286,z+(z< -3?-.074:.074),flat('#ffe1a5',2)).rotation.x=z< -3?.6:-.6
  }
 }
 box(p,13.51,3.83,.096,0,1.916,-7.338,plaster)
 const frame=(q,u,v)=>{
  box(q,u+.3,v+.3,.09,0,0,0,oak)
  box(q,u+.226,v+.226,.061,0,0,.028,paper)
  for(const s of [-1,1])box(q,u+.249,.014,.025,0,s*(v/2+.119),.058,brass)
 }
 // Share the active postcard exhibition with the bookshop.
 const mount=group(p,0,1.98,-7.196)
 frame(mount,2.82,2.372)
 w.galleryPrint=group(p,0,1.98,-7.116)
 w.galleryPrint.userData.near=36
 for(const s of [-1,1]){
  for(let i=0;i<2;i++){
   const q=group(p,s*(3.064+2.248*i),1.984,-7.19)
   frame(q,1.395,1.86)
   printCard(q,i+(s<0?0:2),0,0,.065,1.395,1.86)
   const r=group(p,s*6.652,2,-2.054-3.025*i)
   r.rotation.y=-s*PI/2
   frame(r,1.49,2)
   printCard(r,i+(s<0?4:6),0,0,.065,1.49,2)
  }
  const x=3.61*s
  box(p,3.36,.153,.781,x,.484,-3.492,oak,.041)
  for(const k of [-1,1])box(p,.124,.412,.674,x+1.236*k,.212,-3.492,coal)
  wall(x,-3.492,3.36,.781,false)
 }
 label(p,'L U M E N     /     KIYI KARTPOSTALLARI',2.91,.184,0,.537,-7.164,coal,paper)
}
export function fitOut(w,decor,x,id){
 const p=group(decor,x,0,0)
 const wall=(dx,z,width,depth,tall)=>w.wall(x+dx,z,width,depth,tall)
 ;({gym:changingRoom,store:bedrooms,cafe,gallery})[id](p,wall,w)
 flattenShell(p);batch(p)
}
export function entrance(p,x,id){
 if(id==='cafe')return
 const brass=finish('bronze',gold)
 if(id==='store'){
  for(let i=-8;i<=8;i++){
   const u=i*.31
   clad(p,.121,.185,1.85-.128*Math.abs(u),x+u,2.791,.784,finish('walnut','#d59d62'))
  }
  box(p,5.21,.079,.114,x,2.661,1.435,brass)
 }else if(id==='gym'){
  for(const s of [-1,1]){
   box(p,2.64,.258,1.57,x+s*1.24,2.705,.689,coal).rotation.z=-s*.09
   box(p,2.64,.039,.047,x+s*1.24,2.693,1.481,flat('#c5fe5d',1.56)).rotation.z=-s*.09
  }
 }else{
  const cap=cyl(p,2.93,2.97,.206,x,2.708,.158,finish('lining','#233650'),48)
  cap.scale.z=.61
  const rim=mesh(p,new T.TorusGeometry(2.92,.043,6,42),flat('#ffda89',1.4),x,2.604,.158)
  rim.rotation.x=PI/2;rim.scale.y=.61
 }
}
export function annex(p,s,wall){
 const bakery=s.id==='bakery',sign=bakery?-1:1
 const oak=finish('walnut','#ffce9b'),plaster=finish('limewash','#f5d6aa')
 const x=sign*3.073
 panel(p,wall,2.159*sign,-4.372,.117,2.427,plaster)
 arch(p,x,-3.19,.865,1.962,3.75,.132,plaster,oak)
 floor(p,1.78,2.27,x,.027,-4.369,finish(bakery?'ceramic':'canvas',bakery?'#d7af89':'#a65037'))
 let fire
 if(bakery){
  fire=stoneOven(p,x)
  wall(x,-5.214,1.71,.754)
 }else{
  clad(p,1.674,.81,.46,x,.429,-5.317,oak)
  box(p,1.57,.147,.46,x,.518,-5.073,'#8b4136',.05)
  wall(x,-5.2,1.7,.73,false)
  ring(p,x,-4.44,.47,2.35)
 }
 label(p,bakery?'TAŞ FIRIN':'OKUMA',1.31,.26,x,3.137,-3.102,null,coal)
 return fire
}
