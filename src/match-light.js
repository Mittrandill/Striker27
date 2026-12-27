import * as T from 'three'
import {fixedLamp,eveningLights} from './street-lights.js'
const {smoothstep,lerp}=T.MathUtils
const zenith=new T.Color(0xd5e7ff),warm=new T.Color(0xffb578),pearl=new T.Color(0xfff3dd)
const mist=new T.Color(0xa1b3be),noon=new T.Color(0xd0dfec),night=new T.Color(0x445c7a)
const lampPosition=new T.Vector3(-39,45,-35).normalize()

// Fit the same illumination volume used by the streets to the narrow
// strip behind the technical areas. Its white luminaires stay on by day.
export function serviceLights(scene,renderer,quality){
 for(const s of [-1,1]){
  fixedLamp(scene,-36.114,1.97,s*11,1.742,3.117,{width:7.522,angle:Math.PI*.5,cone:.68})
  for(let i=0;i<4;i++){
   fixedLamp(scene,-40.731-2.042*i,2.578,s*1.381,3.92,4.17,{width:1.37,cone:.47})
   fixedLamp(scene,-39.697-2.042*i,1.528,s*2.129,1.523,2.21)
  }
 }
 const lamps=eveningLights(scene,renderer,quality,{
  minimum:[-51,-1,-19],extent:[18,6,38],resolution:.389,neutral:true
 })
 scene.userData.evening=lamps
 lamps.update(0)
}

// Stadium lights come on under a low sun or a dark rain front. Blend
// into artificial light before the sun goes behind the upper bowl.
// Intensity remains continuous during both weather and time transitions.
export function arenaMix(v){
 const high=smoothstep(v.sunY,.077,.513)
 const clear=1-.862*v.cloud
 const sun=high*clear
 const power=1-smoothstep(high*(1-.762*v.cloud),.118,.842)
 const day=v.daylight*(1-.557*v.cloud)
 return {sun,power,day,beam:power*(.757+.243*(1-day))}
}

export function matchLight(scene,rig,quality){
 const {sun:key,hemi,offset}=rig
 const power={value:1},roof={value:1}
 const bounce=new T.DirectionalLight(0xfff2dd,1)
 const back=new T.DirectionalLight(0xd6e6ff,1)
 bounce.position.set(42,32,28);back.position.set(-8,39,56)
 scene.add(bounce,back)
 key.shadow.camera.far=232
 key.shadow.camera.left=key.shadow.camera.bottom=-64
 key.shadow.camera.top=key.shadow.camera.right=64
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.bias=-.000058
 key.shadow.normalBias=quality===2?.009:.017
 return {power,roof,update(v,path,flash){
  const k=arenaMix(v),dusk=v.dusk*(1-.68*v.cloud)
  power.value=k.power
  roof.value=k.sun
  // One depth atlas follows the real sky by day, then the main bank.
  // Three other banks contribute soft, pose-based shadows on the grass.
  const direct=smoothstep(k.sun,.072,.478)
  offset.copy(lampPosition).lerp(path.key,direct)
  offset.y=Math.max(.27,offset.y)
  offset.normalize().multiplyScalar(106)
  key.position.copy(offset)
  key.intensity=4.158*k.sun+2.172*k.beam+.446*flash
  key.color.copy(zenith).lerp(pearl,direct).lerp(warm,dusk*direct)
  key.shadow.intensity=lerp(.582,.906,direct)
  key.shadow.radius=(.932+.65*v.cloud+1.128*(1-direct))*(quality===2?1.64:1)
  bounce.intensity=.266+.839*k.beam+.108*k.day
  back.intensity=.14+1.14*k.beam
  hemi.color.setRGB(.534,.725,1).lerp(zenith,v.cloud*.81)
  hemi.groundColor.setRGB(.313,.422,.261)
  hemi.intensity=1.193+.305*k.day+.41*v.cloud+1.282*flash+(quality?0:.392)
  scene.environmentIntensity=.127+.153*k.day+.034*v.cloud
  scene.userData.exposure=.903+.083*k.power+.077*v.cloud
  scene.fog.color.copy(night).lerp(noon,k.day).lerp(mist,v.cloud*.47).lerp(warm,dusk*.39)
  scene.fog.density=.003882+.001621*v.cloud+.001367*v.rain+.001813*v.snow
  path.haze=direct*k.sun*(.051+.044*dusk)
 }}
}
