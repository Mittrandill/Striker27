import {BufferGeometry,BufferAttribute,Vector3} from 'three'

// Keep the fine edge of a cut in its existing draw call. These tapered
// ribbons follow the surface direction and dip back into the lock at
// both ends. They are constructed only at portrait distances.
export function flyaways(g){
 const {position:p,normal:n,color:c,comb:d}=g.attributes
 const {seed,level,firstStrand=0,clipped=false}=g.userData
 let state=(seed|0)+8279
 function roll(){
  state=(Math.imul(state,1664525)+1013904223)>>>0
  return state/4294967296
 }
 const count=Math.min(clipped?890:1920,Math.floor((65534-p.count)/16))
 if(count<=0)return g
 const nverts=p.count+count*16
 const pos=new Float32Array(3*nverts),nor=new n.array.constructor(3*nverts)
 const colors=new c.array.constructor(3*nverts),flow=new Int8Array(4*nverts)
 const tri=new Uint16Array(g.index.count+count*42)
 pos.set(p.array);nor.set(n.array);colors.set(c.array)
 tri.set(g.index.array)
 for(let i=0;i<p.count;i++){
  flow[4*i]=d.array[3*i]
  flow[4*i+1]=d.array[3*i+1]
  flow[4*i+2]=d.array[3*i+2]
  flow[4*i+3]=127
 }
 const start=new Vector3(),normal=new Vector3(),axis=new Vector3(),wide=new Vector3()
 const point=new Vector3(),facing=new Vector3()
 let next=p.count,t=g.index.count
 for(let a=0;a<count;a++){
  let i
  for(let j=0;j<10;j++){
   i=firstStrand+(((p.count-firstStrand)*roll())|0)
   start.fromBufferAttribute(p,i)
   normal.fromBufferAttribute(n,i)
   const side=normal.x*start.x+normal.y*(start.y-level)+normal.z*start.z
   if(side>.031)break
  }
  axis.fromBufferAttribute(d,i)
  wide.crossVectors(normal,axis).normalize()
  axis.crossVectors(wide,normal).addScaledVector(wide,(roll()-.5)*.248).normalize()
  wide.crossVectors(normal,axis).normalize()
  const free=roll()<.098
  const height=(free?.0021+roll()*.0039:.00042+roll()*.00124)*(clipped?.43:1)
  const length=(.0043+.0087*roll()+(free?.003:0))*(clipped?.357:1)
  const spread=(roll()-.5)*(free?.0047:.00152)
  const width=(.000109+.000168*roll())*(free?.64:1.)
  const value=.68+roll()**1.54*1.27
  const root=roll()*.006-.003
  start.addScaledVector(axis,root).addScaledVector(wide,.003*(roll()-.5))
  // Vary the tilt of the ribbon so some fine hairs can be seen edge on.
  wide.addScaledVector(normal,2.64*(roll()-.5)).normalize()
  for(let j=0;j<=7;j++){
   const u=j/7,v=u*2-1,bow=1.-v*v
   const out=height*bow-(.00152+length*.067)*v*v
   const across=spread*v*bow
   const taper=width*(.04+bow)*(.74+.62*u)
   const shade=value*(.79+.32*bow)
   facing.copy(normal).addScaledVector(axis,.37*v).normalize()
   if(n.normalized)facing.multiplyScalar(127).round()
   for(let side=-1;side<=1;side+=2){
    point.copy(start).addScaledVector(axis,length*v).addScaledVector(normal,out).addScaledVector(wide,across+side*taper)
    point.toArray(pos,3*next)
    facing.toArray(nor,3*next)
    for(let m=0;m<3;m++){
     const gain=c.array[3*i+m]*shade
     colors[3*next+m]=c.normalized?Math.min(255,Math.round(gain)):gain
    }
    flow[4*next]=Math.round(127*axis.x)
    flow[4*next+1]=Math.round(127*axis.y)
    flow[4*next+2]=Math.round(127*axis.z)
    flow[4*next+3]=Math.round(117-99*bow)
    next++
   }
   if(j){
    tri[t++]=next-4;tri[t++]=next-2;tri[t++]=next-3
    tri[t++]=next-3;tri[t++]=next-2;tri[t++]=next-1
   }
  }
 }
 const out=new BufferGeometry()
 if(g.attributes.uv){
  const uv=new Float32Array(2*nverts)
  uv.set(g.attributes.uv.array)
  out.setAttribute('uv',new BufferAttribute(uv,2))
 }
 out.setAttribute('position',new BufferAttribute(pos,3))
 out.setAttribute('normal',new BufferAttribute(nor,3,n.normalized))
 out.setAttribute('color',new BufferAttribute(colors,3,c.normalized))
 out.setAttribute('comb',new BufferAttribute(flow,4,true))
 out.setIndex(new BufferAttribute(tri,1))
 out.computeBoundingSphere()
 return out
}
