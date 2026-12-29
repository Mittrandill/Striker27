import {T,scene,group,finish,floor,canvasMat,random,PI,quality,batch,combineInterior} from './engine.js'
import {tree} from './foliage.js'

// The outlying buildings share an atlas per height band. Albedo includes
// the recesses, balcony edges and reflected sky, while emissive windows
// are restricted to individual occupied rooms after sunset.
function blocks(rows,glass){
 const cols=6,w=cols*66,h=rows*61
 const lights=document.createElement('canvas')
 lights.width=w;lights.height=h
 const g=lights.getContext('2d')
 g.fillStyle='#000';g.fillRect(0,0,w,h)
 const windows=canvasMat(w,h,q=>{
  const base=q.createLinearGradient(0,0,0,h)
  base.addColorStop(0,'#faf2e9');base.addColorStop(.77,'#d3d1ca');base.addColorStop(1,'#817d72')
  q.fillStyle=base;q.fillRect(0,0,w,h)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const u=i*66,v=j*61,balcony=!glass&&(i===0||i===cols-1||j===rows-1)
   const a=u+(glass?2:8),b=v+(glass?3:9),width=glass?62:51,height=glass?51:39
   q.fillStyle='#65686b';q.fillRect(a-1,b-1,width+2,height+4)
   const light=random(i+j*19+rows*7)
   q.fillStyle=glass?'#638399':'#3c515d';q.fillRect(a,b,width,height)
   q.fillStyle=light<.23?'#283b44':light<.65?'#7290a2':'#57788e'
   q.fillRect(a+2,b+4,width-4,height-8)
   if(light>.68){
    g.fillStyle=light>.79?'#fbd88b':'#e8ffff'
    g.fillRect(a+2,b+4,width-4,height-9)
    g.fillStyle='#000';g.fillRect(u+32,b,3,height)
   }
   q.fillStyle='#20344044';q.fillRect(a,b,width,10)
   q.fillStyle='#d3d6ce';q.fillRect(u+32,b,2,height)
   if(balcony){
    q.fillStyle='#eef4e6';q.fillRect(u+2,v+46,62,8)
    q.fillStyle='#303747';q.fillRect(u+2,v+36,62,2)
    for(let k=0;k<8;k++)q.fillRect(u+3+k*8,v+38,1,10)
    q.fillStyle='#39384960';q.fillRect(u+2,v+54,62,6)
   }
  }
 },false)
 const map=new T.CanvasTexture(lights)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 windows.emissiveMap=map
 windows.addEventListener('dispose',()=>map.dispose())
 return windows
}
function instances(p,geo,mat,items){
 const mesh=new T.InstancedMesh(geo,mat,items.length)
 const pose=new T.Object3D()
 for(let i=0;i<items.length;i++){
  const [x,y,z,a,b,c,tint,angle=0]=items[i]
  pose.position.set(x,y,z);pose.scale.set(a,b,c);pose.rotation.y=angle;pose.updateMatrix()
  mesh.setMatrixAt(i,pose.matrix)
  if(tint)mesh.setColorAt(i,new T.Color(tint))
 }
 mesh.receiveShadow=false
 p.add(mesh)
 return mesh
}

function hills(p){
 const vertices=[],idx=[],colors=[]
 const rows=6,steps=112
 for(let i=0;i<=steps;i++){
  const angle=i*2*PI/steps,dx=Math.cos(angle),dz=Math.sin(angle)
  for(let j=0;j<rows;j++){
   const u=angle-.083*j
   const height=Math.sin(4*u)+.56*Math.sin(12*u+.36)+.12*Math.cos(39*angle+j)
   const d=226+j*33+height*12
   vertices.push(dx*d,j===0?-6:7+j*16+(j*.084+.57)*height*18,-73+dz*d)
   const k=.73+random(13*j+i%steps)*.24
   colors.push(.119*k+j*.012,.228*k+j*.017,.158*k+j*.024)
   const id=i*rows+j
   if(i&&j)idx.push(id-rows-1,id-1,id,id-rows-1,id,id-rows)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(idx);geo.computeVertexNormals()
 p.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
}

export function backdrop(){
 const p=group(),trim=[],facades=[[],[],[]],roofs=[],distant=[],shafts=[]
 const atlas=[blocks(4,false),blocks(7,false),blocks(10,true)]
 const tones=['#f9d4be','#eeb87b','#dff3ec','#e2d6bb','#ebbc95','#facdaf','#d6d1bd','#c2d6df']
 const street=finish('road','#69696a',28,2),square=finish('stone','#c1baa6',41,42)
 const rock=finish('brushed','#dce2ea')
 floor(p,592,540,0,-.431,-70,finish('lawn','#81945b',118,120))
 floor(p,195,152,0,-.241,-99,square)
 for(const s of [-1,1]){
  const x=99.5*s
  floor(p,9.78,329,x,-.106,-49.9,street)
  floor(p,9.87,166,s*92.32,-.092,-90.31,finish('stone','#c1b9aa',2,29))
  floor(p,372,9.87,0,-.126,-98+82*s,street)
  floor(p,9,318,165*s,-.134,-70,street)
  for(let j=-12;j<=8;j++)for(const d of [-1,1]){
   const z=j*14.2-39.78
   if(Math.abs(z+180)<11||Math.abs(z+16)<9)continue
   const y=z< -70||z>14?-.076:.021
   trim.push([x+d*3.725,y,z,.132,.039,13.785,'#ded8c8'])
   trim.push([x,y,z+d*3.57,.138,.042,3.681,'#cec5a0'])
  }
  for(let j=-21;j<=21;j++){
   const u=j*7.6
   if(Math.abs(Math.abs(u)-99.5)<8||s>0&&Math.abs(u)<65)continue
   const z=s>0?-16.35:-180
   const y=s>0&&Math.abs(u)<110?.016:-.082
   trim.push([u,y,z,3.68,.042,.157,'#e7e2c7'])
   for(const d of [-1,1])trim.push([u,y,z+3.16*d,7.48,.039,.139,'#dcd5bc'])
  }
 }
 function addBlock(x,z,i,j,close=false){
  const seed=i*376.2+j*17.375
  const kind=close?0:random(seed+34)<.235?2:random(seed+105)>.42?1:0
  const w=close?12.38:13.669+random(seed)*6.311
  const d=close?13.43:14.148+random(58+seed)*5.26
  const h=[14.7,23.2,36.752][kind]*(.844+random(2+seed)*.363)
  if(Math.abs(x)<108&&z<15&&z>-190)return
  const tint=tones[Math.floor(random(seed*5+664)*tones.length)]
  trim.push([x,-.288,z,w+.879,.34,d+.879,'#76736d'])
  facades[kind].push([x,h*.5-.379,z,w,h,d,tint])
  trim.push([x,h-.29,z,w+.513,.469,d+.393,'#acb5b6'])
  roofs.push([x,h-.002,z,w-.485,.469,d-.523,kind===2?'#627384':i%2?'#a37362':'#8b8a7f'])
  if(kind||i%3){
   trim.push([x+2,h+.716,z-1,w*.32,1.805,d*.406,'#826f64'])
   trim.push([x+2,h+1.764,z-1,w*.33,.227,d*.425,'#c1cbc4'])
   trim.push([x-3,h+.494,z+2,w*.184,.748,d*.18,'#6b7777'])
  }
  if(close||Math.abs(i)<=6&&j===0)for(let k=0;k<4;k++){
   trim.push([x-w*.427,1.62+k*h*.239,z,.626,.291,d+.727,tint])
  }
 }
 // Keep the ring roads clear. Beyond the railway, build out the far
 // neighbourhood as well, since the camera can cross the north roof.
 for(let j=-6;j<=9;j++)for(let i=-9;i<=9;i++){
  const x=i*22.91+(Math.abs(i)>=7?21.71*Math.sign(i):0)
  const z=j*24.433-(j<=-4?100.34:j>=3?72.76:82.76)
  if(Math.abs(x)<108&&z<39&&z>-190||Math.hypot(x,z+73)>226)continue
  addBlock(x,z,i,j)
 }
 for(let i=-8;i<=8;i++){
  const x=i*12.833,z=26.381+random(i*2)*6.47
  addBlock(x,z,i,12,true)
  if(i%2===0){
   tree(scene,x-3,16,.788+random(x)*.673)
   tree(scene,x+1,15,1.09+random(-x)*.461,'cypress')
  }
 }
 // Mid-distance crown clusters keep the perimeter planted on all sides.
 const grove=(x,z,seed,t=1)=>{
  const h=(4.1+random(seed)*4.79)*t
  shafts.push([x,h*.31,z,.169,h*.675,.164,'#725a45'])
  const palette=['#365631','#608035','#758649','#386346','#486732']
  for(let j=0;j<5;j++){
   const a=j*2.399,r=h*random(seed+7*j)*.267
   const b=(.176+.115*random(seed*41+j))*h
   distant.push([x+Math.cos(a)*r,h*(.779+.184*random(j+103*seed)),z+Math.sin(a)*r,b,b*1.166,b*.827,palette[(seed+2*j)%5],a])
  }
 }
 for(const s of [-1,1]){
  for(let i=0;i<33;i++){
   const z=-171+i*4.43
   grove(93.18*s,z,i+811,.962);grove(104.64*s,z,i+378)
   if(i%2===0)grove(128.4*s,z,i+713,1.082)
  }
  for(let j=0;j<28;j++){
   const x=s*(j*3.867+1.82)
   if(Math.abs(x-99.5)>5.59)grove(x,-171.31,j+19)
   if(j>12)grove(x,-7.16,j+26)
   if(j>10||j%3===0)grove(x,15.45,j+331)
  }
  for(let j=0;j<5;j++)tree(scene,s*(61+j*6.91),-7.89+random(15+j)*5,.94+random(s*j)*.431)
 }
 const cube=new T.BoxGeometry()
 for(const [i,mat] of atlas.entries())instances(p,cube,mat,facades[i])
 instances(p,cube,rock,trim)
 instances(p,cube,new T.MeshLambertMaterial(),roofs)
 instances(p,cube,new T.MeshLambertMaterial(),shafts)
 const crown=new T.IcosahedronGeometry(1,quality===2?1:0)
 const attr=crown.attributes.position
 for(let i=0;i<attr.count;i++){
  const a=attr.getX(i),b=attr.getY(i),c=attr.getZ(i),w=.93+.138*random(a*3.183+b*-3.328+c)
  attr.setXYZ(i,w*a,b*w,c*w)
 }
 crown.computeVertexNormals()
 instances(p,crown,new T.MeshLambertMaterial(),distant)
 hills(p)
 batch(p);combineInterior(p)
 return light=>{for(const m of atlas)m.emissive.setRGB(.951,.849,.726).multiplyScalar(1-light)}
}
