// A long shore can straddle every frustum plane even behind an inland
// camera. A point on the surface has to lie inside every half-space at
// once. Clip the horizontal footprint, keeping the full height of a crest.
export function surfaceTest(){
 const a=new Float64Array(24),b=new Float64Array(24)
 return ({min,max},frustum,eye,range=Infinity)=>{
  const x0=Math.max(min.x,eye.x-range),x1=Math.min(max.x,eye.x+range)
  const z0=Math.max(min.z,eye.z-range),z1=Math.min(max.z,eye.z+range)
  if(x1<x0||z1<z0)return false
  a[0]=a[6]=x0;a[2]=a[4]=x1
  a[1]=a[3]=z0;a[5]=a[7]=z1
  let n=8,orig=a,next=b
  for(const {normal:v,constant} of frustum.planes){
   const h=constant+v.y*(v.y>0?max.y:min.y)+.021
   let j=0,x=orig[n-2],z=orig[n-1],d=v.x*x+v.z*z+h
   for(let i=0;i<n;i+=2){
    const u=orig[i],w=orig[i+1],s=v.x*u+v.z*w+h
    if((s<0)!==(d<0)){
     const t=d/(d-s)
     next[j++]=x+(u-x)*t;next[j++]=z+(w-z)*t
    }
    if(s>=0){next[j++]=u;next[j++]=w}
    x=u;z=w;d=s
   }
   if(!j)return false
   n=j;const tmp=orig;orig=next;next=tmp
  }
  return true
 }
}

// Extend the box along the light ray down past the sea. If both the
// caster and its entire projection miss the camera, omit its depth draw.
// The margin covers the widest PCSS filter and animated leaf tips.
export function reachesView(box,frustum,light){
 if(!light||light.y<=0)return true
 const {min:a,max:b}=box,length=Math.max(0,(b.y+1.73)/light.y)
 for(const {normal:v,constant} of frustum.planes){
  const end=v.x*(v.x>0?b.x:a.x)+v.y*(v.y>0?b.y:a.y)+v.z*(v.z>0?b.z:a.z)
  if(end+constant+.79+Math.max(0,-light.dot(v)*length)<0)return false
 }
 return true
}
