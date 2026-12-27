import {BufferGeometry,BufferAttribute,Texture,RepeatWrapping,SRGBColorSpace} from 'three'
import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js'
import {playerHead} from './player-head.js'

import {workshopEyes,workshopTeeth,lashMaterial,skinFinish} from './metahuman-materials.js'

let bank
const {abs,min,max,round}=Math
function block(bytes){
 const n=new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true)
 const manifest=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+n)))
 const get=(ref,Type=Uint8Array)=>new Type(bytes.buffer,bytes.byteOffset+4+n+ref[0],ref[1]/Type.BYTES_PER_ELEMENT)
 return {manifest,get}
}

// The default launcher supplies the local MetaHuman pack. Split the
// compressed stream by identity so a match need not expand the entire city.
export async function loadMetaHumans(){
 const encoded=globalThis.strikerMetaHuman
 if(!encoded||bank)return
 const binary=globalThis.atob(encoded)
 const bytes=new Uint8Array(binary.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i)
 const file=block(bytes)
 if(file.manifest.version!==2)throw Error('MetaHuman yüz paketi sürümünü denetle.')
 const {manifest:b,get}=block(gunzipSync(file.get(file.manifest.common)))
 const u16=ref=>get(ref,Uint16Array)
 const maps={}
 const native={}
 for(const [key,data] of Object.entries(b.native)){
  native[key]={pos:get(data.pos,Float32Array),uv:new BufferAttribute(get(data.uv,Float32Array),2),index:new BufferAttribute(u16(data.tri),1),
   roots:data.roots&&u16(data.roots),curl:data.curl&&get(data.curl,Float32Array),open:data.open&&get(data.open,Float32Array)}
 }
 if(typeof document!=='undefined')await Promise.all(Object.entries(file.manifest.maps).map(async([key,ref])=>{
  const blob=new Blob([file.get(ref)],{type:'image/png'})
  const image=await createImageBitmap(blob,{colorSpaceConversion:'none',premultiplyAlpha:'none'})
  const map=new Texture(image)
  map.name='MetaHuman · '+key;map.flipY=false;map.needsUpdate=true;map.userData.keep=true
  if(key==='dermis')map.wrapS=map.wrapT=RepeatWrapping
  if(key==='enamel'||key==='sclera')map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  maps[key]=map
 }))
 const levels=b.levels.map(l=>({...l,index:new BufferAttribute(u16(l.index),1),
  sample:l.sample&&u16(l.sample),weight:l.weight&&u16(l.weight),seams:l.seams&&u16(l.seams),rim:l.rim&&u16(l.rim)}))
 bank={file,maps,native,base:get(b.base,Float32Array),uv:u16(b.atlas),epicUV:u16(b.epicUV),
  morphs:b.morphs.map(ref=>get(ref,Int16Array)),control:u16(b.control),blend:u16(b.blend),n:b.count,
  levels:new Map(levels.map(l=>[l.level,l]))}
 delete globalThis.strikerMetaHuman
}

const defaults=new Map()
function edits(p){
 const face=p.style.face
 if(!defaults.has(face))defaults.set(face,playerHead({face}).position('skin'))
 const base=defaults.get(face)
 const delta=p.position('skin')
 for(let i=0;i<delta.length;i++)delta[i]=(delta[i]-base[i])*1000
 return delta
}

function points(source,index,weights,count){
 if(!index)return source
 const mapped=new Float32Array(count*3)
 for(let i=0;i<count;i++){
  const a=i*3
  if(!weights){
   const j=3*index[i]
   mapped[a]=source[j];mapped[a+1]=source[j+1];mapped[a+2]=source[j+2]
   continue
  }
  const u=weights[i*2]/65535,v=weights[i*2+1]/65535,w=1-u-v
  const j=index[a]*3,k=index[a+1]*3,l=index[a+2]*3
  for(let t=0;t<3;t++)mapped[a+t]=source[j+t]*u+source[k+t]*v+source[l+t]*w
 }
 return mapped
}

function decode(profile,entry){
 const {n,base,control,blend,file}=bank
 const stream=gunzipSync(file.get(entry.points))
 if(stream.byteLength!==10*n)throw Error('MetaHuman yüz ölçüleri uyuşmuyor.')
 const xyz=new Float32Array(3*n)
 const change=profile.style?points(edits(profile),control,blend,n):null
 for(let axis=0;axis<3;axis++){
  let d=0
  for(let i=0;i<n;i++){
   const offset=axis*n+i
   const code=stream[offset]+(stream[offset+3*n]<<8)
   d+=(code>>>1)^-(code&1)
   const j=i*3+axis
   xyz[j]=base[j]+d*.005+(change?change[j]:0)
  }
 }
 // Fit orbital centres to the player's eye height, spacing and depth.
 const eyes=entry.eyes.map(e=>e.slice())
 if(change){
  const f=bank.levels.get(0).features
  for(const eye of eyes){
   for(let j=0;j<3;j++){
    const delta=.5*(change[f.upper*3+j]+change[f.lower*3+j])
    eye[j]+=j===0&&eye[0]<0?-delta:delta
   }
   const span=change[f.outer*3]-change[f.inner*3]
   eye[3]+=max(-1,min(1.7,span*.265))
  }
 }
 const motion=new Int8Array(stream.buffer,stream.byteOffset+8*n,n*2)
 return {xyz,eyes,light:stream.subarray(n*6,n*8),motion,eyeScale:1+(profile.style?.eyeSize||0)*.0015}
}

// Atlas coordinates and four expression fields are constant on each
// topology. Share CPU data between identities while allowing the renderer
// to release each actor's buffers independently on a scene or distance cut.
function surfaceData(l){
 const {sample,weight,size}=l
 const uv=new Float32Array(2*size),epicUV=new Float32Array(2*size)
 for(let i=0;i<size;i++){
  const j=i*3,h=i*2
  const a=sample?(weight?sample[j]:sample[i]):i
  const b=weight?sample[j+1]:a,c=weight?sample[j+2]:a
  const u=weight?weight[h]/65535:1,v=weight?weight[h+1]/65535:0,w=1-u-v
  for(let k=0;k<2;k++){
   const s=bank.uv,t=bank.epicUV
   uv[h+k]=(u*s[a*2+k]+v*s[b*2+k]+w*s[c*2+k])/65535
   epicUV[h+k]=(u*t[a*2+k]+v*t[b*2+k]+w*t[c*2+k])/65535
  }
 }
 const expressions=bank.morphs.map(delta=>{
  const raw=points(delta,sample,weight,size),move=new Float32Array(raw.length)
  for(let i=0;i<size;i++){
   // Fade speech and exertion under the jaw. The shared hem is animated
   // by the neck bones and must never inherit an independent lip offset.
   const t=min(1,max(0,(.767-epicUV[2*i+1])/.055))
   const k=t*t*(3-2*t)/300000
   for(let j=3*i;j<3*i+3;j++)move[j]=raw[j]*k
  }
  if(l.rim)for(const i of l.rim)move.fill(0,3*i,3*i+3)
  return move
 })
 return {uv,epicUV,expressions}
}
// UV splits keep separate texture coordinates, with the same position,
// bone weights, expression deltas and lighting normal on both sides.
function seamNormals(normals,groups){
 if(!groups)return
 for(let k=0;k<groups.length;){
  const count=groups[k++]
  let x=0,y=0,z=0
  for(let q=0;q<count;q++){
   const i=groups[k+q]*3
   x+=normals[i];y+=normals[i+1];z+=normals[i+2]
  }
  const length=Math.sqrt(x*x+y*y+z*z)||1
  for(let q=0;q<count;q++){
   const i=groups[k++]*3
   normals[i]=x/length;normals[i+1]=y/length;normals[i+2]=z/length
  }
 }
}

function applyLevel(l,rig){
 const {sample,weight,size}=l
 const {uv,epicUV,expressions}=l.shared??=surfaceData(l)
 const {xyz,light,motion:d}=rig
 const pos=points(xyz,sample,weight,size)
 const shade=new Uint8Array(2*size),blink=new Float32Array(3*size)
 const n=bank.n
 for(let i=0;i<size;i++){
  const j=i*3,h=i*2
  const a=sample?(weight?sample[j]:sample[i]):i
  const b=weight?sample[j+1]:a,c=weight?sample[j+2]:a
  const u=weight?weight[h]/65535:1,v=weight?weight[h+1]/65535:0,w=1-u-v
  shade[h]=round(u*light[a]+v*light[b]+w*light[c])
  shade[h+1]=round(u*light[n+a]+v*light[n+b]+w*light[n+c])
  blink[j+1]=(u*d[a]+v*d[b]+w*d[c])*rig.eyeScale/9300
  blink[j+2]=(u*d[a+n]+v*d[b+n]+w*d[c+n])/9300
 }
 // Never alter the cached reference. Rebuilding a face must be reversible.
 const attr=pos===xyz?new Float32Array(pos.length):pos
 for(let i=0;i<pos.length;i++)attr[i]=pos[i]*.001
 const g=new BufferGeometry()
 g.setAttribute('position',new BufferAttribute(attr,3))
 g.setAttribute('uv',new BufferAttribute(uv,2))
 g.setAttribute('mhUV',new BufferAttribute(epicUV,2))
 g.setAttribute('depthField',new BufferAttribute(shade,2,true))
 g.setIndex(new BufferAttribute(l.index.array,1))
 g.userData.features=l.features
 g.userData.level=l.level
 g.userData.seams=l.seams
 g.userData.rim=l.rim
 g.computeVertexNormals()
 for(const [i,delta] of [blink,...expressions].entries())target(g,i,delta)
 return g
}

// Intersect the facial surface directly under a brow card. Projecting
// onto a generic sphere would float off narrow temples and cut into
// prominent brows. Search only the front-facing strip above the eyes.
function browDepth(geometry){
 const p=geometry.attributes.position.array,t=geometry.index.array
 const cells=[]
 for(let j=0;j<t.length;j+=3){
  const a=3*t[j]
  if(p[a+2]<.046||p[a+1]<.084||p[a+1]>.171)continue
  const b=3*t[j+1],c=3*t[j+2]
  const lx=Math.floor(min(p[a],p[b],p[c])*100),rx=Math.floor(max(p[a],p[b],p[c])*100)
  const ly=Math.floor(min(p[a+1],p[b+1],p[c+1])*100),ry=Math.floor(max(p[a+1],p[b+1],p[c+1])*100)
  for(let y=ly;y<=ry;y++)for(let x=lx;x<=rx;x++){
   const k=32*y+x
   ;(cells[k]??=[]).push(a,b,c)
  }
 }
 return (x,y,z)=>{
  const strip=cells[32*Math.floor(y*100)+Math.floor(x*100)]
  if(!strip)return z
  let best=0
  for(let i=0;i<strip.length;i+=3){
   const a=strip[i],b=strip[i+1],c=strip[i+2]
   const dx=x-p[a],dy=y-p[a+1],ux=p[b]-p[a],uy=p[b+1]-p[a+1],vx=p[c]-p[a],vy=p[c+1]-p[a+1]
   const det=ux*vy-uy*vx
   if(abs(det)<1e-12)continue
   const u=(dx*vy-vx*dy)/det,v=(ux*dy-dx*uy)/det
   if(u<0||v<0||u+v>1)continue
   best=max(best,p[a+2]+u*(p[b+2]-p[a+2])+v*(p[c+2]-p[a+2]))
  }
  return best?best+.00137:z
 }
}

function target(g,name,delta){
 const attr=new BufferAttribute(delta,3)
 attr.name=String(name)
 g.morphTargetsRelative=true
 ;(g.morphAttributes.position??=[]).push(attr)
}

function attachment(kind,p,rig,body,seed,eyeMap,level=0){
 const obj=bank.native[level?kind+level:kind],source=obj.pos,xyz=new Float32Array(source.length)
 const geometry=new BufferGeometry()
 const skin=body.attributes.position,f=body.userData.features
 const maps=bank.maps
 geometry.setAttribute('position',new BufferAttribute(xyz,3))
 geometry.setAttribute('uv',new BufferAttribute(obj.uv.array,2))
 geometry.setIndex(new BufferAttribute(obj.index.array,1))
 let material
 if(kind==='eyes'){
  const halves=xyz.length/2
  for(let i=0;i<xyz.length;i+=3){
   const [x,y,z,r]=rig.eyes[+(i>=halves)]
   xyz[i]=.001*(x+source[i]*r)
   xyz[i+1]=.001*(y+source[i+1]*r)
   xyz[i+2]=.001*(z+source[i+2]*r)
  }
  if(level){
   const pivot=new Float32Array(xyz.length)
   for(let i=0;i<xyz.length;i+=3){
    const center=rig.eyes[+(i>=halves)]
    for(let j=0;j<3;j++)pivot[i+j]=center[j]*.001
   }
   geometry.setAttribute('pivot',new BufferAttribute(pivot,3))
  }else material=workshopEyes(maps,p,eyeMap,seed)
 }else if(kind==='teeth'){
  const move=new Float32Array(xyz.length)
  const y=skin.getY(f.lip)-.0468,z=skin.getZ(f.lip)-.1141
  const width=min(1.16,max(.84,skin.getX(f.mouth)/.0245))
  for(let i=0;i<xyz.length;i+=3){
   xyz[i]=source[i]*.001*width
   xyz[i+1]=source[i+1]*.001+y
   xyz[i+2]=source[i+2]*.001+z
   for(let j=i;j<i+3;j++)move[j]=obj.open[j]*.001
  }
  target(geometry,1,move)
  if(!level)material=workshopTeeth(maps)
 }else{
  const blink=new Float32Array(xyz.length),length=p.female?.946:.697
  const {motion,eyeScale}=rig
  for(let i=0;i<obj.roots.length;i++){
   const root=obj.roots[i],a=i*3
   const tip=obj.curl[i*2],sign=obj.curl[i*2+1]
   for(let j=0;j<3;j++)xyz[a+j]=.001*(rig.xyz[3*root+j]+source[a+j]*length)
   blink[a+1]=motion[root]*eyeScale/9300-(sign>0?.0033:.00078)*tip
   blink[a+2]=motion[root+bank.n]/9300+.00036*tip
  }
  target(geometry,0,blink)
  material=lashMaterial(maps,p)
 }
 geometry.computeVertexNormals()
 const low=level||!bank.native[kind+4]?null:
  detail=>attachment(kind,p,rig,body,seed,eyeMap,detail).geometry
 return {geometry,material,low}
}

export function bodyMeasurements(p,seed){
 if(!bank||!p)return
 return bank.file.manifest.people[p.style?'p'+p.style.face:String(seed)]?.form
}

export function metaHuman(p,seed){
 if(!bank)return
 const id=p.style?'p'+p.style.face:String(seed)
 const entry=bank.file.manifest.people[id]
 if(!entry)return
 const rig=decode(p,entry)
 const body=applyLevel(bank.levels.get(2),rig)
 const f=body.userData.features,skin=body.attributes.position
 const line=skin.getY(f.upper)
 return {
  id,form:entry.form,
  level:l=>l===2?body:applyLevel(bank.levels.get(l),rig),
  part:(kind,map)=>attachment(kind,p,rig,body,seed,map),
  finish:(m,profile)=>skinFinish(m,bank.maps,profile),
  accessory(kind,pos){
   if(kind!=='brows')return
   const depth=browDepth(body)
   const height=line-p.level
   for(let j=0;j<pos.length;j+=3){
    const x=pos[j]
    const y=pos[j+1]+.00251+(height-.004)*.58
    pos[j+1]=y;pos[j+2]=depth(x,y,pos[j+2])
   }
  }
 }
}

// Rotate the lit surface with the eyelids, lower lip and cheek. Only the
// close mesh needs animated normals. Positions alone leave a second, dark
// rim where the open eye used to be.
export function expressionNormals(g){
 seamNormals(g.attributes.normal.array,g.userData.seams)
 if(g.userData.level!==0)return
 const base=g.attributes.position,normal=g.attributes.normal
 const shifted=new Float32Array(base.array.length)
 const surface=new BufferGeometry()
 surface.setIndex(g.index)
 surface.setAttribute('position',new BufferAttribute(shifted,3))
 const zero=new BufferAttribute(new Float32Array(shifted.length),3)
 g.morphAttributes.normal=g.morphAttributes.position.map((target,k)=>{
  if(k>=3)return zero
  for(let i=0;i<shifted.length;i++)shifted[i]=base.array[i]+target.array[i]
  surface.computeVertexNormals()
  const n=surface.attributes.normal.array,delta=new Float32Array(n.length)
  seamNormals(n,g.userData.seams)
  for(let i=0;i<n.length;i++)delta[i]=n[i]-normal.array[i]
  return new BufferAttribute(delta,3)
 })
}
