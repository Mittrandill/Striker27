import * as T from 'three'
import {preserveDetail} from './texels.js'

const {min,max,abs,exp,sin,cos,sqrt,atan2,PI,floor}=Math
const clamp=x=>max(0,min(1,x))
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const bell=(d,w)=>exp(-d*d/(w*w))
const mix=(a,b,t)=>a+(b-a)*t

export function sideburns(p){
 if(!['bushy','long','ducktail','chinstrap','shadow','stubble','scruff'].includes(p.beard))return 0
 if(p.cut==='none')return 0
 return ['fade','buzz','hawk','undercut','crew'].includes(p.cut)?.34:p.beard==='shadow'?.52:.93
}

// Jaw and upper-lip strand lengths in mm. The pattern and the length
// are independent. Changing beard colour never moves the follicles.
export const growth={
 clean:[0,0],shadow:[.88,.83],stubble:[2.25,1.87],scruff:[5.42,4.88],
 brush:[0,7.3],pencil:[0,3.87],chevron:[0,10.4],handle:[0,13.6],
 goatee:[15.6,0],royale:[7.4,7.8],circle:[10.9,6.8],balbo:[16.6,7.6],
 chinstrap:[5.1,0],bushy:[18.3,8.6],long:[41,12.9],ducktail:[51.2,9.4]
}
export function undercoat(p){
 const [jaw,lip]=growth[p.beard]||growth.clean
 const length=max(jaw,lip)
 return length===0?0:length<1?.205:length<3?.403:length<6?.596:length<9?.697:.784
}

function pattern(g,p,a){
 const k=p.beard
 const attr=g.attributes.position
 const {lip=2670,chin=1796,mouth=2694,nostril=2605,groove=731}=g.userData.features||{}
 const y=i=>attr.getY(i)*1000
 const upper=y(lip),tip=y(chin),corner=y(mouth),nose=y(nostril)
 const width=max(16,min(32,abs(attr.getX(mouth))*1000))
 const chinTop=min(y(groove)-1,upper-19)
 const [beard,hair]=growth[k]||growth.clean
 const length=1+(p.style?.beardLength||0)*.0053
 const brow=p.level*1000
 const rough=1.9+a.length*1.7
 const jawOnly=k==='goatee',loop=k==='circle',anchor=k==='balbo'
 const short=k==='scruff'||k==='shadow'||k==='stubble'
 const strip=k==='chinstrap',royal=k==='royale',slim=k==='pencil',handle=k==='handle'
 const moustache=k==='chevron'||k==='brush'||handle||slim
 const wide=handle||k==='long'||k==='chevron'
 const phase=a.seed*.23,join=sideburns(p)
 function zone(x,y,z){
  if(z<1||y>brow+32||y<tip-22)return 0
  const u=abs(x),s=u/width
  const q=atan2(u,z)
  const blot=sin(x*.23+y*.22+phase)*.71+cos(y*.51-x*.41+phase)*.53+sin(x*.684-z*.371)*.44
  if(hair&&s<1.67&&z>69&&y>corner-9&&y<nose+3){
   // The arch starts below the nose, splits at the philtrum and
   // follows the upper lip rather than a straight painted stripe.
   const arch=upper+(corner-upper)*min(1,s*s)+.76*bell(u-6,3.3)-.87*bell(u,3.9)
   const tail=smooth(.71,1.41,s)
   const lower=arch+(slim?1.32:moustache?.01:1.43)-(slim?2.9:handle?0:5.32)*tail
   const high=slim?lower+3.19:nose-(wide?1.23:2.41)-3.24*s-12.4*smooth(.46,1.51,s)
   const cap=wide?1.54:moustache?1.38:1.27
   const centre=(smooth(slim?1.6:0,slim?4.1:5.11,u)*.51+(slim?.23:.481))
   const v=smooth(lower-1.39,lower+1.74,y+blot*.42)*smooth(high+1.85,high-1.35,y+blot*.48)
   const cover=v*centre*smooth(cap,cap-.29,s)*smooth(73,96,z)
   if(cover>0)return -cover
  }
  if(!beard||q>1.46)return 0
  const rear=1-smooth(1.054,1.352,q+.169*smooth(brow-31,tip+9,y)+.015*blot)
  const side=smooth(.75,1.09,q)
  const cheek=upper-16.95+4.9*a.jaw+12.5*q+22.7*q*q+rough*blot
   +2.91*sin(3.3*q+phase)+1.28*cos(11*q-1.27*phase)
  const blade=min(cheek,upper+24.1)
  const taper=mix(blade,brow+(short?-6:2),side)
  const neck=tip-13.6+19.14*q+4*sin(2*q)+.92*blot+2.13*cos(7*q+phase)
  const lower=smooth(neck-6,neck+5.5,y)*smooth(57,80,z+47*side+24*smooth(.19,.63,q))
  const beardLine=strip?min(taper,neck+25.7+13.5*side):taper
  const edge=mix(beardLine,brow-12+8.3*(q-1),side)-4.11*bell(q-.971,.13)
  const top=smooth(edge+(short?10:7),edge-(short?14:9),y-blot*.53)
  const burn=1-smooth(brow-28,brow+11,y)*.78
  // The narrow strip in front of the helix joins the temple. Let
  // both the cheek and the fade stay visible through the shorter hairs.
  const ear=bell(q-1.127-.029*sin((y-brow)*.091+phase),.185-.054*smooth(brow-18,brow+17,y))
  const bridge=join*ear*smooth(brow-37,brow-8,y)*(1-.39*smooth(brow-2,brow+27,y))*smooth(brow+32,brow+19,y)
  const hollow=6.52*bell(s-.53,.29)
  const soul=smooth(7.52,2.42,u)*smooth(chinTop+9,chinTop+3,y)
  const base=smooth(chinTop+6-hollow,chinTop-2.37-hollow,y+blot*.74)
  const chin=max(base,soul)
  const gap=smooth(1.015,1.46,s)
  let cut=max(chin,gap)*top
  if(jawOnly)cut=chin*smooth(1.08,.616,s+.0067*(y-tip))
  if(royal)cut=soul*smooth(chinTop-9,chinTop+2,y)
  if(anchor)cut=chin*smooth(1.81,.88,s+.021*(y-tip))*smooth(chinTop+3,tip+4,y)
  if(loop)cut=max(chin*smooth(1.28,.74,s),smooth(.31,.11,abs(s-1.015))*smooth(corner+5,corner,y))
  if(strip)cut*=smooth(tip+10,tip+4,y-20*q-61*side)
  return min(1,(cut*lower*rear*burn+.97*bridge)*(.932+.089*blot+.063*cos(x*.26+y*.43)))
 }
 return {zone,k,brow,beard:beard*length,hair:hair*length,tip,upper,width,short,handle,phase}
}

// Skin receives only the pigment at the roots. Do not reshape any
// facial vertices or speech controls when growing a beard.
export function shapeBeard(g,p,a){
 const {position,normal}=g.attributes
 const mask=new Float32Array(position.count)
 const f=pattern(g,p,a)
 if(f.beard||f.hair){
  for(let i=0;i<position.count;i++){
   const y=position.getY(i)
   if(y>p.level+.032||position.getZ(i)<0||normal.getZ(i)<-.55)continue
   const d=f.zone(1000*position.getX(i),1000*y,1000*position.getZ(i))
   mask[i]=abs(d)
  }
 }
 g.setAttribute('whisker',new T.BufferAttribute(mask,1))
 g.userData.follicles=f
 if(p.meta)return
 const v=new T.Vector3()
 for(let i=0;i<position.count;i++){
  const blend=clamp((-.008-position.getY(i))/.021)
  if(!blend)continue
  v.set(position.getX(i),0,position.getZ(i)-.002).normalize()
  normal.setXYZ(i,mix(normal.getX(i),v.x,blend),normal.getY(i)*(1-blend),mix(normal.getZ(i),v.z,blend))
 }
}

// Sample the neutral triangles by area. Each root stores the same
// barycentric combination of jaw and smile offsets as its patch of skin.
function grow(g,p,a,near){
 const f=g.userData.follicles,{position,normal,whisker}=g.attributes,t=g.index.array
 const {beard,hair,tip,upper,width,k,short,handle,phase}=f
 const shade=k==='shadow',long=k==='long'||k==='ducktail'
 const density=near?(short?.709:.597):(short?.062:.092)
 const cap=near?(short?10880:11600):long?1068:short?458:729
 const steps=near?(short?2:long?6:4):2
 const stride=2*(steps+1)
 // Store a uniform sample of accepted roots before expanding ribbons.
 // A small moustache no longer needs a full portrait beard allocation.
 // Reservoir sampling also keeps the final triangles represented if
 // a large head produces more candidates than our geometry budget.
 const roots=new Float32Array(4*cap)
 let accepted=0
 const base=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),v=new T.Vector3()
 const left=new T.Vector3(),right=new T.Vector3(),root=new T.Vector3(),out=new T.Vector3()
 const follow=new T.Vector3(),wide=new T.Vector3(),cross=new T.Vector3()
 const point=new T.Vector3(),direction=new T.Vector3(),offset=new T.Vector3()
 const jaw=new T.Vector3(),smile=new T.Vector3()
 const dye=new T.Color('#'+(p.whiskers||p.col)),grey=new T.Color(0xb3aba3),colour=new T.Color()
 const silver=clamp((p.age-35)/56)**2
 let seed=a.seed*709+4631,vertex=0,index=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function lerp(value,attr,i,j,k,u,w){
  value.fromBufferAttribute(attr,i).multiplyScalar(1-u-w)
   .addScaledVector(left.fromBufferAttribute(attr,j),u).addScaledVector(right.fromBufferAttribute(attr,k),w)
 }
 for(let j=0;j<t.length;j+=3){
  const r=t[j],s=t[j+1],h=t[j+2]
  if(max(whisker.getX(r),whisker.getX(s),whisker.getX(h))<.015)continue
  base.fromBufferAttribute(position,r)
  b.fromBufferAttribute(position,s).sub(base)
  c.fromBufferAttribute(position,h).sub(base)
  const area=b.cross(c).length()*500000
  const plume=abs(base.x)<width*.00144&&base.y>(upper-8)*.001
  const count=floor(area*density*(plume?(short?1.61:k==='pencil'?5.61:2.94):1)+rand())
  for(let l=0;l<count;l++){
   const m=sqrt(rand()),u=m*rand(),w=m-u
   lerp(root,position,r,s,h,u,w)
   const x=root.x*1000,y=root.y*1000,z=root.z*1000
   const d=f.zone(x,y,z),band=abs(d),lip=d<0
   if(band<.012||rand()>band**(near?.65:1.18))continue
   lerp(out,normal,r,s,h,u,w)
   out.normalize()
   if(out.y>.71||out.z<-.51||out.z<.29&&lip)continue
   const slot=accepted<cap?accepted:floor(rand()*(accepted+1))
   accepted++
   if(slot>=cap)continue
   roots[slot*4]=j;roots[slot*4+1]=u;roots[slot*4+2]=w;roots[slot*4+3]=d
  }
 }
 const count=min(accepted,cap)
 const n=count*stride
 const xyz=new Float32Array(3*n),norm=new Int8Array(3*n),uv=new Int8Array(2*n)
 const tint=new Uint16Array(3*n)
 const open=new Float32Array(3*n),grin=new Float32Array(3*n)
 const triangles=new (n>65535?Uint32Array:Uint16Array)(count*6*steps)
 for(let i=0;i<count;i++){
  const j=roots[4*i],u=roots[4*i+1],w=roots[4*i+2],d=roots[4*i+3]
  const r=t[j],s=t[j+1],h=t[j+2]
  const band=abs(d),lip=d<0
  lerp(root,position,r,s,h,u,w)
  lerp(out,normal,r,s,h,u,w)
  out.normalize()
  const x=root.x*1000,y=root.y*1000,z=root.z*1000
  lerp(jaw,g.morphAttributes.position[1],r,s,h,u,w)
  lerp(smile,g.morphAttributes.position[2],r,s,h,u,w)
  // A cheek, the underside of the chin and a moustache grow in
  // different directions. Adjacent hairs follow the same small wave.
  const side=Math.sign(x)||1,across=abs(x)
  const curl=sin(x*.68+y*.26+phase)*.63+cos(x*.32-y*.37)*.47
  const bush=.84+.174*curl+.097*sin(phase+y*.326+x*.35)
  const tail=smooth(width*.51,width*1.08,across)
  const end=smooth(upper-11,tip-6,y)
  const cheek=clamp((z-8)/65)
  const chin=smooth(54,9,across)
  const tipCurl=handle&&lip?tail**1.91:0
  const drift=lip?side*(.41+tail*.86+tipCurl*.58):-.12*side-.26*end*side+.21*sin(y*.136+phase)-.32*(1-cheek)*side
  follow.set(drift+.16*curl+.42*(rand()-.5),-1+.1*rand()+.86*tipCurl,lip?-.24:.08+.32*end-.12*cheek)
  const lay=follow.dot(out)
  follow.addScaledVector(out,-lay).normalize()
  const slope=lip?.31:.27+.31*end
  follow.addScaledVector(out,slope+rand()*.29+(shade?.41:0))
  if(!lip)follow.y-=.65*end
  follow.normalize()
  wide.crossVectors(follow,out).normalize()
  if(wide.lengthSq()<.5)wide.set(1,0,0)
  cross.crossVectors(wide,follow).normalize()
  const reach=k==='ducktail'?.26+.74*chin**1.64:long?.63+.37*chin:1
  const taper=1-.893*smooth(f.brow-39,f.brow+21,y)
  const drop=lip?(handle?.53+1.06*tail:.92+.19*tail):(.47+.22*cheek+.37*end)*reach*taper
  const len=.001*(lip?hair:beard)*drop*(.33+.67*sqrt(band))*(.65+.69*rand())*bush
  const wav=(rand()-.5)*.48+.135*curl
  const loose=rand()<.141
  const ribbon=(near?(loose?.43:1)*(shade?.142:short?.215:.266):short?.83:1.37)
  const span=.001*ribbon*(.64+.63*rand())*(lip?.88:1)
  const shine=.41+.88*rand()**1.42+.43*rand()+.15*curl
  colour.copy(dye)
  if(rand()<silver*(.52+.49*tail))colour.lerp(grey,.14+.46*rand())
  const lean=rand()*1.4-.7
  const arc=(.084+rand()*.164)*min(len,.019)
  const alpha=(near?.84:.79)*(.38+.62*sqrt(band))
  const start=vertex
  for(let q=0;q<=steps;q++){
   const time=q/steps,bow=4*time*(1-time)
   const kink=sin(PI*time*(long?2.94:1.61)+phase+x*.32)*bow
   const roll=lean*(time-.45)+.236*kink
   // A shallow curve leaves the skin close to its normal and turns
   // down under gravity. The free tips separate along a helical curl.
   point.copy(root).addScaledVector(follow,len*time)
    .addScaledVector(out,-.00011+arc*bow+.00022*time)
    .addScaledVector(wide,(.32*bow+.29*kink+time*time)*wav*len)
   if(tipCurl)point.y+=tipCurl*len*.846*time**3.28
   if(!lip&&long)point.y-=.23*len*time*time
   direction.copy(wide).multiplyScalar(cos(roll)).addScaledVector(cross,sin(roll))
   const radius=span*(.66+.34*smooth(0,.19,time))*(1-.966*smooth(.26,1,time))
   const tone=shine*(.54+.68*time+.092*kink)
   for(const side of [-1,1]){
    const i=vertex++
    offset.copy(point).addScaledVector(direction,side*radius).toArray(xyz,3*i)
    v.copy(out).addScaledVector(direction,side*.43).setLength(127).round().toArray(norm,3*i)
    tint[3*i]=min(65535,32767*(colour.r*tone+.0015))
    tint[3*i+1]=min(65535,32767*(colour.g*tone+.00121))
    tint[3*i+2]=min(65535,32767*(colour.b*tone+.001))
    uv[i*2]=side*127
    uv[i*2+1]=Math.round(127*alpha*(.57+.43*bow)*(1-.42*time**4))
    jaw.toArray(open,3*i);smile.toArray(grin,3*i)
   }
   if(vertex>start+2){
    triangles[index++]=vertex-4;triangles[index++]=vertex-3;triangles[index++]=vertex-2
    triangles[index++]=vertex-2;triangles[index++]=vertex-3;triangles[index++]=vertex-1
   }
  }
 }
 const mesh=new T.BufferGeometry()
 for(const [name,data,d] of [['position',xyz,3],['color',tint,3],['normal',norm,3],['uv',uv,2]]){
  mesh.setAttribute(name,new T.BufferAttribute(data,d,name!=='position'))
 }
 mesh.setIndex(new T.BufferAttribute(triangles,1))
 mesh.morphTargetsRelative=true
 mesh.morphAttributes.position=[open,grin].map(pos=>new T.BufferAttribute(pos,3))
 return mesh
}

export function beardLocks(skin,p,a,units){
 const base=skin.geometry,f=base.userData.follicles
 if(!f||!(f.beard||f.hair))return
 const material=preserveDetail(new T.MeshStandardMaterial({
  name:'beard',vertexColors:true,side:T.DoubleSide,roughness:.821,transparent:true,depthWrite:false
 }))
 material.color.setScalar(2)
 material.forceSinglePass=true
 material.customProgramCacheKey=()=>'s27-facial-hair'
 material.onBeforeCompile=s=>{
  const shared='varying vec2 fibre;\n'
  s.vertexShader=shared+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfibre=uv;')
  s.fragmentShader=shared+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float edge=smoothstep(.02,.72,1.-abs(fibre.x));
    diffuseColor.a*=fibre.y*(.39+.61*edge);
    diffuseColor.rgb*=.78+.29*edge;
   `)
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal*=faceDirection;')
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.24;')
 }
 const mesh=new T.Mesh(grow(base,p,a,false),material)
 mesh.userData.strands=()=>grow(skin.geometry.userData.follicles?skin.geometry:base,p,a,true)
 mesh.name='beard'
 mesh.receiveShadow=true
 mesh.quaternion.copy(skin.quaternion)
 units[1].push([mesh.morphTargetInfluences,0])
 units[2].push([mesh.morphTargetInfluences,1])
 return mesh
}
