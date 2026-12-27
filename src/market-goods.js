import {T,group,mesh,box,ell,beam,cyl,poster,mat,finish,canvasMat,random,quality,cos,sin,PI,batch,combineInterior} from './engine.js'
import {basilLeaf,lathe,lemon,rim} from './meals.js'
import {food} from './data.js'
import {goods} from './shore.js'

const board='#113735',chalk='#ffedbf'
const produce={
 tomato:['#cd3310','#e24b18','#a31e09','#f4762c'],apple:['#93151a','#c32c16','#dc4812','#b4ad31','#e08c27'],
 lemon:['#dfae11','#fed935','#fec420'],orange:['#ed7815','#d96409','#ef921b'],
 lime:['#79a516','#95af1a','#66932e']
}
// Small variations are baked into a single peel per stall. The dimpled
// calyx, broad shoulders of a tomato and citrus tips are actual geometry.
export function peel(){
 const m=canvasMat(256,192,(q,w,h)=>{
  const light=q.createLinearGradient(0,0,0,h)
  light.addColorStop(0,'#c2ba9d');light.addColorStop(.24,'#fffeed')
  light.addColorStop(.7,'#fdf9ea');light.addColorStop(1,'#9b8060')
  q.fillStyle=light;q.fillRect(0,0,w,h)
  for(let i=0;i<300;i++){
   const a=random(i)*w,b=random(i+71)*h
   q.fillStyle=i%3?'#90563915':'#ffffee33'
   q.fillRect(a,b,random(i+1)*4,5+random(i+11)*19)
  }
  for(let i=0;i<3600;i++){
   const x=random(i*3)*w,y=random(3*i+1)*h
   q.fillStyle=i%5?'#fff7c360':'#90592f51'
   q.fillRect(x,y,random(i+6)*1.47,1.26)
  }
 },false)
 m.bumpMap=m.map;m.bumpScale=.0017;m.roughness=.41
 return m
}
export function fruitGeometry(id,far=false,held=false){
 const g=new T.SphereGeometry(1,held?38:far?7:quality?16:11,held?32:far?5:quality?12:8)
 const a=g.attributes.position
 for(let j=0;j<a.count;j++){
  const x=a.getX(j),y=a.getY(j),z=a.getZ(j)
  const theta=Math.atan2(z,x)
  const citrus=id==='lime'||id==='lemon'
  const d=citrus?0:id==='orange'?.061:.24
  const h=y*(1-d*Math.abs(y)**12)+(citrus?.116:0)*y**15
  const size=id==='apple'?1+y*.169+.031*cos(theta*5):id==='tomato'?1+.093*y+.054*sin(theta*7)*(.35+y*y):1
  a.setXYZ(j,x*size,h*(id==='tomato'?.859:citrus?1.174:1),z*size)
 }
 if(id==='pepper'){
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i),t=(1-y)/2
   const lobe=Math.cos(4*Math.atan2(x,z)+t*.56)
   const r=(.64+.48*y+.29*y*y)*(1+.124*lobe)
   a.setXYZ(i,x*r+.62*t*t,y-.12*Math.max(0,y)**10,z*r+.36*t*t)
  }
 }
 g.computeVertexNormals()
 return g
}
export function apple(parent){
 const skin=peel()
 skin.color.set('#d3381e')
 const fruit=mesh(parent,fruitGeometry('apple',false,true),skin,0,0,0)
 fruit.scale.set(.04,.047,.041)
 beam(parent,[0,.033,0],[.005,.055,-.004],.002,'#523821')
 basilLeaf(parent,.005,.045,-.004,-1.94,.036,.23)
}
function baskets(q,p,side){
 const wood=finish('walnut','#e3b87d'),blue=finish('painted','#305751')
 const skin=peel()
 const ids=side<0?['tomato','apple','lemon']:['orange','lemon','lime']
 for(let j=0;j<3;j++){
  const x=(j-1)*1.421,id=ids[j]
  const crate=group(q,x,1.037,.671)
  crate.rotation.x=.137
  box(crate,1.358,.07,.789,0,0,0,finish('walnut','#926441'))
  box(crate,1.293,.039,.736,0,.058,0,mat('#3d2d17',1))
  for(const s of [-1,1]){
   for(const k of [-1,1])box(crate,.066,.232,.066,s*.636,.083,k*.338,wood)
   for(const h of [.031,.119]){
    box(crate,1.373,.069,.034,0,h,.389*s,j===1?blue:wood)
    box(crate,.039,.069,.794,.666*s,h,0,wood)
   }
  }
  batch(crate)
  const tops=group(p,x,1.037,.671)
  tops.rotation.x=.137
  fruitStack(crate,tops,id,j,skin)
 }
}

// Share the same fruit between the outdoor market and the deeper indoor bins.
export function fruitStack(crate,tops,id,j,skin,rows=4){
 const stamp=new T.Object3D()
 const citrus=id==='lime'||id==='lemon',tomato=id==='tomato'
 const count=8*rows+rows*2+2
 const fruits=new T.InstancedMesh(fruitGeometry(id),skin,count)
 fruits.receiveShadow=true
 for(let k=0;k<count;k++){
  const n=k+j*113,top=k>=8*rows
  const a=top?(k-8*rows)%(rows+1)-rows/2:k%8-3.5
  const b=top?Math.floor((k-8*rows)/(rows+1))-.5:Math.floor(k/8)-(rows-1)/2
  const u=(top?Math.min(.19,1.016/rows):.153)*a+(top?.106:.038)*(random(3*n)-.5)+.016*b
  const v=.164*b+(top?.094:.051)*(random(n+42)-.5)
  const r=.061+.018*random(n+6)
  const h=.074+(tomato?.81:citrus?1.1:.95)*r+(top?.081+.036*random(n+32):.017*random(n+59))
  stamp.position.set(u,h,v)
  stamp.rotation.set((random(n+9)-.5)*(citrus?3:1.46),random(n)*PI*2,(random(n+1)-.5)*(citrus?2.76:1.15))
  stamp.scale.set(r,r+.005*random(n+61),r)
  stamp.updateMatrix()
  fruits.setMatrixAt(k,stamp.matrix)
  const palette=produce[id]
  fruits.setColorAt(k,new T.Color(palette[Math.floor(random(n+13)*palette.length)]))
  if(!top&&n%2)continue
  const cap=group(tops,u,h,v)
  cap.rotation.copy(stamp.rotation)
  const y=r*(citrus?1.28:tomato?.666:id==='apple'?.79:.944)
  if(!citrus)cyl(cap,.003,.005,.026,0,y+.006,0,'#553e1d',5).rotation.z=-.27
  if(tomato){
   for(let l=0;l<5;l++){
    const d=l*1.256
    ell(cap,.006,.003,.022,.018*sin(d),y+.011,.018*cos(d),'#41641e',6).rotation.y=d
   }
  }else if(n%4===0||top&&n%3===0)basilLeaf(cap,0,y+.008,0,k*1.4,.057+.033*random(k),.244)
 }
 const distant=fruits.clone()
 distant.geometry=fruitGeometry(id,true)
 const display=new T.LOD()
 display.addLevel(fruits,0)
 display.addLevel(distant,quality?8.38:5.4,.09)
 crate.add(display)
}

function priceStrip(side){
 const signs=side<0?[['Sebze',goods.veg.price],['Elma',food[9][1]],['Limon',goods.lemon.price]]:
  [['Portakal',0],['Limonata',food[8][1]],['Misket limonu',0]]
 return canvasMat(1536,168,(q,w,h)=>{
  for(let j=0;j<3;j++){
   q.save();q.translate(j*512+256,84)
   q.rotate([-.025,.013,.03][j])
   q.fillStyle='#dbaf70';q.fillRect(-198,-61,396,122)
   q.fillStyle=board;q.fillRect(-192,-55,384,110)
   q.strokeStyle='#c1b884';q.lineWidth=1.5;q.setLineDash([5,5]);q.strokeRect(-184,-46,368,92)
   const [name,cost]=signs[j]
   q.textAlign=cost?'left':'center';q.textBaseline='middle'
   q.fillStyle=chalk;q.font='bold italic 49px Georgia'
   q.fillText(name,cost?-160:0,0,cost?216:312)
   if(cost){
    q.font='bold 45px Georgia';q.fillStyle='#eab14f';q.textAlign='right'
    q.fillText('€'+cost,161,1,85)
   }
   for(let i=0;i<810;i++){
    q.fillStyle=i%2?'#f6edcd22':'#071f2144'
    q.fillRect(-184+random(i)*368,random(i+9)*96-48,2,1.2)
   }
   q.restore()
  }
 },true,true)
}
export function balance(p,x=1.67,y=1.42,z=.868){
 const brass=finish('bronze','#d69957')
 const edge=finish('polished','#ccbe93')
 const s=group(p,x,y,z)
 beam(s,[0,.417,0],[0,1.149,0],.009,brass)
 lathe(s,[[.026,0],[.127,.013],[.209,.056],[.236,.092],[.232,.094],[.19,.056],[.131,.028],[0,.012]],brass,36)
 rim(s,.234,.005,.092,edge)
 for(let j=0;j<3;j++){
  const a=2*PI*j/3+.58
  beam(s,[.225*sin(a),.09,.225*cos(a)],[0,.426,0],.0039,edge,5)
 }
 const scale=canvasMat(256,256,q=>{
  q.fillStyle='#f8eed1';q.fillRect(0,0,256,256)
  q.translate(128,128)
  for(let i=0;i<60;i++){
   q.fillStyle='#30382f';q.fillRect(-1.5,-114,3,i%5?11:23)
   q.rotate(PI/30)
  }
  q.fillStyle=board;q.textAlign='center';q.font='italic bold 29px Georgia';q.fillText('kg',0,58)
  q.rotate(.56);q.fillStyle='#b72e20';q.fillRect(-4,-104,8,129)
  q.beginPath();q.arc(0,0,11,0,PI*2);q.fill()
 },false)
 const m=mesh(s,new T.CircleGeometry(.117,32),scale,0,.448,.032)
 m.receiveShadow=false
 cyl(s,.13,.13,.063,0,.448,0,brass,32).rotation.x=PI/2
 for(let j=0;j<4;j++){
  const a=j*2.399
  ell(s,.068,.072,.063,.081*sin(a),.105+j%2*.011,.081*cos(a),mat(j%2?'#589639':'#95a81c',.36),14)
 }
}
function lemonade(p){
 const glass=new T.MeshStandardMaterial({color:'#badfe2',transparent:true,opacity:.15,roughness:.14,depthWrite:false})
 const drink=mat('#e8a912',.27)
 for(const s of [-1,1]){
  const jar=group(p,s*1.921,1.281,.258)
  cyl(jar,.151,.187,.342,0,-.161,0,finish('walnut','#dda361'),16)
  cyl(jar,.134,.144,.399,0,.2,0,glass,28)
  cyl(jar,.126,.134,.294,0,.148,0,drink,28)
  for(let j=0;j<3;j++)lemon(jar,.027*sin(j*7),.091*j+.08,.128+(j===0?.005:0),1.52)
  cyl(jar,.144,.151,.033,0,.411,0,finish('enamel','#216365'),28)
  cyl(jar,.043,.04,.034,0,.443,0,finish('bronze','#cbaa64'))
  basilLeaf(jar,0,.294,0,2.06,.081,.41)
 }
}
export function marketGoods(q,s){
 const near=group(q);near.userData.near=10
 baskets(q,near,s)
 poster(q,4.26,.465,0,.66,1.102,priceStrip(s))
 if(s<0)balance(near)
 else lemonade(near)
 batch(near,true)
 combineInterior(near)
}
