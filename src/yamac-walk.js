import {PI,group,box,beam,cyl,poster,canvasMat,finish,flat,label,blob,batch,scene,floor,random} from './engine.js'
import {clad} from './house-fabric.js'
import {tree,shrub} from './foliage.js'
import {drain,tactile} from './street-fittings.js'
import {fixedLamp} from './street-lights.js'

const ink='#172d38',jade='#195142',cream='#fff0cd',ochre='#e3ac52'
const edging=()=>finish('concrete','#e0c6a6')
const enamel=()=>finish('enamel',ink)
const gold=()=>finish('bronze','#cb9757')
const light=()=>flat('#ffe3aa',2.73)
const pair=[-1,1]
function wayboard(shops){
 return canvasMat(1248,262,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  g.strokeStyle=ochre;g.lineWidth=6;g.strokeRect(7,7,w-14,h-14)
  g.textAlign='center'
  g.fillStyle=ochre;g.font='bold 48px Arial'
  g.fillText(shops?'↑    WILLOW PARKI':'A L T I S     •     O T O P A R K',624,73)
  g.fillStyle=cream;g.font='bold 83px Arial'
  g.fillText(shops?'‹   PANORA':'‹   CYPRESS',315,191,534)
  g.fillText(shops?'ALTIS AVM   ›':'MERKEZ   ›',923,191,554)
  g.fillStyle=ochre;g.fillRect(620,101,5,112)
 })
}
function gateway(p){
 const mast=finish('enamel',jade),trim=gold(),z=-58.683
 for(const s of pair){
  const x=116+2.968*s
  box(p,.161,4.079,.161,x,2.039,z,mast)
  for(const y of [1.442,2.625,2.743,3.916])box(p,.183,.048,.183,x,y,z,trim)
  for(const k of pair){
   box(p,.025,1.044,.013,x,2.033,z+k*.083,light())
   beam(p,[x,2.192,z],[x-s*.785,2.885,z],.021,trim)
  }
 }
 box(p,5.842,1.199,.208,116,3.459,z,mast)
 box(p,6.423,.097,.55,116,4.088,z,mast)
 for(const s of pair){
  poster(p,5.605,1.177,116,3.46,z+s*.111,wayboard(s>0),s<0?PI:0)
  box(p,5.746,.047,.056,116,4.015,z+.197*s,light())
 }
 fixedLamp(scene,116,2.837,z,12.67,5.171,{width:4.43,cone:.819})
}

function footlamp(p,x,z,h){
 const dark=enamel(),trim=gold()
 cyl(p,.154,.163,.146,x,.088,z,dark,12)
 cyl(p,.057,.109,h,x,h/2,z,dark,10)
 for(const y of [.269,h-.471])cyl(p,.121,.121,.043,x,y,z,trim,10)
 cyl(p,.154,.152,.361,x,h-.214,z,light(),12)
 for(const k of pair)box(p,.026,.42,.027,x+.159*k,h-.212,z,dark)
 cyl(p,.197,.233,.067,x,h,z,dark)
 cyl(p,.086,.217,.086,x,h+.077,z,trim)
 fixedLamp(scene,x,h-.197,z,h>2?16.2:2.52,h>2?5.668:2.35,{width:.282,cone:.227})
}

function island(w,p,x,z,central){
 const wood=finish('timber','#aa7a4d'),trim=gold()
 const north=z< -54,wid=central?1.642:1.924,len=central?9.412:6.843
 const d=len*.5
 const curb=edging(),stone=finish('masonry','#938373')
 clad(p,wid,.316,len,x,.146,z,stone)
 box(p,wid-.152,.038,len-.186,x,.309,z,finish('highland','#8e694d',1.367,4.119))
 blob(p,x,.009,z,2.38*wid,len*1.68,.731)
 for(const s of pair){
  for(let j=0;j<8;j++)box(p,.168,.127,len/8-.019,x+s*(wid-.158)*.5,.346,z+len*(j-3.5)/8,curb)
  box(p,wid-.28,.128,.151,x,.345,z+s*(d-.072),curb)
  for(const u of pair)box(p,.222,.121,.032,x+u*.368,.17,z+s*(d+.003),finish('paint',ochre))
  drain(p,{x:x+s*(wid*.5+.258),z:z+s*d*.65,yaw:PI/2},.013)
 }
 for(let j=0;j<11;j++){
  const u=x+(random(j+z)-.5)*.632,v=z+(j-5)*(len-1.322)/10
  shrub(p,u,.31,v,.624+.319*random(j+x),.531+.337*random(j),21,j+x,j%3===1)
 }
 const sign=north?1:-1
 const trunk=tree(p,x,z-sign*(central?.933:.451),central?.964:.847,central?'plane':'olive')
 trunk.position.y=.312
 for(const s of pair){
  if(central&&north&&s===1)continue
  footlamp(p,x,z+s*(d-.433),s===sign?2.878:1.621)
 }
 if(central){
  for(const s of pair)for(let i=0;i<5;i++){
   const k=i-2
   box(p,.073,.135,1.302,x+s*(wid*.5+.014),.191,z+k*1.394,wood)
   box(p,.084,.163,.044,x+s*(wid*.5+.011),.193,z+k*1.393+.595,trim)
  }
 }
 w.wall(x,z,wid+.065,len,false)
}

export function bayLamps(w,p){
 const steel=enamel(),trim=gold()
 for(const x of [70,106,121.5,160])for(const z of [-43,-65]){
  cyl(p,.078,.142,5.754,x,2.877,z,steel,12)
  cyl(p,.164,.261,.489,x,.258,z,steel)
  for(const y of [.494,2.109,3.204,5.503,5.717])cyl(p,y<1?.179:.15,y<1?.179:.15,.053,x,y,z,trim,10)
  for(const s of pair){
   const dx=x+s*.794
   beam(p,[x,4.781,z],[dx,5.737,z],.032,trim)
   box(p,1.332,.189,.604,dx,5.701,z,steel)
   box(p,1.226,.012,.537,dx,5.598,z,trim)
   box(p,1.168,.019,.453,dx,5.58,z,light())
   for(let i=-3;i<=3;i++)box(p,.027,.046,.481,dx+i*.154,5.578,z,steel)
  }
  const mark=x>114?'   10 – 18':'   01 – 09'
  const names=z===-43?'A / B':'C / D'
  box(p,1.226,.891,.402,x,2.66,z,steel)
  for(const s of pair){
   const a=s>0?0:PI
   label(p,'P    '+names,1.118,.46,x,2.831,z+s*.208,'#215480',cream,a)
   label(p,mark.trim(),1.119,.301,x,2.435,z+s*.207,cream,ink,a)
  }
  fixedLamp(scene,x,5.487,z,86.337,13.271,{width:2.645,cone:.616})
  floor(p,20,21,x,.016,z,w.pools)
  w.wall(x,z,.496,.496)
 }
}

export function parkingWalk(w,p){
 const path=group(p)
 for(const x of [113.034,118.966]){
  island(w,path,x,-45.8,true)
  island(w,path,x,-62.2,true)
 }
 for(const x of [70,160])for(const z of [-46.983,-61.017])island(w,path,x,z,false)
 gateway(path)
 // Four bands align with the flush zebra crossing. The central car
 // aisle and both access roads remain wide enough for the full sedan.
 for(const z of [-45.8,-62.2])tactile(path,{at:(s,r)=>({x:116+s,z:z+r,yaw:0})},[0],5.47)
 for(const x of [72.4,99.581,128.415,155.61]){
  for(const z of [-39.726,-51.813,-56.187,-68.274])drain(path,{x,z,yaw:0},.013)
 }
 batch(path)
}
