import {T,cam,scene,human,group,ell,beam,batch,PI,quality,sin,cos} from './engine.js'
import {clamp} from './data.js'
import {byId} from './cast-list.js'
import {localCasting,trainingCoach} from './residents.js'

const hand=new T.Vector3()
const shirt=['#1f5062','#974937','#161a23','#242934','#cbbe9a','#573641']
function character(i,key=null){
 return {...localCasting(i,key),street:true,shirt:shirt[i],hair:[0,3,2,1,0,2][i],skin:[1,0,3,1,0,1][i],
  longHair:i===1||i===4,trim:i===4?'#946e53':'#c2c5cf'}
}
function sit(o,t,a,level){
 if(!o.bones)return
 o.tilt(o.bones.Spine1,.031+level*.105,.079*a,.029*sin(t+.41))
 for(const k of [1,-1]){
  o.plantFoot(k,.147*k,.098,.344+.057*k,0,1)
  const b=k===1?'L':'R'
  const palm=o.root.localToWorld(hand.set(k*.157,.574+.044*level,.303+.021*k))
  o.reach(o.bones[b+'UpperArm'],o.bones[b+'Forearm'],o.bones[b+'Hand'],k,palm,1,.015,.034,.664)
  o.wrist(k,-.16,-.38,1,1,.166,.43+.5*level)
 }
}
// Full skeletons near the benches, one batched silhouette per group
// at broadcast distance. Both have the same seat and identity.
function distant(p,o,x,y,z,coat,standing){
 const skin=o.identity?.complexion??0xc58462,hair=o.identity?.hair===3?'#c39159':'#342524'
 const up=standing?.447:0
 const hip=y+.454+up
 ell(p,.163,.331,.219,x,hip+.249,z,coat,7)
 ell(p,.116,.132,.093,x+.018,hip+.669,z,skin,7)
 ell(p,.111,.069,.103,x+.017,hip+.751,z,hair,7)
 for(const s of [-1,1]){
  beam(p,[x,hip+.46,z+s*.183],[x+.106,hip+.219,z+s*.24],.064,coat,6)
  beam(p,[x+.106,hip+.219,z+s*.24],[x+.211,hip+.096,z+s*.157],.056,coat,5)
  const ankle=x+(standing?.034:.351),knee=x+(standing?.02:.407)
  beam(p,[x,hip,z+s*.088],[knee,y+.419,z+.161*s],.094,'#1b2938',6)
  beam(p,[knee,y+.419,z+.161*s],[ankle,y+.12,z+.147*s],.071,'#1b2938',6)
  ell(p,.135,.057,.078,ankle+.072,y+.078,z+.147*s,'#3f4047',6)
 }
}
function unit(list,center){
 const far=group(scene),actors=[]
 const reach=quality===2?36:quality?25:16
 for(const [identity,seat,coat,position] of list){
  const serial=identity.identity
  const o=human(scene,{...identity,serial})
  const standing=!!position
  const [x,y,z]=position||[-36.886,.169,center-seat*.837]
  const offset=standing?.208:.091
  const a=PI*.5+offset*Math.sign(z)
  o.root.name=byId.get(serial).name
  o.root.position.set(x,y,z);o.root.rotation.y=a
  o.shade.visible=standing
  if(o.motion)o.motion.seated=standing?0:1
  o.animate(.4,0,0,standing?'':'sit',0)
  o.root.traverse(n=>{n.castShadow=false})
  distant(far,o,x,y,z,coat,standing)
  actors.push({o,standing,x,z,a,serial})
 }
 batch(far)
 far.traverse(n=>n.castShadow=false)
 let last=-10
 return (m,t)=>{
  const dx=cam.position.x+36.3,dz=cam.position.z-center
  const near=dx*dx+dz*dz+cam.position.y**2<(far.visible?reach:reach+2)**2
  far.visible=!near
  const dt=Math.max(0,Math.min(.08,t-last))
  last=t
  for(const {o,standing,x,z,a,serial} of actors){
   o.root.visible=near
   if(!near)continue
   const age=serial*.33+t
   const yaw=clamp(Math.atan2(m.ball.x-x,m.ball.z-z)-a,-.61,.61)
   const effort=.5+.5*cos(age*.638)
   o.animate(dt,0,0,standing&&(m.celebrate>0||effort<.128)?'talk':standing?'':'sit',age)
   if(!standing)sit(o,age,yaw,effort)
   if(o.bones){
    o.tilt(o.head,(standing?-.041:-.188)+.047*cos(age*.771),yaw+.074*sin(age*.953),.022*sin(age))
    if(standing)o.tilt(o.bones.Spine1,.046,yaw*.313,.033*sin(age))
   }
   o.root.updateWorldMatrix(true,true)
  }
 }
}
export function staffAtMatch(){
 const club=unit([
  [character(2,'kitman'),-3,'#354460'],
  [character(4,'physio'),-2,'#2d5262'],
  [character(5),0,'#2a383e'],
  [trainingCoach,1,'#254458'],
  [character(1,'reception'),3,'#224c6e'],
  [character(3),0,'#42434a',[-35.394,.024,8.734]]
 ],11)
 // Venue staff remain neutral on the other side of the tunnel.
 const support=unit([
  [character(1,'route7'),-3,'#234755'],
  [character(0,'ambulance'),3,'#df592e'],
  [character(0,'gate'),0,'#35394a',[-39.137,.157,-1.941]]
 ],-11)
 return m=>{club(m,m.clock);support(m,m.clock)}
}
