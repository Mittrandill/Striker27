import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js'
import {BufferAttribute,BufferGeometry} from 'three'

const sessions=new WeakMap()

function session(){
 const code=globalThis.strikerGroomer
 if(!code||!globalThis.Worker)return
 const binary=globalThis.atob(code),data=new Uint8Array(binary.length)
 for(let i=0;i<binary.length;i++)data[i]=binary.charCodeAt(i)
 const url=URL.createObjectURL(new Blob([gunzipSync(data)],{type:'text/javascript'}))
 let worker
 try{worker=new globalThis.Worker(url,{name:'Striker · Saç modelleri'})}
 catch{return}
 finally{URL.revokeObjectURL(url)}
 const pending=new Map()
 let serial=0
 function close(){
  worker?.terminate()
  worker=null
  pending.clear()
 }
 worker.onerror=close
 worker.onmessageerror=close
 worker.onmessage=({data})=>{
  const h=pending.get(data.id)
  if(!h)return
  pending.delete(data.id)
  h.pending=false
  // An instant camera cut may already have built the required geometry.
  if(!data.attributes||(data.roots?h.base:h.far))return
  const g=new BufferGeometry()
  for(const [key,args] of Object.entries(data.attributes))g.setAttribute(key,new BufferAttribute(...args))
  g.setIndex(new BufferAttribute(data.indices,1))
  g.userData=data.info
  if(data.roots){
   const {width,boundary}=h.make
   h.mesh.userData.cap={...data.roots,width,boundary}
   h.level.base=h.base=g
   h.idle=0
  }else h.far=g
 }
 function schedule(h,full){
  if(!worker)return false
  if(h.pending)return true
  const data=h.make.request(),id=++serial
  try{worker.postMessage({...data,id,close:full},[data.position.buffer,data.index.buffer])}
  catch{close();return false}
  pending.set(id,h)
  h.pending=true
  return true
 }
 return {schedule,close}
}

export function prepareStyle(scene,h){
 if(!sessions.has(scene))sessions.set(scene,session())
 const queue=sessions.get(scene)
 if(queue){
  h.prefetch=()=>queue.schedule(h,true)
  queue.schedule(h,false)
 }
}

export function releaseStyles(scene){
 sessions.get(scene)?.close()
 sessions.delete(scene)
}
