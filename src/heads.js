import {loadMetaHumans,metaHuman,expressionNormals} from './metahuman.js'
import {neckline,classicNeck} from './neckline.js'
import {looseEnds} from './hair-motion.js'
import {shortCut} from './short-cuts.js'
import {hairRoots} from './hair-roots.js'
import {locks} from './lock-surface.js'
import {pores} from './dermis.js'
import {cornea,fitGaze} from './eyes.js'
import {playerHead} from './player-head.js'
import {coils} from './textured-hair.js'
import {sculpt,crownDetail} from './crown.js'
import {shapeBeard,beardLocks,undercoat} from './beards.js'
import * as T from 'three'
import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js'
import data from '../models/people/heads.gz'
import shade from '../models/people/shade.gz'
import silk from '../models/people/silk.gz'
import {preserveDetail} from './texels.js'

// The whole cast shares topology, expression deltas and decoded WebP maps.
// Only vertex positions and the live animation weights belong to an actor.
let pack,bytes,offset
const maps=new Map(),depthFields=new Map()
const fibre=new T.Texture()
async function hairAtlas(){
 const png=new Blob([gunzipSync(silk)],{type:'image/png'})
 fibre.image=await createImageBitmap(png,{colorSpaceConversion:'none',premultiplyAlpha:'none'})
 fibre.name='LivePBR · Hair'
 fibre.flipY=false;fibre.anisotropy=4;fibre.userData.keep=true;fibre.needsUpdate=true
}

// Fixed choices for named residents, keyed by their casting ID. Reuse
// the same style in the street, a club scene and both match lineups.
// IDs 88–113 are legacy player presets and must keep their original cut.
const grooming={
 cut:{
  crew:[1,36,53,75,193,325,567,806],
  hawk:[2,47,61],
  slick:[3,16,41,72,87,221,232,247,802,817],
  curtain:[7,21,49,83,240,667],
  caesar:[10,22,50,79,192,218,427],
  undercut:[12,27,54,66,84,207,236,805],
  flow:[20,35,67,78,194],
  mullet:[30,40,76,216,819],
  highbun:[32,57,80,237,807],
  waves:[37,64],
  fade:[38,82],
  twists:[51,203],
  dreads:[59],
  afro:[68,818],
  pony:[71],
  fringe:[81],
  loose:[219],
  woven:[222],
  bob:[249]
 },
 beard:{
  stubble:[1,2,20,22,31,34,46,66,70,78,84,193,207,236,325,569,806,817],
  scruff:[3,52,73],
  royale:[6,16,53,250,811],
  pencil:[14,38,48,63,235,802],
  chinstrap:[17,29,47,51,76,203,807],
  circle:[21,33,45,85,222,248,427],
  balbo:[23,55,211,245,322,804],
  bushy:[35,247],
  ducktail:[57,255,808],
  chevron:[80,192,241,566,732,821],
  handle:[215,246]
 }
}
function styleCast(){
 for(const [field,styles] of Object.entries(grooming)){
  for(const [style,ids] of Object.entries(styles)){
   for(const id of ids)pack.people[id][field]=style
  }
 }
}

function readSurface(){
 const raw=gunzipSync(shade)
 const n=new DataView(raw.buffer,raw.byteOffset,raw.byteLength).getUint32(0,true)
 const {keys,count}=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+n)))
 if(count*6!==pack.meshes.skin.base[1]||4+n+2*count*keys.length!==raw.byteLength)throw Error('Yüz ve gölge ölçüleri uyuşmuyor')
 for(const [index,key] of keys.entries()){
  const start=4+n+2*count*index
  depthFields.set(key,raw.subarray(start,start+count*2))
 }
 for(const [id,profile] of Object.entries(pack.people))profile.light=depthFields.get(id)
}
const chunk=(Type,[start,len])=>new Type(bytes.buffer,bytes.byteOffset+offset+start,len/Type.BYTES_PER_ELEMENT)
export function headProfile(id,style,age){
 if(pack&&style){
  const profile=playerHead(style,age)
  profile.light=depthFields.get('p'+profile.style.face)
  return profile
 }
 return pack?.people[id]
}
export async function loadHeads(){
 await loadMetaHumans()
 bytes=gunzipSync(data)
 const size=new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true)
 offset=4+size
 pack=JSON.parse(new TextDecoder().decode(bytes.subarray(4,offset)))
 readSurface()
 styleCast()
 if(typeof document==='undefined')return
 const queue=Object.entries(pack.maps)
 async function load(){
  while(queue.length){
   const [key,ref]=queue.pop(),blob=new Blob([chunk(Uint8Array,ref)],{type:'image/webp'})
   const image=await createImageBitmap(blob,{imageOrientation:'flipY',colorSpaceConversion:'none'})
   const map=new T.Texture(image)
   map.name=key;map.userData.keep=true;map.anisotropy=4
   map.colorSpace=T.SRGBColorSpace;map.flipY=false;map.needsUpdate=true
   maps.set(key,map)
  }
 }
 await Promise.all([load(),load(),load(),hairAtlas()])
}

const basis=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
 new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0)))
const tones=[0xfbf8f4,0xe9d9cd,0xc9ac98,0xfff4ed]
const clamp=x=>Math.min(1,Math.max(0,x))
function pigment(p){
 const tone=new T.Color(p.tone??tones[p.skin]).multiplyScalar(p.tint)
 const heat=(p.style?.warmth||0)/100
 tone.r*=1+.125*heat
 tone.b*=1-.186*heat
 return tone
}
export function skinTone(p){
 return new T.Color('#'+p.neck).multiply(pigment(p)).multiplyScalar(.91)
}

// Pigment follows the skin UVs even when the player changes the lip line,
// opens their mouth, smiles or speaks. The mouth interior is another island.
function mouthTint(g,value){
 const uv=g.attributes.uv
 const color=new Float32Array(uv.count*3)
 for(let i=0;i<uv.count;i++){
  const x=(uv.getY(i)-.48317)/.021,y=(uv.getX(i)-.779)/.022
  const f=clamp((1.12-x*x-y*y)*2.7)*value/100
  color[i*3]=1-.12*f;color[i*3+1]=1-.53*f;color[i*3+2]=1-.39*f
 }
 g.setAttribute('color',new T.BufferAttribute(color,3))
}

// Some costumes store long hair, a cap or a ponytail in the same
// primitive as the neck. Select the connected skin once per template.
const regions=new WeakMap()
function connectedSkin(g){
 if(regions.has(g))return regions.get(g)
 const tri=g.index.array,n=g.attributes.position.count
 const parent=Uint32Array.from({length:n},(_,i)=>i)
 function root(i){
  while(i!==parent[i])i=parent[i]=parent[parent[i]]
  return i
 }
 for(let i=0;i<tri.length;i+=3){
  const j=root(tri[i])
  parent[root(tri[i+1])]=parent[root(tri[i+2])]=j
 }
 const count=new Uint32Array(n)
 let largest=0
 for(let i=0;i<n;i++){
  const group=root(i)
  if(++count[group]>count[largest])largest=group
 }
 const result=Uint8Array.from(parent,(_,i)=>+(root(i)===largest))
 regions.set(g,result)
 return result
}

// Retain the lower, skinned neck from each costume, including the seams
// around open collars. It moves with the two spine joints during a turn.
// Draw only the central connected section, clear of the original hair.
function collar(mesh,head,profile,outfit){
 const {skeleton,bindMatrix}=mesh
 const local=skeleton.boneInverses[skeleton.bones.indexOf(head)].clone().multiply(bindMatrix)
 const inverse=local.clone().invert(),v=new T.Vector3()
 const g=mesh.geometry.clone(),a=g.attributes.position,xyz=new Float32Array(a.count*3)
 const skin=connectedSkin(mesh.geometry)
 const take=new Uint8Array(a.count),female=profile.female
 for(let i=0;i<a.count;i++){
  v.fromBufferAttribute(a,i).applyMatrix4(local)
  const lateral=Math.abs(v.z),h=v.x,z=v.y
  const r=Math.hypot(v.z,z-.002)
  const band=h<-.029
  // A wide neckline can include shoulders and the exposed upper chest.
  const jaw=z>(female?.061:.071)-.36*h
  take[i]=+(skin[i]&&(band||h<.041&&!jaw&&z>-.071&&lateral<(female?.056:.07)))
  const f=clamp((h+.053)/.039)
  const innerRadius=(female?.036:.043)-.028*clamp((h+.023)/.048)
  const scale=1+f*(innerRadius/Math.max(.001,r)-1)
  v.y=.002+(z-.002)*scale-.005*f
  v.z*=scale
  v.applyMatrix4(inverse).toArray(xyz,i*3)
 }
 const tri=g.index.array,cut=[]
 for(let i=0;i<tri.length;i+=3){
  if(take[tri[i]]&&take[tri[i+1]]&&take[tri[i+2]])cut.push(tri[i],tri[i+1],tri[i+2])
 }
 // Close the open nape under the removed hair on f008. These are the
 // paired edges of the source mesh, with their original skin weights.
 if(outfit==='blue'&&a.count===1934){
  cut.push(601,599,603,599,596,603,895,886,893,893,886,887,
   601,603,886,601,886,895,603,611,885,603,885,886,611,612,884,611,884,885)
 }
 g.setIndex(cut)
 g.setAttribute('position',new T.BufferAttribute(xyz,3))
 g.computeVertexNormals()
 const n=g.attributes.normal,dir=new T.Vector3(),normals=new T.Matrix3().getNormalMatrix(inverse)
 for(let i=0;i<a.count;i++){
  v.fromBufferAttribute(a,i).applyMatrix4(local)
  const blend=clamp((v.x+.078)/.033)
  if(!blend)continue
  dir.set(0,v.y-.002,v.z).applyNormalMatrix(normals)
  v.fromBufferAttribute(n,i).lerp(dir,blend).normalize()
  n.setXYZ(i,v.x,v.y,v.z)
 }
 mesh.geometry=g
 const m=mesh.material=mesh.material.clone()
 m.name='collar'
 m.roughness=.79
 m.side=T.FrontSide
 m.color.copy(skinTone(profile))
 m.map=null;m.normalMap=null;m.roughnessMap=null
}

function complexion(m,p,a,heat){
 m.color.copy(pigment(p))
 m.normalMap=pores()
 const crown={none:0,side:1,buzz:2,taper:2,crop:2,quiff:1.1,sweep:1.1,watch:1,knot:1.3,rope:1.25,spikes:1.16,fringe:1.13,waves:1.22,curls:1.18}[p.cut]??1
 const trimmed=!!p.clippers
 if(trimmed)m.defines.S27_CLIPPED=1
 m.customProgramCacheKey=()=>trimmed?'cast-skin-trim':'cast-skin'
 m.onBeforeCompile=s=>{
  s.uniforms.skinHeat=heat
  s.uniforms.neckTone={value:new T.Color('#'+p.neck)}
  s.uniforms.characterAge={value:clamp((p.age-18)/48)}
  s.uniforms.scalp={value:new T.Vector4(p.level*1000,crown,p.scale[0]*10,p.flip?1:-1)}
  s.uniforms.character={value:new T.Vector4(a.seed%109,p.style?p.style.freckles*.01:a.speckles,undercoat(p),+(p.beard==='goatee'))}
  s.uniforms.whiskers={value:new T.Color('#'+(p.whiskers||p.col)).multiplyScalar(.78)}
  s.uniforms.roots={value:new T.Color('#'+p.col).multiplyScalar(.78)}
  s.vertexShader='varying vec3 point; attribute float whisker; varying float density; attribute vec2 depthField; varying vec2 localShade;\n'+s.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\npoint=position*1000.;density=whisker;localShade=depthField;')
  s.fragmentShader='varying vec3 point; varying float density; varying vec2 localShade; uniform float skinHeat,characterAge; uniform vec3 neckTone; uniform vec4 character,scalp; uniform vec3 whiskers,roots;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 mm=point;
    float face=smoothstep(20.,78.,mm.z);
    float x=abs(mm.x), y=mm.y;
    vec2 uv=vec2(x-41.,y-83.)/vec2(25.,17.);
    float blush=face*exp(-dot(uv,uv));
    float nearSkin=1.-smoothstep(1.34,4.,length(vViewPosition));
    vec2 pattern=vNormalMapUv+fract(vec2(.3471,.2293)*character.x);
    vec4 tissue=texture2D(normalMap,pattern);
    float grainTint=tissue.b-.491;
    vec2 lipsUV=vec2((vMapUv.y-.48317)/.0204,(vMapUv.x-.779)/.025);
    float lip=1.-smoothstep(.54,1.12,dot(lipsUV,lipsUV));
    vec2 earUV=vec2((abs(vMapUv.y-.48317)-.142)/.029,(vMapUv.x-.622)/.096);
    float lobe=(1.-smoothstep(.6,1.45,dot(earUV,earUV)))*smoothstep(56.,77.,x);
    // Match the moving neck and the upper end of the wardrobe.
    float join=${p.meta||p.form?'(1.-smoothstep(14.5,46.,y))*(1.-smoothstep(55.,83.,mm.z))':'(1.-smoothstep(-21.,2.,y))*(1.-smoothstep(54.,81.,mm.z))'};
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*neckTone*.91,join);
    vec2 sockets=vec2(x-32.,y-scalp.x)/vec2(22.,11.);
    float under=face*exp(-dot(sockets,sockets));
    float nose=face*exp(-dot(vec2(mm.x,y-70.),vec2(mm.x,y-70.))/235.);
    diffuseColor.rgb*=1.-under*vec3(.18,.23,.26)+nose*vec3(.07,-.098,-.069);
    diffuseColor.rgb*=1.+characterAge*blush*vec3(.035,-.075,-.063);
    float noise=tissue.g;
    float occlusion=${p.meta?'clamp(localShade.x*1.16,0.,.91)*(1.-(.27+.58*closure)*lid-.29*lowerRim)':'clamp(localShade.x*1.36,0.,.954)'};
    float translucent=clamp(localShade.y*1.95,0.,1.);
    float flush=blush*(.84+.29*grainTint)+.37*lobe;
    diffuseColor.rgb*=1.+flush*vec3(.072+skinHeat*.091,-.088,-.066);
    diffuseColor.rgb*=1.+nearSkin*(grainTint*vec3(.145,.246,.262)+(noise-.5)*.111);
    diffuseColor.rgb*=1.-(blush+.43*nose)*character.y*tissue.a*vec3(.93,1.16,1.27);
    float tZone=face*exp(-x*x/880.)*smoothstep(58.,111.,y);
    float middle=smoothstep(61.,101.,y)*(1.-smoothstep(111.,165.,y));
    float skinFilm=clamp(.43*face+.69*tZone+.62*nose+.51*lip+.22*middle,0.,1.);
    diffuseColor.rgb*=1.-lip*vec3(.06,.147,.09);
    diffuseColor.rgb*=1.-.05*middle*face;
    diffuseColor.rgb*=1.-occlusion*vec3(.79,.918,.971);
    float sweep=abs(mm.x)-(.17+.25*smoothstep(27.,56.,y))*y+.55*sin(.15*y+mm.x*.064);
    float strand=(1.-smoothstep(.85,2.6,fwidth(sweep)))*(.46*sin(sweep*1.52)+.45*sin(sweep*2.12+.72)+.23*sin(sweep*.69));
    float bristles=clamp((noise-.5)*nearSkin*1.89,-.5,.5);
    float fiberMask=clamp((density-.085)*1.2+.041*strand+.29*bristles,0.,1.)*smoothstep(.04,.21,density);
    vec3 thread=whiskers*(.94+.11*strand+.28*bristles);
    thread+=vec3(.015,.011,.009)*(.9+.09*strand)*smoothstep(.68,.97,density);
    float follicles=clamp(fiberMask*(1.+.59*bristles+.29*grainTint),0.,1.);
    diffuseColor.rgb=mix(diffuseColor.rgb,thread,follicles*character.z);
    #ifdef S27_CLIPPED
     float forehead=smoothstep(.46,.87,mm.z/max(1.,length(mm.xz)));
     float cutOff=fadeBand+.238*bristles+.088*grainTint-.125*forehead;
     float fine=smoothstep(-.18,1.04,cutOff);
     float coverage=mix(.69,.992,smoothstep(.29,1.22,fadeBand));
     diffuseColor.rgb=mix(diffuseColor.rgb,roots*(1.+bristles*.71+grainTint*.37),fine*coverage);
     skinFilm*=1.-fine;
    #else
    if(scalp.y>.1){
     float angle=atan(x,mm.z);
     float part=mm.x*scalp.w;
     float browLine=67.+.085*x+8.*exp(-((x-54.)*(x-54.))/196.);
     float hairline=scalp.x+${p.meta?'11.*smoothstep(1.35,2.2,angle)+':''}browLine+2.*sin(.13*part)+.066*part
       -46.*smoothstep(.46,.99,angle)-24.*smoothstep(.95,1.25,angle)-71.*smoothstep(1.42,2.35,angle);
     float ear=smoothstep(63.,76.,x/scalp.z)*(1.-smoothstep(scalp.x-4.,scalp.x+13.,y));
     float rim=1.-smoothstep(.36,1.,ear);
     float base=smoothstep(-3.,4.,y-hairline+bristles*3.)*rim;
     float buzz=step(1.7,scalp.y);
     float fiber=clamp(${p.meta?'.35+.032*(y-hairline)+.17*bristles-.21*buzz':'.5+.056*(y-hairline)+.18*bristles-.26*buzz'},0.,1.);
     diffuseColor.rgb=mix(diffuseColor.rgb,roots*(.93+bristles*.21),base*fiber);
    }
    #endif
   `)
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    float oil=(1.-density*character.z)*skinFilm*(1.-join);
    roughnessFactor=clamp(.678-(.223+.128*skinHeat)*oil-.083*lip+.12*grainTint+.064*characterAge,.305,.83);
   `)
   .replace('#include <normal_fragment_maps>',`
    vec2 poreSlope=tissue.rg*2.-1.;
    float texel=(1.-join)*(.193+.065*characterAge)*nearSkin;
    ${p.meta?'poreSlope=poreSlope*.61+(texture2D(skinDetail,mhAtlas*8.4).rg*2.-1.)*.63;':''}
    vec3 surface=vec3(poreSlope*texel,1.);
    surface.y+=lip*.064*sin(lipsUV.x*79.+1.4*tissue.b)*(1.-smoothstep(.019,.08,fwidth(lipsUV.x)));
    normal=normalize(tbn*surface);
   `)
   .replace('#include <lights_physical_fragment>',`
    #include <lights_physical_fragment>
    #ifdef S27_CLIPPED
     material.specularColor*=1.-.69*fine;
    #endif
    material.specularColor*=(.56+.204*oil-.21*density*character.z)*(1.-occlusion)*(1.-.42*lip);
   `)
   .replace('#include <opaque_fragment>',`
    vec3 eyeDir=normalize(vViewPosition);
    float rim=1.-max(0.,dot(nonPerturbedNormal,eyeDir));
    float thin=(.231*lip+.15*nose+.72*lobe+.091*face)*translucent;
    vec3 scatter=vec3(0.);
    // Wrapped warm light travels further into the thin parts of the ear,
    // nose and lip. Keep it tied to the incident light in a dark street.
    #if NUM_DIR_LIGHTS > 0
     vec3 lightDir=directionalLights[0].direction;
     float back=max(0.,dot(-eyeDir,lightDir));
     float wrap=1.-smoothstep(.0,.56,abs(dot(nonPerturbedNormal,lightDir)));
     scatter=directionalLights[0].color*(thin*(.08+.32*back)+.038*wrap*face);
    #endif
    vec3 bounce=vec3(.082,.05,.037)+vec3(.18,.087,.04)*rim*rim;
    outgoingLight*=1.-occlusion*vec3(.35,.49,.53);
    outgoingLight+=diffuseColor.rgb*(bounce+vec3(1.,.31,.14)*scatter)*(1.-join);
    #include <opaque_fragment>
   `)
  if(trimmed){
   const vary='varying float fadeBand;\n'
   s.vertexShader=vary+'attribute float trim;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfadeBand=trim;')
   s.fragmentShader=vary+s.fragmentShader
  }
 }
}

// The source tints range from blue-black to platinum. Centre each
// diffuse texture on its median so the same dye works across all cuts.
const median={short01:28,short02:64,short03:54,short04:35,bob01:33,bob02:147,braid01:13,
 long01:35,ponytail01:63,rehmanpolanski_hair_bun_brown:57,toigo_curled_under_bob:94,
 toigo_inverted_bob:190,littleright_bobcut_hair:27,toigo_blunt_bob_with_bangs:62,
 cortu_straight_bangs:41}
function ink(m,kind,profile){
 const color=new T.Color('#'+profile.col)
 if(kind==='brows')color.lerp(new T.Color(0x261613),.32)
 if(kind==='lashes')color.set(0x33231e)
 m.side=T.DoubleSide
 const fine=kind==='brows'||kind==='lashes'
 m.alphaTest=fine?.015:.24
 if(fine){m.transparent=true;m.depthWrite=false;m.forceSinglePass=true}
 m.alphaToCoverage=!fine
 m.roughness=.76
 m.customProgramCacheKey=()=>'cast-fibres-'+kind
 m.onBeforeCompile=s=>{
  s.uniforms.ink={value:color}
  if(kind==='hair'){
   const value=(median[m.map.name]||65)/255
   s.uniforms.middle={value:Math.sqrt(new T.Color(value,value,value).convertSRGBToLinear().r)}
   s.fragmentShader='uniform float middle;\n'+s.fragmentShader
  }
  if(kind==='brows')s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float d=.012;
   float tuft=texture2D(map,vMapUv+vec2(0.,d)).a+texture2D(map,vMapUv-vec2(0.,d)).a;
   diffuseColor.a=clamp(pow(diffuseColor.a*.79+.161*tuft,.78)*.985,0.,1.);
  `)
  if(kind==='lashes')s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a=clamp(.69*diffuseColor.a,0.,1.);')
  s.fragmentShader='uniform vec3 ink;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float shade=dot(diffuseColor.rgb,vec3(.29,.57,.14));
    ${kind==='hair'?`
     float tone=sqrt(shade)/middle;
     float strands=clamp(1.+(tone-1.)*1.17,.34,2.32);
     diffuseColor.rgb=ink*strands;
     diffuseColor.a=smoothstep(.04,.81,diffuseColor.a);`:
     'diffuseColor.rgb=ink*(.47+2.18*sqrt(shade));'}
   `)
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.37;')
 }
}

function piece(part,p,a,heat,expressions){
 const [kind,key,map,ref]=part
 const source=pack.meshes[key]
 if(p.meta&&(kind==='eyes'||kind==='teeth'||kind==='lashes')){
  const {geometry,material,low}=p.meta.part(kind,map)
  const mesh=component(geometry,material,kind,expressions)
  if(low)mesh.userData.metaPart=low
  return mesh
 }
 if(kind==='head'&&p.meta){
  const m=new T.MeshStandardMaterial({name:'cast_head',map:maps.get(map)??null,roughness:.72,vertexColors:!!p.style})
  complexion(m,p,a,heat)
  p.meta.finish(m,p)
  function surface(level){
   const g=p.meta.level(level)
   if(p.style)mouthTint(g,p.style.lipTone)
   shapeBeard(g,p,a)
   p.clippers?.tint(g)
   expressionNormals(g)
   return g
  }
  const mesh=component(surface(2),m,kind,expressions)
  mesh.userData.metaLevel=surface
  mesh.userData.metaId=p.meta.id
  return mesh
 }
 const geometry=new T.BufferGeometry()
 let pos=p.position?.(key)
 if(!pos){
  const base=chunk(Int16Array,source.base)
  const delta=ref&&chunk(Int16Array,ref)
  pos=new Float32Array(base.length)
  for(let k=0;k<pos.length;k++)pos[k]=(base[k]+(delta?delta[k]:0))*.00002
 }
 if(kind==='hair'){
  for(let i=0;i<pos.length;i+=3){
   const x=pos[i],z=pos[i+2],y=pos[i+1]-p.level
   const face=clamp((z-.053)/.039)
   const lift=clamp((.058-y)/.072)
   if(p.cut==='taper'||p.cut==='page'){
    pos[i+1]+=face*lift*(p.cut==='taper'?.027+.014*a.length:.033)
   }else if(p.cut==='bob'){
    const sweep=face*lift*clamp((.061-x)/.055)
    pos[i+1]+=sweep*.045
    pos[i]-=sweep*.025
   }else if(p.cut==='bobcut'){
    const w=clamp((Math.abs(x)-.062)/.072)
    pos[i+1]-=.045*w*w
    pos[i]*=1-.23*w
   }
   if(p.flip)pos[i]*=-1
  }
 }
 if(kind==='brows'){
  for(let i=0;i<pos.length;i+=3){
   const h=pos[i+1]-p.level-.012
   const inner=clamp((.034-Math.abs(pos[i]))/.023)
   const tail=clamp((Math.abs(pos[i])-.047)/.015)
   const lift=clamp((-h-.001)/.007)
   pos[i+1]+=(.0028+.0014*a.length)*inner*lift-.0031*tail*(1-lift)
   pos[i+1]+=.0015+h*(p.female?.113:.145)
   if(p.style)pos[i+1]+=h*p.style.browSize*.0039
   pos[i+2]+=.0016
   pos[i]*=1.016
  }
 }
 p.meta?.accessory(kind,pos)
 if(source.shade)sculpt(pos,p,p.cap||chunk(Uint8Array,p.scalp))
 let indices=chunk(Uint16Array,source.index)
 if((source.shade||kind==='hair')&&p.flip){
  indices=indices.slice()
  for(let i=0;i<indices.length;i+=3){
   const u=indices[i];indices[i]=indices[i+1];indices[i+1]=u
  }
 }
 let shade,directions
 if(source.shade)({pos,index:indices,shade,directions}=crownDetail(p,a,pos,indices,chunk(Uint8Array,source.shade)))
 geometry.setAttribute('position',new T.BufferAttribute(pos,3))
 geometry.setIndex(new T.BufferAttribute(indices,1))
 if(source.uv)geometry.setAttribute('uv',new T.BufferAttribute(chunk(Float32Array,source.uv),2))
 geometry.computeVertexNormals()
 const m=new T.MeshStandardMaterial({name:'cast_'+kind,map:maps.get(map)||null,roughness:.72})
 if(kind==='head'){
  if(p.style){mouthTint(geometry,p.style.lipTone);m.vertexColors=true}
  if(p.form)classicNeck(geometry,p.form,p.female)
  geometry.setAttribute('depthField',new T.BufferAttribute(p.light,2,true))
  shapeBeard(geometry,p,a)
  p.clippers?.tint(geometry)
  complexion(m,p,a,heat)
 }
 else if(kind==='eyes')cornea(m,p)
 else if(kind==='sculpt'){
  const c=new Float32Array(shade.length*3)
  for(let i=0;i<shade.length;i++)c.fill((shade[i]/125)**1.65,i*3,i*3+3)
  geometry.setAttribute('color',new T.BufferAttribute(c,3))
  m.color.set(p.cut==='watch'?(a.seed===255?'#364453':'#644036'):'#'+p.col)
  m.vertexColors=true;m.roughness=.69;m.side=T.DoubleSide
  if(p.cut==='watch'){
   m.customProgramCacheKey=()=>'knitted-cap'
   m.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.48;')
   }
  }else{
   const data=chunk(Int8Array,source.comb)
   let comb=data
   if(p.flip||directions?.length){
    comb=new Int8Array(pos.length)
    comb.set(data)
    if(p.flip)for(let i=0;i<data.length;i+=3)comb[i]=-comb[i]
    if(directions)comb.set(directions,data.length)
   }
   geometry.setAttribute('comb',new T.BufferAttribute(comb,3,true))
   geometry.userData={level:p.level,seed:a.seed}
   locks(m)
  }
 }else if(kind==='teeth')m.color.set(0xe4d8cf)
 else ink(m,kind,p)
 if(source.morphs)for(const [unit,range] of Object.entries(source.morphs)){
  const d=chunk(Int16Array,range)
  const change=new Float32Array(d.length)
  for(let k=0;k<d.length;k++)change[k]=d[k]*p.scale[k%3]/30000
  const attr=new T.BufferAttribute(change,3)
  attr.name=unit
  geometry.morphTargetsRelative=true
  ;(geometry.morphAttributes.position??=[]).push(attr)
 }
 return component(geometry,m,kind,expressions)
}

function component(geometry,m,kind,expressions){
 const mesh=new T.Mesh(geometry,preserveDetail(m))
 mesh.name=kind
 mesh.quaternion.copy(basis)
 mesh.receiveShadow=true
 mesh.castShadow=['sculpt','head','hair','beard'].includes(kind)
 if(mesh.morphTargetInfluences)for(const [id,j] of Object.entries(mesh.morphTargetDictionary)){
  expressions[id].push([mesh.morphTargetInfluences,j])
 }
 return mesh
}

export function fittedHead(head,original,profile,a,heat,crown,kit,existingFringe){
 const units=[[],[],[],[],[]]
 const meta=metaHuman(profile,a.seed)
 profile={...profile,meta,silk:fibre,form:kit&&a.form}
 profile.clippers=shortCut(profile,a)
 const parts=profile.parts.map(part=>{
  if(part[0]==='hair'||part[0]==='sculpt'){
   if(crown)return crown
   if(profile.clippers){
    const trim=profile.clippers.build()
    trim.quaternion.copy(basis)
    return trim
   }
  }
  return piece(part,profile,a,heat,units)
 })
 if((profile.clippers||['coils','woven','dreads'].includes(profile.cut))&&!parts.some(o=>o.name==='sculpt'||o.name==='hair')){
  const hair=crown||profile.clippers?.build()||coils(profile,a.seed,profile.cap||chunk(Uint8Array,profile.scalp))
  hair.quaternion.copy(basis)
  parts.push(hair)
 }
 let sway
 if(meta||profile.clippers){
  const skin=parts.find(part=>part.name==='head')
  const hair=parts.find(part=>part.name==='hair'||part.name==='sculpt')
  const fringe=existingFringe||hairRoots(skin,hair,profile,a.seed)
  if(fringe)parts.push(fringe)
  if(fringe?.userData.filaments){
   fringe.userData.filaments.userData.playerHair=!!a.hero
   parts.push(fringe.userData.filaments)
  }
  if(kit&&profile.clippers)sway=looseEnds(profile.cut,profile.level,hair,fringe)
 }
 const locks=beardLocks(parts.find(part=>part.name==='head'),profile,a,units)
 if(locks)parts.push(locks)
 if(profile.style){
  const {faceWidth,faceHeight,volume}=profile.style
  for(const mesh of parts){
   const hair=mesh.name==='hair'||mesh.name==='sculpt'||mesh.name==='hairline'||mesh.name==='filaments'
   const y=(1+faceHeight*.00073)*(hair&&!profile.clippers?1+volume*.0012:1)
   // The local Y direction becomes the head joint's X direction.
   mesh.scale.set(1+faceWidth*.0011,y,1)
   mesh.position.x=profile.level*(1-y)
  }
 }
 const face=parts.find(p=>p.name==='head')
 const neck=face&&neckline(head,face,kit,profile,skinTone(profile))
 if(neck)parts.push(neck)
 const eye=parts.find(p=>p.name==='eyes')
 const lids=eye.geometry.attributes.position
 // Pivot both eyeballs around their own centres. The thin UV rings
 // behind the iris ensure that looking sideways never reveals a void.
 const rest=lids.array.slice(),left=new T.Box3(),right=new T.Box3(),v=new T.Vector3()
 for(let j=0;j<lids.count;j++){
  v.fromBufferAttribute(lids,j)
  ;(v.x>0?left:right).expandByPoint(v)
 }
 const centers=[left,right].map(box=>box.getCenter(new T.Vector3()))
 fitGaze(eye,parts.find(p=>p.name==='head'),centers[0])
 const pivot=new Float32Array(rest.length)
 for(let k=0;k<rest.length;k+=3)centers[+(rest[k]<0)].toArray(pivot,k)
 eye.geometry.setAttribute('pivot',new T.BufferAttribute(pivot,3))
 function set(id,value){
  for(const [list,index] of units[id])list[index]=value
 }
 head.add(...parts)
 for(const m of original){
  if(neck||!m.material.name.endsWith('_head')){m.removeFromParent();continue}
  collar(m,head,profile,a.outfit);parts.push(m)
 }
 return {parts,sway,dress:neck?.userData.dress,
  pose(smile,strain,disbelief,open){
   set(1,clamp(open)*.56)
   set(2,clamp(smile)*.73)
   set(3,clamp(disbelief+.16*smile))
   set(4,clamp(strain)*.58)
  },
  look(blink,pan,dip){
   if(meta&&face)face.material.userData.closure.value=blink
   set(0,meta?.157+.843*blink:.093+.907*blink)
   eye.material.userData.look.set(pan,dip,blink)
  }
 }
}
