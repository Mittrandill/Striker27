import {group,box,finish,flat,poster,canvasMat,label,PI,batch} from './engine.js'
import {glassPane} from './surfaces.js'
import {Access} from './club-access.js'

const navy='#102e40',gold='#e6b658',cream='#fff2d1'
export function pass(hand,c){
 const p=group(hand,0,-.305,.091)
 const face=canvasMat(384,240,q=>{
  q.fillStyle=navy;q.fillRect(0,0,384,240)
  q.fillStyle='#027b7c';q.fillRect(0,169,384,71)
  q.fillStyle=gold;q.fillRect(0,161,384,8)
  q.font='900 76px Arial';q.fillText('AAC',18,94)
  q.font='bold 26px Arial';q.fillText('SPORCU KARTI',22,139)
  q.fillStyle=cream;q.font='900 81px Arial';q.fillText(c.num,258,111)
  q.font='bold 33px Arial';q.fillText(c.name,19,217,345)
 })
 box(p,.126,.079,.005,0,0,0,navy)
 for(const side of [-1,1])poster(p,.126,.079,0,0,.003*side,face,side===1?0:PI)
 p.rotation.z=.17;p.visible=false
 return p
}
function readerFace(){
 return canvasMat(256,384,q=>{
  q.fillStyle='#09212b';q.fillRect(0,0,256,384)
  q.fillStyle=cream;q.font='bold 44px Arial';q.textAlign='center';q.fillText('AAC',128,65)
  q.strokeStyle=gold;q.lineWidth=10;q.lineCap='round'
  for(let i=0;i<4;i++){
   q.beginPath();q.arc(35,192,61+29*i,-.53,.53);q.stroke()
  }
  q.font='bold 32px Arial';q.fillText('KARTINI',128,310);q.fillText('OKUT',128,351)
 })
}

export function buildGate(world,p,badge){
 const access=new Access(),panels=[],windows=[],lights=[]
 const steel=finish('enamel',navy),brass=finish('bronze',gold)
 const glass=glassPane({color:'#82adba',transparent:true,depthWrite:false,opacity:.37,roughness:.18,metalness:.34})
 const amber=flat('#ffa526',1.65),green=flat('#33f592',1.73),red=flat('#ff382a',1.7)
 const face=readerFace(),frame=group(p,-64,0,-54)
 for(const s of [-1,1]){
  // Rail returns tie both posts to the perimeter, leaving no side passage.
  box(frame,1.79,.37,.23,.87,.185,s*3,cream)
  for(const h of [.45,1.03])box(frame,1.77,.074,.09,.87,h,s*3,steel)
  world.wall(-63.14,-54+s*3,1.79,.26,false)
  const leaf=group(frame)
  leaf.userData.moving=true
  panels.push([s,leaf])
  for(const h of [.18,1.02,2.41])box(leaf,.11,.103,2.47,0,h,s*1.235,steel)
  for(let i=0;i<16;i++)box(leaf,.072,2.27,.044,0,1.295,s*(.077+i*.154),steel)
  box(leaf,.144,2.44,.086,0,1.245,s*.049,steel)
  box(leaf,.145,.58,2.415,0,.55,s*1.246,steel)
  for(const h of [.295,.815,2.32])box(leaf,.153,.032,2.41,0,h,s*1.25,brass)
  box(leaf,.122,1.03,.79,0,1.53,s*.61,steel)
  poster(leaf,.706,.824,.081,1.56,s*.61,badge,PI/2)
  batch(leaf)
  box(frame,.32,.72,.48,.585,1.33,s*2.51,steel,.048)
  poster(frame,.336,.505,.754,1.285,s*2.51,face,PI/2)
  lights.push(box(frame,.03,.064,.349,.75,1.596,s*2.51,amber))
  lights.push(box(frame,.12,.063,2.18,.2,3.98,s*1.187,amber))
  // The clubhouse vestibule opens automatically once inside the grounds.
  const door=group(p,-74,0,-59)
  door.userData.moving=true
  windows.push([s,door])
  box(door,1.435,2.82,.041,s*.738,1.44,.081,glass).castShadow=false
  for(const i of [.028,1.447])box(door,.048,2.86,.071,i*s,1.438,.081,steel)
  for(const h of [.07,1.08,2.823])box(door,1.47,.067,.077,.738*s,h,.081,steel)
  box(door,1.458,.034,.084,.738*s,1.145,.081,brass)
  poster(door,.287,.335,.74*s,1.537,.124,badge)
  batch(door)
 }
 label(frame,'GÜVENLİK    /    SPORCU  GİRİŞİ',3.93,.4,.441,4.16,0,navy,cream,PI/2)
 box(p,2.4,.19,1.86,-66.4,2.5,-57.47,steel)
 for(const x of [-67.49,-65.32])box(p,.092,2.44,.09,x,1.22,-58.21,brass)
 box(p,2.28,1.04,.46,-66.4,.52,-56.82,steel)
 label(p,'GÜVENLİK',1.76,.34,-66.4,.76,-56.58,navy,cream)
 world.wall(-66.4,-56.82,2.28,.46,false)
 for(const z of [-92,-21]){
  box(p,.1,.64,3.56,-62.26,1.29,z,steel)
  label(p,z===-92?'‹   GÜVENLİK   38 m':'GÜVENLİK   33 m   ›',3.34,.5,-62.2,1.29,z,navy,cream,PI/2)
 }
 access.render=()=>{
  for(const [s,leaf] of panels)leaf.position.z=s*access.open*2.47
  for(const [s,door] of windows)door.position.x=s*access.lobby*1.49
  const state=access.denied?red:access.grant||access.open>.13?green:amber
  for(const led of lights)led.material=state
 }
 return access
}
