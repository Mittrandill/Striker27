import {T,scene,group,PI,sin,cos,random,beam,batch,box,flat,finish,quality} from './engine.js'
import {woodland} from './woodland.js'
import {surface} from './harbour.js'

// Terrain outside the playable district. Z increases towards the strait.
// The same bay is visible from the living room, facing the opposite way.
export function scenery(home){
 const root=group(),water=home?surface(true):null
 if(home){root.rotation.y=PI;root.position.set(-11,-2.6,16)}
 const {canopy,foliage}=woodland(),lights=new T.MeshBasicMaterial()
 const blocks=[],trees=[],roofs=[],windows=[],stacks=[],fences=[]
 const ground=finish('highland')
 ground.vertexColors=true
 const stone=['#e5bf99','#f7e9cd','#eacebf','#fff3ce','#cd9070','#c6c8c4','#e4e1ce']
 const leaf=['#476334','#78833f','#85965a','#52672c','#365b42','#668551']
 function instances(shape,list,mat){
  const mesh=new T.InstancedMesh(shape,mat,list.length),p=new T.Object3D()
  const color=new T.Color()
  for(const [i,[x,y,z,w,h,d,tint,angle=0]] of list.entries()){
   p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=angle;p.updateMatrix()
   mesh.setMatrixAt(i,p.matrix);mesh.setColorAt(i,color.set(tint))
  }
  root.add(mesh)
 }
 function villa(x,y,z,w,h,i){
  const d=w*.72
  blocks.push([x,y+h*.5-1.8,z,w,h+3.6,d,stone[i%7]])
  stacks.push([x+w*.25,y+h+.71,z,.53,1.86,.62,'#b2a795'])
  roofs.push([x,y+h+.48,z,w*.778,1.12,d*.792,i%3?'#a65b3e':'#914633',PI/4])
  for(let v=0;v<h-1;v+=2.35)for(let k=-1;k<=1;k++){
   windows.push([x+k*w*.295,y+v+1.03,z-d*.501,w*.14,1.11,.09,random(141*i+k+v)>.62?'#ffcb80':'#526877'])
  }
 }
 // Separate coastlines are displaced along their local normal, sharing a
 // sampling function with every villa and tree planted on that slope.
 function ridge(originX,originZ,angle,length,rise,seed,far){
  const p=group(root,originX,0,originZ)
  p.rotation.y=angle
  function height(u,v){
   const s=Math.max(0,v-3),r=u+v*.36
   const spine=1+.24*sin(r*.072+seed)+.28*sin(u*.028+seed+v*.026)+.14*cos(u*.15+v*.043)
   const crag=sin(u*.21+v*.38)+.64*sin(.69*r+seed)+.46*cos(.74*v-u*.27)
   return -.61+(1-Math.exp(-s/(far?48:64)))*rise*spine+crag*Math.min(1,s*.079)
  }
  const edge=u=>2.01*sin(.072*u+seed)+1.371*cos(.12*u)
  const place=(u,v)=>[originX+u*cos(angle)+(v+edge(u))*sin(angle),height(u,v),originZ-u*sin(angle)+(v+edge(u))*cos(angle)]
  const cols=Math.ceil(length/(quality?3.17:4.6)),rows=quality?35:20
  const geometry=new T.PlaneGeometry(length,128,cols,rows)
  geometry.rotateX(-PI/2);geometry.translate(0,0,60)
  const a=geometry.attributes.position,colors=[]
  for(let j=0;j<a.count;j++){
   const x=a.getX(j),v=a.getZ(j)
   a.setY(j,height(x,v));a.setZ(j,v+edge(x))
   const y=a.getY(j)
   geometry.attributes.uv.setXY(j,(x+.83*sin(.18*v))/23,(v+y*.61+sin(.13*x))/23)
   const slope=Math.abs(height(x,v+1)-y)+Math.abs(height(x+1,v)-y)
   const c=new T.Color(v<2?'#faddb0':slope>1.32?'#f9eeeb':v>78?'#889e8c':'#a2c497')
   c.multiplyScalar(.84+.13*cos(.056*x+.18*v)+.12*random(j+seed))
   colors.push(c.r,c.g,c.b)
  }
  geometry.computeVertexNormals()
  p.add(new T.Mesh(geometry,ground))
  for(let i=0;i<Math.round(length*(quality?3.57:2.67));i++){
   const u=(random(seed+11*i)-.5)*length,v=6+random(i*8+seed)*72
   const [x,y,z]=place(u,v)
   if(i%31===0&&far&&v>17) villa(x,y,z,4+random(i+9)*3.6,3+random(i)*6,i)
   else{
    const h=3.01+4.24*random(i+200),pine=i%4===0,w=h*(pine?.153:.333+random(i+seed)*.22)
    trees.push([x,y-1.13,z,w,h,w,leaf[i%6],i])
    // Bake soft tree contact into the ground, using the same planting coordinates.
    const ix=Math.round((u/length+.5)*cols),iz=Math.round((v+4)/128*rows)
    for(let j=Math.max(0,iz-1);j<=Math.min(rows,iz+1);j++){
     for(let k=Math.max(0,ix-1);k<=Math.min(cols,ix+1);k++){
      const n=j*(cols+1)+k
      const r=(a.getX(n)-u)**2+(a.getZ(n)-v-edge(u))**2
      const shade=1-.45*Math.exp(-r/(4+w*w))
      for(let ch=0;ch<3;ch++)colors[3*n+ch]*=shade
     }
    }
   }
  }
  // One bounding volume per bank keeps the other hills out of the draw.
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  instances(canopy,trees,foliage)
  trees.length=0
  if(far)for(let i=-18;i<=18;i++){
   const [x,y,z]=place(i*8,7.9)
   villa(x,y,z,4.86+random(i)*2.7,3.6+random(i+41)*4.1,i+41)
  }
 }
 ridge(0,127,0,436,39,12,true)
 // Headlands meet both ends of the deck, including the low-angle view from the quay.
 for(const s of [-1,1])ridge(10+s*99,103,s*PI/2,140,33,19+s,false)
 if(!home){
  ridge(0,-122,PI,380,39,5,false)
  for(const s of [-1,1])ridge(s*68,-58,s*PI/2,184,32,4+s,false)
  for(const s of [-1,1]){
   fences.push([s*62.5,.27,-46,.59,.61,143,'#a1957f'])
   fences.push([s*64.05,.41,-46,2.77,1.25,143,'#496133'])
  }
  fences.push([0,.492,-118.59,130,1.076,1.75,'#84775b'])
 }
 const bridge=group(root,10,0,91)
 bridge.rotation.y=-.146
 const steel='#b4c0be',cable='#525c66'
 box(bridge,290,.91,5.53,0,9.87,0,cable)
 for(const x of [-43,43]){
  for(const j of [-1,1])box(bridge,1.31,29,1.35,x,13.42,2.41*j,steel)
  for(const y of [24.9,27.36])box(bridge,1.28,.636,5.63,x,y,0,steel)
  box(bridge,2.94,2.98,8.15,x,.279,0,'#828482')
  box(bridge,.68,.48,5.11,x,28.02,0,flat('#fb4141',2))
 }
 const arc=x=>11.36+15.97*(x/43)**2
 for(let x=-43;x<43;x+=2){
  beam(bridge,[x,arc(x),-2.49],[x+2,arc(x+2),-2.49],.139,cable,5)
  if((x+43)%4===0)box(bridge,.061,arc(x)-10,.062,x,(arc(x)+10)/2,-2.49,steel)
 }
 for(const s of [-1,1]){
  beam(bridge,[s*43,27.4,-2.49],[s*112,10,-2.49],.126,cable,6)
  for(let x=47;x<112;x+=4){
   const y=27.4-(x-43)*17.4/69
   box(bridge,.062,y-10,.061,s*x,(y+10)/2,-2.49,steel)
  }
  for(const x of [73,99,114])box(bridge,1.62,11.4,4.68,x*s,4.31,0,steel)
 }
 for(let x=-130;x<130;x+=3.7)box(bridge,.22,.21,.19,x,10.51,-2.65,flat('#ffc681',2.15))
 batch(bridge)
 bridge.traverse(o=>o.castShadow=false)
 instances(new T.BoxGeometry(),blocks,finish('limewash','#ffffff',3,4))
 instances(new T.BoxGeometry(),stacks,finish('brick'))
 if(fences.length)instances(new T.BoxGeometry(),fences,finish('masonry','#ffffff',36,1))
 instances(new T.ConeGeometry(1,1,4),roofs,finish('tiles','#ffffff',8,2))
 instances(new T.BoxGeometry(),windows,lights)
 root.traverse(o=>o.layers.enable(2))
 if(!home){
  // A headland is very wide and shallow. Its bounding sphere often reaches
  // across the camera even when the entire bank lies behind the player.
  root.updateWorldMatrix(true,true)
  const bounds=scene.userData.banks=[]
  root.traverse(node=>{
   if(node.isMesh)bounds.push({node,box:new T.Box3().setFromObject(node)})
  })
 }
 return (v,w)=>{
  foliage.color.setRGB(1+v.fall*1.48,.98-v.fall*.43,1-.35*v.fall)
  lights.color.setScalar(.27+(1-v.daylight)*2.76)
  if(water){
   const u=water.material.uniforms
   u.uLight.value=v.daylight;u.uClock.value=w.age;u.uWind.value=v.wind
   u.uCloud.value=v.cloud;u.uDusk.value=v.dusk
  }
 }
}
