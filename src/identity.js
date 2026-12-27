import * as T from 'three'
import {variation} from './squad.js'
import {preserveDetail} from './texels.js'
import {skinVariant} from './human-detail.js'
import {hairTones,hairline,cropped} from './groom.js'

const {abs,min,max,exp,sin,cos}=Math
const bases=['striker','red','coat','suit','tee','keeper','striker','grey','denim','striker','red']
const originalCut={grey:.4,coat:.32,suit:.25,red:.19,tee:.46,striker:0}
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
 const shape=i=>{
  const x=roll(i)*2-1
  return c.hero?x:x*(1.36-.36*x*x)
 }
 const base=c.face||c.look||(c.hero?(c.hair===4?'keeper':'striker'):bases[(seed*7+Math.floor(seed/11)*5)%bases.length])
 const skin=c.look||c.hero?c.skin:base==='coat'?3:base==='denim'||base==='keeper'?2:base==='grey'?0:min(2,c.skin??1)
 const hair=base==='coat'||base==='denim'||base==='keeper'?0:c.hair??0
 const cut=c.look?c.cut||0:c.hero?[2,1,0,3,0][hair]:
  originalCut[base]==null||roll(21)<originalCut[base]?0:1+Math.floor(roll(10)*4)
 const beard=c.facialHair?.98:c.coach?.84:c.look||c.official?0:
  (c.hero?[0,.14,.43,.82,.65,0,.32]:[0,.31,.71,.97,.88,0,.49])[Math.floor(roll(11)*7)]
 const style=c.facialHair||(!c.look&&!c.hero&&beard>.4?['full','goatee','full','moustache'][Math.floor(roll(15)*4)]:'full')
 return {seed,base,outfit:c.look||'striker',skin,hair,cut,beard,hero:!!c.hero,npc:!!c.look,part:roll(12)<.5?-1:1,
  jaw:shape(0),cheek:shape(1),chin:shape(2),lip:shape(3),eyes:shape(4),brow:shape(5),
  nose:shape(6),bridge:shape(7),width:shape(8),temple:shape(9),length:roll(13),
  frames:c.frames,dye:c.dye,style,tilt:c.hero?0:shape(16),span:c.hero?0:shape(17),
  warmth:c.hero?0:shape(18),speckles:c.hero?0:max(0,roll(19)*2.6-1.6),iris:irisTones[Math.floor(roll(14)*(skin>=2?3:irisTones.length))],...c.traits}
}

// Rocketbox facial controls are in the head's local frame. Its X axis
// points up and Z points across the face. Always offset the bind pose.
export function faceControls(b){
 const parts=['L','R'].map(side=>{
  const names=['InnerEyebrow','OuterEyebrow','MouthCorner','Cheek','EyeBlinkBottom']
  return names.map(name=>{
   const bone=b[side+name]
   return {bone,rest:bone.position.clone()}
  })
 })
 const jaw=b.MJaw.quaternion.clone(),lip=b.MUpperLip.position.x
 return (smile,strain,disbelief,open)=>{
  b.MJaw.quaternion.copy(jaw)
  b.MJaw.rotateZ(.135*open)
  b.MUpperLip.position.x=lip+.0026*open
  for(const [inner,outer,mouth,cheek,lid] of parts){
   inner.bone.position.x=inner.rest.x+.0039*disbelief-.0017*strain
   outer.bone.position.x=outer.rest.x+.003*smile-.002*disbelief
   cheek.bone.position.x=cheek.rest.x+.0035*smile
   mouth.bone.position.x=mouth.rest.x+.0058*smile-.0038*disbelief
   mouth.bone.position.z=mouth.rest.z*(1+.11*smile)
   lid.bone.position.x+=.00135*(smile+strain)
  }
 }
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
 const g=skinVariant(mesh)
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
  const eye=bell(y-.111,.032)*bell(edge-.032,.028)
  const nose=bell(x,.018)*bell(y-.086,.031)*band(.084,.117,z)
  const mouth=bell(y-.043,.016)*bell(x,.033)
  const chin=bell(y-.006,.021)*bell(x,.044)
  const arch=bell(y-.134,.014)*bell(edge-.036,.025)
  // Keep the eye patches locked to the lids while varying mid-face
  // length, alar width and the jaw. A slight off-axis nose and lip
  // corner avoid a perfectly mirrored face.
  const asym=a.part*.00135
  // Move lid and eyeball vertices together. Use the original coordinates
  // for the iris and skin shader so the features follow the new shape.
  const frame=face*eye
  v.x+=frame*(a.tilt*(edge-.031)*.07+a.span*.0018)
  v.z+=frame*(edge-.031)*Math.sign(x)*a.span*.115
  v.y+=face*(a.bridge*.0031*bell(x,.015)*bell(y-.11,.027)+a.jaw*.003*jaw)
  v.x+=face*(a.tilt*.0018*arch*(edge-.031)*44+a.span*.0016*mouth*(edge-.011)*54)
  v.z+=x*neck*(a.width*.054+a.temple*.042*band(.123,.201,y)+(.036+a.jaw*.129)*jaw)
   +face*(x*(cheek*.077*a.cheek+mouth*.155*a.lip+nose*.206*a.nose)+a.eyes*.00325*eye*Math.sign(x)+asym*nose)
  v.y+=face*((.0067*a.bridge-.0016)*nose+.0041*a.cheek*cheek+.0035*a.lip*mouth+.006*a.chin*chin+.0022*a.brow*arch)
  v.x+=face*(.0037*a.brow*arch+.0044*a.nose*nose-.0052*a.chin*chin+(.0036*a.lip+asym*x*48)*mouth)
   +neck*(1-band(.055,.11,y))*(a.length-.5)*.012
  // The original curls, locks and ponytails are part of the mesh.
  // Taper the ends without separating hair cards from the skull.
  if(!a.hero&&!a.cut){
   if(a.base==='denim'){
    const volume=band(.124,.222,y)
    v.z*=1+volume*(a.length-.72)*.52
    v.x-=volume*(1-a.length)*.049
   }else if(a.base==='keeper'){
    // The ears finish at 96 mm. Only taper beyond their edge
    // or behind the nape, where the locks hang free.
    const ends=(1-band(.042,.135,y))*max(band(.096,.115,edge),1-band(-.12,-.074,z))
    v.x+=ends*(.042-.095*a.length)
    v.z*=1+ends*a.temple*.13
   }else if(a.base==='tee'||a.base==='rose'||a.base==='trainer'){
    const tail=(1-band(-.146,-.098,z))*(1-band(.044,.125,y))
    v.z+=tail*a.temple*.035
    v.x+=tail*(a.length-.5)*.085
   }
  }
  if(a.cut&&!iris){
   const line=hairline(Math.atan2(x*1.33,z+.005),a)
   const growth=y-line
   const scalp=(cropped(a)?band(.007,.033,growth):band(-.011,.006,growth))*
    (1-band(.078,.091,edge)*(1-band(.093,.12,y)))
   regions[4*i+3]=-scalp
   if(!cropped(a)){
    // Fit the old crown beneath the new parting. Retain the outer ear
    // and the temples instead of scaling the complete head.
    const shrink=band(.001,.044,growth)*.148
    v.x-=shrink*(v.x-.106)
    v.y-=shrink*(v.y+.005)
    v.z*=1-shrink
   }
  }
  // The source atlases include the neck down to the garment opening.
  // Overlap its lower ring with the new collar, leaving the jaw and
  // longer hair behind the neck alone. Distances are in bind-pose metres.
  if(a.swapped||a.street){
   const low=1-band(-.088,-.039,y)
   if(a.street||a.base==='striker'||a.base==='red'){
    const drop=a.outfit==='grey'?.041:a.outfit==='striker'&&!a.street?.013:.026
    v.x-=drop*low
    v.y+=.006*low
    v.z*=1+.13*low
   }else if(a.base==='suit'||a.base==='coat'){
    const throat=(1-band(-.05,.005,y))*(1-band(.057,.08,edge))
    v.x-=throat*(a.base==='suit'?.036:.019)
    v.z*=1+throat*.163
    v.y+=throat*.009
   }else if(a.base==='blue'&&a.outfit==='rose'){
    const bib=low*band(.012,.08,z)
    v.x-=.023*bib
    v.y+=.012*bib
   }
   // Fill the side seams where a round neck opens wider at the
   // shoulders. Keep the ends of the keeper's locks outside this band.
   if(a.outfit==='denim'||a.outfit==='striker'){
    const seam=(1-band(-.065,-.015,y))*band(.025,.053,edge)*(1-band(.084,.095,edge))*band(-.065,-.025,z)
    v.x-=seam*.016
    v.z*=1+seam*(a.outfit==='denim'?.29:.14)
   }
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
 uniform vec4 complexion;
 uniform vec3 hairDye;
 uniform float heat;
 float speck(vec2 p){
  vec3 r=fract(vec3(p.xyx)*vec3(.1371,.11369,.14413));
  r+=dot(r,r.yzx+19.19);
  return fract((r.x+r.y)*r.z);
 }
 float curveMask(vec2 p){return exp(-dot(p,p));}
 vec3 featuresAt(vec3 colour){
  vec3 uv=facePoint.xyz*1000.;
  float distanceFade=1.-smoothstep(1.1,4.8,length(vViewPosition));
  float x=abs(uv.x),y=uv.y,z=uv.z;
  vec3 c=colour*faceTone;
  if(facePoint.w>.55){
   // The eyeball has its own skinned patch. Keep iris, limbus and
   // pupil concentric when the eyes rotate under the lids.
   vec2 p=vec2(x-33.02,y-112.9);
   float d=length(p)*(.958+.041*features.z);
   float spoke=speck(vec2(floor(atan(p.y,p.x)*59.),floor(d*.59)));
   float ring=smoothstep(2.14,2.69,d)*(1.-smoothstep(4.73,5.71,d));
   vec3 ink=irisInk*(.51+.54*spoke+.13*sin(d*4.1))*(1.-.32*smoothstep(.2,4.,p.y));
   ink+=vec3(.046,.022,.006)*curveMask(vec2((d-2.91)/.74,0.));
   vec3 eye=mix(vec3(.008,.006,.005),ink,ring);
   vec3 white=vec3(.415,.374,.349)*(.94-.46*smoothstep(6.4,14.,d));
   eye=mix(eye,white,smoothstep(5.63,6.41,d));
   eye*=1.-.61*smoothstep(-.85,4.23,p.y);
   vec2 highlight=p-vec2(sign(uv.x)*1.56,1.56);
   eye+=vec3(.46,.51,.58)*curveMask(highlight/vec2(.88,.46));
   eye+=vec3(.21,.23,.28)*curveMask((p+vec2(sign(uv.x)*2.,-1.29))/.41);
   c=mix(colour,eye,.59+.41*distanceFade);
  }else{
  float underCut=clamp(-facePoint.w,0.,1.);
  float grain=speck(floor(uv.xy*1.47+uv.z*.47));
  if(underCut>0.){
   float roots=speck(floor(vec2(uv.x*1.39+y*.49+z*.38,y*.35)));
   float growth=smoothstep(.139,.96,underCut+(.13*grain+.28*roots-.205)*distanceFade*min(1.,underCut*4.));
   float root=dot(colour,vec3(.30,.56,.14));
   float strand=(.91+.34*(grain-.5)*distanceFade)*clamp(.42+root*4.,.57,1.48);
   c=mix(c,hairInk*strand+.097*colour,growth*.935);
  }
  if(z>=8.&&y<=185.){
  float cheek=curveMask(vec2((x-45.)/20.,(y-84.)/15.));
  float nostril=curveMask(vec2((x-8.4)/5.8,(y-72.)/3.1))*smoothstep(100.,114.,z);
  float lips=curveMask(vec2(x/24.,(y-44.)/6.6))*smoothstep(95.,106.,z);
  float socket=curveMask(vec2((x-33.)/24.,(y-112.)/11.));
  float arch=128.+features.y*2.1-(.012+.006*features.z)*(x-38.)*(x-38.)-.33*max(0.,x-46.);
  float brow=curveMask(vec2((x-34.)/(19.+2.*features.z),(y-arch)/(4.+features.z-.042*(x-34.))));
  float face=smoothstep(31.,76.,z);
  float pores=(grain-.5)*.122*distanceFade;
  float fold=curveMask(vec2((x-34.)/15.,(y-101.-.018*(x-34.)*(x-34.))/1.76));
  float crease=curveMask(vec2((x-17.-.39*(70.-y))/2.,(y-59.)/12.));
  float blush=.7*cheek+.33*curveMask(vec2(x/23.,(y-81.)/15.));
  float philtrum=curveMask(vec2(x/3.4,(y-57.)/6.4));
  float laughLine=curveMask(vec2((x-27.)/3.7,(y-43.)/4.));
  vec3 tint=vec3(.106,-.047,-.031)*(cheek+heat*blush)+vec3(.101,-.11,-.07)*lips;
  c*=1.+face*(tint+pores-.28*nostril-.073*socket-.18*fold-.11*crease-.064*philtrum-.19*laughLine);
  if(complexion.x>0. && distanceFade>0.){
   vec2 cells=uv.xy*.31+complexion.y;
   vec2 cell=floor(cells);
   vec2 offset=vec2(speck(cell),speck(cell+21.))*.64+.18;
   float freckle=curveMask((fract(cells)-offset)*5.8)*step(.64,speck(cell-8.));
   c*=1.-.63*freckle*blush*complexion.x*face*distanceFade;
  }
  c*=1.+face*lips*vec3(.07,-.15,-.11)*complexion.z;
  float browHair=.77+distanceFade*.42*speck(floor(vec2(x-y*.51,y*.343)));
  c=mix(c,hairInk*.53+.027*c,clamp(face*brow*browHair*.91,0.,1.));
  if(features.x>.02){
   float sides=smoothstep(29.,65.,x);
   float jaw=1.-smoothstep(19.+39.*sides,35.+48.*sides,y);
   float moustache=curveMask(vec2((x-10.)/15.,(y-55.+.006*x*x)/4.65));
   float chin=curveMask(vec2(x/10.,(y-29.)/5.7));
   if(features.w>1.5){
    jaw=0.;chin=0.;
    moustache=curveMask(vec2((x-11.)/19.,(y-57.+.011*x*x)/6.1));
   }else if(features.w>.5){
    jaw*=1.-smoothstep(13.,28.,x);
    chin=max(chin,.88*curveMask(vec2(x/17.,(y-16.)/14.)));
   }
   float hair=features.x*max(max(jaw,moustache),chin*.82)*smoothstep(12.,64.,z);
   hair*=smoothstep(-31.,-4.,y)*(1.-lips);
   float stubble=speck(floor(vec2(x*1.73+y*.32,y*.78)+.44*z));
   float fibre=1.+(stubble-.5)*.37*distanceFade;
   c=mix(c,hairInk*.69+c*.105,clamp(hair*fibre,0.,.94));
  }
  }
  if(complexion.w>2.5){
   // The cloth on this head is a white wrap. Its neutral highlights
   // separate it from the underlying skin and painted eyelashes.
   float weave=smoothstep(.56,.86,colour.b/max(.001,colour.r));
   c=mix(c,colour*hairDye,weave*smoothstep(.03,.24,colour.b));
  }else if(complexion.w>1.5){
   // Blond hair shares the face atlas. The ponytail occupies a separate
   // UV island. Use the hairline instead of a lightness threshold.
   float edge=abs(vMapUv.x-.5);
   float top=.126+.069*smoothstep(.018,.155,edge)+.124*smoothstep(.15,.207,edge)+.122*smoothstep(.28,.455,edge);
   float cap=1.-smoothstep(top-.018,top+.017,vMapUv.y);
   float tail=step(.57,vMapUv.y)*step(.48,vMapUv.x)*step(z,-80.);
   c=mix(c,colour*hairDye,max(cap,tail));
  }else if(complexion.w>0.){
   // The hair cards and solid cap share a colour. Keep brows, lashes,
   // ears and the front of the neck out of the tint.
   float side=smoothstep(52.,84.,x)*smoothstep(76.,106.,y);
   float back=1.-smoothstep(-43.,24.,z);
   float line=148.-.006*x*x;
   float crown=smoothstep(line-7.,line+10.,y);
   float mask=max(back,max(side,crown));
   float dark=1.-smoothstep(.06,.20,colour.r);
   float weight=mask*dark;
   c=mix(c,colour*hairDye,weight);
  }
  }
  return c;
 }`
const dyeTones={
 auburn:[1.84,.42,.24],espresso:[.54,.47,.44],teal:[.075,.275,.32],rust:[.52,.122,.052],
 copper:[2.58,1.02,.57],chestnut:[1.85,1.02,.71],plum:[1.48,.63,1.03]
}
function dyeMultiplier(a){
 const ink=new T.Vector3(...(dyeTones[a.dye]||[1,1,1]))
 if(a.dye&&a.base==='rose')ink.multiplyScalar(.21)
 return ink
}

export function portrait(mesh,head,bones,a,npc,heat){
 sculpt(mesh,head,bones,a)
 const m=mesh.material=mesh.material.clone()
 const dye=dyeMultiplier(a)
 if(mesh.material.name.endsWith('_opacity')){
  m.alphaTest=.32;m.alphaToCoverage=true;m.roughness=.94
  m.customProgramCacheKey=()=>'fineHair'
  m.onBeforeCompile=s=>{
   s.uniforms.hairDye={value:dye}
   s.vertexShader='attribute vec4 portrait; varying float strand;\n'+s.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\nstrand=step(.024,abs(portrait.y-.111)+max(0.,abs(portrait.x)-.052));')
   s.fragmentShader='varying float strand; uniform vec3 hairDye;\n'+s.fragmentShader
    .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),hairDye,strand);')
    .replace('#include <lights_physical_fragment>',
    '#include <lights_physical_fragment>\nmaterial.specularColor*=.27;')
  }
  return preserveDetail(m)
 }
 const skin=npc?0xffffff:[0xfffbf7,0xfce6d7,0xe2bca6,0xbc9079][a.skin]
 const natural=['coat','denim','keeper'].includes(a.base)
 const tone=new T.Color(natural?0xffffff:skin)
 if(!npc)tone.multiplyScalar(1+.038*a.cheek)
 if(!npc&&!a.hero)tone.multiply(new T.Color(1+.067*a.warmth,1+.124*a.warmth,1+.152*a.warmth))
 if(npc)tone.multiply(new T.Color(1+.11*a.warmth,1+.18*a.warmth,1+.22*a.warmth))
 m.roughness=.735
 m.normalScale.multiplyScalar(.82)
 m.customProgramCacheKey=()=>'portrait'
 m.onBeforeCompile=shader=>{
  shader.uniforms.faceTone={value:tone}
  shader.uniforms.heat=heat
  shader.uniforms.irisInk={value:new T.Color(a.iris)}
  shader.uniforms.hairInk={value:new T.Color(hairTones[a.hair])}
  shader.uniforms.features={value:new T.Vector4(a.beard,a.brow,a.span,a.style==='moustache'?2:a.style==='goatee'?1:0)}
  shader.uniforms.complexion={value:new T.Vector4(a.speckles,a.seed%31,a.tilt,!a.dye?0:a.base==='rose'?2:1)}
  shader.uniforms.hairDye={value:dye}
  shader.vertexShader='attribute vec4 portrait; varying vec4 facePoint;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nfacePoint=portrait;')
  shader.fragmentShader=shader.fragmentShader.replace('void main() {',portraitShader+'\nvoid main() {')
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=featuresAt(diffuseColor.rgb);')
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    float eyeSurface=step(.55,facePoint.w);
    float rootMask=max(-facePoint.w,1.-smoothstep(.009,.052,diffuseColor.r));
    roughnessFactor=mix(clamp(roughnessFactor,.53,.88),.83,rootMask);
    float skin=(1.-eyeSurface)*(1.-rootMask);
    float sheen=0.;
    if(skin>.1 && length(vViewPosition)<5. && facePoint.z>.02){
     vec3 mm=facePoint.xyz*1000.;
     float brow=curveMask(vec2(mm.x/57.,(mm.y-151.)/16.));
     float nose=curveMask(vec2(mm.x/14.,(mm.y-91.)/24.));
     float cheekbone=curveMask(vec2((abs(mm.x)-47.)/20.,(mm.y-91.)/17.));
     float lip=curveMask(vec2(mm.x/21.,(mm.y-41.)/5.35));
     float pores=speck(floor(mm.xy*.734+mm.z*.273));
     float oil=.55*brow+.77*nose+.52*cheekbone+.85*lip;
     sheen=clamp(oil*(.57+.46*heat)+.29*heat,0.,1.);
     sheen*=skin*smoothstep(20.,65.,mm.z)*(1.-smoothstep(2.,5.,length(vViewPosition)));
     roughnessFactor=clamp(roughnessFactor-sheen*(.229+.103*pores),.36,.91);
    }
    roughnessFactor=mix(roughnessFactor,.22,eyeSurface);
   `)
   .replace('#include <lights_physical_fragment>',`
    #include <lights_physical_fragment>
    material.specularColor*=mix(.68-.48*rootMask+.24*sheen,.59,eyeSurface);
   `)
   .replace('#include <opaque_fragment>',`
    float rim=1.-max(0.,dot(normal,normalize(vViewPosition)));
    outgoingLight+=diffuseColor.rgb*(vec3(.101,.075,.059)+vec3(.18,.088,.048)*rim*rim)*skin;
    #include <opaque_fragment>
   `)
 }
 return preserveDetail(m)
}

export {hairMesh} from './groom.js'
