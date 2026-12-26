import weave from '../maps/pbr/fabric_pattern_07_nor_gl_1k.jpg'
import {isDetail,detail} from './detail.js'
import barkN from '../maps/pbr/bark_willow_02_nor_gl_1k.jpg'
import barkR from '../maps/pbr/bark_willow_02_arm_1k.jpg'
import {preserveDetail} from './texels.js'
import {exposedSurface} from './weather-surfaces.js'
import * as T from 'three'
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js'
import sky from '../maps/pbr/venice_sunset_1k.hdr'
import paving from '../maps/pbr/concrete_pavement_diff_2k.jpg'
import pavingN from '../maps/pbr/concrete_pavement_nor_gl_2k.jpg'
import pavingR from '../maps/pbr/concrete_pavement_arm_2k.jpg'
import wood from '../maps/pbr/wood_table_001_diff_1k.jpg'
import woodN from '../maps/pbr/wood_table_001_nor_gl_1k.jpg'
import woodR from '../maps/pbr/wood_table_001_arm_1k.jpg'
import parquet from '../maps/pbr/herringbone_parquet_diff_1k.jpg'
import parquetN from '../maps/pbr/herringbone_parquet_nor_gl_1k.jpg'
import parquetR from '../maps/pbr/herringbone_parquet_arm_1k.jpg'
import asphalt from '../maps/pbr/asphalt_02_diff_1k.jpg'
import asphaltN from '../maps/pbr/asphalt_02_nor_gl_1k.jpg'
import asphaltR from '../maps/pbr/asphalt_02_arm_1k.jpg'
import hide from '../maps/pbr/leather_white_diff_1k.jpg'
import hideN from '../maps/pbr/leather_white_nor_gl_1k.jpg'
import bark from '../maps/pbr/bark_willow_02_diff_1k.jpg'

import tiles from '../maps/pbr/roof_tiles_diff_1k.jpg'
import tilesN from '../maps/pbr/roof_tiles_nor_gl_1k.jpg'
import tilesR from '../maps/pbr/roof_tiles_arm_1k.jpg'
import limewash from '../maps/pbr/white_plaster_02_diff_1k.jpg'
import limewashN from '../maps/pbr/white_plaster_02_nor_gl_1k.jpg'
import limewashR from '../maps/pbr/white_plaster_02_arm_1k.jpg'
import masonry from '../maps/pbr/rock_wall_06_diff_1k.jpg'
import masonryN from '../maps/pbr/rock_wall_06_nor_gl_1k.jpg'
import masonryR from '../maps/pbr/rock_wall_06_arm_1k.jpg'
import clapboard from '../maps/pbr/white_planks_clean_diff_1k.jpg'
import clapboardN from '../maps/pbr/white_planks_clean_nor_gl_1k.jpg'
import clapboardR from '../maps/pbr/white_planks_clean_arm_1k.jpg'
import ceramic from '../maps/pbr/rounded_square_tiled_wall_diff_1k.jpg'
import ceramicN from '../maps/pbr/rounded_square_tiled_wall_nor_gl_1k.jpg'
import ceramicR from '../maps/pbr/rounded_square_tiled_wall_arm_1k.jpg'
import lawn from '../maps/pbr/leafy_grass_diff_1k.jpg'
import lawnN from '../maps/pbr/leafy_grass_nor_gl_1k.jpg'
import lawnR from '../maps/pbr/leafy_grass_arm_1k.jpg'

import brick from '../maps/pbr/sandstone_brick_wall_01_diff_1k.jpg'
import brickN from '../maps/pbr/sandstone_brick_wall_01_nor_gl_1k.jpg'
import brickR from '../maps/pbr/sandstone_brick_wall_01_arm_1k.jpg'
import painted from '../maps/pbr/painted_brick_diff_1k.jpg'
import paintedN from '../maps/pbr/painted_brick_nor_gl_1k.jpg'
import paintedR from '../maps/pbr/painted_brick_arm_1k.jpg'
import lining from '../maps/pbr/exterior_wall_cladding_diff_1k.jpg'
import liningN from '../maps/pbr/exterior_wall_cladding_nor_gl_1k.jpg'
import liningR from '../maps/pbr/exterior_wall_cladding_arm_1k.jpg'

// Albedo is sRGB. All other channels are linear. ARM stores occlusion in R and roughness in G.
import rock from '../maps/pbr/aerial_grass_rock_diff_2k.jpg'
import rockN from '../maps/pbr/aerial_grass_rock_nor_gl_2k.jpg'
import rockR from '../maps/pbr/aerial_grass_rock_arm_2k.jpg'
const recipes={
  highland:[rock,rockN,rockR,.97,0,1.23,1.32],
  brick:[brick,brickN,brickR,.92,0,1.25,1.84],
  painted:[painted,paintedN,paintedR,.89,0,1.17,1.58],
  lining:[lining,liningN,liningR,.71,0,1.64,3.17],
  tiles:[tiles,tilesN,tilesR,0.88,0,1.12,1],
  limewash:[limewash,limewashN,limewashR,0.94,0,0.69,2.65],
  masonry:[masonry,masonryN,masonryR,0.96,0,1.12,1.4],
  clapboard:[clapboard,clapboardN,clapboardR,0.75,0,0.8,1.65],
  ceramic:[ceramic,ceramicN,ceramicR,0.41,0,0.76,2.4],
  lawn:[lawn,lawnN,lawnR,0.99,0,0.8,1.13],
  stone:[paving,pavingN,pavingR,.94,0,1.17],
  road:[asphalt,asphaltN,asphaltR,.98,0,.94],
  plaza:[paving,pavingN,pavingR,.95,0,1.35],
  walnut:[wood,woodN,woodR,.86,0,.78],
  floor:[parquet,parquetN,parquetR,.69,0,.82],
  weave:[null,weave,null,.91,0,.84],
  leather:[hide,hideN,null,.6,0,.85],
  bark:[bark,barkN,barkR,.96,0,.86],
  gymFloor:[limewash,hideN,null,.94,0,.63,2.1],
}
let quality,env,materials
const images=new Map(),loader=new T.TextureLoader()
function texture(url,u,v,albedo){
 if(!url)return null
 // The texture source and the GPU allocation can be shared by different UV transforms.
 if(!images.has(url)){
   const variants=new Map()
   const t=loader.load(url,()=>{for(const v of variants.values())v.needsUpdate=true})
   t.colorSpace=albedo?T.SRGBColorSpace:T.NoColorSpace
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=albedo?8:4;t.userData.keep=true
   images.set(url,{t,variants})
 }
 const {t,variants}=images.get(url)
 const id=u+':'+v
 if(!variants.has(id)){
  const copy=t.clone()
  copy.repeat.set(u,v)
  if(!t.image)copy.version=0
  variants.set(id,copy)
 }
 return variants.get(id)
}
export function lightingEnvironment(renderer,scene,q){
 quality=q;materials=new Map()
 if(!q)return
 if(!env){
  const hdr=new RGBELoader().parse(sky.buffer)
  const tex=new T.DataTexture(hdr.data,hdr.width,hdr.height,T.RGBAFormat,hdr.type)
  tex.colorSpace=T.LinearSRGBColorSpace;tex.flipY=true
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true
  tex.mapping=T.EquirectangularReflectionMapping
  const pmrem=new T.PMREMGenerator(renderer)
  env=pmrem.fromEquirectangular(tex)
  tex.dispose();pmrem.dispose()
 }
 scene.environment=env.texture;scene.environmentIntensity=.53
 scene.environmentRotation.y=-.94
}
// Very shallow waviness and a varying reflection lobe for window glass.
// Share the scan with the facade and leave transmission and tint untouched.
export function glassPane(parameters){
 const material=new T.MeshStandardMaterial(parameters)
 if(quality){
  material.roughnessMap=texture(limewashR,1,1,false)
  material.normalMap=texture(limewashN,1,1,false)
  material.normalScale.setScalar(.047)
 }
 return material
}

export function finish(kind,tint='#ffffff',u=1,v=1){
 const key=[kind,tint?.isColor?tint.getHexString():tint,u,v].join(':')
 if(materials.has(key))return materials.get(key)
 if(isDetail(kind)){
  const m=detail(kind,tint,u,v,quality,texture)
  materials.set(key,m);return m
 }
 const [base,normal,arm,roughness,metalness,intensity,reflectance=1]=recipes[kind]
 const map=texture(base,u,v,true),r=quality?texture(arm,u,v,false):null
 const m=quality?new T.MeshStandardMaterial({
   color:tint,map,normalMap:texture(normal,u,v,false),normalScale:new T.Vector2(intensity,intensity),
   roughnessMap:r,aoMap:r,aoMapIntensity:1,roughness,metalness
 }):new T.MeshLambertMaterial({color:tint,map})
 // Compensate for each scan's average linear reflectance before applying its tint.
 m.color.multiplyScalar(reflectance)
 m.userData.surface=kind+':'+u+':'+v
 if(r){
   // Both maps use the same transform. Sample ARM once, letting the red
   // channel darken recesses and the green control the width of highlights.
   const matte=['stone','plaza','road','tiles','limewash','masonry','lawn','highland'].includes(kind)
   const finish=matte?[.62,.38]:[.16,.84]
   m.onBeforeCompile=shader=>{
     shader.uniforms.lobe={value:new T.Vector2(...finish)}
     shader.fragmentShader='uniform vec2 lobe;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
       vec2 arm=texture2D(roughnessMap,vRoughnessMapUv).rg;
       float roughnessFactor=max(.17,roughness*dot(lobe,vec2(1.,arm.g)));
       diffuseColor.rgb*=mix(.72,1.,arm.r);
     `).replace('#include <aomap_fragment>',T.ShaderChunk.aomap_fragment.replace('texture2D( aoMap, vAoMapUv ).r','arm.r'))
   }
 }
 exposedSurface(m,kind,quality)
 preserveDetail(m)
 materials.set(key,m)
 return m
}
