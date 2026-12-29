import * as T from 'three'

// The builder supplies real footprints in the same frame as the road.
// Albedo is the average of the facade, including its cladding and trim.
export function reflectingWall(scene,x,z,width,depth,height,albedo){
 const walls=scene.userData.facades??=[]
 walls.push({x,z,a:width*.5,b:depth*.5,height,albedo})
}

const {abs,min,max,sqrt,floor,ceil,round}=Math
const {smoothstep}=T.MathUtils
const left=-92,top=-140,width=264,depth=156
const reach=8
// Approximate the horizontal and vertical solid angles of a finite
// wall as seen from waist height. A short pier sends less light into a
// street than the long side of a house. No rays are traced per frame.
function viewFactor(d,along,half,h,range){
 const a=half-along,b=half+along,r2=(.46+max(0,d))**2
 const span=.5*(a/sqrt(r2+a*a)+b/sqrt(r2+b*b))
 return range*span*h/sqrt(h*h+r2)
}

// Two slices sampled with the same UV. The first holds the local tint
// and signed distance to the foot of the nearest wall. The second holds
// the four cardinal view factors. Keeping opposite walls independent
// allows the brighter side of a street to change as the sun crosses it.
export function bakeFacades(walls,quality){
 const scale=quality===2?4:2
 const w=width*scale,h=depth*scale,n=w*h
 const data=new Uint8Array(n*8)
 const total=new Float32Array(n*4)
 const directional=n*4
 for(let i=3;i<directional;i+=4)data[i]=255
 for(const wall of walls){
  const {x,z,a,b,height,albedo}=wall
  const x0=max(0,floor((x-left-a-reach)*scale)),x1=min(w,ceil((x-left+a+reach)*scale))
  const z0=max(0,floor((z-top-b-reach)*scale)),z1=min(h,ceil((z-top+b+reach)*scale))
  const pigment=new T.Color(albedo)
  const rise=max(.36,height-.94)
  for(let j=z0;j<z1;j++){
   const v=top+(j+.5)/scale-z,dz=abs(v)-b
   for(let i=x0;i<x1;i++){
    const u=left+(i+.5)/scale-x,dx=abs(u)-a
    const d=dx>0&&dz>0?sqrt(dx*dx+dz*dz):max(dx,dz)
    if(d>=reach)continue
    const k=(j*w+i)*4
    data[k+3]=min(data[k+3],max(0,round((d+.5)*127.5)))
    if(d<-.5)continue
    const range=(1-smoothstep(d,1.25,reach))/(1+.094*max(0,d))
    const fx=dx<-.5?0:viewFactor(dx,v,b,rise,range)
    const fz=dz<-.5?0:viewFactor(dz,u,a,rise,range)
    const east=directional+k+(u>0?0:1),south=directional+k+(v>0?2:3)
    data[east]=max(data[east],round(fx*255))
    data[south]=max(data[south],round(fz*255))
    const weight=fx+fz
    total[k]+=pigment.r*weight
    total[k+1]+=pigment.g*weight
    total[k+2]+=pigment.b*weight
    total[k+3]+=weight
   }
  }
 }
 for(let i=0;i<directional;i+=4){
  if(!total[i+3])continue
  const gain=255/total[i+3]
  // Diffuse mortar and glazing dilute the local paint colour.
  for(let j=0;j<3;j++)data[i+j]=round(57+.774*total[i+j]*gain)
 }
 const atlas=new T.DataArrayTexture(data,w,h,2)
 atlas.name='Port Azure · facade light'
 atlas.magFilter=atlas.minFilter=T.LinearFilter
 atlas.needsUpdate=true
 return atlas
}

const declaration=`
 uniform highp sampler2DArray facadeField;
 uniform vec4 facadeExtent;
 uniform vec3 sunAxis,wallSun,wallSky;
`
const receive=`
 // Exclude reflected cameras, the water and the far bank. Transport
 // only diffuse light, before emissive output and wet reflections.
 vec3 facadePoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
 vec2 facadeUv=(facadePoint.xz-facadeExtent.xy)*facadeExtent.zw;
 float facadeZone=step(.0,cameraPosition.y)*(1.-smoothstep(3.68,6.87,facadePoint.y))
               *(1.-smoothstep(10.,15.,facadePoint.z));
 facadeZone*=1.-smoothstep(.463,.498,max(abs(facadeUv.x-.5),abs(facadeUv.y-.5)));
 vec4 frontage=textureLod(facadeField,vec3(facadeUv,0.),0.);
 float wallGap=frontage.w*2.-.5;
 float facadeOpen=smoothstep(-.41,.035,wallGap)*facadeZone;
`
// Scans for the concrete paths are a running bond of three slabs by
// six courses. Keep wear inside those joints and fade it out at distance.
// The pixels come from the material itself, with no screen-space noise.
const pavement=`
 float pavement=facadeOpen*smoothstep(.8,.99,facing)*(1.-smoothstep(.05,.19,abs(facadePoint.y)));
 float edgeWear=(1.-smoothstep(.022,.64,wallGap))*pavement;
 float runOff=texture2D(map,vMapUv*.491+vec2(.375,.86)).g;
 float deposits=edgeWear*(.66+.51*runOff);
 streetRoughness=.098*deposits;
 diffuseColor.rgb*=1.-vec3(.395,.361,.388)*deposits;
`
const slabs=`
 vec2 joint=vMapUv*vec2(3.,6.);
 vec2 pixel=fwidth(joint);
 joint.x+=.5*mod(floor(joint.y),2.);
 vec2 tileId=floor(joint);
 vec2 border=.5-abs(fract(joint)-.5);
 vec2 center=smoothstep(vec2(.012),vec2(.05,.082)+pixel,border);
 float tileMask=pavement*center.x*center.y*(1.-smoothstep(.06,.25,max(pixel.x,pixel.y)));
 vec3 dye=fract(tileId.xyx*vec3(.1791,.1467,.1231));
 dye+=dot(dye,dye.yzx+19.19);
 float aggregate=fract((dye.x+dye.y)*dye.z)-.5;
 float polish=smoothstep(.112,.247,min(border.x*2.,border.y))*(.45+runOff);
 diffuseColor.rgb*=1.+tileMask*(vec3(.216,.176,.116)*aggregate+.041*polish);
 streetRoughness+=tileMask*(.092*aggregate-.096*polish);
`
const cladding=`
 float plinth=facadeZone*(1.-smoothstep(.42,1.34,abs(wallGap)))*smoothstep(-.53,-.08,wallGap);
 float heightOnWall=max(0.,facadePoint.y);
 float runoff=texture2D(map,vec2((facadePoint.x+facadePoint.z)*.656,heightOnWall*.128)+.331).g;
 float damp=(1.-smoothstep(.016,.236+.395*runoff,heightOnWall))*plinth;
 float foot=(1.-smoothstep(.013,.079,heightOnWall))*plinth;
 streetRoughness=damp*.081;
 diffuseColor.rgb*=1.-damp*vec3(.278,.247,.221)-foot*.177;
`
const walls=new Set(['brick','painted','masonry','clapboard','limewash','chipped'])
export function streetFinish(m){
 if(!m.roughnessMap||!m.map)return ''
 const kind=m.userData.surface?.split(':')[0]
 if(walls.has(kind))return 'wall'
 if(kind==='stone'||kind==='plaza')return 'slab'
 if(kind==='setts'||kind==='fieldstone'||kind==='brushed')return 'paving'
 return ''
}

const transfer=`
 // Attenuate the sky component under a wall, then add light from
 // sunlit masonry. An opposing wall screens a low sun in a narrow lane.
 if(facadeOpen>.001&&wallSky.r>0.){
  vec4 sides=textureLod(facadeField,vec3(facadeUv,1.),0.);
  float exposure=dot(sides,vec4(1.));
  vec4 sunward=max(vec4(.0),vec4(sunAxis.x,-sunAxis.x,sunAxis.z,-sunAxis.z));
  float screen=dot(sunward,sides.yxwz)*(1.-smoothstep(.087,.773,sunAxis.y));
  float beam=dot(sunward,sides)*(1.-.89*min(1.,screen));
  vec3 wn=normal*mat3(viewMatrix);
  vec2 direction=(sides.yw-sides.xz)/max(.06,exposure);
  float receiver=clamp(.512+.368*wn.y+.878*dot(wn.xz,direction),0.,1.);
  float cover=min(1.46,exposure);
  float up=1.-max(.0,wn.y);
  vec3 fill=frontage.rgb*(wallSky*cover+wallSun*min(1.,beam))*receiver;
  // The paving supplies a softer, upwards contribution to a face or sill.
  fill+=vec3(1.,.804,.625)*(.82*wallSky+.264*wallSun*max(0.,sunAxis.y))*up*min(1.,cover*1.69);
  reflectedLight.indirectDiffuse*=1.-.136*cover*facadeOpen;
  reflectedLight.indirectDiffuse+=diffuseColor.rgb*fill*facadeOpen;
 }
`

export function facadeLight(walls,quality){
 const atlas=bakeFacades(walls,quality)
 const axis=new T.Vector3(),sunlight=new T.Color(0),sky=new T.Color(0)
 const uniforms={
  facadeField:{value:atlas},facadeExtent:{value:new T.Vector4(left,top,1/width,1/depth)},
  sunAxis:{value:axis},wallSun:{value:sunlight},wallSky:{value:sky}
 }
 return {
  apply(s,kind=''){
   if(!s.fragmentShader.includes('#include <color_fragment>')||!s.fragmentShader.includes('#include <lights_fragment_end>'))return
   Object.assign(s.uniforms,uniforms)
   const finish=kind==='wall'?cladding:kind==='slab'?pavement+slabs:kind==='paving'?pavement:''
   if(finish)s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>',
    '#include <metalnessmap_fragment>\nroughnessFactor+=streetRoughness;')
   s.fragmentShader=declaration+s.fragmentShader
    .replace('#include <color_fragment>','#include <color_fragment>\n'+receive+(finish?'float streetRoughness=0.;\n{'+finish+'}\n':''))
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+transfer)
  },
  update(daylight,rig,path){
   if(!rig||!path)return
   const day=smoothstep(daylight,.066,.626)
   axis.copy(path.sun)
   sunlight.copy(rig.sun.color).multiplyScalar(.078*day*rig.sun.intensity*smoothstep(axis.y,-.021,.15))
   sky.copy(rig.hemi.color).multiplyScalar(.054*day*rig.hemi.intensity)
  },
  dispose(){atlas.dispose()}
 }
}
