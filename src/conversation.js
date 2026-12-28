import {personPosition} from './pedestrians.js'
import {cam,V,sin,cos} from './engine.js'

// An off-centre portrait keeps the face well away from the choices without
// stretching the nose and jaw at the edge of a wide perspective camera.
export function conversation(w,i,panel,visitor){
 const o=visitor||w.walkers.find(p=>p.friend&&p.i===i)
 if(!o)return
 const {q}=o,base=q.root.rotation.y,pose=o.pose,fov=cam.fov
 const at=personPosition(o)
 const facing=Math.atan2(w.c.x-at.x,w.c.z-at.z)
 const eye=V()
 let t=0,h,wid,height,vertical,range
 w.pose='talk';w.pace=0
 o.pose='talk'
 o.chatting=true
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
   if(o.onField)q.animate(dt,0,0,o.pose,clock)
   q.root.rotation.y=facing
   if(visitor&&q.faceControls){
    const syllable=Math.max(0,Math.sin(t*4.23+.41))*.37+.28
    const speak=t>0&&t<3.42?Math.min(1,(3.42-t)*4):0
    q.faceControls(.33+.095*Math.cos(t*2.81),0,0,speak*syllable*(.47+.43*Math.sin(22*t+Math.sin(t*8.82))))
    if(q.bones)q.tilt(q.head,.036*Math.sin(t*4.8)*speak,.034*Math.sin(t*2.37),.026*Math.sin(t+.83))
   }
   w.player.root.visible=false
   const bone=q.bones?.LEye||q.head
   if(bone)bone.getWorldPosition(eye)
   else eye.set(o.x,1.62,o.z)
   h=h==null?eye.y:h+(eye.y-h)*(1-Math.exp(-dt*1.65))
   const side=.03*sin(clock*.64)
   const x=sin(facing),z=cos(facing)
   cam.position.set(at.x+range*x+side*z,h+.015+.008*sin(clock*.89),at.z+range*z-side*x)
   cam.lookAt(at.x,h-.028,at.z)
   cam.userData.focusDistance=range+.325
  },
  end(){
   o.chatting=false;o.pose=pose;q.root.rotation.y=base
   w.conversation=null;w.pose='';w.ready=false
   cam.userData.focusDistance=0
   cam.fov=fov;cam.clearViewOffset()
  }
 }
}
