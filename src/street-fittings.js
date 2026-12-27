import {T,PI,cos,sin,mesh,box,cyl,canvasMat,finish,random,quality} from './engine.js'
import {inLayBy} from './motor-pool.js'
import {exposedSurface} from './weather-surfaces.js'

// Pressed diamond tread, recessed key holes and a cast town seal. The
// same height variations also catch light after the roadway gets wet.
function ironCover(){
 const m=canvasMat(512,512,g=>{
  g.translate(256,256)
  const disk=(radius,color)=>{
   g.fillStyle=color;g.beginPath();g.arc(0,0,radius,0,2*PI);g.fill()
  }
  for(const [r,c] of [[258,'#413b35'],[244,'#756d5f'],[224,'#242421'],[212,'#695e51'],[201,'#403a34']])disk(r,c)
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
   const x=i*41+(j%2)*20.5,y=j*32
   if(Math.hypot(x,y)>184)continue
   g.fillStyle='#8a7e6d'
   g.beginPath();g.moveTo(x-16,y);g.lineTo(x,y-22);g.lineTo(x+16,y);g.lineTo(x,y+22);g.closePath();g.fill()
   g.strokeStyle='#312f28';g.lineWidth=6;g.stroke()
  }
  disk(104,'#333333');disk(93,'#998976');disk(86,'#4b443c')
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ab9e86'
  g.font='bold 32px Georgia';g.fillText('ATLAS',0,-25)
  g.font='bold 46px Georgia';g.fillText('27',0,23)
  for(const s of [-1,1]){
   g.fillStyle='#1e1d1b';g.fillRect(s*157-19,-9,38,18)
  }
  for(let j=0;j<4400;j++){
   g.fillStyle=j%2?'#3a292185':'#e8c9985c'
   g.fillRect(512*random(j+17)-256,512*random(j*3)-256,2,2)
  }
 },false)
 m.roughness=.588;m.metalness=.33;m.bumpMap=m.map;m.bumpScale=.021
 m.polygonOffset=true;m.polygonOffsetFactor=-.6;m.polygonOffsetUnits=-1
 m.userData.surface='street-lid'
 exposedSurface(m,'oxide',true)
 return m
}
export function drain(p,at,rise=0){
 const {x,z,yaw}=at
 const frame=finish('oxide','#cabfb6'),opening=finish('rubber','#161411')
 const place=(w,h,d,a,b,y,mat)=>{
  const u=x+cos(yaw)*a+sin(yaw)*b,v=z-sin(yaw)*a+cos(yaw)*b
  const piece=box(p,w,h,d,u,y+rise,v,mat)
  piece.rotation.y=yaw;piece.castShadow=false
 }
 place(.681,.011,.299,0,0,-.014,opening)
 for(let i=-5;i<=5;i++)place(.029,.012,.269,i*.062,0,-.006,frame)
 for(const edge of [-1,0,1])place(.666,.013,.031,0,edge*.13,-.006,frame)
}
function curbBand(p,street,steps){
 const vertices=[],uv=[],indices=[]
 for(const s of [-1,1]){
  for(let j=0;j<=steps;j++){
   const along=street.length*j/steps
   const i=vertices.length/3
   let stop=s<0&&inLayBy(along,.37)
   for(const k of [0,1]){
    const {x,z}=street.at(along,s*(3.644+k*.456))
    if(x>38.34&&z>4.62&&z<13.55)stop=true
    vertices.push(x,-.019,z);uv.push(along/3.29,.115+k*.172)
   }
   if(!j||stop)continue
   if(s===1)indices.push(i-2,i-1,i,i,i-1,i+1)
   else indices.push(i-1,i-2,i,i-1,i,i+1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals()
 mesh(p,g,finish('setts','#c0bab3'),0,0,0,false)
}

export function tactile(p,street,crossings,offset=3.974){
 const material=finish('concrete','#d19f4c')
 const g=quality?new T.CylinderGeometry(.017,.023,.009,6):null
 if(g)g.userData.maxDistance=quality===2?37:22
 for(const dist of crossings)for(const s of [-1,1]){
  const dots=[]
  for(let k=-3;k<=3;k++){
   const {x,z,yaw}=street.at(dist+k*.467,offset*s)
   const slab=box(p,.461,.034,.552,x,-.011,z,material)
   slab.rotation.y=yaw;slab.castShadow=false
   if(!quality)continue
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    const a=i*.082,b=j*.092
    dots.push(x+cos(yaw)*a+sin(yaw)*b,z-sin(yaw)*a+cos(yaw)*b)
   }
  }
  if(!dots.length)continue
  const studs=new T.InstancedMesh(g,finish('concrete','#efd28c'),dots.length/2)
  const pose=new T.Matrix4()
  for(let j=0;j<dots.length;j+=2)studs.setMatrixAt(j/2,pose.makeTranslation(dots[j],.011,dots[j+1]))
  studs.receiveShadow=true;p.add(studs)
 }
}
export function streetFittings(p,street,crossings){
 const lid=ironCover()
 curbBand(p,street,406)
 tactile(p,street,crossings)
 for(let j=0;j<16;j++){
  const along=(j+.36)*street.length/16
  for(const s of [-1,1]){
   const d=along+1.318*s
   if(s<0&&inLayBy(d,.42)||crossings.some(x=>Math.abs(x-d)<2.36))continue
   const c=street.at(d,s*3.382)
   if(c.x>38.73&&c.z>4.65&&c.z<13.56)continue
   drain(p,c)
  }
  if(j%2||crossings.some(x=>Math.abs(x-along)<2.74))continue
  const c=street.at(along,j%4===0?-1.395:1.902)
  const plate=cyl(p,.326,.344,.027,c.x,-.02,c.z,lid,32)
  plate.rotation.y=c.yaw;plate.castShadow=false
 }
}
