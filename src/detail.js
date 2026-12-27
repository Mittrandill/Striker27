import * as T from 'three'
import {microFinish} from './micro-finish.js'
import colors from '../maps/pbr/detail_color.jpg'
import relief from '../maps/pbr/detail_relief.jpg'
import {bias} from './texels.js'

// Each tile has 16 pixels of wrap padding for trilinear filtering.
// The relief atlas contains tangent X,Y and roughness in R,G,B.
const profiles={
 plaster:[0,.88,.01,1.38],timber:[1,.72,.01,1.32],concrete:[2,.88,.01,1.9],
 tread:[3,.46,.67,.78],rubber:[4,.83,.02,.62],gingham:[5,.86,0,.81],
 paintedTread:[6,.52,.21,1.03],stonework:[7,.94,0,2.42],
 enamel:[8,.38,.19,.283],paint:[8,.68,.03,.413],bronze:[9,.39,.78,.324],
 polished:[9,.243,.723,.225],canvas:[10,.86,0,.294],
 paper:[0,.76,.01,.38],suede:[4,.61,.02,.62]
}
const lookup=new Map()
for(const [id,palette] of Object.entries({
 timber:'674631 83512d 95603d 905737 8b5536 6d4228 734825 965f40 966846 68492c 7d4e31 5c3627 623c26 8c5330 96633f',
 concrete:'ebd9b4 e3d0a6 a1957f 828482 b4c0be c6c8c4 e6dbbd f4e5d1',
 bronze:'b48d4f bb8754 c6934c c39753 bfc4c7 9fa1a2 525c66 407266 c4a067 708293',
 enamel:'233437 19232a 222932 2e3838 26292b 284c43 264645 224151 36606a 183a38 2b3740',
 rubber:'11161b 12171c 0e1017 15191c',
 plaster:'b65e3f d78652 b86b49 fbe6bc f2d8b1'
}))for(const c of palette.split(' '))lookup.set('#'+c,id)
export const implicitFinish=color=>lookup.get(color)||'paint'
export function isDetail(kind){return Object.hasOwn(profiles,kind)}
export function detail(kind,tint,u,v,quality,texture){
 const [layer,r,m,size]=profiles[kind]
 const map=texture(colors,1,1,true)
 const mat=quality?new T.MeshStandardMaterial({color:tint,map,roughness:r,metalness:m,normalMap:texture(relief,1,1,false)}):
  new T.MeshLambertMaterial({color:tint,map})
 mat.userData.surface='detail'
 mat.userData.profile={layer,r,m,size,u,v}
 applyDetailShader(mat,false)
 return mat
}
export function applyDetailShader(mat,combined){
 const p=mat.userData.profile
 mat.customProgramCacheKey=()=>combined?'detailBatch':'detailSingle'
 mat.onBeforeCompile=shader=>{
  shader.uniforms.detailBias=bias
  shader.uniforms.finishSheets={value:microFinish()}
  if(!combined){
   shader.uniforms.surfaceProps={value:new T.Vector3(p.layer,p.r,p.m)}
   shader.uniforms.frequency={value:new T.Vector2(p.u/p.size,p.v/p.size)}
  }
  const decl=combined?'attribute vec3 surfaceProps;':'uniform vec3 surfaceProps; uniform vec2 frequency;'
  const single=`
   vec3 extent=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
   vec2 scale=abs(normal.y)>.7?extent.xz:abs(normal.x)>.7?extent.zy:extent.xy;
   vMapUv*=frequency*max(vec2(.08),scale);
  `
  shader.vertexShader=decl+' varying vec3 vProfile;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vProfile=surfaceProps;
   ${combined?'vProfile.x*=255.;':''}
   ${combined?'':single}
   #ifdef USE_NORMALMAP
    vNormalMapUv=vMapUv;
   #endif
  `)
  shader.fragmentShader='uniform float detailBias; uniform highp sampler2DArray finishSheets; varying vec3 vProfile;\n'+shader.fragmentShader
   .replace('#include <map_fragment>',`
    float layer=floor(vProfile.x+.5);
    vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
    float footprint=max(length(du),length(dv)),lod=exp2(detailBias);
    vec3 micro;
    float closeup;
    if(layer>=8.){
     vec4 coating=textureGrad(finishSheets,vec3(vMapUv,layer-8.),du*lod,dv*lod);
     micro=coating.rgb;
     closeup=1.-smoothstep(.067,.235,footprint);
     diffuseColor.rgb*=1.+(coating.a-.5)*closeup;
    }else{
     vec2 tile=vec2(mod(layer,4.),1.-floor(layer*.25));
     vec2 atlas=(tile+.015625+fract(vMapUv)*.96875)*vec2(.25,.5);
     closeup=1.-smoothstep(.035,.108,footprint);
     vec2 gradients=vec2(.2421875,.484375)*min(1.,.036/max(.00001,footprint));
     vec2 gx=du*gradients,gy=dv*gradients;
     vec3 pattern=textureGrad(map,atlas,gx*lod,gy*lod).rgb;
     diffuseColor.rgb*=mix(vec3(1.),max(vec3(.16),pattern*1.97-.166),closeup);
     #ifdef USE_NORMALMAP
      micro=textureGrad(normalMap,atlas,gx,gy).rgb;
     #endif
    }
   `).replace('#include <roughnessmap_fragment>',`
    float roughnessFactor=clamp(vProfile.y+(micro.b-.61)*.42*closeup,.19,.99);
   `).replace('#include <metalnessmap_fragment>','float metalnessFactor=vProfile.z;')
   .replace('#include <normal_fragment_maps>',`
    #ifdef USE_NORMALMAP
     vec2 xy=(micro.rg*2.-1.)*closeup*1.19;
     normal=normalize(tbn*vec3(xy,sqrt(max(.04,1.-dot(xy,xy)))));
    #endif
   `)
 }
}

// Preserve the original metric size and finish of each piece while merging
// different materials into a single draw, including previously flat props.
export function bakeDetail(o,g){
 const p=o.material.userData.profile
 if(!p)return
 const {u,v,size}=p,{x,y,z}=o.scale
 const shape=o.geometry,params=shape.parameters||{}
 const {uv,normal}=g.attributes
 const count=normal.count
 const data=new Uint8Array(count*3)
 const curved=shape.type==='CylinderGeometry',round=shape.type==='SphereGeometry'
 const radius=Math.max(params.radiusTop||0,params.radiusBottom||0)
 const w=(params.width||1)*x,h=(params.height||1)*y,d=(params.depth||1)*z
 for(let j=0;j<count;j++){
  let a=Math.abs(normal.getX(j))>.7?d:w,b=Math.abs(normal.getY(j))>.7?d:h
  if(curved){
   const cap=Math.abs(normal.getY(j))>.8
   a=radius*(cap?2:Math.PI*2)*x;b=cap?radius*2*z:h
  }else if(round){a=2*Math.PI*x;b=Math.PI*y}
  if(uv)uv.setXY(j,uv.getX(j)*u*Math.max(.079,a)/size,uv.getY(j)*v*Math.max(.079,b)/size)
  data[j*3]=p.layer
  data[j*3+1]=Math.round(p.r*255)
  data[j*3+2]=Math.round(p.m*255)
 }
 if(!uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(count*2),2))
 const attr=new T.BufferAttribute(data,3,true)
 g.setAttribute('surfaceProps',attr)
}
