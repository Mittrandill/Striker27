import {T,PI,scene,mesh,box,cyl,beam,ell,group,poster,finish,canvasMat,blob,random,sin,cos,batch,combineInterior} from './engine.js'
import {clad,face,flattenShell} from './house-fabric.js'
import {bale} from './hay.js'
import {dropLantern,signLight,glazedPane} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'

const milk='#f5ebd4',ink='#302724',rust='#963b2b'
const {hypot}=Math
const timber=c=>finish('timber',c)
const steel=c=>finish('bronze',c)

// Use the same roof pitch and corner boards for the henhouse and cowshed.
export function gable(p,x,z,width,depth,eave,rise,sill=0){
 const half=width*.5,front=z+depth*.5
 const red=finish('clapboard',rust),white=timber(milk),roof=steel('#485b60')
 const span=sill?.919:5.53,opening=sill?1.118:3.64
 const wing=.5*(width-span)
 for(const s of [-1,1]){
  clad(p,wing,eave,.17,x+s*(span+wing)*.5,sill+eave*.5,front-.085,red,true)
  clad(p,.17,eave,depth-.304,x+s*(half-.085),sill+eave*.5,z-.011,red,true)
 }
 clad(p,width,eave,.17,x,sill+eave*.5,z-depth*.5+.085,red,true)
 clad(p,span,eave-opening,.171,x,sill+(opening+eave)*.5,front-.086,red,true)
 box(p,width,.113,depth,x,sill-.012,z,finish(sill?'timber':'stone',sill?'#65462c':'#958570'))
 box(p,width,.106,depth,x,sill+eave-.061,z,timber('#552d20'))
 const y=sill+eave
 for(const s of [-1,1]){
  const end=z+s*depth*.5
  face(p,[[x-s*half,y,end],[x+s*half,y,end],[x,y+rise,end]],[0,0,width,0,half,rise],red)
  for(const k of [-1,1]){
   box(p,.15,eave+.12,.15,x+half*k,y-eave*.5,end,white)
   beam(p,[x,y+rise,end+s*.09],[x+k*(half+.26),y-.26*rise/half,end+s*.09],.088,white,5)
  }
  box(p,width,.146,.095,x,y,end+s*.06,white)
  const slope=Math.atan2(rise,half),length=hypot(half,rise)+.45
  const at=x+s*length*.5*cos(slope),height=y+rise-length*.5*sin(slope)
  box(p,length,.128,depth+.88,at,height,z,roof).rotation.z=-s*slope
  for(let u=-depth/2;u<=depth/2+.01;u+=.91)
   box(p,length,.079,.051,at,height+.074,z+u,roof).rotation.z=-s*slope
  box(p,length,.228,.112,at,height,front+.445,white).rotation.z=-s*slope
 }
 box(p,.176,.137,depth+.97,x,y+rise+.085,z,roof)
}

function barnWindow(p,x,y,z,w,h,angle){
 const q=group(p,x,y,z)
 q.rotation.y=angle
 const white=timber(milk),oak=timber('#673c28')
 box(q,w+.146,h+.158,.098,0,0,.046,oak)
 box(q,w,h,.036,0,0,.098,glazedPane()).castShadow=false
 for(const k of [-1,1]){
  box(q,.094,h+.135,.107,w*.5*k,0,.11,white)
  box(q,w+.15,.096,.159,0,k*h*.5,.104,white)
  box(q,.052,h,.051,w*.182*k,0,.123,white)
 }
 box(q,w,.063,.088,0,.156,.136,white)
 box(q,w+.211,.068,.225,0,-h*.5-.034,.167,oak)
 fixedLamp(scene,x,y,z,1.774,3.615,{angle,width:.549*w,front:true})
}
function slidingDoors(p,x){
 const white=timber('#e6ddbd'),steel=finish('enamel','#343b38'),brass=finish('bronze','#c69153')
 const rail=finish('oxide','#7a5e41')
 box(p,10.53,.118,.124,x,3.738,-108.59,rail)
 box(p,10.56,.046,.209,x,3.778,-108.61,steel)
 for(const s of [-1,1]){
  const a=x+3.398*s
  clad(p,2.76,3.59,.206,a,1.824,-108.723,finish('clapboard','#782a21'),true)
  for(const k of [-1,1]){
   const u=a+k*1.321,v=a+k*.964
   box(p,.121,3.603,.076,u,1.824,-108.582,white)
   box(p,2.766,.134,.079,a,1.824+k*1.719,-108.58,white)
   box(p,4.212,.128,.076,a,1.824,-108.589,white).rotation.z=.919*k
   box(p,.114,.454,.067,v,3.597,-108.503,steel,.011)
   cyl(p,.131,.131,.121,v,3.846,-108.542,steel,18).rotation.x=PI/2
   cyl(p,.063,.063,.051,v,3.846,-108.461,brass,8).rotation.x=PI/2
   for(const y of [.274,1.846,3.38]){
    box(p,.156,.16,.046,u,y,-108.531,steel)
    box(p,.496,.064,.038,u-.158*k,y,-108.526,steel)
    for(const dx of [0,.17,.313])cyl(p,.021,.021,.021,u-dx*k,y,-108.501,brass,6).rotation.x=PI/2
   }
  }
  const handle=a-1.112*s
  for(const y of [.918,1.26]){
   box(p,.097,.108,.109,handle,y,-108.574,steel,.016)
   beam(p,[handle,y,-108.542],[handle,y,-108.399],.027,brass)
  }
  beam(p,[handle,.918,-108.399],[handle,1.26,-108.399],.028,steel)
  for(const i of [0,1,2]){
   box(p,.105,.153,.396,x+(2.612+i*1.198)*s,3.756,-108.812,steel)
  }
 }
}
function feedStore(p,x,z){
 const oak=timber('#71462a'),board=timber('#b37b51'),iron=finish('enamel','#4b4436')
 clad(p,6.519,3.824,.14,x,1.912,z-5.586,finish('clapboard','#826247'),true)
 for(const s of [-1,1]){
  clad(p,.218,3.774,5.416,x+s*2.917,1.894,z-2.77,finish('clapboard','#9a603d'),true)
  for(let j=0;j<3;j++){
   const u=x+s*2.649,b=z-.123-j*2.58
   box(p,.208,3.684,.203,u,1.839,b,oak)
   beam(p,[u,2.774,b],[u-.811*s,3.646,b],.084,oak)
  }
  for(const h of [.363,.776,1.17])box(p,.121,.128,5.167,x+s*2.436,h,z-2.85,board)
  for(let i=0;i<3;i++){
   box(p,.137,1.386,.165,x+s*2.422,.698,z-.336-i*2.472,oak)
   box(p,.171,.047,.197,x+s*2.422,1.377,z-.336-i*2.472,iron)
  }
 }
 for(const v of [z-.195,z-2.681,z-5.28])
  box(p,5.51,.184,.212,x,3.66,v,oak)
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)
  bale(p,x-1.707+.981*i+.503*j,.048+.472*j,z-3.824,.146*random(i+21*j))
 for(const s of [-1,1]){
  bale(p,x+s*1.853,.046,z-1.006,.46*s)
  for(const v of [z-1.925,z-2.897]){
   const r=.332
   const u=x+s*1.924
   cyl(p,r,r,.832,u,.454,v,finish('timber','#925125'),16)
   for(const y of [.138,.489,.749])cyl(p,r+.012,r+.012,.061,u,y,v,iron,16)
  }
 }
 for(const [u,h] of [[-1.41,2.383],[-.81,2.817],[1.27,2.519]]){
  const ring=mesh(p,new T.TorusGeometry(.234,.029,5,30),finish('canvas','#d3a76b'),x+u,h,z-5.467)
  ring.scale.y=1.473
  cyl(p,.039,.039,.125,x+u,h+.321,z-5.463,iron,7).rotation.x=PI/2
 }
 dropLantern(p,x,2.944,z-2.61,1.06)
 beam(p,[x,3.215,z-2.61],[x,3.647,z-2.61],.016,iron)
 fixedLamp(scene,x,2.941,z-2.629,7.721,6.4,{cone:.416,clip:[397.16,402.85,-114.7,-108.885]})
 for(let i=0;i<116;i++){
  const u=x+2.344*sin(i*16.817),v=z+.81-5.13*random(i+2)
  box(p,.122,.004,.013,u,v>z?.008:.048,v,i%2?'#d7a957':'#b78c4b').rotation.y=i
 }
}

function plate(p){
 const green=finish('enamel','#154538'),wood=timber(milk),brass=steel('#ddbf82')
 box(p,6.192,1.062,.27,400,4.897,-108.826,green,.033)
 for(const s of [-1,1]){
  box(p,6.24,.052,.294,400,4.897+s*.521,-108.823,wood)
  box(p,.053,1.079,.294,400+s*3.098,4.897,-108.823,wood)
  for(const k of [-1,1])ell(p,.039,.039,.02,400+s*3,4.897+k*.42,-108.676,brass,8)
 }
 const sign=canvasMat(1280,196,(g,w,h)=>{
  g.fillStyle='#164434';g.fillRect(0,0,w,h)
  g.fillStyle=milk;g.textAlign='center';g.font='bold 123px Georgia'
  g.fillText('SOLIS  ÇİFTLİĞİ',w*.5,144,w-49)
 },false)
 poster(p,5.926,.903,400,4.897,-108.688,sign)
 for(const x of [398.05,401.95]){
  signLight(p,x,5.433,-108.699,.202)
  fixedLamp(scene,x,5.3,-108.149,2.313,3.167,{width:1.419,cone:.573})
 }
}

function grainSilo(w,p,x,z){
 const galvanized=steel('#b4c1bd'),green=steel('#6b837b')
 const iron=finish('enamel','#39433f'),rusted=finish('oxide','#ad8051')
 const wall=[]
 for(let j=0;j<=156;j++){
  const y=.947+5.574*j/156
  const r=2.253+.027*sin(PI*j*.5)
  wall.push(new T.Vector2(r,y))
 }
 const sheet=new T.LatheGeometry(wall,44)
 const uv=sheet.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*4,uv.getY(j)*2)
 mesh(p,sheet,galvanized,x,0,z)
 cyl(p,2.274,.36,1.38,x,.86,z,green,44)
 cyl(p,.29,2.422,1.42,x,7.197,z,green,44)
 cyl(p,.34,.34,.28,x,7.97,z,galvanized,20)
 cyl(p,.258,.45,.192,x,8.173,z,green,20)
 for(let j=0;j<12;j++)cyl(p,2.294,2.294,.044,x,1.136+.486*j,z,green,44)
 for(let k=0;k<11;k++){
  const t=k*2*PI/11
  const a=cos(t),b=sin(t)
  beam(p,[x+.31*a,7.931,z+.31*b],[x+2.457*a,6.478,z+2.457*b],.034,galvanized,5)
  beam(p,[x+2.286*a,6.512,z+2.286*b],[x+2.286*a,.863,z+2.286*b],.022,green,5)
  for(let j=0;j<6;j++)
   ell(p,.031,.039,.031,x+2.311*a,1.136+.972*j,z+2.311*b,iron,6)
 }
 const stone=finish('masonry','#96724a')
 for(const s of [-1,1]){
  for(const k of [-1,1]){
   const u=x+s*1.44,v=z+k*1.44
   box(p,.19,1.64,.19,u,.82,v,green)
   box(p,.474,.208,.474,u,.103,v,stone,.016)
   beam(p,[u,.117,v],[u-1.176*s,.875,v],.052,green)
  }
  box(p,.055,7.524,.055,x+s*.259,3.8,z+2.454,iron)
  for(const y of [.911,2.303,3.694,5.118,6.281])
   box(p,.071,.071,.287,x+s*.261,y,z+2.341,iron)
 }
 for(let j=0;j<20;j++)box(p,.565,.054,.066,x,.312+.339*j,z+2.454,iron)
 for(const angle of [0,PI*.25,PI*.5,PI*.75,PI]){
  const u=x+.461*cos(angle),v=z+2.454+.571*sin(angle)
  box(p,.038,5.371,.049,u,4.887,v,rusted)
 }
 for(let j=0;j<7;j++){
  const ring=mesh(p,new T.TorusGeometry(.461,.029,5,18,PI),rusted,x,2.238+.879*j,z+2.454)
  ring.rotation.x=PI/2
  ring.scale.y=1.24
  for(const s of [-1,1])box(p,.277,.05,.052,x+.368*s,2.238+.879*j,z+2.454,iron)
 }
 box(p,1.177,.099,1.127,x,6.613,z+1.904,iron,.017)
 // A fill pipe with elbow joints at the elevator and along the roof.
 const path=new T.CatmullRomCurve3([[-2.538,1.09,.353],[-2.538,2.74,.353],[-2.538,5.841,.353],[-2.536,6.515,.353],[-2.401,6.891,.35],[-1.63,7.376,.278],[-.53,7.974,.172],[-.183,7.97,0]].map(row=>new T.Vector3(...row)))
 mesh(p,new T.TubeGeometry(path,34,.116,10,false),green,x,0,z)
 for(let j=0;j<5;j++)cyl(p,.143,.143,.086,x-2.538,1.199+1.261*j,z+.353,rusted,12)
 box(p,.671,.91,.637,x-2.53,.539,z+.353,rusted,.026)
 for(let k=0;k<5;k++)box(p,.524,.035,.04,x-2.53,.411+k*.101,z+.679,iron)
 blob(p,x,.012,z,7.91,7.84,.684)
 w.wall(x,z,4.51,4.93)
}

export function barn(w,parent){
 const p=group(parent),x=400,z=-115,white=timber(milk)
 gable(p,x,z,15,12,4.4,3.47)
 w.wall(x,z,15.25,12.28)
 const stone=finish('masonry','#ccba98')
 for(const s of [-1,1]){
  clad(p,4.837,.57,.242,x+5.178*s,.28,-109.019,stone)
  clad(p,.159,.568,11.82,x+7.516*s,.28,z-.119,stone)
  barnWindow(p,x+s*5.711,2.59,-109,1.194,1.251,0)
  for(let j=0;j<4;j++)
   barnWindow(p,x+s*7.51,2.63,z-4.3+2.84*j,1.88,1.421,s*PI/2)
  for(let j=0;j<3;j++)box(p,.108,3.759,.212,x+s*7.452,2.443,z-2.824+j*2.84,white)
  const u=x+5.079*s
  box(p,.122,.362,.551,u,4.186,-108.812,steel('#5e5343'))
  dropLantern(p,u,3.83,-108.536,.971)
  fixedLamp(scene,u,3.83,-108.536,5.879,7.16,{cone:.594,front:true})
  box(p,.121,1.143,.121,x+.839*s,6.297,-108.915,white)
  box(p,1.841,.104,.184,x,6.302+s*.589,-108.942,white)
 }
 box(p,1.658,1.136,.106,x,6.302,-108.956,glazedPane()).castShadow=false
 for(let k=-3;k<=3;k++)box(p,1.621,.065,.097,x,6.308+k*.143,-108.85,ink).rotation.x=.44
 slidingDoors(p,x)
 feedStore(p,x,-109)
 plate(p)
 grainSilo(w,p,416,-118)
 flattenShell(p);batch(p);combineInterior(p)
}
