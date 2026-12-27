import {T,group,box,cyl,mesh,flat,finish,poster,canvasMat,PI,batch,scene,cam} from './engine.js'
import {sandHeight} from './waves.js'
import {buoys,sign} from './open-water.js'

export function swimSign(world,p){
 const {x,z}=sign,y=sandHeight(x,z),post=group(p,x,y,z)
 const wood=finish('timber','#aa794a')
 box(post,.108,1.02,.108,0,.438,0,wood)
 const gold=finish('bronze','#cd9c53')
 for(const s of [-1,1]){
  cyl(post,.061,.069,.051,0,.709+s*.117,0,gold)
  box(post,1.402,.034,.123,0,1.34+s*.432,0,wood,.008)
  box(post,.03,.866,.119,s*.679,1.34,0,gold,.008)
 }
 box(post,1.36,.86,.088,0,1.34,0,'#14374a',.035)
 const board=canvasMat(704,432,q=>{
  q.fillStyle='#103344';q.fillRect(0,0,704,432)
  q.fillStyle='#ffb542';q.fillRect(0,0,704,14)
  q.fillStyle='#fff6df';q.font='900 61px Arial';q.textAlign='center'
  q.fillText('YÜZME PARKURU',352,91)
  q.strokeStyle='#52d9d2';q.lineWidth=9
  q.beginPath();q.moveTo(352,267);q.lineTo(544,165);q.lineTo(160,165);q.closePath();q.stroke()
  for(const [n,u,v] of [[1,352,267],[2,544,165],[3,160,165]]){
   q.fillStyle='#ffb542';q.beginPath();q.arc(u,v,37,0,2*PI);q.fill()
   q.fillStyle='#103344';q.font='900 48px Arial';q.fillText(n,u,v+17)
  }
  q.fillStyle='#fff6df';q.font='bold 35px Arial'
  q.fillText('KUMSALDA  E  İLE BAŞLA',352,386)
 })
 for(const s of [-1,1])poster(post,1.29,.79,0,1.34,s*.046,board,s<0?PI:0)
 batch(post)
 world.wall(x,z,.2,.2,false)
}

function anchor(mast){
 const frame=group(mast)
 const rubber=finish('rubber','#242f34'),red=finish('enamel','#eb5529')
 const brass=finish('bronze','#cc9852'),white=finish('enamel','#fff4d9')
 const parts=[
  [.512,.472,.123,.022,rubber],[.485,.51,.043,.099,red],
  [.459,.485,.082,.161,white],[.364,.46,.173,.288,red],
  [.336,.364,.023,.386,white],[.292,.336,.038,.416,red],
  [.215,.293,.016,.443,red],[.087,.159,.061,.476,rubber],
  [.046,.048,.316,.652,rubber],[.056,.058,.029,.523,brass],
  [.053,.054,.031,.796,brass],[.048,.048,.049,.676,white]
 ]
 for(const [u,v,h,y,mat] of parts)cyl(frame,u,v,h,0,y,0,mat,u<.16?10:32)
 for(let i=0;i<12;i++){
  const x=Math.cos(i*PI/6),z=Math.sin(i*PI/6)
  cyl(frame,.014,.014,.013,.193*x,.455,.193*z,brass,6)
  if(i%3===0){
   const a=mesh(frame,new T.TorusGeometry(.048,.014,5,12),brass,.491*x,.106,.491*z)
   a.rotation.y=PI/2-i*PI/6
  }
  box(frame,.022,.134,.009,.417*x,.266,.417*z,red).rotation.set(-.511,PI/2-i*PI/6,0,'YXZ')
 }
 batch(frame)
 frame.traverse(o=>o.layers.enable(2))
 return frame
}
export function markers(surface){
 const root=group(scene),amber=flat('#ff8038'),lime=flat('#beff4d',1.26)
 const fleet=buoys.map(({x,z},i)=>{
  const mast=group(root,x,0,z)
  const frame=anchor(mast)
  const disc=mesh(mast,new T.CircleGeometry(.371,40),amber,0,1.17,0,false)
  const number=canvasMat(192,192,q=>{
   q.fillStyle='#102b3d';q.beginPath();q.arc(96,96,94,0,2*PI);q.fill()
   q.strokeStyle='#f3cb81';q.lineWidth=3
   q.beginPath();q.arc(96,96,86,0,2*PI);q.stroke()
   q.fillStyle='#fff6df';q.font='900 121px Arial';q.textAlign='center';q.fillText(i+1,96,140)
  },true,true)
  const face=poster(disc,.643,.643,0,0,.006,number)
  face.material.depthWrite=false
  face.material.forceSinglePass=true
  disc.traverse(o=>o.layers.enable(2))
  const ring=mesh(mast,new T.RingGeometry(1.58,1.65,72),lime,0,.032,0,false)
  ring.rotation.x=-PI/2
  ring.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
  return {mast,ring,disc,frame}
 })
 return (target,time,wind)=>{
  root.visible=!!target
  if(!target)return
  for(const [i,{mast,disc,ring,frame}] of fleet.entries()){
   const p=buoys[i],active=p===target
   mast.position.y=surface(p.x,p.z,time,wind)
   frame.rotation.x=.68*(surface(p.x,p.z-.37,time,wind)-surface(p.x,p.z+.37,time,wind))
   frame.rotation.z=.68*(surface(p.x+.37,p.z,time,wind)-surface(p.x-.37,p.z,time,wind))
   disc.position.x=-.793*frame.rotation.z
   disc.position.z=.793*frame.rotation.x
   disc.quaternion.copy(cam.quaternion)
   disc.material=active?lime:amber
   ring.visible=active
   if(!active)continue
   const a=ring.geometry.attributes.position
   for(let j=0;j<a.count;j++){
    const wave=surface(p.x+a.getX(j),p.z-a.getY(j),time,wind)
    a.setZ(j,wave-mast.position.y)
   }
   a.needsUpdate=true
  }
 }
}
