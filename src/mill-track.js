import {T,PI,scene,group,box,cyl,beam,mesh,poster,canvasMat,finish,blob,cos,sin,random,batch,quality} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {millSeat,trackAt} from './valley-layout.js'
import {quaySeat} from './promenade.js'
import {Leaves,GroundFlowers,sage} from './foliage.js'
import {dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {rim,lathe} from './meals.js'

const trim=()=>finish('bronze','#ae804d')
const timber=()=>finish('walnut','#cba36b')
const iron=()=>finish('enamel','#1b4143')
const rope=()=>finish('canvas','#967449')

function waymark(w,parent){
 const x=trackAt(-61.832)-2.896,z=-61.832
 const p=group(parent,x,0,z),oak=timber(),crown=finish('oxide','#365b52')
 for(const u of [-.756,.756]){
  clad(p,.139,2.331,.144,u,1.138,0,oak,true)
  box(p,.171,.311,.166,u,.148,0,iron())
  for(const h of [.29,.421,1.223])box(p,.174,.053,.176,u,h,0,trim())
 }
 const panel=out=>canvasMat(1024,376,(g,w,h)=>{
  g.fillStyle='#175058';g.fillRect(0,0,w,h)
  g.lineWidth=7;g.strokeStyle='#ecbe77';g.strokeRect(14,14,w-28,h-28)
  g.fillStyle='#f8e9c9';g.textAlign='center'
  g.font='bold 91px Georgia'
  g.fillText(out?'CYPRESS YOLU':'YEL DEĞİRMENİ',512,160,944)
  g.font='bold 64px Arial';g.fillStyle='#efc783'
  g.fillText(out?'‹  ÇİFTLİK       ALTIS  ›':'↑    45 m      •      1927',512,277,891)
 },false)
 box(p,2.144,.807,.201,0,1.786,0,crown)
 for(const s of [-1,1]){
  poster(p,2.07,.762,0,1.786,s*.104,panel(s<0),s<0?PI:0)
  clad(p,2.341,.142,.422,0,2.317,s*.166,crown).rotation.x=.302*s
 }
 for(const u of [-.785,.785])for(const y of [1.476,2.087])
  cyl(p,.021,.021,.063,u,y,.118,trim(),7).rotation.x=PI/2
 w.wall(x,z,2.087,.219)
 blob(p,0,.001,0,3.746,1.901,.661)
 fixedLamp(scene,x,2.257,z+.57,4.291,4.337,{width:1.687})
 batch(p)
}
function pathEdges(w,p){
 const wood=timber(),top=trim(),rock=finish('masonry','#cebc9d'),cap=finish('stonework','#d5c5a8')
 const herbs=new Leaves(),blooms=new GroundFlowers()
 for(const s of [-1,1]){
  for(const [j,z] of [-64,-77,-89,-101].entries()){
   const sign=(j+(s>0?1:0))%2===0
   const x=trackAt(z)+s*2.532
   if(sign){
    clad(p,.168,2.587,.173,x,1.279,z,wood,true)
    box(p,.224,.336,.243,x,.149,z,rock)
    for(const y of [.346,2.379,2.595])box(p,.187,.079,.194,x,y,z,top)
    const u=x-.552*s
    clad(p,1.014,.133,.148,x-.299*s,2.43,z,wood)
    beam(p,[x,1.934,z],[u,2.447,z],.049,wood,7)
    cyl(p,.021,.021,.223,u,2.298,z,top)
    dropLantern(p,u,1.907,z,1.026)
    fixedLamp(scene,u,1.938,z,10.447,7.697,{cone:.414})
    w.wall(x,z,.272,.272)
   }
   for(let k=0;k<21;k++){
    const a=2.396*k,f=1.162*Math.sqrt(random(j*231+k)),v=z+f*sin(a)
    const u=x+f*cos(a)*.612+trackAt(v)-trackAt(z)
    herbs.bush(u,-.048,v,.336,.377+.314*random(k),quality?10:6,k,sage)
    if(k%3===0){
     for(let m=0;m<4;m++)blooms.add(u+.136*sin(2.4*m),.338+.093*cos(k*2+m),v+.121*cos(2.4*m),.047+.032*random(k+m),
      (k+j)%3?'#f7e7bb':'#c9462a',.51)
    }
   }
  }
  // Short dry-stone runs, separated by openings to the groves.
  for(const [start,stop] of [[-68,-74],[-81,-86],[-93,-98]]){
   const at=z=>trackAt(z)+s*2.96
   const pieces=3*(start-stop)
   for(let j=0;j<pieces;j++){
    const za=start-j/3,zb=za-1/3,xa=at(za),xb=at(zb)
    const theta=Math.atan2(xb-xa,zb-za)
    const h=.447+.086*random(410+j+s+start),d=Math.hypot(xb-xa,zb-za)
    const x=(xa+xb)*.5,z=(za+zb)*.5
    clad(p,.419,h,d+.019,x,h*.5-.021,z,rock).rotation.y=theta
    box(p,.473,.134,d-.009,x,h+.018,z,cap).rotation.y=theta
    if(j%3===1)w.wall(x,z,.421+Math.abs(at(z+.5)-at(z-.5))*.61,1.029,false)
   }
  }
 }
 herbs.finish(p,false);blooms.draw(p)
}
function quern(p,x,z,angle,r=.897){
 const q=group(p,x,r-.073,z)
 q.rotation.order='YXZ';q.rotation.y=angle;q.rotation.x=-.174
 const stone=finish('concrete','#c1ad95'),groove=finish('concrete','#73685d')
 const g=new T.CylinderGeometry(r,r,.242,32,1,true)
 mesh(q,g,stone,0,0,0).rotation.x=PI/2
 mesh(q,new T.CylinderGeometry(.11,.11,.234,16,1,true).scale(-1,1,1),groove,0,0,0).rotation.x=PI/2
 for(const s of [-1,1]){
  const side=group(q,0,0,s*.121)
  side.rotation.y=s>0?0:PI
  mesh(side,new T.RingGeometry(.11,r,32),stone,0,0,0)
  for(const k of [.159,r*.933])mesh(side,new T.TorusGeometry(k,.011,5,36),groove,0,0,0)
  for(let i=0;i<9;i++){
   const arc=group(side)
   arc.rotation.z=i*PI/4.5
   for(let j=0;j<3;j++){
    const a=.132*j,b=.172+.133*j
    const len=Math.sqrt((r*.916)**2-a*a)-b
    box(arc,.015,len,.009,a,.5*len+b,.001,groove)
   }
  }
 }
 blob(p,x,.001,z,r*2.95,r*1.572,.728)
}
// An empty cut through the stones and a row of radial dressing marks
// make the grinding surfaces readable even in silhouette.
function cart(w,parent){
 const x=209.289,z=-105.926,q=group(parent,x,0,z)
 q.rotation.y=-.392
 const metal=iron(),wood=timber(),rimStone=trim(),cord=rope()
 for(let i=-2;i<=2;i++)clad(q,.226,.083,1.931,i*.231,.724,0,wood)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const h=.846+.158*j
   clad(q,.074,.123,2.013,s*.588,h,0,wood)
   clad(q,1.119,.123,.067,0,h,s*.921,wood)
  }
  for(const v of [-.883,.723])clad(q,.094,.606,.097,.635*s,.942,v,metal,true)
  const hub=group(q,.762*s,.553,.047)
  hub.rotation.y=s*PI/2
  for(const [r,h,m] of [[.497,.054,wood],[.546,.018,metal],[.141,.021,rimStone]]){
   mesh(hub,new T.TorusGeometry(r,h,6,24),m,0,0,0)
  }
  for(let k=0;k<6;k++)box(hub,.054,.947,.058,0,0,0,wood).rotation.z=k*PI/6
  cyl(hub,.113,.126,.253,0,0,.014,wood,12).rotation.x=PI/2
  cyl(hub,.074,.073,.038,0,0,.146,rimStone,12).rotation.x=PI/2
  beam(q,[s*.441,.649,-.876],[s*.441,.649,2.222],.056,wood)
  beam(q,[s*.441,.651,1.902],[s*.441,.651,2.256],.063,cord)
  beam(q,[s*.454,.738,1.114],[s*.454,.017,1.209],.053,metal)
 }
 for(const [i,[u,v,h]] of [[-.291,-.551,1.17],[.243,-.508,.879],[-.106,.267,1.01],[.309,.581,.769]].entries()){
  const sack=group(q,u,.742,v)
  sack.scale.set(.99,h,.961)
  sack.rotation.z=.142*sin(i*1.82)
  lathe(sack,[[.057,0],[.223,.013],[.293,.147],[.278,.463],[.218,.589],[.084,.683],[.081,.731],[.128,.792],[0,.768]],finish('canvas',i%2?'#c6aa7b':'#eedeba'),16)
  rim(sack,.086,.017,.692,cord)
  rim(sack,.088,.012,.716,cord)
  for(let j=0;j<2;j++)rim(sack,.283,.016,.411+.038*j,finish('canvas','#913f30'))
 }
 blob(q,0,.002,.272,3.889,4.51,.739)
 flattenShell(q);batch(q)
 w.wall(x,z,2.271,2.283,false)
 w.wall(x-.635,z+1.54,1.312,1.241,false)
}
export function millTrack(w,parent){
 const bed=group(parent)
 waymark(w,parent)
 pathEdges(w,bed);batch(bed)
 const p=group(parent)
 cart(w,parent)
 quern(p,199.322,-108.408,.858,.945)
 quern(p,200.726,-107.917,-.333,.687)
 w.wall(199.272,-108.409,1.239,1.481,false)
 w.wall(200.728,-107.911,1.387,.72,false)
 flattenShell(p);batch(p)
 const {x,z}=millSeat
 quaySeat(parent,x,z)
 w.wall(x,z,2.097,.736,false)
 w.hotSpot(x,z,'roadBench','Değirmen önünde dinlen',1.432)
 w.hot.at(-1).restPlace='Değirmen'
 fixedLamp(scene,x-.636,1.807,z-.553,3.868,5.627)
}
