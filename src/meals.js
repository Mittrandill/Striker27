import {T,scene,mesh,group,cyl,ell,beam,box,mat,batch,canvasMat,finish,random,sin,cos,PI} from './engine.js'

export function rim(p,r,d,y,m){
 const o=mesh(p,new T.TorusGeometry(r,d,8,56),m,0,y,0)
 o.rotation.x=PI/2
 return o
}
export function lathe(p,profile,m,n=56){
 return mesh(p,new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),n),m,0,0,0)
}

const stock=new WeakMap()
function cookingMaterials(){
 if(stock.has(scene))return stock.get(scene)
 const leaf=canvasMat(192,320,(q,w,h)=>{
  const g=q.createLinearGradient(0,0,w,0)
  g.addColorStop(0,'#639833');g.addColorStop(.43,'#427b1c');g.addColorStop(.56,'#4f8821');g.addColorStop(1,'#91b849')
  q.fillStyle=g;q.fillRect(0,0,w,h)
  q.strokeStyle='#c0cc69'
  q.lineWidth=3;q.beginPath();q.moveTo(w*.5,0);q.lineTo(w*.5,h);q.stroke()
  for(let i=0;i<11;i++){
   q.lineWidth=1.5
   for(const side of [-1,1]){
    q.beginPath();q.moveTo(96,i*31+25)
    q.quadraticCurveTo(96+side*68,i*31+13,96+side*98,i*31-66);q.stroke()
   }
  }
 },false)
 leaf.roughness=.49
 const fillet=canvasMat(640,270,(q,w,h)=>{
  q.fillStyle='#f2c589';q.fillRect(0,0,w,h)
  for(let j=0;j<58;j++){
   q.strokeStyle=j%2?'#bd6a2e50':'#ffffec97';q.lineWidth=1+random(j)*3.1
   const x=j*13
   q.beginPath();q.moveTo(x,-9);q.quadraticCurveTo(x-20,94,x-72,135);q.quadraticCurveTo(x-21,196,x-12,287);q.stroke()
  }
  for(let j=-1;j<10;j++){
   const x=j*87
   q.strokeStyle='#633215a3';q.lineWidth=11
   q.beginPath();q.moveTo(x+46,11);q.lineTo(x-6,246);q.stroke()
   q.strokeStyle='#9c411682';q.lineWidth=23;q.stroke()
  }
  for(let j=0;j<8600;j++){
   q.fillStyle=j%4?'#fff7d05a':'#431c0b8a'
   q.fillRect(random(j)*w,random(j+31)*h,random(j+13)*6,random(j+17)*5)
  }
 },false)
 fillet.roughness=.37
 const skin=canvasMat(640,270,(g,w,h)=>{
  const gloss=g.createLinearGradient(0,0,0,h)
  for(const [t,dye] of [[0,'#434639'],[.28,'#4f6b72'],[.48,'#98a89c'],[.78,'#d8d5be'],[1,'#bf995d']])gloss.addColorStop(t,dye)
  g.fillStyle=gloss;g.fillRect(0,0,w,h)
  for(let y=0;y<26;y++)for(let x=0;x<46;x++){
   const k=y*57+x
   g.beginPath();g.ellipse(15*x+y%2*7,y*11,12,8,0,-1.56,1.58)
   g.fillStyle=k%3?'#d1e4de38':'#455c5f54';g.fill()
   g.strokeStyle='rgba(255,253,229,'+(.14+random(k)*.33)+')';g.lineWidth=1.51;g.stroke()
  }
  for(let j=0;j<3;j++){
   g.strokeStyle='#392f2182';g.lineWidth=6
   g.beginPath();g.moveTo(175+128*j,66);g.lineTo(216+128*j,211);g.stroke()
   g.strokeStyle='#fff3c4b3';g.lineWidth=2;g.stroke()
  }
 },false)
 skin.metalness=.26;skin.roughness=.27;skin.bumpMap=skin.map;skin.bumpScale=.00085
 const fruit=canvasMat(256,256,q=>{
  q.fillStyle='#fff2c3';q.fillRect(0,0,256,256)
  q.translate(128,128);q.strokeStyle='#f4aa20';q.lineWidth=11
  q.beginPath();q.arc(0,0,124,0,PI*2);q.stroke()
  for(let j=0;j<10;j++){
   q.rotate(PI*.2);q.fillStyle=j%2?'#f6ca3b':'#ffda56'
   q.beginPath();q.moveTo(10,2);q.lineTo(108,2);q.quadraticCurveTo(114,32,87,61);q.lineTo(8,6);q.fill()
   for(let n=0;n<50;n++){
    q.save();q.rotate(random(n+j*48)*.54);q.fillStyle=n%4?'#fff1b447':'#dd810a44'
    q.fillRect(12+88*random(n*12+j),2,11,2);q.restore()
   }
  }
 },false)
 fruit.roughness=.35
 const set={leaf,fillet,skin,fruit}
 stock.set(scene,set)
 return set
}

// Curved blades with a raised midrib and individual leaf veins.
export function basilLeaf(parent,x,y,z,yaw,size,lift=.35){
 const geo=new T.PlaneGeometry(1,1,6,10),a=geo.attributes.position
 for(let i=0;i<a.count;i++){
  const u=a.getX(i)*2,t=a.getY(i)+.5
  const width=Math.pow(Math.max(0,sin(PI*t**.82)),.69)*.356
  a.setXYZ(i,u*width,.221*sin(PI*t)-Math.abs(u)*width*.42+.037*u*sin(t*19),-t)
 }
 geo.computeVertexNormals()
 const o=mesh(parent,geo,cookingMaterials().leaf,x,y,z)
 o.rotation.set(lift,yaw,0,'YXZ')
 o.scale.setScalar(size)
 return o
}
export function lemon(p,x,y,z,rx=0){
 const o=group(p,x,y,z)
 cyl(o,.032,.032,.008,0,0,0,mat('#edb213',.39),32)
 mesh(o,new T.CircleGeometry(.032,40).rotateX(-PI/2),cookingMaterials().fruit,0,.0041,0)
 o.rotation.x=rx
 return o
}

// A folded surface for the egg whites. The streaks share the UV frame
// with the yolks, so the soft runny edge follows them as the pan tilts.
function eggs(){
 const m=canvasMat(384,384,(q,w,h)=>{
  q.fillStyle='#ee7313';q.fillRect(0,0,w,h)
  for(let j=0;j<145;j++){
   const a=j*2.399,r=Math.sqrt(j)*16
   q.save();q.translate(192+r*cos(a),192+r*sin(a));q.rotate(a+random(j)*1.62)
   q.fillStyle=['#ffd57bcd','#b33d0de6','#e88825db','#e54d11e5','#ffdf8abf','#faf0bcc2'][j%6]
   q.beginPath();q.ellipse(0,0,14+random(j+43)*43,5+random(31+j)*17,0,0,2*PI);q.fill()
   q.restore()
  }
  for(const [x,y] of [[118,168],[264,239]]){
   const cloud=q.createRadialGradient(x,y,15,x,y,114)
   cloud.addColorStop(0,'#fffae6');cloud.addColorStop(.41,'#fff0bcf6');cloud.addColorStop(.78,'#ffebbf71');cloud.addColorStop(1,'#fffaec00')
   q.fillStyle=cloud;q.fillRect(0,0,w,h)
  }
  for(let j=0;j<5200;j++){
   const x=random(j*11)*w,y=random(17*j)*h
   const d=Math.min(Math.hypot(x-118,y-168),Math.hypot(x-264,y-239))
   q.fillStyle=j%8===0&&d>70?'#9e2012ba':j%5===0?'#d3631366':'#fffae95b'
   q.fillRect(x,y,1+random(j+7)*6,1+random(j+61)*4)
  }
 },false)
 m.bumpMap=m.map;m.bumpScale=.0019;m.roughness=.32
 return m
}
function scramble(egg){
 // Rings keep a shallow, irregular lip on top of the tomato sauce.
 const geometry=new T.RingGeometry(.0001,.101,80,22).rotateX(-PI/2),a=geometry.attributes.position
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i),r=Math.hypot(x,z)/.101
  const edge=1+r**3*(sin(251*x+153*z)*.052+.083*cos(117*x-56*z)+.061*sin(74*z))
  const fold=.0037*sin(152*x+2*sin(z*71))+.003*cos(172*z+1.8*sin(81*x))+.0013*cos(289*(x-z))
  a.setXYZ(i,x*edge,.021+fold-.013*r**6,z*edge)
 }
 geometry.computeVertexNormals()
 const set=cookingMaterials()
 mesh(egg,geometry,set.egg??=eggs(),0,0,0)
 for(const s of [-1,1]){
  const x=.038*s,z=.012*s+.004
  ell(egg,.023,.012,.021,x,.026,z,mat('#f59b0d',.21),30).rotation.y=-.417
  for(let j=0;j<9;j++){
   const a=j*2.399
   ell(egg,.00098,.0006,.00073,x+.005*Math.sqrt(j)*cos(a),.0379-.00028*j,z+.005*Math.sqrt(j)*sin(a),mat('#69421b',.58),5)
  }
 }
 for(let j=0;j<62;j++){
  const a=j*2.399,r=.076+.028*random(j),x=r*cos(a),z=r*sin(a)
  const color=j%5===1?'#54741e':j%2?'#bf3011':'#f46116'
  const piece=box(egg,.009+random(j+103)*.011,.005+.004*random(j),.009,x,.016+sin(a)*.003,z,mat(color,.38),.002)
  piece.rotation.set(.21*cos(a),a,-.24)
 }
}

function filletSide(q,lower){
 const flesh=new T.SphereGeometry(1,36,11,0,2*PI,lower?PI/2:0,PI/2)
 const a=flesh.attributes.position,uv=flesh.attributes.uv
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
  a.setXYZ(i,x*.103,(y*(.018-.005*x)+.002*cos(16*x))*(y<0?.58:1),z*(.044-.014*x)+.011*x*x)
  uv.setXY(i,.5+x*.5,.5+z*.5)
 }
 flesh.computeVertexNormals()
 const m=cookingMaterials()
 mesh(q,flesh,lower?m.skin:m.fillet,0,0,0)
}
function portion(p){
 const q=group(p)
 filletSide(q,false);filletSide(q,true)
 for(let j=0;j<27;j++){
  const x=random(j)*1.6-.8
  const z=(random(j+15)-.5)*1.2
  const y=.017*Math.sqrt(Math.max(.04,1-x*x-z*z))
  ell(q,.0027,.0016,.0019,x*.096,y,.034*z,j%3?'#556021':'#6a391a',6)
 }
 batch(q)
 return q
}

// Keep the same recipe and plate from the stove through the hand animation
// and the waterfront meal. Geometry here is in metres for a 26 cm serving.
export function servings(parent,id,garnish=true){
 const q=group(parent),veg=group(q),sauce=group(q),egg=group(q),green=group(q)
 const creamy=id===11,lemonOnly=id===12
 const pieces=group(veg)
 for(let j=0;j<29;j++){
  const a=j*2.399,r=.021*Math.sqrt(j),x=r*cos(a),z=r*sin(a)
  const h=lemonOnly?.004:.008
  if(j%4===0&&!lemonOnly){
   const pepper=mesh(pieces,new T.TorusGeometry(.011,.0037,5,12),
    mat(j%8?'#578430':'#759132',.42),x,.009,z)
   pepper.rotation.set(PI/2+.23*sin(a),0,a);pepper.scale.y=.79
  }else{
   const color=lemonOnly?j%2?'#bca04d':'#957529':j%3?'#567b2c':'#cb6824'
   const o=box(pieces,lemonOnly?.008:.017,h,lemonOnly?.006:.012,x,h*.496,z,mat(color,.41),.003)
   o.rotation.y=a
  }
 }
 if(!lemonOnly){
  if(creamy)ell(sauce,.117,.009,.117,0,.008,0,mat('#d96718',.32),28)
  for(let i=0;i<52;i++){
   const a=i*2.399,r=.015*Math.sqrt(i),h=creamy?.014:.011,green=i%5===0
   const col=green?'#789330':i%4?'#bd3312':'#eb6d27'
   const bite=ell(sauce,.009+.009*random(i),.007,.009,r*cos(a),h+.004*sin(a),r*sin(a),mat(col,.37),9)
   bite.rotation.set(.18*sin(a),a,-.136)
   if(i%3===0)ell(sauce,.0023,.001,.0012,r*cos(a),h+.007,r*sin(a),'#f4c659',5)
  }
 }
 if(creamy){
  scramble(egg)
 }else{
  const fillet=portion(egg)
  fillet.rotation.y=-.31;fillet.position.y=lemonOnly?0:.031
  lemon(green,.041,.035,-.056,.26)
  lemon(green,-.049,.033,.051,-.29)
 }
 if(garnish){
  for(let j=0;j<4;j++)basilLeaf(green,0,creamy?.033:.048,0,j*PI/2+.21,.039,.12)
 }
 for(const o of [pieces,sauce,egg])batch(o)
 return {q,veg,sauce,egg,green}
}

export function china(parent){
 const q=group(parent),porcelain=mat('#fbf0d8',.24)
 lathe(q,[[0,.006],[.058,.006],[.09,.009],[.132,.027],[.131,.031],[.104,.021],[.079,.016],[0,.016]],porcelain)
 rim(q,.059,.004,.004,porcelain)
 rim(q,.124,.0018,.029,'#1c6a67')
 rim(q,.119,.001,.027,'#b78435')
 return q
}
export function plate(parent,id,garnish=true){
 const q=china(parent)
 const meal=servings(q,id,garnish)
 if(id===12)meal.egg.position.y=.021
 meal.q.position.y=.017;meal.q.scale.setScalar(.853)
 batch(q)
 return q
}

export function spoon(q){
 const silver=finish('polished','#d3ded7')
 beam(q,[-.052,0,.026],[.122,0,-.061],.004,silver)
 ell(q,.029,.004,.018,.134,0,-.067,silver).rotation.y=.46
 batch(q)
}
export function packedLunch(o,id,herb,serve=plate){
 const dish=group(o),tool=group(o)
 const china=serve(dish,id,herb)
 china.scale.setScalar(.77);china.position.y=-.017
 spoon(tool)
 const bite=ell(tool,.02,.007,.014,.134,.008,-.067,id===6?'#93502a':id===11?'#efab42':'#d4965f')
 return {dish,spoon:tool,bite}
}
