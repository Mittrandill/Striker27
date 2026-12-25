import * as T from 'three'
import {variation} from './squad.js'
import {preserveDetail} from './texels.js'

const {abs,min,max,exp,sin,cos}=Math
const bases=['striker','red','coat','suit','tee','keeper','striker','grey','denim','striker','red']
const hairTones=[0x221c1c,0x56362a,0x322520,0x855b3b,0x292125]
const irisTones=[0x50341f,0x35211a,0x725334,0x576447,0x406472,0x775736]
const clamp=x=>min(1,max(0,x))
function band(lo,hi,n){
 const x=clamp((n-lo)/(hi-lo))
 return x*x*(3-2*x)
}

// A player always keeps the same proportions, independently of the order
// in which matches, replays and the street load their skeletons.
export function appearance(c){
 const seed=c.identity??(c.look?200:170)+(c.serial||0)
 const roll=i=>variation(seed,51+i)
 const shape=i=>roll(i)*2-1
 const base=c.look||(c.hero?(c.hair===4?'keeper':'striker'):bases[(seed*7+Math.floor(seed/11)*5)%bases.length])
 const skin=c.look||c.hero?c.skin:base==='coat'?3:base==='denim'||base==='keeper'?2:base==='grey'?0:min(2,c.skin??1)
 const hair=base==='coat'||base==='denim'||base==='keeper'?0:c.hair??0
 const cut=c.look||!['striker','grey','suit','coat'].includes(base)?0:
  c.hero?[2,1,0,3,0][hair]:base==='grey'?0:1+Math.floor(roll(10)*4)
 const beard=c.look||c.official?0:[0,.14,.43,.82,.65,0,.32][Math.floor(roll(11)*7)]
 return {seed,base,skin,hair,cut,beard,npc:!!c.look,part:roll(12)<.5?-1:1,
  jaw:shape(0),cheek:shape(1),chin:shape(2),lip:shape(3),eyes:shape(4),brow:shape(5),
  nose:shape(6),bridge:shape(7),width:shape(8),temple:shape(9),length:roll(13),
  iris:irisTones[Math.floor(roll(14)*(skin>=2?3:irisTones.length))]}
}

// Quantised glTF vertex coordinates are specific to each mesh. Keep the
// source inverse bind matrices when sharing the sports rig with a new face.
export function dress(actor,source){
 const rig=actor.getObjectByName('Bip01')
 const original=[]
 let body
 actor.traverse(o=>{
  if(!o.isSkinnedMesh)return
  if(o.material.name.endsWith('_body'))body=o
  else original.push(o)
 })
 if(!rig||!body)return
 for(const o of original)o.removeFromParent()
 source.traverse(o=>{
  if(!o.isSkinnedMesh||o.material.name.endsWith('_body'))return
  const face=o.clone(false)
  face.skeleton=new T.Skeleton(body.skeleton.bones,o.skeleton.boneInverses)
  rig.add(face)
 })
}

const bell=(v,s)=>exp(-v*v/(s*s))
function sculpt(mesh,head,bones,a){
 const {skeleton}=mesh
 const local=skeleton.boneInverses[skeleton.bones.indexOf(head)].clone().multiply(mesh.bindMatrix)
 const inverse=local.clone().invert()
 const g=mesh.geometry=mesh.geometry.clone()
 const {position,skinIndex}=g.attributes
 const xyz=new Float32Array(position.count*3)
 const regions=new Float32Array(position.count*4)
 const v=new T.Vector3(),eyes=[bones.LEye,bones.REye]
 const eyeHeight=bones.LEye?.position.x??.111
 const ratio=.111/eyeHeight
 for(let i=0;i<position.count;i++){
  v.fromBufferAttribute(position,i).applyMatrix4(local)
  const x=v.z,y=v.x*ratio,z=v.y,edge=abs(x)
  const iris=eyes.includes(skeleton.bones[skinIndex.getX(i)])
  regions[4*i]=x*(ratio>1.03?1.08:1);regions[4*i+1]=y;regions[4*i+2]=z;regions[4*i+3]=+iris
  const face=band(-.034,.07,z),neck=band(-.056,.023,y)
  const jaw=bell(y-.028,.043),cheek=bell(y-.085,.028)
  const eye=bell(y-.111,.029)*bell(edge-.032,.024)
  const nose=bell(x,.018)*bell(y-.086,.031)*band(.084,.117,z)
  const mouth=bell(y-.043,.016)*bell(x,.033)
  const chin=bell(y-.006,.021)*bell(x,.044)
  const arch=bell(y-.134,.014)*bell(edge-.036,.025)
  v.z+=x*neck*(a.width*.054+a.temple*.045*band(.123,.201,y)+a.jaw*.109*jaw)
   +face*(x*(cheek*.077*a.cheek+mouth*.135*a.lip+nose*.22*a.nose)+a.eyes*.0039*eye*Math.sign(x))
  v.y+=face*(.009*a.bridge*nose+.0041*a.cheek*cheek+.0035*a.lip*mouth+.0078*a.chin*chin+.0022*a.brow*arch)
  v.x+=face*(.005*a.brow*arch+.0038*a.nose*nose-.006*a.chin*chin+.0028*a.lip*mouth)
  // Civilian collars lie higher than the crew neck of a football shirt.
  // Extend the lower rings under the shirt without moving the jaw.
  if(!a.npc&&(a.base==='suit'||a.base==='coat')){
   const throat=(1-band(-.05,.005,y))*(1-band(.057,.08,edge))
   v.x-=throat*(a.base==='suit'?.036:.019)
   v.z*=1+throat*.163
   v.y+=throat*.009
  }
  v.applyMatrix4(inverse).toArray(xyz,i*3)
 }
 g.setAttribute('position',new T.BufferAttribute(xyz,3))
 g.setAttribute('portrait',new T.BufferAttribute(regions,4))
 g.computeBoundingSphere()
}

// Local coordinates stay attached to the skin through blinking, speech,
// exertion and head turns. No unique high-resolution atlas per player.
const portraitShader=`
 varying vec4 facePoint;
 uniform vec3 irisInk,hairInk,faceTone;
 uniform vec4 features;
 float speck(vec2 p){
  vec3 r=fract(vec3(p.xyx)*vec3(.1371,.11369,.14413));
  r+=dot(r,r.yzx+19.19);
  return fract((r.x+r.y)*r.z);
 }
 float curveMask(vec2 p){return exp(-dot(p,p));}
 vec3 featuresAt(vec3 colour){
  vec3 uv=facePoint.xyz*1000.;
  float distanceFade=1.-smoothstep(1.2,6.,length(vViewPosition));
  float x=abs(uv.x),y=uv.y,z=uv.z;
  vec3 c=colour*faceTone;
  if(facePoint.w>.55){
   vec2 p=vec2(x-32.4,y-111.2);
   float d=length(p);
   float ring=smoothstep(1.9,2.65,d)*(1.-smoothstep(4.2,5.8,d));
   float streak=.68+.48*speck(vec2(floor(atan(p.y,p.x)*38.),floor(d*.58)));
   vec3 eye=mix(vec3(.012,.009,.008),irisInk*streak,ring);
   eye=mix(eye,clamp(colour,vec3(.15,.125,.11),vec3(.61,.55,.48)),smoothstep(5.1,6.25,d));
   eye*=1.-.32*smoothstep(.3,4.,p.y);
   eye+=vec3(.68,.79,.87)*curveMask((p-vec2(sign(uv.x)*1.9,1.8))/.78);
   c=mix(colour,eye,.71*distanceFade);
  }else if(z>=12.&&y<=193.){
  float cheek=curveMask(vec2((x-46.)/22.,(y-80.)/17.));
  float nostril=curveMask(vec2((x-8.4)/5.8,(y-72.)/3.1))*smoothstep(100.,114.,z);
  float lips=curveMask(vec2(x/24.,(y-44.)/6.6))*smoothstep(95.,106.,z);
  float socket=curveMask(vec2((x-33.)/21.,(y-113.)/12.));
  float brow=curveMask(vec2((x-34.)/17.,(y-128.-features.y*3.+.18*abs(x-41.))/3.8));
  float face=smoothstep(31.,76.,z);
  float grain=speck(floor(uv.xy*1.89+uv.z*.61));
  float pores=(grain-.5)*.092*distanceFade;
  vec3 tint=vec3(.07,-.044,-.035)*cheek+vec3(.115,-.125,-.066)*lips;
  c*=1.+face*(tint+pores-.39*nostril-.103*socket-.4*brow);
  float jaw=1.-smoothstep(21.+.004*x*x,32.+.012*x*x,y);
  float moustache=curveMask(vec2((x-12.)/17.,(y-57.+.006*x*x)/5.2));
  float chin=curveMask(vec2(x/12.,(y-29.)/5.7));
  float hair=features.x*max(max(jaw,moustache),chin*.75)*smoothstep(10.,70.,z);
  hair*=smoothstep(-41.,-5.,y)*(1.-smoothstep(30.,45.,y)*(1.-smoothstep(0.,22.,x))*(1.-smoothstep(45.,54.,y)));
  float fibre=1.+(grain-.5)*.59*distanceFade;
  c=mix(c,hairInk*.74+c*.077,clamp(hair*fibre,0.,.91));
  }
  return c;
 }`
export function portrait(mesh,head,bones,a,npc){
 sculpt(mesh,head,bones,a)
 const m=mesh.material=mesh.material.clone()
 if(mesh.material.name.endsWith('_opacity')){
  m.alphaTest=.39
  return preserveDetail(m)
 }
 const skin=npc?0xffffff:[0xfffaf5,0xffe6d4,0xe2b698,0xbc8e76][a.skin]
 const natural=['coat','denim','keeper'].includes(a.base)
 const tone=new T.Color(natural?0xffffff:skin)
 if(!npc)tone.multiplyScalar(1+.038*a.cheek)
 m.roughness=.697
 m.customProgramCacheKey=()=>'portrait'
 m.onBeforeCompile=shader=>{
  shader.uniforms.faceTone={value:tone}
  shader.uniforms.irisInk={value:new T.Color(a.iris)}
  shader.uniforms.hairInk={value:new T.Color(hairTones[a.hair])}
  shader.uniforms.features={value:new T.Vector4(a.beard,a.brow,0,0)}
  shader.vertexShader='attribute vec4 portrait; varying vec4 facePoint;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nfacePoint=portrait;')
  shader.fragmentShader=shader.fragmentShader.replace('void main() {',portraitShader+'\nvoid main() {')
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=featuresAt(diffuseColor.rgb);')
 }
 return preserveDetail(m)
}

// A cropped hairline, swept part, raised forelock or tight curls.
// The scalp and all of its tapered locks share a single draw call.
export function hairMesh(head,a){
 if(!a.cut)return
 const random=i=>variation(a.seed,i+181)
 const positions=[],colours=[],indices=[]
 const size=1+.054*a.width,part=a.part,cut=a.cut
 const colour=new T.Color(hairTones[a.hair])
 const height=[0,.017,.013,.024,.019][cut]+a.length*.008
 const wave=cut===4?12:cut===2?6:4
 function add(angle,t,lift,tint){
  const forward=cos(angle),side=sin(angle)
  const top=band(0,.45,t),crown=band(.59,1,t)
  const front=band(.07,.98,forward),line=.113+.056*front+.054*min(0,forward)
   -.012*bell(forward-.48,.21)+.0035*sin(angle*9+a.seed)
  const start=Math.asin((line-.113)/.109)
  const u=start+(Math.PI*.5-start)*t
  const parting=bell(side*part+.51,.065)*front
  const crest=(.4+.62*front)*(cut===3?1.45:1)
  const tuft=sin(wave*angle+4*t)*cos(t*14-angle)*.0028
  const liftTop=height*(top*crest*(1-crown)+.68*crown)
  const d=lift+tuft*(1-crown)+liftTop-(cut===1?.009:0)*parting
  const rake=cut===3?.016:cut===1?.014:cut===4?.004:.006
  const sideComb=part*rake*top*(1-crown*.63)
  const radius=cos(u)
  const x=.113+(.111+d)*sin(u)
  const y=-.005+(.111+d)*radius*forward+(cut===3?.008:0)*top
  const z=(.085*size+d)*radius*side+sideComb
  positions.push(x,y,z)
  const sheen=(.62+.51*top)*(1-.43*parting)*tint
  colours.push(colour.r*sheen,colour.g*sheen,colour.b*sheen)
 }
 function quad(i,n){indices.push(i,i+1,i+1+n,i,i+1+n,i+n)}
 const n=55,m=13
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const a=i*2*Math.PI/n,t=j/m
  add(a,t,-.0083*(1-band(0,.18,t)),.81+.33*random(j*n+i))
  if(j<m&&i<n)quad(j*(n+1)+i,n+1)
 }
 // Stagger the roots and the tips and change comb direction at the part.
 // Geometry gives the tufts a silhouette under the stadium lights.
 for(let i=0;i<267;i++){
  const base=positions.length/3,angle=(random(i+2000)*2-1)*Math.PI
  const start=random(i+3050)*.71-.012,span=(.17+.32*random(i+4000))*(cut===4?.68:1)
  const width=.033+random(i+5000)*.059
  const turn=(cut===1&&part*sin(angle)<-.51?-part:part)*(.31+.25*random(i+7000))
  const tint=.85+random(i+6000)*.8
  for(let j=0;j<=4;j++){
   const f=j/4,t=clamp(start+span*f),roll=sin(f*Math.PI)
   const axis=angle+(cut===4?.113*sin(f*5.3):turn*f)
   const edge=width*(.69+.41*roll-.67*f*f)
   const depth=roll*(cut===4?.009:.006)-.002
   add(axis-edge,t,depth,tint*.67)
   add(axis+edge,t,depth+.0011,tint)
   if(j<4)quad(base+j*2,2)
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colours,3));g.computeVertexNormals()
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.77,side:T.DoubleSide})
 const hair=new T.Mesh(g,material)
 hair.name='hair';hair.castShadow=true;hair.receiveShadow=true
 head.add(hair)
 return hair
}
