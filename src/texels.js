import {ShaderChunk} from 'three'

// A scene pixel covers 1/scale output pixels. Cancel that extra mip level
// on colour maps only. Let normal maps prefilter normally to avoid sparkles.
export const bias={value:0}
const sample=ShaderChunk.map_fragment.replace('texture2D( map, vMapUv )','texture2D( map, vMapUv, detailBias )')
export function renderScale(scale){
 bias.value=Math.max(-.58,Math.log2(scale)-.15)
}
const prepared=new WeakSet()
export function preserveDetail(material){
 if(!material.map||prepared.has(material))return material
 prepared.add(material)
 const compile=material.onBeforeCompile,key=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>key+'-detail'
 material.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer)
  shader.uniforms.detailBias=bias
  shader.fragmentShader='uniform float detailBias;\n'+shader.fragmentShader.replace('#include <map_fragment>',sample)
 }
 return material
}
