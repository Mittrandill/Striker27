import {PI,V,group,sin,cos,mesh,T,ell,finish,random,batch} from './engine.js'
import {smooth} from './boarding.js'
import {gull} from './gulls.js'
import {sound} from './audio.js'

function bite(q){
 const piece=group(q)
 const g=new T.SphereGeometry(1,14,9)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const d=1+random(i+94)*.186
  p.setXYZ(i,p.getX(i)*.049*d,p.getY(i)*.033*d,p.getZ(i)*.034*d)
 }
 g.computeVertexNormals()
 mesh(piece,g,finish('suede','#b15a26'),0,0,0)
 for(const k of [-1,1])ell(piece,.012,.024,.023,.044*k,0,0,'#ffe0a7',8)
 for(let j=0;j<33;j++){
  const a=j*2.4,v=(j+.5)/33*2-1,b=Math.sqrt(1-v*v)
  const grain=ell(piece,.002,.0021,.0048,.054*v,.038*b*sin(a),.039*b*cos(a),j%4?'#f1cf89':'#f6deab',6)
  grain.rotation.set(.49*j,j*.78,a)
 }
 batch(piece)
 piece.visible=false
 return piece
}

const castOff=.598,catchTime=1.049
export const rear=[7.26,4.826,1.41]
export const throwAngle=.502
export const tossTime=3.69
const {min,max}=Math

// The piece leaves the real skinned hand. The finger release and the beak
// both use the same trajectory, expressed in the moving deck's frame.
export function gullFeeding(ship){
 const bird=gull(ship),crumb=bite(ship)
 const start=V(),target=V(),bill=V(),catchAt=V(),palm=V()
 const speed=V(5.167,3.068,3.54)
 const angle=PI+1.091
 let airborne=false,caught=false
 bird.q.visible=false
 function ballistic(v,t){
  v.copy(start).addScaledVector(speed,t)
  v.y-=4.905*t*t
 }
 function pose(w,t){
  const o=w.player,{root,bones:b}=o
  const draw=smooth(t,0,.32),swing=smooth(t,.294,.649),release=smooth(t,.516,.626),fall=smooth(t,.701,1.16)
  const f=1-fall
  const origin=ship.localToWorld(target.set(rear[0],rear[1]-1.564,rear[2]))
  root.position.copy(origin);root.rotation.y=ship.rotation.y+PI/2-throwAngle
  const lift=.996+.225*draw+.415*swing-.732*fall
  const forward=.237+.078*draw+.267*swing-.233*fall
  target.set(-.21-.062*draw+.12*swing,lift,forward)
  if(!b){
   if(!airborne)crumb.position.copy(ship.worldToLocal(root.localToWorld(target)))
   return
  }
  o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,root.localToWorld(target),1,.024,.035,.43)
  o.wrist(-1,.22,(.46-.232*swing)*f,1,1,.773*(1-release)+.043,.33)
  const thumb=b.RFinger0
  thumb.rotation.set(-1.134,-.14,1.427-.722*release,'ZYX')
  b.RFinger01.rotation.set(0,0,.891-.57*release)
  b.RFinger02.rotation.set(0,0,.46-.21*release)
  if(!airborne){
   palm.set(.083,.028,.004)
   b.RHand.localToWorld(palm)
   ship.worldToLocal(palm)
   crumb.position.copy(palm)
   crumb.rotation.set(.037-.32*swing,.56-.63*swing,.31*swing)
  }
 }
 function hide(){
  crumb.visible=bird.q.visible=false
  airborne=caught=false
 }
 function show(w,s){
  const t=s.toss
  const life=t-castOff
  const dt=life-catchTime
  if(t<1.24||!airborne)pose(w,t)
  crumb.visible=bird.q.visible=true
  if(life>=0&&!airborne){
   airborne=true
   start.copy(crumb.position)
   speed.z=3.521+w.weather.climate.now.wind*.37
   ballistic(catchAt,catchTime)
   sound('toss')
  }
  if(airborne&&!caught){
   ballistic(crumb.position,min(catchTime,life))
   crumb.rotation.set(life*6.25,.43,life*3.5)
  }
  if(!airborne){
   // Before release the receiving gull is still high, beyond the stern.
   catchAt.set(13.297,2.721,5.831)
  }
  const g=bird.q
  const past=max(0,dt)
  const direction=angle-past*.36
  const drop=dt<0?2.22*dt*dt:5.201*(1-Math.exp(-dt*dt*1.331))
  g.position.set(catchAt.x+sin(direction)*dt*6.01,
   min(8.189,catchAt.y+drop),
   catchAt.z+cos(direction)*dt*6.01-1.03*past)
  const pitch=.48*min(1,max(-.42,-dt))-.119*smooth(dt,.096,.51)
  g.rotation.set(pitch,direction,-.375*sin(1.9*dt),'YXZ')
  bird.beat(t*12,.27+.634*smooth(dt,-.293,.337),.099+.142*smooth(-Math.abs(dt),-.416,0))
  bill.set(0,-.033,.172)
  bird.head.localToWorld(bill)
  ship.worldToLocal(bill)
  target.subVectors(bill,g.position)
  g.position.sub(target)
  if(dt>=0){
   if(!caught){
    sound('gull');caught=true
    s.trip.gulls++
   }
   crumb.position.copy(bill).sub(target)
   crumb.rotation.copy(g.rotation)
  }
 }
 return {hide,show,bird,crumb}
}
