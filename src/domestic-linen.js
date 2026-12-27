import {T,PI,scene,mesh,box,cyl,beam,ell,canvasMat,finish,sin,cos,random} from './engine.js'
import {air,windOffset} from './weather-surfaces.js'

const linen=new WeakMap()
function cloth(){
 if(!linen.has(scene)){
  const m=canvasMat(256,512,(g,w,h)=>{
   g.fillStyle='#fff9e9';g.fillRect(0,0,w,h)
   for(let j=0;j<w;j+=3){
    g.fillStyle=j%2?'#8548111d':'#6a57300a'
    g.fillRect(j,0,1,h)
   }
   for(let j=0;j<h;j+=3){
    g.fillStyle=j%2?'#9151211a':'#ecdaca14'
    g.fillRect(0,j,w,1)
   }
   for(const y of [11,16,454,462,491,499]){
    g.fillStyle='#638579';g.fillRect(0,y,w,y<20?2:3)
   }
   g.strokeStyle='#bb6b36';g.lineWidth=2
   for(let i=0;i<11;i++){
    const x=25.6*i
    g.beginPath();g.moveTo(x-11,478);g.lineTo(x,468)
    g.lineTo(x+11,478);g.lineTo(x,488);g.closePath();g.stroke()
    g.fillStyle='#9a4937';g.fillRect(x-2,476,4,5)
   }
   for(let i=0;i<5000;i++){
    g.fillStyle='#95694820'
    g.fillRect(random(i)*w,random(i+1)*h,1,1+random(i+3)*5)
   }
  },false)
  m.vertexColors=true;m.roughness=.93
  linen.set(scene,m)
 }
 return linen.get(scene)
}

// The curtains part in the middle. The ties gather the lower folds at
// the jambs, leaving the street visible through the centre of each pane.
export function curtains(p,seed=0){
 const walnut=finish('timber','#63412b'),brass=finish('bronze','#ba8247')
 const radius=.866
 beam(p,[-radius,.892,-.242],[radius,.892,-.242],.022,walnut)
 for(const s of [-1,1]){
  ell(p,radius*.047,.047,.047,s*(radius+.009),.892,-.242,brass,8)
  box(p,.028,.091,.156,s*.814,.889,-.203,brass)
 }
 const points=[],uv=[],indices=[],col=[]
 const m=18,n=11
 for(const s of [-1,1]){
  const open=.053+.23*random(seed+s)
  const tie=.71+.086*random(seed+s*7)
  const color=new T.Color(seed<0?'#fff5d4':'#fffbe2')
  for(let j=0;j<=n;j++){
   const t=j/n,gather=Math.pow(t*(2-t),3)*(.5+sin(t*PI)*.5)
   const breadth=(1-gather)*(.773-open)+gather*(.072+.219*Math.max(0,(t-tie)*4))
   for(let i=0;i<=m;i++){
    const f=i/m
    const pleat=sin(f*PI*7+.372*sin(t*4.1+seed))
    const x=s*(.803-breadth*f-.048*sin(t*PI))
    const y=.894-t*1.761-.027*sin(PI*f)+.019*t*pleat
    const z=-.228-.043*pleat-.024*sin(t*2)
    const k=points.length/3
    points.push(x,y,z);uv.push(f,1-t)
    col.push(color.r,color.g,color.b)
    if(i*j)indices.push(k-m-2,k-1,k,k-m-2,k,k-m-1)
   }
  }
  const y=.894-tie*1.761
  box(p,.226,.042,.151,s*.652,y,-.251,brass,.014)
  const u=s*.572
  beam(p,[u,y,-.318],[u,y-.163,-.332],.007,brass,5)
  cyl(p,.019,.029,.064,u,y-.18,-.332,brass,8)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setIndex(indices);g.computeVertexNormals()
 mesh(p,g,cloth(),0,0,0,false)
}

// Each strip has an anchored top edge. Rotate the individual segments in
// the breeze to keep the length of the towel and the shadow silhouette.
export function washingLine(p,wall){
 const wood=finish('timber','#744936'),rope=finish('canvas','#c8a376')
 const x=-10.6,top=z=>2.245-.132*(1-((z+.5)/3.5)**2)
 let previous=-4
 for(const z of [-4,3]){
  wall(x,z,.13,.13)
  box(p,.124,2.37,.124,x,1.18,z,wood)
  for(const y of [1.81,2.103,2.249])box(p,.137,.038,.139,x,y,z,rope)
 }
 for(let k=1;k<=16;k++){
  const z=-4+k*7/16
  beam(p,[x,top(previous),previous],[x,top(z),z],.012,rope,5)
  previous=z
 }
 const cols=16,rows=9,points=[],index=[],uv=[],col=[]
 for(let i=0;i<5;i++){
  const z=-3.16+i*1.31,h=i%2?1.12:.771
  const color=new T.Color(['#faead8','#88aeb8','#d87d60','#ffeabb','#e0bb77'][i])
  wall(x,z,.104,.957)
  for(const s of [-1,1]){
   const a=z+s*.357
   const pin=box(p,.047,.119,.028,x,top(a),a,wood,.007)
   pin.rotation.x=.147*s
   box(p,.052,.018,.034,x,top(a)+.01,a,'#96866a')
  }
  for(let j=0;j<=cols;j++)for(let k=0;k<=rows;k++){
   const a=z+.953*(j/cols-.5),n=points.length/3
   points.push(x,top(a)-k*h/rows,a);uv.push(j/cols,1-k/rows)
   color.toArray(col,col.length)
   if(j*k)index.push(n-rows-2,n-rows-1,n,n-rows-2,n,n-1)
  }
 }
 const g=new T.BufferGeometry()
 const pos=new T.Float32BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setIndex(index)
 g.computeBoundingSphere();g.boundingSphere.radius+=.77
 mesh(p,g,cloth(),0,0,0).userData.moving=true
 let last=-1
 function update(){
  const {x:age,y:gust}=air.value
  if(Math.abs(age-last)<1/45)return
  last=age
  const t=age*1.062+windOffset.value*1.063
  for(let n=0;n<pos.count;n+=rows+1){
   const h=(points[n*3+1]-points[(n+1)*3+1])
   const z=pos.getZ(n),d=(n/(rows+1))%(cols+1)/cols
   let u=x,a=pos.getY(n)
   for(let j=1;j<=rows;j++){
    const v=j/rows
    const folds=sin(PI*d*7+sin(z+t*.68)+v)
    const wave=sin(t*1.47+z*.71-1.57*v)+.389*sin(t*3.71+z*3.37-v*5.32)
    const angle=folds*.117+(.074+.282*gust)*(1.14+wave)*(.329+v*.964)
    u+=h*sin(angle);a-=h*cos(angle)
    pos.setXYZ(n+j,u,a,z)
   }
  }
  pos.needsUpdate=true
  g.computeVertexNormals()
 }
 update()
 return update
}
