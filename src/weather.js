import {daylight,positionLights,illuminate} from './daylight.js'
import {scene,quality} from './engine.js'
import {sky} from './sky.js'
import {scenery} from './scenery.js'
import {studio} from './starter-layout.js'
import {Climate,fogDensity} from './climate.js'
import {precipitation} from './precipitation.js'
import {setAtmosphere} from './weather-surfaces.js'
import {sound,windNoise} from './audio.js'

export class Weather{
 constructor(c,home=false,stadium=false){
  this.climate=new Climate(c)
  this.home=home;this.stadium=stadium
  this.path=scene.userData.daylight=daylight()
  this.dome=sky(scene,this.path)
  this.land=c.place==='arena'||stadium||home&&c.starter?null:scenery(home)
  this.precipitation=precipitation(scene,quality,home,stadium,c.starter,!stadium&&c.place==='arena')
 }
 update(c,dt,rig,inside=false){
  const w=this.climate,v=w.update(c,dt),home=this.home
  if(w.lightning===1)this.thunder=1.3
  if(this.thunder>0){
   this.thunder-=dt
   if(this.thunder<=0)sound('thunder')
  }
  windNoise(v.gust,v.rain,home||inside||c.driving,scene.userData.umbrella?.w||0)
  positionLights(this.path,v)
  if(home){
   // Face the interior window. The visible sky, sun and scattering pass
   // all follow the same ray as the directional map in this scene.
   this.path.sun.set(18*v.sunX,10+5*v.daylight*(1-.56*v.cloud),-36).normalize()
   this.path.moon.z=-this.path.moon.z
   this.path.key.copy(this.path.sun)
   this.path.haze*=1.124
  }else if(inside||this.stadium)this.path.haze=0
  this.dome(v,w)
  for(const {surface,pool} of scene.userData.water?.planes||[])if(pool){
   const u=surface.material.uniforms
   u.uLight.value=v.daylight;u.uClock.value=w.age;u.uWind.value=v.wind
   u.uCloud.value=v.cloud;u.uDusk.value=v.dusk
  }
  this.land?.(v,w)
  this.precipitation(v,w)
  setAtmosphere(v,w,home,scene.userData.roof,c.starter?-studio.z:-5)
  scene.userData.puddles=!home&&!this.stadium&&w.wet>.072?w:null
  if(this.stadium)return v
  illuminate(scene,this.path,rig,v,w.lightning,home,quality)
  scene.fog.density=fogDensity(v,home)
  return v
 }
}
