import {Color,Vector3,Vector4,DoubleSide,MeshStandardMaterial} from 'three'

const tones={brown:0x533222,brownlight:0x855239,green:0x586044,bluegreen:0x47616a,grey:0x606558,deepblue:0x37495f}

// Eye rotation lives in the material. A glance moves the iris and pupil under
// the stationary wet corneal highlight, never past the edge of the socket.
export function workshopEyes(maps,profile,eyeMap,seed){
 const m=new MeshStandardMaterial({map:maps.sclera??null,roughness:.24,name:'cast_eyes'})
 const look=m.userData.look=new Vector3()
 const opening=m.userData.opening=new Vector4()
 const tone=profile.iris?'#'+profile.iris:tones[eyeMap]??tones.brown
 const fibres=[maps.irisA,maps.irisC,maps.irisF][(profile.style?.face??seed)%3]
 m.customProgramCacheKey=()=>'s27-epic-cornea'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{look:{value:look},iris:{value:new Color(tone)},irisTex:{value:fibres},lids:{value:opening}})
  const shared='uniform vec3 look; uniform vec4 lids; varying vec3 orb; varying float side; varying vec3 sphere;\n'
  s.vertexShader=shared+'attribute vec3 pivot;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   orb=(position-pivot)*1000.;
   side=sign(pivot.x);
   sphere=normalMatrix*orb;
  `)
  s.fragmentShader=shared+'uniform vec3 iris; uniform sampler2D irisTex;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 gaze=vec2(lids.z*side,lids.w)+vec2(look.x,look.y)*12.84;
    gaze.y-=1.14;
    vec2 d=(orb.xy-gaze)/6.18;
    float radius=length(d);
    float antialias=clamp(fwidth(radius)*.7,.025,.34);
    vec3 fiber=texture2D(irisTex,vec2(.5)+vec2(d.x,-d.y)*.447).rgb;
    float pupil=1.-smoothstep(.345-antialias,.385+antialias,radius);
    float limbus=smoothstep(.79,1.017,radius);
    float details=.33+.48*fiber.g+.39*fiber.r+.25*fiber.b;
    vec3 pigment=iris*details*(1.-.37*d.y);
    pigment=mix(pigment,pigment*vec3(1.43,.95,.61),1.-smoothstep(.27,.68,radius));
    pigment*=1.-limbus*.81;
    pigment=mix(pigment,vec3(.0031,.0019,.0013),pupil);
    vec3 white=diffuseColor.rgb*.815;
    float edge=smoothstep(.99-antialias,1.04+antialias,radius);
    float splay=abs(orb.x)/14.;
    float level=(orb.y-lids.x)/lids.y;
    float upper=smoothstep(-.76,.967,level+.69*splay*splay+look.z*1.76);
    float lower=1.-smoothstep(-1.28,-.36,level-.39*splay*splay);
    float outer=smoothstep(.4,1.092,splay);
    float shade=(1.-.578*upper-.334*lower)*(1.-.414*outer);
    white*=1.-.33*outer*vec3(.46,1.,1.);
    diffuseColor.rgb=mix(pigment,white,edge)*shade;
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(mix(normal,normalize(sphere),.922));
   `)
   .replace('#include <lights_physical_fragment>',`
    #include <lights_physical_fragment>
    material.specularColor*=shade*.142;
   `)
   .replace('#include <opaque_fragment>',`
    vec3 reflection=reflect(-normalize(vViewPosition),normal);
    vec3 wet=vec3(0.);
    #if NUM_DIR_LIGHTS>0
     float spec=max(0.,dot(reflection,directionalLights[0].direction));
     wet+=min(vec3(2.),directionalLights[0].color*.87)*(.86*pow(spec,86.)+.17*pow(spec,9.));
    #endif
    float pane=clamp(dot(reflection,normalize(vec3(.31,.345,.91))),0.,1.);
    wet+=vec3(.85,.925,1.)*pow(pane,148.);
    wet+=vec3(.056,.079,.108)*smoothstep(-.27,.59,reflection.y);
    vec2 sparkle=d+vec2(.345,-.212)-reflection.xy*.29;
    vec2 soft=d-vec2(.256,.29)-reflection.xy*.26;
    float spark=1.-smoothstep(.04,.167+antialias*.35,length(sparkle));
    float ambient=.42+.58*min(1.,length(reflectedLight.indirectDiffuse)*7.);
    wet+=ambient*(vec3(1.43,1.56,1.73)*spark+vec3(.68,.78,.89)*exp(-dot(soft,soft)*71.));
    outgoingLight+=wet*max(.26,shade)*(1.-.92*look.z);
    #include <opaque_fragment>
   `)
 }
 return m
}

export function workshopTeeth(maps){
 const m=new MeshStandardMaterial({map:maps.enamel??null,name:'cast_teeth',color:0xc2bac1,roughness:.584})
 m.customProgramCacheKey=()=>'s27-epic-teeth'
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 tc=vMapUv;
   float tooth=1.-smoothstep(.38,.401,tc.y);
   float front=1.-smoothstep(.08,.337,abs(tc.x-.5));
   diffuseColor.rgb*=mix(.047,.14+.61*front,tooth);
  `).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.12;')
 }
 return m
}

export function lashMaterial(maps,p){
 const m=new MeshStandardMaterial({name:'cast_lashes',color:0x211511,roughness:.86,
  alphaMap:(p.female?maps.curl:maps.fine)??null,alphaTest:.014,side:DoubleSide,transparent:true,depthWrite:false})
 m.forceSinglePass=true
 m.customProgramCacheKey=()=>'s27-epic-lashes'
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <alphamap_fragment>',`
   #include <alphamap_fragment>
   diffuseColor.a=clamp(pow(diffuseColor.a,.655)*1.1,0.,.92);
  `).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.16;')
 }
 return m
}

export function skinFinish(m,maps,profile){
 const before=m.onBeforeCompile
 m.userData.closure={value:0}
 const trim=!!profile.clippers
 m.customProgramCacheKey=()=>trim?'s27-epic-skin-crop':'s27-epic-skin'
 m.onBeforeCompile=(s,renderer)=>{
  before.call(m,s,renderer)
  const header='varying vec2 mhAtlas;\n'
  s.vertexShader=header+'attribute vec2 mhUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmhAtlas=mhUV;')
  const effect='uniform sampler2D skinDetail, tissueZones, flushZones; uniform float closure;\n'
  s.uniforms.closure=m.userData.closure
  Object.assign(s.uniforms,{skinDetail:{value:maps.dermis},tissueZones:{value:maps.zones},flushZones:{value:maps.tint}})
  s.fragmentShader=header+effect+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 regions=texture2D(tissueZones,mhAtlas).rgb;
    vec3 cheeks=texture2D(flushZones,mhAtlas).rgb;
    float oral=1.-step(.138,vMapUv.y);
    float uEye=abs(mhAtlas.x-.5);
    float paint=smoothstep(.054,.096,uEye)*(1.-smoothstep(.14,.187,uEye));
    float lid=paint*smoothstep(.331,.361,mhAtlas.y)*(1.-smoothstep(.374,.381,mhAtlas.y));
    float lowerRim=paint*smoothstep(.38,.388,mhAtlas.y)*(1.-smoothstep(.402,.424,mhAtlas.y));
    vec3 above=texture2D(map,vMapUv-vec2(.039,0.)).rgb*diffuse;
    diffuseColor.rgb=mix(diffuseColor.rgb,above*vec3(.957,.853,.831),(.44+.37*closure)*lid+.216*lowerRim);
    diffuseColor.rgb*=1.+vec3(.052,-.068,-.03)*regions.r;
    diffuseColor.rgb*=1.+.072*cheeks.x*vec3(1.,-.73,-.52);
    diffuseColor.rgb*=1.+.027*regions.z*vec3(1.,-.28,-.24);
    diffuseColor.rgb*=1.+.06*regions.y*vec3(.15,-.78,-1.);
   `)
   .replace('#include <opaque_fragment>',`
    float inner=smoothstep(.569,.584,mhAtlas.y)*(1.-smoothstep(.589,.602,mhAtlas.y))*(1.-smoothstep(.067,.089,uEye));
    outgoingLight*=1.-inner*vec3(.67,.73,.77);
    outgoingLight=mix(outgoingLight,vec3(.018,.0032,.0037),oral);
    #include <opaque_fragment>
   `)
 }
}
