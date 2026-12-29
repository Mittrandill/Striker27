import {carBulbs} from './road-light.js'
import {surfaceWeather} from './weather-surfaces.js'
import {registerDetail} from './human-detail.js'
import {fittedHead,headProfile,skinTone} from './heads.js'
import {appearance} from './identity.js'
import {hairTones} from './groom.js'
import {cars} from './car-specs.js'
import {dutyColor} from './service-shirt.js'
import {preserveDetail} from './texels.js'
import {T,PI,group,box,blob,label,batch,floor,canvasMat,ell,beam,cyl,quality,finish} from './engine.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import coupe from '../models/m4.glb'
import sedan from '../models/w212.glb'
import mini from '../models/mini.glb'
import fiat from '../models/fiat.glb'

import m4Far from '../models/lod/m4.glb'
import w212Far from '../models/lod/w212.glb'
import miniFar from '../models/lod/mini.glb'
import fiatFar from '../models/lod/fiat.glb'
const distant={m4:{data:m4Far},w212:{data:w212Far},mini:{data:miniFar},fiat:{data:fiatFar}}

// All four meshes face +X and have ground at y=0. See models/CREDITS.md.
const models={
 m4:{data:coupe,...cars.m4},
 w212:{data:sedan,...cars.w212},
 mini:{data:mini,...cars.mini},
 fiat:{data:fiat,...cars.fiat}
}
import {finishes as fleet} from './motor-pool.js'
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
function loadModel(spec){
 // Decode one copy per model. Clones share immutable textures and geometry.
 return spec.ready??=loader.parseAsync(spec.data.buffer,'').then(({scene})=>{
  scene.traverse(o=>{
   if(!o.isMesh)return
   const m=o.material
   for(const map of Object.values(m))if(map?.isTexture){
    map.anisotropy=4
    map.userData.keep=true
   }
   if(m.transparent){m.depthWrite=false;m.side=T.FrontSide}
   m.envMapIntensity=m.name==='glass'?1.85:1.18
   preserveDetail(m)
   o.castShadow=!m.transparent
   o.receiveShadow=true
  })
  return scene
 })
}
function paint(color,body,taxi,parked,dents,spec){
 const m=quality?new T.MeshPhysicalMaterial({
  color,metalness:.35,roughness:.31,clearcoat:.91,clearcoatRoughness:.16,envMapIntensity:1.35
 }):new T.MeshStandardMaterial({color,metalness:.13,roughness:.36})
 // Project the belt and lower-panel road dust in vehicle space, before the
 // chassis moves. The loader retains meshopt's per-node quantization transform.
 m.customProgramCacheKey=()=>dents?'ownerPaint':taxi?'taxiPaint':'carPaint'
 m.onBeforeCompile=shader=>{
  shader.uniforms.surfaceWeather=surfaceWeather
  if(dents){
   shader.uniforms.dents={value:dents}
   shader.uniforms.hullScale={value:new T.Vector2(cars.m4.length/spec.length,cars.m4.width/spec.width)}
  }
  shader.uniforms.retention={value:parked?1:.56}
  shader.uniforms.chassis={value:new T.Vector4(...body.position.toArray(),body.scale.x)}
  shader.vertexShader='uniform vec4 chassis; varying vec3 vCar; varying float catchSnow;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vCar=position*chassis.w+chassis.xyz;
   catchSnow=smoothstep(.19,.91,normal.y);
  `)
  shader.fragmentShader='uniform vec4 surfaceWeather; uniform float retention; varying float catchSnow; varying vec3 vCar;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float footprint=length(fwidth(vCar));
   float metallicGrain=fract(sin(dot(floor(vCar*613.),vec3(17.12,11.73,37.84)))*3973.);
   diffuseColor.rgb*=1.+(metallicGrain-.5)*.17*(1.-smoothstep(.001,.007,footprint));
   float dirt=1.0-smoothstep(.12,.44,vCar.y);
   float grains=fract(sin(dot(floor(vCar.xy*480.),vec2(19.82,43.24)))*17983.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.205,.155,.104),dirt*(.05+.14*grains));
   float powder=surfaceWeather.y*retention;
   float flakes=powder*(catchSnow+.31*dirt)*(.89+.11*sin(vCar.x*17.+vCar.z*12.));
   float coat=smoothstep(.026,.67,flakes-.112*grains);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.81,.915)*(.94+.1*metallicGrain),coat);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.307,.33),dirt*powder*grains*.59);
  `+(taxi?`
   vec2 stripe=vec2(vCar.x,vCar.y-.795+.028*vCar.x);
   if(abs(vCar.z)>.76 && abs(stripe.x)<1.76 && abs(stripe.y)<.049){
    float checker=mod(floor(stripe.x/.04)+floor(stripe.y/.04),2.);
    if(abs(stripe.y)>.04||checker<.5)diffuseColor.rgb=vec3(.011,.032,.074);
   }
  `:''))
  if(dents){
   shader.vertexShader='uniform vec2 hullScale; uniform vec4 dents; varying float scuff;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    vec2 ends=smoothstep(vec2(1.53),vec2(2.32),vec2(vCar.x,-vCar.x)*hullScale.x)*dents.xy;
    vec2 sides=smoothstep(vec2(.63),vec2(.94),vec2(-vCar.z,vCar.z)*hullScale.y)*dents.zw;
    sides*=1.-smoothstep(.95,1.39,vCar.y);
    float crease=.65+.25*sin(vCar.y*31.+vCar.z*9.)+.1*cos(vCar.x*17.);
    scuff=max(max(ends.x,ends.y),max(sides.x,sides.y));
    transformed.x+=(ends.y-ends.x)*.22*crease/chassis.w;
    transformed.z+=(sides.x-sides.y)*.117*crease/chassis.w;
    transformed.y+=scuff*.048*sin(14.*vCar.x+10.*vCar.z)/chassis.w;
    #include <project_vertex>
   `)
   shader.fragmentShader='varying float scuff;\n'+shader.fragmentShader.replace('#include <alphamap_fragment>',`
    float scrape=sin(vCar.y*339.+vCar.x*15.+vCar.z*22.+2.*sin(vCar.z*14.));
    float chip=smoothstep(.67,1.,scuff*(grains*.72+.71+.24*scrape));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.16,.15)*(.67+scrape*.28),chip);
    #include <alphamap_fragment>
   `)
  }
  shader.fragmentShader=shader.fragmentShader.replace('#include <metalnessmap_fragment>',`
   #include <metalnessmap_fragment>
   metalnessFactor*=1.-coat;
   roughnessFactor=mix(roughnessFactor,.9,coat);
  `)
 }
 return m
}
function roofSign(q){
 const ink='#171e26',yellow=finish('enamel','#ffbf27')
 box(q,.22,.039,.586,-.098,1.449,0,ink,.015)
 box(q,.18,.157,.531,-.098,1.537,0,yellow,.036)
 for(const s of [-1,1])label(q,'TAKSİ',.479,.139,-.098+s*.092,1.535,0,null,ink,s*PI/2)
}
// Driver eye level, headlamp and tail lamp centres in vehicle-local metres.
const mounts={
 m4:  [[.058,1.118,-.379],[2.114,.691,.648],[-2.252,.899,.691]],
 w212:[[.052,1.151,-.36],[2.175,.709,.648],[-2.329,.826,.667]],
 mini:[cars.mini.seat,cars.mini.head,cars.mini.tail],
 fiat:[cars.fiat.seat,cars.fiat.head,cars.fiat.tail]
}
export function driver(parent,pos,index,identity=800+index,owner){
 const q=group(parent,...pos),shirt=['#263b54','#a5a599','#513844'][index%3]
 q.userData.identity=identity
 const profile=headProfile(identity,owner?.appearance,owner?.age)
 const a=appearance({identity,hair:index%4,hero:identity<192})
 const skin=profile?skinTone(profile).getHex():['#b27650','#854f38','#d29874','#dea485','#a66144'][index%5]
 ell(q,.136,.301,.202,-.06,-.386,0,dutyColor(identity)||shirt).rotation.z=.17
 cyl(q,.049,.071,.138,-.026,-.166,0,skin)
 if(!profile){
  const hair=hairTones[index%4]
  const width=.093+.01*a.width,height=.138+.012*a.chin,eyes=.034+.005*a.eyes
  const depth=.111+.007*a.cheek
  ell(q,depth,height,width,0,-.004,0,skin)
  ell(q,.118,.085+.018*a.temple,width+.01,-.024,.071+.009*a.brow,0,hair)
  ell(q,.073,.108,width,-.063,.021,0,hair)
  ell(q,.027+.007*a.bridge,.031,.021+.004*a.nose,depth-.008,-.013,0,skin)
  ell(q,.009,.005,.029+.006*a.lip,depth*.91,-.057,0,'#633426',8)
  if(a.beard>.4)ell(q,depth*.76,.047,width*(.71+.09*a.jaw),.014,-height*.68,0,hair,9)
  for(const s of [-1,1]){
   ell(q,.012,.008,.011,depth-.01,.006,s*eyes,'#211c18',6)
   ell(q,.009,.004,.021,depth-.011,.023+.005*a.brow,s*eyes,hair,7).rotation.x=s*.22*a.tilt
  }
 }
 for(const s of [-1,1]){
  beam(q,[-.044,-.219,s*.186],[.077,-.429,s*.228],.057,shirt)
  beam(q,[.077,-.429,s*.228],[.353,-.307,s*.166],.041,skin)
  ell(q,.057,.046,.04,.353,-.307,s*.166,skin,8)
 }
 batch(q)
 if(profile){
  // Drivers look along the vehicle's local X axis. Keep the morphing
  // parts out of the static cabin batch. The far proxy has no passenger.
  const swivel=group(q,-.022,.007-profile.level,0)
  const mount=group(swivel)
  mount.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(
   new T.Vector3(0,1,0),new T.Vector3(1,0,0),new T.Vector3(0,0,-1)))
  const vehicle=parent.parent
  a.deferHair=!!vehicle?.parent?.isScene
  const face=fittedHead(mount,[],profile,a,{value:0})
  // The cabin mount uses seat coordinates. Measure screen detail from
  // the vehicle root in world space so zoom retains the driver's haircut.
  if(a.deferHair)registerDetail(vehicle.parent,vehicle,face.parts,false,q)
  face.pose(.065,0,0,0)
  face.look(0,0,0)
  let time=identity*.617
  q.userData.observe=(dt,curve)=>{
   time+=dt
   const focus=Math.max(-.21,Math.min(.21,curve))
   swivel.rotation.y+=(focus-swivel.rotation.y)*Math.min(1,dt*5)
   const blink=Math.max(0,1-Math.abs(time%4.73-2.1)*11)
   face.look(blink,focus*.55,-.025)
  }
 }
 return q
}
const beams=new Map()
export function movingLights(parent,head,tail){
 const q=group(parent)
 q.userData={head,tail}
 carBulbs(q,head,tail,surfaceWeather)
 // Project two widening pools along the car's forward axis. Their falloff
 // is baked once per beam width, without a dynamic light for every vehicle.
 if(!beams.has(head[2])){
  const spill=canvasMat(256,128,(g,w,h)=>{
   const pixels=g.createImageData(w,h)
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const d=x/w*9,z=Math.abs((y/h-.5)*5)
    const spread=.34+d*.184,offset=(z-head[2])/spread
    const a=Math.exp(-offset*offset*1.5)*Math.min(1,d*1.5)*Math.pow(1-d/9,1.76)
    pixels.data.set([255,236,198,Math.round(83*a)],(x+w*y)*4)
   }
   g.putImageData(pixels,0,0)
  },true,true)
  spill.blending=T.AdditiveBlending
  spill.map.userData.keep=true
  beams.set(head[2],spill)
 }
 floor(q,9,5,head[0]+4.49,.018,0,beams.get(head[2]))
 q.visible=false
 return q
}

// A 2048 sun map covers forty metres. Keep the traffic silhouette, but
// don't render the seats, hubcaps, plates and tyre treads into it again.
// The player's own car has movable parts and continues to cast them all.
const silhouettes=new WeakMap()
function trafficShadow(group,template){
 let geo=silhouettes.get(template)
 if(!geo){
  template.updateWorldMatrix(false,true)
  const vertices=[],indices=[],p=new T.Vector3()
  template.traverse(o=>{
   if(!o.castShadow||!o.isMesh)return
   const {index,attributes:{position}}=o.geometry
   const base=vertices.length/3
   for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld)
    vertices.push(p.x,p.y,p.z)
   }
   for(let i=0;i<(index?.count||position.count);i++)indices.push(base+(index?index.getX(i):i))
  })
  if(!vertices.length)return
  geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setIndex(indices);geo.computeBoundingSphere()
  silhouettes.set(template,geo)
 }
 group.traverse(o=>{o.castShadow=false})
 const occluder=new T.InstancedMesh(geo,new T.MeshBasicMaterial(),1)
 occluder.boundingSphere=geo.boundingSphere
 occluder.castShadow=true
 // Only submit the instance in the directional light's depth pass.
 occluder.count=0
 occluder.onBeforeShadow=()=>{occluder.count=1}
 occluder.onAfterShadow=()=>{occluder.count=0}
 group.add(occluder)
}

export function car(parent,index,parked=false,owner=false,record){
 const q=group(parent),[id,color]=fleet[index],spec=models[id],taxi=index===2
 const {length,width}=spec
 q.name=id
 const plate=owner?'PA 27 SK':record?.plate
 q.userData={wheels:[],length,width,parked,taxi,registration:record,ownerId:owner?'player':record?.id,plateText:plate}
 const contacts=parent.userData.contacts
 if(contacts)contacts.cars.push(q)
 else blob(q,0,.003,0,length*1.46,width*1.57,.95)
 const local=group(q)
 q.userData.ready=Promise.all([loadModel(spec),loadModel(distant[id])]).then(([template,proxy])=>{
  const far=proxy.clone(true)
  far.traverse(o=>{
   if(o.isMesh&&o.material.name==='coat'){
    o.material=o.material.clone()
    o.material.color.set(color)
   }
  })
  q.add(far)
  far.visible=false
  q.userData.far=far
  q.userData.local=local
  const model=template.clone(true),body=model.getObjectByName('body')
  if(owner)q.userData.dents=new T.Vector4(0,0,0,0)
  const coat=paint(color,body,taxi,parked,q.userData.dents,spec)
  for(const part of model.children.slice()){
   if(!part.name.startsWith('wheel'))continue
   const hub=part.userData.pivot
   const mount=group(model,hub[0],hub[1],part.position.z)
   const pivot=group(mount)
   pivot.userData.radius=mount.position.y
   part.position.sub(mount.position)
   pivot.add(part)
   q.userData.wheels.push(pivot)
   if(!contacts)blob(local,mount.position.x,.005,mount.position.z,.92,.49,.84)
  }
  body.traverse(o=>{
   if(!o.isMesh)return
   if(q.userData.dents&&o.material.name==='paint')o.userData.paintwork=true
   if(o.material.name==='paint'||o.material.name==='overlay')o.material=coat
  })
  if(taxi)roofSign(q)
  if(plate){
   const [x,y]=({m4:[2.415,.439],w212:[2.424,.455],mini:[1.522,.371],fiat:[1.47,.388]})[id]
   const mount=group(local,x,y,0)
   if(q.userData.dents)q.userData.plate=mount
   box(mount,.027,.144,.561,-.011,0,0,'#12171c',.009)
   label(mount,plate,.52,.113,.006,0,0,'#f6f6e9','#15191c',PI/2)
   box(mount,.005,.113,.044,.009,0,.241,'#133a87')
  }
  if(!parked||record){
   const [seat,head,tail]=mounts[id]
   q.userData.driver=driver(local,seat,index,record?.id)
   q.userData.lights=movingLights(q,head,tail)
   if(record)q.userData.driver.visible=!q.userData.parked
   if(taxi){
    const riders=new Map()
    q.userData.passenger=(id,dt,turn)=>{
     if(id!=null&&!riders.has(id))riders.set(id,driver(local,[-.843,seat[1]+.011,.386],id%3,id))
     for(const [key,rider] of riders){
      rider.visible=id===key&&!q.userData.parked
      if(rider.visible)rider.userData.observe?.(dt,-turn*.531)
     }
    }
   }
  }
  local.add(model)
  if(quality===1&&!owner)trafficShadow(local,proxy)
 })
 return q
}

// Use a small hysteresis band so a camera at the threshold does not flip meshes.
export function showCar(p,distance){
 p.visible=distance<(quality?56:46)
 const {far,local}=p.userData
 if(!p.visible||!far)return
 const limit=quality===2?24:quality?(p.userData.parked?18:13):7.8
 far.visible=distance>limit+(far.visible?-1:1)
 local.visible=!far.visible
}
