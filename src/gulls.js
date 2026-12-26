import {T,PI,cos,sin,mesh,group,ell,beam,batch} from './engine.js'

const white='#fffcf0',grey='#a7b4c0',ink='#273440'
const skin=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88})

// A gull faces local +Z. Chord and camber fall off towards the fingers of
// the wing. The long primaries sweep back as the wrist folds on the upstroke.
function wing(inner,side){
 const p=[],tint=[],tri=[]
 const add=(x,y,z,c)=>{p.push(side*x,y,z);new T.Color(c).toArray(tint,tint.length)}
 const n=inner?8:11
 for(let i=0;i<=n;i++){
  const t=i/n,x=t*(inner?.322:.39)
  const y=inner?.041*sin(PI*t)+.095*t:-.068*t+.071*t**4
  const front=inner?.086+.035*sin(t*2):.118-.263*t*t
  const chord=inner?.223-.029*t:.189*(1-.957*t**4)
  const back=front-chord
  const c=inner||t<.54?grey:ink
  add(x,y,front,c);add(x,y+.176*chord,front-.43*chord,c);add(x,y-.01,back+.016,inner?white:c)
  if(i){
   const a=3*i
   tri.push(a-3,a,a+1,a-3,a+1,a-2,a-2,a+1,a+2,a-2,a+2,a-1)
  }
 }
 for(let i=0;i<n;i++){
  const a=i*3+2,l=inner?.057:.059+.021*i/n
  const x=p[3*a]*side,y=p[3*a+1],z=p[3*a+2]
  const r=p.length/3
  const c=inner||i<6?white:i<10?ink:white
  add(x+.029,y+.008,z-l,c)
  add(x+.057,y+.01,z-l*.87,c)
  tri.push(a,a+3,r,r,a+3,r+1)
 }
 const g=new T.BufferGeometry()
 if(side<0)tri.reverse()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 g.setIndex(tri);g.computeVertexNormals()
 return g
}
const shape=[-1,1].map(k=>[wing(true,k),wing(false,k)])
export function gull(parent){
 const q=group(parent),head=group(q,0,.058,.177)
 const wings=shape.map(([a,b],i)=>{
  const s=i?1:-1,arm=mesh(q,a,skin,s*.048,.031,-.016,false)
  const fore=mesh(arm,b,skin,s*.322,.095,0,false)
  return {s,arm,fore}
 })
 ell(q,.086,.101,.225,0,0,-.025,white,13)
 ell(q,.082,.055,.171,0,.056,-.073,grey,11)
 ell(q,.066,.085,.113,0,.041,.118,white,11).rotation.x=-.41
 for(let j=-3;j<=3;j++){
  const o=ell(q,.024,.013,.106,.021*j,.018,-.241,white,7)
  o.rotation.set(.084,-.066*j,0)
 }
 ell(head,.071,.073,.094,0,0,.008,white,15)
 beam(head,[0,-.014,.079],[0,-.028,.162],.017,'#f5ac35',9)
 ell(head,.016,.014,.022,0,-.036,.149,'#b04528',7)
 for(const s of [-1,1]){
  ell(head,.013,.013,.013,.059*s,.016,.041,'#e9b34a',8)
  ell(head,.009,.009,.009,.063*s,.017,.047,'#131617',8)
  beam(q,[.039*s,-.065,-.094],[.043*s,-.072,-.223],.0064,'#c58965',5)
 }
 batch(head);batch(q)
 return {
  q,head,
  beat(t,effort,tilt=0){
   head.rotation.x=tilt
   const a=sin(t),flex=Math.max(0,cos(t-.237))
   for(const {arm,fore,s} of wings){
    arm.rotation.z=s*(-.129+effort*(.62*a+.078))
    fore.rotation.z=s*(.011+effort*(.33*sin(t-.976)-.55*flex))
    fore.rotation.y=s*effort*flex*.36
   }
  }
 }
}
