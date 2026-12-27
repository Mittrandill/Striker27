import * as T from 'three'

// One seamless sheet of ridges, bubbles and grain. Bake in world units,
// then advect two rotations of it using the displaced surface normal.
// Mipmaps avoid subpixel sparkles when swimming along the waterline.
export function breakerField(size=256){
 const cells=8
 const sites=new Float32Array(cells*cells*2)
 let seed=86419
 function next(){
  seed=Math.imul(1664525,seed)+1013904223|0
  return (seed>>>0)/4294967296
 }
 for(let i=0;i<sites.length;i++)sites[i]=.09+.82*next()
 const index=(x,y)=>2*((y+cells)%cells*cells+(x+cells)%cells)
 const data=new Uint8Array(4*size*size)
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const x=(i+.5)/size*cells,y=(j+.5)/size*cells
  const a=Math.floor(x),b=Math.floor(y)
  let r=9,s=9,salt=0
  for(let u=a-1;u<=a+1;u++)for(let v=b-1;v<=b+1;v++){
   const k=index(u,v),dx=x-u-sites[k],dy=y-v-sites[k+1]
   const d=dx*dx+dy*dy
   if(d<r){s=r;r=d;salt=sites[k]}
   else if(d<s)s=d
  }
  const k=(i+size*j)*4
  const radial=Math.sqrt(r),border=Math.max(0,Math.sqrt(s)-radial)
  data[k]=Math.round(255*Math.exp(-10.6*border))
  data[k+1]=Math.round(255*Math.min(1,radial*1.18))
  data[k+2]=Math.round(255*salt)
  data[k+3]=Math.floor(256*next())
 }
 return {data,size}
}
let texture
export function breakerTexture(){
 if(!texture){
  const {data,size}=breakerField()
  texture=new T.DataTexture(data,size,size)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.generateMipmaps=true
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.magFilter=T.LinearFilter
  texture.userData.keep=true
  texture.needsUpdate=true
 }
 return texture
}
