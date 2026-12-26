import {T,scene,cam,group,PI,sin,cos,random,beam,batch,box,flat,finish,quality} from './engine.js'
import {woodland} from './woodland.js'
import {surface} from './harbour.js'
import {terrace,waterside} from './waterside.js'
import {steelwork} from './strait.js'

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

// Match the two triangles of each terrain cell, even in Performance mode
// where the height samples are more widely spaced than individual trees.
function groundAt(a,columns,col,row){
 const x=Math.floor(col),z=Math.floor(row),u=col-x,v=row-z
 const a0=z*(columns+1)+x,b=a0+columns+1
 if(u+v<=1)return a.getY(a0)*(1-u-v)+a.getY(b)*v+a.getY(a0+1)*u
 return a.getY(b+1)*(u+v-1)+a.getY(b)*(1-u)+a.getY(a0+1)*(1-v)
}

// Terrain outside the playable district. Z increases towards the strait.
// The same bay is visible from the living room, facing the opposite way.
export function scenery(home){
 const root=group(),water=home?surface(true):null
 if(home){root.rotation.y=PI;root.position.set(-11,-2.6,16)}
 const {canopy,foliage,weather}=woodland(),lights=new T.MeshBasicMaterial()
 const blocks=[],timber=[],trees=[],roofs=[],windows=[],lit=[],stacks=[],fences=[],trim=[],stonework=[],lamps=[]
 const shadows=[]
 const quays=home?null:waterside(root,instances,{stonework,trim,lamps,trees})
 const ground=finish('highland')
 ground.vertexColors=true
 const stone=['#e5bf99','#f7e9cd','#eacebf','#fff3ce','#cd9070','#c6c8c4','#e4e1ce']
 const leaf=['#92ba6b','#c1ba72','#b7ca99','#91a65c','#83aa93','#acc885']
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
  // A stepped stone plinth keeps downhill façades in contact with the slope.
  part(stonework,0,-1.8,0,w+.22,4.32,d+.29,'#cfbaa3')
  part(i%3?blocks:timber,0,h*.5,0,w,h,d,stone[i%7])
  part(trim,0,h-.135,0,w+.38,.31,d+.38,ivory)
  part(trim,0,h+.017,0,w+.88,.12,d+.66,'#453427')
  part(roofs,0,h+.074,0,w+.91,.75+w*.124,d+.69,roofTint)
  part(stacks,w*.29,h+1.19,d*.07,.53,1.95,.62,'#bda98e')
  part(trim,w*.29,h+2.15,d*.07,.65,.127,.73,'#5d4339')
  const width=Math.min(1.22,w*.16)
  if(quay)quays.yard(x,y,z,angle,w,d,i,accent,part)
  for(let j=0;j<levels;j++){
   const sill=.73+2.69*j
   part(trim,0,sill-.348,0,w+.16,.156,d+.23,ivory)
   // Street windows are individual planes. Lit rooms and cold glazing are
   // separate batches, so dusk can warm the occupied rooms in one update.
   for(let k=-1;k<=1;k++){
    if(quay&&!k&&!j)continue
    const u=k*w*.312,at=sill+.718,front=-d/2
    const glow=random(i*157+k*3+j+9)>.59
    // Thin frames and rails present only their front face at this distance.
    // Put them in the glass batch, keeping the heavier geometry for slabs.
    part(windows,u,at,front-.076,width+.218,1.66,1,ivory,PI)
    if(quay)quays.windows(x,y,z,angle,u,at,front,width,glow)
    else part(glow?lit:windows,u,at,front-.118,width,1.43,1,glow?lightTones[(i+j)%3]:'#355361',PI)
    if(shore){
     for(const s of [-1,1]){
      if(i%3!==1)part(windows,u+s*(width*.5+.187),at,front-.15,.242,1.49,1,accent,PI)
     }
     part(windows,u,at,front-.161,.052,1.43,1,ivory,PI)
     part(windows,u,at+.287,front-.161,width,.058,1,ivory,PI)
    }
   }
   for(const s of [-1,1])for(const k of [-1,1]){
    part(windows,s*(w*.5+.016),sill+.716,k*d*.21,width*.89,1.35,1,'#3c5464',s*PI/2)
   }
   if(j&&i%3!==0){
    const span=w*(i%2?.86:.46),v=-d/2-1
    part(trim,0,sill-.36,v+.52,span+.15,.166,1.21,ivory)
    part(trim,0,sill+.462,v,span,.087,.089,accent)
    for(let k=-3;k<=3;k++)part(windows,k*span/6,sill+.047,v,.071,.814,1,accent,PI)
    for(const s of [-1,1])part(trim,s*span*.5,sill+.462,v+.433,.089,.08,1.04,accent)
   }
  }
 }
 // Separate coastlines are displaced along their local normal, sharing a
 // sampling function with every villa and tree planted on that slope.
 function ridge(originX,originZ,angle,length,rise,seed,far,taper=22,woodDepth=80){
  const p=group(root,originX,0,originZ)
  p.rotation.y=angle
  function height(u,v){
   const s=Math.max(0,v-3),r=u+v*.36
   const spine=1+.24*sin(r*.072+seed)+.28*sin(u*.028+seed+v*.026)+.14*cos(u*.15+v*.043)
   const crag=sin(u*.21+v*.38)+.64*sin(.69*r+seed)+.46*cos(.74*v-u*.27)
   // The west goal sees the headland end-on. Blend the terminal rows
   // into the shoreline so the camera can never see under a raised end.
   // At the east turn the camera looks straight down the join between
   // adjoining hills. Roll the far edge into the wooded saddle as well.
   const side=(length*.5-Math.abs(u))/taper
   const fade=Math.max(0,Math.min(1,side,woodDepth>80?(124-v)/26:1))
   const relief=(1-Math.exp(-s/(far?48:64)))*rise*spine+crag*Math.min(1,s*.079)
   const slope=far?terrace(u,s,relief):relief
   return -.61+slope*fade*fade*(3-2*fade)
  }
  const edge=u=>2.01*sin(.072*u+seed)+1.371*cos(.12*u)
  const cols=Math.ceil(length/(quality?3.17:4.6)),rows=quality?35:20
  const geometry=new T.PlaneGeometry(length,128,cols,rows)
  geometry.rotateX(-PI/2);geometry.translate(0,0,60)
  const a=geometry.attributes.position,colors=[]
  for(let j=0;j<a.count;j++){
   const x=a.getX(j),v=a.getZ(j)
   a.setY(j,height(x,v));a.setZ(j,v+edge(x))
   const y=a.getY(j)
   geometry.attributes.uv.setXY(j,(x+.83*sin(.18*v))/16,(v+y*.61+sin(.13*x))/16)
   const slope=Math.abs(height(x,v+1)-y)+Math.abs(height(x+1,v)-y)
   const c=new T.Color(v<2?'#faddb0':slope>1.32?'#f9eeeb':v>78?'#889e8c':'#a2c497')
   const valley=Math.max(0,.25*(height(x+5,v)+height(x-5,v)+height(x,v+5)+height(x,v-5))-y)
   c.multiplyScalar((.88+.117*cos(.056*x+.18*v)+.12*random(j+seed))/(1+.173*valley))
   colors.push(c.r,c.g,c.b)
  }
  geometry.computeVertexNormals()
  p.add(new T.Mesh(geometry,ground))
  function place(u,v){
   const col=(u/length+.5)*cols,left=Math.floor(col),weight=col-left
   const offset=a.getZ(left)*(1-weight)+a.getZ(left+1)*weight+v+4
   const y=groundAt(a,cols,col,(v+4)/128*rows)
   return [originX+u*cos(angle)+offset*sin(angle),y,originZ-u*sin(angle)+offset*cos(angle)]
  }
  // The valley and contact shadows are baked into the shared terrain.
  // No per-tree shadow map pass is needed on these distant hills.
  function contact(u,v,w,density){
   const ix=Math.round((u/length+.5)*cols),iz=Math.round((v+4)/128*rows)
   const depth=v+edge(u)
   for(let j=Math.max(0,iz-2);j<=Math.min(rows,iz+2);j++){
    for(let k=Math.max(0,ix-2);k<=Math.min(cols,ix+2);k++){
     const n=j*(cols+1)+k
     const r=(a.getX(n)-u+.58)**2+(a.getZ(n)-depth+.33)**2
     const shade=1-density*Math.exp(-r/(5+w*w))
     for(let ch=0;ch<3;ch++)colors[3*n+ch]*=shade
    }
   }
  }
  const houses=[]
  if(far)for(let row=0;row<4;row++){
   for(let k=-15;k<=15;k++){
    const i=k+row*37+21
    if(random(i+483)<(row?.62:.12))continue
    const u=k*9.25+(row%2)*4.2+random(97+i)*.87
    const v=7.33+row*16+random(215+i)*(row?5.1:2.3)
    const width=5.17+random(i)*2.38
    const [x,y,z]=place(u,v)
    villa(x,y,z,width,random(i+330)>.53?3:2,i,row===0)
    houses.push([u,v,width*.5+1.42])
    contact(u,v,width*.604,.64)
   }
  }
  for(let i=0;i<Math.round(length*(quality===2?3.66:quality?3.17:2.5)*woodDepth/80);i++){
   const u=(random(seed+11*i)-.5)*length,v=6+random(i*8+seed)*woodDepth
   if(far&&houses.some(([x,z,r])=>Math.abs(x-u)<r&&Math.abs(z-v)<r+.63))continue
   const [x,y,z]=place(u,v)
   if(y<.06)continue
   const h=3.46+4.83*random(i+200)
   const pine=random(32+i)<.16+.17*sin(.056*u)+v*.004
   const w=h*(pine?.212+.045*random(i):.369+random(i+seed)*.158)
   const tint=pine?['#6a936c','#80a883','#609069'][i%3]:leaf[i%6]
   trees.push([x,y-.693,z,w,h,w,tint,i])
   contact(u,v,w,.478)
  }
  // One bounding volume per bank keeps the other hills out of the draw.
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  instances(canopy,trees,foliage)
  trees.length=0
 }
 ridge(0,127,0,436,39,12,true)
 // Headlands meet both ends of the deck, including the low-angle view from the quay.
 for(const s of [-1,1])ridge(10+s*99,103,s*PI/2,140,s>0?27:33,19+s,false,s>0?34:22)
 if(!home){
  ridge(-48,-141,PI,430,39,5,false)
  ridge(-174,-56,-PI/2,184,32,3,false)
  // Keep the valley open between town and the agricultural plots.
  ridge(167,-1,PI/2,86,31,27,false,23)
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
   if(end<start){
    const idx=g.index.array
    for(let k=0;k<idx.length;k+=3)[idx[k],idx[k+1]]=[idx[k+1],idx[k]]
   }
   for(let k=0;k<114;k++){
    const x=-171+102*random(k+seed),v=.14+.64*random(7*k+seed)
    const col=(x+173)*36/111,row=v*12,z=zAt(v)
    const y=groundAt(positions,36,col,row),h=3+3.5*random(seed-k),w=h*(k%3?.402:.202)
    trees.push([x,y-.39,z,w,h,w,leaf[k%6],k])
    for(let i=Math.max(0,Math.round(col)-1);i<=Math.min(36,Math.round(col)+1);i++){
     for(let j=Math.round(row)-1;j<=Math.round(row)+1;j++){
      const index=j*37+i
      const radius=(x-positions.getX(index))**2+(z-positions.getZ(index))**2
      const shade=1-.52*Math.exp(-radius/(3+w*w))
      for(let k=0;k<3;k++)tints[index*3+k]*=shade
     }
    }
   }
   g.setAttribute('color',new T.Float32BufferAttribute(tints,3))
   g.computeVertexNormals()
   root.add(new T.Mesh(g,ground))
   instances(canopy,trees,foliage)
   trees.length=0
  }
 }
 const bridge=group(root,10,0,91)
 bridge.rotation.y=-.146
 bridge.name='Boğaz Köprüsü'
 const steel='#9aabae',cable='#3b4856'
 const illumination=new T.MeshBasicMaterial()
 for(const side of [-1,1]){
  box(bridge,288,.135,.14,0,10.89,side*2.59,steel)
  box(bridge,288,.18,.17,0,9.54,side*2.76,steel)
  for(let x=-125;x<126;x+=4)box(bridge,.092,.58,.086,x,10.61,side*2.59,steel)
  for(const x of [-43,43]){
   if(side===1)box(bridge,.93,.64,5,x,17.8,0,steel)
   for(const edge of [-1,1]){
    const dx=x+edge*.57,dz=side*3.1
    lamps.push([10+dx*cos(-.146)+dz*sin(-.146),16.7,91+dz*cos(-.146)-dx*sin(-.146),.108,21.9,.045,'#ffb875',-.146])
   }
  }
 }
 for(let x=-120;x<=120;x+=5)for(const z of [-2.62,2.62]){
  lamps.push([10+x*cos(-.146)+z*sin(-.146),10.98,91+z*cos(-.146)-x*sin(-.146),.26,.165,.185,'#fff0c5',-.146])
 }
 box(bridge,290,.91,5.53,0,9.87,0,cable)
 for(const x of [-43,43]){
  for(const j of [-1,1])box(bridge,1.31,29,1.31,x,13.42,2.681*j,steel)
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
   box(bridge,.092,y-10,.081,s*x,(y+10)/2,-2.49,steel)
  }
  for(const x of [73,99,114])box(bridge,1.62,11.4,4.68,x*s,4.31,0,steel)
 }
 // Duplicate the suspension lines along the other edge of the deck.
 for(const member of bridge.children.slice()){
  if(Math.abs(member.position.z+2.49)>.001)continue
  const second=member.clone()
  second.position.z=2.49
  bridge.add(second)
 }
 const traffic=home?null:steelwork(bridge)
 batch(bridge)
 bridge.traverse(o=>{
  o.castShadow=false
  if(!home&&quality&&o.isMesh&&!o.isInstancedMesh&&!o.material.isMeshBasicMaterial)shadows.push(o)
 })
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
 quays?.complete()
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
  weather.value.set(w.age,v.gust,v.fall,w.cover)
  const dusk=1-v.daylight*(1-.48*v.cloud)
  lights.color.setScalar(.115+dusk*dusk*2.95)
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
