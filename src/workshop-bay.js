import {T,PI,scene,box,cyl,ell,beam,mesh,poster,group,canvasMat,finish,flat,batch} from './engine.js'
import {cord} from './cedar.js'
import {fixedLamp} from './street-lights.js'
import {signLight} from './lamp-fittings.js'

const ink='#193337',white='#fff0ca',orange='#d05224'
function wordmark(service){
 return canvasMat(1536,166,(g,w,h)=>{
  g.fillStyle=service?'#24333a':'#126358';g.fillRect(0,0,w,h)
  g.strokeStyle=service?'#f18b3a':'#efc46b';g.lineWidth=6;g.strokeRect(9,9,w-18,h-18)
  g.font=service?'italic 900 98px Arial':'bold 102px Georgia'
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=white
  g.fillText(service?'APEX   AUTO   SERVİS':'B A Y    M A R K E T',w/2,89,1147)
  for(const pos of [112,w-112]){
   g.save();g.translate(pos,h/2)
   g.beginPath();g.arc(0,0,47,0,PI*2);g.stroke()
   if(service){
    for(let j=0;j<8;j++){
     g.fillStyle='#f88337';g.fillRect(-9,-63,18,15)
     g.rotate(PI/4)
    }
    g.rotate(PI/4);g.fillStyle=white
    g.fillRect(-7,-22,14,49)
    g.beginPath();g.arc(0,-16,19,-.851,4.007);g.lineTo(-7,-8);g.lineTo(7,-8);g.fill()
    g.beginPath();g.arc(0,23,12,0,2*PI);g.fill()
   }else{
    g.beginPath();g.moveTo(-32,4);g.bezierCurveTo(-13,-12,15,21,31,5);g.stroke()
    g.beginPath();g.arc(0,-5,19,PI,2*PI);g.fill()
    g.fillRect(-19,21,38,6)
   }
   g.restore()
  }
 },false)
}
export function marketFront(p){
 const q=group(p),green=finish('enamel',ink),yellow=finish('bronze','#e4af51')
 box(q,6.621,.819,.107,82,2.998,-12.311,green,.034)
 poster(q,6.52,.71,82,3,-12.254,wordmark(false))
 for(const j of [-1,0,1])signLight(q,82+j*2.33,3.469,-12.293)
 fixedLamp(scene,82,3.313,-11.698,1.71,4.072,{cone:.48,width:5.966})
 for(const s of [-1,1]){
  const x=82+s*4.174
  for(const j of [-1,1]){
   box(q,2.83,.107,.45,x+j*1.483,2.551,-12.348,green,.018)
   box(q,2.587,.027,.081,x+j*1.483,2.496,-12.234,flat('#fff3d2',1.77)).castShadow=false
  }
  box(q,6.128,.097,.336,x,.442,-12.417,green)
  box(q,6.097,.027,.388,x,.497,-12.413,yellow)
  for(let j=-4;j<=4;j++)
   box(q,.061,.728,.056,x+j*.667,2.959,-12.328,yellow)
  for(const z of [-12.209,-14.067,-16.244]){
   fixedLamp(scene,x,2.786,z,3.863,5.615,{width:4.848,cone:.685})
  }
  // Ceiling boxes and the supply conduit for the refrigerated cases.
  box(q,4.543,.119,.302,x,3.292,-15.291,green,.019)
  beam(q,[x,2.547,-17.365],[x,3.131,-17.365],.033,green,7)
  beam(q,[x,3.136,-17.365],[x,3.221,-15.309],.033,green,7)
 }
 fixedLamp(scene,82,2.636,-12.961,4.132,5.69,{width:1.59,cone:.642})
 batch(q)
}

export function bayDetails(p){
 const q=group(p)
 const iron=finish('enamel','#29353c'),tint=finish('enamel',orange)
 const steel=finish('polished','#9aafb9'),rubber=finish('rubber','#161b1e')
 box(q,10.128,1.157,.143,104,4.393,-6.771,iron,.041)
 poster(q,9.918,1.071,104,4.392,-6.697,wordmark(true))
 for(let i=-2;i<=2;i++)signLight(q,104+2.086*i,5.012,-6.796,.182)
 fixedLamp(scene,104,4.819,-6.219,2.169,5.215,{cone:.41,width:9.226})
 for(const s of [-1,1]){
  const edge=104+7.726*s,bay=104+3.221*s,x=104+s*5.59
  for(let j=0;j<16;j++)box(q,4.446,.068,.085,x,1.308+j*.145,-7.216,iron)
  for(const u of [edge,bay]){
   box(q,.187,4.817,.232,u,2.386,-7.156,iron)
   box(q,.048,4.689,.243,u-.024*s,2.362,-7.151,tint)
  }
  box(q,4.446,.068,.051,x,1.218,-7.104,steel)
  box(q,4.446,.176,.204,x,3.581,-7.223,iron,.02)
  fixedLamp(scene,x,3.331,-6.785,4.485,6.221,{width:3.434,cone:.61})
  // Roll-up track and exposed roof trusses stay outside the lift posts.
  box(q,.092,.214,.274,bay-.178*s,3.748,-7.285,steel)
  for(const z of [-8.016,-11.245,-14.813]){
   const h=4.486
   box(q,.142,.514,.249,x+s*1.856,4.287,z,steel)
   beam(q,[x+s*1.856,3.84,z],[x+.561*s,h,z],.063,steel,6)
   box(q,7.56,.129,.108,104+3.76*s,h,z,steel)
   for(let j=0;j<5;j++){
    const u=104+j*1.509*s
    beam(q,[u,h,z],[u+.742*s,4.091,z],.023,iron,6)
    beam(q,[u+.742*s,4.091,z],[u+1.509*s,h,z],.023,iron,6)
   }
   box(q,7.53,.074,.077,104+3.76*s,4.062,z,iron)
  }
  // Retractable hose reels and air line. Both suspension points are fixed.
  const u=104+s*3.714
  box(q,.091,.454,.127,u,3.897,-8.164,steel)
  for(const j of [-1,1]){
   cyl(q,.224,.224,.035,u,3.668,-8.164+j*.086,tint,18).rotation.x=PI/2
   mesh(q,new T.TorusGeometry(.174,.019,6,22),rubber,u,3.668,-8.164+j*.116)
  }
  cyl(q,.061,.061,.297,u,3.668,-8.164,iron).rotation.x=PI/2
  cord(q,[[u,3.616,-8.082],[u+.157*s,3.308,-8.067],[u+.077*s,2.386,-8.069],
   [u+.186*s,1.935,-8.071],[u+.413*s,1.966,-8.095],[u+.499*s,2.726,-8.069]],.016,tint,21)
  box(q,.061,.184,.083,u+.489*s,2.743,-8.073,rubber,.009)
  // Illuminate the workbench, not only the sign on the front of the bay.
  for(const z of [-10.12,-14.736]){
   fixedLamp(scene,104+2.27*s,4.09,z,8.114,7.034,{angle:PI/2,width:3.061,cone:.831,clip:[96.4,111.6,-17.5,-6]})
  }
  fixedLamp(scene,x,4.18,-12.35,8.316,6.634,{width:2.97,cone:.841,clip:[96.4,111.6,-17.5,-6.45]})
  box(q,1.743,.076,.094,x,4.113,-6.831,steel)
  for(let j=0;j<7;j++){
   const y=.422+j*.238
   box(q,.132,.032,.033,edge-.101*s,y,-7.027,steel)
   ell(q,.017,.018,.019,edge-.101*s,y,-7.006,rubber,6)
  }
 }
 cyl(q,.139,.139,6.302,104,3.708,-7.416,iron,16).rotation.z=PI/2
 for(const j of [-1,1]){
  const u=104+j*3.008
  cyl(q,.156,.156,.063,u,3.708,-7.416,tint,16).rotation.z=PI/2
 }
 fixedLamp(scene,104,2.95,-16.663,3.341,4.24,{width:4.28,cone:.664,clip:[99,109,-17.4,-13]})
 batch(q)
}
