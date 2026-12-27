import * as T from 'three'

// A metre of closely cut ryegrass. Store tangent normals in RG, light
// caught by each leaf in B, and a low-frequency moisture mask in A.
// Each stroke tapers from root to tip and wraps across both tile edges.
export function fibreTile(size=512){
 const pixels=new Uint8Array(size*size*4)
 const {sin,cos,sqrt,abs,min,max,round,floor,ceil,PI}=Math
 let seed=147926
 const next=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const mask=size-1
 for(let i=0;i<pixels.length;i+=4){
  pixels[i]=pixels[i+1]=128;pixels[i+2]=52+next()*34
 }
 // Blades share a weak prevailing direction. Three lengths break up
 // the parallel strokes without leaving black gaps between their bases.
 for(let i=0;i<size*size*.143;i++){
  const x=next()*size,y=next()*size
  const a=next()*PI*2,dx=cos(a),dy=sin(a),sweep=.195*next()
  const length=(.0087+.0186*next())*size,half=(.00139+.00197*next())*size
  const ux=dx*length,uy=dy*length
  const x0=floor(x+min(ux,0)-half-1),x1=ceil(x+max(ux,0)+half+1)
  const y0=floor(y+min(uy,0)-half-1),y1=ceil(y+max(uy,0)+half+1)
  const green=117+next()*96,roll=next()-.5
  for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){
   const u=k-x,v=j-y,t=(u*dx+v*dy)/length
   if(t<0||t>=1)continue
   const side=u*dy-v*dx-half*(t*t-.37)*sweep
   const width=half*(1-.92*t*t)
   if(abs(side)>width+.5)continue
   const opacity=min(1,width+.5-abs(side)),curve=side/(width+.32)
   const normal=curve*.68+roll*.42
   const j0=((k&mask)+(j&mask)*size)*4
   pixels[j0]+=opacity*(128+116*(dy*normal+dx*.142)-pixels[j0])
   pixels[j0+1]+=opacity*(128+116*(-dx*normal+dy*.142)-pixels[j0+1])
   pixels[j0+2]+=opacity*(green*(.608+.468*sqrt(t)-.149*abs(curve))-pixels[j0+2])
  }
 }
 // Toroidal, softly feathered patches of growth. Larger footprints
 // make the texture usable as a breakup mask when sampled in metres.
 const growth=new Float32Array(size*size)
 for(let i=0;i<466;i++){
  const x=next()*size,y=next()*size,r=size*(.013+.114*next()),amp=(next()-.5)*.981
  for(let j=floor(y-r);j<=y+r;j++)for(let k=floor(x-r);k<=x+r;k++){
   const falloff=1-((k-x)*(k-x)+(j-y)*(j-y))/(r*r)
   if(falloff>0)growth[(k&mask)+(j&mask)*size]+=amp*falloff*falloff
  }
 }
 for(let i=0;i<growth.length;i++)pixels[i*4+3]=max(0,min(255,round(127+growth[i]*176)))
 return pixels
}
let tile
export function turfTile(){
 if(!tile){
  const size=512
  tile=new T.DataTexture(fibreTile(size),size,size,T.RGBAFormat)
  tile.wrapS=tile.wrapT=T.RepeatWrapping
  tile.generateMipmaps=true;tile.anisotropy=4
  tile.minFilter=T.LinearMipMapLinearFilter;tile.magFilter=T.LinearFilter
  tile.name='Grass blades · orientation, tips and moisture'
  tile.needsUpdate=tile.userData.keep=true
 }
 return tile
}
