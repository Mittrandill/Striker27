import {T,PI,scene,group,mesh,cyl,beam,box,poster,finish,canvasMat,batch,blob,sin,cos,random} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'
import {flattenShell} from './house-fabric.js'
import {sceneChoice} from './encounters.js'

const green='#174545',milk='#ffebbf',vermilion='#bd4c32',gold='#d59a46',ink='#162f34'
const brass=()=>finish('bronze',gold)
const iron=()=>finish('enamel',ink)
const wood=()=>finish('walnut','#e2bd90')
const dark=()=>finish('rubber','#2d2824')

function label(emek,n){
 const details=emek?[
  ['SOKAĞIN SESİ','Mikrofon denemesi','Bir fotoğrafın sesi olur mu?'],
  ['01   /   İSKELE','Vapur halatı','Sofia ilk vuruşta iskeleyi bildi.'],
  ['01   /   EVDE','İki kare','Önce ablamın kahkahası var.']
 ]:[
  ['SÖZLÜ TARİH','Mahalle arşivi','İlk kaseti kiminle doldursak?'],
  ['01   /   EDGAR WEISS','İlk sefer','İlk yolcum annemdi.'],
  ['01   /   ALBA MORETTI','Gece vardiyası','Önlüğü giy de beraber yoğuralım.']
 ]
 const [code,headline,note]=details[n]
 const m=canvasMat(688,401,(g,w,h)=>{
  g.fillStyle=milk;g.fillRect(0,0,w,h)
  g.fillStyle=green;g.fillRect(0,0,w,81)
  g.textAlign='center'
  g.fillStyle=milk;g.font='bold 41px Arial';g.fillText(code,w/2,55,632)
  g.font='bold 71px Georgia';g.fillStyle=ink;g.fillText(headline,w/2,168,633)
  g.fillStyle=vermilion
  for(let i=0;i<121;i++){
   const a=i/120,height=3+(n===0?0:74*(.35+random(i+n))*(emek?Math.exp(-Math.abs(Math.sin((a-.116)*PI*(n+1)))*3.41):Math.abs(sin(a*13))))
   g.fillRect(42+5*i,235-height/2,3.5,height)
  }
  g.font='italic 40px Georgia';g.fillStyle=ink;g.fillText(note,w/2,323,632)
  g.font='bold 25px Arial';g.fillStyle=green
  g.fillText(emek?'SES     /     JULES LAURENT':'DERLEYEN     /     VERA NOVAK',w/2,379)
 },false)
 m.emissiveMap=m.map;m.emissive.setRGB(.148,.132,.085)
 return m
}

function journal(){
 return canvasMat(828,698,(g,w,h)=>{
  g.fillStyle=milk;g.fillRect(0,0,w,h)
  g.fillStyle=vermilion;g.fillRect(22,22,w-44,h-44)
  g.fillStyle='#eeb554';g.beginPath();g.arc(493,329,147,0,2*PI);g.fill()
  g.fillStyle=green
  for(let i=0;i<15;i++){
   const y=411-72*random(46+i)
   g.fillRect(22+i*52,y,55,460-y)
   for(let k=0;k<3;k++){
    g.fillStyle=k===1&&i%3?milk:ink;g.fillRect(34+i*52+12*k,y+9,8,16)
   }
   g.fillStyle=green
  }
  g.fillStyle=ink;g.fillRect(22,438,784,238)
  g.fillStyle=milk
  for(const [x,y] of [[97,298],[238,332],[775,311]]){
   g.fillRect(x-3,y,7,176);g.fillRect(x-28,y,56,5)
   for(let k=-2;k<3;k++)g.fillRect(x-26+11*k+23,y-19,6,23)
  }
  g.save();g.translate(462,399);g.rotate(.121)
  g.fillStyle=milk;g.fillRect(-219,-112,438,224)
  g.fillStyle=green;g.fillRect(-197,-91,394,176)
  g.fillStyle=milk;g.fillRect(-191,-85,382,68)
  for(const a of [-1,1]){
   g.fillStyle=ink;g.beginPath();g.arc(a*105,23,42,0,2*PI);g.fill()
   g.fillStyle=milk;g.beginPath();g.arc(a*105,23,21,0,2*PI);g.fill()
  }
  g.fillStyle=vermilion;g.fillRect(-57,4,114,38)
  g.fillStyle=ink;g.textAlign='center';g.font='italic bold 42px Georgia';g.fillText('Vera Novak',0,-36)
  g.restore()
  g.fillStyle=milk;g.textAlign='center';g.font='bold 108px Georgia';g.fillText('İki mahalle',w/2,151,728)
  g.font='bold 36px Arial';g.fillText('A Y N I   F İ N A L   •   İ K İ   Ş A M P İ Y O N',w/2,223,717)
  g.font='bold 41px Arial';g.fillText('L I N D E N    A V L U',w/2,631)
  for(let i=0;i<26522;i++){
   g.fillStyle=i%2?'#ffe0ae28':'#46231026'
   g.fillRect(random(i)*w,random(i+46)*h,2,1+2*random(i-3))
  }
 },false)
}

function camera(p){
 const m=iron(),trim=finish('brushed','#e1e3dd'),pad=dark()
 const body=group(p,0,.155,0)
 body.rotation.y=-.224
 box(body,.491,.302,.158,0,0,0,m,.024)
 for(const b of [-1,1]){
  box(body,.493,.047,.171,0,b*.13,0,trim,.013)
  cyl(body,.046,.047,.047,b*.158,.165,0,pad,16)
 }
 box(body,.139,.068,.169,-.034,.177,0,trim,.023)
 box(body,.094,.043,.038,-.034,.173,.079,m)
 box(body,.051,.026,.021,-.034,.173,.091,milk)
 for(const [r,z,d,c] of [[.126,.092,.032,trim],[.109,.112,.037,m],[.119,.142,.039,pad],
  [.109,.173,.033,m],[.113,.191,.014,trim],[.108,.202,.016,m],[.081,.212,.011,pad],[.063,.219,.008,finish('polished','#1d5963')]])
  cyl(body,r,r,d,-.032,0,z,c,28).rotation.x=PI/2
 for(let j=0;j<26;j++){
  const a=j*2*PI/26
  box(body,.008,.008,.034,-.032+.119*cos(a),.119*sin(a),.142,ink).rotation.z=a
 }
 cyl(body,.017,.017,.015,-.058,.024,.221,'#99ced2',10).rotation.x=PI/2
 cyl(body,.019,.019,.032,.136,.199,.02,vermilion,12)
}

function cleat(p){
 const m=finish('bronze','#526661'),rope=finish('weave','#d49f61')
 box(p,.567,.046,.257,0,.028,0,m,.015)
 for(const x of [-.18,.18]){
  cyl(p,.041,.061,.177,x,.124,0,m,10)
  cyl(p,.074,.078,.034,x,.211,0,m,12)
  for(const z of [-.087,.087])cyl(p,.021,.021,.019,x*1.36,.053,z,brass(),6)
 }
 // Cross the horns in a figure of eight with clearance at each overlap.
 const points=Array.from({length:109},(_,j)=>{
  const a=j*PI/18
  return new T.Vector3(.262*sin(a),.071+j*.00108,.097*sin(2*a))
 })
 mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),136,.014,7,false),rope,0,0,0)
}

function microphone(q){
 const m=iron(),g=brass()
 cyl(q,.099,.121,.029,0,.016,0,m,16)
 cyl(q,.017,.028,.209,0,.113,0,g)
 for(const a of [-1,1]){
  beam(q,[0,.123,0],[a*.101,.161,0],.012,g)
  beam(q,[a*.101,.162,0],[a*.101,.303,0],.012,g)
 }
 box(q,.179,.203,.105,0,.282,0,g,.041)
 for(let j=0;j<7;j++)box(q,.146,.011,.012,0,.224+.021*j,.052,m)
 box(q,.016,.163,.019,0,.284,.052,g)
}

function keepsake(p,bakery){
 if(bakery){
  const dough=finish('weave','#fff2d2'),red=finish('weave','#a23124')
  for(let j=0;j<3;j++){
   const u=(j-1)*.021
   box(p,.488,.064,.251,u,.039+j*.06,0,dough,.021)
   for(const a of [-1,1])box(p,.491,.026,.026,u,.036+j*.06,.092*a,red,.005)
  }
  // Wooden rolling pin on top of the folded apron.
  const roller=group(p,0,.253,0)
  roller.rotation.y=.15
  cyl(roller,.066,.066,.413,0,0,0,wood(),14).rotation.z=PI/2
  for(const s of [-1,1]){
   cyl(roller,.029,.028,.172,s*.257,0,0,wood()).rotation.z=PI/2
   cyl(roller,.032,.034,.018,s*.319,0,0,brass()).rotation.z=PI/2
  }
 }else{
  // A conductor's green lantern and two worn paper tickets.
  const metal=finish('enamel','#275d52'),m=brass()
  box(p,.217,.236,.144,-.133,.132,0,metal,.022)
  cyl(p,.122,.116,.054,-.133,.274,0,m,10)
  mesh(p,new T.TorusGeometry(.06,.011,6,22),m,-.133,.353,0)
  for(const [d,z,v] of [[.092,.077,m],[.074,.094,frosted()],[.017,.119,metal]])
   cyl(p,d,d,.035,-.133,.127,z,v,16).rotation.x=PI/2
  for(const j of [-1,1]){
   const ticket=group(p,.171,.107,.008*j)
   ticket.rotation.z=j*.37
   box(ticket,.113,.186,.012,0,0,0,milk)
   for(const y of [-.064,.049])box(ticket,.103,.014,.015,0,y,0,vermilion)
   for(let i=0;i<4;i++)box(ticket,.072,.004,.017,0,i*.015-.037,0,ink)
  }
 }
}

export function yardCase(t,p,b){
 const emek=b===1,x=-3.08*b,z=5.021*b
 const frame=group(p,x,0,z),metal=iron(),edge=brass(),oak=wood()
 frame.rotation.y=b*PI/2
 const stand=group(frame)
 for(const a of [-1,1]){
  box(stand,.119,2.439,.13,1.282*a,1.219,0,metal)
  box(stand,.196,.266,.216,1.282*a,.137,0,edge)
  for(const y of [.28,.68,2.147])box(stand,.16,.042,.176,1.282*a,y,0,edge)
 }
 box(stand,2.527,1.468,.116,0,1.421,-.023,metal)
 for(const y of [.686,2.161])box(stand,2.776,.098,.429,0,y,.103,oak)
 box(stand,2.831,.059,.594,0,2.224,.153,metal)
 box(stand,2.835,.028,.606,0,2.264,.153,edge)
 for(const x of [-.64,.64])box(stand,1.086,.036,.044,x,2.104,.29,frosted()).castShadow=false
 box(stand,1.422,1.202,.066,-.492,1.422,.06,oak)
 box(stand,1.351,1.144,.036,-.492,1.422,.097,edge)
 box(stand,.969,.061,.423,.744,.948,.224,oak)
 box(stand,.979,.021,.416,.744,.981,.224,edge)
 box(stand,.937,.166,.032,.744,.832,.244,metal)
 const name=canvasMat(688,109,(g,w,h)=>{
  g.fillStyle=green;g.fillRect(0,0,w,h)
  g.textAlign='center';g.fillStyle=milk;g.font='bold 61px Georgia'
  g.fillText(emek?'Jules ve Sofia Laurent':'Vera Novak',w/2,73,w-44)
 },false)
 poster(stand,.914,.145,.744,.83,.264,name)
 if(emek){
  // Reuse the actual shop cover texture, including removal and late image
  // decoding. Only a photograph already exhibited by the player can appear.
  t.courtPrint=group(frame,-.492,1.422,.118)
 }else poster(stand,1.319,1.109,-.492,1.422,.118,journal())
 blob(stand,0,.009,.08,3.924,1.572,.733)
 batch(stand)
 t.world.wall(p.position.x+x+.106*b,p.position.z+z,.548,2.73,true)
 fixedLamp(scene,p.position.x+x+.526*b,2.073,p.position.z+z,4.113,4.878,{width:2.238,angle:b*PI/2,cone:.65,front:true})
 const body=group(frame)
 body.userData.moving=true
 const displays=Array.from({length:3},(_,i)=>{
  const q=group(body)
  poster(q,.893,.521,.738,1.761,.069,label(emek,i))
  const detail=group(q,.721,.998,.212)
  if(i===0)microphone(detail)
  else if(emek)(i===1?cleat:camera)(detail)
  else keepsake(detail,i===2)
  flattenShell(q);batch(q)
  q.visible=false
  return q
 })
 let current
 return c=>{
  if(!p.visible)return
  const choice=sceneChoice(c,emek?216:217)
  const n=choice==null?0:choice+1
  if(current===n)return
  current=n
  for(let i=0;i<displays.length;i++)displays[i].visible=i===n
 }
}
