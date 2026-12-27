import {T,mesh,scene,finish,quality} from './engine.js'
import {farmGroundMap} from './farm-ground-map.js'

const fields=`
  uniform sampler2D fieldMap,dirtPaint,stonePaint,earthPaint;
  uniform vec4 fieldArea;
  #ifdef USE_NORMALMAP
   uniform sampler2D dirtBumps,stoneBumps,earthBumps;
  #endif
`
const paint=`
  // Perturb the distance field at two scales. A narrow scuffed shoulder
  // gives way to isolated islands of clover and occasional loose rock.
  vec2 farmUV=(ground-fieldArea.xy)/fieldArea.zw;
  vec2 soilUV=ground*vec2(.267,-.267);
  vec2 setUV=ground*vec2(.323,-.323);
  vec2 rootsUV=ground*vec2(.42,-.42);
  vec2 curl=vec2(dirt,patches(ground*1.23+83.15)-.5);
  vec2 wriggle=curl*.392+.319*vec2(tide,patches(ground*.37)-.5);
  vec4 mask=texture2D(fieldMap,farmUV+wriggle/fieldArea.zw);
  mask*=step(.0,farmUV.y)*step(farmUV.y,1.);
  vec2 wornUV=mat2(.637,.417,-.417,.637)*soilUV+vec2(.371,.882);
  float detailMix=smoothstep(-.46,.46,dirt*.37+tide);
  vec3 grit=mix(texture2D(dirtPaint,soilUV).rgb,texture2D(dirtPaint,wornUV).rgb,detailMix);
  vec3 setts=texture2D(stonePaint,setUV).rgb;
  vec3 humus=texture2D(earthPaint,rootsUV).rgb;
  float grass=patches(ground*.154+4.55);
  float detailMask=clamp((grit.g-.227)*1.17,-.262,.259);
  float broken=dirt*.414+tide*.136+detailMask;
  float path=smoothstep(.122,.843,mask.r+broken*(1.-abs(mask.r*2.-1.)));
  float cobble=smoothstep(.22,.85,mask.g+broken*.37);
  float mulch=smoothstep(.135,.79,mask.b+broken*.406);
  float rut=smoothstep(.114,.889,mask.a);
  vec3 pasture=diffuseColor.rgb*mix(vec3(.69,1.06,1.),vec3(1.02,1.134,.918),grass);
  vec3 earth=grit*vec3(.86,.693,.532)*(1.+.194*tide+.117*dirt);
  vec3 rocks=setts*vec3(.958,.877,.766);
  vec3 roots=humus*vec3(.79,.624,.52);
  vec3 field=mix(pasture,roots,mulch);
  field=mix(field,earth,path);
  field=mix(field,rocks,cobble);
  field*=1.-rut*(.279+.07*dirt)*(1.-.81*cobble);
  diffuseColor.rgb=field;
`
const bumps=`
 #ifdef USE_NORMALMAP
   vec3 groundN=texture2D(normalMap,vNormalMapUv).xyz;
   groundN=mix(groundN,texture2D(earthBumps,rootsUV).xyz,mulch);
   vec3 newN=texture2D(dirtBumps,wornUV).xyz;
   newN.xy=mat2(.837,-.548,.548,.837)*(newN.xy-.5)+.5;
   groundN=mix(groundN,mix(texture2D(dirtBumps,soilUV).xyz,newN,detailMix),path);
   groundN=mix(groundN,texture2D(stoneBumps,setUV).xyz,cobble);
   groundN=groundN*2.-1.;
   groundN.xy*=vec2(.864+.29*cobble);
   normal=normalize(tbn*groundN);
 #endif
`

export function soilMaterial(grounds,base=finish('lawn','#c5d693',35,28)){
 const m=base
 const grime=finish('trail'),stone=finish('fieldstone'),loam=finish('loam')
 const {data,w,h,xmin,zmin,span,depth}=grounds
 const atlas=new T.DataTexture(data,w,h,T.RGBAFormat)
 atlas.magFilter=T.LinearFilter;atlas.minFilter=T.LinearMipmapLinearFilter
 atlas.generateMipmaps=true;atlas.needsUpdate=true;atlas.name='Rural tracks'
 m.addEventListener('dispose',()=>atlas.dispose())
 const compile=m.onBeforeCompile
 m.customProgramCacheKey=()=>'sun-farm-'+quality
 m.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer)
  Object.assign(shader.uniforms,{
   fieldMap:{value:atlas},fieldArea:{value:new T.Vector4(xmin,zmin,span,depth)},
   dirtPaint:{value:grime.map},stonePaint:{value:stone.map},earthPaint:{value:loam.map},
   dirtBumps:{value:grime.normalMap},stoneBumps:{value:stone.normalMap},earthBumps:{value:loam.normalMap}
  })
  shader.fragmentShader=fields+shader.fragmentShader
   .replace('// AWNING AND GROUND FINISH',paint)
   .replace('// WATER RETENTION','waves+=.21*rut-.08*mulch;')
   .replace('#include <normal_fragment_maps>',bumps)
   .replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     roughnessFactor=mix(roughnessFactor,.826,cobble);
   `)
 }
 return m
}

// A continuous surface replaces eleven intersecting floor meshes. Retain
// the low verge at the public road and the original level at the pens.
export function farmSoil(parent){
 const surface=farmGroundMap(quality)
 const g=new T.PlaneGeometry(135,108,90,72).rotateX(-Math.PI/2)
 const pos=g.getAttribute('position')
 for(let i=0;i<pos.count;i++){
  const x=447.5+pos.getX(i),z=-83+pos.getZ(i)
  const blend=T.MathUtils.smoothstep(x,380,391)*T.MathUtils.smoothstep(-z,60,66)
  const y=-.026+.024*blend
  pos.setY(i,y)
 }
 g.computeVertexNormals()
 mesh(parent,g,soilMaterial(surface),447.5,0,-83,false)
 scene.userData.walkingFloors?.add(447.5,-.002,-99.5,135,75)
 return surface
}
