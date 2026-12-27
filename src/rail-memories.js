import {T,PI,scene,group,mesh,cyl,ell,beam,box,poster,finish,canvasMat,batch,random,sin,cos} from './engine.js'
import {glassPane} from './surfaces.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'
import {flattenShell} from './house-fabric.js'
import {sceneChoice} from './encounters.js'
import {wheel} from './gar-signage.js'

const navy='#163644',paper='#ffedc6',ochre='#cfa35c',teal='#28716e'
const gilt=()=>finish('bronze',ochre)
const ink=()=>finish('enamel',navy)
const wood=()=>finish('walnut','#d6a268')

function plaque(p,x,y,z,title,text){
 const face=canvasMat(827,111,(g,w,h)=>{
  g.fillStyle=navy;g.fillRect(0,0,w,h)
  g.strokeStyle=ochre;g.lineWidth=4;g.strokeRect(4,4,w-8,h-8)
  g.textAlign='center';g.fillStyle=paper;g.font='bold 44px Arial';g.fillText(title,w/2,53,w-44)
  g.fillStyle='#ffd999';g.font='bold 33px Arial';g.fillText(text,w/2,95,w-37)
 },false)
 face.roughness=.734;face.emissiveMap=face.map;face.emissive.setRGB(.226,.196,.14)
 box(p,1.033,.149,.027,x,y,z,gilt(),.004)
 poster(p,1.01,.136,x,y,z+.015,face)
}

function tickets(p){
 const ticket=canvasMat(680,324,(g,w,h)=>{
  g.fillStyle='#e5c188';g.fillRect(0,0,w,h)
  for(let j=0;j<5134;j++){
   g.fillStyle=j%2?'#78352030':'#ffe5c340'
   g.fillRect(random(j)*w,random(j-176)*h,2,2)
  }
  g.strokeStyle=navy;g.lineWidth=6;g.strokeRect(17,17,w-34,h-34)
  g.textAlign='center';g.fillStyle=navy;g.font='bold 37px Arial';g.fillText('ASTER   •   HAT 27',285,75)
  g.font='bold 61px Georgia';g.fillText('BANLİYÖ',285,166)
  wheel(g,285,241,1.397,navy)
  g.setLineDash([6,6])
  g.beginPath();g.moveTo(538,16);g.lineTo(538,307);g.stroke()
  g.translate(583,166);g.rotate(PI/2);g.fillStyle='#993d29';g.font='bold 43px Arial';g.fillText('027453',0,0)
 },false)
 const t=poster(p,.481,.229,.18,.014,.088,ticket)
 t.rotation.z=.168
 box(p,.487,.236,.064,.18,.014,.053,wood()).rotation.z=.168
 const punch=group(p,-.29,-.048,.128)
 punch.rotation.z=-.557
 for(const s of [-1,1]){
  beam(punch,[0,0,0],[s*.087,-.191,0],.021,gilt())
  beam(punch,[0,0,0],[s*.044,.138,0],.017,gilt())
  box(punch,.043,.16,.046,s*.083,-.171,0,ink(),.01).rotation.z=s*.388
  box(punch,.054,.053,.066,s*.041,.14,0,gilt())
 }
 cyl(punch,.034,.034,.067,0,0,0,ink(),16).rotation.x=PI/2
}

function signalKey(p){
 const brass=gilt(),frame=group(p,0,.054,.124)
 frame.rotation.z=.28
 mesh(frame,new T.TorusGeometry(.119,.032,7,28),brass,-.243,0,0)
 beam(frame,[-.125,0,0],[.444,0,0],.024,brass,16)
 for(const x of [-.113,-.073,.247,.422])cyl(frame,.044,.045,.037,x,0,0,brass,15).rotation.z=PI/2
 for(const [x,height] of [[.298,.109],[.331,.063],[.38,.142]])box(frame,.042,height,.039,x,-.5*height,0,brass)
 for(const x of [-.24,.13])cyl(frame,.017,.017,.106,x,.089,-.028,ink(),10).rotation.x=PI/2
}
function timepiece(q){
 const p=group(q,-.113,-.021,.083)
 const metal=gilt()
 cyl(p,.201,.19,.048,0,0,0,metal,40).rotation.x=PI/2
 mesh(p,new T.TorusGeometry(.184,.014,7,40),metal,0,0,.032)
 cyl(p,.032,.033,.049,0,.206,0,metal,15)
 mesh(p,new T.TorusGeometry(.045,.009,5,19),metal,0,.237,0)
 const dial=canvasMat(508,508,g=>{
  g.translate(254,254)
  g.fillStyle=paper;g.beginPath();g.arc(0,0,253,0,PI*2);g.fill()
  g.fillStyle=navy;g.textAlign='center';g.textBaseline='middle';g.font='bold 54px Georgia'
  for(let j=0;j<60;j++){
   g.fillRect(j%5?-2:-4,-239,j%5?4:8,j%5?11:22)
   if(j%5===0){
    g.save();g.translate(0,-177);g.rotate(-j*PI/30);g.fillText(j/5||12,0,0);g.restore()
   }
   g.rotate(PI/30)
  }
  wheel(g,0,76,.682,teal)
  g.font='bold 29px Georgia';g.fillText('R. S.',0,-74)
 },false,true)
 dial.alphaTest=.5;dial.transparent=false;dial.depthWrite=true
 dial.emissiveMap=dial.map;dial.emissive.setRGB(.178,.13,.084)
 poster(p,.352,.352,0,0,.029,dial)
 cyl(p,.012,.013,.038,0,0,.061,metal).rotation.x=PI/2
 // A fine chain hangs from a hook to the right, with alternating link planes.
 for(let j=0;j<32;j++){
  const u=j/31
  const a=mesh(p,new T.TorusGeometry(.019,.004,4,9),metal,.05+u*.498,.231-.412*sin(u*PI),0)
  a.rotation.y=j%2?.958:0
 }
 cyl(p,.026,.026,.073,.551,.246,0,metal).rotation.x=PI/2
 const hands=[0,1].map((v)=>{
  const length=v?.098:.143
  return box(q,.012+v*.006,length+.023,.009,-.113,-.021,.138+.014*v,ink())
 })
 // Only the hands move. Leave their transforms out of the static batches.
 for(const hand of hands)hand.removeFromParent()
 return {hands,update(date){
  for(let i=0;i<2;i++){
   const a=PI*(date%(i?720:60))/(i?360:30)
   const radius=((i?.098:.143)-.023)*.5
   hands[i].rotation.z=-a
   hands[i].position.x=-.113+sin(a)*radius
   hands[i].position.y=-.021+cos(a)*radius
  }
 }}
}
function modelSeat(p,choice){
 const navyVelvet=finish('weave','#26625f',3,3),plum=finish('weave','#a84738',3,3)
 const q=group(p,-.251,-.247,.112)
 q.rotation.y=.294
 const fabric=choice===1?plum:navyVelvet
 box(q,.358,.267,.036,0,.275,0,wood(),.013).rotation.x=-.117
 box(q,.317,.237,.053,0,.277,.023,fabric,.013).rotation.x=-.117
 box(q,.356,.064,.143,0,.159,.049,fabric,.011)
 box(q,.371,.042,.122,0,.116,.055,wood())
 box(q,.288,.083,.066,0,.374,.016,finish('weave','#ffdcab'),.011)
 for(const s of [-1,1]){
  box(q,.023,.229,.039,s*.162,.124,.104,wood())
  box(q,.037,.025,.128,s*.162,.244,.044,gilt(),.006)
  for(const y of [.234,.308])ell(q,.006,.006,.006,.081*s,y,.056,gilt(),6)
 }
 const sign=canvasMat(448,222,(g,w,h)=>{
  const copied=choice===1
  g.fillStyle=copied?'#f4dfb2':'#a6744b';g.fillRect(0,0,w,h)
  for(let j=0;j<2000;j++){
   g.fillStyle=j%2?'#573c284a':'#fff3c029'
   g.fillRect(random(j)*w,random(j-93)*h,19+random(j+953)*62,.5+random(j-62)*2)
  }
  g.strokeStyle='#382a22';g.fillStyle='#382a22'
  g.textAlign='center';g.font='bold 35px Georgia'
  g.fillText(copied?'YATAKLI   /   27':'HİZMETE GİRİŞ',224,64)
  g.font='bold 74px Georgia'
  g.fillText(copied?'Kenji':'1987',224,169)
 },false)
 sign.roughness=.79
 sign.bumpMap=sign.map;sign.bumpScale=.67
 box(p,.449,.238,.036,.209,.002,.054,wood()).rotation.z=-.117
 poster(p,.438,.217,.209,.002,.079,sign).rotation.z=-.117
 if(!choice){
  const signature=canvasMat(406,72,g=>{
   g.fillStyle='#b97e4c';g.fillRect(0,0,406,72)
   g.textAlign='center';g.font='italic bold 58px Georgia';g.fillStyle='#332119'
   g.fillText('Kenji',203,56)
  },false)
  poster(q,.292,.039,0,.116,.118,signature)
 }
}

export function stationMemories(parent,world){
 const root=group(parent,-2.118,1.884,-.004)
 root.rotation.y=PI/2
 root.userData.moving=true
 const frame=group(root)
 box(frame,2.447,.767,.097,0,.003,-.011,finish('weave','#244d4e',6,2))
 for(const s of [-1,1]){
  box(frame,2.508,.052,.301,0,.387*s,.113,wood())
  box(frame,2.517,.027,.041,0,.382*s,.255,gilt())
  box(frame,.046,.744,.278,1.232*s,0,.102,wood())
  box(frame,.834,.029,.049,.608*s,.349,.059,frosted())
 }
 box(frame,.036,.737,.285,0,0,.113,wood())
 const pane=glassPane({transparent:true,opacity:.083,color:'#b3d1c0',roughness:.29,metalness:.166,depthWrite:false})
 poster(frame,2.431,.751,0,0,.257,pane)
 fixedLamp(scene,-1.824,2.217,-125.498,1.586,2.245,{width:2.063,angle:PI/2})
 batch(frame)
 const sections=[]
 for(const id of [210,222]){
  const x=id===210?-.609:.609
  const choices=[]
  const first=group(root,x,.059,.015)
  if(id===222)tickets(first)
  else signalKey(first)
  plaque(first,0,-.338,.232,id===210?'SİNYAL ANAHTARI':'YOLCU BİLETİ',id===210?'Eski makas kulübesi':'Banliyö   •   Hat 27')
  flattenShell(first);batch(first)
  let watch
  if(id===210){
   const q=group(root,x,.059,.018)
   watch=timepiece(q)
   flattenShell(q);batch(q)
   q.add(...watch.hands)
   for(const choice of [0,1]){
    const label=group(root,x,.059,.018)
    plaque(label,0,-.338,.232,'Edgar Weiss',choice?'Cep saati   •   Kuleyle aynı anda':'Cep saati   •   Son sabah')
    choices.push({body:q,label})
   }
  }else for(const choice of [0,1]){
   const q=group(root,x,.059,.018)
   modelSeat(q,choice)
   plaque(q,0,-.338,.232,'Kenji Ito',choice?'Annesi için aldığı kalem izi':'Yataklı vagon   •   Koltuk maketi')
   flattenShell(q);batch(q)
   choices.push({body:q})
  }
  sections.push(date=>{
   const choice=sceneChoice(world.c,id)
   first.visible=choice==null
   for(const [v,{body,label}] of choices.entries()){
    if(label){label.visible=choice===v;body.visible=!first.visible}
    else body.visible=choice===v
   }
   if(!first.visible)watch?.update(choice?date:370)
  })
 }
 return date=>{
  const c=world.c
  root.visible=Math.abs(c.z+125.5)<13&&Math.abs(c.x)<11
  if(root.visible)for(const show of sections)show(date)
 }
}
