import {T,PI,box,cyl,beam,ell,mesh,poster,finish,batch,random,scene,canvasMat,blob,sin,cos} from './engine.js'
import {clad} from './house-fabric.js'
import {tree,shrub} from './foliage.js'
import {dropLantern,signLight} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {fruitSeal} from './sun-bottle.js'

const green='#124037',warm='#ffe7ac'
function board(back){
 return canvasMat(1792,288,(g,w,h)=>{
  g.fillStyle=green
  g.fillRect(0,0,w,h)
  for(let i=0;i<9100;i++){
   g.fillStyle=i%3?'#bfc79e13':'#02071225'
   g.fillRect(random(i+12)*w,random(i)*h,random(i+3)*16,random(i+1)*3)
  }
  g.strokeStyle='#ce9e54'
  for(const n of [11,20]){
   g.lineWidth=n===11?6:2
   g.beginPath();g.roundRect(n,n,w-2*n,h-2*n,26);g.stroke()
  }
  g.textAlign='center'
  g.shadowColor='#000b';g.shadowOffsetY=6
  g.font='bold 181px Georgia';g.fillStyle=warm
  g.fillText(back?'ALTIS   •   ASTER':'SOLIS  ÇİFTLİĞİ',w*.5,206,w-365)
  for(const s of [-1,1]){
   g.save();g.translate(w*.5+s*772,h*.5);g.scale(-s,1)
   g.strokeStyle='#c09d50';g.lineWidth=6
   g.beginPath();g.moveTo(41,81);g.quadraticCurveTo(-12,16,-12,-73);g.stroke()
   for(let k=0;k<9;k++){
    const d=k%2?1:-1
    g.fillStyle=k%3?'#d7b66b':'#f1cc7e'
    g.beginPath()
    g.ellipse(-16+38*(k/9)**2+(k?d*21:5),-77+k*15,8,23,k?d*.83:.21,0,2*PI)
    g.fill()
   }
   g.restore()
  }
 },false)
}
function crest(p,x,y,z){
 const gold=finish('bronze','#e8ac4e'),frame=finish('enamel',green)
 cyl(p,.763,.763,.24,x,y,z,frame,48).rotation.x=PI/2
 const seal=canvasMat(384,384,g=>fruitSeal(g,192,192,194),false)
 for(const s of [-1,1]){
  mesh(p,new T.TorusGeometry(.718,.043,6,48),gold,x,y,z+.128*s)
  const badge=mesh(p,new T.CircleGeometry(.649,48),seal,x,y,z+.135*s,false)
  if(s<0)badge.rotation.y=PI
 }
}
function gatewayLamp(p,x){
 const iron=finish('enamel','#243733'),brass=finish('bronze','#b98b4d')
 for(const s of [-1,1]){
  const z=-64+s*.209
  box(p,.209,.714,.044,x,3.45,z,iron,.014)
  beam(p,[x,3.29,z],[x,3.713,z+s*.513],.027,brass)
  beam(p,[x,3.708,z],[x,3.708,z+s*.769],.038,iron)
  cyl(p,.034,.028,.206,x,3.615,z+s*.679,brass)
  dropLantern(p,x,3.19,z+s*.679,1.139)
  fixedLamp(scene,x,3.19,z+s*.679,8.1,8.08,{cone:.67})
 }
}
function parking(p){
 const stone=finish('stonework','#d3c098'),mark=finish('enamel','#dbaa40')
 for(const [start,count] of [[428,3],[451,2]]){
  for(let i=0;i<count;i++){
   const x=start+1.475+i*2.95
   blob(p,x,.012,-70.44,2.9,.79,.67)
   box(p,1.83,.13,.196,x,.063,-70.44,stone,.024)
   for(const s of [-1,1]){
    box(p,.214,.136,.201,x+s*.65,.063,-70.44,mark,.021)
    cyl(p,.024,.024,.014,x+s*.811,.129,-70.44,'#5a5344',6)
   }
  }
 }
}

export function farmGate(w,p){
 const oak=finish('timber','#875031'),bark=finish('timber','#56351e')
 const stone=finish('masonry','#d1bd99'),rim=finish('stonework','#d7ba94')
 const greenwood=finish('timber',green),black=finish('enamel','#233734')
 const gold=finish('bronze','#d7a05a')
 for(const s of [-1,1]){
  const x=443+s*4.29
  blob(p,x,.014,-64,2.2,2.3,.67)
  clad(p,.78,1.42,.77,x,.71,-64,stone)
  box(p,.914,.167,.914,x,.072,-64,rim,.023)
  box(p,.89,.108,.89,x,1.379,-64,rim,.018)
  box(p,.665,.119,.665,x,1.481,-64,rim,.02)
  box(p,.38,4.53,.39,x,2.26,-64,oak,.025)
  for(const y of [1.607,1.99,3.995,4.494]){
   box(p,.411,.11,.411,x,y,-64,black,.008)
   for(const k of [-1,1]){
    ell(p,.027,.027,.024,x,y,-64+.207*k,gold,7)
    ell(p,.027,.027,.024,x+.207*k,y,-64,gold,7)
   }
  }
  box(p,1.91,.189,.243,x-s*.838,3.535,-64,bark,.009).rotation.z=-s*.763
  box(p,.74,.168,.51,x,4.084,-64,oak,.018)
  box(p,.531,.129,.515,x,4.647,-64,bark,.016)
  cyl(p,.049,.288,.201,x,4.78,-64,black,4).rotation.y=.25*PI
  gatewayLamp(p,x)
  w.wall(x,-64,.8,.8)
  for(let i=0;i<14;i++){
   const u=x+s*(.51+i*3.34)
   box(p,.15,1.26,.15,u,.62,-64,oak)
   if(i<13)for(const y of [.52,1.03])box(p,3.36,.135,.081,u+s*1.67,y,-64,oak)
   if(i%3!==1)shrub(p,u,0,-64.56,1.28,1,19,i,true)
  }
  w.wall(x+s*22.22,-64,43.6,.2,false)
  for(let j=0;j<3;j++){
   const u=443+s*5.95,z=-67-j*4.17
   tree(p,u,z,.78+random(u+j)*.16,'plane')
   w.wall(u,z,.58,.58)
  }
 }
 box(p,9.79,.327,.43,443,4.34,-64,oak,.024)
 box(p,7.49,1.363,.362,443,4.862,-64,bark,.026)
 box(p,7.81,.108,.53,443,5.552,-64,greenwood,.017)
 box(p,7.67,.052,.514,443,4.236,-64,gold)
 for(const s of [-1,1]){
  poster(p,7.262,1.163,443,4.88,-64+.225*s,board(s<0),s>0?0:PI)
  fixedLamp(scene,443,5.368,-64+.783*s,2.971,3.49,{width:5.17,cone:.302})
 }
 for(const x of [440.82,445.18])signLight(p,x,5.578,-63.748,.201)
 crest(p,443,5.988,-64)
 parking(p)
 batch(p)
}
