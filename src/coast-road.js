import {T,PI,group,box,cyl,beam,mesh,floor,finish,label,flat,batch,cos,sin,random} from './engine.js'
import {tree,shrub} from './foliage.js'
import {limits} from './lots.js'

const ivory='#ede3ce',steel='#414e50',amber='#edaa3f'
const half=3.8,begin=39.6
const bend=143-begin,back=bend+PI*16.6,corner=back+65.7,spur=corner+5*PI
const end=spur+19.4

// Distance along the two-lane road in metres. The east hairpin and west
// approach are tangent to their straights. Positive offset is the outer kerb.
export function coastPoint(d,offset=0){
 let x,z,yaw
 if(d<bend){x=begin+d;z=9;yaw=0}
 else if(d<back){
  yaw=(d-bend)/16.6
  x=143+16.6*sin(yaw);z=-7.6+16.6*cos(yaw)
 }else if(d<corner){x=143-(d-back);z=-24.2;yaw=PI}
 else if(d<spur){
  yaw=PI+(d-corner)/10
  x=77.3+10*sin(yaw);z=-14.2+10*cos(yaw)
 }else{x=67.3;z=-14.2+d-spur;yaw=1.5*PI}
 return {x:x+offset*sin(yaw),z:z+offset*cos(yaw),yaw}
}

export const coastPath='M'+Array.from({length:133},(_,i)=>{
 const {x,z}=coastPoint(end*i/132)
 return x.toFixed(2)+' '+z.toFixed(2)
}).join(' L')+' V9'

function ribbon(p,a,b,left,right,y,material){
 const steps=Math.ceil((b-a)/.58),positions=[],uv=[],indices=[]
 for(let j=0;j<=steps;j++){
  const d=a+(b-a)*j/steps
  for(const side of [left,right]){
   const {x,z}=coastPoint(d,side)
   positions.push(x,y,z)
   uv.push((side-left)/3.21,d/3.21)
  }
  const k=2*j
  if(j)indices.push(k-2,k-1,k,k,k-1,k+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals()
 mesh(p,g,material,0,0,0,false)
}

function roadbed(w){
 const asphalt=finish('road','#998f88'),stone=finish('stone','#e9d7b9')
 const crossings=[57-begin,130-begin,back+13,back+48]
 // Independent blocks keep the far return leg out of the camera frustum.
 for(const [a,b] of [[0,42],[42,bend],[bend,back],[back,corner],[corner,end]]){
  const p=group(w.static)
  ribbon(p,a,b,-half,half,-.006,asphalt)
  if(a>=bend)ribbon(p,a,b,half,half+1.74,-.013,stone)
  if(a>=bend&&a<corner)ribbon(p,a,b,-half-1.58,-half,-.016,stone)
  const count=Math.ceil((b-a)/1.128),step=(b-a)/count
  for(let j=0;j<count;j++){
   const d=a+(j+.5)*step,{x,z,yaw}=coastPoint(d)
   const cross=crossings.some(value=>Math.abs(d-value)<1.848)
   const mouth=d<bend&&x>62.48&&x<72.14
   if(!cross&&!mouth&&j%3===1&&d>5&&d<end-2.56)
    box(p,1.441,.006,.089,x,.002,z,ivory).rotation.y=yaw
   for(const side of [-1,1]){
    // The filling station can be entered from either side of the block.
    const apron=side<0&&(d<bend&&x>62.72&&x<116.28||d>spur&&z> -9.62)||
     side>0&&d>back&&d<corner&&(Math.abs(x-100.8)<2.82||Math.abs(x-125)<3.26)
    if(apron||d<5.21)continue
    const stripe=coastPoint(d,side*3.418),curb=coastPoint(d,side*half)
    const arc=d<bend||d>=back&&d<corner||d>spur?1:1+side*half/(d<back?16.6:10)
    if(!cross)box(p,step*arc+.023,.006,.073,stripe.x,.002,stripe.z,ivory).rotation.y=yaw
    box(p,step*arc-.018,cross?.029:.103,.164,curb.x,0,curb.z,
     ['#b7b1a3','#d5cabb','#c5bcad'][j%3]).rotation.y=yaw
   }
  }
  batch(p)
 }
 const paint=group(w.static)
 for(const d of crossings){
  const {x,z}=coastPoint(d)
  for(let j=-2;j<=2;j++)box(paint,.327,.008,6.466,x+j*.619,.003,z,ivory)
  for(const side of [-1,1])for(let j=-5;j<=5;j++)
   box(paint,.176,.015,.322,x+.242*j,.009,z+4.12*side,'#e5b853')
 }
 for(const x of [65.43,69.18])box(paint,3.27,.007,.196,x,.004,4.89,ivory)
 for(const [d,side] of [[49-begin,1],[103-begin,-1],[137-begin,1],[back+6,1],[back+58,1],[spur+13,1]]){
  const {x,z,yaw}=coastPoint(d,1.842*side),q=group(paint,x,.003,z)
  q.rotation.y=yaw+(side<0?PI:0)
  box(q,2.24,.009,.157,-.08,0,0,ivory)
  for(const s of [-1,1])box(q,.963,.009,.152,.678,0,.236*s,ivory).rotation.y=s*.513
  batch(q)
 }
 batch(paint)
}

function quay(w){
 const p=group(w.static),iron='#233437'
 floor(p,104.8,12.74,114,-.017,19.18,finish('stone','#ede4d6',24,3))
 box(p,99.18,1.47,.38,117.09,-.74,25.61,finish('masonry','#9b917e',48,1))
 for(let x=67.5;x<166;x+=2.5){
  const width=Math.min(2.5,166-x)
  cyl(p,.047,.06,1.1,x,.53,25.75,iron,8)
  for(const y of [.39,.7,1.05])box(p,width,.038,.044,x+width*.5,y,25.75,iron)
 }
 for(const z of [13.272,23.626,24.168])box(p,104,.016,.089,114,-.001,z,z<14?'#a97f5c':ivory)
 batch(p)
}

function curveSigns(w){
 const p=group(w.static),post=finish('polished','#889394')
 // Outside the bend, small chevrons trace the arc without hiding the bay.
 for(const angle of [.42,.679,1.061,1.46,1.867,2.266,2.643]){
  const point=coastPoint(bend+angle*16.6,4.779)
  const x=Math.round(point.x*10)/10,z=Math.round(point.z*10)/10
  const q=group(p,x,0,z)
  q.rotation.y=angle-PI/2-.44
  cyl(q,.069,.116,1.54,0,.774,0,post,9)
  cyl(q,.168,.192,.371,0,.188,0,steel,9)
  box(q,1.094,.809,.082,0,1.59,0,ivory)
  for(const s of [-1,1]){
   box(q,1.016,.745,.016,0,1.59,.045*s,'#a52d23')
   for(const k of [-1,1])
    box(q,.552,.183,.019,-.018,1.59+.142*k,s*.056,ivory).rotation.z=k*.635
  }
  w.wall(x,z,.359,.359,false)
  batch(q)
 }
 for(const [x,z,yaw,name] of [
  [120.4,4.119,-PI/2,'İĞDE PARKI   •   10 m'],
  [136.4,13.373,-PI/2,'YAMAÇ CADDESİ   ↰'],
  [72.02,-14.674,PI,'↱   BEBEK MERKEZ'],
  [61.7,13.395,PI/2,'←   MEYDAN  •  SAHİL']
 ]){
  cyl(p,.052,.075,2.965,x,1.49,z,steel,9)
  const offset=(u)=>[x+sin(yaw)*u,z+cos(yaw)*u]
  const [u,v]=offset(.084),[a,b]=offset(.133)
  box(p,3.133,.617,.086,u,2.665,v,ivory).rotation.y=yaw
  label(p,name,3.056,.549,a,2.665,b,'#165648',ivory,yaw)
  w.wall(x,z,.176,.176)
 }
 batch(p)
}

function plantedEdge(w){
 // The two hills meet the playable lowland behind the houses. Low hedges
 // and cypress frame the roads while the centre of the hairpin stays open.
 for(let i=0;i<5;i++){
  const p=group(w.static),x=63+20.5*i
  for(let j=0;j<3;j++){
   const dx=x+2.52+6.09*j
   if(Math.abs(dx-100.8)<3.6||Math.abs(dx-125)<4)continue
   tree(p,dx,-37.22,.937+.28*random(dx),j%2?'olive':'cypress')
  }
  for(let j=0;j<16;j++){
   const u=x+1.281*j
   if(Math.abs(u-100.8)>3.7&&Math.abs(u-125)>4.25)shrub(p,u,0,-37.27,.983,.827+.47*random(j+x),24,j)
  }
 }
 const p=group(w.static)
 for(const [x,z,kind] of [[65.8,-32,'olive'],[69,-30.5,'cypress'],[153,-31.2,'olive'],
  [158,-28.4,'cypress'],[161,-25.8,'cypress'],[164.4,-22.3,'olive'],[164.54,11.42,'cypress'],
  [164.16,-30.6,'cypress'],[165.18,-27.84,'cypress'],[164.12,19.72,'cypress'],
  [161.34,14.18,'olive'],[157.98,19.8,'cypress'],[164.32,23.7,'olive']]){
  tree(p,x,z,.818+.165*random(x),kind)
  w.wall(x,z,.481,.481)
  for(let j=-1;j<=1;j++)shrub(p,x+j*.527,0,z,.549,.692,30,j,true)
 }
 for(const x of [84.54,110.73,125.91,142.85]){
  const z=13.28
  cyl(p,.063,.081,4.718,x,2.339,z,steel,9)
  cyl(p,.157,.184,.423,x,.217,z,steel,9)
  cyl(p,.136,.142,.049,x,.484,z,amber,9)
  beam(p,[x,4.3,z],[x,4.81,z-1.137],.051,steel)
  box(p,.326,.106,.83,x,4.71,z-1.324,steel)
  box(p,.237,.049,.756,x,4.639,z-1.322,flat('#ffe8b4',1.56))
  w.wall(x,z,.337,.337)
 }
 batch(p)
}

export function coastRoad(w){
 const height=limits.north-37
 w.wall(limits.side+1.45,-37-height/2,2.9,height)
 const p=group(w.static)
 floor(p,115,86.6,119.5,-.024,-17.7,finish('lawn','#c5c790',29,22))
 floor(p,46.12,25.39,93,-.012,-7.263,finish('plaza','#c6bdb0',18,10))
 floor(p,77,2.23,112,-.019,-28.9,finish('stone','#e9d7b9',23,1))
 floor(p,7.71,3.54,152.62,-.017,-7.92,finish('plaza','#ddc7ab',3,1))
 // A narrow garden boundary closes the backs of the existing houses.
 // The crossing at -21.06 connects directly to Yasemin Sokak.
 for(const [a,b] of [[-37,-22.19],[-19.93,3.83]]){
  const len=b-a,z=(a+b)*.5
  box(p,.46,.651,len,62.39,.315,z,finish('stonework','#c7b5a1'))
  box(p,.51,.099,len,62.39,.658,z,ivory)
  w.wall(62.39,z,.466,len,false)
  for(let j=0;j<len-.37;j+=.631)shrub(p,62.383,.661,a+.316+j,.372,.6,19,j)
 }
 floor(p,3.35,1.964,62.14,-.012,-21.06,finish('plaza','#dac6aa'))
 batch(p)
 roadbed(w);quay(w);curveSigns(w);plantedEdge(w)
}
