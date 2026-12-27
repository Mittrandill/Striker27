import {T,renderer,draw,cam,arc,PI,V,abs,hypot,min,max,ease} from './engine.js'
import {clamp} from './data.js'
import {films,subjects} from './postcards.js'
import {mill,arches} from './valley-layout.js'
import {lanternRock} from './kayak.js'
import {snapshot} from './table-view.js'

// The viewfinder and saved picture use the same 8:5 crop, including portrait
// screens. Keep its vertical field of view constant when resizing.
const aspect=1.6,wide=Math.tan(PI*.15)
const point=V()
// Same world-space anchors on foot and aboard the ferry. Only the
// western beach and the boat get a clear line past the western pylon.
export const straitSights=[
 ['bridge',-32.54,14.6,84.74,30,106,-1],
 ['bridge',52.54,14.6,97.26,30,106,1],
 ['lighthouse',lanternRock.x,5.927,lanternRock.z,12,75],
 ['fortress',-54.16,8.826,135.45,25,125]
]
export function subjectsNear(w,eye,zoom){
 const list=[]
 function add(id,x,y,z,size,maxRange,anchor=0){
  point.set(x,y,z)
  const range=eye.distanceTo(point)
  if(range>maxRange||range<.42||w.throughWall?.(eye,point))return
  const yaw=Math.atan2(x-eye.x,eye.z-z)
  const pitch=Math.atan2(y-eye.y,hypot(x-eye.x,z-eye.z))
  point.project(cam)
  const u=point.x*max(1,cam.aspect/aspect),v=point.y*max(1,aspect/cam.aspect)
  const visible=point.z<1&&point.z>0&&abs(u)<.61&&abs(v)<.68
  const scale=size*zoom/(range*wide*2)
  const score=visible&&scale>.085?hypot(u,v):Infinity
  list.push({id,yaw,pitch,range,anchor,zoom:clamp(.58*range*wide*2/size,1,3.6),score})
 }
 const cat=w.catSpot
 if(cat?.open())add('cat',cat.x,w.home?.42:.321,cat.z,.64,6.5)
 if(!w.home){
  if(eye.z> -32&&eye.z< -8)add('clock',0,8.91,-32.73,8.1,25)
  if(eye.z> -121&&eye.z< -99)add('station',0,5.53,-121.72,6.19,23)
  if(eye.z<arches.z-7.8&&eye.z> -57&&Math.abs(eye.x-arches.x)<21)
   add('aqueduct',arches.x,4.231,arches.z-1,12.82,42)
  if(eye.z>mill.z+8&&eye.z< -58&&Math.abs(eye.x-mill.x)<25)
   add('windmill',mill.x,7.278,mill.z+3.19,14.754,55)
  if(eye.z>=17){
   const {x,z}=w.wharf.keeper.root.position
   if(eye.z<z)add('fishmonger',x,1.39,z,1.48,8)
   const boat=w.harbour.ferry.position
   add('boat',boat.x,2.32,boat.z,10,68)
   for(const p of straitSights)if(p[0]==='bridge'||eye.x<-24)add(...p)
  }
 }
 return list
}
export function captureFrame(canvas,film,verticalFov){
 const frame=()=>{draw();return snapshot(canvas,800,500,films[film][1])}
 if(min(canvas.width,canvas.height*aspect)>=1200)return frame()
 // Render the actual crop once at print resolution, independent of device
 // pixel density. Keep the active lens, exposure and pose intact.
 const {x,y}=renderer.getSize(new T.Vector2())
 const ratio=renderer.getPixelRatio(),before=cam.aspect,vertical=cam.fov
 try{
  renderer.setDrawingBufferSize(1280,800,1)
  cam.aspect=aspect;cam.fov=verticalFov
  cam.updateProjectionMatrix()
  return frame()
 }finally{
  renderer.setDrawingBufferSize(x,y,ratio)
  cam.aspect=before;cam.fov=vertical;cam.updateProjectionMatrix()
 }
}
export function cameraMode(w,canvas){
 const fov=cam.fov,oldFilter=canvas.style.filter
 const s={yaw:w.yaw,pitch:clamp(-w.pitch,-.36,.4),zoom:1,height:1.57,low:false,film:0,grid:true,
  keys:{},near:[],selected:null,subject:'',shot:null}
 s.step=dt=>{
  if(s.shot)return
  const held=k=>s.keys[k]?1:0
  const dx=held('ArrowRight')-held('ArrowLeft'),dy=held('ArrowUp')-held('ArrowDown')
  if(dx||dy)s.turn(dx*dt*1.16,dy*dt*.89)
  s.height=ease(s.height,s.low?.61:1.57,10,dt)
 }
 s.turn=(dx,dy)=>{
  s.selected=null
  s.yaw+=dx/s.zoom;s.pitch=clamp(s.pitch+dy/s.zoom,-1.35,1.32)
 }
 s.focus=()=>{
  if(!s.near.length)return
  const i=s.near.findIndex(p=>p.id===s.selected)
  // The first tap follows the viewfinder label. Later taps cycle
  // through the other subjects, even if they are outside the crop.
  const current=!s.selected&&s.near.find(p=>p.id===s.subject)
  const next=current||s.near[(i+1)%s.near.length]
  s.selected=next.id;s.anchor=next.anchor;s.low=next.id==='cat'
  s.zoom=next.zoom
 }
 s.lens=delta=>s.zoom=clamp(s.zoom+delta,1,3.6)
 s.tint=()=>{
  s.film=(s.film+1)%films.length
  canvas.style.filter=films[s.film][1]
 }
 s.capture=()=>{
  s.view(w,0)
  return captureFrame(canvas,s.film,360/PI*Math.atan(wide/s.zoom))
 }
 s.view=(w,dt)=>{
  const {root}=w.player
  root.visible=false
  cam.position.copy(root.position)
  cam.position.y+=s.height
  const lens=360/PI*Math.atan(wide/s.zoom*max(1,aspect/cam.aspect))
  if(cam.fov!==lens){cam.fov=lens;cam.updateProjectionMatrix()}
  const target=s.near.find(p=>p.id===s.selected)
  if(target){
   const rate=1-Math.exp(-dt*10)
   s.yaw+=arc(s.yaw,target.yaw)*rate
   s.pitch=ease(s.pitch,target.pitch,10,dt)
  }
  cam.rotation.set(s.pitch,-s.yaw,0,'YXZ')
  cam.updateMatrixWorld(true)
  const all=subjectsNear(w,cam.position,s.zoom).sort((a,b)=>a.range-b.range)
  // Keep the tower in the frame when a bridge has two possible anchors.
  s.near=[]
  for(const p of all){
   const i=s.near.findIndex(a=>a.id===p.id)
   if(i<0)s.near.push(p)
   else if(s.selected===p.id?s.anchor===p.anchor:p.score<s.near[i].score)s.near[i]=p
  }
  const visible=all.filter(p=>Number.isFinite(p.score)).sort((a,b)=>a.score-b.score)
  s.subject=visible[0]?.id||''
  s.name=subjects[s.subject]?.[0]||w.location()
 }
 s.end=()=>{
  cam.fov=fov;cam.updateProjectionMatrix()
  canvas.style.filter=oldFilter
  w.player.root.visible=true
 }
 return s
}
