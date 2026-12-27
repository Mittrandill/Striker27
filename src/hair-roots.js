import {hairFibres} from './hair-fibres.js'
import {hairFibreMaterial,hairCards} from './hair-cards.js'
import {BufferAttribute,BufferGeometry,Mesh,MeshStandardMaterial,Color,DoubleSide,Vector3} from 'three'

const {abs,sin,cos,sqrt,atan2,floor,ceil,min,max}=Math
const clamp=u=>max(0,min(1,u))
const smooth=(a,b,v)=>{
 const x=clamp((v-a)/(b-a))
 return x*x*(3-2*x)
}

// A small angular depth image of the forehead and both temples. Rasterise
// the actual meshes from inside the head. This works for both inverted
// texture cards and solid cuts, including a flipped part and a longer skull.
const step=.016,width=201,height=90,side=100,bottom=14
const alpha=new WeakMap()
function coverage(map){
 if(!map?.image||typeof document==='undefined')return
 if(!alpha.has(map)){
  // Texture cards extend beyond the visible hairline. Ignore the clear
  // margins and the wispy ends when locating the dense roots.
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')
  ctx.drawImage(map.image,0,0,256,256)
  const rgba=ctx.getImageData(0,0,256,256).data
  const mask=new Uint8Array(256*256)
  for(let i=0;i<mask.length;i++)mask[i]=rgba[4*i+3]
  alpha.set(map,mask)
 }
 return alpha.get(map)
}
export function scalpField(g,line,scale=1,opacity=null,full=false){
 const step=full?Math.PI/80:.016
 const width=full?160:201,height=full?64:90,side=full?80:100,bottom=full?23:14
 const uv=g.attributes.uv?.array
 const {array:p,count}=g.attributes.position,index=g.index.array
 const field=new Float32Array(width*height),projected=new Float32Array(p.length)
 for(let i=0;i<count;i++){
  const j=i*3
  const x=p[j],z=p[j+2],y=(p[j+1]-line)*scale
  const span=sqrt(x*x+z*z)
  projected[j]=atan2(x,z)/step+side
  projected[j+1]=atan2(y,span)/step+bottom
  projected[j+2]=sqrt(span*span+y*y)
 }
 for(let n=0;n<index.length;n+=3){
  const a=3*index[n],b=3*index[n+1],c=3*index[n+2]
  const x=projected[a],y=projected[a+1],z=projected[a+2]
  let l=projected[b],u=projected[c]
  const m=projected[b+1],v=projected[c+1]
  if(full){l-=Math.round((l-x)/width)*width;u-=Math.round((u-x)/width)*width}
  if(x< -8||x>width+8||y< -8||y>height+8)continue
  const left=max(full?-width:0,ceil(min(x,l,u))),right=min(full?2*width:width-1,floor(max(x,l,u)))
  const low=max(0,ceil(min(y,m,v))),high=min(height-1,floor(max(y,m,v)))
  if(left>right||low>high||right-left>45)continue
  const dx=l-x,dy=m-y,tx=u-x,ty=v-y
  const det=dx*ty-dy*tx
  if(abs(det)<1e-6)continue
  for(let j=low;j<=high;j++)for(let i=left;i<=right;i++){
   const s=((i-x)*ty-(j-y)*tx)/det,t=((j-y)*dx-(i-x)*dy)/det
   if(s<-.0001||t<-.0001||s+t>1.0001)continue
   if(opacity){
    const ra=2*index[n],rb=2*index[n+1],rc=2*index[n+2]
    const tu=(1-s-t)*uv[ra]+s*uv[rb]+t*uv[rc]
    const tv=(1-s-t)*uv[ra+1]+s*uv[rb+1]+t*uv[rc+1]
    if(opacity[min(255,floor(clamp(tu)*256))+256*min(255,floor(clamp(tv)*256))]<155)continue
   }
   const id=j*width+(full?(i+width)%width:i)
   field[id]=max(field[id],z+s*(projected[b+2]-z)+t*(projected[c+2]-z))
  }
 }
 return field
}
function at(field,x,y){
 x=max(0,min(x,width-1.001))
 y=max(0,min(y,height-1.001))
 const a=floor(x),b=floor(y),k=b*width+a,u=x-a,v=y-b
 return (field[k]*(1-u)+field[k+1]*u)*(1-v)+(field[k+width]*(1-u)+field[k+width+1]*u)*v
}
function boundary(skin,hair,line,scale,opacity){
 const scalp=scalpField(skin,line),coat=scalpField(hair,line,scale,opacity)
 const margin=new Float32Array(width),outside=new Float32Array(width)
 margin.fill(-1)
 for(let i=0;i<width;i++){
  const yaw=abs(i-side)*step
  const start=bottom+ceil((.288-.303*smooth(.585,1.22,yaw)+.198*smooth(1.35,1.58,yaw))/step)
  for(let j=start;j<height-7;j++){
   const k=j*width+i
   if(scalp[k]<.051||coat[k]<scalp[k]+.0001)continue
   if(coat[k+width]<scalp[k+width])continue
   margin[i]=j
   outside[i]=coat[k]-scalp[k]
   break
  }
 }
 return {margin,outside,scalp,coat}
}

// Each little group starts just inside the skin. Its members separate,
// curl away from the forehead, and finally disappear inside the haircut.
// Never draw a horizontal band over the face or through an eyebrow.
function grow(skin,hair,p,seed,mask){
 const line=p.level,{cut}=p
 const {scalp,margin,outside,coat}=boundary(skin,hair,line,1+(p.style?.volume||0)*.0012,mask)
 const color=new Color('#'+p.col)
 const direction=(p.flip?-1:1)*(cut==='sweep'||cut==='side'?-1:1)
 const cropped=['buzz','fade','coils','woven','dreads'].includes(cut)
 const tied=['knot','bow','pony','rope','plait'].includes(cut)
 const short=cropped||['part','crop','taper'].includes(cut)
 const taper=cut==='fade'||cut==='coils'
 const N=1880,segments=4,points=N*(segments+1)*2
 const position=new Float32Array(3*points),normal=new Float32Array(3*points),tint=new Float32Array(3*points)
 const indices=new Uint16Array(N*segments*6),uv=new Float32Array(points*2)
 let j=0,t=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const radial=new Vector3(),sideways=new Vector3(),up=new Vector3(),across=new Vector3(),directional=new Vector3()
 for(let i=6;i<width-6;i++){
  const az=(i-side)*step,temple=smooth(.51,1.19,abs(az))
  const edge=margin[i]
  if(edge<=0||outside[i]>.027)continue
  // Take the lowest visible boundary, omitting long bangs crossing the eye.
  const lip=bottom+(.274-.236*temple)/step
  if(edge<lip+.83||edge>bottom+1.03/step)continue
  const rise=clamp((edge-lip)/6)
  const tail=max(0,margin[i+1]-edge)
  const bevel=min(3.3,outside[i]*(short?294:121))
  const start=edge-.46+min(.71,tail*.52)+bevel
  const natural=(tied?az*.47:direction*(.52-.28*temple)+az*.119)+.058*sin(i/16+seed*.00001)
  const stretch=cropped?.69:1
  for(let group=0;group<2;group++){
   const s=i+rand()-.5
   const arc=(natural+(rand()-.5)*.55)*stretch
   const loose=rand()<.17
   const reach=(loose?3.9:2.27)+rand()*1.34
   const length=(3.2+5.6*rand())*(taper?.65:1)
   const lift=.0019*(loose?1.48:.82)*(.69+rand()*.68)
   const count=short?5:4
   for(let strand=0;strand<count;strand++){
    const x=s+rand()*1.1-.55
    const y=max(lip,start-rise*(reach*(.14+.86*rand())+.41*sin(i*.541)))
    const end=start+length*(.67+.5*rand())
    const run=arc*length+(rand()-.5)*(loose?6.1:2.9)
    const twist=(rand()-.5)*(loose?3.7:1.12)
    const thick=(.00021+.00018*rand())*(loose?.66:1)
    const brightness=.47+rand()**1.7*1.74
    const sheen=.77+rand()*.33
    const depth=lift*(.39+rand()*.89)
    const dest=at(scalp,s+run,end)
    const peak=at(coat,s+run,end)
    if(peak<dest-.001||dest<.053)continue
    const target=clamp((peak-dest)*67)*.007
    const slope=run/(end-y)
    let last=0
    for(let k=0;k<=segments;k++){
     const a=k/segments,bow=4*a*(1-a),b=a*(1.17-.17*a)
     const col=x+(s+run-x)*b+twist*bow
     const row=y+b*(end-y)
     const yaw=(col-side)*step,alt=(row-bottom)*step
     const co=cos(yaw),si=sin(yaw),ca=cos(alt),sa=sin(alt)
     radial.set(si*ca,sa,co*ca)
     sideways.set(co,0,-si)
     up.set(-si*sa,ca,-co*sa)
     across.copy(sideways).addScaledVector(up,-slope).normalize()
     directional.copy(radial).addScaledVector(up,.24*(a-.6)).addScaledVector(sideways,.15*slope).normalize()
     const raw=at(scalp,col,row)
     const base=raw>.052?raw:last||.077
     last=base
     const gap=clamp((at(coat,col,row)-base)*59)
     const h=base-.00042+depth*bow+target*b*.74+.002*b*gap
     const w=thick*(.24+bow*.88)
     const value=brightness*(.58+.39*b+.18*bow)*sheen
     for(const sign of [-1,1]){
      const off=w*sign
      position[j]=h*radial.x+off*across.x
      position[j+1]=h*radial.y+off*across.y+line
      position[j+2]=h*radial.z+off*across.z
      uv[2*(j/3)]=sign
      uv[2*(j/3)+1]=a
      directional.toArray(normal,j)
      tint[j]=color.r*value+.0017;tint[j+1]=color.g*value+.001;tint[j+2]=color.b*value+.0009
      j+=3
     }
     if(k){
      const e=j/3
      indices[t++]=e-4;indices[t++]=e-3;indices[t++]=e-2
      indices[t++]=e-3;indices[t++]=e-1;indices[t++]=e-2
     }
    }
   }
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new BufferAttribute(position.slice(0,j),3))
 g.setAttribute('color',new BufferAttribute(tint.slice(0,j),3))
 g.setAttribute('normal',new BufferAttribute(normal.slice(0,j),3))
 g.setIndex(new BufferAttribute(indices.slice(0,t),1))
 g.setAttribute('uv',new BufferAttribute(uv.slice(0,j/3*2),2))
 g.computeBoundingSphere()
 return g
}

export function hairRoots(skin,hair,profile,seed){
 if(!hair||profile.cut==='watch')return
 // Start without visible triangles. Construct the fine strands on the
 // first approach or in the player studio. Keep the underlying haircut at
 // every distance and in mirrors.
 const g=new BufferGeometry()
 for(const key of ['position','color','normal'])g.setAttribute(key,new BufferAttribute(new Float32Array(3),3))
 g.setIndex([])
 g.setAttribute('uv',new BufferAttribute(new Float32Array(2),2))
 if((hair.userData.cap||hair.userData.fitHair)&&profile.silk){
  g.setAttribute('strand',new BufferAttribute(new Float32Array(3),3))
  g.setAttribute('shade',new BufferAttribute(new Float32Array(4),4))
  const m=hairFibreMaterial(profile.col,profile.silk)
  const edge=new Mesh(g,m)
  edge.receiveShadow=true;edge.name='hairline'
  edge.quaternion.copy(skin.quaternion)
  edge.userData.strands=()=>hairCards(hair.userData.cap,seed*6017+41)
  const strands=edge.userData.filaments=hairFibres(hair,profile,seed)
  const cover=hair.userData.fibreCover
  if(cover)hair.onBeforeRender=(_renderer,_scene,camera)=>{
   cover.value=strands.visible&&strands.layers.test(camera.layers)&&strands.geometry.userData.density?1:0
  }
  return edge
 }
 const m=new MeshStandardMaterial({name:'hair_roots',vertexColors:true,side:DoubleSide,roughness:.87,
  transparent:true,depthWrite:false,opacity:.78})
 m.forceSinglePass=true
 m.customProgramCacheKey=()=>'hairline-s27'
 m.onBeforeCompile=s=>{
  const bridge='varying vec2 filament;\n'
  s.vertexShader=bridge+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfilament=uv;')
  s.fragmentShader=bridge+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float centre=1.-abs(filament.x);
   float dist=length(vViewPosition);
   diffuseColor.a*=smoothstep(0.,.72,centre)*smoothstep(.04,.54,filament.y);
   diffuseColor.a*=1.-smoothstep(1.25,3.47,dist);
  `)
 }

 const edge=new Mesh(g,m)
 edge.receiveShadow=true
 edge.name='hairline'
 edge.quaternion.copy(skin.quaternion)
 const cap=hair.geometry,base=skin.geometry
 edge.userData.strands=()=>grow(base,cap,profile,seed*6017+41,coverage(hair.material.map))
 return edge
}
