import {group,box,floor,finish,batch,random,PI,cos,sin,blob} from './engine.js'
import {tree,shrub} from './foliage.js'
import {lindenBeds} from './linden-beds.js'
import {lindenPond} from './linden-pond.js'
import {quaySeat} from './promenade.js'
import {drinkingFountain} from './park-spring.js'
import {gardenPavilion} from './pavilion.js'
import {lindenGate,gardenLamp,lowLamp} from './linden-gate.js'
import {oliveMedallion} from './park-tiles.js'
import {clad} from './house-fabric.js'

// A single continuous, step-free walk from the forecourt through to
// the far end of the park, with two side loops under the trees.
function lanes(p){
 const seam=finish('bronze','#aa8351'),ivory=finish('stonework','#eacba2')
 function strip(x,z,y,len,width,vertical){
  const m=finish('setts','#dfcfb1',vertical?width/3.06:len/3.06,vertical?len/3.06:width/3.06)
  floor(p,vertical?width:len,vertical?len:width,x,y,z,m)
  for(const s of [-1,1]){
   const edge=(u,h,t,w,mat)=>{
    const k=s*(width*.5-u)
    box(p,vertical?w:len,h,vertical?len:w,x+(vertical?k:0),y+t,z+(vertical?0:k),mat).castShadow=false
   }
   edge(.109,.018,-.007,.213,ivory)
   edge(.259,.015,-.003,.044,seam)
   edge(.321,.012,-.003,.051,ivory)
  }
 }
 strip(112,-84.117,-.005,28.214,5.018,true)
 strip(112,-112.34,.002,28.27,5.018,true)
 for(const z of [-105,-122]){
  for(const s of [-1,1])strip(112+19.737*s,z,-.009,34.464,3.597,false)
  oliveMedallion(group(p,112,0,z))
 }
 for(const s of [-1,1])strip(112+35*s,-113.497,-.011,13.407,3.33,true)
}
function avenue(w,p){
 const stone=finish('masonry','#c7b187'),edge=finish('stonework','#e9d4aa')
 for(const s of [-1,1]){
  const x=112+s*3.947
  for(const z of [-76.88,-84.42,-91.923]){
   clad(p,1.526,.467,5.916,x,.227,z,stone)
   box(p,1.224,.072,5.822,x,.466,z,finish('highland','#986139'))
   for(const d of [-1,1]){
    box(p,.172,.133,5.971,x+d*.696,.471,z,edge)
    box(p,1.287,.133,.168,x,.471,z+d*2.901,edge)
   }
   w.wall(x,z,1.56,5.988,false)
   for(let k=-3;k<=3;k++)shrub(p,x+.133*sin(k*3.44),.428,z+k*.76,.748,.738+.14*cos(k),19,x+k,true)
   tree(p,x,z,.773+.113*random(z+x),'cypress').position.y=.476
   blob(p,x,.009,z,4.168,9.973,.714)
   gardenLamp(w,p,112+s*2.794,z-1.743,1)
  }
 }
}
function benches(w,p){
 const frame=finish('stonework','#d2bb99')
 for(const s of [-1,1]){
  for(let j=0;j<8;j++){
   const x=112+s*(5.85+j*4.87)
   for(const z of [-101,-127]){
    tree(p,x,z,.86+.27*random(j+z),'plane')
    w.wall(x,z,.473,.473)
   }
   for(let k=0;k<4;k++)shrub(p,x+k*s,0,-126,.88,.96,15,k+x,true)
   if(j%2===1||j===0)lowLamp(w,p,x-.383*s,-124.033)
  }
  for(let i=0;i<3;i++){
   const x=112+s*(8.21+i*10)
   tree(p,x,-112,1.16,'plane');w.wall(x,-112,.54,.54)
   for(let j=0;j<8;j++){
    const a=j*PI/4
    shrub(p,x+2.2*cos(a),0,-112+1.77*sin(a),1.1,.75,20,j,true)
   }
   floor(p,3.467,1.667,x,-.005,-107.587,finish('plaza','#d2c3a6',1.164,.568))
   for(const k of [-1,1])box(p,.128,.067,1.78,x+k*1.734,.014,-107.642,frame)
   quaySeat(p,x,-107.52)
   w.wall(x,-107.52,2.122,.749,false)
   w.hotSpot(x,-107.52,'parkseat','Willow Parkı · Dinlen',1.48)
   w.hot.at(-1).restPlace='Willow Parkı'
   gardenLamp(w,p,x+2.132*s,-107.473,1)
   gardenLamp(w,p,x-1.684*s,-119.242,-1)
  }
  for(const z of [-101.947,-110.143,-117.721,-125.143])
   lowLamp(w,p,112+3.219*s,z)
  for(const z of [-110.13,-116.81])gardenLamp(w,p,112+37.261*s,z,1)
 }
}
export function lindenPark(w,p){
 lanes(p);avenue(w,p);lindenGate(w,p);benches(w,p)
 const b={q:p,wall:(...args)=>w.wall(...args),hot:(x,z,id,title,r)=>{
  w.hotSpot(x,z,id,'Willow Çeşmesi’nden su iç',r)
  w.hot.at(-1).springName='Willow Çeşmesi'
 }}
 drinkingFountain(b,116.3,-107.819)
 gardenPavilion(w,p)
 const pond=lindenPond(w,p),beds=lindenBeds(w,p)
 batch(p)
 return (c,climate)=>{beds(c);pond(c,climate)}
}
