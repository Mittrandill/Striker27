import {scene,group,cam,PI,box,cyl,beam,floor,blob,label,finish,flat,batch,combineInterior} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {clad} from './house-fabric.js'
import {bayCentre,centreGate,liftHeight} from './civic-sites.js'

const {abs,min,max}=Math
const navy='#203945',pine='#146264',cream='#eee8d6',yellow='#e7ae40',iron='#40464a'
function pallet(p,x,h){
 const q=group(p,x,h,0),dark=finish('oxide','#717673'),rim=finish('enamel',yellow)
 box(q,3.08,.132,5.782,0,-.071,0,dark)
 for(const side of [-1,1]){
  box(q,.067,.083,5.771,side*1.483,.023,0,rim)
  box(q,.622,.018,5.226,side*.864,.009,0,finish('rubber','#313a3b'))
  for(let i=-6;i<=6;i++)box(q,.521,.015,.022,side*.864,.023,i*.387,'#727778')
  box(q,.076,.211,2.621,side*1.474,-.176,0,iron)
  box(q,.681,.099,.115,side*.884,.051,-2.371,rim)
 }
 box(q,3.091,.128,.077,0,-.05,2.902,rim)
 for(let i=-4;i<=4;i++)box(q,.153,.126,.017,i*.334,-.052,2.947,iron).rotation.z=.48
 batch(q)
 return q
}
// The driver steps clear before the pallet moves. A stationary cage takes a
// single saved car and its contents, no substitute mesh or duplicate car.
export function vineParking(w){
 const {x,z}=bayCentre,p=group(scene,x,0,z),building=group(p)
 p.rotation.y=PI/2
 const tile=finish('brick','#aa7659'),stone=finish('brushed','#b2a897'),timber=finish('timber','#ba8e64')
 const metal=finish('enamel',navy),paint=finish('enamel',pine)
 const wall=(u,v,a,b,high=true)=>w.wall(x+v,z-u,b,a,high)
 wall(0,-2.933,10.134,.178)
 clad(building,10.129,6.937,.187,0,3.449,-2.924,tile)
 floor(building,10.302,7.212,0,-.004,.621,finish('brushed','#999589',4,3))
 for(const s of [-1,1]){
  const u=3.431*s
  wall(u,.042,3.074,5.916)
  wall(5.047*s,-.052,.181,5.834)
  for(let j=-9;j<=9;j++){
   box(building,.135,6.666,.116,5.109*s,3.451,.292*j,timber).rotation.y=s*.426
  }
  for(let j=0;j<=3;j++){
   const y=j*2.262
   box(building,3.233,.167,5.842,u,y-.075,.033,stone)
   if(j<3){
    pallet(building,u,y+.079)
    for(const h of [.218,.531])box(building,3.102,.042,.031,u,y+h,2.849,metal)
    for(const k of [-1,1])box(building,.049,.49,.051,u+.993*k,y+.271,2.849,metal)
   }
   box(building,3.424,.137,.184,u,y+.038,2.979,metal)
   box(building,.242,.114,5.924,5.021*s,y+.052,0,metal)
  }
 }
 for(const u of [-4.997,-1.728,1.728,4.997]){
  wall(u,2.503,.218,.981)
  for(const v of [2.728,-2.716]){
   box(building,.227,6.95,.359,u,3.431,v,metal)
   for(const h of [1.146,3.377,5.671]){
    box(building,.137,2.03,.461,u,h,v,paint)
    box(building,.064,1.533,.019,u,h,v+.239,cream)
   }
  }
  for(const s of [-1,1])box(building,.042,6.819,5.606,u+.084*s,3.344,0,metal)
 }
 // Protection gates on the inner lift with a driver's pedestrian exit.
 for(const side of [-1,1]){
  wall(side*1.738,-.47,.172,4.81)
  for(const z of [-2.221,2.182])cyl(building,.04,.04,6.86,side*1.56,3.353,z,iron)
  for(const y of [.102,2.345,4.607]){
   box(building,3.091,.069,.143,0,y+1.863,-2.621,flat('#fff2c9',1.321))
   for(let j=0;j<2;j++)beam(building,[side*1.607,y+.091+j*2,2.698],[side*1.607,y+2.046-j*1.963,-2.747],.052,metal)
  }
  box(building,.524,2.183,.377,side*4.958,1.063,2.857,tile)
  label(building,'P',.392,.434,side*4.958,1.744,3.051,'#215d8e',cream)
  fixedLamp(scene,x+2.609,2.011,z-side*3.017,3.88,5.941)
 }
 const a=pallet(p,0,.032)
 // Side doors are a deliberate visual barrier when lifts are idle.
 for(const s of [-1,1]){
  const r=3.43*s
  for(let j=0;j<3;j++){
   label(building,(s<0?'A':'C')+(j+1),.401,.205,r,j*2.265+.188,3.101,pine,cream)
  }
 }
 box(building,10.638,.257,6.349,0,6.937,.021,stone)
 box(building,10.514,.148,6.224,0,7.103,.011,metal)
 box(building,10.437,.662,.281,0,6.792,3.081,paint)
 box(building,10.481,.046,.303,0,6.418,3.071,yellow)
 label(building,'VINE   /   KATLI OTOPARK',6.948,.552,0,6.786,3.233,pine,cream)
 for(const s of [-1,1])label(building,'P',.479,.523,4.589*s,6.797,3.232,'#205187',cream)
 box(building,3.309,.289,.13,0,2.289,2.982,metal)
 label(building,'B  ·  ARAÇ ASANSÖRÜ',2.338,.232,0,2.287,3.054,navy,cream)
 const kiosk=group(building,-2.026,0,3.042)
 wall(-2.031,3.118,.456,.278)
 box(kiosk,.414,1.41,.222,0,.713,.022,navy,.029)
 box(kiosk,.458,.131,.262,0,1.342,.029,yellow)
 box(kiosk,.32,.268,.024,0,1.036,.14,iron)
 label(kiosk,'B 3',.262,.181,0,1.032,.157,navy,'#61ffd8')
 box(kiosk,.168,.057,.044,0,.753,.133,'#0c171d')
 box(kiosk,.112,.019,.049,0,.762,.158,flat('#caff9e',1.44))
 fixedLamp(scene,x+2.882,2.159,z,4.726,5.06)
 fixedLamp(scene,x+2.772,6.338,z,5.899,6.94)
 for(let i=0;i<6;i++)box(building,.729,.013,.083,0,.011,3.232+i*.165,cream)
 blob(building,0,.007,.32,10.633,6.872,.447)
 batch(building,true);combineInterior(building)
 w.hotSpot(centreGate.x,centreGate.z,'tower','Vine · Park asansörü',1.694)
 return {
  p,pallet:a,
  update(c){
   p.visible=abs(c.x-x)+abs(c.z-z)<88
   a.position.y=c.car?.store?liftHeight:.032
  },
  view(c,m,elapsed){
   const goesUp=!!c.car.store
   const t=min(1,max(0,(elapsed-.352)/3.215))
   const h=(goesUp?1-Math.cos(t*PI):1+Math.cos(t*PI))*.5
   const y=.032+(liftHeight-.032)*h
   a.position.y=m.position.y=y
   m.visible=p.visible=true
   cam.position.set(x+10.67+.485*h,1.602+y*.673,z-2.52+1.27*h)
   cam.lookAt(x+1.177,1.227+y,z+.233)
   return elapsed>=3.963
  }
 }
}
