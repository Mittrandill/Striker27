import {T,PI,group,box,beam,cyl,finish,batch,poster,canvasMat} from './engine.js'
import {clubEmblem} from './club-emblems.js'
import {glassPane} from './surfaces.js'

function mark(team){
 return canvasMat(384,136,(g,w,h)=>{
  g.fillStyle=team[2];g.fillRect(0,0,w,h)
  clubEmblem(g,team,67,68,114)
  g.fillStyle=team[3];g.font='900 italic 76px Arial';g.textAlign='center'
  g.fillText(team[1],241,93,215)
 },false)
}
function brow(team){
 return canvasMat(2048,108,(g,w,h)=>{
  g.fillStyle=team[2];g.fillRect(0,0,w,h)
  g.fillStyle=team[3];g.fillRect(0,h-7,w,5)
  g.textAlign='center';g.font='italic 900 71px Arial'
  g.fillText(team[0].toLocaleUpperCase('tr-TR'),w*.5,75,930)
  for(const end of [0,1]){
   g.save()
   if(end){g.translate(w,0);g.scale(-1,1)}
   for(let k=0;k<6;k++){
    const x=32+k*49
    g.globalAlpha=1-.14*k
    g.beginPath();g.moveTo(x,h-13);g.lineTo(x+38,0)
    g.lineTo(x+63,0);g.lineTo(x+25,h-13);g.fill()
   }
   g.restore()
  }
 },false)
}

// The headrests, seat backs and gussets share a common rake.
// Local Z points towards the touchline.
export function raceSeat(q,x,team){
 const skin=finish('suede',team[2]),piping=finish('suede',team[3])
 const shell=finish('rubber','#202936'),edge=finish('enamel','#6a7e89')
 box(q,.611,.103,.548,x,.43,-.008,shell,.051)
 box(q,.544,.101,.507,x,.489,.025,skin,.047)
 box(q,.276,.229,.359,x,.249,-.074,edge)
 box(q,.481,.058,.413,x,.156,-.077,shell)
 box(q,.513,.827,.163,x,.919,-.237,shell,.071).rotation.x=-.157
 box(q,.409,.827,.114,x,.916,-.174,skin,.053).rotation.x=-.157
 box(q,.361,.294,.162,x,1.416,-.308,skin,.071).rotation.x=-.157
 for(const k of [-1,1]){
  const u=x+k*.246
  box(q,.091,.145,.512,u,.517,.004,skin,.044)
  box(q,.091,.648,.196,u,.907,-.112,skin,.045).rotation.x=-.16
  box(q,.049,.211,.164,u-k*.043,1.264,-.199,piping,.025).rotation.z=k*.417
  box(q,.027,.028,.429,u,.577,.034,piping)
  beam(q,[u,.619,.023],[u,1.185,-.076],.013,piping,6)
 }
 for(let j=0;j<4;j++){
  const y=.696+j*.117
  box(q,.368,.012,.015,x,y,-.112-.16*(y-.913),shell)
 }
}
export function benchCover(side,x,z,team){
 const p=group(side,x,0,z)
 const shell=finish('enamel','#1f3744'),rail=finish('bronze','#93a3aa')
 const base=finish('rubber','#253543'),field=finish('enamel',team[2]),trim=finish('enamel',team[3])
 const glass=glassPane({color:0x78adc0,transparent:true,opacity:.253,roughness:.128,
  side:T.DoubleSide,metalness:.381,depthWrite:false})
 glass.forceSinglePass=true
 const badge=mark(team)
 box(p,8.11,.108,2.19,0,.062,0,base)
 box(p,8.18,.059,2.204,0,.135,0,shell)
 box(p,8.05,.781,.128,0,.53,-.946,field)
 box(p,8.09,.083,.166,0,.952,-.923,trim)
 box(p,8.252,.139,1.693,0,2.243,.283,field)
 box(p,8.21,.084,1.657,0,2.151,.289,shell)
 box(p,8.229,.382,.143,0,2.179,1.073,shell)
 poster(p,8.169,.365,0,2.179,1.148,brow(team))
 box(p,8.1,.689,.147,0,1.954,-.775,field).rotation.x=.658
 box(p,8.18,.072,.139,0,1.699,-.986,trim)
 poster(p,8,.762,0,1.325,-.965,glass)
 for(const k of [-1,1]){
  box(p,.068,1.943,.069,k*4.012,1.163,1.026,rail)
  box(p,.092,.079,2.083,k*4.012,.933,.037,shell)
  box(p,.073,.723,1.972,k*4.012,.527,.031,field)
  box(p,.05,.076,2.074,k*4.049,.884,.033,trim)
  poster(p,1.793,1.235,k*4.007,1.532,.129,glass,k*PI*.5)
 }
 for(let i=-3;i<=3;i++){
  const u=i*1.337
  box(p,.062,1.624,.091,u,.929,-.971,rail)
  beam(p,[u,1.682,-.946],[u,2.214,-.522],.047,rail,6)
  box(p,.071,.062,1.63,u,2.083,.273,rail)
 }
 for(let i=-4;i<=4;i++){
  const u=i*.837
  raceSeat(p,u,team)
  poster(p,.238,.086,u,1.429,-.218,badge).rotation.x=-.157
 }
 // One inset strip beneath each canopy.
 box(p,7.671,.027,.147,0,2.039,.859,new T.MeshBasicMaterial({color:new T.Color('#e4f9ff').multiplyScalar(2.34)}))
 batch(p)
 return p
}
