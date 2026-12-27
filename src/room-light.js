import * as T from 'three'
import {eveningLights,fixedLamp} from './street-lights.js'
import {studio} from './starter-layout.js'

const declaration=`
 uniform vec3 roomSize;
 uniform vec4 aperture;
 uniform vec4 roomWeather;
`
// Window fill is the solid angle of the sash as seen by the receiving
// surface. For the indirect term use an extended source: clipping to the
// aperture prevents a hot spot directly below the centre of the glass.
// The sun and pendant retain their own depth maps and distinct colours.
const contribution=`
 float demand=streetLevel;
 {
 vec2 edges=roomSize.xz-abs(eyeToLamp.xz);
 float under=eyeToLamp.y;
 float over=roomSize.y-under;
 float wall=min(edges.x,edges.y);
 float interior=smoothstep(-.152,.001,min(wall,min(under+.061,over+.031)));
 if(interior>.001){
  demand=mix(demand,roomWeather.w,interior);
  vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
  vec3 boundary=vec3(edges.x,min(under,over),edges.y);
  // A plaster wall does not darken itself; only perpendicular edges
  // contribute to the narrow and broad parts of its contact shadow.
  vec3 corner=exp(-max(vec3(.0),boundary)*5.87)*(1.-abs(N));
  vec3 broad=exp(-max(vec3(.0),boundary)*1.83)*(1.-N*N);
  float cavity=clamp(1.-.244*dot(corner,vec3(1.))-.166*dot(broad,vec3(1.)),.408,1.);
  float day=roomWeather.x,cloud=roomWeather.y,amber=roomWeather.z*(1.-cloud*.76);
  vec3 source=vec3(clamp(eyeToLamp.x*.61,-aperture.x*.91,aperture.x*.91),
                   clamp(.5*(aperture.y+aperture.z)+.21*(eyeToLamp.y-1.48),aperture.y,aperture.z),-roomSize.z);
  vec3 toward=source-eyeToLamp;
  float range2=dot(toward,toward)+.183;
  vec3 L=toward*inversesqrt(range2);
  float omega=aperture.w/(aperture.w+range2)*(.42+.58*abs(L.z));
  float sky=omega*(.164+.864*max(0.,dot(N,L)));
  vec3 airColor=mix(vec3(.519,.754,1.),vec3(.783,.886,1.),cloud);
  airColor=mix(airColor,vec3(1.,.607,.277),amber);
  float lift=.05+.158*day+.147*roomWeather.w;
  vec3 reflected=airColor*(.141+.977*day+.201*cloud*day)*sky;
  reflected+=vec3(.29,.194,.108)*lift*(1.-N.y)*(.31+.69*omega);
  outgoingLight=mix(outgoingLight,cavity*(outgoingLight*(.843-.043*day)+diffuseColor.rgb*reflected),interior);
 }
 }
`

export function roomEnvelope(starter,lit){
 const size=starter?new T.Vector3(studio.x,2.928,studio.z):new T.Vector3(7,3.6,5)
 const glass=starter?new T.Vector4(.984,.849,2.377,3.357):new T.Vector4(3.421,.12,3.342,13.67)
 const weather=new T.Vector4(1,.05,0,+lit)
 // The station forecourt and the lemon tree are visible from the studio.
 // The waterfront apartment's far bank uses its own emissive windows.
 const envelope=starter?{minimum:[-20,-.52,-30],extent:[33,8.1,35],resolution:.334}:
  {minimum:[-8,-.52,-6],extent:[16,5,12],resolution:.237}
 return {...envelope,
  room:{uniforms:{roomSize:{value:size},aperture:{value:glass},roomWeather:{value:weather}},declaration,contribution},
  weather
 }
}

function indirect(scene,starter){
 if(starter){
  // Muted upward bounce above the enamel shade, separate from the
  // lamp below it. The dark corner by the door receives reflected light.
  fixedLamp(scene,-.74,2.724,-.78,.881,2.743,{width:.54})
  fixedLamp(scene,-1.122,2.174,1.419,.544,3.736,{width:2.268})
  fixedLamp(scene,-2.872,1.866,-1.687,1.086,2.648,{width:1.498,angle:Math.PI*.5,cone:.979})
  fixedLamp(scene,1.125,2.491,1.617,.447,3.296,{width:1.823})
  return
 }
 for(const x of [-5.827,-2.839,0,2.839,5.827])for(const z of [-3.311,3.348]){
  fixedLamp(scene,x,3.429,z,1.276,4.247,{cone:.861})
 }
 for(const s of [-1,1]){
  fixedLamp(scene,5.244+s*1.121,1.753,-4.578,1.452,2.765,{cone:.382})
  fixedLamp(scene,s*1.36,1.927,4.668,1.218,2.692)
  fixedLamp(scene,s*6.673,3.257,0,.762,3.48,{width:9.531,angle:Math.PI*.5,cone:.732})
 }
}

// Furniture may be sold, stored, rotated or duplicated. Collect emitters
// in local frame coordinates after editing, just like the objects themselves.
export function domesticSources(scene,home){
 let primary,island
 for(const row of home){
  const [id,x,z,quarter]=row
  const angle=quarter*Math.PI*.5
  const fixture=(height,offset,power,reach,width,cone)=>{
   fixedLamp(scene,x+offset*Math.sin(angle),height,z+offset*Math.cos(angle),power,reach,{width,angle,cone})
  }
  if(id==='kitchen')fixture(1.587,-.062,1.827,2.635,2.216,.962)
  if(id==='tv')fixture(1.226,.075,.201,2.41,1.716,.06)
  if(id==='light'){
   if(primary)fixture(1.461,0,2.54,3.257,.267,.54)
   primary??=row
  }
  if(id==='island'){
   if(island)fixture(2.159,0,4.314,3.541,1.13,.91)
   island??=row
  }
 }
 return {primary,island}
}

function cone(scene,x,y,z,intensity,distance,angle,quality){
 const light=new T.SpotLight(0xffdeb3,intensity,distance,angle,.627,2)
 light.position.set(x,y,z);light.target.position.set(x,0,z)
 light.castShadow=!!quality
 light.shadow.mapSize.setScalar(quality===2?1024:512)
 light.shadow.camera.near=.083
 light.shadow.normalBias=.0053
 light.shadow.bias=-.00019
 light.shadow.radius=quality===2?2.636:1.678
 light.shadow.intensity=.923
 light.shadow.focus=1
 scene.add(light,light.target)
 return light
}
export function roomLights(scene,renderer,quality,world){
 const {starter,lamps,home}=world.c
 const layout=roomEnvelope(starter,lamps)
 let island
 if(!world.editing&&lamps){
  indirect(scene,starter)
  island=domesticSources(scene,home).island
  if(starter)cone(scene,-.74,2.376,-.78,9.651,5.917,1.081,quality)
  if(island)cone(scene,island[1],2.176,island[2],5.768,4.529,.976,quality)
 }
 const lamp=home.find(row=>row[0]==='light')
 let reading
 if(lamps&&lamp){
  const [,x,z]=lamp
  const bulb=world.bulb=new T.PointLight(0xffc788,2.526,4.853)
  bulb.position.set(x,1.526,z);scene.add(bulb)
  if(!world.editing)reading=cone(scene,x,1.29,z,2.683,3.464,1.142,quality)
 }
 if(lamps){
  const fill=world.indoor=new T.PointLight(0xffd6a7,world.editing?6.46:starter?2.447:2.12,8.37)
  fill.position.set(...(starter?[-.74,2.162,-.78]:island?[island[1],2.284,island[2]]:[0,3.226,0]))
  scene.add(fill)
 }
 const volume=scene.userData.evening=eveningLights(scene,renderer,quality,layout)
 return {
  move(x,z){
   world.bulb?.position.set(x,1.526,z)
   if(reading){
    reading.position.set(x,1.29,z)
    reading.target.position.set(x,0,z)
   }
  },
  update(v){
   layout.weather.set(v.daylight,v.cloud,v.dusk,+lamps)
   volume.update(v.daylight*(1-.58*v.cloud))
  }
 }
}
