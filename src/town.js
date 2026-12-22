import {T,PI,scene,group,box,ell,cyl,beam,blob,flat,finish,label,poster,floor,canvasMat,glow,batch,lightString,random,cos,sin,quality,tex,hypot,abs,min,max,arc} from './engine.js'
import {tree,shrub} from './foliage.js'
import {townMaterials,awning,house,shopBack,flowers} from './townhouse.js'

import {upperTown} from './upper-town.js'
import {lots} from './lots.js'
import {merchants,shopStops} from './shops.js'
import {storefront} from './storefront.js'
import {residents} from './life.js'
import {gardens,pavingRing} from './garden.js'
import {passage,avenues} from './passage.js'
const cream='#ebd9b4',copper='#407266',iron='#233437',wood='#83512d'
export const stops=[
 ['square','Çınar Meydanı',0,-17.25],['fruit','Meyve pazarı',-14,-16.14],
 ['juice','Limonatacı',14,-16.14],['clock','Saat kulesi',0,-29.7],['park','Çiçek Parkı',29,-22.5],...shopStops,
 ['vineyard','Asma Parkı',-28,-22.34],['lane','Çamlı Yol',0,-56.41],
 ['sedir','Sedir Evleri',-31,-94.15],['kiremit','Kiremit Sokak',12,-92],
 ['avlu','Emek Avlusu',26.39,-99.21],
 ['station','Bebek Garı',0,-125],['bus','Çamlı Yol durağı',-36,-51.7]]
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
   glow(q,b*span,sag(b)-.084,.022,.73,.75,'#ffb05b',.41)
  }
 }
 lightString(q,bulbs)
 batch(q)
}
function clockTower(t){
 const q=group(t.root,0,0,-35)
 const body=finish('stone','#e6bb88',1,3)
 passage(t,q,body)
 box(q,4.29,6.4,4.29,0,7.58,0,body)
 for(const [y,w,h] of [[4.52,4.81,.39],[5,4.54,.13],[7.62,4.54,.23],[10.37,4.84,.24],[10.83,5.07,.225]]){
  box(q,w,h,w,0,y,0,cream)
 }
 const face=canvasMat(512,512,g=>{
  g.translate(256,256)
  g.fillStyle='#fff1c8';g.beginPath();g.arc(0,0,253,0,PI*2);g.fill()
  g.fillStyle='#28211e';g.font='bold 52px Georgia';g.textAlign='center';g.textBaseline='middle'
  for(let i=0;i<60;i++){
   g.fillRect(i%5?-2:-5,-237,i%5?4:10,i%5?15:27)
   if(i%5===0){g.save();g.translate(0,-167);g.rotate(-PI*i/30);g.fillText(i/5||12,0,0);g.restore()}
   g.rotate(PI/30)
  }
 },true,true)
 const hands=[]
 for(let j=0;j<4;j++){
  const s=group(q);s.rotation.y=j*PI/2
  box(s,.25,9.4,.25,2.05,5.72,2.05,cream)
  for(const x of [-1,0,1]){
   box(s,.67,1.48,.1,x,6.11,2.153,iron)
   cyl(s,.34,.34,.1,x,6.86,2.153,iron,18).rotation.x=PI/2
   for(const a of [-1,1])cyl(s,.086,.119,1.69,x+a*.38,6.11,2.211,cream)
  }
  cyl(s,1.282,1.282,.16,0,9.03,2.182,copper,40).rotation.x=PI/2
  poster(s,2.343,2.343,0,9.03,2.275,face)
  batch(s)
  for(const period of [60,720]){
   const len=period===60?.89:.59
   const h=group(s,0,9.03,2.306)
   box(h,period===60?.052:.085,len,.027,0,len/2,0,iron)
   h.userData.moving=true
   hands.push({h,period})
  }
 }
 cyl(q,.132,3.73,4.42,0,13.12,0,copper,4).rotation.y=PI/4
 cyl(q,.036,.095,1.522,0,15.31,0,cream)
 ell(q,.154,.154,.154,0,16.09,0,'#ebb850')
 box(q,1.335,.724,.024,.678,15.645,0,'#d62c36')
 batch(q)
 return time=>{for(const {h,period} of hands)h.rotation.z=-2*PI*time/period}
}
function fountain(t){
 const q=group(t.root,0,0,-20.6),stone=finish('stone','#e4c9a2',3,1)
 t.world.wall(0,-20.6,4.43,4.43,false)
 t.world.hotSpot(0,-20.6,'spring','Çeşmeden su iç',3.26)
 const water=finish('ceramic','#68ccca',3,3).clone()
 const clock={value:0}
 water.userData.surface='basin'
 if(quality){
  water.roughness=.26;water.metalness=.16;water.normalScale.setScalar(.24)
  water.onBeforeCompile=shader=>{
   shader.uniforms.flowTime=clock
   shader.fragmentShader='uniform float flowTime;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec2 p=vMapUv*19.;
    vec2 ripple=sin(p+sin(p.yx*1.61+flowTime)-flowTime*2.);
    normal=normalize(normal+vec3(ripple.x,0.,ripple.y)*.061);
   `)
  }
 }

 for(const [r,y,h,m] of [[2.55,.074,.146,stone],[2.379,.267,.326,stone],[2.441,.487,.142,cream],[2.18,.535,.085,water],[.621,.819,.549,stone],[.459,1.32,.551,stone],[1.021,1.66,.131,cream],[.944,1.721,.046,water],[.249,1.937,.435,stone]]){
  cyl(q,r,r,h,0,y,0,m,48)
 }
 cyl(q,1.021,.39,.333,0,1.458,0,stone,32)
 ell(q,.214,.214,.214,0,2.273,0,copper)
 // Twelve jets share one curve. Only the droplet and ripple transforms
 // change each frame, with a fixed bounding sphere covering the whole basin.
 const spray=new T.MeshBasicMaterial({color:0xd4f6ee,transparent:true,opacity:.57,depthWrite:false})
 const point=u=>new T.Vector3(.98+.82*u,1.7+.41*u-1.53*u*u,0)
 const path=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>point(i/8)))
 const layer=(geom,n)=>{
  const mesh=new T.InstancedMesh(geom,spray,n)
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1.18,0),2.8)
  q.add(mesh)
  return mesh
 }
 const jets=layer(new T.TubeGeometry(path,10,.022,5,false),12)
 const drops=layer(new T.SphereGeometry(.029,5,4).scale(1,2,1),48)
 const rings=layer(new T.RingGeometry(.137,.154,18).rotateX(-PI/2),12)
 const transform=new T.Matrix4()
 const directions=Array.from({length:12},(_,j)=>{
  const a=j*PI/6
  jets.setMatrixAt(j,transform.makeRotationY(-a))
  return [cos(a),sin(a),random(j)]
 })
 for(const o of [drops,rings])o.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch(q);blob(q,0,.015,0,7.6,7.6,.71)
 return time=>{
  clock.value=time
  for(let j=0;j<12;j++){
   const [dx,dz,offset]=directions[j],phase=time*1.618+offset
   const r=(phase%1)*1.8+.191
   rings.setMatrixAt(j,transform.makeScale(r,1,r).setPosition(1.777*dx,.581,1.777*dz))
   for(let k=0;k<4;k++){
    const u=(phase+k/4)%1,len=.98+.82*u
    drops.setMatrixAt(4*j+k,transform.makeTranslation(dx*len+.022*sin(u*14+offset+k/4),1.7+.41*u-1.53*u*u,dz*len))
   }
  }
  drops.instanceMatrix.needsUpdate=rings.instanceMatrix.needsUpdate=true
 }
}
function market(t,s){
 const x=s*14,z=-18.16,q=group(t.root,x,0,z),m=t.materials
 t.world.wall(x,z,4.49,2.21,false)
 const post=finish('walnut','#dfba8b')
 for(const i of [-1,1])for(const j of [-1,1])box(q,.087,2.7,.085,i*2.14,1.359,j*.995,post)
 awning(q,4.732,2.921,-1.18,m.strips[s<0?0:3],2.45)
 box(q,4.44,.821,.83,0,.445,.62,post)
 for(let i=-10;i<=10;i++)box(q,.183,.762,.061,i*.207,.452,1.037,post)
 box(q,4.53,.094,1.07,0,.902,.65,post)
 label(q,s===-1?'DALINDAN   •   MANAV':'TAZE   LİMONATA',3.44,.38,0,2.214,1.11,'#244335',cream)
 for(const i of [-1,0,1]){
  const u=i*1.435
  box(q,1.37,.19,.806,u,1,.667,wood)
  for(let k=0;k<27;k++){
   const r=k%9
   const color=(s<0?['#d54c30','#ed9f2e','#8cb33c']:['#eac12d','#f59819','#d3b227'])[i+1]
   ell(q,.078,.09,.077,u+(r-4)*.141,1.108+random(k)*.088,.46+.195*Math.floor(k/9),color,7)
  }
 }
 if(s>0)for(const i of [-1,1]){
   cyl(q,.156,.169,.414,i*1.946,1.352,.27,'#e0b938',14)
   cyl(q,.172,.179,.043,i*1.946,1.564,.27,cream,14)
 }
 blob(q,0,.012,0,7.5,4,.67);batch(q)
 const shutter=group(q)
 box(shutter,4.32,1.625,.049,0,1.687,1.23,'#335858')
 for(let j=0;j<15;j++)box(shutter,4.358,.022,.048,0,.95+j*.105,1.254,'#507273')
 label(shutter,'07.00   —   20.00',2.26,.408,0,1.67,1.292,'#152b30',cream)
 batch(shutter)
 t.world.npc(x,z-.15,s===-1?0:4,0,false)
 const o=t.world.walkers.at(-1)
 t.world.hotSpot(x,z+1.317,s===-1?'fruit':'juice',s===-1?'Elma al · ₺35':'Limonata al · ₺65',1.96)
 const spot=t.world.hot.at(-1)
 spot.open=()=>t.open
 return {o,shutter}
}
function plaza(t){
 const p=t.root
 pavingRing(p)
 const stone=finish('plaza','#ead2b5',12,6)
 floor(p,41.8,22.13,0,-.015,-21,stone)
 for(const s of [-1,1]){
   for(let j=0;j<2;j++){
    box(p,41.27,.012,.114,0,-.003,-21+s*(10.42-j*.259),'#9a7454')
    box(p,.115,.012,20.84,s*(20.53-j*.26),-.003,-21,'#9a7454')
   }
   floor(p,4.93,14,s*10.45,-.014,-4.4,finish('plaza','#e3c7a9',2,5))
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
   }
   const sign=group(p,7.442*s,0,1.586)
   cyl(sign,.051,.067,2.94,0,1.47,0,iron)
   for(const [j,name] of ['↑  MEYDAN','↑  PAZAR',s===1?'↑  FORM EV':'↑  PULSE'].entries()){
    label(sign,name,1.57,.359,0,2.697-j*.396,.057,j===1?'#8c4934':'#235854','#ffedc9')
    box(sign,1.591,.376,.065,0,2.697-j*.396,0,wood)
   }
   t.world.wall(7.442*s,1.586,.149,.146)
   t.world.wall(s*8.81,-5.88,.753,.762,false)
   tree(p,s*8.81,-5.88,.644)
   for(const z of [-12.97,-25.792]){
    const x=11.8*s
    tree(p,x,z,1.16)
    cyl(p,1.372,1.427,.385,x,.18,z,cream,24)
    cyl(p,1.27,1.27,.033,x,.387,z,oliveGreen,24)
    t.world.wall(x,z,2.53,2.53,false)
    for(let k=0;k<8;k++)shrub(p,x+.95*cos(k*PI/4),.376,z+.95*sin(k*PI/4),.31,.55,26,k*4,true)
   }
 }
 for(let j=0;j<80;j++){
  const a=j*PI/40
  box(p,.389,.015,.222,4.975*sin(a),-.002,-20.6+4.975*cos(a),j%2?cream:'#895841').rotation.y=a
 }
 for(const z of [-14.4,-26.74]){
  // Keep every pole next to a planting bed, clear of the fountain approaches.
  const mid=z< -20?-25.792:-12.97
  pennants(p,-20,z,-10.24,mid,6.037)
  pennants(p,-10.24,mid,10.24,mid,6.037,4)
  pennants(p,10.24,mid,20,z,6.037)
  for(const x of [-20,-10.24,10.24,20]){
   const v=abs(x)<11?mid:z
   cyl(p,.057,.097,6.25,x,3.088,v,iron)
   t.world.wall(x,v,.18,.18)
   cyl(p,.118,.273,.27,x,4.339,v,cream)
   cyl(p,.212,.147,.144,x,4.209,v,flat('#ffc470',2.75))
   floor(p,9.68,9.68,x,.012,v,t.world.pools)
   glow(p,x,4.239,v,1.896,1.633,'#ffcd83',.32)
  }
 }
}
const oliveGreen='#697332'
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
  if(abs(x+36)<2.75&&abs(z+51.7)<1.72)return 'Çamlı Yol · 27G'
  if(z< -116)return abs(x)<12?'Bebek Garı':'İstasyon Çarşısı'
  if(z< -68){
   if(abs(x)<2.61)return 'Sedir Geçidi'
   if(abs(x-26.39)<4.8&&z< -96.1)return 'Emek Avlusu'
   if(abs(x-45.23)<4.8&&z> -87.9)return 'Dutlu Avlu'
   return x<0?'Sedir Evleri':'Kiremit Sokak'
  }
  if(z< -54.9||z< -53.7&&abs(x)>2)return 'Çamlı Yol'
  if(abs(x)<3&&z< -31.9&&z> -47.1)return 'Saat Geçidi'
  if(abs(x)>47.7)return x>0?'Yasemin Sokak':'Defne Sokak'
  if(abs(x)>38||z< -44)return 'Çevre yolu'
  if(abs(x)>21&&z< -29.8)return x>0?'Zeytin Yokuşu':'İncir Sokağı'
  if(z< -29&&abs(x)<6)return 'Saat kulesi'
  if(x>21&&z< -14)return 'Çiçek Parkı'
  if(x< -21)return 'Asma Parkı'
  if(z< -10)return abs(x)>10&&z> -22?'Semt pazarı':'Çınar Meydanı'
  return x>0?'Limonlu Sokak':'Fırın Sokak'
 }
 update(dt,clock,c,light){
  for(const {q,x,z,range} of this.blocks)q.visible=hypot(x-c.x,z-c.z)<range
  for(const {q,x,z,range} of this.near)q.visible=(x-c.x)**2+(z-c.z)**2<range*range
  for(const shop of this.shops)shop(c.date)
  this.time(c.date)
  const occupied=this.world.onSwing&&this.world.pose==='sit'
  const angle=(occupied?.139:.009)*sin(clock*Math.sqrt(9.81/1.776))
  this.swing.rotation.x+=(angle-this.swing.rotation.x)*(1-Math.exp(-dt*7))
  this.open=c.date%1440>=7*60&&c.date%1440<20*60
  for(const {o,shutter} of this.sellers)o.closed=shutter.visible=!this.open
  this.residents(dt,clock,c)
  this.clockLamp.intensity=(1-light)*39
  if(c.z< -69){
   // Reuse the plaza lamp outside its range. Fade between adjacent posts
   // to avoid a visible light jump at the midpoint of a block.
   let pole=this.upperLamps[0]
   for(const x of this.upperLamps)if(abs(x-c.x)<abs(pole-c.x))pole=x
   const dz=c.z+92,offset=abs(dz)
   this.lamp.position.set(pole,3.32,-92+Math.sign(dz)*3.842)
   this.lamp.intensity=49*(1-light)*max(0,1-abs(pole-c.x)/9)*min(1,offset)*min(1,max(0,(15-offset)*.2))
  }else if(c.z<5){
   if(abs(c.x)<34&&c.z> -55)this.splash(clock)
   this.lamp.position.set(14*Math.tanh(c.x*.162),3.87,-18)
   this.lamp.intensity=34*(1-light)
  }else this.lamp.intensity=0
  this.railService(c,light)
 }
}
