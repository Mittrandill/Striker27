import {overlook} from './kemer-overlook.js'
import {at,smooth,turn} from './country-path.js'
import {T,PI,cos,sin,random,quality,group,mesh,box,beam,cyl,label,finish,scene,batch,glow} from './engine.js'
import {GroundFlowers,Leaves,sage,tree} from './foliage.js'
import {frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {surfaceWeather} from './weather-surfaces.js'

const cream='#f2ead4',ink='#233437',ochre='#d89b47',pine='#145944',blue='#255484'
const half=3.7,walk=1.6
const junctions=[[280,-63,9],[443,-49,11]]
const crossings=[172,270,433]

// The additional verge width is a pull-off with tapered entry and exit.
// Flare both kerbs at the east end to form a full-width turning head.
function edge(x,s){
 if(x>465)return s*(half+(9.2-half)*smooth((x-465)/16))
 if(s>0&&x>306&&x<345)return half+3.65*smooth(Math.min(1,(x-306)/9,(345-x)/9))
 return s*half
}
function footway(x){
 return x>465?walk-.84*smooth((x-465)/16):walk
}

// The same sweep handles paved strips, kerb returns and the turning head.
// Use world-space UVs to join the asphalt across the side-road seams.
function strip(p,n,point,y,m){
 const xyz=[],uv=[],index=[]
 for(let j=0;j<=n;j++){
  for(let s=0;s<2;s++){
   const {x,z}=point(j/n,s)
   xyz.push(x,y,z);uv.push(x/3.2,-z/3.2)
  }
  if(!j)continue
  const k=j*2,a=(k-2)*3
  const cross=(xyz[a+5]-xyz[a+2])*(xyz[a+6]-xyz[a])-(xyz[a+3]-xyz[a])*(xyz[a+8]-xyz[a+2])
  if(cross>0)index.push(k-2,k-1,k,k,k-1,k+1)
  else index.push(k-2,k,k-1,k,k+1,k-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 // Road markings share a rigid detail batch with the kerbs. Keep the
 // batch's shadow flag independent of the asphalt and stone ground.
 mesh(p,g,m,0,0,0,m===cream)
}
function kerb(p,a,b,low=false){
 const dx=b.x-a.x,dz=b.z-a.z
 const color=['#b7b3aa','#d1cabc','#bab5ab'][Math.abs(Math.floor(a.x+a.z))%3]
 box(p,Math.hypot(dx,dz)-.012,low?.028:.106,.146,(a.x+b.x)/2,.001,(a.z+b.z)/2,color).rotation.y=-Math.atan2(dz,dx)
}

function junction(p,x,z,len,road,paving){
 // Quarter-circle kerbs round the north corners of the T. The footpath
 // follows the smaller concentric arc without crossing the side street.
 const radius=3,corner=6.2
 const arc=(t,s,offset=0)=>({
  x:x+s*(corner-(radius-offset)*sin(t*PI/2)),
  z:z-half-radius+(radius-offset)*cos(t*PI/2)
 })
 strip(p,12,(t,k)=>arc(t,k?1:-1),-.004,road)
 const straight=(t,d)=>({x:x+d,z:z-half-radius-t*(len-half-radius)})
 strip(p,1,(t,k)=>straight(t,k?3.2:-3.2),-.004,road)
 for(const s of [-1,1]){
  strip(p,12,(t,k)=>arc(t,s,k*walk),.002,paving)
  strip(p,1,(t,k)=>straight(t,s*(3.2+(walk-.1*t)*k)),.002,paving)
  for(let j=0;j<9;j++)kerb(p,arc(j/9,s),arc((j+1)/9,s))
  for(let j=0;j<4;j++)kerb(p,straight(j/4,s*3.2),straight((j+1)/4,s*3.2))
 }
 box(p,2.71,.008,.23,x-1.45,.004,z-half-.59,cream)
 for(let j=-4;j<=4;j++)box(p,.32,.008,1.61,x+j*.657,.004,z-half-2.16,cream)
 // One through lane in each direction. The two small branches of
 // the arrows both point north, towards the cemetery or the farm.
 for(const side of [-1,1]){
  const u=x-side*12.96,v=z+1.8*side
  box(p,2.85,.006,.144,u,.004,v,cream)
  box(p,.145,.006,1.09,u,.004,v-.478,cream)
  for(const k of [-1,1]){
   box(p,.877,.006,.154,u+side*1.081,.004,v+k*.202,cream).rotation.y=k*side*.525
   box(p,.665,.006,.141,u+k*.168,.004,v-.812,cream).rotation.y=PI/2+k*.524
  }
 }
}
function turningHead(p,road,paving){
 const arc=(t,r)=>({x:turn+r*sin(t*PI),z:-49-r*cos(t*PI)})
 strip(p,48,(t,k)=>arc(t,k?9.2:.001),-.004,road)
 strip(p,48,(t,k)=>arc(t,9.2+.76*k),.002,paving)
 strip(p,48,(t,k)=>arc(t,8.78+.095*k),.004,cream)
 for(let j=0;j<30;j++)kerb(p,arc(j/30,9.2),arc((j+1)/30,9.2))
}

function carriageway(p,a,b){
 const road=finish('road','#9e9690'),paving=finish('stone','#e4dac6')
 const sweep=(lo,hi,offset,y,m)=>strip(p,Math.ceil(hi-lo),(t,k)=>{
  const x=lo+(hi-lo)*t
  return at(x,offset(x,k))
 },y,m)
 sweep(a,b,(x,k)=>edge(x,k?1:-1),-.004,road)
 for(const s of [-1,1]){
  const joint=junctions.find(([x])=>x>a&&x<b)
  const parts=s<0&&joint?[[a,joint[0]-6.2],[joint[0]+6.2,b]]:[[a,b]]
  for(const [lo,hi] of parts){
   sweep(lo,hi,(x,k)=>edge(x,s)+s*k*footway(x),.002,paving)
   sweep(lo,hi,(x,k)=>edge(x,s)-s*(.42-.095*k),.004,cream)
   const count=Math.ceil(hi-lo)
   for(let j=0;j<count;j++){
    const x=lo+(hi-lo)*j/count,u=lo+(hi-lo)*(j+1)/count
    kerb(p,at(x,edge(x,s)),at(u,edge(u,s)),crossings.some(v=>Math.abs(v-x)<2.3))
   }
  }
 }
 for(let x=a;x<b;x++){
  if(x%4!==0||x<163||x>465||crossings.some(v=>Math.abs(v-x)<3.1)||junctions.some(([v])=>Math.abs(v-x)<5))continue
  const {z,yaw}=at(x)
  box(p,1.94,.006,.109,x,.003,z,cream).rotation.y=yaw
 }
 for(const [x,z,l] of junctions)if(a<x&&x<b)junction(p,x,z,l,road,paving)
 if(b===turn)turningHead(p,road,paving)
 for(const x of crossings)if(a<x&&x<b){
  const {z}=at(x)
  for(let j=-2;j<=2;j++)box(p,.331,.006,6.12,x+j*.684,.003,z,cream)
  for(const side of [-1,1])for(let j=-4;j<=4;j++)
   box(p,.22,.013,.436,x+j*.309,.015,z+4.17*side,ochre)
 }
}

function routes(w,p,x,side,lines){
 const pos=at(x,7.4*side),angle=pos.yaw-side*PI/2
 const {x:u,z:v}=pos
 cyl(p,.067,.082,3.25,u,1.62,v,ink,10)
 w.wall(u,v,.23,.23)
 for(const [i,[line,tone]] of lines.entries()){
  const y=3.04-i*.705
  box(p,3.75,.666,.099,u,y,v,cream).rotation.y=angle
  label(p,line,3.664,.595,u+sin(angle)*.056,y,v+cos(angle)*.056,tone,cream,angle)
 }
}
function lamp(w,p,x,side,lights){
 const {x:u,z:v,yaw}=at(x,side*5.64)
 const head=at(x,side*3.22)
 const steel=finish('enamel',ink)
 cyl(p,.061,.101,5.28,u,2.62,v,steel,9)
 cyl(p,.158,.194,.46,u,.23,v,steel,9)
 cyl(p,.176,.179,.073,u,.403,v,ochre,9)
 beam(p,[u,4.87,v],[head.x,5.46,head.z],.064,steel)
 beam(p,[u,4.34,v],[(u+head.x)/2,5.14,(v+head.z)/2],.044,steel)
 box(p,.46,.127,1.16,head.x,5.39,head.z,steel).rotation.y=yaw
 box(p,.362,.055,1.062,head.x,5.3,head.z,frosted()).rotation.y=yaw
 fixedLamp(scene,head.x,5.222,head.z,29,12.8,{cone:.965})
 lights.push(glow(p,head.x,5.23,head.z,2.9,2.3,'#ffdb91',.59))
 w.wall(u,v,.41,.41)
}

const lamps=[166,192,219,244,267,290,313,338,360,382,405,431,454,464]
const signs=[
 [176,1,[['↑    CYPRESS MEZARLIĞI',pine],['↑    SOLIS ÇİFTLİĞİ',blue]]],
 [262,1,[['←    CYPRESS MEZARLIĞI',pine],['↑    SOLIS ÇİFTLİĞİ',blue]]],
 [296,-1,[['CYPRESS MEZARLIĞI   →',pine],['↑    ALTIS AVM',blue]]],
 [305,1,[['P    KEMER SEYİR YERİ    →',blue]]],
 [425,1,[['←    SOLIS ÇİFTLİĞİ',pine]]],
 [459,-1,[['SOLIS ÇİFTLİĞİ   →',pine],['↑    ALTIS AVM',blue]]]
]
function verges(w,p,near,a,b){
 const plants=new Leaves(),flowers=new GroundFlowers()
 for(let x=a;x<b;x++)for(const s of [-1,1]){
  if(x<167||x>464||s<0&&junctions.some(([v])=>Math.abs(x-v)<7)||s>0&&x>304&&x<346)continue
  const seed=x+s*541
  const pos=at(x,s*(6.4+random(seed)*1.65))
  if(x%15===(s<0?5:12)&&!signs.some(([v])=>Math.abs(v-x)<5)){
   tree(p,pos.x,pos.z,.81+.28*random(seed+19),x%30<15?'plane':'olive')
   w.wall(pos.x,pos.z,.47,.47)
  }
  if(random(seed+5)>.44){
   const height=.33+.58*random(seed-1)
   plants.bush(pos.x,-.053,pos.z,.65,height,quality?18:10,seed,sage)
   if(random(seed+8)>.63)flowers.cluster(pos.x,height*.69,pos.z,.39,.137,.34,9,x%2?'#eb9932':'#fff0c8')
  }
  if(x%9===0&&!lamps.some(v=>Math.abs(v-x)<1.9)){
   const {x:u,z}=at(x,s*5.76)
   box(p,.119,.802,.108,u,.39,z,cream)
   box(p,.127,.212,.118,u,.642,z,ink)
   box(p,.136,.103,.082,u,.653,z,s>0?'#e75233':cream)
   w.wall(u,z,.14,.14,false)
  }
 }
 plants.finish(near,false);flowers.draw(near)
}

export function countryRoad(w,parent){
 const parts=[],lights=[]
 const breaks=[158,205,257,304,346,385,428,465,turn]
 for(let j=1;j<breaks.length;j++){
  const a=breaks[j-1],b=breaks[j],p=group(parent),near=group(p)
  carriageway(p,a,b)
  verges(w,p,near,a,b)
  for(const [i,x] of lamps.entries())if(a<=x&&x<b)lamp(w,p,x,i%2||x===313||x===338?-1:1,lights)
  for(const [x,s,lines] of signs)if(a<=x&&x<b)routes(w,p,x,s,lines)
  if(a===304)overlook(w,w.static)
  batch(p)
  parts.push({p,near,x:(a+b)/2,z:at((a+b)/2).z})
 }
 return c=>{
  for(const {p,near,x,z} of parts){
   const d=(c.x-x)**2+(c.z-z)**2
   p.visible=d<165**2
   near.visible=d<63**2
  }
  const dark=Math.max(0,1-2*surfaceWeather.value.w)
  let best=100,point
  for(const light of lights){
   const {x,z}=light.position,d=(x-c.x)**2+(z-c.z)**2
   light.visible=dark>0&&d<64**2
   if(d<best){best=d;point=light.position}
  }
  if(point&&dark>0){
   w.streetLight.position.copy(point)
   w.streetLight.intensity=dark*19*(1-best*.01)
  }
 }
}
