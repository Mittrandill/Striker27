import {T,PI,scene,group,mesh,box,ell,cyl,beam,blob,flat,finish,label,poster,floor,canvasMat,glow,batch,lightString,random,cos,sin,quality,tex,hypot,abs,min,max,arc} from './engine.js'
import {tree,Leaves,sage,GroundFlowers} from './foliage.js'
import {townMaterials,house,shopBack,flowers} from './townhouse.js'

import {upperTown} from './upper-town.js'
import {lots} from './lots.js'
import {merchants,shopStops} from './shops.js'
import {storefront} from './storefront.js'
import {residents} from './life.js'
import {produce} from './shore.js'
import {awningCloth} from './canvas-shades.js'
import {gift} from './poyraz-sign.js'
import {marketGoods} from './market-goods.js'
import {gardens} from './garden.js'
import {marketPost,festoon} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {fountain} from './fountain.js'
import {pavingRing} from './compass-stones.js'
import {clockTower} from './clock-tower.js'
import {avenues} from './passage.js'
const cream='#ebd9b4',copper='#407266',iron='#233437',wood='#83512d'
export const stops=[
 ['square','Atlas Meydanı',0,-17.25],['fruit','Meyve pazarı',-14,-16.14],
 ['juice','Limonatacı',14,-16.14],['clock','Saat kulesi',0,-29.7],['park','Bloom Parkı',29,-22.5],...shopStops,
 ['vineyard','Vine Parkı',-28,-22.34],['lane','Pine Yolu',0,-56.41],
 ['sedir','Cedar Evleri',-31,-94.15],['kiremit','Terra Sokak',12,-92],
 ['avlu','Muse Avlusu',26.39,-99.21],['dutlu','Linden Avlu',45.23,-84.82],
 ['station','Aster Garı',0,-125],['bus','Pine Yolu durağı',-36,-51.7]]
function pennants(p,x,z,x2,z2,h,seed=1){
 const span=hypot(x-x2,z-z2),n=Math.ceil(span/.6),q=group(p,x,h,z)
 q.rotation.y=Math.atan2(z-z2,x2-x)
 const shades=['#efb539','#e5634c','#fae5b9','#429b9c','#386e95']
 const bulbs=[],sag=t=>-.074*span*sin(t*PI)
 for(let i=0;i<n;i++){
  const a=i/n,b=(i+1)/n,mid=(i+.5)/n
  beam(q,[a*span,sag(a),0],[b*span,sag(b),0],.012,iron,5)
  const flag=cyl(q,.216,0,.414,mid*span,sag(mid)-.182,.034,shades[(i+seed)%5],3)
  flag.scale.z=.067;flag.rotation.x=-.23-.15*sin(i*3)
  if(i%2===0){
   ell(q,.05,.066,.05,b*span,sag(b)-.059,0,flat('#ffcb77',4),6)
   bulbs.push([b*span,sag(b)-.084,.022])
  }
 }
 lightString(q,bulbs)
 batch(q)
}
function market(t,s){
 const x=s*14,z=-18.16,q=group(t.root,x,0,z)
 t.world.wall(x,z,4.49,2.21,false)
 const post=finish('walnut','#dfba8b')
 for(const i of [-1,1])for(const j of [-1,1])box(q,.087,2.7,.085,i*2.14,1.359,j*.995,post)
 awningCloth(q,4.732,1.268,-1.18,2.637,.284,17,s<0?'#c34732':'#e7b023')
 for(const side of [-1,1]){
  const u=side*2.14
  beam(q,[u,2.595,1.289],[u,2.908,-1.162],.047,post)
  beam(q,[u,1.905,.978],[u,2.692,.28],.039,post)
  beam(q,[u,1.989,-.988],[u,2.777,.115],.038,post)
  for(const h of [.139,.968,1.071,2.342,2.589])
   box(q,.106,.054,.103,u,h,.995,finish('bronze','#ae7748'))
 }
 festoon(q,[-2.16,2.492,.694],[2.16,2.492,.694],9,.147,0)
 fixedLamp(scene,x,2.367,z+.731,2.967,5.291,{width:3.466,cone:.638})
 box(q,3.652,.534,.078,0,2.341,1.326,finish('timber','#754134'),.018)
 box(q,3.618,.509,.061,0,2.341,1.346,finish('bronze','#c4964e'),.018)
 box(q,4.44,.821,.83,0,.445,.62,post)
 for(let i=-10;i<=10;i++)box(q,.183,.762,.061,i*.207,.452,1.037,post)
 box(q,4.53,.094,1.07,0,.902,.65,post)
 const nameplate=label(q,s===-1?'VERDE   •   MANAV':'TAZE   LİMONATA',3.546,.483,0,2.341,1.384,'#244335',cream)
 const banner=s>0?gift(q,nameplate):null
 marketGoods(q,s)
 blob(q,0,.012,0,7.5,4,.67);batch(q)
 const shutter=group(q)
 box(shutter,4.32,1.4,.049,0,1.585,1.23,'#335858')
 for(let j=0;j<13;j++)box(shutter,4.358,.022,.048,0,.95+j*.105,1.254,'#507273')
 label(shutter,'07.00   —   20.00',2.26,.408,0,1.67,1.292,'#152b30',cream)
 batch(shutter)
 t.world.npc(x,z-.15,s===-1?0:4,0,s===-1?'fruit':'juice')
 const o=t.world.walkers.at(-1)
 t.world.hotSpot(x,z+1.317,s===-1?'fruit':'juice',s===-1?'Elma al · €35':'Limonata al · €65',1.96)
 const spot=t.world.hot.at(-1)
 spot.open=()=>t.open
 if(s<0){
  t.world.hotSpot(produce.x,z+1.317,'grocer','Mutfak alışverişi',1.93)
  t.world.hot.at(-1).open=spot.open
 }
 return {o,shutter,banner}
}
// Recess the soil inside the coping. The stone courses and every joint
// use the same centre as the tree, its obstacle and its contact shadow.
function treeBed(p,x,z){
 const q=group(p,x,0,z)
 const count=16,step=2*PI/count
 const sock=finish('masonry','#eee2ce',3.3,.173)
 cyl(q,1.396,1.422,.099,0,.016,0,finish('stonework','#b39e83'),32)
 cyl(q,1.352,1.385,.259,0,.183,0,sock,32)
 cyl(q,1.378,1.361,.071,0,.319,0,finish('concrete','#b9a682'),32)
 cyl(q,1.237,1.237,.042,0,.337,0,finish('loam','#d3baa0',1.56,1.56),32)
 const rim=[[1.425,.293],[1.434,.306],[1.434,.389],[1.416,.405],
  [1.228,.405],[1.212,.389],[1.212,.304]].map(([r,y])=>new T.Vector2(r,y))
 const warm=['#e9ddc0','#fdf0d6','#efe2cf','#f5e9d0']
 for(let k=0;k<count;k++){
  const section=new T.LatheGeometry(rim,3,k*step+.003,step-.006)
  const tex=section.attributes.uv
  const offset=random(k+17)
  for(let i=0;i<tex.count;i++)tex.setXY(i,tex.getX(i)*.321+offset,tex.getY(i)*.234+offset)
  mesh(q,section,finish('marble',warm[(k*3+(k>>2))%4]),0,0,0)
 }
 const foliage=new Leaves(),petals=new GroundFlowers()
 const blooms=z< -19?['#fcaf83','#f2e4bc','#f57368']:['#ef896b','#ffcf8a','#fff0c9']
 for(let i=0;i<15;i++){
  const angle=i*2*PI/15+.19*x
  const r=.855+.119*random(53+i*z),h=.291+.253*random(x+i*71)
  const u=r*cos(angle),v=r*sin(angle)
  foliage.bush(u,.347,v,.349,h,quality?22:13,i*41+z,i%3?sage:undefined)
  if(i%3!==1)petals.cluster(u,.334+h*.817,v,.167,.083,.155,quality?8:4,blooms[(i>>1)%3])
 }
 foliage.finish(q)
 const near=group(q)
 near.userData.near=quality?26:15
 petals.draw(near)
 scene.userData.contacts?.base(x,z,1.428,1.428,1.428,.197,.732)
 batch(q)
}

function plaza(t){
 const p=t.root
 pavingRing(p)
 const stone=finish('setts','#ffe9cf',12.3,6.51)
 floor(p,41.8,22.13,0,-.015,-21,stone)
 for(const s of [-1,1]){
   for(let j=0;j<2;j++){
    box(p,41.27,.012,.114,0,-.003,-21+s*(10.42-j*.259),'#9a7454')
    box(p,.115,.012,20.84,s*(20.53-j*.26),-.003,-21,'#9a7454')
   }
   floor(p,4.93,14,s*10.45,-.014,-4.4,finish('setts','#dbcabb',1.65,4.68))
   for(const j of [-1,1])box(p,.079,.013,13.98,s*10.45+j*2.39,-.002,-4.4,wood)
   for(const z of [-1.2,-6.96]){
    const x=s*14.59
    cyl(p,.038,.047,1.583,x,4.552,z+.37,iron)
    ell(p,.088,.126,.088,x,5.318,z+.37,'#cd984a',8)
    pennants(p,7*s,z,x,z+.37,5.145,z< -2?2:4)
   }
   cyl(p,.036,.036,2.37,6.96*s,5.016,-8.62,iron)
   pennants(p,6.96*s,-8.62,20*s,-14.4,6.037)
   for(let j=0;j<3;j++){
    const x=s*(8.03+j*2.369)
    cyl(p,.084,.114,.71,x,.353,.116,iron)
    cyl(p,.092,.092,.055,x,.559,.116,cream)
    t.world.wall(x,.116,.18,.18,false)
    scene.userData.contacts?.base(x,.116,.117)
   }
   const sign=group(p,7.442*s,0,1.586)
   cyl(sign,.051,.067,2.94,0,1.47,0,iron)
   for(const [j,name] of ['↑  MEYDAN','↑  PAZAR',s===1?'↑  FORM EV':'↑  PULSE'].entries()){
    label(sign,name,1.57,.359,0,2.697-j*.396,.057,j===1?'#8c4934':'#235854','#ffedc9')
    box(sign,1.591,.376,.065,0,2.697-j*.396,0,wood)
   }
   t.world.wall(7.442*s,1.586,.149,.146)
   scene.userData.contacts?.base(7.442*s,1.586,.112)
   t.world.wall(s*8.81,-5.88,.753,.762,false)
   tree(p,s*8.81,-5.88,.644)
   for(const z of [-12.97,-25.792]){
    const x=11.8*s
    tree(p,x,z,1.16)
    treeBed(p,x,z)
    t.world.wall(x,z,2.53,2.53,false)
   }
 }
 for(const z of [-14.4,-26.74]){
  // Keep every pole next to a planting bed, clear of the fountain approaches.
  const mid=z< -20?-25.792:-12.97
  pennants(p,-20,z,-10.24,mid,6.037)
  pennants(p,-10.24,mid,10.24,mid,6.037,4)
  pennants(p,10.24,mid,20,z,6.037)
  for(const x of [-20,-10.24,10.24,20]){
   const v=abs(x)<11?mid:z
   marketPost(p,x,v)
   scene.userData.contacts?.base(x,v,.168)
   t.world.wall(x,v,.18,.18)
   fixedLamp(scene,x,4.2,v,9.78,8.17,{cone:.877})
   floor(p,9.68,9.68,x,.012,v,t.world.pools)
  }
 }
}
export class Town{
 constructor(world){
  this.root=group()
  this.world=world;this.blocks=[];this.materials=townMaterials()
  const p=this.root
  avenues(this)
  upperTown(this)
  for(const lot of lots)house(this,...lot)
  for(const [i,x] of [-28,-14,0,14,28].entries())if(i)shopBack(p,x,i%2?-33:0,this,i)
  this.shops=merchants.map((s,i)=>storefront(this,s,i))
  plaza(this)
  this.time=clockTower(this);this.splash=fountain(this)
  this.sellers=[market(this,-1),market(this,1)]
  gardens(this)
  this.residents=residents(this)
  this.lamp=new T.PointLight(0xffb86d,0,13.5)
  this.clockLamp=new T.PointLight(0xffb864,0,11)
  this.clockLamp.position.set(0,5.3,-29.52)
  scene.add(this.lamp,this.clockLamp)
  batch(p)
  this.near=[]
  p.updateMatrixWorld(true)
  p.traverse(o=>{
   if(o.userData.near){
    const {x,z}=o.getWorldPosition(new T.Vector3())
    this.near.push({q:o,x,z,range:o.userData.near})
   }
  })
 }
 area(x,z){
  if(abs(x+36)<2.75&&abs(z+51.7)<1.72)return 'Pine Yolu · 27G'
  if(z< -116)return abs(x)<12?'Aster Garı':'Union Çarşısı'
  if(z< -68){
   if(abs(x)<2.61)return 'Cedar Geçidi'
   if(abs(x-26.39)<4.8&&z< -96.1)return 'Muse Avlusu'
   if(abs(x-45.23)<4.8&&z> -87.9)return 'Linden Avlu'
   return x<0?'Cedar Evleri':'Terra Sokak'
  }
  if(z< -54.9||z< -53.7&&abs(x)>2)return 'Pine Yolu'
  if(abs(x)<3&&z< -31.9&&z> -47.1)return 'Meridian Geçidi'
  if(abs(x)>47.7)return x>0?'Jasmine Sokak':'Laurel Sokak'
  if(abs(x)>38||z< -44)return 'Çevre yolu'
  if(abs(x)>21&&z< -29.8)return x>0?'Oliva Yokuşu':'Fig Sokağı'
  if(z< -29&&abs(x)<6)return 'Saat kulesi'
  if(x>21&&z< -14)return 'Bloom Parkı'
  if(x< -21)return 'Vine Parkı'
  if(z< -10)return abs(x)>10&&z> -22?'Semt pazarı':'Atlas Meydanı'
  return x>0?'Citrus Sokak':'Baker Sokak'
 }
 update(dt,clock,c,light){
  for(const {q,x,z,range} of this.blocks)q.visible=hypot(x-c.x,z-c.z)<range
  for(const {q,x,z,range} of this.near)q.visible=(x-c.x)**2+(z-c.z)**2<range*range
  for(const shop of this.shops)shop(c.date,light,clock)
  this.time(c.date,light)
  this.updateYard?.(this.world.weather.climate)
  for(const exhibit of this.yardCases)exhibit(c)
  const occupied=this.world.onSwing&&this.world.pose==='sit'
  const angle=(occupied?.139:.009)*sin(clock*Math.sqrt(9.81/1.776))
  this.swing.rotation.x+=(angle-this.swing.rotation.x)*(1-Math.exp(-dt*7))
  this.open=c.date%1440>=7*60&&c.date%1440<20*60
  for(const {o,shutter,banner} of this.sellers){
   shutter.visible=!this.open
   if(!o.agenda)o.closed=!this.open
   banner?.(c)
  }
  this.residents(dt,clock,c)
  this.clockLamp.intensity=(1-light)*32
  if(c.z< -69){
   // Reuse the plaza lamp outside its range. Fade between adjacent posts
   // to avoid a visible light jump at the midpoint of a block.
   let pole=this.upperLamps[0]
   for(const x of this.upperLamps)if(abs(x-c.x)<abs(pole-c.x))pole=x
   const dz=c.z+92,offset=abs(dz)
   this.lamp.position.set(pole,3.984,-92+Math.sign(dz)*2.753)
   this.lamp.intensity=16*(1-light)*max(0,1-abs(pole-c.x)/9)*min(1,offset)*min(1,max(0,(15-offset)*.2))
  }else if(c.z<5){
   if(abs(c.x)<34&&c.z> -55)this.splash(clock,light)
   const near=abs(c.x)<15.12,px=(c.x<0?-1:1)*(near?10.24:20)
   const pz=c.z< -20.6?(near?-25.792:-26.74):(near?-12.97:-14.4)
   this.lamp.position.set(px,4.04,pz)
   this.lamp.intensity=19*(1-light)*max(0,1-(px-c.x)**2/35)*max(0,1-(pz-c.z)**2/46)
  }else this.lamp.intensity=0
  this.railService(c,light)
 }
}
