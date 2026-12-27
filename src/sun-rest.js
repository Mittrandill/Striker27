import {T,cam,sin,cos} from './engine.js'

const palm=new T.Vector3()
const {smoothstep}=T.MathUtils

// The interaction point stays on the sand. Moving only the visual rig
// keeps the saved walking position valid while the player is reclining.
export function recline(w,dt){
 const {player:o,lounge:l}=w
 const {cx,cz,y,side,angle}=l,{root,bones:b}=o
 const t=l.elapsed=Math.min(3.7,l.elapsed+dt)
 const down=smoothstep(t,.044,.703)*(1-smoothstep(t,3.061,3.69))
 const sx=sin(angle),sz=cos(angle)
 const hinge=-.144,base=.284
 root.visible=true
 root.rotation.y=angle
 root.position.set(cx+sx*hinge,y,cz+sz*hinge)
 if(b){
  const breath=.009*sin(3.9*t)
  o.trackJoint(b.Spine)
  o.tilt(b.Pelvis,-.732*down,0,0)
  const p=o.jointInRoot(b.Pelvis)
  o.actor.position.x-=p.x
  o.actor.position.y+=base+.134-p.y
  o.actor.position.z-=p.z
  o.tilt(b.Spine,-.147*down,0,0)
  o.tilt(b.Spine1,-.11*down+breath,0,0)
  o.tilt(b.Head,.187*down+.031*sin(1.08*t),.147*side*down,0)
  for(const k of [-1,1]){
   const s=k>0?'L':'R'
   const thigh=b[s+'Thigh'],calf=b[s+'Calf'],foot=b[s+'Foot']
   const hip=o.jointInRoot(thigh)
   o.aim(thigh,calf,.133*k-hip.x,base+.18+.132*(1-down)-hip.y,.412-hip.z)
   const knee=o.jointInRoot(calf)
   o.aim(calf,foot,.124*k-knee.x,base+.101-knee.y,.836-.178*(1-down)-knee.z)
   o.aim(foot,b[s+'Toe0'],.019*k,.137,.093)
   if(w.c.hand!=null&&k<0)continue
   palm.set(.246*k,base+.236+breath,.343-.173*down)
   o.reach(b[s+'UpperArm'],b[s+'Forearm'],b[s+'Hand'],k,root.localToWorld(palm),1,.049,.041,.64,-.726)
   o.wrist(k,-.182*k,-.311,.933,1,.081,2.36)
  }
 }
 const near=.28*smoothstep(t,.12,2.791)
 const back=1.89-near+Math.max(0,1.614/cam.aspect-1.34)
 const right=side*(1.59+.137*t)
 cam.position.set(cx+right*sz+back*sx,y+1.103+.239*down,cz-right*sx+back*sz)
 cam.lookAt(cx-.049*sx,y+.687-.061*down,cz-.049*sz)
}
