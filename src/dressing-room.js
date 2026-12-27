import * as T from 'three'
import {loadPeople,person} from './people.js'
import {footballer} from './squad.js'
import {roleSlot} from './formations.js'
import {clubs} from './data.js'

const {min,max,sin,cos,atan2,exp,PI}=Math
const straight=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
 new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)))
function jersey(c){
 const [,,shirt,trim]=clubs[c.club]
 return {hero:true,shirt,trim,club:clubs[c.club][1],pattern:c.club,
  name:c.name.trim().split(' ').at(-1),num:c.num}
}
function discard(node){
 if(!node.isMesh)return
 node.skeleton?.dispose()
 if(!node.material.map?.userData.keep)node.material.map?.dispose()
 node.material.dispose()
 node.geometry.dispose()
}

// A small independent scene keeps the paused town and its render targets
// untouched while the player tries a different look.
export class DressingRoom{
 constructor(canvas,still=false){
  this.canvas=canvas
  this.still=still
  const renderer=this.renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:still})
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=this.scene=new T.Scene()
  this.cam=new T.PerspectiveCamera(22,1,.04,10)
  const key=this.key=new T.DirectionalLight(0xffefe4,2.36)
  key.position.set(-1.75,3.83,2.44)
  key.target.position.set(0,1.59,0)
  key.castShadow=true
  Object.assign(key.shadow.camera,{near:1,far:6,left:-.52,right:.52,top:.52,bottom:-.52})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.set(1024,1024)
  key.shadow.bias=-.00014
  key.shadow.normalBias=.00115
  const fill=this.fill=new T.DirectionalLight(0xc5e3ff,.85)
  fill.position.set(2.65,1.82,2)
  const rim=this.rim=new T.DirectionalLight(0xb9deff,3.69)
  rim.position.set(1.47,1.98,-2.7)
  const hair=new T.DirectionalLight(0xffe3be,1.19)
  hair.position.set(-1.7,2.13,-3.16)
  this.sky=new T.HemisphereLight(0xfffaf5,0xdae4ff,.93)
  scene.add(this.sky,key,key.target,rim,fill,hair)
  this.rot=new T.Quaternion()
  this.pivot=new T.Vector3()
  this.time=0
  this.yaw=this.angle=.14
  this.pitch=this.tilt=0
  this.mode='kit'
  this.size=this.targetSize=.615
  this.bias=this.targetBias=.176
  this.zoom=1
  this.anchor=this.targetAnchor=0
  this.old=[]
 }
 async start(c){
  await loadPeople()
  if(this.closed)return
  const player=footballer(c.club,roleSlot(c.role),c)
  this.pro=person(this.scene,{...jersey(c),studio:true,portrait:true,onPitch:true,
   identity:player.id,appearance:c.appearance,skin:c.skin,hair:c.hair,age:c.age,
   height:player.height,mass:player.mass,boots:'#b3ff40'})
  if(!this.pro?.faceParts.some(o=>o.name==='head'))throw Error('3B oyuncu modeli yüklenemedi')
  this.style=c.appearance
  this.pro.motion.glance=0
  this.pro.motion.dip=.006
  this.draw(0,true)
 }
 change(appearance,kit){
  if(!this.pending)this.pending={}
  this.pending.style=appearance
  if(kit)this.pending.kit=jersey(kit)
 }
 view(mode,angle=this.angle){
  this.mode=mode
  this.angle=angle
  this.tilt=0
  this.zoom=1
  this.targetSize=mode==='full'?2.27:mode==='kit'?.615:mode==='eyes'?.225:mode==='mouth'?.234:.365
  this.targetBias=mode==='kit'?.176:mode==='full'?.048:mode==='mouth'?.27:mode==='eyes'?.005:.036
  this.targetAnchor=mode==='full'?1:0
 }
 light(kind){
  const sunset=kind==='sunset',day=kind==='day'
  this.key.color.set(sunset?0xffcca0:day?0xfff1cf:0xffefe4)
  this.key.position.set(sunset?2.61:-1.75,day?5.05:3.83,sunset?1.1:2.44)
  this.key.intensity=day?3.1:sunset?2.9:2.36
  this.key.shadow.camera.far=day?7:6
  this.key.shadow.camera.updateProjectionMatrix()
  this.rim.color.set(sunset?0xffab66:day?0xfff0d3:0xb9deff)
  this.fill.intensity=sunset?.39:day?.5:.85
  this.sky.color.set(sunset?0xa6c9ff:day?0xcce6ff:0xfffaf5)
  this.sky.groundColor.set(sunset?0xf5b18c:day?0xe6cfa8:0xdae4ff)
 }
 resize(w=this.canvas.clientWidth,h=this.canvas.clientHeight){
  if(!w||!h||w===this.w&&h===this.h)return
  this.w=w;this.h=h
  const scale=this.still?1:min(1.85,max(1.23,devicePixelRatio||1),1440/max(w,h))
  this.renderer.setSize(Math.ceil(w*scale),Math.ceil(h*scale),false)
  this.cam.aspect=w/h
  this.cam.updateProjectionMatrix()
 }
 draw(dt,snap=false){
  if(!this.pro||this.closed)return
  this.resize()
  if(!this.h)return
  const {pro:o,cam,rot,pivot}=this
  if(this.pending){
   const {style,kit}=this.pending
   this.old.push(...o.retouch(style,kit))
   this.style=style
   this.pending=null
  }
  const f=snap?1:1-exp(-14*dt)
  this.yaw+=f*atan2(sin(this.angle-this.yaw),cos(this.angle-this.yaw))
  this.pitch+=(this.tilt-this.pitch)*f
  this.size+=(this.targetSize*this.zoom-this.size)*f
  this.bias+=(this.targetBias-this.bias)*f
  this.anchor+=(this.targetAnchor-this.anchor)*f
  this.time+=dt
  o.root.rotation.y=this.yaw
  o.animate(dt,0,0,'',this.time+.6)
  // Stabilise the face for inspection, leaving respiration and blinks live.
  o.head.parent.getWorldQuaternion(rot)
  rot.invert().multiply(o.root.quaternion).multiply(straight)
  o.head.quaternion.slerp(rot,.97)
  o.head.updateWorldMatrix(true,false)
  pivot.set(.11,.018,0).applyMatrix4(o.head.matrixWorld)
  const height=max(this.size,.245/cam.aspect,.65*this.anchor/cam.aspect)
  const cy=(pivot.y-height*this.bias)*(1-this.anchor)+this.anchor*.95
  const cx=pivot.x*(1-this.anchor),cz=pivot.z*(1-this.anchor)
  const distance=height/(2*Math.tan(PI*cam.fov/360))
  cam.position.set(cx,cy+sin(this.pitch)*distance,cz+cos(this.pitch)*distance)
  cam.lookAt(cx,cy,cz)
  this.renderer.render(this.scene,cam)
  for(const old of this.old)discard(old)
  this.old.length=0
 }
 dispose(){
  this.closed=true
  for(const old of this.old)discard(old)
  this.scene.traverse(discard)
  this.key.shadow.dispose()
  this.renderer.dispose()
  this.renderer.forceContextLoss()
 }
}
