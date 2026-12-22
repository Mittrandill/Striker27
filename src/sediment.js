import {shore} from './waves.js'

const {min,max,sin,floor,abs}=Math
const smooth=t=>t*t*(3-2*t)
function seed(value){
 return ()=>((value=Math.imul(1664525,value)+1013904223>>>0)/4294967296)
}

// Sample a smooth, repeatable noise field when baking, never per frame.
function noiseField(){
 const rand=seed(727)
 const data=Float32Array.from({length:512*512},()=>rand()*2-1)
 return (x,z)=>{
  const i=floor(x),j=floor(z),a=smooth(x-i),b=smooth(z-j)
  const left=i&511,right=(i+1)&511,top=(j&511)*512,bottom=((j+1)&511)*512
  const t=data[top+left],u=data[bottom+left]
  return (t+(data[top+right]-t)*a)*(1-b)+(u+(data[bottom+right]-u)*a)*b
 }
}

// RG stores the surface slope, B the brightness and A the mineral mix.
// Macro relief has clamped edges. Only sub-centimetre grains wrap.
function pack(w,h,heights,pixels,gain,wrap){
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=j*w+i
  const left=i?k-1:wrap?k+w-1:k,right=i<w-1?k+1:wrap?k-w+1:k
  const top=j?k-w:wrap?k+w*(h-1):k,bottom=j<h-1?k+w:wrap?k-w*(h-1):k
  pixels[k*4]=128+gain*(heights[left]-heights[right])
  pixels[k*4+1]=128+gain*(heights[top]-heights[bottom])
 }
 return {width:w,height:h,data:new Uint8Array(pixels.buffer)}
}

// A single 30 x 20 metre patch covering the entire exposed strand.
// The wind leaves short, broken ripples on dry patches. Close to the sea
// they give way to finer, darker seams following the local high-water line.
export function strand(resolution){
 const w=30*resolution,h=20*resolution,n=noiseField(),rand=seed(321)
 const pixels=new Uint8ClampedArray(w*h*4),heights=new Float32Array(w*h)
 const coast=Float32Array.from({length:w},(_,i)=>shore(-57.5+(i+.5)/resolution)-15.5)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=j*w+i,x=(i+.5)/resolution,z=(j+.5)/resolution
  const drift=n(x*.32+7,z*.39),bank=n(z*.47+21,x*.25+12)
  const u=x+.47*bank+.13*n(x*1.4,z*1.26)
  const v=z+.61*drift+.14*n(z*.96,x*.85+8)
  const patch=n(u*1.33,v*1.66),crumb=n(u*4.63,v*5.18)
  const fine=n(x*13.2,z*14.3)
  const offset=coast[i]-z+.31*bank+.139*patch+.032*crumb
  const inland=smooth(min(1,max(0,(offset-1.26)/2.46)))
  const wind=inland*smooth(min(1,max(0,.42+.84*n(u*.61+56,v*.55)+.29*patch)))
  const phase=22*v+4.1*u+1.72*n(u*1.7,v*2.45)+.45*crumb
  const ripple=wind*(sin(phase)+.27*sin(phase*2+.85))
  const streak=n(x*1.13+42,offset*8.8)
  const wrack=max(0,1-abs(offset-1.96)*1.74)*max(0,.58+.68*streak+.44*crumb)
  const speck=rand()-.5
  heights[k]=.007*patch+.0037*crumb+.006*ripple+.0028*fine+.0018*speck-.003*wrack
  pixels[k*4+2]=128+21*drift+16*bank+18*patch+13*crumb+14*fine+14*ripple-55*wrack+28*speck
  pixels[k*4+3]=128+47*bank+32*patch+23*crumb+17*fine-63*wrack
 }
 return pack(w,h,heights,pixels,128*resolution,false)
}

export function grains(size){
 const rand=seed(270),pixels=new Uint8ClampedArray(size*size*4)
 const heights=new Float32Array(size*size)
 for(let k=0;k<heights.length;k++){
  const sand=rand()+rand()+rand()-1.5,chip=rand()
  const mineral=chip<.029?-1:chip>.977?1:0
  heights[k]=.52*sand+.74*mineral
  pixels[k*4+2]=128+80*sand+105*mineral
  pixels[k*4+3]=128+125*mineral+22*(rand()-.5)
 }
 return pack(size,size,heights,pixels,97,true)
}
