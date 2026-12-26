import {cam,V,sin,cos} from './engine.js'

// An off-centre portrait keeps the face well away from the choices without
// stretching the nose and jaw at the edge of a wide perspective camera.
export function conversation(w,i,panel){
 const o=w.walkers.find(p=>p.friend&&p.i===i)
 if(!o)return
 const {q}=o,base=q.root.rotation.y,pose=o.pose,fov=cam.fov
 const facing=Math.atan2(w.c.x-o.x,w.c.z-o.z)
 const eye=V()
 let t=0,h,wid,height,vertical,range
 w.pose='talk';w.pace=0
 o.pose='talk'
 q.root.rotation.y=facing
 function frame(){
  const rect=panel.firstElementChild.getBoundingClientRect()
  wid=innerWidth;height=innerHeight
  vertical=wid<=687&&height>=wid
  const x=vertical?.5:Math.max(.218,rect.left/wid*.53)
  const y=vertical?.189:.387
  cam.fov=vertical?55:41
  cam.setViewOffset(wid,height,wid*(.5-x),height*(.5-y),wid,height)
  range=vertical?1.42:Math.max(1.02,Math.min(1.52,1.08/cam.aspect))
 }
 frame()
 return {
  i,
  reply(){o.pose='';t=-.07},
  view(dt,clock){
   if(wid!==innerWidth||height!==innerHeight)frame()
   t+=dt
   if(t>0)o.pose='talk'
   w.update(dt,{},clock)
   q.root.rotation.y=facing
   w.player.root.visible=false
   const bone=q.bones?.LEye||q.head
   if(bone)bone.getWorldPosition(eye)
   else eye.set(o.x,1.62,o.z)
   h=h==null?eye.y:h+(eye.y-h)*(1-Math.exp(-dt*1.65))
   const side=.03*sin(clock*.64)
   const x=sin(facing),z=cos(facing)
   cam.position.set(o.x+range*x+side*z,h+.015+.008*sin(clock*.89),o.z+range*z-side*x)
   cam.lookAt(o.x,h-.028,o.z)
  },
  end(){
   o.pose=pose;q.root.rotation.y=base
   w.conversation=null;w.pose='';w.ready=false
   cam.fov=fov;cam.clearViewOffset()
  }
 }
}
