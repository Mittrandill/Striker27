import * as T from 'three'

const {smoothstep,lerp}=T.MathUtils

// One set of unit vectors drives sky, direct illumination, highlights on
// the water and the depth-aware scattering pass. Distances are in metres.
export function daylight(){
 return {
  sun:new T.Vector3(),moon:new T.Vector3(),key:new T.Vector3(),
  glow:new T.Color(),haze:0,softness:0
 }
}
export function positionLights(path,v){
 const {sun,moon,key,glow}=path
 const above=smoothstep(v.sunY,-.075,.048)
 sun.set(v.sunX*.90,v.sunY*.88,.52).normalize()
 moon.set(-v.sunX*.54,.18+.36*Math.max(0,-v.sunY),1).normalize()
 key.copy(moon).lerp(sun,above)
 // Keep the low light grazing the paving even as the disc dips below
 // the horizon. The key fades before its direction crosses to moonlight.
 key.y=Math.max(key.y,.072)
 key.normalize()
 const clear=1-smoothstep(v.cloud,.16,.93)
 const gold=v.dusk*(1-v.cloud*.67)
 path.haze=clear*above*v.daylight*(.063+.196*gold)
 path.softness=.94+v.cloud*1.65+.57*gold
 glow.setRGB(1,.915-.35*gold,.79-.53*gold)
 return path
}

const white=new T.Color(0xe4eeff)
const moonlight=new T.Color(0xa2c8ff)
const skylight=new T.Color(0x83a1df)
const duskLight=new T.Color(0xff9861)
const twilightSky=new T.Color(0xb5b9f4)
const mist=new T.Color(0xe9eff7)
const storm=new T.Color(0x8297ad)
const amber=new T.Color(0xffb477)
const midnight=new T.Color(0x203657)

export function illuminate(scene,path,rig,v,bolt,home,quality){
 const {sun,hemi,offset}=rig
 const {daylight:day,cloud,dusk}=v
 const clear=1-cloud,light=day*(1-.56*cloud)
 const above=smoothstep(v.sunY,-.075,.048),gold=dusk*(1-.63*cloud)
 // Haze removes more of the direct beam than of the upper sky.
 // Keep some blue fill in the shadows under the market canopies.
 const beam=day*(1-cloud*.95)*(.93+.17*above)
 const lunar=(1-above)*(.24+.18*(1+Math.cos(v.phase))*.5)*clear
 sun.intensity=(home?4.7:4.26)*beam+lunar+.64*bolt
 sun.color.setRGB(1,.944,.848).lerp(duskLight,Math.min(1,gold*1.26))
 sun.color.lerp(white,.96*cloud).lerp(moonlight,1-above)
 hemi.intensity=.337+day*(quality?.91:1.28)+.62*day*cloud+.21*cloud+1.92*bolt
 hemi.color.setRGB(.52,.728,1).lerp(twilightSky,gold*.55)
 hemi.color.lerp(white,cloud*.76).lerp(skylight,1-day)
 hemi.groundColor.setRGB(.235+.146*day,.206+.098*day,.184+.049*day)
 hemi.groundColor.lerp(storm,.5*cloud).lerp(moonlight,.16*(1-day))
 scene.environmentIntensity=(home?.24:.34)*(.235+.765*light)
 scene.userData.exposure=(home?1.047:.913)+.207*(1-light)+.05*gold
 // The studio flat has one opening, on the back wall.
 if(home)offset.set(18*v.sunX,10+5*light,-36)
 else offset.copy(path.key).multiplyScalar(45)
 sun.shadow.radius=lerp(1,path.softness,home?.52:1)*(quality===2?1.76:1)
 scene.fog.color.copy(midnight).lerp(mist,day).lerp(amber,gold*.73)
  .lerp(storm,cloud*(.27+.48*day))
}
