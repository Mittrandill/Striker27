import {at,smooth,turn} from './country-path.js'
import {T,PI,cos,sin,random,quality,group,mesh,floor,box,beam,cyl,label,finish,flat,batch,glow} from './engine.js'
import {GroundFlowers,Leaves,sage,tree} from './foliage.js'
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
 box(p,.362,.055,1.062,head.x,5.3,head.z,flat('#ffedc0',2.34)).rotation.y=yaw
 lights.push(glow(p,head.x,5.23,head.z,2.9,2.3,'#ffdb91',.59))
 w.wall(u,v,.41,.41)
}

function layby(w,p){
 const timber=finish('timber','#87522f')
 floor(p,19.5,6.4,326,-.009,-51.1,finish('plaza','#d3be9f',6,2))
 for(let j=0;j<=3;j++)box(p,.089,.007,2.83,315.6+6.61*j,.005,-57.66,cream)
 for(let j=0;j<8;j++)box(p,1.15,.007,.081,316+j*2.78,.005,-59.67,cream)
 // The timber shade and both benches face out towards the southern hills.
 for(const s of [-1,1]){
  const x=326+s*4
  for(const t of [-1,1]){
   const u=x+t*1.78
   box(p,.19,2.73,.19,u,1.36,-52.81,timber)
   box(p,.282,.387,.284,u,.192,-52.81,'#b4c0be')
   beam(p,[u,1.96,-52.81],[u,2.66,-51.68],.085,timber)
   w.wall(u,-52.81,.31,.31)
   box(p,.134,.438,.52,x+t*.91,.218,-52,ink)
   box(p,.103,.894,.092,x+t*.91,.485,-52.25,ink)
  }
  for(let n=0;n<4;n++)box(p,2.48,.068,.122,x,.46,-52.21+n*.14,timber)
  for(let n=0;n<3;n++)box(p,2.48,.112,.07,x,.61+n*.15,-52.28,timber)
  w.wall(x,-52,2.48,.65,false)
  w.hotSpot(x,-52,'roadBench','Yol kenarında dinlen',1.35)
 }
 for(const z of [-52.84,-51.73])box(p,12.15,.18,.172,326,2.69,z,timber)
 for(let j=0;j<33;j++)box(p,.164,.115,2.88,320+j*.375,2.83,-52.18,timber)
 for(const x of [316.87,335.1]){
  cyl(p,.049,.068,2.38,x,1.2,-54.65,ink)
  label(p,'P',.66,.66,x,2.11,-54.65,blue,cream,PI)
  w.wall(x,-54.65,.157,.157)
 }
}

const lamps=[166,192,219,244,267,290,313,338,360,382,405,431,454,464]
const signs=[
 [176,1,[['↑    SERVİLİ MEZARLIĞI',pine],['↑    GÜNEŞ ÇİFTLİĞİ',blue]]],
 [262,1,[['←    SERVİLİ MEZARLIĞI',pine],['↑    GÜNEŞ ÇİFTLİĞİ',blue]]],
 [296,-1,[['SERVİLİ MEZARLIĞI   →',pine],['↑    YAMAÇ AVM',blue]]],
 [305,1,[['P    SEYİR CEBİ    →',blue]]],
 [425,1,[['←    GÜNEŞ ÇİFTLİĞİ',pine]]],
 [459,-1,[['GÜNEŞ ÇİFTLİĞİ   →',pine],['↑    YAMAÇ AVM',blue]]]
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
  if(a===304)layby(w,p)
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
   w.streetLight.intensity=dark*51*(1-best*.01)
  }
 }
}
