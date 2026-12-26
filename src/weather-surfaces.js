import * as T from 'three'

// Uniforms are shared by all batches in the current scene, even when the
// material has been cloned. Changing the weather does not rebuild shaders.
const air={value:new T.Vector4()},water={value:new T.Vector4()}
export {water as surfaceWeather,air}
export function setAtmosphere(v,climate,indoors){
 air.value.set(climate.age,v.gust,v.fall,v.cold)
 water.value.set(indoors?0:climate.wet,indoors?0:climate.cover,v.rain,v.daylight)
}
export function exposedSurface(m,kind,quality){
 if(!['stone','plaza','road','lawn','tiles','highland'].includes(kind))return
 const compile=m.onBeforeCompile
 const reflective=['stone','plaza','road'].includes(kind)
 const response=kind==='road'?.62:kind==='tiles'?.94:kind==='lawn'?1:.86
 m.onBeforeCompile=shader=>{
  compile(shader)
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
   uniform vec4 weather,air;
   uniform float catchment,reflection;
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
   diffuseColor.rgb*=1.+outdoor*clamp((stain-.23)*.37,-.078,.119);
   float wet=weather.x*outdoor;
   float snow=weather.y*outdoor;
   float puddle=.0,flake=.0;
   if(wet+snow>.005){
    float grain=texture2D(map,ground*.46).r;
    float waves=.48+.21*sin(ground.x*.72+sin(ground.y))+.14*sin(ground.y*1.31+ground.x*.56)+.31*(grain-stain);
    puddle=wet*smoothstep(.45,.81,waves);
    flake=smoothstep(.025,.34,snow*catchment-(.38*waves+.135*grain));
    diffuseColor.rgb*=1.-.29*wet;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.84,.92)*(.93+stain*.16),flake);
    diffuseColor.rgb+=vec3(.075,.119,.151)*puddle*(.2+.8*weather.w)*(1.-reflection*.68);
   }
  `)
  if(quality)shader.fragmentShader=shader.fragmentShader.replace('#include <metalnessmap_fragment>',`
   #include <metalnessmap_fragment>
   roughnessFactor=mix(mix(roughnessFactor,max(.155,roughnessFactor*.64-.42*puddle),wet),.92,flake);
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

export function foliageWeather(m){
 m.onBeforeCompile=shader=>{
  shader.uniforms.air=air;shader.uniforms.weather=water
  shader.vertexShader='varying vec2 bladeUV; uniform vec4 air; uniform vec4 weather;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   bladeUV=uv;
   float seed=modelMatrix[3].x*.47+modelMatrix[3].z*.7;
   float t=air.x*(1.32+air.y)+seed;
   float wave=sin(t+position.y*.91)+.44*sin(t*2.9+position.z*2.);
   float sway=.013+.056*smoothstep(.4,5.8,position.y);
   transformed.x+=sway*air.y*(wave+1.24);
   transformed.z+=sway*air.y*.54*sin(position.x+t*1.7);
   float hue=.5+.5*sin(seed*7.2+position.y+position.z*.31);
   vec3 autumn=vec3(.49,.066,.009)+vec3(.37,.29,.016)*hue;
   vColor.rgb=mix(vColor.rgb,autumn*clamp(vColor.g*4.,.135,1.),air.z*.9);
   vColor.rgb=mix(vColor.rgb,vColor.rgb*vec3(.78,.74,.65),air.w);
   // The blade sheets are double sided. Snow settles on the exposed
   // upper surfaces regardless of their winding, with green in the folds.
   float frost=smoothstep(.18,.91,abs(normal.y)+.21*hue);
   vColor.rgb=mix(vColor.rgb,vec3(.69,.79,.87)*(.88+.12*hue),weather.y*frost*.88);
  `)
  shader.fragmentShader='varying vec2 bladeUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float side=abs(bladeUV.x-.502);
   float rib=abs(fract((bladeUV.y-side*.43)*7.+.5)-.5);
   float pixel=max(.0001,fwidth(bladeUV.x));
   float vein=1.-smoothstep(.008,.023+pixel,side);
   float branch=1.-smoothstep(.018,.065+pixel*4.,rib);
   float detail=1.-smoothstep(.013,.15,pixel);
   // Divide large blades into smaller leaflets with a shared midrib.
   // Fade back to the solid silhouette before the gaps become subpixel.
   float frond=(bladeUV.y-side*.32)*4.3;
   float leaf=abs(fract(frond)-.5)+.47*side;
   float gaps=smoothstep(.39,.55,leaf)*smoothstep(.03,.094,side);
   if(gaps*detail>.55&&bladeUV.y>.001)discard;
   diffuseColor.rgb*=1.+detail*(.09*sin(frond*6.283)-.21*side);
   diffuseColor.rgb*=1.+detail*(vein*.35+branch*.126-.16*side)*step(.002,bladeUV.y);
  `)
 }
 return m
}
