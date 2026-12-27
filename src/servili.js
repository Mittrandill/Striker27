import {T,group,PI,scene,box,cyl,ell,floor,lightString,batch,finish,random,cos,sin,quality} from './engine.js'
import {Leaves,GroundFlowers,tree,sage} from './foliage.js'
import {quaySeat} from './promenade.js'
import {frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {Meadow} from './meadow.js'
import {serviliGate,serviliWall} from './servili-gate.js'
import {wallSpring} from './servili-spring.js'
import {remembrance} from './servili-stones.js'

function alleys(p){
 const cut=finish('stonework','#d4c5ac'),slate=finish('stonework','#605d54')
 const across=finish('plaza','#d5c7a6',10.42,1.061)
 const main=finish('setts','#e5d8c1',1.371,8.612)
 floor(p,4.66,28.1,280,.003,-111.546,main)
 for(const s of [-1,1]){
  const u=280+20.096*s
  floor(p,35.54,3.447,u,-.001,-112,across)
  for(const side of [-1,1])for(const [d,h,m] of [[1.716,.121,cut],[1.509,.029,slate],[1.414,.063,cut]]){
   box(p,35.543,.026,h,u,-.007,-112+side*d,m).castShadow=false
  }
  for(const [z,len] of [[-103.935,12.694],[-119.759,12.043]])for(const [d,h,m] of [[2.293,.183,cut],[2.141,.058,slate],[2.027,.051,cut]]){
   box(p,h,.029,len,280+d*s,-.004,z,m).castShadow=false
  }
  floor(p,3.96,2.026,280+4.28*s,-.005,-102.595,finish('plaza','#d9c7a9',1.139,.62))
  // A narrow uninterrupted gravel aisle runs behind each bank of memorials.
  for(const z of [-103.923,-115.101,-120.251]){
   const wide=z===-103.923?31.464:33.452,x=280+(z===-103.923?21.007:19.011)*s
   floor(p,wide,1.146,x,-.012,z,finish('trail','#eadcbc',10.17,.391))
   for(const side of [-1,1])box(p,wide,.016,.104,x,-.011,z+.582*side,cut).castShadow=false
  }
 }
 // The marble floral compass lies flush at the crossing.
 const x=280,z=-112
 for(const [r,h,mat] of [[1.584,.005,slate],[1.517,.008,cut],[1.451,.011,finish('marble','#e6d8bf')]]){
  cyl(p,r,r,.011,x,h,z,mat,40).castShadow=false
 }
 for(let i=0;i<12;i++){
  const a=i*PI/6
  ell(p,.172,.009,.464,x+.759*sin(a),.018,z+.759*cos(a),i%2?slate:finish('marble','#477667'),8).rotation.y=a
  if(i%2===0)cyl(p,.104,.104,.012,x+1.324*sin(a),.02,z+1.324*cos(a),slate,12)
 }
 cyl(p,.242,.242,.012,x,.021,z,slate,24)
 cyl(p,.19,.19,.015,x,.029,z,cut,24)
}
export function pathBeacon(w,p,x,z){
 const cap=finish('bronze','#ac8652'),metal=finish('enamel','#243d3b')
 for(const [s,h,y,m] of [[.328,.144,.058,cap],[.229,.683,.45,metal],[.268,.056,.805,cap],[.208,.261,.963,frosted()],[.296,.052,1.117,metal]])
  box(p,s,h,s,x,y,z,m)
 for(const a of [-1,1])for(const b of [-1,1])box(p,.027,.282,.027,x+a*.103,.963,z+b*.103,metal)
 cyl(p,.062,.215,.086,x,1.183,z,cap,4).rotation.y=PI/4
 fixedLamp(scene,x,1.013,z,5.892,5.609,{cone:.323})
 w.wall(x,z,.336,.336,false)
}
function flowers(p){
 const c=new T.Color('#778043'),a=new T.Color('#516234')
 const tints=['#75639b','#8c6aaa','#e0d1af','#f5e6cf','#b87a9c']
 const xz=[[3.46,-107.535],[3.56,-117.04],[6.175,-101.88],[3.492,-121.85]]
 for(const s of [-1,1]){
  const leaf=new Leaves(),bud=new GroundFlowers()
  for(const [id,[u,z]] of xz.entries()){
   for(let j=0;j<27;j++){
    const seed=(id+61)*415+j,angle=j*2.399+id,l=Math.sqrt(random(seed))
    const x=280+u*s+.83*cos(angle)*l,v=z+(id===2?.632:1.457)*sin(angle)*l
    for(let k=0;k<7;k++){
     const b=k*2.4+angle
     leaf.blade({x,y:-.02,z:v},{x:.279*cos(b),y:.361+.269*random(k+seed),z:.236*sin(b)},.053,.122,k%2?c:a,.312)
    }
    const h=.463+.267*random(213+seed)
    leaf.blade({x,y:-.012,z:v},{x:.044,y:h,z:.062},.011,.012,c)
    const tone=tints[(id+j%2)%tints.length]
    for(let k=0;k<7;k++)bud.add(x+.044+.036*sin(k*2.399),h-.043-k*.037,v+.062+.032*cos(k*2.399),.045+.018*random(k+seed),tone,.967)
   }
  }
  leaf.finish(p,false);bud.draw(p)
 }
}
function avenues(w,p){
 const stems=new Leaves(),lights=[]
 for(const s of [-1,1]){
  const x=280+s*4
  quaySeat(p,x,-103.08)
  w.wall(x,-103.08,2.109,.735,false)
  w.hotSpot(x,-103.08,'gardenBench','Bankta sessizce dinlen',1.47)
  w.hot.at(-1).restPlace='Cypress'
  for(const z of [-105.444,-109.527,-114.477,-119.312,-123.276]){
   const x=280+2.711*s
   pathBeacon(w,p,x,z);lights.push([x,.962,z])
  }
  for(let j=0;j<5;j++){
   const x=280+s*(6.307+j*7.543)
   for(const z of [-102.015,-123.645]){
    tree(p,x,z,.954+.456*random(3*x+z),'cypress')
    w.wall(x,z,.532,.532)
   }
   for(const z of [-109.478,-114.283]){
    if(j%2===0){
     pathBeacon(w,p,x,z);lights.push([x,.963,z])
    }else{
     const tx=x+s*(z< -112?.534:-.513)
     tree(p,tx,z,.836+.241*random(x*z),'cypress')
     w.wall(tx,z,.53,.53)
    }
   }
  }
  for(const z of [-108.34,-116.718]){
   const u=280+3.671*s
   tree(p,u,z,.673+.148*random(u*z),'olive');w.wall(u,z,.51,.51)
  }
  // Low rosemary on the dry side of the perimeter.
  for(let i=0;i<47;i++){
   const x=280+(5.183+i*.702)*s
   for(const z of [-101.047,-125.199])stems.bush(x,-.028,z,.527,.46+.496*random(x+z),17,i+z,sage)
  }
  for(let j=0;j<31;j++)stems.bush(280+38.214*s,-.031,-101.43-j*.756,.582,.627+.349*random(j),18,j+19,sage)
 }
 lightString(p,lights)
 stems.finish(p,false)
}
function meadow(p){
 const bed=new Meadow(),count=[4328,9260,12890][quality]
 for(let j=0;j<count;j++){
  const n=91+6*j,x=241.368+77.246*random(n),z=-100.422-25.184*random(n+1)
  const u=Math.abs(x-280),v=Math.abs(z+112)
  if(v<1.826||u<2.469||Math.abs(z+103.923)<.683||Math.abs(z+115.101)<.701||Math.abs(z+120.251)<.722||
    u<6.38&&z> -103.593||Math.abs(z+123.99)<1.59&&u<3.58)continue
  const row=Math.min(Math.abs(z+106.4),Math.abs(z+117.71))
  if(row<1.462&&u>4.602&&u<35.571&&Math.abs((u-4.065)%2.67-1.335)<.746)continue
  const near=u>36||z< -121||z> -103.738||u<4.604
  const h=(.083+.114*random(n+2))*(near?1:.644)
  const flower=random(j*7)>.935?(j%2?'#d8b5a4':'#ffe6c1'):null
  bed.grass(x,-.026,z,h,.116+.076*random(n+3),2*PI*random(n+4),random(n+5),flower)
  if(j%13===0)bed.stone(x,-.022,z,.042+.042*random(n+13),j*.217,random(j+43))
 }
 return bed.grow(p)
}
export function servili(w,root){
 serviliGate(w,root);serviliWall(w,root)
 remembrance(w,root)
 wallSpring(w,root)
 const p=group(root)
 alleys(p);avenues(w,p);flowers(p)
 batch(p)
 return meadow(root)
}
