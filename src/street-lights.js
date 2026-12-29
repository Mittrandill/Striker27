import * as T from 'three'
import {facadeLight,streetFinish} from './facade-light.js'

// Fixed luminaires are baked as a directional irradiance volume. The
// bytes store a weighted mean direction (RGB) and sqrt(energy) (A). One
// trilinear fetch covers a whole street and also lights passing people.
const minimum=[-176,-1,-144],extent=[704,12,224]
const streets={minimum,extent}
const hills={minimum:[-156,-2,59],extent:[324,63,148],resolution:1.482}
const gain=3.6
const declarations=`
 uniform highp sampler3D streetFlux;
 uniform vec3 streetOrigin,streetSize;
 uniform float streetLevel;
`
const lighting=`
 vec3 eyeToLamp=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
 float demand=streetLevel;
 vec3 samplePoint=eyeToLamp;
 #ifdef CLUB_LAMPS
  // Neutral strips in the clubhouse stay energised during the day.
  // Use the same lighting sample for staff, walls and moving equipment.
  vec2 insideClub=abs(eyeToLamp.xz-clubRoom.xy)-clubRoom.zw;
  float interior=1.-smoothstep(-.073,.586,max(insideClub.x,insideClub.y));
  demand=max(demand,interior*.676);
  // The two rows of glass-fronted venues keep their task lights
  // during opening hours. Limit spill to the threshold under each sign.
  vec2 north=vec2(abs(eyeToLamp.x)-14.,eyeToLamp.z+36.75);
  vec2 south=vec2(abs(eyeToLamp.x-14.)-14.,eyeToLamp.z+3.75);
  vec2 roomEdge=abs(eyeToLamp.z< -19.?north:south)-vec2(6.781,3.492);
  float edge3=max(max(roomEdge.x,roomEdge.y),eyeToLamp.y-3.821);
  float shop=1.-smoothstep(-.076,.536,edge3);
  float sport=shop*step(7.,abs(eyeToLamp.x-7.)-7.);
  demand=max(demand,.636*shop+.156*sport);
  // Small shops face one another at the square. The other two pairs
  // face south at the clock tower and station. Keep daily task light
  // behind the glazing without turning on the street lamps outside.
  float stall=0.;
  if(abs(eyeToLamp.x)<24.86&&eyeToLamp.y<4.34){
    vec4 room=eyeToLamp.z< -70.?vec4(22.,-124.82,2.29,2.71):
      eyeToLamp.z< -19.?vec4(4.925,-35.685,1.78,2.734):vec4(17.52,-4.88,2.82,4.063);
    vec2 counter=abs(vec2(abs(eyeToLamp.x),eyeToLamp.z)-room.xy)-room.zw;
    stall=1.-smoothstep(-.094,.45,max(max(counter.x,counter.y),eyeToLamp.y-3.79));
    demand=max(demand,.867*stall);
  }
  // Identical ceiling grids on all levels of the shopping centre.
  // Re-use the downstairs field, keeping the entrance and roof in world space.
  float retail=0.;
  if(eyeToLamp.z< -72.55&&eyeToLamp.x>72.){
    bool mall=eyeToLamp.x>112.;
    vec2 aisle=abs(eyeToLamp.xz-vec2(mall?134.:89.,-84.))-vec2(mall?15.89:14.89,9.86);
    float border=max(aisle.x,aisle.y);
    retail=1.-smoothstep(-.047,.35,max(border,eyeToLamp.y-(mall?13.71:4.51)));
    if(mall&&retail>0.)samplePoint.y=clamp(mod(max(.0,eyeToLamp.y+.018),4.6)-.018,.14,4.29);
    demand=max(demand,retail*(mall?.75:.91));
  }
 #endif
 if(demand>.001){
  vec3 loc=(samplePoint-streetOrigin)/streetSize;
  vec4 energy=texture(streetFlux,loc);
  if(any(greaterThan(abs(loc-.5),vec3(.5))))energy=vec4(0.);
  if(energy.w>.001){
   vec3 direction=energy.rgb*(2./energy.w)-1.;
   vec3 incoming=mat3(viewMatrix)*direction;
   float incidence=max(.0,dot(normal,incoming));
   float power=energy.a*energy.a*${gain}*demand;
   vec3 bulb=vec3(1.,.536,.218),filament=vec3(1.,.614,.287);
   #ifdef CLUB_LAMPS
    float white=(1.-smoothstep(-63.,-54.,eyeToLamp.x))*(1.-smoothstep(.0,8.,eyeToLamp.z));
    white=max(white,max(sport,retail));
    white=max(white,stall*(abs(eyeToLamp.x)>7.&&eyeToLamp.x<0.?.127:.287));
    bulb=mix(bulb,mix(vec3(.792,.916,1.),vec3(1.,.921,.772),max(interior,retail*step(112.,eyeToLamp.x))),white);
    filament=mix(filament,vec3(.942,.959,1.),white);
   #endif
   vec3 bounce=bulb*(.172+.865*incidence);
   #ifdef CLUB_LAMPS
    // Two bright lamps on opposite sides of a face cancel each other
    // in the mean direction. Restore their diffuse side light while
    // retaining the measured vertical component on horizontal grass.
    float vertical=abs(dot(normal,viewMatrix[1].xyz));
    float spread=clamp(1.-length(direction),0.,1.);
    bounce+=bulb*(.394*spread*(1.-vertical*vertical)*white);
   #endif
   vec3 coating=diffuseColor.rgb*bounce;
   #ifdef STANDARD
    vec3 eye=normalize(vViewPosition);
    vec3 halfway=normalize(eye+incoming);
    float gloss=1.-clamp(roughnessFactor,.0,1.);
    float band=pow(max(.0,dot(normal,halfway)),5.+146.*gloss*gloss);
    float edge=1.-clamp(dot(normal,eye),0.,1.);
    float spec=.055+.77*edge*edge*edge*edge;
    coating+=filament*band*gloss*(spec+metalnessFactor*.68)*incidence*2.75;
   #endif
   outgoingLight+=coating*power;
  }
 }
 #include <opaque_fragment>
`

export function fixedLamp(scene,x,y,z,power,range,options={}){
 const lights=scene.userData.fixtures??=[]
 lights.push({x,y,z,power,range,...options})
}

export const lampLevel=light=>T.MathUtils.smoothstep(1-light,.106,.938)

export function lightVolume(fixtures,quality,maxSize,{minimum,extent,resolution=1}=streets){
 const size=(quality===2?.626:quality?.75:1.375)*resolution
 const [w,h,d]=extent.map(length=>Math.min(maxSize,Math.ceil(length/size)))
 const cell=[extent[0]/w,extent[1]/h,extent[2]/d]
 const data=new Uint8Array(w*h*d*4)
 const index=(v,i)=>Math.floor((v-minimum[i])/cell[i])
 for(const source of fixtures){
  const {x,y,z,power,range,angle=0,width=0,cone=0,clip}=source
  const c=Math.cos(angle),s=Math.sin(angle),half=width*.5
  const r=range+half
  const beam=source.aim,soft=source.radius2||0
  const left=Math.max(0,index(x-r,0),clip?index(clip[0],0):0),right=Math.min(w-1,index(x+r,0),clip?index(clip[1],0):w-1)
  const low=Math.max(0,index(y-range,1)),high=Math.min(h-1,index(y+range,1))
  const near=Math.max(0,index(z-r,2),clip?index(clip[2],2):0),far=Math.min(d-1,index(z+r,2),clip?index(clip[3],2):d-1)
  for(let k=near;k<=far;k++)for(let j=low;j<=high;j++)for(let i=left;i<=right;i++){
   const a=minimum[0]+(i+.5)*cell[0],b=minimum[1]+(j+.5)*cell[1],m=minimum[2]+(k+.5)*cell[2]
   if(source.band&&(b<source.band[0]||b>source.band[1]))continue
   if(clip&&(a<clip[0]||a>clip[1]||m<clip[2]||m>clip[3]))continue
   const side=Math.min(half,Math.max(-half,(a-x)*c-(m-z)*s))
   const dx=x-a+side*c,dy=y-b,dz=z-m-side*s
   const d2=dx*dx+dy*dy+dz*dz
   if(d2>=range*range)continue
   const inv=1/Math.sqrt(.065+d2)
   const falloff=1-d2/(range*range)
   let strength=power*falloff*falloff/(1.16+soft+d2)
   if(beam){
    // Wide sports floods are aimed over the grass. Barn doors cut
    // their lobes back before reaching the neighbours and the stands.
    const facing=Math.max(0,(dx*beam[0]+dy*beam[1]+dz*beam[2])*inv)
    strength*=.427+.573*facing*facing
    if(clip)strength*=T.MathUtils.smoothstep(Math.min(a-clip[0],clip[1]-a,m-clip[2],clip[3]-m),0,5.45)
   }
   if(cone)strength*=1-cone+cone*T.MathUtils.smoothstep(dy*inv,-.38,.583)
   if(source.front)strength*=T.MathUtils.smoothstep(-dx*s-dz*c,-.94,.16)
   if(strength<.001)continue
   const o=4*(i+w*(j+h*k))
   const old=data[o+3],weight=gain*(old/255)**2
   const total=weight+strength
   const alpha=Math.min(255,Math.round(255*Math.sqrt(total/gain)))
   const previous=old?weight/old:0
   data[o]=Math.round(alpha*(data[o]*previous+.5*(1+dx*inv)*strength)/total)
   data[o+1]=Math.round(alpha*(data[o+1]*previous+.5*(1+dy*inv)*strength)/total)
   data[o+2]=Math.round(alpha*(data[o+2]*previous+.5*(1+dz*inv)*strength)/total)
   data[o+3]=alpha
  }
 }
 const volume=new T.Data3DTexture(data,w,h,d)
 volume.magFilter=volume.minFilter=T.LinearFilter
 volume.name='Evening street lights'
 volume.needsUpdate=true
 return volume
}

// Clothes and carried props can appear after the world was baked.
// Register only the added branch in the light field it belongs to.
export function lightNewPart(node){
 let level=node
 while(level.parent)level=level.parent
 level.userData.evening?.add(node)
}
const original=new WeakMap()
export function eveningLights(scene,renderer,quality,layout=streets){
 const gl=renderer.getContext()
 const max=gl.getParameter(gl.MAX_3D_TEXTURE_SIZE)
 const streetLevel={value:0}
 function volume(layout,list){
  return {
   streetFlux:{value:lightVolume(list,quality,max,layout)},streetLevel,
   streetOrigin:{value:new T.Vector3(...layout.minimum)},
   streetSize:{value:new T.Vector3(...layout.extent)}
  }
 }
 const town=volume(layout,scene.userData.fixtures||[])
 const reflected=quality&&scene.userData.facades?.length?facadeLight(scene.userData.facades,quality):null
 if(layout.room)Object.assign(town,layout.room.uniforms)
 if(scene.userData.clubRoom)town.clubRoom={value:scene.userData.clubRoom}
 const shaderLight=layout.room?lighting.replace('float demand=streetLevel;',layout.room.contribution):layout.neutral?lighting.replace('1.,.536,.218','.774,.892,1.').replace('1.,.614,.287','.79,.94,1.'):lighting
 const bank=scene.userData.across
 const cove=bank&&volume(hills,bank.userData.fixtures||[])
 // A material such as weathered timber may also be used in town. Keep
 // one instance per light volume, with one shader program for both.
 const across=new WeakSet(),copies=new Map()
 if(bank)bank.traverse(o=>{
  const m=o.material
  if(!(m?.isMeshStandardMaterial||m?.isMeshLambertMaterial))return
  if(!copies.has(m)){
   const copy=m.clone()
   copy.customProgramCacheKey=m.customProgramCacheKey
   copy.onBeforeCompile=m.onBeforeCompile
   copies.set(m,copy);across.add(copy)
  }
  o.material=copies.get(m)
 })
 const bound=new WeakSet()
 function bind(m){
  if(!m||bound.has(m)||!(m.isMeshStandardMaterial||m.isMeshLambertMaterial))return
  bound.add(m)
  if(!original.has(m))original.set(m,{old:m.onBeforeCompile,key:m.customProgramCacheKey()})
  const {old,key}=original.get(m)
  const local=reflected&&!across.has(m)&&m.isMeshStandardMaterial&&!m.transparent
  const finish=local?streetFinish(m):''
  m.customProgramCacheKey=()=>key+(layout.room?'-room':'-evening')+(local?'-street-sun-'+finish:'')
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r)
   if(local)reflected.apply(s,finish)
   Object.assign(s.uniforms,across.has(m)?cove:town)
   const workplace=s.uniforms.clubRoom?'#define CLUB_LAMPS\nuniform vec4 clubRoom;\n':''
   s.fragmentShader=workplace+declarations+(layout.room?.declaration||'')+s.fragmentShader.replace('#include <opaque_fragment>',shaderLight)
  }
  if(m.version)m.needsUpdate=true
 }
 function add(root){
  root.traverse(node=>{
   if(Array.isArray(node.material))node.material.forEach(bind)
   else bind(node.material)
  })
 }
 add(scene)
 for(const {surface} of scene.userData.water?.planes||[]){
  const m=surface.material
  if(!m.defines.HARBOUR)continue
  Object.assign(m.uniforms,{streetFlux:town.streetFlux,streetLevel,lampMin:town.streetOrigin,lampExtent:town.streetSize})
 }
 return {
  add,
  update(daylight,rig){
   streetLevel.value=lampLevel(daylight)
   reflected?.update(daylight,rig,scene.userData.daylight)
  },
  dispose(){town.streetFlux.value.dispose();cove?.streetFlux.value.dispose();reflected?.dispose()}
 }
}
