import {BufferAttribute,BufferGeometry,Color,MeshStandardMaterial,Mesh,Vector3,DoubleSide} from 'three'
import {sideburns} from './beards.js'
import {scalpField} from './hair-roots.js'
import {combs,straightHair,sections} from './hair-guides.js'
import {longCuts,longHair} from './hair-falls.js'
import {layers,flowingHair,rowCoverage} from './flowing-hair.js'
import {locks} from './lock-surface.js'

const {sin,cos,atan2,abs,max,min,exp,PI}=Math
const clamp=t=>max(0,min(t,1))
const mix=(a,b,t)=>a+(b-a)*t
function smooth(a,b,n){
 const v=clamp((n-a)/(b-a))
 return v*v*(3-2*v)
}
const lengths={
 ...layers,...longCuts,
 // top, back, length of blend, brow height, fall at the fringe
 buzz:[3.28,1.13,32,62,0],
 crop:[13.8,5.2,33,62,2],
 part:[21.5,6.1,31,66,0],
 taper:[20.1,6.4,37,63,2.8],
 fade:[14.2,1.6,54,64,.5],
 quiff:[28.4,7.4,39,65,0],
 side:[19.7,6.4,31,66,0],
 sweep:[31.2,9.1,27,66,1.1],
 messy:[24.8,6.6,33,61,4.9],
 spikes:[16.6,5.8,42,65,0],
 crew:[12.6,2.65,42,66,.1],
 caesar:[14.1,4.24,47,66,4.4],
 undercut:[31,.98,52,67,0],
 hawk:[24.2,2.61,52,64,0],
 curtain:[30,9.46,27,65,2.2],
 slick:[11.61,6.4,36,64,0],
 fringe:[29.24,11.2,32,69,4.5],
 mullet:[21.8,12,34,63,2.4]
}

// Use the same boundary for the taper on the skin and the raised hair.
// Coordinates and lengths in millimetres, relative to the eye line.
export function shortCut(p,a){
 if(!Object.hasOwn(lengths,p.cut))return
 const [top,back,fade,start,fringe]=lengths[p.cut]
 const side=p.flip?-1:1
 const cut=p.cut
 const plait=cut==='woven'||cut==='rope'
 const buzz=cut==='buzz',part=['part','side','curtain'].includes(cut)
 const tight=['fade','crew','undercut','hawk'].includes(cut)
 const long=['taper','sweep','fringe','mullet'].includes(cut)
 const curled=['curls','coils','afro'].includes(cut)
 const brushed=['quiff','slick','undercut'].includes(cut)
 const high=cut==='spikes'||cut==='hawk',messy=cut==='messy'
 const seed=a.seed
 const mature=max(0,p.age-29)
 const edge=start+min(8,.39*mature)+a.cheek*2.2
 const parting=cut==='curtain'?0:side*(.38+.115*a.chin)
 const volume=1+(p.style?.volume||0)*.0048
 const variation=1+.17*a.jaw
 const clipped=tight||buzz
 const joined=sideburns(p)
 const wavelet=(a,b)=>.68*sin(56*a+14*b+seed)+.4*cos(87*a-27*b+seed)
 let skin
 function boundary(theta){
  const arc=abs(theta)
  const peak=(clipped?.35:part?2.1:long?6:1.6)*(1+.53*a.lip)*exp(-theta*theta*46)
  const temples=((clipped?4.2:7.4)+.29*mature+2.9*a.brow)*smooth(.13,.65,arc)
  const brow=edge+(clipped?.74:1.94)*sin(theta*9+a.chin*2)-peak+temples
  const corners=mix(brow,(clipped?47:45)+3.4*a.chin,smooth(.49,.84,arc))
  // Wrap above the ear and use the whole available depth at the nape.
  const temple=mix(corners,29+3.2*a.nose,smooth(.73,1.03,arc))
  const sideburn=(tight?3:buzz?5:7)*exp(-(((arc-1.23)/.271)**2))
  const sides=temple-sideburn
  const ear=mix(sides,22.4,smooth(1.25,1.58,arc))
  const back=mix(ear,-50-4.8*a.brow,smooth(1.713,2.47,arc))
  const nape=back-12.1*smooth(2.42,2.89,arc)+4.4*exp(-(((arc-PI)/.16)**2))
  return nape+.74*sin(theta*15+seed)+.51*sin(theta*31+a.jaw)+.51*cos(44*theta+seed)
 }
 const width=theta=>mix(clipped?17.2:18.6,fade+3,smooth(.49,1.136,abs(theta)))
 function tint(g){
  if(!skin)skin=g
  const attr=g.attributes.position,values=new Float32Array(attr.count)
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),z=attr.getZ(i),y=1000*(attr.getY(i)-p.level)
   const yaw=atan2(x,z)
   let d=(y-boundary(yaw))/width(yaw)
   const ear=smooth(1.18,1.42,abs(yaw))*(1-smooth(1.73,1.98,abs(yaw)))
   d-=.054*smooth(.54,1.04,abs(yaw))+.113*smooth(.35,-.25,y/100)
   if((abs(x)>.068&&ear>.26&&y<13)||y< -71)d=-2
   const burn=((tight?.05:.24)+.571*joined)*exp(-(((abs(yaw)-1.126)/.141)**4))*smooth(-19,19,y)
   if(plait&&d>0)d=min(d,1.58*rowCoverage(cut,side,x,y*.001,z)-.46)
   values[i]=max(-1,min(2,d+burn))
  }
  g.setAttribute('trim',new BufferAttribute(values,1))
 }
 function fit(face=skin||p.meta.level(2)){
  const map=scalpField(face,p.level,1,null,true)
  const w=160,h=64
  const raw=face.attributes.position
  let crown=0
  for(let i=0;i<raw.count;i++)crown=max(crown,raw.getY(i)-p.level)
  // The polar singularity is inside the last ring of scalp triangles.
  // Smooth only that small opening and the ridge immediately over an ear.
  map.fill(crown,w*(h-1))
  for(let j=h-2;j>=0;j--)for(let i=0;i<w;i++){
   const k=i+j*w,prev=i?w*j+i-1:k+w-1,next=j*w+(i+1)%w
   const outside=map[k+w]
   const r=map[k]||outside
   const flat=.5*((map[prev]||r)+(map[next]||r))
   const gentle=min(outside+.0045,max(outside-.0045,mix(r,flat,.24)))
   map[k]=max(.038,gentle)
  }
  const rings=38,n=w*rings+1
  const pos=new Float32Array(n*3),col=new Float32Array(n*3),flow=new Int8Array(n*3)
  const idx=[],lows=new Float32Array(w),rim=buzz?null:new Float32Array(n)
  const dir=new Vector3(),axis=new Vector3()
  // Follow the upper skull in its own local frame. Every cut keeps an
  // individual whorl, part and growth direction across the two temples.
  for(let i=0;i<w;i++){
   const theta=(i-80)*PI/80,v=abs(theta)
   const flank=smooth(.58,1.23,v)
   const sy=sin(theta),cy=cos(theta)
   const limit=boundary(theta),transition=width(theta)
   const radius=t=>{
    const y=max(0,min(h-1.001,23+t*80/PI)),r=y|0
    return mix(map[i+r*w],map[i+(r+1)*w],y-r)
   }
   let lower=-.79,upper=1.37
   for(let k=0;k<9;k++){
    const lat=.5*(lower+upper)
    if(sin(lat)*radius(lat)*1000<limit-.4*transition)lower=lat
    else upper=lat
   }
   lows[i]=upper
   for(let j=0;j<rings;j++){
    const k=i+j*w
    const t=j/rings,lat=mix(upper,PI*.5,t)
    const sl=sin(lat),cl=cos(lat),r=radius(lat),x=sy*cl,y=sl,z=cy*cl
    const f=(r*y*1000-limit)/transition
    const edgeT=smooth(.37,clipped?1.95:1.76,f+.037*sin(theta*71+seed)+.107*flank*wavelet(theta,lat))
    // Negative V on the scalp is reserved for the soft forehead. It is
    // a per-face distance to the hairline, not a fixed plane in the mesh.
    if(rim)rim[k]=(1-smooth(.61,1.08,v))*(1-smooth(1.2,2.14,f*(curled?1.42:1)))
    const rooftop=smooth(.24,.95,y)
    const front=smooth(.11,.71,z)
    const tuft=(1-flank)*front*smooth(1,.05,t)
    const arc=x*side
    const lean=part||long?.46:brushed?.28:-.074
    const wave=sin(18.2*x+8.7*y+4.4*arc*z+seed)*sin(19.4*z+3.46*x+seed*.36)
    const ridge=sin(35*x+18*y-4*z+sin(11*z)*1.4+seed*.87)
    const split=part?exp(-((x-parting*(.81+.29*z))**2)*370)*smooth(-.55,.5,z):0
    const lift=smooth(.41,.957,y+z*(part||brushed?.316:.204)-arc*lean*.42)
    let size=mix(back,top,lift)*(.93+.14*a.length)*variation
    if(tight)size*=.38+.62*smooth(.53,.84,y+.18*z)
    if(cut==='hawk')size*=.19+.81*exp(-x*x*10.1)
    if(cut==='undercut')size*=.23+.77*smooth(.63,.91,y+.22*z)
    if(cut==='slick')size*=.76
    if(cut==='fade')size*=mix(.59,1,smooth(.69,.94,y+.16*z))
    size*=1+(tight?.208:clipped?.076:.195)*wave+(clipped?.059:.106)*ridge-.69*split
    size+=front*(long?4.87:part?4.14:buzz?.36:2)*smooth(.0,.3,t)
    if(brushed)size+=(6.5-2.3*ridge-1.9*wave-4*arc)*smooth(-.42,.72,z)*lift
    if(part||long)size*=1-.083*wave-.059*ridge-.087*arc
    if(p.cut==='side')size*=.912
    if(p.cut==='sweep')size+=.7+4.6*lift*smooth(-.59,.56,z)*(1-arc)
    if(messy||high)size*=.88+.078*wave-.018*ridge
    const finish=smooth(.41,.916,y+z*.31)
    const bound=buzz?1:tight&&!brushed?.864:brushed?.583:part?.737:messy||high?.677:.695
    size*=mix(1,bound*volume,finish)
    if(plait)size=mix(-3.79,.7*size,rowCoverage(cut,side,x,y,z))
    size=mix(-2.76-.95*flank,size,edgeT)
    // Bury the start of the support surface under the frontal strands.
    // The transition into the dyed roots remains soft along the brow.
    size-=front*(clipped?1.28:2.1)*(1-smooth(.34,1.24,f))
    // A light, asymmetric fringe falls over the brow. Its inner edge
    // stays embedded in the base, including on the wide head presets.
    const lock=tuft*smooth(.13,.31,t)*(1.13+.17*wave+.09*ridge)
    const sweep=lock*(long?-4:cut==='curtain'?0:part?-3:buzz?0:2)
    const px=x*(r+size*.001)+side*.001*sweep
    const py=y*(r+size*.001)-.001*fringe*lock
    const pz=z*(r+size*.001)+.001*lock*fringe*.64
    pos[k*3]=px;pos[k*3+1]=py+p.level;pos[k*3+2]=pz
    const grain=.093*wave+.094*ridge+.05*cos(44*x+9*z+seed)
    const value=(.62+.47*edgeT+.11*rooftop)*(1+grain-.52*split)
    col.fill(value,k*3,k*3+3)
    axis.set(x,y,z)
    const splitDir=part?Math.tanh((x-parting)*side*19):0
    dir.set(side*((long?-.94:part?splitDir*1.6:-.27)*lift+.13*wave),-.88+1.15*lift,
      mix(-.83,part||buzz||brushed?-.53:high?-.36:1,lift)+.085*ridge)
    dir.addScaledVector(axis,-dir.dot(axis)).normalize()
    for(let m=0;m<3;m++)flow[k*3+m]=Math.round(dir.getComponent(m)*127)
    const next=(i+1)%w+j*w
    if(j)idx.push(k-w,next-w,next,k-w,next,k)
    if(j===rings-1)idx.push(k,next,n-1)
   }
  }
  let average=0
  for(let i=n-161;i<n-1;i++)average+=pos[i*3+1]
  pos[3*n-2]=average/160
  col.fill(1,n*3-3)
  flow[3*n-1]=127
  const g=new BufferGeometry()
  const cap={pos,col,flow,map,line:p.level,boundary,width,side,cut:p.cut,volume,guides:[],lower:lows}
  if(!buzz){
   const c=combs(cap,seed,{parting:parting*side})
   if(layers[cut])flowingHair(c)
   else if(longCuts[cut])longHair(c)
   else{
    straightHair(c)
    if(cut==='mullet')longHair(c)
   }
  }
  const topLayer=buzz?{pos,col,flow}:sections(cap,idx)
  if(topLayer.uv){
   for(let k=0;k<n;k++)topLayer.uv[k*2+1]=-rim[k]
   g.setAttribute('uv',new BufferAttribute(topLayer.uv,2))
  }
  g.setAttribute('position',new BufferAttribute(topLayer.pos,3))
  // The lock only modulates the chosen dye. Store normalised bytes and
  // restore the original two-stop range in the material.
  const tint=Uint8Array.from(topLayer.col,x=>min(255,max(0,Math.round(x*127.5))))
  g.setAttribute('color',new BufferAttribute(tint,3,true))
  g.setAttribute('comb',new BufferAttribute(topLayer.flow,3,true))
  g.setIndex(idx)
  g.computeVertexNormals()
  const normal=Int8Array.from(g.attributes.normal.array,v=>Math.round(v*127))
  g.setAttribute('normal',new BufferAttribute(normal,3,true))
  // The lowest rows are embedded in skin. A stray strand raised from
  // there would look like a disconnected scratch on the forehead.
  g.userData={level:p.level,seed:a.seed,firstStrand:w*(tight?27:buzz?23:20),clipped}
  return {g,cap}
 }
 function build(){
  // A hidden resident already has an identity and a fitted skin. Delay
  // the individual locks until the very first frame they can be seen.
  const fitted=a.deferHair?null:fit()
  const g=fitted?.g||new BufferGeometry()
  if(!fitted){
   for(const k of ['position','normal','color','comb'])g.setAttribute(k,new BufferAttribute(new Float32Array(3),3))
   g.setIndex([])
  }
  const m=new MeshStandardMaterial({name:'cast_sculpt',vertexColors:true,side:DoubleSide,color:new Color('#'+p.col).multiplyScalar(2)})
  const hair=new Mesh(g,m)
  hair.userData.fibreCover={value:0}
  locks(m,hair.userData.fibreCover)
  hair.receiveShadow=hair.castShadow=true
  hair.name='sculpt'
  if(fitted)hair.userData.cap=fitted.cap
  else hair.userData.fitHair={
   fit,boundary,width,
   request(){
    const {level,age,flip,beard,style}=p
    const {jaw,cheek,chin,lip,brow,nose,length}=a
    // Only send the scalp and the numeric shaping inputs. The animation,
    // expression targets and material maps stay on the render thread.
    return {position:skin.attributes.position.array.slice(),index:skin.index.array.slice(),
     profile:{cut,level,age,flip,beard,style},shape:{seed,jaw,cheek,chin,lip,brow,nose,length}}
   }
  }
  return hair
 }
 return {tint,build,fit}
}
