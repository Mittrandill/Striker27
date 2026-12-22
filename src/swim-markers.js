import {T,group,box,cyl,mesh,flat,finish,poster,canvasMat,PI,batch,scene,cam} from './engine.js'
import {sandHeight,seaLevel,waveHeight} from './waves.js'
import {buoys,sign} from './open-water.js'

export function swimSign(world,p){
 const {x,z}=sign,y=sandHeight(x,z),post=group(p,x,y,z)
 const wood=finish('timber','#aa794a')
 box(post,.108,1.71,.108,0,.85,0,wood)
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
 world.wall(x,z,.2,.2,false)
}

export function markers(){
 const root=group(scene),white=flat('#fff9de'),amber=flat('#ff8038'),lime=flat('#beff4d',1.26)
 const fleet=buoys.map(({x,z},i)=>{
  const mast=group(root,x,0,z)
  cyl(mast,.33,.49,.54,0,.19,0,'#e75224',14)
  cyl(mast,.446,.481,.117,0,.064,0,white,14)
  cyl(mast,.051,.051,.404,0,.61,0,'#203b41',8)
  batch(mast)
  const disc=mesh(mast,new T.CircleGeometry(.39,32),amber,0,1.17,0,false)
  const number=canvasMat(192,192,q=>{
   q.fillStyle='#102b3d';q.beginPath();q.arc(96,96,94,0,2*PI);q.fill()
   q.fillStyle='#fff6df';q.font='900 140px Arial';q.textAlign='center';q.fillText(i+1,96,146)
  },true,true)
  const face=poster(disc,.643,.643,0,0,.006,number)
  face.material.depthWrite=false
  const ring=mesh(mast,new T.RingGeometry(1.55,1.65,56),lime,0,.082,0,false)
  ring.rotation.x=-PI/2
  ring.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
  return {mast,ring,disc}
 })
 return (target,time,wind)=>{
  root.visible=!!target
  if(!target)return
  for(const [i,{mast,disc,ring}] of fleet.entries()){
   const p=buoys[i],active=p===target
   mast.position.y=seaLevel+waveHeight(false,p.x,p.z,time,wind)
   disc.quaternion.copy(cam.quaternion)
   disc.material=active?lime:amber
   ring.visible=active
   if(!active)continue
   const a=ring.geometry.attributes.position
   for(let j=0;j<a.count;j++){
    const wave=waveHeight(false,p.x+a.getX(j),p.z-a.getY(j),time,wind)
    a.setZ(j,seaLevel+wave-mast.position.y)
   }
   a.needsUpdate=true
  }
 }
}
