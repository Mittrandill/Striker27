import {finish,quality} from './engine.js'

// On a steep face the grass UVs run almost parallel to a contour. Project
// the rock from the side instead, with horizontal strata and a small dip
// across the channel. Blur the material boundary with the stone itself.
const strata=`
 vec3 axis=normalize(hillAxis);
 vec2 bed=vec2(worldPoint.x+.413*worldPoint.z,worldPoint.y-.093*worldPoint.x+.164*worldPoint.z);
 vec2 flank=vec2(worldPoint.z-.387*worldPoint.x,worldPoint.y+.164*worldPoint.z-.093*worldPoint.x);
 float side=smoothstep(.342,.828,abs(axis.x));
 vec2 slab=bed*vec2(.116,.148),cliff=flank*vec2(.116,.148);
 vec3 face=mix(texture2D(exposed,slab).rgb,texture2D(exposed,cliff).rgb,side);
 float pale=dot(face,vec3(.27,.62,.11));
 vec2 bank=mat2(.155,-.071,.071,.155)*ground;
 vec3 shingle=texture2D(pebble,bank+vec2(.095,-.076)*worldPoint.y).rgb;
 float cuts=.36*(pale-.135)+.21*(shingle.r-.12)+.078*dirt+.084*tide;
 float line=worldPoint.y+.742*cuts+.14*tide;
 float cliffWeight=1.-smoothstep(.527,.899,axis.y+cuts);
 float toe=1.-smoothstep(.109,1.316,line-.42*tide);
 float surf=1.-smoothstep(-.348,-.031,line);
 #ifdef OLIVE_GROVE
  toe*=.193;
  surf=0.;
 #endif
 float peat=(1.-smoothstep(-.23,.16,line))*smoothstep(-.41,-.307,line);
 vec3 rock=mix(vec3(pale),face*vec3(.684,1.15,1.677),.456)*vec3(1.14,1.137,1.129);
 float ambient=min(1.,dot(vColor.rgb,vec3(.372,.878,.32)));
 rock*=ambient*(1.13+.191*tide+.263*dirt);
 shingle*=ambient*vec3(1.61,1.754,1.69);
 vec3 moss=mix(vec3(.562,.778,.46),vec3(.96,.88,.553),smoothstep(-.231,.31,tide+.342*dirt));
 float herb=smoothstep(.478,.953,axis.y+cuts);
 diffuseColor.rgb*=mix(vec3(1.),moss*vec3(1.026,1.183,1.046),herb*.656);
 diffuseColor.rgb=mix(diffuseColor.rgb,shingle,.62*toe);
 diffuseColor.rgb=mix(diffuseColor.rgb,rock,max(cliffWeight,toe*.431));
 diffuseColor.rgb*=1.-.48*surf;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.271,.579,.314),peat);
 #ifndef OLIVE_GROVE
  diffuseColor.rgb+=vec3(.093,.094,.082)*(1.-smoothstep(.016,.068,abs(line+.031)));
 #endif
`
const faceNormal=`
 vec3 aNormal=texture2D(scars,slab).xyz*2.-1.;
 vec3 bNormal=texture2D(scars,cliff).xyz*2.-1.;
 vec3 aSide=getTangentFrame(-vViewPosition,nonPerturbedNormal,slab)*aNormal;
 vec3 bSide=getTangentFrame(-vViewPosition,nonPerturbedNormal,cliff)*bNormal;
 normal=normalize(mix(normal,normalize(mix(aSide,bSide,side)),cliffWeight*(1.-.734*flake)));
 roughnessFactor=mix(roughnessFactor,.21,.79*surf);
`

export function hillFinish(inland=false){
 const base=finish('highland'),m=base.clone()
 const wall=finish('escarpment'),stones=finish('scree')
 m.vertexColors=true
 if(inland)m.defines={...m.defines,OLIVE_GROVE:1}
 m.customProgramCacheKey=()=>base.customProgramCacheKey()+(inland?'-grove':'-hills')
 m.onBeforeCompile=function(s,renderer){
  base.onBeforeCompile(s,renderer)
  s.uniforms.exposed={value:wall.map}
  s.uniforms.pebble={value:stones.map}
  s.vertexShader='varying vec3 hillAxis;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   hillAxis=mat3(modelMatrix)*normal;
  `)
  s.fragmentShader='varying vec3 hillAxis; uniform sampler2D exposed,pebble;\n'+s.fragmentShader
   .replace('// AWNING AND GROUND FINISH',strata)
  if(quality){
   s.uniforms.scars={value:wall.normalMap}
   s.fragmentShader='uniform sampler2D scars;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',
    '#include <normal_fragment_maps>\n'+faceNormal)
  }
 }
 return m
}
