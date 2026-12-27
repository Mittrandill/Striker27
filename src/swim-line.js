import * as T from 'three'

export const lineFloats=41
const count=lineFloats
const {sin,cos,PI}=Math

// Keep two floats on the western shoulder, never across the kayak slip.
export function boundaryPoint(i){
 return {x:i<2?-51.39:-56.8+i*2.77,z:49.36-Math.max(0,2-i)*3.38}
}
function mould(n,simple=false){
 // Separate coloured rings share the curved profile of a hollow float.
 // End stops, reflective tape, weld and moulded ribs are part of one mesh.
 const profile=simple?[
  [-.203,.027,0],[-.116,.157,1],[-.07,.175,0],[.07,.175,1],[.116,.157,0],[.203,.027,0]
 ]:[
  [-.231,.007,2],[-.231,.04,2],[-.197,.04,2],[-.194,.09,1],
  [-.167,.127,0],[-.136,.149,0],[-.119,.157,1],[-.081,.167,0],
  [-.061,.171,0],[-.014,.177,0],[-.009,.182,3],
  [.009,.182,0],[.014,.177,0],[.061,.171,0],[.081,.167,1],
  [.119,.157,0],[.136,.149,0],[.167,.127,1],[.194,.09,2],
  [.197,.04,2],[.231,.04,2],[.231,.007,2]
 ]
 const palette=['#ffbd17','#fff2cf','#373a32','#d77c0b'].map(t=>new T.Color(t))
 const g=new T.BufferGeometry(),positions=[],colors=[],index=[],normal=[]
 for(let j=0;j<profile.length-1;j++){
  const [u,r,c]=profile[j],[v,s]=profile[j+1]
  const base=positions.length/3,dy=s-r,dx=v-u,d=Math.hypot(dy,dx)
  for(let i=0;i<=n;i++){
   const a=2*PI*i/n,f=(i%2&&c===0)?.979:1
   for(const [x,b] of [[u,r],[v,s]]){
    positions.push(x,b*cos(a)*f,b*sin(a)*f)
    normal.push(-dy/d,cos(a)*dx/d,sin(a)*dx/d)
    colors.push(palette[c].r,palette[c].g,palette[c].b)
   }
   if(i){
    const k=base+i*2
    index.push(k-2,k,k-1,k,k+1,k-1)
   }
  }
 }
 for(const [key,data] of [['position',positions],['color',colors],['normal',normal]])
  g.setAttribute(key,new T.Float32BufferAttribute(data,3))
 g.setIndex(index)
 return g
}
function instance(root,g,m,n){
 const o=new T.InstancedMesh(g,m,n)
 o.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.receiveShadow=true
 o.layers.enable(2)
 root.add(o)
 return o
}

export function swimLine(parent,height,quality,location){
 const root=new T.Group()
 root.userData.moving=true
 parent.add(root)
 const segments=quality?4:2,links=(count-1)*segments
 const rubber=quality?new T.MeshStandardMaterial({vertexColors:true,roughness:.371}):
  new T.MeshLambertMaterial({vertexColors:true})
 rubber.emissive.setRGB(.046,.021,.001)
 const floats=instance(root,mould(quality?16:10),rubber,count)
 const cord=new T.CylinderGeometry(.014,.014,1,quality?6:4,1,true)
 const rope=instance(root,cord,new T.MeshLambertMaterial({color:0xd1b582}),links)
 // Distant floats share their full-resolution positions, including the
 // lean on the wave front. The thinner rope is dropped once it falls below a pixel.
 const distant=instance(root,mould(6,true),rubber,count)
 distant.instanceMatrix=floats.instanceMatrix
 distant.visible=false
 const axisX=new T.Vector3(1,0,0),axisY=new T.Vector3(0,1,0)
 const matrix=new T.Matrix4(),turn=new T.Quaternion(),centre=new T.Vector3()
 const size=new T.Vector3(1,1,1),delta=new T.Vector3()
 const points=Array.from({length:links+1},(_,i)=>{
  const j=i/segments,a=boundaryPoint(Math.floor(j)),b=boundaryPoint(Math.ceil(j))
  const v=j%1,x=a.x+(b.x-a.x)*v,z=a.z+(b.z-a.z)*v
  const slack=4*v*(1-v)
  return {x,z,slack,p:new T.Vector3()}
 })
 // Use the same barycentric height as the ferry, including the sparse
 // low-quality mesh. Preallocated points serve both line ends and axes.
 function update(t,wind){
  const amplitude=.04+.083*wind
  for(let i=0;i<=links;i++){
   const {x,z,slack,p}=points[i]
   const drift=sin(.461*t+.17*x+.44*z)+.39*cos(t*.57+.67*x)
   const d=amplitude*drift
   const px=x+(i<segments*2?d:d*.205),pz=z+(i<segments*2?d*.19:d)
   p.set(px,height(px,pz,t,wind)+.055-.037*slack,pz)
   if(!i)continue
   const a=points[i-1].p
   delta.subVectors(p,a)
   size.y=delta.length()+.007
   turn.setFromUnitVectors(axisY,delta.normalize())
   centre.lerpVectors(a,p,.5)
   rope.setMatrixAt(i-1,matrix.compose(centre,turn,size))
  }
  size.y=1
  for(let j=0;j<count;j++){
   const k=j*segments
   location[j].set(points[k].p.x,points[k].p.z)
   delta.subVectors(points[Math.min(links,k+1)].p,points[Math.max(0,k-1)].p)
   turn.setFromUnitVectors(axisX,delta.normalize())
   floats.setMatrixAt(j,matrix.compose(points[k].p,turn,size))
  }
  floats.instanceMatrix.needsUpdate=rope.instanceMatrix.needsUpdate=true
 }
 update.view=(eye,zoom=1)=>{
  const d=Math.hypot(Math.max(0,Math.abs(eye.x-1.25)-53),Math.max(0,Math.abs(eye.z-46)-3.7))
  const range=[11,18,26][quality]*zoom*(floats.visible?1.127:1)
  root.visible=d<[65,95,131][quality]*zoom
  floats.visible=d<range
  distant.visible=!floats.visible
  rope.visible=d<41*zoom
 }
 update(0,0)
 return update
}
