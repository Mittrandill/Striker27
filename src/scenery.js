import {T,scene,cam,group,PI,sin,cos,random,finish,quality} from './engine.js'
import {plantGrove,groveKind} from './groves.js'
import {woodland} from './woodland.js'
import {surface} from './harbour.js'
import {bluffs} from './sea-bluffs.js'
import {ridgeShadows} from './ridge-shadows.js'
import {fixedLamp} from './street-lights.js'
import {shoreJoinery} from './shore-houses.js'
import {hillFinish} from './hill-finish.js'
import {terrain,groundAt} from './outer-ridges.js'
import {waterside} from './waterside.js'
import {fortress,fortGround} from './incirli.js'
import {suspension} from './suspension.js'

// A shared hipped roof with a real overhang and a ridge. The local UVs
// run down each slope so that the terracotta courses meet at the hips.
function roofShape(){
 const xyz=[],uv=[]
 const a=[-.5,0,-.5],b=[-.32,1,0],c=[.32,1,0],d=[.5,0,-.5],e=[.5,0,.5],f=[-.5,0,.5]
 function side(p,q,r,s){
  xyz.push(...p,...q,...r,...p,...r,...s)
  uv.push(0,0,.18,1,.82,1,0,0,.82,1,1,0)
 }
 side(a,b,c,d);side(e,c,b,f)
 xyz.push(...f,...b,...a,...d,...c,...e)
 uv.push(0,0,.375,1,.75,0,0,0,.375,1,.75,0)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 return g
}

// Terrain outside the playable district. Z increases towards the strait.
// The same bay is visible from the living room, facing the opposite way.
export function scenery(home){
 const root=group(),water=home?surface(true):null
 if(home){root.rotation.y=PI;root.position.set(-11,-2.6,16)}
 const {canopy,foliage,weather,flower}=woodland(),lights=new T.MeshBasicMaterial()
 const blocks=[],timber=[],trees=[],roofs=[],windows=[],lit=[],stacks=[],fences=[],trim=[],stonework=[],lamps=[]
 const shadows=[]
 if(!home){
  scene.userData.across=root
  // eveningLights clones the bank material for the coastal light volume.
  // The original remains with the town, sharing wind and season uniforms.
  scene.userData.treetops={canopy,foliage}
 }
 const historic=shoreJoinery(root,instances,{trim,lamps,roofs,windows,stonework})
 const quays=home?null:waterside(root,instances,{stonework,trim,lamps,trees})
 const ground=hillFinish()
 const stone=['#e5bf99','#f7e9cd','#eacebf','#fff3ce','#cd9070','#c6c8c4','#e4e1ce']
 function instances(shape,list,mat){
  const mesh=new T.InstancedMesh(shape,mat,list.length),p=new T.Object3D()
  const color=new T.Color()
  for(const [i,[x,y,z,w,h,d,tint,angle=0]] of list.entries()){
   p.position.set(x,y,z);p.scale.set(w,h,d);p.rotation.y=angle;p.updateMatrix()
   mesh.setMatrixAt(i,p.matrix);mesh.setColorAt(i,color.set(tint))
  }
  root.add(mesh)
  if(!home&&quality&&list!==trees&&list!==windows&&list!==lit&&list!==lamps&&!mat.transparent){
   mesh.receiveShadow=true
   if(!shape.userData.leaves)shadows.push(mesh)
  }
  return mesh
 }
 function villa(x,y,z,w,levels,i,shore){
  const quay=quays&&shore&&Math.abs(x-8)<76
  const angle=(random(i+154)-.5)*(shore?.12:.45)
  const d=w*(.66+.19*random(i-122)),h=2.69*levels
  const ivory='#f5e8cf',accent=['#4f715e','#283e52','#7a3c2c','#356c7a'][i%4]
  const lightTones=['#ffaf62','#ffcc83','#ffe3b6']
  const roofTint=['#c66d46','#b44e35','#8f4d42','#7b6c61'][i%4]
  function part(list,dx,dy,dz,width,height,depth,color,turn=0){
   list.push([x+dx*cos(angle)+dz*sin(angle),y+dy,z+dz*cos(angle)-dx*sin(angle),width,height,depth,color,angle+turn])
  }
  const cast=(dx,dy,dz,power,range,width=0,cone=.27)=>{
   if(!home)fixedLamp(root,x+dx*cos(angle)+dz*sin(angle),y+dy,z+dz*cos(angle)-dx*sin(angle),
    power,range,{width,angle,cone})
  }
  if(!quay){
   part(lamps,0,2.433,-d*.5-.372,.196,.271,.147,'#ffcb8b')
   cast(0,2.434,-d*.5-.631,3.47,4.51,.36,.74)
  }
  // A stepped stone plinth keeps downhill façades in contact with the slope.
  part(stonework,0,-1.8,0,w+.22,4.32,d+.29,'#cfbaa3')
  part(i%3?blocks:timber,0,h*.5,0,w,h,d,stone[i%7])
  part(trim,0,h-.135,0,w+.38,.31,d+.38,ivory)
  part(trim,0,h+.017,0,w+.88,.12,d+.66,'#453427')
  part(roofs,0,h+.074,0,w+.91,.75+w*.124,d+.69,roofTint)
  part(stacks,w*.29,h+1.19,d*.07,.53,1.95,.62,'#bda98e')
  part(trim,w*.29,h+2.15,d*.07,.65,.127,.73,'#5d4339')
  part(trim,w*.29,h+1.83,d*.07,.635,.108,.711,ivory)
  for(const s of [-1,1])part(stacks,w*.29+s*.128,h+2.29,d*.07,.151,.257,.316,'#613f2e')
  const width=Math.min(1.22,w*.16)
  const details=historic.house(part,cast,x,y,z,w,h,d,angle,i,accent,!!quay)
  if(quay)quays.yard(x,y,z,angle,w,d,i,accent,part)
  for(let j=0;j<levels;j++){
   const sill=.73+2.69*j,depth=details.bay(j)
   part(trim,0,sill-.348,0,w+.16,.156,d+.23,ivory)
   // Street windows are individual planes. Lit rooms and cold glazing are
   // separate batches, so dusk can warm the occupied rooms in one update.
   for(let k=-1;k<=1;k++){
    if(!k&&!j)continue
    const u=k*w*.312,at=sill+.718,front=-d/2-(k?0:depth)
    const pane=k||!depth?width:w*.231
    const glow=random(i*157+k*3+j+9)>.59
    if(glow)cast(u,at,front-.567,quay?1.71:1.327,3.449,pane*.76,.158)
    details.window(u,at,front,pane,glow)
    // Thin frames and rails present only their front face at this distance.
    // Put them in the glass batch, keeping the heavier geometry for slabs.
    part(windows,u,at,front-.076,pane+.218,1.66,1,ivory,PI)
    if(quay)quays.windows(x,y,z,angle,u,at,front,pane,glow)
    else part(glow?lit:windows,u,at,front-.118,pane,1.43,1,glow?lightTones[(i+j)%3]:'#355361',PI)
    part(windows,u,at,front-.161,.052,1.43,1,ivory,PI)
    part(windows,u,at+.287,front-.161,pane,.058,1,ivory,PI)
   }
   for(const s of [-1,1])for(const k of [-1,1]){
    part(windows,s*(w*.5+.016),sill+.716,k*d*.21,width*.89,1.35,1,'#3c5464',s*PI/2)
   }
   if(j&&!depth&&i%3!==0){
    const span=w*(i%2?.86:.46),v=-d/2-1
    details.balcony(j,span)
    part(trim,0,sill-.36,v+.52,span+.15,.166,1.21,ivory)
    part(trim,0,sill+.462,v,span,.087,.089,accent)
    for(let k=-3;k<=3;k++)part(windows,k*span/6,sill+.047,v,.071,.814,1,accent,PI)
    for(const s of [-1,1])part(trim,s*span*.5,sill+.462,v+.433,.089,.08,1.04,accent)
   }
  }
 }
 // Separate coastlines are displaced along their local normal, sharing a
 // sampling function with every villa and tree planted on that slope.
 function ridge(originX,originZ,angle,length,rise,seed,far,taper=22,woodDepth=80,coast=false,backSlope=false){
  const p=group(root,originX,0,originZ)
  p.rotation.y=angle
  const {sample,houses,contact,finish:resolve}=terrain({length,rise,seed,far,coast,backSlope,taper,quality,random})
  function place(u,v){
   const [,y,offset]=sample(u,v)
   return [originX+u*cos(angle)+offset*sin(angle),y,originZ-u*sin(angle)+offset*cos(angle)]
  }
  for(const {u,v,w,row,id} of houses){
   const [x,y,z]=place(u,v)
   villa(x,y,z,w,random(id+330)>.53?3:2,id,row===0)
   contact(u,v,w*.604,.64)
  }
  if(far)fortress(root,home,contact,lamps,trees)
  const occupied=(u,v)=>far&&(fortGround(u,v)||houses.some(o=>Math.abs(o.u-u)<o.radius&&Math.abs(o.v-v)<o.radius+.63))
  const num=Math.round(length*(quality===2?5.227:quality?4.48:3.48)*woodDepth/80)
  for(let i=0;i<num;i++){
   const u=(random(seed+11*i)-.5)*(length-.6),v=4.738+random(i*8+seed)*woodDepth
   if(occupied(u,v))continue
   const [x,y,z]=place(u,v)
   if(y<.06)continue
   const k=i+seed*157
   const nearGarden=far&&v<27&&Math.abs(u)<74
   const species=groveKind(u,v,seed,random(k+32),nearGarden)
   if(coast&&Math.abs(z-91-.147*(x-10))<5.3&&species!==6)continue
   const w=plantGrove(trees,x,y,z,k,species,random,nearGarden?.891:1)
   contact(u,v,w,.286)
   if(species===6||i%5||v>65)continue
   const du=1.83*cos(6.8*k),dv=1.251*sin(6.8*k)
   if(Math.abs(u+du)>=length*.5-.2)continue
   if(occupied(u+du,v+dv))continue
   const [sx,sy,sz]=place(u+du,v+dv)
   if(sy>.04)plantGrove(trees,sx,sy,sz,k+4316,6,random,.879)
  }
  // One bounding volume per bank keeps the other hills out of the draw.
  if(coast)bluffs(Math.sign(angle),instances,trees,place,contact)
  p.add(new T.Mesh(resolve(),ground))
  instances(canopy(trees),trees,foliage)
  trees.length=0
 }
 ridge(0,127,0,436,39,12,true)
 // Headlands meet both ends of the deck, including the low-angle view from the quay.
 for(const s of [-1,1])ridge(10+s*99,103,s*PI/2,140,s>0?27:33,19+s,false,s>0?34:22,80,true)
 if(!home){
  ridge(-48,-141,PI,430,39,5,false)
  ridge(-174,-56,-PI/2,184,32,3,false)
  // Keep the valley open between town and the agricultural plots.
  ridge(167,-1,PI/2,86,31,27,false,23,80,false,true)
  ridge(339,-139,PI,403,33,9,false,28,60)
  ridge(515,-82,PI/2,148,38,31,false,24,55)
  ridge(349,-28,0,377,29,14,false,30,58)
  for(const edge of [-168,62]){
   const s=Math.sign(edge)
   const runs=s>0?[[-88.25,100.5]]:[[-56.5,164]]
   for(const [z,length] of runs){
    fences.push([edge+s*.5,.27,z,.59,.61,length,'#a1957f'])
    fences.push([edge+s*2.05,.41,z,2.77,1.25,length,'#496133'])
   }
  }
  fences.push([0,.492,-138.59,130,1.076,1.75,'#84775b'])
  // Join the upper railway, west campus and the strait without crossing
  // either the playing surface or the three public approaches to it.
  for(const [start,end,seed] of [[.69,34.8,344],[-117.06,-148,189]]){
   const g=new T.PlaneGeometry(111,1,36,12)
   const positions=g.attributes.position,tints=[]
   const height=(x,v)=>{
    const edge=Math.min(1,Math.max(0,(-62-x)*.083))
    const hill=5.2+1.84*sin(x*.22)+1.65*sin(v*5+x*.093)
    return -.05+Math.sin(v*PI)*edge*hill-(start>0?1.6:0)*v**4
   }
   const zAt=v=>start+(end-start)*v
   for(let k=0;k<positions.count;k++){
    const x=positions.getX(k)-117.5,v=.5-positions.getY(k)
    const h=height(x,v)
    positions.setXYZ(k,x,h,zAt(v))
    g.attributes.uv.setXY(k,x/11,(zAt(v)+h*.411)/11)
    const green=new T.Color(v>.78?'#d0c7a8':'#7e9f76').multiplyScalar(.73+.27*random(k+seed))
    tints.push(green.r,green.g,green.b)
   }
   // The pitch is flanked by two solid grassy berms. Store a lower
   // bound for their cross section using actual edges of the mesh.
   const spans=scene.userData.berms??=[]
   for(let i=0;i<36;i++){
    let height=0,depth=0
    for(let j=1;j<12;j++){
     const k=j*37+i,h=Math.min(positions.getY(k),positions.getY(k+1))
     if(h>height){height=h;depth=positions.getZ(k)}
    }
    if(height>.44)spans.push({across:true,depth,centre:(positions.getX(i)+positions.getX(i+1))/2,half:(positions.getX(i+1)-positions.getX(i))/2,height:height-.088})
   }
   if(end<start){
    const idx=g.index.array
    for(let k=0;k<idx.length;k+=3)[idx[k],idx[k+1]]=[idx[k+1],idx[k]]
   }
   for(let k=0;k<(quality?171:128);k++){
    const x=-171+102*random(k+seed),v=.14+.64*random(7*k+seed)
    const col=(x+173)*36/111,row=v*12,z=zAt(v)
    const y=groundAt(positions,36,col,row)
    const kind=groveKind(x,z,seed,random(seed+12*k))
    const w=plantGrove(trees,x,y,z,k+seed,kind,random,.918)
    for(let i=Math.max(0,Math.round(col)-1);i<=Math.min(36,Math.round(col)+1);i++){
     for(let j=Math.round(row)-1;j<=Math.round(row)+1;j++){
      const index=j*37+i
      const radius=(x-positions.getX(index))**2+(z-positions.getZ(index))**2
      const shade=1-.35*Math.exp(-radius/(3+w*w))
      for(let k=0;k<3;k++)tints[index*3+k]*=shade
     }
    }
   }
   g.setAttribute('color',new T.Float32BufferAttribute(tints,3))
   g.computeVertexNormals()
   root.add(new T.Mesh(g,ground))
   instances(canopy(trees),trees,foliage)
   trees.length=0
  }
 }
 const illumination=new T.MeshBasicMaterial()
 const traffic=suspension(root,home,lamps,shadows)
 const cube=new T.BoxGeometry(),pane=new T.PlaneGeometry()
 instances(cube,lamps,illumination)
 instances(cube,blocks,finish('limewash','#ffffff',3,4))
 instances(cube,timber,finish('clapboard','#ffffff',3,4))
 instances(cube,stonework,finish('masonry','#ffffff',2.7,1.6))
 instances(cube,trim,finish('painted','#ffffff',1,1))
 instances(cube,stacks,finish('brick'))
 if(fences.length)instances(new T.BoxGeometry(),fences,finish('masonry','#ffffff',36,1))
 instances(roofShape(),roofs,finish('tiles','#ffffff',4,1.5))
 instances(pane,windows,new T.MeshLambertMaterial({emissive:0x010308}))
 instances(pane,lit,lights)
 historic.complete()
 quays?.complete()
 root.traverse(o=>o.layers.enable(2))
 if(quality)scene.userData.horizon=ridgeShadows(root,foliage,quality)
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
  weather.value.set(w.age,v.gust,v.fall,w.cover)
  flower.value=w.current.season===0?1:0
  const dusk=1-v.daylight*(1-.48*v.cloud)
  lights.color.setScalar(.097+dusk*dusk*1.687)
  illumination.color.setScalar(.22+dusk*dusk*4.8)
  const near=cam.position.z>53
  for(const o of shadows)o.castShadow=near
  traffic?.(w.age,dusk)
  quays?.update(v,w)
  if(water){
   const u=water.material.uniforms
   u.uLight.value=v.daylight;u.uClock.value=w.age;u.uWind.value=v.wind
   u.uCloud.value=v.cloud;u.uDusk.value=v.dusk
  }
 }
}
