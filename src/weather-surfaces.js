import * as T from 'three'

// Uniforms are shared by all batches in the current scene, even when the
// material has been cloned. Changing the weather does not rebuild shaders.
const shelter={value:null},windOffset={value:0}
const outside={value:new T.Vector4()}
const air={value:new T.Vector4()},water={value:new T.Vector4()}
export {water as surfaceWeather,air,windOffset}
export function setAtmosphere(v,climate,indoors,roof,glass=-5){
 outside.value.set(climate.wet,climate.cover,glass,+indoors)
 shelter.value=roof
 windOffset.value=climate.windOffset
 air.value.set(climate.age,v.gust,v.fall,v.cold)
 water.value.set(indoors?0:climate.wet,indoors?0:climate.cover,v.rain,v.daylight)
}
export function exposedSurface(m,kind,quality){
 if(!['stone','plaza','road','lawn','tiles','highland','scree','escarpment','kelp','brushed','trail','loam','fieldstone','setts','driftwood','oxide','promenade','tesserae','quay'].includes(kind))return
 const compile=m.onBeforeCompile
 const reflective=['stone','plaza','road','brushed','setts','fieldstone','driftwood','oxide','promenade','tesserae','quay'].includes(kind)
 const terrain=['lawn','trail','loam','highland'].includes(kind)
 const response=kind==='road'?.62:kind==='tiles'?.94:kind==='lawn'?1:.86
 m.onBeforeCompile=shader=>{
  compile(shader)
  shader.uniforms.shelter=shelter;shader.uniforms.outerSky=outside
  shader.uniforms.substrate={value:terrain?2:kind==='road'?1:0}
  shader.uniforms.intertidal={value:['scree','escarpment','kelp'].includes(kind)?1:0}
  shader.uniforms.air=air;shader.uniforms.weather=water;shader.uniforms.catchment={value:response};shader.uniforms.reflection={value:reflective&&quality?1:0}
  shader.vertexShader='varying vec3 worldPoint; varying float facing;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   mat4 surfaceModel=modelMatrix;
   #ifdef USE_INSTANCING
    surfaceModel*=instanceMatrix;
   #endif
   worldPoint=(surfaceModel*vec4(transformed,1.)).xyz;
   facing=dot(normalize(mat3(surfaceModel)*normal),vec3(0.,1.,0.));
  `)
  shader.fragmentShader=`
   uniform vec4 weather,air,outerSky;
   uniform sampler2D shelter;
   uniform float catchment,reflection,substrate,intertidal;
   float patches(vec2 p){
     vec2 uv=fract(p);
     vec3 a=fract(dot(floor(p),vec2(.1031,.6731))+vec3(0.,.1031,.6731));
     vec4 n=fract(vec4(a.x,a.y,a.z,fract(a.y+.6731))*vec4(53.3417));
     uv=uv*uv*(3.-2.*uv);
     return mix(mix(n.x,n.y,uv.x),mix(n.z,n.w,uv.x),uv.y);
   }
   varying vec3 worldPoint;
   varying float facing;
  `+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float outdoor=smoothstep(.44,.93,facing);
   vec2 ground=worldPoint.xz;
   // A second, rotated footprint breaks up repeated paving and terrain
   // tiles. World coordinates keep it continuous across separate lots.
   vec2 broadUV=mat2(.041,.067,-.067,.041)*ground;
   float stain=texture2D(map,broadUV).g;
   float tide=patches(broadUV*1.37+1.6)-.5;
   float dirt=patches(ground*.82)-.5;
   float tone=clamp((stain-.23)*.42,-.079,.126);
   if(substrate>1.5){
     // Two scales of actual ground detail, with changes in chlorophyll
     // and worn patches spread continuously across parcel boundaries.
     vec2 tilt=mat2(.107,.162,.162,-.107)*ground;
     vec3 trace=texture2D(map,tilt+vec2(.47,.13)).rgb;
     diffuseColor.rgb=mix(diffuseColor.rgb,trace*diffuseColor.rgb/max(.052,stain),.153*outdoor);
     tone+=tide*.49+dirt*.144;
     diffuseColor.rgb*=1.+vec3(.277,.063,-.075)*tide*outdoor;
   }else{
     tone+=tide*.221+dirt*.061;
     if(substrate>.5)tone+=tide*.128+dirt*.121;
   }
   diffuseColor.rgb*=1.+outdoor*tone;
   float intertidalWet=0.;
   if(intertidal>.5&&worldPoint.y<.42){
    // Capillary moisture reaches above the changing line of spray.
    // Lichen collects on sheltered facets, salt on the exposed ledges.
    float grain=patches(ground*11.74+vec2(worldPoint.y*13.46,2.19))-.5;
    float rim=worldPoint.y+.13*dirt+.24*tide+.077*grain;
    float weed=(1.-smoothstep(-.419,-.061,rim))*(.741+.516*grain);
    float salt=1.-smoothstep(.009,.069,abs(rim+.075));
    float surface=-.36+.044*sin(2.847*air.x-ground.x*.94+ground.y*1.236);
    intertidalWet=1.-smoothstep(surface-.06,surface+.235,rim);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.236,.531,.288),weed);
    diffuseColor.rgb*=1.-.378*intertidalWet;
    diffuseColor.rgb+=vec3(.067,.068,.054)*salt*(1.+grain);
   }
   // AWNING AND GROUND FINISH
   // A dry floor indoors and wet pavement visible through the same window.
   vec2 climate=mix(weather.xy,outerSky.xy,outerSky.w*step(ground.y,outerSky.z-.093));
   float wet=climate.x*outdoor;
   float snow=climate.y*outdoor;
   float puddle=.0,flake=.0;
   if(wet+snow>.005){
    // The precipitation pass and the wet ground share roof footprints.
    // Only ground under an eave is sheltered. Roof tiles stay exposed.
    float roof=texture2D(shelter,(ground+192.)/vec2(720.,384.)).r*15.94;
    float openSky=1.-smoothstep(.17,3.15,roof)*(1.-smoothstep(1.56,2.93,worldPoint.y));
    wet*=openSky;
    snow*=openSky;
    float grain=texture2D(map,ground*.46).r;
    float waves=.48+.21*sin(ground.x*.72+sin(ground.y))+.14*sin(ground.y*1.31+ground.x*.56)+.31*(grain-stain)+.16*dirt+.22*tide;
    // WATER RETENTION
    puddle=wet*smoothstep(.45,.81,waves);
    flake=smoothstep(.025,.34,snow*catchment-(.38*waves+.135*grain));
    diffuseColor.rgb*=1.-(.26+.14*max(substrate-1.,0.))*wet;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.84,.92)*(.93+stain*.16),flake);
    diffuseColor.rgb+=vec3(.075,.119,.151)*puddle*(.2+.8*weather.w)*(1.-reflection*.68);
   }
  `)
  if(quality)shader.fragmentShader=shader.fragmentShader.replace('#include <metalnessmap_fragment>',`
   #include <metalnessmap_fragment>
   roughnessFactor=mix(mix(roughnessFactor,max(.155,roughnessFactor*.64-.42*puddle),wet),.92,flake);
   roughnessFactor+=outdoor*(dirt*.074+tide*.041)*(1.-flake);
   roughnessFactor=mix(roughnessFactor,max(.183,roughnessFactor*.329),intertidalWet);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=normalize(mix(normal,nonPerturbedNormal,.79*puddle));
  `).replace('#include <opaque_fragment>',`
   #include <opaque_fragment>
   // These materials are opaque. The post pass reads only this coverage.
   float skin=clamp(.18*wet+.95*puddle,0.,1.)*(1.-flake);
   gl_FragColor.a=1.-reflection*skin;
  `)
 }
}

// Use one displacement and silhouette in both the colour and depth
// passes. A gust changes amplitude, not the phase of the whole crown.
const leafMotion=`
 #include <begin_vertex>
 bladeUV=uv;
 vec3 place=modelMatrix[3].xyz;
 #ifdef USE_INSTANCING
  place=(modelMatrix*instanceMatrix[3]).xyz;
 #endif
 float onSill=outerSky.w*step(outerSky.z-.069,place.z);
 float seed=place.x*.47+place.z*.7;
 float t=air.x*1.034+windOffset*.883+seed;
 float wave=sin(t+position.y*.91)+.44*sin(t*2.9+position.z*2.);
 float sway=.014+.071*smoothstep(.4,5.8,position.y);
 float flutter=.028*bladeUV.y*sin(position.x*6.33+position.z*9.4+t*4.14);
 vec3 drift=vec3(sway*air.y*(wave+1.24)+flutter*(.34+air.y),
                 .62*flutter*air.y,sway*air.y*.54*sin(position.x+t*1.7));
 transformed+=drift*(1.-.973*onSill);
`
const leafOutline=`
 float side=abs(bladeUV.x-.502);
 float pixel=max(.0001,fwidth(bladeUV.x));
 float detail=1.-smoothstep(.013,.15,pixel);
 float frond=(bladeUV.y-side*.32)*4.3;
 float leaf=abs(fract(frond)-.5)+.47*side;
 float gaps=smoothstep(.39,.55,leaf)*smoothstep(.03,.094,side);
 if(gaps*detail>.55&&bladeUV.y>.001)discard;
`
function canopy(shader,colour){
 shader.uniforms.air=air;shader.uniforms.weather=water;shader.uniforms.outerSky=outside
 shader.uniforms.windOffset=windOffset
 shader.vertexShader='varying vec2 bladeUV;uniform float windOffset;uniform vec4 air,weather,outerSky;\n'+
  shader.vertexShader.replace('#include <begin_vertex>',leafMotion+(!colour?'':`
   float hue=.5+.5*sin(seed*7.2+position.y+position.z*.31);
   vec3 autumn=vec3(.49,.066,.009)+vec3(.37,.29,.016)*hue;
   vColor.rgb=mix(vColor.rgb,autumn*clamp(vColor.g*4.,.135,1.),air.z*.9*(1.-onSill));
   vColor.rgb=mix(vColor.rgb,vColor.rgb*vec3(.78,.74,.65),air.w*(1.-onSill));
   float frost=smoothstep(.18,.91,abs(normal.y)+.21*hue);
   vColor.rgb=mix(vColor.rgb,vec3(.69,.79,.87)*(.88+.12*hue),outerSky.y*frost*.88*(1.-onSill));
   vColor.rgb*=1.-.162*outerSky.x*(1.-onSill);
  `))
 shader.fragmentShader='varying vec2 bladeUV;\n'+shader.fragmentShader
 if(!colour){
  shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',leafOutline+'\n #include <alphatest_fragment>')
  return
 }
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',leafOutline+`
   #include <color_fragment>
   float rib=abs(fract((bladeUV.y-side*.43)*7.+.5)-.5);
   float vein=1.-smoothstep(.008,.023+pixel,side);
   float branch=1.-smoothstep(.018,.065+pixel*4.,rib);
   diffuseColor.rgb*=1.+detail*(.09*sin(frond*6.283)-.21*side);
   diffuseColor.rgb*=1.+detail*(vein*.35+branch*.126-.16*side)*step(.002,bladeUV.y);
  `).replace('#include <opaque_fragment>',`
   #if NUM_DIR_LIGHTS > 0
    // Thin foliage transmits green-gold light when backlit.
    vec3 lightDir=directionalLights[0].direction;
    float reverse=max(.0,-dot(lightDir,normal));
    float foil=pow(max(.0,-dot(normalize(vViewPosition),lightDir)),3.);
    float power=clamp(directionalLights[0].color.r*.249,.0,1.);
    float rim=(.054+.318*reverse)*(.56+foil*1.62);
    outgoingLight+=vec3(1.15,1.,.48)*diffuseColor.rgb*power*rim;
   #endif
   #include <opaque_fragment>
  `)
}
export function foliageWeather(m){
 m.onBeforeCompile=s=>canopy(s,true)
 m.customProgramCacheKey=()=>'canopy'
 return m
}
export function leafShadows(scene){
 const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 m.customProgramCacheKey=()=>'canopy-shadow'
 m.onBeforeCompile=s=>canopy(s,false)
 scene.traverse(o=>{
  if(o.isMesh&&o.castShadow&&o.geometry.userData.leaves)o.customDepthMaterial=m
 })
 return m
}
