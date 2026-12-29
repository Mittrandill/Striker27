import {T,PI,scene,group,mesh,box,beam,cyl,flat,poster,label,finish,floor,batch,combineInterior} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {clad,flattenShell} from './house-fabric.js'
import {playerEntrance} from './arena-lobby.js'
import {shirtPrint} from './outfitter.js'
import {cash} from './data.js'
import {outfit} from './wardrobe.js'
import {seatPrice,tourPrice} from './match-day.js'
import {midnight,steel,ink,ivory,ice,lime} from './arena-facade.js'
import {bays,gateZ,shopX,shopZ,counters} from './ground-plan.js'

const pane=()=>new T.MeshStandardMaterial({color:0x749cb1,metalness:.35,roughness:.103,transparent:true,opacity:.244,depthWrite:false})
const trim=()=>finish('brushed','#a0b5ba')
const glow=()=>flat('#fff1cf',1.82)
function desk(p,x,z,w){
 const wood=finish('walnut','#d59960')
 box(p,w,.118,.853,x,1.079,z,wood,.027)
 box(p,w-.11,1,.73,x,.514,z,midnight)
 for(let i=-8;i<=8;i++)box(p,.035,.913,.054,x+i*(w-.38)/16,.554,z+.369,steel)
 box(p,w-.11,.026,.046,x,.922,z+.414,glow())
 box(p,.616,.419,.069,x-.514,1.42,z,ink,.018).rotation.x=.22
 box(p,.284,.056,.189,x-.514,1.155,z,ink)
 box(p,.065,.217,.052,x-.514,1.218,z,steel)
 box(p,.153,.071,.223,x+.403,1.175,z+.288,ink,.014).rotation.x=-.249
 box(p,.109,.043,.133,x+.403,1.217,z+.267,flat(ice,.86)).rotation.x=-.249
}
function tickets(p,club,emblem){
 const frame=trim(),glass=pane()
 const q=group(p,-29,0,-23.74)
 box(q,14,5.23,.316,0,2.618,-3.811,finish('lining',midnight))
 for(const s of [-1,1]){
  box(q,.237,5.224,4.23,s*6.871,2.603,-1.952,frame)
  box(q,3.987,4.143,.371,s*5.09,2.054,-.061,finish('lining',midnight))
  poster(q,2.18,2.18,s*5.004,2.098,.141,emblem)
  box(q,.102,3.495,.231,s*3.142,1.753,.094,frame)
 }
 box(q,14.04,1.493,.587,0,4.336,.043,ink)
 label(q,'G İ Ş E    /    B İ L E T',8.62,1.062,0,4.318,.349,null,ivory)
 box(q,14,.101,.177,0,3.572,.223,flat(club[3],1.6))
 box(q,.108,3.58,.115,0,1.761,.03,frame)
 for(const [i,x] of counters.entries()){
  const u=x+29
  desk(q,u,-.356,3.014)
  box(q,2.984,1.836,.037,u,2.442,-.007,glass).castShadow=false
  box(q,2.984,.114,.147,u,3.086,.024,frame)
  label(q,(i?'02':'01')+(i?'     •     TRİBÜN':'     •     MAÇ   /   TUR'),2.913,.391,u,3.33,.092,midnight,ivory)
  for(let k=-2;k<=2;k++)box(q,.032,.017,.78,u+.817+k*.052,1.149,-.254,k%2?ivory:lime)
 }
 label(q,'İÇ SAHA   '+cash(seatPrice)+'    •    STADYUM TURU   '+cash(tourPrice),5.89,.628,0,2.624,-3.633,ink,ice)
 const led=new T.PointLight(0xffe2c3,14,5.8)
 led.position.set(-29,3.267,-25.26);scene.add(led)
}

function shirts(p,club){
 const [,,paint,accent]=club
 const materials=[shirtPrint(paint,accent,club[1],27),shirtPrint(accent,paint,club[1],27)]
 const cloth=new T.PlaneGeometry(.824,.911,26,11),points=cloth.attributes.position
 for(let i=0;i<points.count;i++){
  const u=points.getX(i),v=points.getY(i)
  points.setZ(i,.042*Math.cos(u*8)+.018*Math.cos(u*41+v*2)+.005*Math.sin(u*73))
 }
 cloth.computeVertexNormals()
 return (q,x,y,z,angle,i)=>{
  const holder=group(q,x,y,z);holder.rotation.y=angle
  mesh(holder,cloth,materials[i%2],0,0,0)
  for(const s of [-1,1])beam(holder,[0,.496,-.045],[.26*s,.361,-.04],.018,'#a97c53',6)
  cyl(holder,.013,.013,.146,0,.556,-.043,steel,6)
 }
}
function shop(p,club,emblem){
 const q=group(p,shopX,0,shopZ),glass=pane(),frame=trim()
 const rack=shirts(p,club)
 const wood=finish('walnut','#ddaa73')
 floor(q,12.965,8.54,0,.018,-4.27,finish('floor','#dfb381',5,3))
 clad(q,13.06,5.121,.32,0,2.58,-8.56,finish('lining',midnight))
 for(const s of [-1,1]){
  clad(q,.34,5.12,8.74,6.54*s,2.582,-4.26,finish('lining',midnight))
  for(const x of [2.66,4.595,6.491])box(q,.094,3.73,.157,x*s,1.865,0,frame)
  for(const i of [0,1])box(q,1.864,3.58,.046,(3.626+i*1.918)*s,1.793,0,glass).castShadow=false
  box(q,3.762,.307,1.222,4.611*s,.153,-.643,wood)
  box(q,3.758,.073,1.238,4.61*s,.347,-.643,glow())
  for(let k=0;k<3;k++)rack(q,(3.49+k*1.104)*s,1.776,-.68,-s*.131,k)
  beam(q,[s*3.236,2.405,-.72],[s*6.231,2.405,-.72],.037,frame)
  for(const x of [3.255,6.207])cyl(q,.021,.021,1.28,s*x,3.041,-.722,steel)
  // Aisle wall, two rows of shirts and a folded scarf display.
  for(let j=0;j<6;j++){
   const z=-2.088-j*1.023
   for(let k=0;k<2;k++)rack(q,5.932*s,1.345+k*1.315,z,-s*PI/2,k+j)
  }
  for(const y of [.698,1.968,3.281]){
   box(q,.691,.118,6.676,5.979*s,y,-4.71,wood)
   box(q,.054,.043,6.648,5.604*s,y+.008,-4.71,glow())
  }
  const x=3.36*s
  box(q,1.485,.856,1.485,x,.47,-2.72,midnight,.044)
  box(q,1.556,.088,1.552,x,.932,-2.72,wood,.027)
  for(let j=0;j<3;j++)for(let k=0;k<4+j;k++){
   const u=x+(j-1)*.448,y=1.025+k*.075
   box(q,.419,.077,.89,u,y,-2.79,finish('canvas',club[2+(j%2)]),.026)
   box(q,.324,.044,.013,u,y,-2.338,club[3-j%2])
  }
  const lamp=new T.PointLight(0xffeacf,32,8.7)
  lamp.position.set(shopX+2.887*s,3.884,shopZ-4.669);scene.add(lamp)
  fixedLamp(scene,shopX+4.39*s,3.213,shopZ-2.4,21,5.8)
 }
 for(let i=-2;i<=2;i++)box(q,.112,.126,7.648,i*2.359,4.774,-4.213,glow())
 box(q,13.279,1.433,.528,0,4.351,0,midnight)
 label(q,club[1]+'    /    KULÜP MAĞAZASI',9.68,1.037,.717,4.33,.276,null,ivory)
 poster(q,1.124,1.124,-5.417,4.354,.278,emblem)
 box(q,13.251,.073,.127,0,3.621,.248,flat(club[3],1.719))
 desk(q,0,-6.56,4.064)
 poster(q,1.794,1.794,0,2.577,-8.374,emblem)
 label(q,'TRİBÜN FORMASI   •   '+cash(outfit('support').price),3.02,.41,0,.617,-6.142,ink,ivory)
 label(q,'27   •   '+cash(outfit('support').price),1.915,.229,-4.61,.607,-.024,ink,ivory)
}

// Three independent lanes per gate. A scanned ticket admits exactly one
// supporter. The arms swing with that person's actual progress.
function turnstile(p,x,z,last){
 const frame=trim()
 // Adjacent lanes share a single housing. Only the entry side has a pad.
 for(const s of last?[-1,1]:[-1]){
  const u=x+s*1.032
  box(p,.666,1.061,.962,u,.563,z,frame,.044)
  box(p,.712,.153,1.023,u,1.159,z,ink,.047)
  for(let j=-1;j<=1;j++)box(p,.176,.091,.048,u,.679+j*.172,z+.49,midnight)
 }
 box(p,.273,.075,.298,x-.758,1.261,z+.436,ink,.016)
 box(p,.216,.017,.244,x-.758,1.304,z+.446,flat(ice,.79),.006)
 const arm=group(scene,x-.658,.899,z)
 const status=flat(lime).clone()
 const led=box(scene,.329,.104,.043,x-.898,1.142,z+.527,status)
 const screen=box(scene,.178,.011,.198,x-.758,1.319,z+.446,status)
 screen.castShadow=false
 led.castShadow=false
 const axis=new T.Vector3(.707,-.707,0).normalize()
 cyl(arm,.129,.129,.182,0,0,0,steel).rotation.z=-PI/4
 const dir=new T.Vector3(.997,0,0)
 for(let j=0;j<3;j++){
  const b=dir.clone().applyAxisAngle(axis,j*2*PI/3)
  beam(arm,[0,0,0],b.toArray(),.034,frame,9)
  beam(arm,b.clone().multiplyScalar(.85).toArray(),b.toArray(),.04,ink,9)
 }
 batch(arm)
 return (step,open)=>{
  arm.quaternion.setFromAxisAngle(axis,-step*2*PI/3)
  status.color.set(step>.001?'#58ff97':open?'#48bce1':'#ffa444').multiplyScalar(1.79)
 }
}
function gate(p,x,index){
 const frame=trim(),letter=index?'B':'A',arms=[]
 for(const s of [-1,1]){
  box(p,.372,5.5,7.136,x+3.646*s,2.652,-27.22,finish('lining',midnight))
  box(p,.394,5.121,.183,x+3.646*s,2.429,-23.613,frame)
  box(p,.086,4.962,.116,x+3.537*s,2.531,-23.492,glow())
  for(let j=0;j<3;j++)box(p,.044,3.621,.076,x+s*3.413,1.92,-25.698-j*1.214,flat(ice,1.63))
 }
 // Past the readers, the aisle forks behind the outside walls. The
 // camera can see the approach but never the end of the walking tracks.
 floor(p,6.898,7.155,x,.022,-27.286,finish('rubber','#253955',4,5))
 floor(p,14.83,4.272,x,.022,-32.997,finish('floor','#75818b',7,2))
 box(p,14.818,.147,7.991,x,4.28,-31.292,steel)
 box(p,14.958,4.35,.249,x,2.159,-35.139,finish('lining','#254961',5,1))
 box(p,14.393,.614,.173,x,1.175,-34.883,midnight)
 box(p,14.393,.061,.129,x,1.563,-34.756,flat(ice,1.17))
 for(const s of [-1,1]){
  box(p,.327,4.221,4.537,x+s*7.092,2.146,-32.952,steel)
  box(p,3.385,4.298,.216,x+s*5.213,2.133,-30.718,midnight)
  box(p,.096,3.85,.107,x+s*2.98,2.184,-34.778,glow())
  box(p,.051,.006,5.518,x+3.22*s,.026,-28.09,flat(ice,.76))
  for(let j=0;j<2;j++){
   const u=x+s*(1.79+j*.342)
   for(const v of [-1,1])box(p,.089,.596,.053,u,2.31+v*.191,-34.865,flat(lime,1.615)).rotation.z=s*v*.76
  }
 }
 for(let i=0;i<4;i++){
  const z=-28.013-i*1.89
  box(p,6.748,.117,.374,x,4.156,z,ink)
  box(p,5.48,.06,.177,x,4.087,z,flat(i%2?ice:ivory,1.733))
 }
 label(p,letter+'1',2.214,1.82,x,2.767,-34.929,null,ivory)
 box(p,6.34,.593,.089,x,3.497,-28.89,midnight)
 label(p,'←    101 – 106     /     107 – 112    →',5.818,.529,x,3.49,-28.829,ink,ivory)
 fixedLamp(scene,x,3.952,-32.285,34,6.451,{width:5.27})
 box(p,7.32,1.672,.608,x,4.297,-23.81,midnight)
 label(p,letter+'1    /    '+(index?'DOĞU':'BATI'),6.837,1.242,x,4.26,-23.497,midnight,lime)
 for(const [i,lane] of [0,-2.064,2.064].entries()){
  const u=x+lane
  arms.push(turnstile(p,u,gateZ,lane>0))
  box(p,1.794,.389,.091,u,3.226,-24.112,ink)
  label(p,letter+'1   •   0'+[2,1,3][i],1.743,.344,u,3.226,-24.056,ink,ivory)
  label(p,'ÇIKIŞ    ↑',1.743,.344,u,3.226,-24.166,'#105343',ivory,PI)
  for(const s of [-1,1])box(p,.54,.008,.098,u+s*.215,.023,-22.772,ivory).rotation.y=-s*.548
 }
 fixedLamp(scene,x,3.425,-25.65,26,7.13,{width:5.4})
 return arms
}

export function arenaDoors(w,club,emblem){
 const p=group(),team=group(p,0,0,-23.25)
 const readers=playerEntrance(team,w)
 for(const s of [-1,1]){
  box(team,.391,4.96,5.51,s*5.656,2.497,-5.472,midnight)
  for(let i=0;i<7;i++)box(team,.068,3.173,.073,s*5.424,1.662,-2.904-i*.57,flat(ice,1.58))
 }
 box(team,11.67,1.314,.48,0,4.456,-.64,midnight)
 label(team,'TAKIM GİRİŞİ',9.578,.977,0,4.367,-.387,null,ivory)
 fixedLamp(scene,0,3.56,-25.891,24,8.621,{width:8.6})
 tickets(p,club,emblem);shop(p,club,emblem)
 const gates=bays.map((x,i)=>gate(p,x,i))
 flattenShell(p);batch(p);combineInterior(p)
 return {readers,gates}
}
