import {PI,group,box,cyl,beam,flat,label,floor,blob,finish,batch,sin,cos,poster,canvasMat,quality,mat} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'

const teal='#22534c',iron='#233437',ochre='#b48d4f',ivory='#f4e5d1',oak='#674631'
const trackZ=-134

function dial(p){
 const d=group(p,0,5.579,3.781)
 cyl(d,.808,.828,.184,0,0,0,teal,36).rotation.x=PI/2
 cyl(d,.753,.753,.043,0,0,.101,ochre,36).rotation.x=PI/2
 cyl(d,.704,.704,.048,0,0,.127,flat('#fceac1',1.24),36).rotation.x=PI/2
 for(let i=0;i<60;i++){
  const a=i*PI/30
  box(d,i%5?.011:.045,i%5?.044:.137,.021,.6*sin(a),.6*cos(a),.154,iron).rotation.z=-a
 }
 cyl(d,.049,.056,.104,0,0,.207,ochre,12).rotation.x=PI/2
 batch(d)
 const hands=[60,720].map((_,i)=>{
  const arm=group(d,0,0,.183+i*.023)
  arm.userData.moving=true
  const len=i?.381:.553
  box(arm,i?.067:.038,len+.112,.022,0,len/2-.056,0,iron)
  return arm
 })
 return date=>{
  hands[0].rotation.z=-date*PI/30
  hands[1].rotation.z=-date*PI/360
 }
}

function arcade(t){
 const x=0,z=-125.5,q=group(t.root,x,0,z),shell=group(q),fine=group(q)
 const brick=finish('brick','#ebc699'),lime=finish('limewash','#f9e5c3')
 const wall=(u,v,w,d,high)=>t.world.wall(x+u,z+v,w,d,high)
 // A two-sided clock hall, with an uninterrupted passage to the platform.
 const centre=group(shell);centre.rotation.y=PI/2
 pitchedRoof(centre,t.materials,7.21,5.31,6.512,0,lime,false)
 for(const s of [-1,1]){
  const wing=group(shell,5.807*s,0,0)
  pitchedRoof(wing,t.materials,6.31,6.239,3.91,1,lime,false)
  clad(wing,6.27,3.84,6.198,0,1.897,0,brick)
  wall(s*5.807,0,6.27,6.2)
  box(wing,6.373,.587,6.338,0,.284,0,'#ae7e5e')
  box(wing,6.423,.113,6.379,0,.597,0,ivory)
  for(const dir of [-1,1]){
   const facade=group(wing,0,0,dir*3.117)
   facade.rotation.y=dir>0?0:PI
   for(const u of [-1.843,0,1.843]){
    const warm=u*s<0
    box(facade,1.39,2.177,.084,u,1.837,0,ivory)
    box(facade,1.176,1.981,.079,u,1.857,.083,teal)
    box(facade,1.031,1.854,.036,u,1.856,.137,warm?t.materials.windows.warm:t.materials.windows.cool)
    for(const y of [1.336,2.21])box(facade,1.079,.049,.061,u,y,.165,teal)
    box(facade,.043,1.876,.061,u,1.855,.165,teal)
    box(facade,1.534,.134,.262,u,.815,.119,ivory)
    box(facade,1.539,.113,.216,u,2.941,.078,ivory)
   }
   for(const j of [-1,1])box(facade,.299,3.264,.184,j*2.931,2.047,.046,ivory)
   box(facade,6.266,.193,.183,0,3.322,.073,ivory)
  }
  // Corner panels leave a clear width of four metres under the arch.
  clad(shell,.54,6.446,7.149,s*2.416,3.217,0,lime)
  wall(s*2.416,0,.542,7.15)
  clad(shell,5.14,2.206,.248,0,5.391,3.456*s,lime)
  for(const dir of [-1,1]){
   box(shell,.542,2.589,.512,s*2.241,1.299,dir*3.471,brick)
   box(shell,.668,.154,.647,s*2.241,2.527,dir*3.471,ivory)
   box(shell,.654,.387,.597,s*2.241,.193,dir*3.471,ivory)
   wall(s*2.241,dir*3.471,.56,.57)
   for(let j=0;j<8;j++){
    const a=(j+.5)*PI/16
    // Fill the spandrel above the arch, retaining the open silhouette.
    const u=(j+.5)*2.143/8,h=4.5-2.56-Math.sqrt(Math.max(0,1.948**2-u*u))
    if(h>.003)box(shell,.271,h,.242,u*s,4.5-h/2,dir*3.466,lime)
    box(shell,.459,.423,.484,s*2.079*sin(a),2.556+2.079*cos(a),dir*3.506,j%2?ivory:'#ebcca1').rotation.z=-s*a
   }
  }
  box(shell,.171,3.871,7.168,s*1.998,4.544,0,teal)
  for(const dx of [1.447,1.698]){
   box(shell,.046,1.525,.092,dx*s,5.611,3.719,teal)
  }
  beam(shell,[s*2.881,6.502,3.885],[0,7.79,3.885],.091,teal)
  for(const v of [-2.759,2.759]){
   box(fine,.202,.538,1.224,s*2.011,.269,v*.744,oak)
   box(fine,.404,.088,1.291,s*1.916,.529,v*.744,oak)
   wall(s*1.916,v*.744,.406,1.294,false)
  }
 }
 for(const y of [4.823,6.433])box(shell,5.434,.091,.227,0,y,3.617,teal)
 for(const u of [-2.159,2.159]){
  box(shell,.396,1.542,.185,u,5.607,3.63,teal)
  for(let j=0;j<8;j++)box(fine,.314,.058,.138,u,5.105+j*.144,3.743,ivory).rotation.x=.31
 }
 box(shell,2.72,.149,.412,0,4.78,3.745,ochre)
 box(shell,4.654,.067,6.701,0,4.934,0,teal)
 for(const v of [-2.63,0,2.63]){
  cyl(fine,.014,.014,.983,0,4.434,v,iron,7)
  cyl(fine,.091,.314,.179,0,3.894,v,teal,12)
  cyl(fine,.261,.156,.176,0,3.756,v,flat('#ffda9c',1.921),12)
 }
 const clock=dial(q)
 box(shell,4.652,.761,.113,-5.779,3.373,3.33,ochre)
 label(q,'B E B E K   G A R I',4.574,.704,-5.779,3.378,3.399,teal,ivory)
 box(shell,4.652,.761,.113,5.779,3.373,3.33,ochre)
 label(q,'27G   •   AKTARMA',4.574,.704,5.779,3.378,3.399,teal,ivory)
 // Brass-framed timetable and the ticket validator share a single stop.
 const board=canvasMat(640,380,g=>{
  g.fillStyle='#192925';g.fillRect(0,0,640,380)
  g.font='bold 40px Arial';g.fillStyle='#ffcf7c';g.fillText('BEBEK   /   HAT 27',36,64)
  g.font='bold 32px Arial'
  for(const [i,text] of ['BANLİYÖ  •  PERON 1','Kalkış her saat  :10  ve  :40','27G  •  Çamlı Yol','Ücretsiz aktarma   /   5 dk'].entries()){
   g.fillStyle=i%2?'#fff1cb':'#99dccf';g.fillText(text,36,132+i*67)
  }
 })
 box(shell,.108,1.49,2.47,2.091,1.59,0,ochre)
 poster(q,2.378,1.41,2.027,1.59,0,board,-PI/2)
 box(shell,.578,1.013,.691,-1.824,.506,.146,teal)
 box(shell,.584,.45,.61,-1.794,1.213,.146,ochre).rotation.z=-.14
 box(shell,.045,.223,.415,-1.477,1.247,.146,flat('#9bf8ce',1.15)).rotation.z=-.14
 wall(-1.821,.146,.747,.711,false)
 label(q,'27G   •   ÇAMLI YOL',2.354,.391,0,3.158,1.752,teal,ivory)
 for(const i of [-1,1])cyl(shell,.015,.015,1.578,i*.95,4.116,1.753,iron,6)
 floor(q,4.29,7.361,0,.007,0,finish('ceramic','#f2d6af',2,3))
 for(const i of [-1,1])box(shell,.079,.012,7.36,i*1.624,.015,0,teal)
 t.world.hotSpot(0,-125,'station','27G ile Çamlı Yol’a git · 5 dk',1.727)
 fine.userData.near=quality?38:24
 flattenShell(shell);batch(shell);batch(fine)
 t.blocks.push({q,x,z,range:82})
 return clock
}

function platform(t){
 const q=group(t.root,0,0,-130.422),shell=group(q),fine=group(q)
 floor(q,64,3.746,0,.006,0,finish('plaza','#ccc5ae',23,1.32))
 box(shell,64,.062,.314,0,.007,-1.724,'#e8b852')
 box(shell,64,.133,.168,0,-.032,-1.901,ivory)
 for(let i=-76;i<=76;i++)box(fine,.027,.024,.301,i*.418,.037,-1.707,iron)
 for(const step of [-1,1]){
  box(shell,37.07,.107,1.861,0,3.449,step*.861,teal).rotation.x=-step*.138
  box(shell,37.24,.121,.119,0,3.537,step*1.76,ochre)
  for(const u of [3.71,10.87,17.5]){
   const x=u*step
   cyl(shell,.094,.143,3.306,x,1.651,.017,teal,9)
   cyl(shell,.204,.227,.454,x,.229,.017,teal,9)
   for(const s of [-1,1]){
    beam(shell,[x,2.457,0],[x,3.439,1.424*s],.068,teal,6)
    beam(shell,[x,2.527,0],[x+1.311*s,3.191,0],.048,teal,6)
   }
   t.world.wall(x,-130.405,.372,.372)
   cyl(fine,.159,.164,.089,x,2.413,0,ochre,8)
   box(fine,1.749,.047,.162,x,3.189,-.682,flat('#ffe7ad',1.943))
  }
  box(shell,2.561,.469,.048,step*6.96,2.762,-1.117,ochre)
  for(const s of [-1,1])label(q,'BEBEK   /   1',2.485,.422,step*6.96,2.762,-1.117+s*.032,teal,ivory,s<0?PI:0)
  for(const u of [-.872,.872])box(shell,.023,.606,.022,step*6.96+u,3.211,-1.117,iron)
 }
 // Reuse the same gauge across sleepers, rails and wheelsets.
 const rails=group(t.root,0,0,trackZ)
 floor(rails,130,4.102,0,-.021,0,finish('road','#726b67',66,2))
 for(let i=-96;i<=96;i++)box(rails,.238,.078,2.337,i*.64,.029,0,i%2?'#634733':oak)
 for(const s of [-1,1]){
  box(rails,127,.138,.111,0,.127,s*.718,finish('polished','#a69a86'))
  box(rails,127,.042,.162,0,.081,s*.718,iron)
 }
 for(let i=-3;i<=3;i++){
  const x=i*18
  box(rails,.116,5.554,.122,x,2.752,-2.318,iron)
  box(rails,.087,.105,2.874,x,5.443,-.988,iron)
  beam(rails,[x,4.326,-2.318],[x,5.443,-.371],.04,iron)
 }
 beam(rails,[-62,5.161,0],[62,5.161,0],.024,iron,5)
 beam(rails,[-62,5.444,0],[62,5.444,0],.024,iron,5)
 for(let j=-15;j<=15;j++)box(rails,.026,.289,.025,j*4,5.304,0,iron)
 for(const s of [-1,1]){
  const tunnel=group(rails,56*s,0,0)
  tunnel.rotation.y=-s*PI/2
  for(const dir of [-1,1]){
   box(tunnel,1.547,4.957,32,dir*3.021,2.46,-15.96,finish('stonework','#6f6251'))
   box(tunnel,1.791,4.68,.501,dir*3.047,2.34,.044,'#bfa888')
   box(tunnel,1.986,.241,.592,dir*3.047,4.594,.044,ivory)
  }
  for(let i=-8;i<=8;i++){
   const a=i*PI/17
   box(tunnel,.543,1.261,32,2.734*sin(a),4.617+2.734*cos(a),-15.96,finish('stonework','#6f6251')).rotation.z=-a
   box(tunnel,.487,.873,.531,2.53*sin(a),4.617+2.53*cos(a),.064,i%2?ivory:'#ccb696').rotation.z=-a
  }
  box(tunnel,6.2,7.15,.031,0,3.57,-31,iron)
  t.world.wall(68*s,trackZ,25,7.7)
 }
 fine.userData.near=36
 flattenShell(rails);batch(rails);batch(shell);batch(fine)
 t.blocks.push({q,x:0,z:-130,range:85},{q:rails,x:0,z:trackZ,range:88})
}

function train(t){
 const p=group(t.root,0,0,trackZ)
 p.userData.moving=true
 const coat=mat('#226358',.36,.32),trim=mat('#f2e4c6',.36,.32)
 const glass=t.materials.pane.clone()
 glass.userData.surface='trainWindow'
 for(const dir of [-1,1]){
  const q=group(p,dir*7.71)
  q.rotation.y=dir===1?0:PI
  box(q,15.076,2.844,2.773,0,2.28,0,trim,.219)
  box(q,15.144,.721,2.808,0,1.215,0,coat,.144)
  box(q,14.611,.183,2.451,0,3.73,0,iron,.061)
  box(q,13.74,.461,2.183,0,.782,0,iron)
  for(const s of [-1,1]){
   for(const dx of [-.66,.66]){
    const x=4.71*s+dx
    cyl(q,.421,.421,1.617,x,.612,0,iron,14).rotation.x=PI/2
   }
   box(q,14.858,1.183,.056,0,2.647,s*1.389,coat)
   box(q,14.761,.057,.068,0,1.907,s*1.387,mat('#d5a85b',.36,.32))
   for(const x of [-6.569,-3.367,-2.041,-.715,.611,1.937,3.263,6.588]){
    box(q,1.145,.965,.091,x,2.662,s*1.414,iron,.04)
    box(q,1.043,.863,.04,x,2.662,s*1.461,glass)
    box(q,1.084,.031,.046,x,2.868,s*1.489,iron)
   }
   for(const d of [-1,1]){
    const x=5.049*d
    box(q,1.778,2.538,.092,x,2.204,s*1.453,coat)
    for(const a of [-1,1]){
     box(q,.792,2.476,.062,x+.421*a,2.204,s*1.51,trim)
     box(q,.649,1.036,.052,x+.421*a,2.648,s*1.577,glass)
     box(q,.058,.248,.057,x+.124*a,1.697,s*1.562,iron)
     box(q,.731,.037,.048,x+.421*a,1.132,s*1.555,ochre)
     box(q,.641,.031,.038,x+.421*a,2.045,s*1.581,ochre)
    }
    box(q,1.888,.085,.249,x,.967,s*1.533,iron)
    box(q,1.774,.034,.119,x,1.016,s*1.592,ochre)
    box(q,1.589,.094,.083,x,.715,s*1.065,'#586063')
   }
   box(q,.072,1.156,1.19,7.549,2.646,s*.628,glass).rotation.z=.121
   cyl(q,.141,.141,.139,7.546,1.531,s*.948,flat(dir===1?'#fff2ba':'#de4639',2.15),12).rotation.z=PI/2
   beam(q,[1.913,3.831,s*.322],[.797,4.536,s*.322],.036,iron,6)
   beam(q,[.797,4.536,s*.322],[1.91,5.084,s*.322],.036,iron,6)
  }
  box(q,.061,.077,1.366,1.91,5.097,0,iron)
  box(q,2.11,.189,1.72,-2.28,3.913,0,'#637376')
  for(let j=-5;j<=5;j++)box(q,.041,.028,1.336,-2.28+j*.166,4.016,0,iron)
  label(q,'BEBEK   •   27',2.443,.327,7.54,3.431,0,iron,'#ebad55',PI/2)
  for(const s of [-1,1])label(q,'BEBEK   •   27',2.327,.327,.1,1.698,s*1.424,teal,ivory,s===1?0:PI)
 }
 box(p,.422,2.342,2.163,0,2.187,0,iron)
 blob(p,0,.163,0,31.51,4.15,.74)
 flattenShell(p);batch(p)
 return p
}

export function railway(t){
 // This strip closes the original paving at z = -120.3.
 floor(t.root,128,21.8,0,-.028,-131.2,finish('stone','#ede4d6',29,5))
 const tick=arcade(t),cars=train(t)
 platform(t)
 return (c,light)=>{
  cars.visible=c.z< -77&&Math.abs(c.x)<78
  if(c.z> -46)return
  tick(c.date)
  // A half-hour service. Stop for 10 game minutes and ease out of the
  // platform before picking up speed. The reset occurs inside the tunnels.
  const minute=c.date%30
  cars.position.x=minute<10?0:minute<20?.733*(minute-10)**2:-.733*(30-minute)**2
  if(c.z< -112&&Math.abs(c.x)<30){
   const stop=Math.abs(c.x)<13?0:Math.sign(c.x)*22
   const exposure=Math.max(0,1-Math.abs(c.x-stop)/11)
   t.lamp.position.set(stop,3.026,-123.447)
   t.lamp.intensity=exposure*(14+48*(1-light))*Math.min(1,Math.abs(c.z+112)/6)
  }
 }
}
