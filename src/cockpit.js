import {T,mesh,group,box,ell,poster,canvasMat,flat,finish,batch,PI} from './engine.js'
import {failure} from './maintenance.js'
import {classicCabin} from './classic-cabin.js'

const {sin,cos,abs,min,round}=Math
const sweep=t=>PI*(.75+1.5*t)
const ice='#d8f5ff',amber='#ffbd50',red='#ff5536'

// Paint the fixed scale only once. The physical needles pivot in the
// same plane as the graduations, independently of the steering column.
function face(q,w,h){
 const bg=q.createLinearGradient(0,0,0,h)
 bg.addColorStop(0,'#172635');bg.addColorStop(.7,'#050d13');bg.addColorStop(1,'#101922')
 q.fillStyle=bg;q.fillRect(0,0,w,h)
 q.textBaseline='middle';q.textAlign='center'
 function dial(x,step,unit){
  q.save();q.translate(x,198)
  for(const r of [176,171,144]){
   q.beginPath();q.arc(0,0,r,sweep(0),sweep(1))
   q.lineWidth=r===171?5:1.8;q.strokeStyle=r===171?'#419cb4':'#8095a0';q.stroke()
  }
  for(let j=0;j<=40;j++){
   const a=sweep(j/40),major=j%5===0
   const color=x>512&&j>=33?red:ice
   q.lineWidth=major?5:2.4;q.strokeStyle=color
   q.beginPath();q.moveTo(164*cos(a),164*sin(a));q.lineTo((major?145:154)*cos(a),(major?145:154)*sin(a));q.stroke()
   if(!major)continue
   q.fillStyle=color;q.font='bold 28px Arial'
   q.fillText(String(j/5*step),121*cos(a),121*sin(a))
  }
  q.fillStyle=ice;q.font='bold 21px Arial';q.fillText(unit,0,76)
  q.restore()
 }
 dial(204,20,'km/h');dial(820,1,'×1000')
}
function screen(parent,w,h,x,y,z,material){
 const g=group(parent,x,y,z)
 g.rotation.z=-.3
 const surface=group(g)
 surface.rotation.y=-PI/2
 box(surface,w+.009,h+.009,.008,0,0,-.005,'#0e1017',.004)
 poster(surface,w,h,0,0,0,material)
 return surface
}
function needle(parent,x){
 const g=group(parent,x,0,.002)
 box(g,.052,.0019,.0009,.019,0,0,flat('#ff3c17',1.7))
 box(g,.027,.00068,.001,.029,0,.00021,flat('#ffeeb8',1.3))
 ell(g,.006,.006,.002,0,0,.0006,'#475867')
 return g
}

export function cockpit(model,steering,car){
 const {local}=model.userData
 model.userData.steering=steering
 if(model.name!=='m4')return classicCabin(local,steering,model.name,car)
 const binnacle=group(local)
 const cluster=screen(binnacle,.338,.131,.565,.926,-.375,canvasMat(1024,396,face))
 const speed=needle(cluster,-.1017),tach=needle(cluster,.1017)
 speed.name='speedometer';tach.name='tachometer'
 const digital=canvasMat(256,288,()=>{})
 poster(cluster,.078,.087,0,.002,.001,digital)
 const display=canvasMat(640,288,()=>{})
 const centre=screen(binnacle,.26,.118,.489,.943,.011,display)
 centre.parent.rotation.y=.11
 const chrome=finish('polished','#8794a3')
 for(const s of [-1,1])box(centre,.277,.002,.003,0,.06*s,0,chrome)
 const rim=group(steering)
 rim.rotation.y=-PI/2
 const radius=car.wheel[4]
 mesh(rim,new T.TorusGeometry(radius,.019,20,160),finish('leather','#24262b',18,2),0,0,0).name='steeringRim'
 // Wrap the centre stripe around the same cross-section as the grip.
 const stripe=new T.TorusGeometry(radius,.01935,20,6,.075)
 mesh(rim,stripe,finish('leather','#c9dc67'),0,0,0).rotation.z=PI/2-.0375
 const controls=group(steering)
 for(const s of [-1,1]){
  const pod=group(controls,-.028,-.012,s*.103)
  pod.rotation.x=-s*.24
  box(pod,.014,.042,.054,0,0,0,finish('rubber','#181e24'),.006)
  box(pod,.004,.03,.011,-.008,0,-s*.013,chrome,.002)
  for(let i=0;i<3;i++)box(pod,.002,.002,.008,-.011,.005*(i-1),-s*.013,'#323843')
  for(const y of [-.009,.009]){
   box(pod,.004,.014,.021,-.007,y,s*.008,'#313943',.002)
   box(pod,.001,.0014,.007,-.0095,y,s*.008,flat(ice))
   if(y>0)box(pod,.001,.007,.0014,-.0095,y,s*.008,flat(ice))
  }
  const paddle=group(binnacle,.412,.921,-.375+s*.139)
  paddle.rotation.z=-.365
  box(paddle,.008,.078,.026,0,0,0,chrome,.004)
  box(paddle,.004,.002,.011,-.005,.022,0,'#141b20')
  if(s>0)box(paddle,.004,.011,.002,-.005,.022,0,'#141b20')
 }
 batch(controls,true)
 box(centre,.257,.002,.002,0,-.061,.002,flat('#51cfdf'))
 box(centre,.273,.012,.018,0,.064,-.003,finish('leather','#161b21'),.004)
 let last='',lastScreen=''
 return (d,p,inside,lights)=>{
  steering.rotation.x=-d.steer*2.03
  binnacle.visible=inside
  if(!inside)return
  const km=abs(d.speed)*3.6,rpm=failure(p)?0:d.rpm
  speed.rotation.z=-sweep(min(1,km/160))
  tach.rotation.z=-sweep(min(1,rpm/8000))
  const gear=d.speed<-.05?'R':km<.2?'P':'D'+d.gear
  const sig=d.flash?d.signal:''
  const key=[gear,round(km),sig,lights,rpm>0].join()
  if(key!==last){
   last=key
   const q=digital.map.image.getContext('2d')
   q.fillStyle='#09131d';q.fillRect(0,0,256,288)
   q.textAlign='center';q.fillStyle=ice;q.font='bold 109px Arial'
   q.fillText(String(round(km)),128,155)
   q.font='bold 30px Arial';q.fillText('km/h',128,191)
   q.font='bold 42px Arial';q.fillStyle=amber;q.fillText(gear,128,232)
   q.fillStyle='#7bf998';q.font='bold 56px Arial'
   if(sig==='left'||sig==='hazard')q.fillText('◀',41,54)
   if(sig==='right'||sig==='hazard')q.fillText('▶',215,54)
   if(lights)q.fillText('◖≡',125,52)
   digital.map.needsUpdate=true
  }
  const info=[p.fuel.toFixed(1),Math.floor(p.mileage/10),round(p.heat*40)].join()
  if(info===lastScreen)return
  lastScreen=info
  const q=display.map.image.getContext('2d')
  q.fillStyle='#091421';q.fillRect(0,0,640,288)
  q.fillStyle='#273748';q.fillRect(0,0,640,54)
  q.fillStyle=ice;q.font='bold 26px Arial';q.fillText('S  /  27     •     YOL BİLGİSİ',25,37)
  q.font='bold 21px Arial';q.fillStyle='#97bccb'
  q.fillText('YAKIT',28,95);q.fillText('MESAFE',353,95)
  q.font='bold 46px Arial';q.fillStyle=p.fuel<=5?amber:ice
  q.fillText(p.fuel.toFixed(1)+' L',26,155)
  q.fillStyle=ice;q.fillText((p.mileage/1000).toFixed(2)+' km',350,155,268)
  for(let i=0;i<40;i++){
   q.fillStyle=i<p.fuel?(i<5?amber:'#83cdda'):'#26384b';q.fillRect(29+i*14.65,179,11,20)
  }
  q.font='bold 24px Arial';q.fillStyle=p.heat>.7?red:ice
  q.fillText('HARARET',28,259)
  q.fillStyle='#1f364a';q.fillRect(195,240,414,14);q.fillStyle=p.heat>.7?red:'#77c7d7'
  q.fillRect(195,240,414*p.heat,14)
  display.map.needsUpdate=true
 }
}
