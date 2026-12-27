import {PI,V,arc,cam,group,box,ell,cyl,finish,batch,label} from './engine.js'
import {clad} from './house-fabric.js'
import {smooth} from './data.js'
import {gardenFence} from './cottage-yard.js'
import {starterLot} from './starter-layout.js'
import {shrub} from './foliage.js'
import {sound} from './audio.js'

// Only the player's address needs an actual opening. Preserve the full
// footprint for normal collision and for the outside of the rear wall.
export function doorCut(p,w,h,d,y,z,m,half,top){
 for(const sign of [-1,1])clad(p,w/2-half,h,d,sign*(w/2+half)/2,y,z,m)
 const lintel=y+h/2-top
 if(lintel>0)clad(p,2*half,lintel,d,0,top+lintel/2,z,m)
 clad(p,2*half,h,.11,0,y,z-d/2+.055,m)
}

// Reuse the gate from Terra without registering street colliders or
// lights in the indoor scene. Leave the centre of the path open.
function porchView(hall,starter){
 const length=starter?starterLot.len:2.87
 const step=finish('quay','#efd8b6'),stone=finish('masonry','#bda78b')
 const lawn=finish('loam','#517036'),green=finish('clapboard','#396454')
 clad(hall,10,.117,length+.25,0,-.135,-length/2,lawn)
 clad(hall,10,.077,7.72,0,-.102,-length-3.86,step)
 for(let i=0;i<12;i++){
  const d=length/12
  clad(hall,1.31,.077,d-.008,0,-.089,-(i+.5)*d,step)
 }
 for(let i=0;i<3;i++)box(hall,1.816+i*.124,.031,1+i*.18,0,-.009-i*.024,-.401-i*.09,step)
 for(const s of [-1,1]){
  box(hall,.087,.064,length,s*.702,-.071,-length/2,'#8a4631')
  for(let j=0;j<7;j++)shrub(hall,s*(1.32+.43*j),-.07,-length+.73,.537,.663+.153*Math.sin(j),38,7+j,true)
  for(let j=0;j<5;j++)shrub(hall,s*(2.73+.78*j),-.07,-length-2.17,1.27,2.66+.624*Math.cos(j),76,j+48)
  if(!starter){
   clad(hall,4.75,.36,.21,3.344*s,.151,-length,stone)
   for(let i=0;i<24;i++)clad(hall,.138,.678,.086,s*(i*.193+1.064),.643,-length,green)
   clad(hall,.304,1.166,.31,s*.921,.559,-length,stone)
  }
 }
 if(starter){
  const rail=group(hall,0,-.074)
  rail.rotation.y=PI
  gardenFence(rail,rail,starterLot)
  batch(rail)
 }
 const house=-length-6.68
 clad(hall,16,4,.38,0,1.94,house,finish('limewash','#b59972'))
 clad(hall,16,.59,.44,0,.234,house,stone)
 clad(hall,16,.18,.842,0,3.069,house,green)
 for(let j=-3;j<=3;j++){
  const x=2.183*j
  const z=house+.242
  box(hall,1.584,1.979,.083,x,1.672,z,green)
  box(hall,1.377,1.721,.094,x,1.671,z+.031,'#355361')
  for(const s of [-1,1])box(hall,.051,1.74,.095,x+.276*s,1.68,z+.063,step)
  for(const y of [.794,1.624,2.567])box(hall,1.46,.064,.11,x,y,z+.073,step)
 }
 batch(hall)
 hall.visible=false
 return hall
}

function threshold(frame,inside,half,starter){
 const hall=group(frame)
 if(inside)return porchView(hall,starter)
 const timber=finish('walnut','#ae805c')
 const wall=finish('limewash','#d7bd92')
 const paving=finish('pineBoards','#ae7d55')
 const wide=half*2
 box(hall,wide,.06,2.31,0,-.025,-1.101,paving)
 box(hall,wide,2.9,.11,0,1.415,-2.226,wall)
 for(const s of [-1,1]){
  box(hall,.065,2.86,2.24,s*(wide/2+.026),1.43,-1.113,wall)
  box(hall,.047,.115,2.16,s*(wide/2-.022),.057,-1.084,timber)
 }
 box(hall,wide,.802,.16,0,.399,-2.123,finish('painted','#587168'))
 box(hall,wide,.041,.18,0,.809,-2.112,timber)
 box(hall,.698,.811,.069,-.09,1.531,-2.131,timber)
 box(hall,.621,.729,.045,-.09,1.531,-2.082,'#e8d6b1')
 box(hall,.492,.578,.014,-.09,1.531,-2.051,'#467d85')
 box(hall,.48,.176,.013,-.09,1.337,-2.041,'#22555e')
 cyl(hall,.076,.076,.018,.018,1.618,-2.035,'#ebc16e',20).rotation.x=PI/2
 batch(hall)
 hall.visible=false
 return hall
}

// The frame is baked into the house. The hinge and lever must stay out
// of flattenShell and the city visibility grid of static wall fragments.
export function mountDoor(world,opening,half,axis,x,y,z,knob=false){
 const frame=group(),inside=world.home,side=inside?-1:1
 opening.getWorldPosition(frame.position)
 opening.getWorldQuaternion(frame.quaternion)
 const hinge=group(frame,-half*side,0,axis)
 const leaf=group(hinge,half*side,0,-axis)
 leaf.scale.x=side
 const lever=group(leaf,x,y,z)
 const handle=group(lever,-x,-y,-z)
 const grip=group(lever,knob?0:-.064,0,knob?.042:.071)
 // The interior swing exposes the reverse side including the same spindle.
 if(inside){
  const trim=finish('enamel','#2e6157'),gilt=finish('bronze','#b99255')
  const length=knob?2.369:2.209
  box(leaf,half*2-.021,length,.025,0,length/2+.022,-.006,trim)
  for(const s of [-1,1])for(const at of [.213,.533]){
   box(leaf,half*.778,length*.239,.038,s*half*.448,length*at,-.029,trim,.008)
   box(leaf,half*.661,length*.206,.044,s*half*.448,length*at,-.042,finish('enamel','#437161'),.01)
  }
  box(leaf,half*1.67,.584,.037,0,length*.806,-.024,finish('enamel','#28464d'))
  for(const s of [-1,1])box(leaf,.032,.597,.059,s*half*.568,length*.806,-.038,trim)
  box(leaf,half*1.722,.035,.062,0,length*.807,-.038,trim)
  box(leaf,.082,.241,.042,x,y-.051,-.047,gilt,.007)
  cyl(lever,.017,.017,.077,0,0,-z-.086,gilt,12).rotation.x=PI/2
  if(knob)ell(lever,.061,.063,.058,0,0,-z-.127,gilt,10)
  else box(lever,.141,.029,.032,-.063,0,-z-.122,gilt,.009)
 }
 const hall=threshold(frame,inside,half,world.c.starter)
 world.homeDoor={frame,hinge,leaf,lever,grip,hall,handle,inside,side,half,knob}
 return world.homeDoor
}

export function rivieraDoor(world,p){
 const {leaf,handle,inside}=mountDoor(world,p,.641,.089,.505,1.077,.164,true)
 const wood=finish('walnut','#cea37c'),gilt=finish('bronze','#c39753')
 const green=finish('clapboard','#295957')
 const half=inside?.831:.76
 for(const s of [-1,1]){
  box(p,half-.637,2.58,.167,s*(half+.637)/2,1.29,.043,inside?wood:'#fbe6bc')
  box(p,.043,2.537,.061,s*.686,1.274,.125,wood)
 }
 box(p,half*2+.107,.144,.203,0,2.478,.041,wood)
 box(p,1.311,.038,.205,0,.019,.054,'#ae9074')
 clad(leaf,1.277,2.393,.118,0,1.215,.043,green,true)
 for(const s of [-1,1])for(const y of [.55,1.463]){
  box(leaf,.497,.746,.035,s*.302,y,.111,green)
  box(leaf,.41,.66,.035,s*.302,y,.129,inside?'#52766b':'#376b62')
 }
 box(leaf,.084,.319,.052,.505,1.064,.136,gilt,.009)
 ell(handle,.067,.064,.071,.505,1.077,.194,gilt,12)
 box(handle,.075,.012,.015,.505,1.077,.262,'#5a3416')
 const plaque=group(leaf)
 if(inside)plaque.scale.x=-1
 box(leaf,1.108,.353,.034,0,2.133,.119,inside?green:'#7a9185')
 label(plaque,inside?'27':'RIVIERA',inside?.277:.51,.192,0,2.131,.142,'#f4e2b1','#245f58')
 batch(leaf,true)
}

const tip=V(),target=V()
const mix=(a,b,u)=>a+(b-a)*u
export function openHome(w){
 const {frame,hinge,lever,grip,hall,inside,side,half,knob}=w.homeDoor
 const o=w.player,{root,bones:b}=o
 const from=frame.worldToLocal(root.position.clone())
 const yaw=inside?0:PI
 const startAngle=root.rotation.y
 const contact=half-.325
 const reachTime=.24+Math.min(.78,Math.hypot(from.x-side*contact,from.z-.701)*.5)
 const crossTime=inside?1.86:1.52
 let clicked=false
 const a={id:'door',duration:reachTime+crossTime,progress:0,stride:0}
 function route(t,p){
  const approach=smooth(t,0,reachTime)
  const sec=t-reachTime
  const step=smooth(sec,inside?.787:.318,crossTime+.16)
  const back=inside?smooth(sec,.097,.718):0
  const pass=inside?smooth(sec,.651,1.371):smooth(sec,.327,.922)
  const x=side*mix(contact+.229*back,.053,pass)
  const z=mix(.701+.755*back,-.644,step)
  return p.set(mix(from.x,x,approach),mix(from.y,.024,approach),mix(from.z,z,approach))
 }
 a.prepare=()=>{
  const t=a.progress*a.duration
  a.stride=Math.min(1.86,route(t,tip).distanceTo(route(t+.027,target))/.027)
  if(!clicked&&t>=reachTime+.113){clicked=true;sound('doorOpen')}
 }
 a.view=()=>{
  const t=a.progress*a.duration,sec=t-reachTime
  const turn=smooth(t,0,reachTime+.053)
  const open=smooth(sec,.123,inside?.912:.827)
  const press=smooth(sec,-.026,.133)-smooth(sec,.303,.549)
  const reach=smooth(sec,-.327,.029)-smooth(sec,inside?.424:.269,inside?.763:.601)
  const follow=smooth(sec,.402,crossTime)
  lever.rotation.z=press*(knob?.687:.394)
  hinge.rotation.y=(inside?1.571:1.484)*open
  hall.visible=open>.001
  root.visible=true
  root.position.copy(frame.localToWorld(route(t,tip)))
  root.rotation.y=startAngle+arc(startAngle,yaw)*turn-side*(inside?-.235:.058)*reach
  if(b){
   o.tilt(b.Spine1,.084*reach,side*.109*reach,0)
   o.tilt(b.Head,.28*reach,-side*.13*reach,0)
   if(reach>0){
    const arm=side>0?'R':'L'
    grip.getWorldPosition(tip)
    o.reach(b[arm+'UpperArm'],b[arm+'Forearm'],b[arm+'Hand'],-side,tip,reach,.078,.061,.367)
    o.wrist(-side,side*.041,-.143,1,reach,.18+.673*reach,.86)
   }
  }
  const width=Math.max(1,1.13/cam.aspect)
  cam.position.copy(frame.localToWorld(tip.set(side*(1.13-.294*follow),1.557-.072*turn+.083*follow,
   (inside?2.479:2.277)*width+.318*(1-turn)-.476*follow)))
  cam.lookAt(frame.localToWorld(target.set(.133*side*(1-follow),1.206+.095*follow,.383-.42*follow)))
 }
 return a
}
