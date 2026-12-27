import {DataTexture,LinearFilter,LinearMipMapLinearFilter,RepeatWrapping} from 'three'

let skin
// One tile for the cast. RG store the surface slope. B retains the
// low-frequency changes of tint, A a separate, sparser freckle mask.
// All four channels get hardware mip filtering during camera movement.
export function pores(){
 if(skin)return skin
 let seed=712
 function rand(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
 }
 const N=256,octaves=[8,16,32,64].map(r=>Float32Array.from({length:r*r},()=>rand()-.5))
 const index=(x,y)=>(x&255)+((y&255)<<8)
 const blend=(a,b,k)=>a+(b-a)*k
 function value(grid,x,y){
  const n=Math.sqrt(grid.length)
  x*=n/256;y*=n/256
  const a=x|0,b=y|0,c=(a+1)%n,d=(b+1)%n
  const dx=x-a,dy=y-b,u=dx*dx*(3-2*dx),v=dy*dy*(3-2*dy)
  return blend(blend(grid[n*b+a],grid[n*b+c],u),blend(grid[n*d+a],grid[n*d+c],u),v)
 }
 const tissue=new Float32Array(N*N),spots=new Float32Array(N*N)
 for(let i=0;i<tissue.length;i++)tissue[i]=.175*(rand()-.5)
 function dot(layer,r,amplitude){
  const x=rand()*N,y=rand()*N,a=Math.floor(x),b=Math.floor(y)
  const span=Math.ceil(r),warp=.7+.7*rand()
  for(let i=-span;i<=span;i++)for(let j=-span;j<=span;j++){
   const u=a+i-x,v=b+j-y
   const k=Math.max(0,1-(u*u+v*v*warp)/(r*r))
   layer[index(a+i,b+j)]+=k*k*amplitude
  }
 }
 for(let i=0;i<6200;i++)dot(tissue,.79+1.36*rand(),-.16-.44*rand())
 for(let i=0;i<1240;i++)dot(tissue,2.+2.4*rand(),.12+.15*rand())
 for(let i=0;i<430;i++)dot(spots,1.36+4.22*rand()**2,.26+.74*rand())
 const pixels=new Uint8ClampedArray(N*N*4)
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const i=index(x,y)*4
  const a=tissue[index(x-1,y)]-tissue[index(x+1,y)]
  const b=tissue[index(x,y-1)]-tissue[index(x,y+1)]
  pixels[i]=127.5+a*180;pixels[i+1]=127.5+b*180
  pixels[i+2]=127.5+value(octaves[0],x,y)*109+value(octaves[1],x,y)*104+
    value(octaves[2],x,y)*93+value(octaves[3],x,y)*72+tissue[i/4]*53
  pixels[i+3]=spots[i/4]*255
 }
 skin=new DataTexture(new Uint8Array(pixels.buffer),N,N)
 skin.name='Skin detail'
 skin.userData.keep=true
 skin.repeat.set(8.53,21.31)
 skin.wrapS=skin.wrapT=RepeatWrapping
 skin.generateMipmaps=true
 skin.minFilter=LinearMipMapLinearFilter
 skin.magFilter=LinearFilter
 skin.needsUpdate=true
 return skin
}
