import {Data3DTexture,RGFormat,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping} from 'three'

let texture
// A small tile shared across the cast, filtered *along* a lock in object
// space. Rotating the camera no longer rotates the marks in the hair.
function fibres(){
 if(texture)return texture
 const n=64,data=new Uint8Array(n*n*n*2)
 let k=119
 for(let i=0;i<data.length;i++){
  k=(Math.imul(k,1664525)+1013904223)>>>0
  data[i]=k>>>24
 }
 texture=new Data3DTexture(data,n,n,n)
 texture.format=RGFormat
 texture.name='Lock fibres'
 texture.userData.keep=true
 texture.wrapS=texture.wrapT=texture.wrapR=RepeatWrapping
 texture.minFilter=LinearMipmapLinearFilter
 texture.magFilter=LinearFilter
 texture.generateMipmaps=true
 texture.needsUpdate=true
 return texture
}

const vary='varying vec3 lockPosition,lockAxis,strandView; varying float fray,browMask; varying vec2 lockChart;\n'
// Two lobes give broad colour around the bend and a fine highlight
// across the fibres, aligned to the same field as the surface detail.
const shader=`
 uniform highp sampler3D fibreTile;
 vec2 readComb(vec3 p,vec3 flow,float lod){
  vec3 dx=flow*(.81/64.);
  vec2 tuft=textureLod(fibreTile,p,lod).rg;
  for(int i=1;i<=6;i++){
   vec3 d=float(i)*dx;
   tuft+=textureLod(fibreTile,p+d,lod).rg+textureLod(fibreTile,p-d,lod).rg;
  }
  return (tuft-vec2(6.5))*.53;
 }
 vec3 hairLight(vec3 color,vec3 light,vec3 v,vec3 n,vec3 t,float grain,vec3 pigment){
  vec3 halfVector=normalize(light+v);
  float incidence=dot(light,n);
  float forward=clamp(.25+.76*incidence,.0,1.);
  float axis=dot(t,halfVector);
  float shift=.118+.116*grain;
  float a=axis-shift,b=axis+shift*1.76;
  float broad=exp(-8.75*b*b);
  float silk=exp(-53.*a*a);
  vec3 sheen=mix(vec3(.018),sqrt(max(vec3(0.),pigment))*.146,.48);
  return color*forward*(.76+grain*.67)*(sheen*broad+vec3(.028,.026,.024)*silk);
 }
`
export function locks(m,fibreCover={value:0}){
 m.roughness=.621
 m.customProgramCacheKey=()=>'groomed-locks'
 m.onBeforeCompile=s=>{
  s.uniforms.fibreTile={value:fibres()}
  s.uniforms.fibreCover=fibreCover
  s.vertexShader=vary+'uniform float fibreCover; attribute vec4 comb;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   lockPosition=position*1000.;
   lockAxis=comb.xyz;
   lockChart=uv;
   strandView=mat3(modelViewMatrix)*comb.xyz;
   fray=1.-comb.w;
   float cameraDepth=length((modelViewMatrix*vec4(position,1.)).xyz);
   float fade=smoothstep(.91,2.47,cameraDepth);
   browMask=fibreCover*(1.-smoothstep(1.22,2.32,cameraDepth/clamp(projectionMatrix[1][1]*.5543,1.,1.54)));
   transformed-=normal*(.0084*fade*fray);
  `)
  s.fragmentShader=vary+shader+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 wp=lockPosition;
    vec3 flow=normalize(lockAxis+vec3(.0001));
    float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
    float detail=1.-smoothstep(.73,2.95,pixel);
    float broken=0.,grit=0.;
    if(detail>.001){
     float lod=clamp(log2(max(pixel*1.43,.001)),0.,2.);
     vec2 fine=readComb(wp/39.,flow,lod);
     vec2 ribbon=readComb(wp/92.,flow,0.);
     broken=detail*(.86*fine.x+.43*ribbon.x);
     grit=detail*(fine.y*.78+ribbon.y*.56);
    }
    // Along the temples the root surface is exposed between the locks.
    // Let the grain run around the skull, tapering towards its pole.
    float az=atan(wp.x,wp.z+.0001);
    float track=az*81.+sin(az*4.+wp.y*.041)*2.3+.37*sin(az*9.-wp.y*.168);
    float wisp=sin(track*12.+.78*sin(track*4.52+.22*wp.y));
    float bunch=sin(track*4.81+.87*sin(track*1.87+wp.y*.061));
    float base=detail*smoothstep(17.,72.,length(wp.xz))*(1.-step(.5,lockChart.y));
    float footprint=fwidth(track);
    float nap=.56*wisp*(1.-smoothstep(.22,.72,footprint))+.61*bunch*(1.-smoothstep(.58,1.26,footprint));
    broken=mix(broken,.21*broken+.72*nap,base);
    grit=mix(grit,.22*grit+.64*nap,base);
    float lane=lockChart.x;
    float beam=fwidth(lane);
    float textureWeight=smoothstep(.25,.94,lockChart.y)*detail;
    float twist=sin(lane*3.8+lockChart.y*3.45);
    float strand=cos(14.4*lane+1.41*twist+sin(lane*7.7));
    float flowLine=sin(lane*6.73+1.27*sin(lane*1.39+lockChart.y*4.24));
    float lineTexture=.61*strand*(1.-smoothstep(.31,.88,beam))+.38*flowLine*(1.-smoothstep(.77,1.95,beam));
    broken=mix(broken,.26*broken+lineTexture+.13*twist,textureWeight);
    grit=mix(grit,.21*grit+.61*lineTexture+.24*twist,textureWeight);
    vec3 hairAxis=normalize(strandView+vec3(.00001));
    float tone=clamp(.941+.86*broken+.16*grit,.34,1.93)+.13*fray;
    diffuseColor.rgb*=tone;
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 hairT=normalize(hairAxis-normal*dot(hairAxis,normal)+vec3(.00001));
    vec3 strandAcross=cross(normal,hairT);
    normal=normalize(normal+strandAcross*.33*grit);
   `)
   .replace('#include <lights_physical_fragment>',`
    #include <lights_physical_fragment>
    material.specularColor*=.21;
   `)
   .replace('#include <opaque_fragment>',`
    // Only expose the space between fine roots while the layer is active.
    if(-lockChart.y*browMask>.36+.134*nap+.095*sin(track*.73))discard;
    vec3 shine=vec3(0.);
    #if NUM_DIR_LIGHTS > 0
     vec3 eyeDir=normalize(vViewPosition);
     shine=hairLight(directionalLights[0].color,directionalLights[0].direction,eyeDir,normal,hairT,grit,diffuseColor.rgb);
     #if NUM_DIR_LIGHTS > 1
      shine+=hairLight(directionalLights[1].color,directionalLights[1].direction,eyeDir,normal,hairT,grit,diffuseColor.rgb);
     #endif
    #endif
    outgoingLight+=shine*min(1.,.265+1.91*sqrt(max(.0,dot(diffuseColor.rgb, vec3(.34,.56,.1)))));
    #include <opaque_fragment>
   `)
 }
}
