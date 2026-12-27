import {T,PI,random,cos,sin} from './engine.js'

// Two staggered rings of cupped petals. A whole flowerbed shares one draw.
export class Blossoms{
 constructor(){
  this.samples=[]
 }
 add(x,y,z,size,color,tilt=0){
  const pose=new T.Object3D(),i=this.samples.length
  pose.position.set(x,y,z)
  pose.rotation.set(tilt+.81*(random(i)-.5),6.28*random(i+722),.82*(random(i+97)-.5),'YXZ')
  pose.scale.setScalar(size)
  pose.updateMatrix()
  const tint=new T.Color(color).multiplyScalar(.75+.53*random(i+17))
  this.samples.push([pose.matrix,tint])
 }
 cluster(x,y,z,w,h,d,n,color){
  const start=this.samples.length
  for(let j=0;j<n;j++){
   const a=j*2.399+start,dy=2*j/n-1,r=Math.sqrt(1-dy*dy)
   this.add(x+w*r*cos(a),y+h*dy,z+d*r*sin(a),.042+.052*random(start+j),color,1.05)
  }
 }
 draw(parent){
  const pos=[],colors=[],indices=[]
  for(let j=0;j<8;j++){
   const a=PI*2*j/4+(j>=4?.785:0),f=j<4?1:.57
   const vertex=(d,w,y,tone)=>{
    pos.push(f*(d*cos(a)-w*sin(a)),y,f*(d*sin(a)+w*cos(a)))
    colors.push(tone,tone,tone)
   }
   const i=pos.length/3
   const lift=j<4?.08:.34
   vertex(.026,0,-.61,.34)
   vertex(.5,-.36,.11+lift,.64)
   vertex(.527,0,.238+lift,.88)
   vertex(.5,.36,.11+lift,.69)
   vertex(.85,-.37,.54+lift,.874)
   vertex(.918,0,.69+lift,1.34)
   vertex(.85,.37,.54+lift,1.05)
   for(const k of [0,1,2,0,2,3,1,4,5,1,5,2,2,5,6,2,6,3])indices.push(i+k)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x170b09})
  geo.userData.maxDistance=94
  const garden=new T.InstancedMesh(geo,mat,this.samples.length)
  this.samples.forEach(([matrix,color],i)=>{garden.setMatrixAt(i,matrix);garden.setColorAt(i,color)})
  garden.receiveShadow=true
  parent.add(garden)
 }
}
