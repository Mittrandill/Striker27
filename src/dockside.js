import {T,PI,box,beam,cyl,mesh,ell,random,finish,cos,sin} from './engine.js'
import {cord} from './cedar.js'
import {seaLevel} from './waves.js'

// The scan has nine planks running along V. Cut one piece from a
// different part of the photo for each board, including its narrow sides.
// Length is along local Z, with optional rotation onto a sloping deck.
export function board(p,x,y,z,w,h,d,i,turn=0,slope=0){
 const g=new T.BoxGeometry(w,h,d)
 const {uv,position,normal}=g.attributes
 const tone=['#e5bf94','#daae83','#f2ca9f','#e6c8a9'][Math.floor(4*random(44+i))]
 const u=((i*7+54)%9+.5)/9,v=random(i+446)
 for(let j=0;j<uv.count;j++){
  const side=Math.abs(normal.getX(j)),end=Math.abs(normal.getZ(j))
  const a=(side?position.getY(j):position.getX(j))/w
  const b=end?position.getY(j):-position.getZ(j)
  uv.setXY(j,u+.097*a,v+b*.476)
 }
 const slat=mesh(p,g,finish('driftwood',tone),x,y,z)
 slat.rotation.set(slope,turn,0)
 return slat
}

const linen=()=>finish('canvas','#d8b67b')
const iron=()=>finish('enamel','#213535')
const brass=()=>finish('bronze','#c29355')
const band=()=>finish('rubber','#242527')

export function hawser(p,x,y,z,r=.206){
 const path=[],n=92
 for(let j=0;j<=n;j++){
  const f=j/n,t=11.67*f*PI+.6
  const rad=r*(.856+.034*sin(3*t)+.048*sin(t*.55))
  path.push([x+rad*sin(t),y+r*(.087+.91*f),z+rad*cos(t)])
 }
 path.push([x+.526*r,y+.916*r,z+.96*r],[x+.98*r,y+.61*r,z+.91*r],[x+1.127*r,y+.114*r,z+.842*r],
  [x+1.045*r,y+.089*r,z+.17*r],[x+1.61*r,y+.079*r,z-.034*r])
 cord(p,path,r*.084,linen(),151)
}

function cleat(p,x,y,z){
 const metal=iron(),rim=brass()
 box(p,.254,.044,.356,x,y,z,metal,.014)
 for(const s of [-1,1]){
  cyl(p,.038,.054,.121,x,y+.066,z+s*.093,metal,9)
  for(const t of [-1,1])cyl(p,.018,.018,.015,x+t*.089,y+.026,z+s*.136,rim,6)
  beam(p,[x,y+.11,z+.06*s],[x,y+.144,z+.247*s],.035,rim)
  ell(p,.039,.034,.042,x,y+.144,z+.247*s,rim,7)
 }
 beam(p,[x,y+.111,z-.086],[x,y+.111,z+.086],.039,rim)
}

// Offset the deck and braces from the central hinged gangway.
// The load-bearing piles carry a wet band around mean high water.
export function jetty(p){
 const white=finish('enamel','#e8e0c9'),dark=iron(),gold=brass(),rope=linen()
 const timber=finish('driftwood','#b99261',.43,1.24)
 const frame=finish('timber','#603818')
 const slope=-.144
 box(p,3.176,.144,3.772,0,.233,1.866,frame).rotation.x=slope
 for(let j=0;j<19;j++){
  const z=.091+j*.196,y=.058+j*.0282
  board(p,0,y,z,.191,.052,3.184,j,-PI/2,slope)
  for(const s of [-1,1])for(const k of [-1,1]){
   const u=s*(k<0?.893:1.456)
   cyl(p,.013,.014,.009,u,y+.026,z+k*.049,gold,7).rotation.x=slope
  }
 }
 for(const s of [-1,1]){
  const x=s*1.464
  box(p,.148,.227,3.8,x,.147,1.889,frame).rotation.x=slope
  box(p,.103,.088,3.756,x+s*.111,.272,1.869,dark).rotation.x=slope
  for(const v of [.6,3.264]){
   cyl(p,.147,.157,1.352,x,.319,v,timber,16)
   cyl(p,.162,.172,.941,x,-.824,v,finish('quay','#614a34',.339,.429),13)
   cyl(p,.157,.159,.115,x,seaLevel+.106,v,dark)
   cyl(p,.166,.152,.074,x,.998,v,gold)
   cyl(p,.073,.166,.058,x,1.064,v,dark)
   const points=[]
   for(let i=0;i<=52;i++){
    const t=i*.614
    points.push([x+.152*cos(t),.741+i*.00372,v+.152*sin(t)])
   }
   cord(p,points,.019,rope,82,6)
  }
  const high=[x,.77,.58],low=[x,.681,3.26]
  cord(p,[high,[x,.464,1.479],[x,.416,2.081],[x,.468,2.471],low],.023,rope,15,6)
  const u=1.201*s
  for(let j=0;j<5;j++){
   const h=.567+j*.127,v=.019+j*.89
   cyl(p,.033,.046,1.036,u,h,v,white)
   cyl(p,.064,.082,.076,u,h-.471,v,dark)
   cyl(p,.068,.071,.064,u,h+.498,v,gold)
   for(const k of [-.087,.224])cyl(p,.046,.046,.043,u,h+k,v,gold,9)
  }
  for(let j=0;j<3;j++)
   beam(p,[u,.481+j*.309,0],[u,.981+j*.309,3.601],j===2?.043:.019,j===2?gold:white)
  for(const v of [1.171,2.461]){
   const y=.028+v*.144,a=x+s*.178
   mesh(p,new T.TorusGeometry(.244,.083,10,23),band(),a,y-.433,v).rotation.y=PI/2
   for(const k of [-1,1]){
    mesh(p,new T.TorusGeometry(.214,.014,5,23),band(),a+.081*k,y-.433,v).rotation.y=PI/2
    cord(p,[[x,y-.032,v+k*.16],[a,y-.039,v+k*.128],[a+.05*s,y-.235,v+k*.166],[a,y-.241,v+k*.102],[x,y-.151,v+k*.111]],.016,rope,11,5)
   }
  }
  beam(p,[x,-.492,.611],[x,.343,3.245],.072,frame)
  beam(p,[x,-.612,3.245],[x,.018,.611],.067,frame)
  cleat(p,s*1.413,.327,1.629)
  box(p,.279,.231,.227,s*1.083,.471,3.568,dark,.018)
  cyl(p,.046,.049,.237,s*1.057,.573,3.609,gold).rotation.z=PI/2
 }
}
