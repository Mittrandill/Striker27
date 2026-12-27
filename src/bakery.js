import {T,PI,scene,quality,mesh,cos,sin,random,canvasMat,box,finish,poster} from './engine.js'

const cache=new WeakMap(),tau=2*PI
const dim=simit=>simit?[.057,.0174,17]:[.036,.027,9]

// Bake the crust for both the shop display and the piece in the player's hand.
// The seams and toast colour follow the twist of the two strands of dough.
function crust(simit){
 const [r,t,n]=dim(simit)
 const material=canvasMat(1024,simit?320:704,(g,w,h)=>{
  const a=g.createImageData(w,h)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=x/w*tau,v=(1-y/h)*tau
   const streak=Math.cos(v*2-n*u+.12*sin(7*u))
   const heat=.54+.29*sin(v)+.095*streak+.047*cos(6*u+v*5)+.052*sin(3*u+v)+.04*cos(41*u+v*4)
   const grain=29*(random(x+y*w)-.5)
   const i=4*(x+y*w)
   const seam=streak<-.81?(streak+.81)*-135:0
   a.data[i]=(simit?221:253)-74*heat+grain-seam
   a.data[i+1]=(simit?150:184)-89*heat+grain-seam
   a.data[i+2]=(simit?68:96)-55*heat+grain*.7-seam
   a.data[i+3]=255
  }
  g.putImageData(a,0,0)
  for(let i=0;i<4400;i++){
   const x=random(4*i)*w,y=random(i+37)*h,s=random(7*i+1)
   g.beginPath();g.ellipse(x,y,1+6*s*s,.5+1.4*s,-.47+random(i)*.53,0,tau)
   g.fillStyle=i%3?'#fdd49728':'#671f052e';g.fill()
  }
  const colors=simit?['#f2d391','#eabe78','#dda656','#ffdea2']:['#281812','#462f24','#83421a','#f3df96']
  for(let i=0;i<(simit?918:175);i++){
   const x=w*random(i+9),v=PI*.5+Math.asin(2*random(i+19)-1)*1.45
   const size=.72+.51*random(i*3)
   g.save();g.translate(x,h*(1-v/tau));g.rotate(random(i*5+8)*PI)
   g.scale(w/(tau*r)*.001*size,h/(tau*t)*.001*size)
   g.fillStyle='#53260790'
   g.beginPath();g.ellipse(.19,.26,2.17,1.09,0,0,tau);g.fill()
   g.fillStyle=colors[i%4]
   g.beginPath();g.moveTo(-2,0);g.bezierCurveTo(-1.22,-1.45,2,-1.33,2,0)
   g.bezierCurveTo(2,1.42,-1.66,.96,-2,0);g.fill()
   g.fillStyle='#fff5ca57'
   g.beginPath();g.ellipse(.28,-.36,1.02,.21,-.05,0,tau);g.fill()
   g.restore()
  }
 },false)
 material.map.wrapS=material.map.wrapT=T.RepeatWrapping
 material.roughness=simit?.69:.52
 material.bumpMap=material.map;material.bumpScale=simit?.0018:.001
 material.side=T.FrontSide
 return material
}

function dough(simit,held,distant=false){
 const [r,t,n]=dim(simit)
 const turns=held?164:distant?16:58,sides=held?28:distant?6:12
 const vertices=[],uv=[],idx=[]
 const point=(u,v)=>{
  const braid=distant?0:cos(v*2-n*u+.12*sin(7*u))
  const d=t*(.982+.036*cos(5*u+v)+.021*cos(8*u-3*v)+.117*braid-.047*braid*braid)
  const radius=r+.002*sin(4*u)+.0009*cos(9*u)+d*cos(v)
  const h=d*sin(v)+.0008*cos(5*u)
  return [radius*sin(u),Math.max(-t*.899,h),radius*cos(u)]
 }
 for(let i=0;i<=turns;i++)for(let j=0;j<=sides;j++){
  vertices.push(...point(tau*i/turns,tau*j/sides))
  uv.push(i/turns,j/sides)
  if(i&&j){
   const p=i*(sides+1)+j
   idx.push(p-sides-2,p-1,p,p-sides-2,p,p-sides-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
 g.computeVertexNormals()
 // Smooth the two shared UV boundaries of the torus.
 const normal=g.attributes.normal,v=new T.Vector3(),w=new T.Vector3()
 const join=(i,j)=>{
  v.fromBufferAttribute(normal,i).add(w.fromBufferAttribute(normal,j)).normalize()
  normal.setXYZ(i,v.x,v.y,v.z);normal.setXYZ(j,v.x,v.y,v.z)
 }
 for(let j=0;j<=sides;j++)join(j,turns*(sides+1)+j)
 for(let i=0;i<=turns;i++)join(i*(sides+1),i*(sides+1)+sides)
 return g
}

function product(simit,held){
 if(!cache.has(scene))cache.set(scene,[])
 const id=simit?1:0
 const stock=cache.get(scene)[id]??={m:crust(simit)}
 // Keep the sesame and browning UVs on the low-detail ring. Tray instances
 // switch as one batch, independently of the food in the player's hand.
 if(held)return [stock.hand??=dough(simit,true),stock.m]
 if(!stock.tray){
  stock.tray=dough(simit,false)
  stock.tray.userData.distant=dough(simit,false,true)
  stock.tray.userData.switchDistance=[3.1,4.25,6.77][quality]
 }
 return [stock.tray,stock.m]
}
export function pastry(p,simit){
 // Hold the right edge, with the hole to the inside of the hand. Return the
 // point on the near crust that reaches the lip during a bite.
 const [r,t]=dim(simit)
 const o=mesh(p,...product(simit,true),r*.939,simit?-.017:-.023,.018)
 o.rotation.set(-.31,0,-.431)
 return new T.Vector3(0,0,-r-t).applyQuaternion(o.quaternion).add(o.position).toArray()
}

export function simit(p,x,y,z){
 return mesh(p,...product(true,true),x,y,z)
}
function selection(p,simit,rows){
 if(!rows.length)return
 const stream=new T.InstancedMesh(...product(simit,false),rows.length)
 const pose=new T.Object3D()
 for(const [i,[x,y,z,s,a]] of rows.entries()){
  pose.position.set(x,y,z)
  pose.rotation.set(.034*sin(i*4),a,.019*cos(i))
  pose.scale.set(s,s,s*(.963+.067*random(7*i)))
  pose.updateMatrix()
  stream.setMatrixAt(i,pose.matrix)
  stream.setColorAt(i,new T.Color().setRGB(1.05-.172*random(i+6),.93+.19*random(i+11),.84+.25*random(i)))
 }
 stream.castShadow=stream.receiveShadow=true
 p.add(stream)
}

export function pastryCase(p){
 const tray=finish('bronze','#cb9c5e'),parchment=finish('canvas','#ffe7bc',4,2)
 for(let j=0;j<2;j++){
  const simit=!!j,base=.281*j+.019
  const pieces=[]
  for(const s of [-1,1]){
   const x=s*.439
   box(p,.842,.024,.537,x,base,0,tray,.012)
   box(p,.826,.004,.515,x,base+.013,0,parchment)
   for(let k=0;k<2;k++)for(let i=0;i<4;i++){
    const id=j*16+(s+1)*4+4*k+i
    if(id===1||id===27)continue
    const scale=1.224+.092*random(id+2)
    const h=(simit?.016:.024)*scale
    const px=x+.207*(i-1.5)+.011*sin(id*9),z=.116-k*.229+.016*cos(id*17)
    pieces.push([px,base+.016+h,z,scale,id*1.71])
    if(simit&&k&&i%3)pieces.push([px+.014,base+.017+h*3.05,z+.012,scale,id*.39])
   }
  }
  selection(p,simit,pieces)
  const tag=canvasMat(512,104,(g,w,h)=>{
   g.fillStyle='#15352d';g.fillRect(0,0,w,h)
   g.strokeStyle='#d7ad71';g.lineWidth=3;g.strokeRect(5,5,w-10,h-10)
   g.fillStyle='#ffedcc';g.textAlign='center';g.font='italic bold 57px Georgia'
   g.fillText(simit?'Çıtır simit':'Peynirli açma',w/2,71)
  },false)
  poster(p,.51,.103,-.47+.94*j,base+.038,.283,tag)
 }
}

// One batch for the stacked goods on each wooden shelf.
export function morningBread(p,x,y,z,width,seed){
 const simit=seed%2===0,rows=[]
 const count=Math.floor(width/.249)
 for(let i=0;i<count;i++){
  const scale=1.28+.17*random(i+7*seed)
  const h=(simit?.016:.024)*scale
  const left=x+(i-(count-1)*.5)*.247,u=z+.015*sin(i*2.4)
  const stack=(simit?2:1)+(i+seed)%3
  for(let j=0;j<stack;j++)rows.push([left+.005*j,y+h*(2*j+1),u+.007*sin(j),scale,3*seed+i*2.31+j*1.3])
 }
 selection(p,simit,rows)
}
