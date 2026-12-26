import {T,scene,group,cyl,box,beam,flat,finish,batch,label,mesh,PI,sin,cos,hypot,abs,max,min} from './engine.js'
import {onBeach,beachDepth,sandHeight,shore,waveHeight,poolLevel,seaLevel,swimBounds,nearestLadder,seaLadders,floatBody} from './waves.js'
import {sound} from './audio.js'
import {extension} from './lots.js'
import {launch} from './open-water.js'
import {landing} from './voyage.js'
import {dampness} from './rain-kit.js'

// Keep the pool obstacles in the routing grid. Entering the water switches
// the swimmer to the inside of the coping without opening a path for NPCs.
const pools=extension.filter(l=>l.villa).map(({u,v,b})=>({
 x:u+4.55*b,z:v+4.545*b,b,exitX:u+1.03*b,exitZ:v+4.545*b
}))
export const swimStops=[['beach','Bebek Plajı · Yüzme parkuru',launch.x,launch.z],['sea','Deniz merdiveni',seaLadders[0],24.7],['pool','Sedir · Havuz',pools[0].exitX,pools[0].exitZ]]
export function quay(world){
 const q=group(world.static),iron='#263336',steel=finish('polished','#c4d0ce')
 for(const [x,w] of [[-61.25,7.5],[20,95]])box(q,w,1.47,.38,x,-.74,25.61,finish('masonry','#9b917e',w*.48,1))
 for(let x=-65;x<=65;x+=2.5){
  if(x>=-57.5&&x< -27.5||x<=landing.x&&landing.x<x+2.5)continue
  const gap=seaLadders.includes(x)
  if(!gap)cyl(q,.047,.06,1.1,x,.53,25.75,iron)
  const a=x+(gap?.77:0),b=x+2.5-(seaLadders.includes(x+2.5)?.77:0)
  for(const y of [.39,.7,1.05])box(q,b-a,.038,.044,(a+b)/2,y,25.75,iron)
 }
 for(const x of seaLadders){
  world.hotSpot(x,25.09,'sea','Denize gir',1.85)
  for(const s of [-1,1]){
   const u=x+s*.74
   cyl(q,.058,.064,1.16,u,.55,25.75,iron)
   cyl(q,.039,.039,2.11,u,-.28,26.25,steel)
   beam(q,[u,.76,26.25],[u,1.1,25.75],.04,steel)
   box(q,.13,.07,.14,u,1.12,25.75,'#ffc25c')
  }
  for(let j=0;j<5;j++)box(q,1.46,.066,.22,x,-.05-j*.29,26.19,steel)
  mesh(q,new T.TorusGeometry(.31,.078,7,26),'#e25726',x+1.56,.69,25.6)
  for(const s of [-1,1])for(const k of [-1,1])box(q,.16,.083,.16,x+1.56+s*.22,.69+k*.22,25.6,'#fff4da').rotation.z=s*k*PI/4
  box(q,1.3,.343,.054,x-1.58,.76,25.75,steel)
  for(const side of [-1,1])label(q,'YÜZME',1.26,.31,x-1.58,.76,25.75+.03*side,'#194958','#fff7cf',side<0?PI:0)
 }
 const floats=new T.InstancedMesh(new T.SphereGeometry(.18,9,6),flat('#ffc053'),41)
 const m=new T.Matrix4()
 floats.instanceMatrix.setUsage(T.DynamicDrawUsage)
 // Sample the surface at the swim boundary without rebuilding any meshes.
 world.moveBuoys=(time,wind)=>{
  for(let j=0;j<41;j++){
   // Leave the western slip open. Its first two floats run along
   // the side of the channel, clear of the bow.
   const x=j<2?-51.39:-56.8+j*2.77,z=49.36-max(0,2-j)*3.38
   floats.setMatrixAt(j,m.makeTranslation(x,seaLevel+.04+waveHeight(false,x,z,time,wind),z))
  }
  floats.instanceMatrix.needsUpdate=true
 }
 world.moveBuoys(0,0)
 q.add(floats)
 batch(q)
 pools.forEach((p,i)=>world.hotSpot(p.exitX,p.exitZ,'pool:'+i,'Havuza gir',1.3))
}

function clothes(avatar){
 const dry=new WeakMap()
 return wet=>{
  avatar.actor?.traverse(o=>{
   if(!o.isMesh||o.userData.shelved||!o.material.name.endsWith('_body'))return
   const mat=o.material
   if(!dry.has(mat))dry.set(mat,{color:mat.color.clone(),rough:mat.roughness})
   const base=dry.get(mat)
   mat.color.copy(base.color).multiplyScalar(1-.47*wet)
   mat.roughness=base.rough*(1-.54*wet)
  })
 }
}

// Each footfall stamps a single tapered sole and droplets. All footprints
// share geometry and one draw, with age evaluated in the shader.
function footprints(){
 const count=40,g=new T.PlaneGeometry(.26,.39).rotateX(-PI/2)
 const times=new T.InstancedBufferAttribute(new Float32Array(count*2),2)
 g.setAttribute('born',times)
 const clock={value:0}
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock},vertexShader:`
  attribute vec2 born;
  uniform float clock;
  varying vec2 st;
  varying float fade;
  void main(){
   fade=born.y*(1.-smoothstep(2.,13.,clock-born.x));
   st=uv*2.-1.;
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
  }`,fragmentShader:`
  varying vec2 st;
  varying float fade;
  void main(){
   float r=min(length((st-vec2(0.,-.32))*vec2(2.2,2.19)),length((st-vec2(.024,.44))*vec2(2.57,3.46)));
   r=min(r,length((st-vec2(.62,-.51))*11.));
   r=min(r,length((st-vec2(-.51,.28))*14.));
   gl_FragColor=vec4(.016,.057,.073,fade*(1.-smoothstep(.83,1.06,r))*.67);
   #include <colorspace_fragment>
  }`})
 const o=new T.InstancedMesh(g,mat,count),transform=new T.Matrix4()
 o.frustumCulled=false;o.visible=false;o.renderOrder=2;scene.add(o)
 let ptr=0,last=-99,side=1
 return (dt,c,angle,stamp,y,foot)=>{
  clock.value+=dt
  if(stamp){
   side=foot||-side;last=clock.value
   transform.makeRotationY(angle+.085*side).setPosition(c.x+side*.106*cos(angle),y,c.z-side*.106*sin(angle))
   o.setMatrixAt(ptr,transform)
   times.setXY(ptr,last,c.wetness)
   ptr=(ptr+1)%count
   times.needsUpdate=o.instanceMatrix.needsUpdate=true
  }
  o.visible=clock.value-last<13
 }
}

// One short-lived instanced spray follows the most recent hand entry.
// Free flight uses metres and seconds, and stops at the local surface.
function spray(){
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,5,4),
  new T.MeshBasicMaterial({color:0xc9f3fb,transparent:true,opacity:.66,depthWrite:false}),24)
 const transform=new T.Matrix4()
 let age=0,force=0
 drops.visible=false;drops.frustumCulled=false
 drops.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(drops)
 return {
  emit(ring,y){
   drops.position.set(ring.x,y,ring.y)
   force=ring.w;age=0;drops.visible=true
  },
  step(dt){
   if(!drops.visible)return
   age+=dt
   let n=0
   for(let i=0;i<24;i++){
    const v=.68+.074*i
    const y=age*(v*force-4.905*age)
    if(y<0)continue
    const r=.03+(.53+.18*(i%6))*age
    const size=(.006+.0027*(i%4))*force
    transform.makeScale(size,1.58*size,size).setPosition(r*sin(i*2.4),y,r*cos(i*2.4))
    drops.setMatrixAt(n++,transform)
   }
   drops.instanceMatrix.needsUpdate=true;drops.count=n;drops.visible=n>0
  }
 }
}

export class Swimming{
 constructor(world){
  this.world=world
  this.clothes=clothes(world.player)
  this.print=footprints()
  this.bob={};this.stroke=0;this.entry=false;this.drive=0
  if(!world.home)this.spray=spray()
  this.water=scene.userData.water?.planes.filter(w=>w.pool)
  this.sea=scene.userData.water?.planes.find(w=>!w.pool)
  const c=world.c
  if(world.home||c.swim&&!this.contains(c.x,c.z))delete c.swim
 }
 get active(){return !!this.world.c.swim}
 get pool(){return pools[this.world.c.swim?.split(':')[1]]}
 contains(x,z){
  return (this.world.c.swim==='sea'||!!this.pool)&&swimBounds(this.pool,x,z)
 }
 ladder(){
  const c=this.world.c
  if(c.swim==='sea'&&c.x< -27.5)return {x:min(-29,c.x),z:shore(c.x)+4.87,name:'Kumsal'}
  return this.pool?{x:this.pool.exitX,z:this.pool.exitZ,name:'Havuz kenarı'}:{x:nearestLadder(c.x),z:26.72,name:'Merdiven'}
 }
 spot(){
  const c=this.world.c,{x,z}=this.ladder()
  if(c.swim==='sea'&&c.x< -27.5)return null
  if(this.pool||hypot(c.x-x,c.z-z)<1.86)return {id:'dry',name:this.pool?'Havuzdan çık':'Merdivenden çık'}
  return null
 }
 change(spot){
  const w=this.world,c=w.c
  if(w.companion)return 'Önce arkadaşınla yürüyüşünü tamamla.'
  if(c.hand!=null)return 'Yüzmek için önce elini boşalt.'
  if(this.active){
   const exit=this.ladder()
   c.x=exit.x;c.z=this.pool?exit.z:24.85
   w.yaw=this.pool?-this.pool.b*PI/2:0
   delete c.swim
   this.bob={}
  }else{
   c.swim=spot.id
   const p=this.pool
   c.x=p?p.x-p.b*1.7:spot.x;c.z=p?p.z:27.16
   w.yaw=p?p.b*PI/2:PI
   this.bob={y:(p?poolLevel:seaLevel)+.17,v:-2.4}
   this.stroke=0;this.entry=true
  }
  c.wetness=1;c.yaw=w.yaw;w.jump=w.pace=0;w.ready=false;w.pose=''
  w.player.root.rotation.y=PI-w.yaw
  sound('splash')
  w.update(.001,{},w.clock)
  return this.active?'WASD ile yüz · Shift ile hızlan · E ile çık':'Kıyafetlerin ıslandı.'
 }
 // Wading is continuous on the beach. Use hysteresis at chest depth so
 // small changes in the terrain do not alternate poses every frame.
 shoreline(){
  const w=this.world,c=w.c
  if(w.home||!onBeach(c.x,c.z))return
  const depth=beachDepth(c.x,c.z)
  if(!c.swim&&depth>1.22){
   c.swim='sea';this.bob={};this.entry=true;w.jump=0;w.pose='';sound('splash')
  }else if(c.swim==='sea'&&depth<1.1){
   delete c.swim
   this.bob={}
  }
  if(depth>.04)c.wetness=max(c.wetness||0,min(1,depth+.29))
 }
 ripple(surface,x,z,power,spray){
  const time=this.world.weather.climate.age
  const rings=surface.surface.material.uniforms.wake.value,ring=rings.pop()
  ring.set(x,z,time,power)
  rings.unshift(ring)
  if(surface===this.sea)this.world.harbour?.lights?.splash(x,z,power)
  if(spray)this.spray.emit(ring,surface.y+waveHeight(!!this.pool,x,z,time,this.world.weather.climate.now.wind))
 }
 update(dt,actual,angle,jump,atmosphere){
  const w=this.world,c=w.c,root=w.player.root
  const p=this.pool
  if(w.moveBuoys&&c.z> -16)w.moveBuoys(w.weather.climate.age,atmosphere.wind)
  root.rotation.order='YXZ'
  root.rotation.x=0
  w.player.shade.visible=!this.active
  if(this.active){
   const surface=p?this.water[+c.swim.slice(5)]:this.sea
   const time=w.weather.climate.age
   const target=surface.y+waveHeight(!!p,c.x,c.z,time,atmosphere.wind)
   this.drive+=(min(1,actual/1.15)-this.drive)*(1-Math.exp(-dt*5.4))
   const rate=.32+.22*this.drive+.211*actual
   const phase=this.stroke
   this.stroke+=rate*dt
   if(this.entry||Math.floor(phase*2)!==Math.floor(this.stroke*2)){
    const side=this.entry?0:(Math.floor(this.stroke*2)%2?-1:1)*(.43-.165*this.drive)
    const reach=this.entry?0:.17+.54*this.drive
    this.ripple(surface,c.x+side*cos(angle)+reach*sin(angle),c.z-side*sin(angle)+reach*cos(angle),
     this.entry?1.18:.18+.41*actual,actual>.18||this.entry)
    if(!this.entry&&actual>.18)sound('stroke')
    this.entry=false
   }
   const lean=.193+1.103*this.drive
   const breath=max(0,cos(this.stroke*2*PI-4.7))**4*this.drive
   const line=floatBody(this.bob,target,dt)+sin(this.stroke*4*PI)*.022+.048*breath
   const reach=1.3*sin(lean)
   root.rotation.x=lean
   root.position.set(c.x-reach*sin(angle),line-1.436*cos(lean)-.07*sin(lean),c.z-reach*cos(angle))
   this.eye=line+.254
   c.wetness=1
  }else{
   this.drive*=Math.exp(-dt*8)
   c.wetness=dampness(c.wetness,dt,atmosphere.daylight,w.exposure||0,w.umbrella?.cover,w.grasp.outfit==='rain')
  }
  this.spray?.step(dt)
  if(this.lastWet!==c.wetness||this.lastLayer!==w.grasp.outfit){
   this.lastLayer=w.grasp.outfit
   this.clothes(this.lastWet=c.wetness||0)
  }
 }
 footprint(dt,angle,step,side){
  const w=this.world,c=w.c
  const sandy=!w.home&&onBeach(c.x,c.z)
  const depth=step&&sandy?beachDepth(c.x,c.z):0
  const stamp=step&&c.wetness>0&&depth<.01
  if(depth>.025&&!this.active){
   const x=c.x+.109*side*cos(angle)+.15*sin(angle),z=c.z-.109*side*sin(angle)+.15*cos(angle)
   const power=step==='land'?1:step==='run'?.77:.45
   this.ripple(this.sea,x,z,power*(1-.32*depth),depth<.78)
  }
  const deck=!w.home&&c.z< -70&&pools.some(a=>abs(c.x-a.x)<3.3&&abs(c.z-a.z)<3.48)
  this.print(dt,c,angle,stamp,sandy?Math.max(sandHeight(c.x,c.z)+.014,w.sand.height(c.x,c.z)+.014):deck?.079:w.home?.023:.026,side)
 }
}
