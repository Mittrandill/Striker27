import {T,mesh,quality,canvasMat,PI} from './engine.js'

const hues=['#16415d','#f2ecda','#199096','#163451']
// Bent one-piece seats. The front rolls under the thighs and both edges
// of the back rise towards the shoulder. The outside folds back into
// the same mould, giving a closed edge in raking light from behind.
function seat(fine){
 const rows=fine?[
  [.221,.271,.236],[.268,.281,.257],[.281,.306,.261],[.268,.341,.264],
  [.204,.364,.264],[.027,.352,.266],[-.112,.331,.248],[-.167,.349,.242],
  [-.187,.406,.234],[-.208,.552,.231],[-.257,.729,.249],[-.276,.791,.245],
  [-.293,.803,.233],[-.316,.788,.232],[-.284,.612,.221],[-.236,.376,.23],
  [-.212,.306,.236],[-.129,.279,.233],[.171,.291,.24]
 ]:[[.27,.278,.236],[.255,.347,.261],[-.171,.332,.241],[-.267,.795,.234],
   [-.317,.774,.231],[-.213,.278,.23]]
 const cols=fine?7:2,xyz=[],uv=[],tints=[],index=[]
 for(const [i,[x,y,r]] of rows.entries()){
  for(let j=0;j<cols;j++){
   const u=j/(cols-1),side=2*u-1,bend=side*side
   const back=Math.max(0,(y-.347)*2.19)
   const lip=fine?.031*Math.max(0,1-4*Math.abs(x))*(1-back)*bend:0
   xyz.push(x+.044*bend*back,y+lip-.046*back**4*bend,r*side)
   uv.push(u,i*.069)
   const k=(1-.411*Math.max(0,.381-y)*9)*(1-.183*bend)
   tints.push(k,k,k)
   if(j>0){
    const a=i*cols+j,b=(a+cols)%(rows.length*cols)
    index.push(a-1,b-1,b,a-1,b,a)
   }
  }
 }
 // Seal the two side edges. The geometry is concave along the bend.
 if(fine)for(const side of [0,cols-1]){
  const outline=[0,1,2,3,4,18,5,17,6,16,7,15,8,14,9,13,10,12,11]
  for(let i=2;i<outline.length;i++){
   const a=outline[i-2]*cols+side,b=outline[i-1]*cols+side,c=outline[i]*cols+side
   if((i%2===0)===(side===0))index.push(a,c,b)
   else index.push(a,b,c)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}

function numbers(q){
 const atlas=canvasMat(1536,1120,g=>{
  for(let i=0;i<240;i++){
   const x=i%12*128,y=Math.floor(i/12)*56
   g.fillStyle='#152b3d';g.fillRect(x,y,128,56)
   g.fillStyle='#eadac1';g.fillRect(x+5,y+4,118,48)
   for(const u of [14,114]){
    g.fillStyle='#605540';g.beginPath();g.arc(x+u,y+28,4,0,PI*2);g.fill()
   }
   g.fillStyle='#172e3e';g.font='bold 37px Arial';g.textAlign='center'
   const code=String.fromCharCode(65+Math.floor(i/48))+' '+String(48-i%48).padStart(2,'0')
   g.fillText(code,x+64,y+41,81)
  }
 },false)
 const xyz=[],uv=[],index=[]
 return {
  add(x,y,z,i){
   const v=xyz.length/3
   for(const [u,w] of [[0,0],[1,0],[1,1],[0,1]]){
    xyz.push(x-.226-.017*w,y+.641+w*.061,z+.067-.134*u)
    uv.push((i%12+.009+.982*u)/12,1-(Math.floor(i/12)+.978-.956*w)/20)
   }
   index.push(v,v+1,v+2,v,v+2,v+3)
  },
  finish(){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setIndex(index);g.computeVertexNormals()
   g.userData.maxDistance=[8,13,20][quality]
   mesh(q,g,atlas,0,0,0,false)
  }
 }
}

export function seats(q){
 const geometry=seat(true)
 geometry.userData.distant=seat(false)
 geometry.userData.switchDistance=[14,28,43][quality]
 const polymer=quality?new T.MeshStandardMaterial({vertexColors:true,roughness:.477,metalness:.044}):
  new T.MeshLambertMaterial({vertexColors:true})
 const tags=numbers(q)
 const count=240
 const frame=new T.BoxGeometry(.252,.209,.187)
 frame.userData.maxDistance=[38,65,96][quality]
 const seats=new T.InstancedMesh(geometry,polymer,count)
 const base=new T.InstancedMesh(frame,new T.MeshLambertMaterial({color:0x172c36}),count)
 const pose=new T.Matrix4(),color=new T.Color()
 let i=0
 for(let j=0;j<5;j++){
  const x=2.291-j*.915,y=.31+j*.38
  for(let block=0;block<4;block++){
   const tint=block===0?0:block===3?3:j%2?1:2
   for(let k=0;k<12;k++){
    const z=(block-1.5)*9.1+(k-5.5)*.642
    tags.add(x,y,z,i)
    seats.setMatrixAt(i,pose.makeTranslation(x,y,z))
    seats.setColorAt(i,color.set(hues[tint]).multiplyScalar(.978+.053*Math.sin(i*7.25)))
    base.setMatrixAt(i++,pose.makeTranslation(x-.067,y+.121,z))
   }
  }
 }
 base.castShadow=seats.castShadow=seats.receiveShadow=base.receiveShadow=true
 seats.name='Batı tribünü · 240 koltuk'
 q.add(base,seats)
 tags.finish()
}
