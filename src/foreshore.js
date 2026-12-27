import * as T from 'three'
import {bankEdge} from './outer-ridges.js'
const {cos,sin,max,min,abs}=Math
const random=i=>{const n=sin(i*17.31+12.82)*6522;return n-Math.floor(n)}
const near=(z,s)=>99+bankEdge((103-z)*s,19+s,true)
const fields=new Map()

// The island side of the marked kayak lane must stay clear. Even the
// longest fractured ledge has a submerged shoulder outside the lane.
export function foreshore(s){
 if(fields.has(s))return fields.get(s)
 const result=[]
 function add(z,v,w,h,d,k,j,floor){
  const angle=.19*cos(k)
  const a=max(95.73+1.23*w+.36*d,near(z,s)+v)
  result.push({x:10+s*a,z,w,h,d,angle,y:floor-.37*h,kind:j,key:k})
 }
 for(let j=0;j<49;j++){
  const k=j*171+317*s,z=43.2+j*2.064+.816*random(k)
  const across=.5+.336*sin(.358*z+s)+.156*sin(.753*z)
  const ledge=across>.423&&random(53+k)>.211
  if(ledge){
   const h=.586+1.874*across*random(k+62)
   add(z,2.552,1.324+1.47*random(k+1),h,1.466+random(k+155),k,0,.091)
  }
  if(random(k)<.491&&across<.386)continue
  const n=2+Math.floor(5*random(381+k))
  const finger=1.382+1.264*cos(z*.291)
  for(let i=0;i<n;i++){
   const t=(i+.341)/n,q=k+i*23
   const a=z+1.297*sin(i*2.431+k)+t*.618
   const v=1.687-t*(1.216+finger)
   const r=(.372+.874*random(q+538))*(1.333-.727*t)
   const h=r*(.473+random(q+223))
   add(a,v,r,h,r*(.829+.693*random(q+7)),q,i%3===0?1:2,-.49+.29*(1-t))
  }
 }
 fields.set(s,result)
 return result
}

let field
export function cliffFoot(){
 if(!field){
  const n=1024,data=new Uint8Array(n*2)
  for(const s of [-1,1]){
   const rocks=foreshore(s)
   for(let i=0;i<n;i++){
    const z=35+116*(i+.5)/n
    let edge=near(z,s)+1.61
    for(const {x,z:b,w,d} of rocks){
     const span=abs(z-b)/d
     if(span<1)edge=min(edge,abs(x-10)-w*Math.sqrt(1-span*span))
    }
    data[i+(s===1?n:0)]=Math.round(255*min(1,max(0,(edge-86)/23)))
   }
  }
  field=new T.DataTexture(data,n,2,T.RedFormat)
  field.minFilter=field.magFilter=T.LinearFilter
  field.needsUpdate=true
 }
 return field
}
