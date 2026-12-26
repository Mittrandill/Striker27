import {T,scene,quality} from './engine.js'
import {sky} from './sky.js'
import {scenery} from './scenery.js'
import {Climate,fogDensity} from './climate.js'
import {precipitation} from './precipitation.js'
import {setAtmosphere} from './weather-surfaces.js'
import {sound,windNoise} from './audio.js'

export class Weather{
 constructor(c,home=false,stadium=false){
  this.climate=new Climate(c)
  this.home=home;this.stadium=stadium
  this.dome=sky(scene)
  this.land=stadium?null:scenery(home)
  this.precipitation=precipitation(scene,quality,home,stadium)
  this.night=new T.Color(0x233859)
  this.light=new T.Color(0xe1ecfa)
  this.cumulus=new T.Color(0x8297a4)
  this.amber=new T.Color(0xffbc83)
 }
 update(c,dt,rig,inside=false){
  const w=this.climate,v=w.update(c,dt),home=this.home
  if(w.lightning===1)this.thunder=1.3
  if(this.thunder>0){
   this.thunder-=dt
   if(this.thunder<=0)sound('thunder')
  }
  windNoise(v.gust,v.rain,home||inside||c.driving,scene.userData.umbrella?.w||0)
  this.dome(v,w)
  for(const {surface,pool} of scene.userData.water?.planes||[])if(pool){
   const u=surface.material.uniforms
   u.uLight.value=v.daylight;u.uClock.value=w.age;u.uWind.value=v.wind
   u.uCloud.value=v.cloud;u.uDusk.value=v.dusk
  }
  this.land?.(v,w)
  this.precipitation(v,w)
  setAtmosphere(v,w,home||this.stadium)
  scene.userData.puddles=!home&&!this.stadium&&w.wet>.072?w:null
  const light=v.daylight*(1-.58*v.cloud)
  if(this.stadium)return v
  const {sun,hemi,offset}=rig
  sun.intensity=(home?5.21:4.75)*v.daylight*(1-v.cloud*.92)+.16+.55*w.lightning
  hemi.intensity=.35+v.daylight*(quality?.58:1.01)+.39*v.cloud+1.92*w.lightning
  scene.environmentIntensity=(home?.265:.36)*(.31+.69*light)
  scene.userData.exposure=(home?1.04:.92)+.24*(1-light)
  sun.color.setRGB(1,.765+.164*v.daylight-.29*v.dusk,.59+.244*v.daylight-.42*v.dusk)
  sun.color.lerp(this.light,.82*v.cloud).lerp(this.cumulus,1-v.daylight)
  hemi.color.setRGB(.32+.22*v.daylight,.49+.265*v.daylight,1)
  hemi.groundColor.setRGB(.216+.115*v.daylight,.18+.091*v.daylight,.168+.039*v.daylight)
  offset.set((home?18:34)*v.sunX,home?10+5*light:5+29*Math.max(.06,v.sunY),home?-36:22)
  scene.fog.color.copy(this.night).lerp(this.light,v.daylight)
   .lerp(this.amber,v.dusk*.59).lerp(this.cumulus,v.cloud*.7)
  scene.fog.density=fogDensity(v,home)
  return v
 }
}
