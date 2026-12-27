import * as T from 'three'

// Periodic relief maps for coated steel, brushed alloy and plain canvas.
// R/G are slopes in the tangent frame. B modulates roughness. A is
// neutral grey at .5, so the club's paint colour survives the grain.
const n=256,area=n*n
let sheets
export function microFinish(){
 if(sheets)return sheets
 const pixels=new Uint8Array(area*12)
 const height=new Float32Array(area),tone=new Float32Array(area)
 let seed=722271
 const next=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)-.5
 const id=(x,y)=>(x&255)+((y&255)<<8)
 // Quantise only the final field, keeping faint scratches continuous
 // across the tile edge and preserving the mean normal of the sheet.
 const byte=x=>Math.round(Math.max(0,Math.min(255,x)))
 function write(index,gain,rough,contrast){
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=id(x,y),j=(i+index*area)*4
   pixels[j]=byte(127.5+gain*(height[id(x-1,y)]-height[id(x+1,y)]))
   pixels[j+1]=byte(127.5+gain*(height[id(x,y-1)]-height[id(x,y+1)]))
   pixels[j+2]=byte(155+rough*tone[i])
   pixels[j+3]=byte(127.5+contrast*tone[i])
  }
 }
 function grain(step,amplitude){
  const nodes=Float32Array.from({length:(n/step)**2},next)
  const m=n/step,sample=(u,v)=>nodes[(v%m)*m+u%m]
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const u=Math.floor(x/step),v=Math.floor(y/step),a=x/step-u,b=y/step-v
   const lo=(1-a)*sample(u,v)+a*sample(u+1,v)
   const hi=(1-a)*sample(u,v+1)+a*sample(u+1,v+1)
   height[id(x,y)]+=amplitude*((1-b)*lo+b*hi)
  }
 }
 // The fine pebbled surface of baked enamel.
 grain(1,.31);grain(2,.79);grain(4,.67);grain(16,.43)
 for(let i=0;i<area;i++)tone[i]=.73*height[i]+.71*next()
 write(0,12,81,12)
 // Tool tracks are largely circumferential on turned posts. Stagger
 // their endpoints and intensity instead of printing full-width lines.
 height.fill(0)
 grain(1,.31);grain(8,.35)
 for(let k=0;k<4959;k++){
  const x=Math.floor((next()+.5)*n),y=Math.floor((next()+.5)*n)
  const amp=next()*(k%47?.62:1.71)
  const span=4+Math.floor(47*(next()+.5))
  for(let dx=0;dx<span;dx++)height[id(x+dx,y)]+=amp*Math.sin(dx*Math.PI/span)
 }
 for(let i=0;i<area;i++)tone[i]=height[i]+.34*next()
 write(1,17,96,24)
 // Each weft thread passes above alternate warp threads. The small
 // variation is constant along the yarn as well as across its fibres.
 const yarn=Float32Array.from({length:128},next)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=id(x,y),u=x>>2,v=y>>2,a=(x&3)-1.5,b=(y&3)-1.5
  const over=(u+v)%2,r=over?a:b,s=over?b:a
  const fibre=over?yarn[u]:yarn[64+v]
  height[i]=.75-.24*r*r-.043*s*s+.08*fibre+.18*next()
  tone[i]=height[i]-.39+.24*fibre+.31*next()
 }
 write(2,56,74,65)
 sheets=new T.DataArrayTexture(pixels,n,n,3)
 sheets.wrapS=sheets.wrapT=T.RepeatWrapping
 sheets.generateMipmaps=true
 sheets.magFilter=T.LinearFilter
 sheets.minFilter=T.LinearMipmapLinearFilter
 sheets.anisotropy=4
 sheets.needsUpdate=true
 return sheets
}
