import {group,scene,cam,box,beam,cyl,poster,label,floor,finish,flat,canvasMat,batch,combineInterior,glow,PI,random} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {fixedLamp} from './street-lights.js'
import {permanentWay} from './rail-platform.js'
import {railcars} from './train-cars.js'
import {arenaTrainTime} from './match-day.js'
import {backdrop} from './arena-district.js'
import {tree,shrub} from './foliage.js'
import {midnight,steel,ink,ivory,ice} from './arena-facade.js'
import {gardens,posts,coachZ,stationMouth} from './ground-plan.js'

const cream='#f0e3c6'
function passages(p){
 const lintel=finish('enamel',ink),stone=finish('stone','#b5aba1'),brass=finish('bronze','#d4984a')
 for(const s of [-1,1]){
  const x=stationMouth*s,u=x+1.218*s
  const labelText=s<0?'BATI GEÇİDİ':'DOĞU GEÇİDİ'
  box(p,6.062,.289,4.467,u,3.751,5.54,lintel)
  box(p,6.062,.06,4.468,u,3.932,5.54,brass)
  box(p,5.956,3.719,.18,u,1.855,7.499,ink)
  box(p,2.901,3.701,1.515,x+2.746*s,1.842,4.431,stone)
  for(const off of [-1.649,4.099]){
   box(p,.256,3.754,3.945,x+off*s,1.838,5.601,stone)
   box(p,.261,3.682,.156,x+off*s,1.838,3.659,lintel)
  }
  box(p,2.877,.517,.134,x-.154*s,3.364,3.681,midnight)
  label(p,labelText,2.687,.441,x-.154*s,3.36,3.608,midnight,ivory,PI)
  box(p,2.318,.051,.117,x-.154*s,3.097,3.681,flat('#fff1d4',2.184))
  for(let i=0;i<12;i++)box(p,.093,3.624,.081,x+(1.418+.225*i)*s,1.819,3.652,lintel)
  for(const y of [.247,1.52])box(p,5.64,.065,.065,u,y,7.396,brass)
  fixedLamp(scene,x,2.892,4.16,22,5.18)
 }
}
function railStop(w,p,name){
 passages(p)
 const t={root:scene,world:w}
 const rails=group(p,0,-.194,10.41)
 permanentWay(t,rails)
 const train=railcars(t,10.41)
 t.train.position.y=-.194
 // The concourse is north of these tracks. Only the sliding side of the
 // carriage should face the boarding strip.
 t.train.rotation.y=PI
 box(p,120,.234,1.014,0,-.115,8.273,finish('stone','#baafa1'))
 box(p,38.28,.016,.211,0,.014,8.456,'#e7ae40')
 const roof=finish('brushed','#ccdae0'),frame=finish('enamel',ink)
 box(p,38.44,.288,4.96,0,4.105,6.52,frame)
 for(let j=-9;j<=9;j++)box(p,.146,.157,4.983,j*2.087,3.914,6.52,roof)
 box(p,38.45,.09,4.982,0,4.291,6.52,roof)
 for(const z of [4.37,7.418])box(p,38.21,.072,.142,0,3.867,z,flat('#fff1d4',1.983))
 for(const x of [-17.44,-4.86,4.86,17.44]){
  box(p,.291,4.211,.339,x,2.093,5.7,frame)
  box(p,.382,.48,.461,x,.26,5.7,steel,.031)
  for(const s of [-1,1])beam(p,[x,2.633,5.7],[x,3.977,5.83+1.616*s],.087,frame)
  fixedLamp(scene,x,3.577,5.13,34,9.4,{width:8})
 }
 for(const s of [-1,1]){
  const x=s*9.2
  for(let j=0;j<6;j++)box(p,3.387,.075,.083,x,.451,6.05+j*.11,finish('walnut','#cc8952'),.013)
  for(let j=0;j<3;j++)box(p,3.387,.094,.071,x,.653+j*.137,6.608,finish('walnut','#cc8952'),.013)
  for(const u of [x-1.38,x+1.38]){
   box(p,.077,.433,.565,u,.219,6.327,ink)
   box(p,.079,.941,.071,u,.468,6.65,steel)
  }
 }
 for(const [x,z] of [[-5.17,4.159],[5.17,4.159],[-10.61,7.241],[10.61,7.241]]){
  box(p,7.474,.759,.155,x,3.292,z,frame)
  label(p,z>6?name.toLocaleUpperCase('tr-TR'):'ASTER GARI     •     06 dk',7.386,.674,x,3.292,z-.084,midnight,ivory,PI)
  if(z>6)label(p,name.toLocaleUpperCase('tr-TR'),7.386,.674,x,3.292,z+.084,midnight,ivory)
 }
 for(let j=-15;j<=15;j++)box(p,2.819,.018,.208,3.168*j,.017,7.16,'#e7ae40')
 // No track crossing at the remote end of the platform.
 for(const s of [-1,1]){
  box(p,39,.97,1.55,s*38.5,.452,7.823,finish('stone','#998b79'))
  for(let i=0;i<17;i++){
   const u=19.29+i*2.219
   if(u<23.43||u>31.73)shrub(scene,u*s,1.21,7.773,1.612,.811,37,i+41,true)
  }
 }
 return (c,seconds)=>{
  const date=w.arriving?c.date+14+seconds*1.1:arenaTrainTime(c)
  train(date,true)
  t.trainView(cam.position,cam.zoom)
 }
}

function plantBeds(p){
 const stone=finish('masonry','#c7b8ac'),slat=finish('walnut','#aa6d3b')
 for(const x of gardens){
  const small=Math.abs(x)===7,l=small?4.28:8.32
  clad(p,l,.437,2.921,x,.221,-4.62,stone)
  box(p,l-.136,.077,2.698,x,.446,-4.62,'#3e3324')
  for(const s of [-1,1]){
   for(let k=0;k<4;k++)box(p,l,.097,.106,x,.51,-4.62+s*(1.049+k*.128),slat,.012)
   box(p,.343,.524,2.746,x+s*(l-.339)*.5,.263,-4.62,stone)
   for(let j=0;j<(small?5:9);j++){
    const u=x+(j-(small?2:4))*.811
    shrub(scene,u,.619,-4.62+s*.523,.599,.518+random(x+j)*.142,26,x+j*5+s,j%3===0)
   }
  }
  if(small)tree(scene,x,-4.62,.89,'cypress')
  else for(const s of [-1,1])tree(scene,x+2.006*s,-4.62,.921+random(x*s)*.32)
  scene.userData.contacts?.base(x,-4.62,l*.496,1.458,.157,.22,.722)
 }
}

function square(p,club,emblem){
 floor(p,226,72.5,0,-.046,-27.43,finish('stone','#cbc9c0',55,24))
 floor(p,121,20.95,0,.002,-2.682,finish('stone','#dbd2c5',37,7))
 floor(p,115,16.442,0,.002,-27.78,finish('stone','#cabfaf',35,5))
 const road=finish('road','#807f7b',38,2)
 floor(p,220,6.458,0,.001,coachZ,road)
 for(const s of [-1,1]){
  const margin=coachZ+s*3.134
  box(p,214,.006,.119,0,.008,margin,cream)
  for(let j=-24;j<=24;j++){
   box(p,4.274,.048,.306,j*4.289,.002,margin+s*.222,finish('stone','#ada599'))
   for(const z of [-3.21,-11.24])box(p,.024,.012,3.61,j*3.948,.006,z,'#958573')
  }
  for(const x of [9.1,18.93,21.16,37.4,50]){
   const u=s*x
   for(const z of [-19.91,-12.79]){
    cyl(p,.099,.126,.841,u,.423,z,midnight,14)
    cyl(p,.102,.108,.063,u,.713,z,flat('#f6dd8a',1.16),14)
    cyl(p,.113,.109,.047,u,.855,z,steel,14)
    scene.userData.contacts?.base(u,z,.128)
   }
  }
  for(let j=-4;j<=4;j++)box(p,3.636,.009,.363,14*s,.009,coachZ+j*.632,cream)
  for(let j=0;j<14;j++){
   const u=s*(24.817+j*2.973)
   box(p,1.473,.007,.057,u,.009,coachZ,cream)
  }
  // Brass and basalt set into the plaza, ending at the two pedestrian crossings.
  for(const z of [-2.381,-7.244,-11.688,1.478]){
   box(p,107.78,.009,.294,0,.011,z,midnight)
   box(p,107.78,.009,.044,0,.011,z+.197,'#bd905a')
  }
  for(const x of [12.17,15.83]){
   for(const [z,l] of [[-5.722,14.417],[-22.784,6.021]]){
    box(p,.113,.01,l,s*x,.016,z,finish('stone','#715e45'))
    box(p,.036,.01,l,s*(x+.158),.016,z,steel)
   }
  }
  for(let i=0;i<7;i++){
   const z=4.9-i*2.679
   box(p,1.153,.023,.133,54*s,1.086,z,steel)
   cyl(p,.06,.061,1.24,54*s,.619,z,midnight)
  }
  for(const z of [-23.362,-3.096]){
   const d=z< -12?7.96:19.66
   box(p,.078,.619,d,54*s,.327,z,midnight)
   box(p,.168,.113,d,54*s,.677,z,steel)
  }
  box(p,1.09,2.888,.746,s*54,1.41,-19.784,ink)
  box(p,.128,.076,6.612,s*54,1.151,-16.334,ivory)
 }
 const seal=canvasMat(768,768,g=>{
  g.fillStyle=midnight;g.beginPath();g.arc(384,384,379,0,PI*2);g.fill()
  for(const r of [344,360]){
   g.strokeStyle='#d2a961';g.lineWidth=r===344?4:13
   g.beginPath();g.arc(384,384,r,0,PI*2);g.stroke()
  }
  g.drawImage(emblem.map.image,119,112,530,530)
 },false,true)
 floor(p,4.31,4.31,0,.018,-4.772,seal)
 for(const x of posts){
  const z=-10.42,side=Math.sign(x)
  cyl(p,.086,.147,6.122,x,3.061,z,steel)
  cyl(p,.227,.238,.5,x,.261,z,midnight)
  for(const y of [2.741,5.64])box(p,1.606,.05,.073,x+.692*side,y,z,ink)
  box(p,1.29,2.816,.047,x+.754*side,4.187,z,finish('canvas',club[2]))
  for(const s of [-1,1]){
   const u=x+.754*side
   poster(p,1.118,1.118,u,4.607,z+.029*s,emblem,s<0?PI:0)
   label(p,'27',.857,.798,u,3.502,z+.029*s,null,club[3],s<0?PI:0)
  }
  cyl(p,.583,.369,.244,x,6.12,z,midnight,16)
  cyl(p,.391,.39,.106,x,5.968,z,flat(ice,2.124),16)
  fixedLamp(scene,x,5.9,z,72,13.47,{radius2:1.873})
  glow(p,x,5.868,z,2.617,1.247,'#d8f4ff',.37)
  scene.userData.contacts?.base(x,z,.235)
 }
 const direction=label(p,'←   BİLET     •     A1                    B1     •     MAĞAZA   →',8.1,.544,0,.024,-8.52,midnight,ivory)
 direction.rotation.x=-PI/2
}


export function arenaPlaza(w,club,name,emblem){
 const block=group()
 const train=railStop(w,block,name),city=backdrop()
 square(block,club,emblem)
 plantBeds(block)
 flattenShell(block);batch(block);combineInterior(block)
 return (c,lightness,seconds)=>{train(c,seconds);city(lightness)}
}
