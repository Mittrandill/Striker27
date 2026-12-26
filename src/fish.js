import {T,mesh,canvasMat,group,ell,mat,batch,random,PI,sin,cos} from './engine.js'

// Head to fork along X. Cross sections change depth and girth independently.
// The colour ramp follows the height on both flanks, not the angle on a tube.
const species=[
 ['#163847','#43847c','#cbdbae','#c3ab42',.094,.064],
 ['#394958','#8497a3','#d6cdb7','#b99852',.174,.079],
 ['#132c49','#396c79','#a2c5c8','#468595',.106,.068],
 ['#26353d','#617a75','#c6cfb9','#839993',.119,.068]
]
function scales(kind){
 const [back,side,belly]=species[kind]
 const material=canvasMat(768,320,(q,w,h)=>{
  const gradient=q.createLinearGradient(0,0,0,h)
  ;[back,side,belly,'#fdf3e7'].forEach((tone,i)=>gradient.addColorStop([0,.38,.59,1][i],tone))
  q.fillStyle=gradient;q.fillRect(0,0,w,h)
  for(let y=0;y<30;y++)for(let x=11;x<53;x++){
   const k=y*53+x
   q.beginPath();q.ellipse(15*x+y%2*7,y*11,11,6.7,-.07,4.79,7.76)
   q.fillStyle=random(k*3)>.62?'#afdeec2f':'#1536431a';q.fill()
   q.strokeStyle='rgba(255,255,250,'+(.08+random(k)*.19)+')';q.lineWidth=1.2;q.stroke()
  }
  if(kind===1||kind===3){
   for(let j=0;j<(kind===1?4:10);j++){
    q.strokeStyle=kind===1?'#574f5324':'#1e303327'
    q.lineWidth=kind===1?15:3
    q.beginPath();q.moveTo(140+66*j,0);q.lineTo(220+66*j,145);q.stroke()
   }
  }
  // Lateral line, gill cover and a dark mark behind the eye.
  q.strokeStyle='#172f4075';q.lineWidth=3;q.beginPath();q.moveTo(148,112)
  q.bezierCurveTo(292,83,415,165,754,163);q.stroke()
  q.strokeStyle='#d5eae57a';q.lineWidth=2;q.translate(0,5);q.stroke()
  for(const dx of [0,-6]){
   q.strokeStyle=dx?'#f4eed579':'#25373887';q.lineWidth=dx?3.6:6
   q.beginPath();q.moveTo(130+dx,78);q.quadraticCurveTo(209+dx,184,121+dx,255);q.stroke()
  }
  q.fillStyle=kind===1?'#201d18':'#16363f99'
  q.beginPath();q.ellipse(157,111,kind===1?17:9,kind===1?31:9,-.34,0,2*PI);q.fill()
  q.strokeStyle='#4d3235';q.lineWidth=5
  q.beginPath();q.moveTo(1,168);q.lineTo(59,185);q.stroke()
 },false)
 material.metalness=.32;material.roughness=.285
 material.side=T.FrontSide
 return material
}

export function freshFish(parent,kind){
 const q=group(parent),[back,,,tone,depth,width]=species[kind]
 const pos=[],uv=[],faces=[],m=44,n=24
 for(let i=0;i<=m;i++){
  const u=i/m,x=u*.79-.5
  const d=Math.pow(sin(u*PI),.83)*(1.25-.69*u)
  const radius=.075+.15*u+d
  for(let j=0;j<=n;j++){
   const a=j*PI*2/n,y=depth*radius*cos(a)
   pos.push(x,y+.014*sin(u*PI*1.2)-.006,width*radius*sin(a))
   uv.push(u,.5+.449*y/depth)
   if(i<m&&j<n){
    const a=i*(n+1)+j
    faces.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(faces);g.computeVertexNormals()
 mesh(q,g,scales(kind),0,0,0)
 function fin(points,base){
  const edges=[],tris=[],colors=[],dark=new T.Color(back),light=new T.Color(tone)
  function push(a,b,j){
   const start=edges.length/3
   edges.push(...base,...a,...b);tris.push(start,start+1,start+2)
   colors.push(...dark.toArray(),...light.clone().lerp(dark,j%2*.38).toArray(),...light.toArray())
  }
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],lerp=t=>a.map((v,k)=>v+t*(b[k]-v))
   for(let j=0;j<5;j++)push(lerp(j*.2),lerp((j+1)*.2),j)
  }
  const shape=new T.BufferGeometry()
  shape.setAttribute('position',new T.Float32BufferAttribute(edges,3))
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  shape.setIndex(tris);shape.computeVertexNormals()
  return mesh(q,shape,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.39}),0,0,0)
 }
 const fork=kind===0||kind===2?.105:.135
 const tail=fin([[0,.024,0],[.23,fork,0],[.156,-.008,0],[.232,-fork,0],[0,-.024,0]],[-.025,0,0])
 tail.position.set(.273,-.013,0)
 fin([[-.27,.76*depth,0],[-.15,depth+.066,0],[-.08,depth+.032,0],[.088,depth+.022,0],[.165,.46*depth,0]],[-.08,.78*depth,0])
 fin([[-.013,-.79*depth,0],[.068,-depth-.031,0],[.168,-.51*depth,0]],[.031,-depth*.51,0])
 for(const sign of [-1,1]){
  const z=width*sign
  fin([[-.335,.009,z*.96],[-.179,-.27*depth,z*1.43],[-.112,-.46*depth,z*1.49],[-.25,-.44*depth,z*1.22]],[-.311,-.026,z*.96])
  ell(q,.037,.039,.016,-.402,.02,z*.618,mat('#c4b48e',.26,.34),18)
  ell(q,.024,.026,.012,-.406,.021,z*.786,mat('#10131a',.13),18)
  ell(q,.006,.006,.004,-.415,.032,z*.921,'#ffffff',10)
 }
 batch(q)
 q.userData.tail=tail
 return q
}
