import {Vector3,BufferGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial,Color} from 'three'
import {scalpRadius} from './crown.js'

const {sin,cos,PI,abs,max,min}=Math
const smooth=(a,b,t)=>{
 t=max(0,min(1,(t-a)/(b-a)))
 return t*t*(3-2*t)
}

// Each cut uses the actor's own scalp instead of fitting a spherical wig.
// The roots, outline, locks and tips are combined in a single draw call.
export function coils(p,id,cap){
 const bound=p.cut==='woven',loose=p.cut==='dreads'
 const afro=id===68,twist=id===51||loose,crest=id===38,row=id===222||bound,short=id===59
 const recede=id===248,high=id===17,fadeCut=p.cut==='fade'
 const slim=id===203
 const ink=new Color('#'+p.col)
 let seed=2327+id
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const points=[],colors=[],faces=[]
 const vertex=(v,shade,warm=0)=>{
  points.push(v.x,v.y+p.level,v.z)
  colors.push(ink.r*shade+warm,ink.g*shade+.525*warm,ink.b*shade+.202*warm)
 }
 function edge(a){
  const angle=abs(a)
  let b=.984+.46*smooth(.55,1.27,angle)+.654*smooth(1.69,2.64,angle)
  if(recede)b-=.079+.078*cos(8*a)*smooth(.82,.13,angle)
  if(crest)b-=.096*smooth(.38,.77,angle)*smooth(2.8,1.79,angle)
  if(high)b-=.17*smooth(.31,.89,angle)
  if(fadeCut)b-=(slim?.065:.18)*smooth(.31,.91,angle)+.03
  return b+.025*sin(4*a+p.axis*17)+.009*sin(9*a)
 }
 function surface(a,t,v){
  const angle=edge(a)*t
  const x=sin(angle)*sin(a),y=cos(angle),z=sin(angle)*cos(a)
  const radius=scalpRadius(cap,x,y,z)-.016*max(0,-y)
  const fade=smooth(1,.73,t),lift=afro?.032:twist?.009:high?.022:crest?.028:recede?.009:short?.0037:fadeCut?(slim?.005:.017):.0027
  let grow=lift*fade
  if(fadeCut){
   grow*=smooth(slim?.86:.68,.42,t)
   if(!slim)grow+=.008*fade*cos(a+.74)*sin(3*t)
  }
  if(crest)grow*=smooth(.64,.08,abs(x))
  if(afro)grow*=.9+.13*sin(6*angle)+.04*cos(19*a)*sin(23*angle)
  if(short)grow+=.0011*sin(75*angle+.79*sin(3*a))
  if(high)grow+=.005*sin(angle*3.7)*fade
  const taper=smooth(.69,1,t)
  const sides=smooth(.48,1.24,abs(a))*smooth(2.96,2.12,abs(a))
  const fadeSides=crest||high||short||row||twist||recede||fadeCut
  const blend=fadeSides?smooth(.52,.96,t)*sides:0
  const r=radius+.0028+grow-.006*taper-.007*blend
  v.set(r*x,r*y,r*z)
  if(high)v.y+=fade*(.115-v.y)*.25
  if(afro)v.y+=.005*fade
  return v
 }
 const rings=32,n=88
 const v=new Vector3()
 // Close the rim inside the skin so it stays sealed during a head turn.
 for(let i=0;i<=rings;i++)for(let j=0;j<n;j++){
  const t=i/rings,a=2*PI*(j/n-.5)
  surface(a,t,v)
  if(i===rings)v.multiplyScalar(.83)
  let shade=(.62+random()*.62)*(.71+.43*smooth(1,.7,t))
  if(short)shade*=1+.28*cos(74*t*edge(a)+.79*sin(a*3))
  if(row)shade*=1+.43*cos(45*v.x*8)
  vertex(v,shade,.026*smooth(.73,1,t))
  if(i){
   const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n
   faces.push(k,k+n,l,k+n,l+n,l)
  }
 }

 // Parallel transport keeps a small tube from suddenly twisting as a
 // strand passes from the crown over the ear. Darken the inner turns.
 const tangent=new Vector3(),side=new Vector3(),top=new Vector3()
 function tube(path,radius,sides,light,tip=0,bound=false){
  const start=points.length/3
  for(let i=0;i<path.length;i++){
   const t=i/(path.length-1)
   tangent.subVectors(path[min(i+1,path.length-1)],path[max(0,i-1)]).normalize()
   if(!i)side.set(abs(tangent.x)>.86?0:1,abs(tangent.x)>.86?1:0,0)
   top.crossVectors(tangent,side).normalize()
   side.crossVectors(top,tangent).normalize()
   const r=radius*(bound?.93+.082*cos(i*3.1):.78+.2*sin(t*PI))*smooth(1.015,.929,t)
   for(let j=0;j<sides;j++){
    const a=2*PI*j/sides,u=r*sin(a),k=r*cos(a)
    v.copy(path[i]).addScaledVector(side,k).addScaledVector(top,u)
    vertex(v,light*(.57+random()*.63+.27*sin(a*2+1.3*i)),tip*smooth(.56,.96,t))
    if(i){
     const f=start+(i-1)*sides+j,g=start+(i-1)*sides+(j+1)%sides
     faces.push(f,g,f+sides,f+sides,g,g+sides)
    }
   }
  }
 }
 if(row){
  for(let lane=-4;lane<=4;lane++){
   const path=[]
   for(let k=0;k<=64;k++){
    const t=k/64
    const phi=.978-(bound?3.39:3.02)*t
    const x=lane*.199*(1-(bound?.72:.31)*t)+.019*Math.sin(47*PI*t)
    const s=Math.sqrt(1-x*x),y=s*cos(phi),z=s*sin(phi)
    const r=scalpRadius(cap,x,y,z)+.006-.012*max(0,-y)
    path.push(new Vector3(r*x,r*y,r*z))
   }
   if(bound){
    const root=path[path.length-1].clone(),tail=.087+.012*cos(lane)
    for(let k=1;k<=16;k++){
     const t=k/16
     const x=root.x*(1+.26*t)+.003*sin(8*t+lane)
     path.push(new Vector3(x,root.y-t*tail,root.z-.012*sin(t*3.4)-.006*t))
    }
   }
   tube(path,bound?.008:.0065,7,bound?2.2:1.66,bound?.018:.009,true)
  }
 }else if(twist){
  for(let ring=1;ring<=6;ring++){
   const count=6*ring
   for(let i=0;i<count;i++){
    const a=2*PI*((i+random()*.86)/count-.5)
    const root=surface(a,ring*.137,new Vector3())
    const path=[],swing=random()-.5,length=.61+random()*.66
    const curve=loose?.28*ring:.41*ring
    for(let k=0;k<=12;k++){
     const t=k/12
     const r=((loose?.028:.036)*t+.009*sin(PI*t))*length
     const theta=a+swing*(t+.13*sin(2*k))
     const offset=new Vector3(r*sin(theta),.032*sin(t*curve)-.0091*ring*t*t-(.012+Math.cos(a)*.009)*t*t*length,r*cos(theta))
     if(loose){
      offset.x+=.027*t-.006*sin(t*6)
      offset.y+=.014*t-.026*t*t*(1-cos(a))*(.35+.14*ring)-.009*sin(t*1.9)*ring*.11
      offset.z-=.012*t
     }
     path.push(offset.add(root))
    }
    tube(path,.0045+random()*.0029,6,loose?.61:1.28,loose?.071:random()>.82?.046:0,true)
   }
  }
 }else if(!short){
  const total=afro?725:crest?470:high?480:fadeCut?620:295
  const step=new Vector3(),normal=new Vector3(),along=new Vector3()
  for(let i=1;i<=total;i++){
   const a=(i*2.399963+.03*random())%(2*PI)-PI
   const t=Math.sqrt(i/total)*.937
   const root=surface(a,t,new Vector3())
   if(crest&&Math.abs(root.x)>.037)continue
   if(high&&root.y<.05)continue
   if(fadeCut&&(t>.71||root.y<(slim?.027:.056)))continue
   normal.copy(root).normalize()
   step.set(cos(a),0,-sin(a))
   along.crossVectors(normal,step).normalize()
   const r=(afro?.0065:high?.005:crest?.0067:fadeCut?(slim?.0032:.0064):.0038)*(.6+random()*.69)
   const path=[],phase=random()*6.28
   for(let j=0;j<=7;j++){
    const u=j/7,theta=phase+u*5.812
    path.push(root.clone().addScaledVector(step,r*cos(theta)).addScaledVector(along,r*sin(theta))
     .addScaledVector(normal,r*(1.54*sin(u*PI)-.55)))
   }
   tube(path,r*.81,5,.72+random()*.79,crest&&random()>.46?.048:0)
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(points,3))
 g.setAttribute('color',new Float32BufferAttribute(colors,3))
 g.setIndex(faces)
 g.computeVertexNormals()
 const m=new MeshStandardMaterial({name:'cast_sculpt',vertexColors:true,roughness:.89})
 m.customProgramCacheKey=()=>'cast-coils'
 m.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.23;')
 }
 const mesh=new Mesh(g,m)
 mesh.name='sculpt'
 mesh.castShadow=mesh.receiveShadow=true
 return mesh
}
