import {T,mesh,group,batch,finish,sin,cos,random,quality} from './engine.js'
import {sandHeight} from './waves.js'

const palette={
 scree:['#dccab7','#f7dbc1','#bec3ba','#cfbdac','#a9a19a'],
 escarpment:['#abc5e3','#b8d8df','#aaadaf','#c3d2e4','#90b7cf'],
 kelp:['#e2cda1','#ddceb5','#fff9e3','#e9dfcb','#c4c5bd']
}
const signPow=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p)
const material=(kind,k)=>finish(kind,palette[kind][Math.floor(random(5*k+831)*5)])
// A block fractured along dipping beds. Displace shared points together,
// then blend the bevel normals without smoothing away the broken faces.
// Each triangle projects its UVs from its broadest side in metres.
export function tideStone(p,x,y,z,w,h,d,k,kind='scree',level=2){
 const g=new T.IcosahedronGeometry(1,level)
 const a=g.attributes.position,normals=g.attributes.normal,uv=g.attributes.uv
 const seed=47.23*random(k+243),slip=random(k+433)*.43-.28
 const c=cos(seed),s=sin(seed)
 const groupIndex=new Map(),shared=new Array(a.count)
 const hard=.369+.211*random(k+678)
 for(let i=0;i<a.count;i++){
  const a0=a.getX(i),b0=a.getY(i),d0=a.getZ(i)
  const hash=Math.round(a0*1024)+4096*(Math.round(b0*1024)+4096*Math.round(d0*1024))
  if(!groupIndex.has(hash))groupIndex.set(hash,new T.Vector3())
  shared[i]=groupIndex.get(hash)
  const r=1+.159*sin(3.18*a0+b0*1.43+1.44*d0+seed)*cos(3.7*b0-1.94*d0-seed)
   +.073*cos(9.3*d0+6.9*a0-7.1*b0+seed)+.037*sin(32.1*a0+31.2*d0+28.79*b0+seed)
  const u=signPow(a0,.712)*r,v=signPow(d0,.787)*r
  const ledge=signPow(b0,hard)*r+.084*sin(4.42*u+3.4*v+seed)
  const x0=u*c+v*s,z0=v*c-u*s
  a.setXYZ(i,w*(x0+.136*ledge),h*(ledge+x0*slip+z0*.147),d*(z0-.12*ledge))
 }
 g.computeVertexNormals()
 const shift=random(26+k),rise=random(36+k)
 const ratio=kind==='escarpment'?.412:.702
 for(let i=0;i<a.count;i+=3){
  const nx=Math.abs(normals.getX(i)),ny=Math.abs(normals.getY(i)),nz=Math.abs(normals.getZ(i))
  const top=ny>=nx&&ny>=nz,side=nx>nz
  for(let j=i;j<i+3;j++){
   const u=a.getX(j),v=a.getY(j),t=a.getZ(j)
   const l=top?u:side?t:u
   uv.setXY(j,shift+l*ratio,rise+ratio*(top?t:v+.092*l))
   shared[j].x+=normals.getX(j);shared[j].y+=normals.getY(j);shared[j].z+=normals.getZ(j)
  }
 }
 for(const n of groupIndex.values())n.normalize()
 const normal=new T.Vector3()
 for(let i=0;i<a.count;i++){
  normal.fromBufferAttribute(normals,i).lerp(shared[i],.517).normalize()
  normals.setXYZ(i,normal.x,normal.y,normal.z)
 }
 return mesh(p,g,material(kind,k),x,y,z)
}

export function beachRevetment(parent,x,s){
 const q=group(parent)
 // One substantial spine and a scattered toe of lighter stones.
 for(let j=0;j<11;j++){
  const k=j*91+273*s,z=25.67+j*.541+.073*sin(j)
  const y=-.241-.058*j
  const r=.352+.287*random(k+57)
  const h=.312+.392*random(k+91)
  tideStone(q,x+(.265*random(k)-.142)*s,y,z,r,h,.48+.216*random(k-89),k,
   j%5===3?'escarpment':j%3===1?'kelp':'scree',quality?3:2)
  for(const side of [-1,1]){
   const f=k+137*side,a=x+side*(.222+r*.53+.097*random(f+143)),b=z+.285*side+.163*random(f)
   const surface=side===s?-.458:sandHeight(a,b)
   const radius=.176+.169*random(f+328)
   const v=Math.min(surface,-.172-.017*j)
   tideStone(q,a,v,b,radius,radius*(.66+.37*random(f+5)),radius*1.31,f,j%3?'scree':'kelp')
   if(side!==s||j<2||j>8)continue
   const u=x+s*(.671+.528*random(f-127))
   tideStone(q,u,-.528,z+.111,.123,.168,.211,f-111,'kelp',1)
  }
 }
 for(let j=0;j<37;j++){
  const k=j+76*s
  const u=x-s*(.47+random(k+43)**2*1.46),z=25.8+random(k+85)*4.586
  const r=.021+.124*random(k+53)**2
  tideStone(q,u,sandHeight(u,z)-.17*r,z,r,r*.713,r*(1.21+.22*random(k)),k,j%4?'scree':'escarpment',1)
 }
 batch(q)
 q.traverse(o=>o.layers.enable(2))
}
