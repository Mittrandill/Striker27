import {T,V,group,PI,box,beam,cyl,ell,mat,flat,poster,finish,canvasMat,batch,glow,mesh,scene,sin,cos} from './engine.js'
import {landing,mooring,fare} from './voyage.js'
import {cash} from './data.js'
import {fixedLamp} from './street-lights.js'
import {dropLantern,frosted} from './lamp-fittings.js'
import {jetty} from './dockside.js'
import {lifebuoy} from './seawalk.js'

const navy='#144757',cream='#f5e8c7',brass='#dda352'
function sign(board){
 return canvasMat(board?512:1024,board?690:201,(g,w,h)=>{
  g.fillStyle=board?cream:navy;g.fillRect(0,0,w,h)
  g.strokeStyle=brass;g.lineWidth=6;g.strokeRect(11,11,w-22,h-22)
  g.lineWidth=2;g.strokeRect(19,19,w-38,h-38)
  g.textAlign='center'
  function print(text,font,y,color){
   g.font=font;g.fillStyle=color;g.fillText(text,w*.5,y,w*.81)
  }
  if(!board){
   print('A S T E R   İ S K E L E S İ','bold 74px Georgia',101,cream)
   print('B A Y   2 7       •       A Z U R E   H A T T I','bold 33px Arial',158,'#f8c884')
  }else{
   print('B A Y    2 7','bold 47px Georgia',89,navy)
   print('AZURE TURU','bold 50px Arial',159,navy)
   g.fillStyle='#b34e2e';g.fillRect(49,196,w-98,5)
   print('HER SAAT BAŞI','bold 33px Arial',265,navy)
   print('07.00 – 21.00','bold 54px Georgia',337,navy)
   print('40 DAKİKA','bold 36px Arial',407,navy)
   print(cash(fare),'bold 76px Georgia',502,'#994229')
   g.fillStyle=navy;g.fillRect(44,551,w-88,88)
   print('B İ L E T','bold 47px Arial',612,cream)
  }
 },false)
}
export function pier(w){
 const {x,z}=landing,q=group(w.static,x,0,25.72)
 const wood=finish('timber','#9e6f4c'),paint=finish('enamel',navy),ivory=finish('paint',cream)
 const cap=finish('bronze',brass),steel=finish('polished','#ccc8bb')
 jetty(q)
 const gable=new T.Shape()
 gable.moveTo(-1.629,0);gable.lineTo(1.629,0);gable.lineTo(0,.349);gable.closePath()
 mesh(q,new T.ExtrudeGeometry(gable,{depth:2.108,bevelEnabled:false}),ivory,0,2.994,-1.251)
 box(q,3.383,.062,2.162,0,2.981,-.202,cap)
 for(const s of [-1,1]){
  // Fluted uprights, curved knees and a shallow, seamed tin roof.
  for(const v of [-.874,.561]){
   const u=1.334*s
   box(q,.179,2.86,.177,u,1.42,v,paint,.016)
   box(q,.255,.318,.25,u,.156,v,paint,.036)
   for(const y of [.295,1.15,2.311,2.712])box(q,.214,.054,.211,u,y,v,cap,.014)
   beam(q,[u,2.146,v],[u-s*.6,2.715,v],.052,paint)
   beam(q,[u,2.36,v],[u-s*.34,2.715,v],.029,cap)
  }
  w.wall(x+1.334*s,25.066,.273,1.314)
  const lid=box(q,1.943,.092,2.382,.905*s,3.192,-.203,paint,.023)
  lid.rotation.z=-s*.209
  for(let j=0;j<7;j++)box(q,1.901,.037,.031,.905*s,3.243,-1.365+j*.391,steel).rotation.z=-s*.209
  const y=2.072,u=1.361*s
  beam(q,[u,2.469,-.912],[u,2.469,-1.383],.031,paint)
  beam(q,[u,2.637,-.912],[u,2.469,-1.332],.019,cap)
  cyl(q,.034,.034,.163,u,2.403,-1.369,cap,9)
  dropLantern(q,u,y,-1.369,.95)
  fixedLamp(scene,x+u,y,24.343,5.832,6.156,{cone:.49})
  fixedLamp(scene,x+1.465*s,1.19,28.995,1.474,3.79,{cone:.742})
  cyl(q,.064,.068,.169,1.464*s,1.158,3.264,frosted(),10).castShadow=false
  cyl(q,.045,.091,.064,1.464*s,1.269,3.264,paint,10)
  for(const v of [-.874,.561]){
   const ring=new T.TorusGeometry(.121,.013,6,24)
   mesh(q,ring,cap,s*1.152,2.545,v)
   box(q,.205,.056,.202,1.334*s,.406,v,ivory,.009)
   for(let j=-1;j<=1;j++)for(const d of [-1,1])
    box(q,.012,1.056,.015,s*1.334+j*.033,1.731,v+.087*d,cap)
  }
 }
 for(const end of [-1.274,.875]){
  for(const s of [-1,1]){
   const vent=group(q,s*.874,3.079,end)
   for(let j=-4;j<=4;j++){
    const h=.079-.012*j
    box(vent,.05,h,.024,s*j*.078,.031-j*.006,0,paint,.008)
   }
   batch(vent)
   beam(q,[0,3.329,end],[s*1.665,2.989,end],.021,cap)
  }
  // A compass rose in a turned frame beneath the ridge.
  cyl(q,.183,.183,.062,0,3.131,end,paint,28).rotation.x=PI/2
  mesh(q,new T.TorusGeometry(.153,.018,6,27),cap,0,3.131,end)
  for(let j=0;j<8;j++){
   const t=j*PI/4,r=j%2?.098:.144
   beam(q,[0,3.131,end+.032*Math.sign(end)],[r*cos(t),3.131+r*sin(t),end+.032*Math.sign(end)],.012,cap,5)
  }
  ell(q,.036,.038,.069,0,3.131,end,cap,8)
 }
 for(const s of [-1,1]){
  box(q,.076,.066,2.475,1.837*s,2.984,-.2,cap,.016)
  ell(q,.053,.081,.053,1.827*s,3.067,-1.407,cap)
 }
 cyl(q,.057,.057,2.531,0,3.425,-.198,cap,12).rotation.x=PI/2
 cyl(q,.021,.052,.288,0,3.565,-1.32,paint)
 ell(q,.049,.061,.049,0,3.743,-1.32,cap)
 dropLantern(q,0,2.504,.306,.893)
 cyl(q,.029,.02,.231,0,2.893,.306,cap)
 fixedLamp(scene,x,2.534,26.036,7.161,6.061,{cone:.658})
 fixedLamp(scene,x,3.089,24.117,1.78,3.102,{width:2.465,cone:.667})
 box(q,3.21,.581,.23,0,2.662,-.87,ivory,.022)
 const letters=sign(false)
 for(const s of [-1,1])poster(q,2.82,.546,0,2.662,-.87+.119*s,letters,s<0?PI:0)
 // Turnstile and brass ticket slot.
 box(q,.404,1.138,.488,.872,.569,-.377,paint,.074)
 const brushed=mat('#b89351',.381,.68)
 box(q,.417,.111,.511,.872,1.115,-.377,brushed,.039)
 for(const s of [-1,1])for(const k of [-1,1]){
  const x=.872+s*.151,z=-.377+k*.192
  cyl(q,.008,.008,.006,x,1.171,z,steel)
  box(q,.009,.002,.002,x,1.174,z,navy).rotation.y=k
 }
 box(q,.246,.063,.011,.872,1.021,-.629,'#071e27',.023)
 box(q,.218,.093,.166,.872,1.194,-.445,navy,.026)
 const pad=group(q,.872,1.246,-.461)
 pad.userData.moving=true
 const led=box(pad,.159,.01,.103,0,0,0,flat('#fbc764',1.22),.004)
 box(pad,.146,.009,.09,0,.003,0,mat('#112032',.189,.42),.004)
 const display=canvasMat(384,172,g=>{
  g.fillStyle='#152c39';g.fillRect(0,0,384,172)
  g.fillStyle=cream;g.font='bold 33px Arial';g.textAlign='center';g.fillText('BİLETİNİ OKUT',192,138)
  g.strokeStyle='#8cdec9';g.lineWidth=7
  for(let j=1;j<=3;j++){
   g.beginPath();g.arc(192,96,22*j,-2.29,-.852);g.stroke()
  }
 })
 poster(pad,.119,.058,0,.009,0,display).rotation.set(-PI/2,PI,0,'YXZ')
 const mark=glow(pad,0,.018,0,.145,.122,'#81ffc1',.38)
 mark.visible=false
 const turn=group(q,.579,.849,-.443)
 turn.userData.moving=true
 beam(turn,[.215,0,0],[-.035,0,0],.166,steel,14)
 for(let j=0;j<3;j++){
  const a=PI*2*j/3
  const dy=Math.sin(a),dz=-Math.cos(a)
  beam(turn,[0,.11*dy,.11*dz],[-1.209,.553*dy,.553*dz],.031,steel,12)
  beam(turn,[-1.216,.553*dy,.553*dz],[-1.131,.523*dy,.523*dz],.034,paint)
 }
 batch(turn)
 const path=group(q,0,.593,3.641)
 path.userData.moving=true
 box(path,1.864,.096,1,0,0,.5,finish('driftwood','#d9b280',.981,1.06))
 for(const k of [-1,1]){
  box(path,.082,.154,1,.911*k,.04,.5,steel)
  box(path,.062,.016,1,.774*k,.053,.5,brass)
 }
 for(let j=0;j<8;j++)box(path,1.464,.019,.027,0,.057,.057+.127*j,steel)
 batch(path)
 const u=-2.224
 box(q,1.139,1.441,.158,u,1.588,-.811,wood,.033)
 poster(q,1.01,1.317,u,1.588,-.897,sign(true),PI)
 box(q,1.288,.093,.591,u,2.345,-.932,paint,.019)
 box(q,1.31,.031,.592,u,2.321,-.932,cap,.007)
 box(q,1.026,.019,.071,u,2.287,-1.151,frosted()).castShadow=false
 fixedLamp(scene,x+u,2.224,24.357,1.708,3.54,{width:.845,cone:.77})
 lifebuoy(q,u,1.561,-.637,.959)
 for(const s of [-1,1]){
  box(q,.05,.083,.156,u+s*.121,1.874,-.656,cap)
  box(q,.127,.081,.177,u+.406*s,.904,-.788,cap,.016)
  box(q,.164,.184,.199,u+.406*s,.087,-.788,paint,.017)
 }
 for(const s of [-1,1])box(q,.107,1.086,.153,u+.406*s,.537,-.788,wood)
 w.wall(x+u,24.909,1.185,.317)
 w.wall(x,25.419,2.497,.283,false)
 w.hotSpot(x,z,'ferry','Bay 27 · Vapur bileti',1.72)
 w.hotSpot(x+u,z,'ferry','Bay 27 · Vapur bileti',1.675)
 batch(q)
 q.traverse(o=>o.layers.enable(2))
 const join=V()
 return {
  turn,
  flash(checked){led.material=checked?flat('#89ffd0',1.88):flat('#fbc764',1.22);mark.visible=checked},
  align(ship){
   // The hinged, telescoping section follows the actual water level.
   const reach=Math.max(0,1-Math.abs(ship.position.x-mooring.x)*2.1-Math.abs(ship.position.z-mooring.z))
   path.visible=reach>.01
   if(!path.visible)return
   ship.localToWorld(join.set(x-mooring.x,1.192,-1.767))
   const rise=join.y-path.position.y,run=join.z-q.position.z-path.position.z
   path.rotation.x=-Math.atan2(rise,run)
   path.scale.z=Math.hypot(run,rise)*reach
  }
 }
}
