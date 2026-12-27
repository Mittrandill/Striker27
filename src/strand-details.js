import {T,PI,V,quality,group,random,sin,cos} from './engine.js'
import {Leaves,GroundFlowers,sage} from './foliage.js'
import {duneBed,sandHeight,shore} from './waves.js'

const grass=['#c7af57','#939349','#677639','#babb65','#a8a557','#a07d3e'].map(c=>new T.Color(c))
const tuft=['#eac193','#dba750','#ffe4a7'].map(c=>new T.Color(c))

function rushes(patch,flowers,x,z,width,h,n,seed,tint){
 const pos=V(),v=V(),spike=V()
 for(let i=0;i<n;i++){
  const k=seed*29+i,t=k*2.399
  const l=h*(.52+.783*random(k-312)),r=width*Math.sqrt(random(k))
  const a=x+r*.73*cos(t),b=z+r*.73*sin(t)
  const y=sandHeight(a,b)
  const head=i%8===0
  pos.set(a,y-.021,b)
  const spread=(head?.287:.474+.78*random(k-10))*width
  v.set(spread*cos(t)+.116*l,l,spread*sin(t))
  const sag=(head?.071:.239+.39*random(k+12))*l
  const size=(.009+.016*random(k+84))*(head?.343:1)
  patch.blade(pos,v,size,sag,grass[i%6],.73*sin(i))
  if(!head)continue
  pos.add(v);pos.y-=sag
  if(tint&&i%16){
   flowers.add(pos.x,pos.y+.012,pos.z,.028+.037*random(k),tint,.722)
   continue
  }
  spike.set(.31*v.x,.075+.087*random(k+163),.43*v.z)
  patch.blade(pos,spike,.013,.019,tuft[i%3],.44*cos(i))
  patch.blade(pos,spike,.011,.019,tuft[(i+1)%3],1.369)
 }
}

export function sandGarden(p){
 const hues=['#ffedf1','#eba7c4','#fff7de','#bcc4ed','#f4d078']
 for(const side of [-1,1]){
  const leaves=new Leaves(),flowers=new GroundFlowers()
  const n=quality?94:56
  for(let i=0;i<n;i++){
   const k=i+68*side,f=(i+.46)/n
   const x=-42.5+side*(3.96+10.426*f)
   const z=17.239+.386*sin(2*x)+1.33*(random(k+132)-.5)
   if(duneBed(x,z)<.14)continue
   const variation=.46+.51*sin(x*.927)*sin(x*1.917)
   const thin=(i+side)%4!==0
   const h=.227+.217*random(k+51)+.226*variation
   const w=.166+.134*random(k+97)
   const tone=hues[Math.floor(2+2.72*f+1.79*sin(x*1.301))%5]
   if(thin)rushes(leaves,flowers,x,z,w,h,quality?28:17,k,random(k+12)>.44?tone:null)
   else{
    const y=sandHeight(x,z)
    leaves.bush(x,y,z,.364,h,quality?36:21,k,sage)
    flowers.cluster(x,y+h*.717,z,.234,.142,.21,11,tone)
   }
   if(i%3)continue
   rushes(leaves,flowers,x,18.273+.461*random(k+221),.193,h*.68,19,131-k,null)
  }
  // Salt-tolerant clumps run down the masonry ends of the beach.
  for(let j=0;j<33;j++){
   const x=-42.5+side*(14.17+.484*random(j+390)),z=19+.204*j
   const h=.145+.331*random(213+j)
   rushes(leaves,flowers,x,z,.154,h,quality?19:11,396+j,j%4?null:hues[j%5])
  }
  const bed=leaves.finish(p)
  if(bed)bed.geometry.userData.maxDistance=[63,91,144][quality]
  flowers.draw(p)
 }
}

function scallop(coarse=false){
 const positions=[],color=[],indices=[]
 const n=coarse?9:quality?32:18,m=coarse?2:quality?6:4
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const f=i/n,a=2.083*(f-.5)
  const u=.037+.963*j/m,r=u*(1.-.227*Math.pow(Math.abs(2*f-1),3))*(i%2?.974:1.)
  const rib=(i%2?-.5:1)*.018
  const rise=.225*sin(PI*u)*sin(f*PI)+.028+rib
  const t=(i%2?.911:1.072)*(.431+.678*u)
  positions.push(sin(a)*r,rise,cos(a)*r-.429)
  color.push(t,t*(.841+.134*u),t*(.69+.218*u))
  if(i&&j){
   const k=j*(n+1)+i
   indices.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}

// A thin band of fragments sits at the high-water mark. Each shell is
// tangent to the measured gradient of the beach at its own position.
export function shells(p){
 const root=group(p)
 const g=scallop()
 g.userData.maxDistance=[21,35,58][quality]
 g.userData.distant=scallop(true)
 g.userData.switchDistance=[4,7,11][quality]
 const count=quality?93:48
 const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.513,vertexColors:true})
 const shells=new T.InstancedMesh(g,m,count)
 const t=new T.Object3D(),normal=V(),up=V(0,1,0),q=new T.Quaternion()
 const hues=['#ffecc5','#ffdbbd','#e5bca0','#f49b78','#d2c1b9','#fff9e4']
 for(let j=0;j<count;j++){
  const k=j+3822,i=j===0?0:j%3
  const x=-56.518+27.998*random(k-i)+i*(random(k+874)-.5)*.427
  const depth=.637+random(k-i-73)**2*2.791+.38*random(k+117)
  const z=shore(x)-depth
  const r=.021+.042*random(k+86)**1.6
  t.position.set(x,sandHeight(x,z)-r*.034+.0011,z)
  normal.set(sandHeight(x-.033,z)-sandHeight(x+.033,z),.066,sandHeight(x,z-.033)-sandHeight(x,z+.033)).normalize()
  t.quaternion.setFromUnitVectors(up,normal).multiply(q.setFromAxisAngle(up,6.283*random(k+33)))
  t.scale.set(.941*r,r,r)
  t.updateMatrix()
  shells.setMatrixAt(j,t.matrix)
  shells.setColorAt(j,new T.Color(hues[j%hues.length]))
 }
 shells.receiveShadow=true;shells.castShadow=true
 root.add(shells)
}
