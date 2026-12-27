import {foliageWeather} from './weather-surfaces.js'
import {Blossoms} from './blossoms.js'
import {T,V,scene,mesh,beam,cyl,ell,group,blob,finish,batch,quality,PI,cos,sin,random} from './engine.js'

// Build curved blades with a sunlit ridge. All leaves of a plant share a draw call.
export class Leaves{
 constructor(){this.v=[];this.shade=[];this.idx=[]}
 blade(origin,dir,w,sag,tint,turn=0){
  // Rotate a horizontal blade edge about the shoot, keeping a slight central
  // ridge. Work directly in the vertex buffers instead of allocating five vectors.
  const {x,y,z}=origin,dx=dir.x,dy=dir.y,dz=dir.z
  const r=Math.sqrt(dx*dx+dz*dz)||1,l=Math.sqrt(r*r+dy*dy)
  const a=w*cos(turn)/r,b=w*sin(turn)/l
  const sx=-dz*a+dx*dy*b/r,sy=-r*b,sz=dx*a+dz*dy*b/r
  const tx=x+dx,ty=y+dy-sag,tz=z+dz
  const mx=x+.49*dx,my=y+.49*(dy-sag)+sag*.44,mz=z+.49*dz
  const i=this.v.length/3
  this.v.push(x,y,z,mx+sx,my+sy,mz+sz,mx,my+w*.37,mz,mx-sx,my-sy,mz-sz,tx,ty,tz)
  for(const s of [.48,.89,1.13,.88,1.18])this.shade.push(tint.r*s,tint.g*s,tint.b*s)
  this.idx.push(i,i+2,i+1,i,i+3,i+2,i+1,i+2,i+4,i+2,i+3,i+4)
 }
 // A plot's herb clumps, hedge and climbers all go into the same mesh.
 bush(x,y,z,r,h,count,seed,palette=green){
  const pos=V(),dir=V()
  for(let j=0;j<count;j++){
   const a=j*2.4+seed,v=Math.sqrt(random(j+seed)),c=cos(a),s=sin(a)
   const size=(.36+.29*random(j+seed+8))*r
   pos.set(x+r*s*v*.79,y+h*(.51+.33*random(j+34)-v*v*.44),z+r*c*v*.79)
   for(const side of [-1,1]){
    dir.set(sin(a+side)*size,(.13+.19*random(j))*h,cos(a+side)*size)
    this.blade(pos,dir,size*.4,h*.145,palette[j%palette.length],side*.7)
   }
  }
 }
 geometry(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.v,3))
  g.setAttribute('color',new T.Float32BufferAttribute(this.shade,3))
  g.setIndex(this.idx);g.computeVertexNormals()
  const count=this.v.length/3,uv=new Uint8Array(count*2)
  const blade=[128,0,0,128,128,128,255,128,128,255]
  for(let j=0;j<uv.length;j+=10)uv.set(blade,j)
  g.setAttribute('uv',new T.BufferAttribute(uv,2,true))
  g.userData.leaves=true
  return g
 }
 finish(p,shadows=true){
  if(!this.idx.length)return
  const o=new T.Mesh(this.geometry(),leafMaterial())
  o.castShadow=shadows;o.receiveShadow=true;p.add(o)
  return o
 }
}
const palettes=colors=>colors.map(c=>new T.Color(c))
const green=palettes(['#597334','#435f29','#35532b','#85974c','#99a455'])
export const sage=palettes(['#62805a','#819360','#495f44','#b1b782','#577453'])
const blossom=[...green,...green,...green,...palettes(['#ee9256'])]
const beds=new WeakMap(),treeCache=new WeakMap(),leafMaterials=new WeakMap()
function leafMaterial(){
 if(!leafMaterials.has(scene))leafMaterials.set(scene,foliageWeather(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x0f1406})))
 return leafMaterials.get(scene)
}
// Dense ground cover uses a smaller five-petal flower. Reuse its geometry
// across plots; the petal samples and their colours remain unique per bed.
const petals=new WeakMap()
function blossomHead(){
 const p=[],tone=[],indices=[]
 const add=(u,y,v,light)=>{
  p.push(u,y,v)
  tone.push(light,light,light)
  return p.length/3-1
 }
 const centre=add(0,.075,0,1)
 tone.splice(0,3,1.66,1.1,.094)
 for(let j=0;j<5;j++){
  const a=j*2*PI/5,c=cos(a),s=sin(a),lift=.052*cos(j*12.4)
  const point=(u,v,y,light)=>add(u*c-v*s,y+lift*u,u*s+v*c,light)
  const base=point(.17,0,-.106,.721)
  point(.562,-.346,.213,.862)
  point(.561,0,.072,.968)
  point(.562,.346,.213,.862)
  point(.873,-.226,.359,1.131)
  point(1.0,0,.386,1.358)
  point(.873,.226,.359,1.17)
  for(const k of [0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3])indices.push(base+k)
  const stamen=point(.22,0,.039,1)
  tone.splice(-3,3,1.28,.896,.104)
  const next=j===4?8:stamen+8
  indices.push(centre,next,stamen,base,stamen,next)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tone,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}
export class GroundFlowers extends Blossoms{
 draw(parent){
  if(!this.samples.length)return
  if(!petals.has(scene)){
   const pos=[0,-.39,0],color=[.55,.55,.55],indices=[]
   for(let j=0;j<5;j++){
    const a=2*PI*j/5,i=1+3*j
    for(const t of [-1,0,1]){
     const radius=t?.645:1,shade=t?.837:1.287
     pos.push(radius*cos(a+t*.756),t?.306:.626,radius*sin(a+t*.756))
     color.push(shade,shade,shade)
    }
    indices.push(0,i+2,i,i,i+2,i+1)
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(color,3))
   geo.setIndex(indices);geo.computeVertexNormals()
   geo.userData.maxDistance=[51,79,124][quality]
   if(quality){
    const head=blossomHead()
    head.userData.maxDistance=geo.userData.maxDistance
    head.userData.distant=geo
    head.userData.switchDistance=quality===2?9:5.68
    petals.set(scene,head)
   }else petals.set(scene,geo)
  }
  const mesh=new T.InstancedMesh(petals.get(scene),leafMaterial(),this.samples.length)
  this.samples.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.receiveShadow=true
  parent.add(mesh)
 }
}
export function palm(p,x,z,s=1){
 const q=group(p,x,0,z);q.scale.setScalar(s)
 const ceramic=finish('plaster','#b86b49')
 cyl(q,.266,.18,.49,0,.246,0,ceramic,28)
 cyl(q,.279,.28,.073,0,.477,0,ceramic,28)
 cyl(q,.253,.262,.021,0,.514,0,'#362d20',28)
 cyl(q,.202,.205,.053,0,.027,0,'#844522',24)
 const leaves=new Leaves()
 for(let j=0;j<21;j++){
   const angle=2.399*j,dx=sin(angle),dz=cos(angle),t=j/21
   const span=.69-.51*t,height=.41+t*.93+.17*random(j)
   const spot=u=>V(dx*(.044+span*u*u),.49+height*(1.64*u-.82*u*u)-.24*(1-t)*u**4,dz*(.044+span*u*u))
   for(let k=0;k<4;k++)beam(q,spot(k*.25).toArray(),spot((k+1)*.25).toArray(),.009,'#667439',5)
   const tint=new T.Color(['#40551d','#719040','#415c2e','#748837','#324f28'][j%5])
   for(let l=0;l<8;l++)for(const side of [-1,1]){
     const a=.27+l*.093,w=(.104+.105*sin(a*PI))*(1-.29*t)
     const offset=V(.17*dx+w*side*dz,.11+.1*t,.17*dz-w*side*dx)
     leaves.blade(spot(a),offset,.023,.2*a,tint,side*.35)
   }
 }
 leaves.finish(q)
 blob(q,0,.03,0,.93,.77,.78);batch(q)
 return q
}

// Cluster repeated pots and promenade bushes by bed for local frustum culling.
// The 32-instance pages also bound memory when a new row is added.
export function shrub(p,x,y,z,r,h,count,seed=0,flowers=false){
 if(!beds.has(p))beds.set(p,new Map())
 const groups=beds.get(p),key=[Math.floor(x/8),Math.floor(z/8),count,flowers].join('/')
 let bed=groups.get(key)
 if(!bed||bed.count===32){
  const leaves=new Leaves()
  leaves.bush(0,0,0,1,1,count,31,flowers?blossom:green)
  bed=new T.InstancedMesh(leaves.geometry(),leafMaterial(),32)
  bed.count=0;bed.receiveShadow=true
  p.add(bed);groups.set(key,bed)
 }
 const pose=new T.Matrix4().makeRotationY(seed*2.39)
 pose.scale(V(r,h,r));pose.setPosition(x,y,z)
 bed.setMatrixAt(bed.count++,pose)
 bed.instanceMatrix.needsUpdate=true;bed.boundingSphere=null
}

const crowns={
 plane:palettes(['#476128','#738039','#698531','#384f28','#647029','#88a549']),
 olive:sage,
 lemon:palettes(['#43682b','#4c752d','#557734','#2e5324','#638730']),
 cypress:palettes(['#274329','#3a5930','#4c6433','#45552b'])
}
// Flared roots and an uneven cross section catch a thin edge of light
// under the canopy. All specimens of one species share these buffers.
function trunk(q,bark,seed){
 const n=quality?16:10
 const v=[],uv=[],index=[]
 const rows=[[-.039,.235],[.022,.249],[.113,.219],[.327,.193],[.766,.173],[1.39,.148],[1.848,.134],[2.37,.113],[2.98,.086]]
 for(let i=0;i<rows.length;i++){
  const [y,r]=rows[i]
  const dx=.048*sin(y*1.67+seed)*sin(y*1.15),dz=.029*sin(2.8*y)
  for(let j=0;j<=n;j++){
   const a=2*PI*j/n
   const knots=.086*sin(3*a+seed+y*.51)+.075*cos(5*a-y*.71)
   const flare=.137*Math.max(0,1-y*3.5)*Math.pow(.5+.5*cos(5*a+seed),3)
   const w=r*(1+knots)+flare
   v.push(dx+w*sin(a),y,dz+w*cos(a));uv.push(j/n,.5*y)
   const k=v.length/3-1
   if(i&&j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 mesh(q,g,bark,0,0,0)
 if(!quality)return
 for(let j=0;j<5;j++){
  const a=(PI*2*j-seed)*.2
  const p=(r,y,offset=0)=>V(r*sin(a+offset),y,r*cos(a+offset))
  const bend=.38*(random(j+seed)-.5)
  const curve=new T.CatmullRomCurve3([p(.122,.416),p(.188,.175,bend),p(.35,.064),p(.54,-.002,-bend),p(.751,-.038,bend)])
  const root=new T.TubeGeometry(curve,6,.075,5,false)
  const {position,uv}=root.attributes,point=V()
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=uv.getY(i)
   const pivot=curve.getPointAt(u)
   point.fromBufferAttribute(position,i).sub(pivot).multiplyScalar(1.33-u*1.246).add(pivot)
   position.setXYZ(i,point.x,point.y,point.z)
   uv.setXY(i,v*.398,u*.471)
  }
  mesh(q,root,bark,0,0,0)
 }
}
function specimen(kind){
 const q=new T.Group(),bark=finish('bark','#e2cbb0',1,2)
 const slender=kind==='cypress',olive=kind==='olive',fruit=kind==='lemon'
 const lemons=fruit&&group(q)
 const palette=crowns[kind]
 const density=(slender?28:kind==='plane'?67:45)*[.64,1,1.24][quality]
 trunk(q,bark,slender?55:olive?116:fruit?19:73)
 const thicket=new Leaves(),pos=V(),dir=V(),color=new T.Color()
 for(let j=0;j<14;j++){
  const a=j*2.4+1.38
  const span=slender?.31-.021*j:(1.93-.084*j)*(fruit?.82:1)
  const height=slender?1.18+j*.405:(olive?2.96:3.24)+j*(olive?.092:.143)
  const center=V(cos(a)*span,height,sin(a)*span)
  if(!slender){
   const start=V(0,1.63+j*.078,0),joint=start.clone().lerp(center,.48).add(V(.1,.27,-.066))
   beam(q,start.toArray(),joint.toArray(),.088,bark,6)
   beam(q,joint.toArray(),center.toArray(),.045,bark,6)
   if(quality){
    const mid=joint.clone().lerp(center,.57)
    const twig=mid.clone().add(V(sin(a)*.329,.411,-cos(a)*.36))
    beam(q,mid.toArray(),twig.toArray(),.022,bark,5)
   }
  }
  const radius=slender?.637-.032*j:fruit?.904:1.058
  for(let i=0;i<density;i++){
   const f=i+j*211+138,l=f*2.399,e=2*random(f)-1,rad=Math.sqrt(1-e*e)
   const v=radius*random(f+88)**.3
   pos.set(center.x+cos(l)*rad*v,center.y+e*v*(slender?1.46:.907),center.z+sin(l)*rad*v)
   color.copy(palette[i%palette.length]).multiplyScalar(.73+e*.32+.28*random(f+82))
   for(let side=-1;side<=1;side++){
    const theta=l+side*1.8,sz=slender?radius*.54:.278+.23*random(f+61)
    dir.set(sz*sin(theta),slender?.469:.42*random(f+11),sz*cos(theta))
    thicket.blade(pos,dir,slender?.131:olive?.124:.158,.168,color,side*.76)
   }
   // Attach fruit to actual leaf nodes, at the lit periphery of each branch.
   if(fruit&&i%9===0&&v>.66&&e<.34){
    const lemon=ell(lemons,.085,.115,.087,pos.x,pos.y-.062,pos.z,(i+j)%4?'#f6ba1d':'#ffd446',quality?8:6)
    lemon.rotation.z=(random(f)-.5)*.688
    if(quality)ell(lemons,.027,.029,.026,pos.x,pos.y-.158,pos.z,'#efa42c',5)
   }
  }
 }
 if(lemons){lemons.name='lemons';batch(lemons)}
 thicket.finish(q);batch(q)
 return q
}
export function tree(p,x,z,size,kind='plane'){
 if(!treeCache.has(scene))treeCache.set(scene,new Map())
 const templates=treeCache.get(scene)
 if(!templates.has(kind))templates.set(kind,specimen(kind))
 // Rotate and vary each specimen. All trees of its kind share GPU buffers.
 const q=templates.get(kind).clone()
 if(kind!=='lemon')q.userData.species=kind
 p.add(q);q.position.set(x,0,z)
 q.rotation.y=2*PI*random(x+z*.471)
 const span=kind==='cypress'?1.86:4.4
 q.scale.set(size,size*(.94+.134*random(z+x*.21)),size)
 blob(q,0,.023,0,span,span,.51)
 return q
}
