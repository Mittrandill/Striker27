import {T,PI,cam,scene,cos,sin,group,mesh,box,beam,finish,batch,random,quality,canvasMat} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {GroundFlowers,Leaves} from './foliage.js'
import {foliageWeather} from './weather-surfaces.js'
import {glazing} from './room-windows.js'
import {seaSampler} from './water-material.js'

const sand='#efdfbe',iron='#2d474b',wood='#95562e',terracotta='#ba613d'
const bushes=['#ffdfd5','#bfd2b5','#e7f0cc','#afcaad','#ffedad']
const flowers=['#ff6d5c','#e14061','#ffab84','#ffe3cb','#eb99c0']

// Local X spans the boat, local Z points to the bow. Plank edges and the
// painted sheer follow the same cross sections, including at the transom.
import {moorings,assignVehicle} from './transport.js'
function dinghy(parent,x,z,angle,colour,owner){
 const boat=group(parent,x,-.49,z)
 assignVehicle(boat,owner)
 const n=14
 const timber=finish('timber','#b3733a')
 const panel=finish('paint',colour)
 const sections=[[0,-.241],[.46,-.062],[.612,.201],[.639,.275],[.632,.345],[.548,.299],[.317,.031],[0,.027]]
 for(const side of [-1,1]){
  const p=[],uv=[],tri=[]
  let last
  for(let j=0;j<=n;j++){
   const t=j/n,v=3.79*t-1.838
   const w=(.677+.326*sin(Math.min(1,t*2)*1.571))*(1-.973*t**3.61)
   const rise=.21*t**4+.079*(1-t)**4
   for(const [i,[width,level]] of sections.entries()){
    const a=side*width*w,h=level+rise
    p.push(a,h,v);uv.push(j/5,i*.225)
    if(j&&i){
     const f=j*sections.length+i,k=f-sections.length
     tri.push(k-1,k,f,k-1,f,f-1)
    }
   }
   const end=[side*.63*w,.35+rise,v]
   if(last)beam(boat,last,end,.031,timber,6)
   last=end
  }
  if(side<0)tri.reverse()
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(tri);g.computeVertexNormals()
  mesh(boat,g,panel,0,0,0)
  beam(boat,[.444*side,.364,-1.25],[.256*side,.364,1.297],.023,timber,6)
  box(boat,.124,.042,.419,.241*side,.366,1.382,timber).rotation.y=-side*.072
 }
 box(boat,.828,.417,.071,0,.167,-1.823,panel)
 for(const d of [-1.112,-.197,.749])box(boat,d>0?.958:1.089,.081,.268,0,.238,d,timber)
 box(boat,.315,.181,.211,-.186,.435,-.671,finish('paint','#e8d9b2'))
 batch(boat)
 boat.traverse(o=>{o.castShadow=false})
 return {boat,x,z,angle}
}

export function waterside(root,instances,{stonework,trim,lamps,trees}){
 const rooms=group(root),launches=group(root),joinery=group(root),flowersBed=group(root)
 const glass=glazing()
 const boards=[],leaves=[],slats=[],boats=[],rock=[],tiles=[],shade=[],glows=[]
 const blossoms=new GroundFlowers()
 const small=[]
 let water
 function windows(x,y,z,angle,u,v,front,width,lit){
  const at=front-.119
  const pane=glass(rooms,x+u*cos(angle)+at*sin(angle),y+v,z+at*cos(angle)-u*sin(angle),width,1.43,lit)
  pane.rotation.y=angle+PI
 }
 function yard(x,y,z,angle,w,d,id,accent,part){
  const seed=id*173
  const hand=id%2?1:-1
  const front=-d*.5,landing=front-2.38
  const floor=.369,low=.32-y
  const rise=floor-low,n=Math.max(3,Math.ceil(rise/.178))
  const stairs=1.22,run=2.923
  const bottom=landing-run,edge=Math.min(bottom-1.04,124.12-z+random(seed)*.54)
  const width=w+.566,half=width*.5,at=hand*(half-.839)
  const hue=flowers[id%flowers.length]
  const gate=id%3===0?'#315d60':id%3===1?'#8d4135':'#4f6653'
  const post=(u,v,f,h,color=iron,size=.056)=>part(slats,u,v+.5*h,f,size,h,size,color)
  const local=(u,v,f)=>[x+u*cos(angle)+f*sin(angle),y+v,z+f*cos(angle)-u*sin(angle)]
  function shine(u,v,f,power,range,width,cone){
   fixedLamp(root,...local(u,v,f),power,range,{angle,width,cone})
  }
  const contact=(u,v,f,width,d)=>part(shade,u,v+.015,f,width,1,d,'#ffffff')
  function flora(u,v,f,size,flower=false){
   const key=seed+leaves.length
   part(leaves,u,v-size*.534,f,size*.98,size*1.52,size*.93,bushes[key%5],random(key)*PI)
   if(flower)for(let j=0;j<7;j++){
    const a=key+j*2.4,r=size*.746*Math.sqrt((j+.55)/7)
    const pos=local(u+r*cos(a),v+size*.79-.658*r,f+r*sin(a))
    blossoms.add(...pos,Math.min(.096,.238*size+.015),j===1?'#fff1c5':hue,1.18)
   }
  }
  function pot(u,v,f,r){
   part(boards,u,v+r*.5,f,r*.9,r,r*.92,terracotta)
   part(boards,u,v+r*.945,f,r*1.08,r*.224,r*1.08,'#d68258')
   flora(u,v+r*1.35,f,r*.903,true)
  }
  function rail(u,v,f,span){
   for(const k of [0,1]){
    part(slats,u,v+(k?.769:.157),f,span,.061,.07,k?accent:iron)
   }
   const count=Math.ceil(span/.34)
   for(let k=0;k<=count;k++){
    const end=k===0||k===count
    post(u+span*(k/count-.5),v,f,end?.896:.767,end?accent:iron,end?.105:.035)
   }
  }
  // Stone terrace, drip moulding, iron rails and a flight down to the pier.
  part(stonework,0,low+rise*.5-.65,landing+1.53,width,rise+1.3,3.06,'#d5c5ae')
  part(trim,0,floor-.043,landing+1.49,width+.179,.136,3.219,sand)
  part(boards,0,floor-.224,landing-.053,width+.096,.115,.109,'#82715c')
  const left=half-.204-stairs
  rail(-hand*.726,floor,landing+.052,left+half)
  post(at+hand*.644,floor,landing+.041,.82,iron,.086)
  for(let j=0;j<n;j++){
   const v=floor-rise/n*(j+1),f=landing-(j+.5)*run/n
   part(boards,at,v-.081,f,stairs+.011,.175,run/n+.016,j%2?'#dbcaaf':'#e9d8bb')
  }
  for(const k of [-1,1]){
   const dx=at+.62*k
   beam(joinery,local(dx,floor+.76,landing),local(dx,low+.76,bottom),.037,iron,6)
   for(let j=0;j<3;j++){
    const depth=(j*.475+.02)*run
    post(dx,floor-depth/run*rise-.121,landing-depth,.881)
   }
  }
  // Lower masonry, quay coping, dark tide marks and wood fenders.
  const depth=landing-edge+.347
  part(stonework,0,low-.808,edge+depth*.5,width*.919,1.46,depth,'#bbb19c')
  part(tiles,0,low-.047,edge+depth*.5,width*.918+.115,.134,depth+.152,id%2?'#d8c5ac':'#b9ad9a')
  contact(0,low+.021,landing-.47,width*1.12,2.19)
  contact(at,low+.021,bottom,2.05,2.074)
  part(boards,0,low-.668,edge-.014,width*.919,.297,.033,'#506453')
  for(let k=-2;k<=2;k++)part(boards,k*width*.201,low-.425,edge-.103,.128,1.264,.157,'#6d523d')
  const pier=hand*width*.119,pierWidth=width*.474,extension=1.036+random(seed+7)*1.164
  const far=edge-extension
  for(let j=0;j<11;j++){
   const v=edge-extension*(j+.5)/11
   part(boards,pier,low-.079,v,pierWidth,.145,extension/11-.012,j%3?'#965c39':'#b78053')
  }
  for(const k of [-1,1]){
   const u=pier+k*(pierWidth*.5-.213)
   post(u,low-1.47,far+.091,1.846,'#755539',.15)
   part(slats,u,low+.343,far+.091,.16,.075,.163,'#ffe9bc')
   part(boards,u,low-.188,far+extension*.5,.149,.144,extension+.163,'#594535')
   if(id%2){
    post(u,low+.35,far+.091,.132,iron,.085)
    part(lamps,u,low+.52,far+.091,.167,.172,.167,'#ffe49d')
    part(glows,u,low+.549,far+.091,.81,.81,1,'#ffb34f')
    shine(u,low+.604,far+.094,2.36,3.86,.21,.293)
   }
  }
  if([17,19,21,23,25,27,29].includes(id)){
   const local=far-1.042
   const dx=pier*.43
   const u=x+dx*cos(angle)+local*sin(angle)
   const v=z+local*cos(angle)-dx*sin(angle)
   const color=['#2a7775','#f1e6c1','#903626','#2c5e7b'][id%4===1?id%3:3]
   boats.push(dinghy(launches,u,v,angle+PI/2+(random(seed+91)-.52)*.246,color,moorings[(id-17)/2].id))
  }

  // Set the door into a painted frame. Upper casements keep the same head.
  part(trim,0,1.498,front-.102,1.422,2.32,.146,sand)
  part(boards,0,1.45,front-.206,1.127,2.172,.09,gate)
  for(const k of [-1,1]){
   part(slats,k*.256,1.962,front-.269,.384,.765,.061,'#2d3f46')
   part(slats,k*.256,1.046,front-.275,.358,.562,.069,accent)
   part(slats,k*.256,2.014,front-.318,.398,.037,.032,sand)
  }
  part(slats,.361,1.41,front-.31,.092,.169,.092,'#e7b067')
  part(trim,0,2.624,front-.327,1.664,.162,.694,sand)
  part(boards,0,2.716,front-.33,1.751,.077,.795,accent)
  for(const side of [-1,1]){
   part(boards,w*.48*side,1.46,front-.118,.148,2.16,.091,accent)
   const u=side*w*.312
   part(boards,u,.716,front-.171,w*.17+.287,.086,.368,'#fcedce')
   part(boards,u,.81,front-.294,w*.166,.207,.251,side<0?wood:gate)
   for(let k=-1;k<=1;k++)flora(u+.292*k,1.019,front-.366,.196,true)
  }
  // Striped fabric valance over a shaded table, or a vine-covered pergola.
  const shelter=-hand*w*.213,depth2=Math.min(3.16,Math.max(1.86,landing-edge-1.256))
  const f=landing-depth2*.5
  if(id%4===0){
   // Small citrus trees line the open terraces.
   for(let j=-1;j<=1;j++){
    pot(shelter+j*.81,low,landing-.586,.524)
    flora(shelter+j*.81,low+1.157,landing-.561,.596)
   }
  }else if(id%3!==1){
   const fabric=id%3?'#a34331':'#246560'
   for(let j=-6;j<=6;j++){
    const u=shelter+j*.228
    part(boards,u,low+2.274,f,.231,.084,depth2,j%2?sand:fabric)
    part(slats,u,low+2.146,f-depth2*.5,.227,.189,.069,j%2?sand:fabric)
   }
  }else{
   for(let j=-4;j<=4;j++)part(boards,shelter+j*.349,low+2.283,f,.107,.12,depth2,wood)
   for(let j=-4;j<=4;j++)flora(shelter+.317*j,low+2.434,f-depth2*.5+.129,.326+random(seed+45+j)*.121,j%3===0)
  }
  contact(shelter,low+.022,f,3.17,2.016)
  for(let k of [-1,1]){
   if(id%4!==0){
    post(shelter+k*1.273,low,f-depth2*.5+.136,2.26,wood,.103)
    part(boards,shelter+k*1.273,low+2.181,f,.086,.143,depth2-.053,wood)
    beam(joinery,local(shelter+k*1.273,low+1.679,f-depth2*.5+.131),local(shelter+k*.828,low+2.21,f-depth2*.5+.131),.057,wood,6)
   }
   part(boards,shelter+k*.723,low+.393,f,.426,.075,.402,gate)
   part(boards,shelter+k*.93,low+.415,f,.061,.826,.42,gate)
  }
  part(boards,shelter,low+.742,f,.958,.102,.82,sand)
  post(shelter,low,f,.744,iron,.149)
  if(id%4!==0){
   part(boards,shelter,low+2.193,f-depth2*.5+.143,2.679,.101,.114,wood)
   shine(shelter,low+1.953,f-depth2*.5+.326,5.84,4.271,2.017,.65)
   for(let j=-2;j<=2;j++){
    const u=shelter+j*.493,v=low+1.963+.028*j*j
    post(u,v,f-depth2*.5+.141,low+2.19-v,iron,.023)
    part(lamps,u,v,f-depth2*.5+.141,.094,.114,.094,'#ffe4ab')
    part(glows,u,v,f-depth2*.5+.138,.475,.47,1,'#ffa14a')
   }
  }
  pot(shelter,low+.786,f,.175)
  pot(-hand*(half-.433),floor,landing+.386,.512)
  pot(-hand*half*.723,low,edge+.49,.347)
  pot(at,low,bottom-.689,.323)
  for(let j=0;j<6;j++){
   const u=-hand*(half-.526-j*.452)
   flora(u,floor+.086,landing-.093,.313+.062*sin(j),j%2===0)
  }
  if(id%3!==1){
   const u=x+half+.86,v=z+front-1.07
   trees.push([u,-.152,v,1.069,6.68+random(seed)*3.48,1.296,'#679162',id])
   for(let j=0;j<6;j++){
    const dx=half+.768+.243*sin(j*2.4),pos=edge+.514+j*.829
    part(rock,dx,low-.747+j*.064,pos,1.169,1.061,1.23,j%3?'#ad9e85':'#a1a399',j*1.11)
    flora(dx,low+.277+j*.052,pos,.738+random(seed+j)*.329,j%2===1)
   }
  }
  for(const k of [-1,1]){
   part(lamps,k*.839,2.057,front-.254,.163,.26,.162,'#ffcc84')
   part(slats,k*.839,2.216,front-.254,.241,.075,.241,iron)
   part(glows,k*.839,2.057,front-.254,1.061,1.11,1,'#ffaf63')
   shine(k*.839,2.057,front-.731,4.6,4.29,.15,.578)
  }
 }
 let candles,halo,distant
 function complete(){
  batch(rooms);batch(joinery)
  joinery.traverse(o=>o.castShadow=false)
  const cube=new T.BoxGeometry()
  instances(cube,tiles,finish('plaza','#ffffff',2.11,2.63))
  instances(cube,boards,finish('timber','#ffffff'))
  small.push(instances(cube,slats,new T.MeshLambertMaterial()))
  instances(new T.IcosahedronGeometry(1,1),rock,finish('stonework','#ffffff',3,2))
  const shadeMap=canvasMat(64,64,g=>{
   const fade=g.createRadialGradient(32,32,0,32,32,32)
   fade.addColorStop(0,'#170d0ab0');fade.addColorStop(.52,'#170d0a65');fade.addColorStop(1,'#170d0a00')
   g.fillStyle=fade;g.fillRect(0,0,64,64)
  },true,true)
  small.push(instances(new T.PlaneGeometry().rotateX(-PI/2),shade,shadeMap))
  const shoots=new Leaves()
  shoots.bush(0,0,0,1,1,[11,18,29][quality],451)
  const shrub=foliageWeather(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x090d04}))
  const plants=instances(shoots.geometry(),leaves,shrub)
  const sparse=new Leaves()
  sparse.bush(0,0,0,1,1,6,451)
  distant=instances(sparse.geometry(),leaves,shrub)
  small.push(plants,flowersBed,joinery)
  blossoms.draw(flowersBed)
  candles=canvasMat(64,64,g=>{
   const fade=g.createRadialGradient(32,32,0,32,32,32)
   fade.addColorStop(0,'#fff');fade.addColorStop(.17,'#ffffff68');fade.addColorStop(.5,'#ffffff25');fade.addColorStop(1,'#ffffff00')
   g.fillStyle=fade;g.fillRect(0,0,64,64)
  },true,true)
  candles.blending=T.AdditiveBlending
  halo=instances(new T.PlaneGeometry(),glows,candles)
  distant.name='Uzak bitkiler';plants.name='Yalı bahçeleri'
  rooms.name='Yalı pencereleri'
 }
 function update(v,w){
  const close=cam.position.z>44
  candles.opacity=(1-v.daylight)*.83
  halo.visible=candles.opacity>.05
  distant.visible=!close
  for(const node of small)node.visible=close
  launches.visible=close
  if(!close)return
  const plane=scene.userData.water?.planes.find(p=>!p.pool)
  if(!plane)return
  water??=seaSampler(plane.surface)
  for(const {boat,x,z,angle} of boats){
   const t=w.age+x*.541
   const a=angle+.076*sin(t*.731)
   const u=sin(a)*1.236,f=cos(a)*1.236
   const bow=water(x+u,z+f,w.age,v.wind),stern=water(x-u,z-f,w.age,v.wind)
   boat.position.set(x+.045*cos(t),.5*(bow+stern)+.029,z+.079*sin(t))
   boat.rotation.set((stern-bow)/2.472,a,.046*cos(t*1.748),'YXZ')
  }
 }
 return {windows,yard,complete,update}
}
