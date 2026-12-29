import {T,PI,group,box,beam,mesh,finish,batch,canvasMat,quality} from './engine.js'

// A mitred canopy. Each wing ends on a common diagonal seam instead of
// protruding past its neighbours at the corners. All sizes are in metres.
export const eaves=26.753,rise=.0792,depth=26.12
function shell(q,half,d){
 const positions=[],uv=[]
 function face(a,b,c,d){
  for(const p of [a,b,c,a,c,d]){
   positions.push(...p)
   uv.push(p[0]*.265,(p[2]+p[1])*.265)
  }
 }
 const row=(u,v)=>[-1,1].map(s=>[(half+u)*s,eaves+rise*u+v,-d-u])
 const [a,b]=row(0,0),[c,f]=row(depth,0),[aa,bb]=row(0,-.267),[cc,ff]=row(depth,-.267)
 face(a,b,f,c);face(cc,ff,bb,aa)
 face(aa,bb,b,a);face(c,f,ff,cc)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals()
 const cover=mesh(q,geo,finish('brushed','#afbfc8'),0,0,0)
 cover.receiveShadow=false
 return cover
}

function truss(q,half,d,j){
 const steel=finish('enamel','#7793a2'),cap=finish('enamel','#b4c3ce')
 const dark=finish('enamel','#31455a'),angle=Math.atan(rise)
 const n=j%2?16:11
 const span=2*half/n
 for(const h of [23.671,26.218]){
  box(q,2*half+.24,.198,.223,0,h,-d-.714,steel)
  box(q,2*half+.28,.071,.298,0,h+.125,-d-.714,cap)
 }
 for(let i=0;i<n;i++){
  const x=(i-n*.5)*span,xm=x+.5*span
  for(const s of [-1,1]){
   const ax=xm+s*span*.5
   beam(q,[ax,26.231,-d-.697],[xm,23.699,-d-.697],.088,cap,5)
  }
  box(q,.141,2.438,.136,x,24.957,-d-.714,dark)
  for(const u of [0,1]){
   const at=xm+u*span*.422
   const p=box(q,.139,.242,26.171,at,eaves+rise*13-.39,-d-13,steel)
   p.rotation.x=angle
   if(!u)beam(q,[at,23.679,-d-.628],[at,eaves+1.521,-d-24],.083,steel,5)
  }
  if(quality)for(let k=0;k<4;k++){
   const a=k*5.7+1,b=(k+1)*5.7+1
   const ha=eaves+rise*a-.46,hb=23.555+(eaves+1.532-23.555)*b/24
   beam(q,[xm,ha,-d-a],[xm,hb,-d-b],.055,steel,4)
  }
 }
 for(let k=2;k<26;k+=3){
  box(q,2*(half+k),.089,.118,0,eaves+rise*k-.329,-d-k,dark)
 }
 const lip=box(q,2*half,.412,.236,0,eaves-.078,-d+.016,dark)
 lip.rotation.x=angle
 box(q,2*half,.144,.274,0,eaves+.141,-d+.012,cap)
 // Lower parapet hides sky through the joint above the upper tier.
 box(q,2*(half+25.19),3.18,.627,0,27.167,-d-25.473,dark)
 for(let i=-6;i<=6;i++){
  const x=i*(half+22)/6
  box(q,.238,4.3,.319,x,26.32,-d-24.848,steel)
  beam(q,[x,24.295,-d-24.71],[x,27.811,-d-18],.097,steel,5)
 }
}

// Lamp panels and their halos share one set of instanced poses for all
// four sides. The actual diodes are resolved until they fall below a pixel.
function lenses(){
 const m=canvasMat(1024,256,(g,w,h)=>{
  g.fillStyle='#14202c';g.fillRect(0,0,w,h)
  const strip=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  for(let j=0;j<2;j++)for(let i=0;i<9;i++){
   const x=16+111*i,y=11+119*j
   strip(x,y,103,111,'#737f87')
   strip(x+3,y+4,97,103,'#233342')
   for(let a=0;a<4;a++)for(let b=0;b<4;b++){
    const u=x+a*23+17,v=y+b*24+18
    const lens=g.createRadialGradient(u,v,2,u,v,11)
    lens.addColorStop(0,'#feffff');lens.addColorStop(.53,'#e3f6ff')
    lens.addColorStop(.89,'#8eb5ce');lens.addColorStop(1,'#6692ae')
    g.fillStyle=lens;g.beginPath();g.arc(u,v,10.75,0,2*PI);g.fill()
   }
  }
 })
 m.side=T.FrontSide
 return m
}

function halos(power){
 return new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{feed:power},
  vertexShader:`
   varying vec2 coord;
   varying float facing;
   void main(){
    coord=uv-.5;
    vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,.187,1.);
    vec3 normal=normalize(mat3(modelViewMatrix*instanceMatrix)*vec3(0.,0.,1.));
    facing=smoothstep(-.02,.681,dot(normal,-normalize(p.xyz)));
    p.xy+=position.xy;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   varying vec2 coord;
   varying float facing;
   uniform float feed;
   void main(){
    float r=dot(coord,coord);
    float diamond=abs(coord.y)*(67.+22.*abs(coord.x));
    float streak=.216*exp(-diamond-dot(coord,coord)*14.);
    float result=streak+.382*exp(-23.*r)+.073*exp(-12.*r);
    gl_FragColor=vec4(.67,.818,1.,result*facing*feed*feed);
   }`})
}

export function canopy(p,rig){
 const frame=group(p),panels=[],shells=[]
 const mount=finish('enamel','#243746'),side=new T.Object3D()
 for(let j=0;j<4;j++){
  const q=group(frame),d=j%2?39.5:59,half=j%2?59:39.5
  q.rotation.y=PI*j*.5;q.updateMatrix()
  const support=group(q)
  truss(support,half,d,j)
  const count=j%2?19:13
  for(let i=0;i<count;i++){
   const x=(i+.5-count*.5)*(half-.81)*2/count
   const z=-d+.158,y=24.74
   const tilt=.45+.062*Math.abs(x/half)
   box(support,4.456,1.17,.433,x,y,z-.278,mount).rotation.x=tilt
   box(support,4.523,.077,.888,x,y+.689,z-.078,mount).rotation.x=.17
   for(const s of [-1,1])box(support,.112,1.59,.076,x+1.704*s,25.493,z-.547,mount)
   side.position.set(x,y,z)
   side.rotation.x=tilt
   side.updateMatrix()
   panels.push(new T.Matrix4().multiplyMatrices(q.matrix,side.matrix))
  }
  batch(support)
  support.traverse(o=>o.castShadow=false)
  shells.push(shell(q,half,d))
 }
 const glass=lenses(),halo=halos(rig.power)
 for(const [geometry,mat] of [[new T.PlaneGeometry(4.249,1.078),glass],[new T.PlaneGeometry(13.97,7.817),halo]]){
  const lights=new T.InstancedMesh(geometry,mat,panels.length)
  panels.forEach((pose,i)=>lights.setMatrixAt(i,pose))
  frame.add(lights)
 }
 return ()=>{
  const f=rig.power.value
  glass.color.setRGB(.77,.864,1).multiplyScalar(.698+f*f*11.437)
  for(const o of shells)o.castShadow=rig.roof.value>.168
 }
}
