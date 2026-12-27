import {T,PI,group,scene,batch,box,cyl,beam,blob,finish,sin,max} from './engine.js'
import {offset} from './municipal-routes.js'

const steel='#b3c2cb',dark='#162a3a',bar='#ea9629',strap='#263445'
export function stretcher(){
 const root=group(scene),deck=group(root),undercarriage=group(root)
 const cushion=finish('canvas','#d8ede8')
 const rails=group(deck)
 blob(undercarriage,0,.014,0,2.44,.955,.79)
 box(deck,1.936,.062,.609,0,-.109,0,dark,.025)
 box(deck,1.878,.094,.596,0,-.037,0,cushion,.051)
 box(deck,.403,.074,.476,.682,.041,0,finish('canvas','#fcf8ec'),.052)
 for(const k of [-1,1]){
  beam(rails,[-.999,-.081,k*.321],[.999,-.081,k*.321],.026,bar)
  for(const x of [-.331,.35])beam(rails,[x,-.071,k*.315],[x,.204,k*.315],.018,steel)
  beam(rails,[-.337,.191,k*.315],[.349,.191,k*.315],.026,bar)
  beam(rails,[-.969,-.074,k*.246],[-.969,.215,k*.246],.022,steel)
  beam(rails,[k*.963,-.074,-.317],[k*.963,-.074,.317],.025,bar)
  beam(undercarriage,[-.692,.154,k*.251],[.692,.154,k*.251],.028,steel)
  for(const side of [-1,1]){
   const z=side*.237
   beam(undercarriage,[-k*.636,.143,z],[k*.61,.731,z],.031,bar)
   const x=k*.676
   cyl(undercarriage,.077,.077,.044,x,.083,z,strap,14).rotation.x=PI/2
   cyl(undercarriage,.037,.037,.064,x,.083,z,steel,11).rotation.x=PI/2
   box(undercarriage,.074,.113,.058,x,.143,z,steel,.019)
  }
 }
 beam(rails,[-.969,.215,-.283],[-.969,.215,.283],.025,dark)
 // Soft blanket and two broad belts across the legs.
 box(deck,.891,.181,.455,-.381,.149,0,finish('canvas','#399095'),.064)
 for(const x of [-.636,-.14]){
  box(deck,.069,.028,.441,x,.242,0,strap,.011)
  for(const s of [-1,1])beam(deck,[x,.224,.213*s],[x,-.072,.304*s],.029,strap)
  box(deck,.071,.034,.079,x,.247,.106,'#d3d6d0',.006)
 }
 batch(rails);batch(deck);batch(undercarriage)
 root.visible=false
 return {root,deck,undercarriage}
}

export function rollBed(w,rig,o,p,dt,fold=0,bed=false){
 const {root,deck,undercarriage}=rig,q=o.q
 const visible=(p.x-w.c.x)**2+(p.z-w.c.z)**2<33**2
 root.visible=visible&&!bed
 o.x=p.x;o.z=p.z
 q.root.visible=visible
 if(!visible)return
 const h=bed?.712:.866-.051*fold
 root.position.set(p.x,0,p.z);root.rotation.y=p.yaw
 deck.position.y=h
 undercarriage.scale.y=max(.081,1-.924*fold)
 undercarriage.position.y=h-.866*undercarriage.scale.y
 if(q.shade)q.shade.visible=false
 if(q.motion){q.motion.seated=0;q.motion.shut=.84}
 q.root.rotation.set(-PI/2,p.yaw-PI/2,0,'YXZ')
 q.animate(dt,0,0,'',w.clock+o.i)
 const b=q.bones
 if(b){
  // The back of the head rests on the pillow. Keep elbows and shoes
  // inside the two rails when the stretcher slides through the doors.
  q.tilt(b.Spine1,.076+.012*sin(w.clock*2.34),0,0)
  q.tilt(b.Head,.027,.089,0)
  for(const k of [-1,1]){
   const side=k===1?'L':'R'
   q.aim(b[side+'UpperArm'],b[side+'Forearm'],.1*k,-1,.103)
   q.aim(b[side+'Forearm'],b[side+'Hand'],-.432*k,-.858,.157)
   q.aim(b[side+'Thigh'],b[side+'Calf'],.08*k,-1,.082)
   q.aim(b[side+'Calf'],b[side+'Foot'],.023*k,-1,-.121)
  }
  const hip=q.jointInRoot(b.Pelvis)
  const drift=offset(p,-.027-hip.y*q.root.scale.y)
  q.root.position.set(drift.x,h+.129-hip.z*q.root.scale.z,drift.z)
 }else{
  const a=offset(p,-.886)
  q.root.position.set(a.x,h+.13,a.z)
 }
}

const grip=new T.Vector3()
export function holdBars(o,p,weight=1){
 const q=o.q,b=q.bones
 if(!b||!q.root.visible)return
 for(const s of [-1,1]){
  const side=s===1?'L':'R',a=offset(p,-.969,-s*.23)
  grip.set(a.x,1.092,a.z)
  q.reach(b[side+'UpperArm'],b[side+'Forearm'],b[side+'Hand'],s,grip,weight,.058,.026,.75,-.42)
 }
}
