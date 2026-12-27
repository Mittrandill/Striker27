import {T,group,box,cyl,beam,mesh,finish,floor,PI,batch,label,canvasMat,poster} from './engine.js'
import {fieldTowers} from './club-towers.js'
import {westStand} from './club-stand.js'
import {shelter,shelterSeats} from './club-shelter.js'
import {goal} from './drill.js'
import {breakAt} from './sun-crew.js'
import {playingSurface} from './playing-surface.js'
import {turfBlades} from './pitch.js'

import {goalNet,ties,flagCloth,cornerFlag} from './goal-kit.js'

export const centre={x:-120,z:-58}
export const spot={x:centre.x,z:centre.z+52.5-goal.line}
const enamel='#eedfca',navy='#143043',gold='#ecbd65',sea='#047b80'

function goalFrame(world,p,s,net){
 const line=52.5*s,bar=goal.bar,post=goal.half+.06
 const q=group(p,0,0,line)
 const side=s*goal.depth
 const grid=(w,h,x,y,z,rotationY=0,back=false)=>{
  const geom=new T.PlaneGeometry(w,h,back&&s===1?38:1,back&&s===1?14:1)
  const uv=geom.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.round(w/.127),uv.getY(i)*Math.round(h/.127))
  const sheet=mesh(q,geom,net,x,y,z,false)
  sheet.rotation.y=rotationY
  return sheet
 }
 const coat=finish('enamel','#fcfcf5')
 for(const a of [-1,1]){
  const x=a*post
  cyl(q,.06,.06,bar+.06,x,bar/2+.03,0,coat,16)
  beam(q,[x,bar+.06,0],[x,bar,side],.024,coat)
  beam(q,[x,.03,side],[x,bar,side],.026,coat)
  beam(q,[x,.03,0],[x,.03,side],.026,coat)
  grid(goal.depth,bar,x,bar/2,side/2,PI/2)
  world.wall(centre.x+x,centre.z+line+side/2,.12,goal.depth+.12)
 }
 beam(q,[-post,bar+.06,0],[post,bar+.06,0],.06,coat,16)
 beam(q,[-post,.034,side],[post,.034,side],.026,coat)
 beam(q,[-post,bar,side],[post,bar,side],.022,coat)
 grid(post*2,goal.depth,0,bar,side/2).rotation.x=PI/2
 const rear=grid(post*2,bar,0,bar/2,side,0,true)
 world.wall(centre.x,centre.z+line+side,post*2,.08)
 ties(q,0,post,bar+.06,goal.depth,goal.depth,bar,s,true)
 batch(q)
 if(s<0)return
 rear.userData.moving=true
 const a=rear.geometry.attributes.position
 a.setUsage(T.DynamicDrawUsage)
 rear.geometry.computeBoundingSphere()
 rear.geometry.boundingSphere.radius+=.75
 let live=false
 return impact=>{
  if(!impact&&!live)return
  const t=impact?.age||0
  const reach=impact?.y||0,offset=impact?.z||0
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i)+bar/2
   const distance=Math.hypot(x+offset,y-reach)
   const wave=Math.max(0,t-distance/28)
   const pinned=Math.min(1,(post-Math.abs(x))*3,y*4,(bar-y)*4)
   const bend=.73*Math.sin(wave*20)*Math.exp(-wave*6-distance*.85)
   a.setZ(i,bend*pinned)
  }
  a.needsUpdate=true
  rear.geometry.computeVertexNormals()
  live=!!impact
 }
}

// A ball-stop screen stands clear of the goal frame and the goalkeeper.
// Its lower rail coincides with the solid perimeter fence.
function screen(p,s){
 const z=s*(52.5+goal.backstop)
 const mesh=canvasMat(64,64,q=>{
  q.strokeStyle='#30454f8f';q.lineWidth=3
  q.strokeRect(0,0,64,64)
 },true,true)
 mesh.map.wrapS=mesh.map.wrapT=T.RepeatWrapping
 mesh.map.repeat.set(112,21)
 poster(p,24,4.35,0,3.425,z,mesh)
 for(let i=-2;i<=2;i++){
  const x=i*6
  cyl(p,.045,.076,5.7,x,2.85,z,navy,8)
  box(p,.169,.23,.169,x,5.58,z,gold)
 }
 box(p,24,.05,.05,0,5.55,z,navy)
 for(const j of [-1,1]){
  box(p,11.98,.88,.085,6*j,.818,z-.08*s,j<0?sea:navy)
  label(p,j<0?'A S T E R   S P O R   K U L Ü B Ü':'F U T B O L    A K A D E M İ S İ',
    7.8,.627,6*j,.819,z-.127*s,j<0?sea:navy,enamel,s===1?PI:0)
 }
}

// This is outside the touchline. Leave both the running lane and
// the path around the back of the shelter open.
function drinksBox(world,q){
 const red=finish('enamel','#b84a24'),trim=finish('canvas','#e8ddc6')
 const h=group(q,-1.176,0,0)
 box(h,.364,.456,.563,0,.586,0,red,.029)
 for(const end of [-1,1]){
  for(const leg of [-1,1]){
   beam(h,[leg*.174,.019,end*.264],[-leg*.154,.386,end*.264],.016,navy)
   cyl(h,.027,.029,.028,leg*.174,.018,end*.264,navy,8)
   cyl(h,.019,.019,.028,leg*.103,.714,end*.283,trim,9).rotation.x=PI/2
  }
  box(h,.24,.048,.033,0,.694,end*.299,trim,.007)
 }
 box(h,.379,.022,.593,0,.355,0,navy,.009)
 box(h,.378,.021,.589,0,.795,0,navy,.007)
 box(h,.405,.064,.61,0,.837,0,trim,.017)
 box(h,.363,.01,.54,0,.871,0,trim,.004)
 label(h,'ASTER  •  AC',.386,.104,-.184,.6,0,enamel,navy,-PI/2)
 box(h,.037,.057,.068,-.187,.409,.197,trim,.009)
 for(const s of [-1,1]){
  const r=group(q,-.04,.531,s*2.496)
  for(let i=0;i<3;i++){
   box(r,.467,.059,.321,0,.04+i*.054,0,i===1?sea:trim,.023)
   box(r,.472,.061,.024,0,.04+i*.054,.108,i===1?trim:gold,.009)
  }
  cyl(q,.054,.062,.249,-.127,.655,s*2.144,trim,13)
  cyl(q,.054,.054,.034,-.127,.792,s*2.144,sea,13)
  cyl(q,.016,.022,.03,-.127,.823,s*2.144,navy,12)
 }
 box(q,.035,.239,3.16,-1.09,2.123,0,navy)
 label(q,'T A K I M    M O L A S I',2.48,.207,-1.114,2.126,0,navy,enamel,-PI/2)
 world.wall(breakAt.x+.564,breakAt.z,.409,.617)
 world.hotSpot(breakAt.x,breakAt.z,'teamBreak','Yedek kulübesi · Takım molası',1.46)
}

function dugout(world,p,z,placeSeats){
 const q=group(p,36.4,0,z)
 shelter(q,centre.x+36.4,centre.z+z,centre.z+z===breakAt.z,placeSeats)
 if(centre.z+z===breakAt.z)drinksBox(world,q)
 world.wall(centre.x+36.4,centre.z+z,1.48,6.05)
 batch(q)
}

export function trainingGround(world,root){
 const p=group(root,centre.x,0,centre.z)
 const pitch=floor(p,76,114,0,.002,0,playingSurface())
 const net=goalNet(1,1),flag=flagCloth(sea,gold),lights=fieldTowers(world,p,centre),turf=turfBlades(p,.002)
 const placeSeats=shelterSeats()
 let flex
 for(const s of [-1,1]){
  screen(p,s)
  const wave=goalFrame(world,p,s,net)
  if(s===1)flex=wave
  dugout(world,p,12*s,placeSeats)
  for(const a of [-1,1]){
   const x=s*34,z=a*52.5
   cornerFlag(p,x,z,flag)
   world.wall(centre.x+x,centre.z+z,.072,.072,false)
  }
 }
 westStand(world,p,centre)
 batch(p)
 return {pitch,flex,lights,track({x,z}){
  if(!turf)return
  turf.visible=Math.abs(x-centre.x)<35.68&&Math.abs(z-centre.z)<54.17
  turf.userData.center.set(x-centre.x,z-centre.z)
 }}
}
