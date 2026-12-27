import {T,PI,cos,sin,group,mesh,box,ell,cyl,beam,poster,canvasMat,scene,finish,mat,blob,batch,label,random,quality,combineInterior} from './engine.js'
import {freshFish} from './fish.js'
import {dropLantern,frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {parasol,awningCloth} from './canvas-shades.js'
import {board as plank,hawser} from './dockside.js'
import {basilLeaf,lemon} from './meals.js'
import {cord} from './cedar.js'
import {quay,table,fishName} from './shore.js'

const ink='#164344',blue='#195457',ecru='#f4e7c6',red='#bf4c34'
function deckchair(q,side){
 const oak=finish('walnut','#e4a675'),iron=finish('enamel',ink)
 const p=group(q,side*.767,0,0)
 p.rotation.y=-side*PI/2
 for(const s of [-1,1]){
  beam(p,[.212*s,.042,-.203],[.212*s,.44,.205],.019,iron)
  beam(p,[.212*s,.042,.203],[.212*s,.44,-.205],.019,iron)
  beam(p,[.207*s,.421,-.205],[.207*s,.918,-.28],.019,iron)
  for(const i of [-1,1])cyl(p,.024,.028,.043,.212*s,.024,.203*i,ink)
  ell(p,.022,.022,.023,.212*s,.243,0,'#d9ae62')
 }
 for(let j=0;j<5;j++)box(p,.483,.031,.079,0,.466,.088*(j-2),oak,.009)
 for(let j=0;j<3;j++){
  box(p,.475,.085,.035,0,.721+.096*j,-.249-.014*j,oak,.007).rotation.x=-.145
  for(const s of [-1,1])ell(p,.011,.011,.006,s*.186,.72+.096*j,-.23-.014*j,'#d8c6a3',8)
 }
 blob(p,0,.012,0,.98,1.03,.62)
 batch(p)
}

function mosaic(){
 const m=canvasMat(768,768,(q,w)=>{
  q.fillStyle='#f4ebdc';q.fillRect(0,0,w,w)
  q.translate(w/2,w/2)
  for(let j=0;j<12;j++){
   q.rotate(PI/6)
   for(const [r,n,h,col] of [[275,35,44,'#15757d'],[300,11,46,'#194259'],[225,14,39,'#e7ae55']]){
    q.beginPath();q.moveTo(0,r-h)
    q.bezierCurveTo(n,r,n,r,0,r+h);q.bezierCurveTo(-n,r,-n,r,0,r-h)
    q.fillStyle=col;q.fill()
   }
   q.save();q.rotate(PI/12)
   q.beginPath();q.moveTo(0,248);q.quadraticCurveTo(46,269,0,327);q.quadraticCurveTo(-46,269,0,248)
   q.fillStyle='#c9623e';q.fill();q.restore()
  }
  for(const [r,width,col] of [[368,26,blue],[343,6,ink],[337,3,'#c08f61'],[198,5,blue],[155,2,blue],[175,15,'#315466']]){
   q.beginPath();q.arc(0,0,r,0,2*PI);q.strokeStyle=col;q.lineWidth=width;q.stroke()
  }
  for(let i=0;i<16500;i++){
   q.fillStyle=i%2?'#8b654b21':'#fff9d728'
   q.fillRect((random(i)-.5)*w,(random(i+141)-.5)*w,1+3*random(i*3),2)
  }
 },false)
 m.roughness=.31
 return m
}
function dinnerSpot(world){
 const q=group(world.static,table.x,0,table.z),paint=finish('enamel',ink),gold=finish('bronze','#b68545')
 for(const s of [-1,1])deckchair(q,s)
 cyl(q,.056,.073,.69,0,.374,0,paint)
 cyl(q,.125,.214,.038,0,.021,0,paint,28)
 cyl(q,.098,.098,.035,0,.577,0,gold,28)
 cyl(q,.475,.46,.064,0,.719,0,paint,48)
 cyl(q,.478,.478,.014,0,.744,0,gold,48)
 mesh(q,new T.CircleGeometry(.473,64).rotateX(-PI/2),mosaic(),0,.752,0)
 blob(q,0,.012,0,1.67,1.56,.75)
 // A single stem in a returned mineral water bottle. Keep the middle of the
 // table and the sightline between the two players clear.
 const green=mat('#236756',.24,.23)
 cyl(q,.036,.038,.118,0,.811,.296,green,18)
 cyl(q,.014,.036,.051,0,.894,.296,green,18)
 cyl(q,.013,.014,.045,0,.939,.296,green,18)
 cyl(q,.016,.016,.007,0,.961,.296,green,18)
 cyl(q,.038,.039,.043,0,.817,.296,red,18)
 for(let j=0;j<3;j++){
  const x=.052*(j-1),y=1.062+(j%2)*.033
  beam(q,[0,.91,.296],[x,y,.298],.002,'#768b39')
  for(let k=0;k<8;k++)ell(q,.006,.012,.014,x+.014*cos(k*.785),y+.014*sin(k*.785),.298,ecru,7).rotation.z=k*.785
  ell(q,.01,.009,.012,x,y,.289,'#ec8625')
 }
 parasol(q,0,.779,2.664,1.535,.403,blue,16)
 beam(q,[0,2.246,.779],[0,2.473,.232],.012,gold)
 cyl(q,.019,.019,.113,0,2.381,.228,paint)
 dropLantern(q,0,2.147,.228,.651)
 fixedLamp(scene,table.x,2.141,table.z+.221,1.472,4.383,{cone:.713})
 for(const h of [.141,.183,.195])cyl(q,.073,.073,.006,0,h,0,gold)
 for(const sign of [-1,1]){
  const x=sign*.314
  box(q,.052,.033,.056,x,.679,.131,gold,.009)
 }
 batch(q)
 combineInterior(q)
 world.wall(table.x,table.z,2.2,.934,false)
 world.wall(table.x,table.z+.79,.095,.095)
 world.hotSpot(table.x,table.z-.45,'supper','Rıhtımda sofra kur',1.84)
}
function board(){
 const m=canvasMat(768,360,(q,w,h)=>{
  q.fillStyle=ink;q.fillRect(0,0,w,h)
  q.lineWidth=5;q.strokeStyle='#dbaf6a';q.strokeRect(13,13,w-26,h-26)
  q.font='bold italic 99px Georgia';q.textAlign='center';q.fillStyle='#fff0cc'
  q.fillText('Carlo Marino',w/2,222)
  q.font='bold 33px Arial';q.fillStyle='#edbe7d';q.fillText('O L T A    ·    B A L I K',w/2,297)
  q.strokeStyle=ecru;q.lineWidth=6
  q.beginPath();q.moveTo(281,87);q.quadraticCurveTo(349,28,440,86)
  q.lineTo(477,59);q.lineTo(474,111);q.lineTo(440,89);q.quadraticCurveTo(361,144,281,87);q.stroke()
  q.beginPath();q.arc(316,84,6,0,PI*2);q.fill()
  for(const j of [1,-1]){
   q.beginPath();q.moveTo(384+j*142,87);q.lineTo(384+j*272,87);q.stroke()
  }
  for(let i=0;i<22000;i++){
   q.fillStyle=i%2?'#0208121c':'#e2e9ce10'
   q.fillRect(random(i)*w,random(i+130)*h,2,1+random(i+8)*3)
  }
 },false)
 m.roughness=.68
 return m
}

function cart(world){
 const x=26.56,z=24.78,q=group(world.static,x,0,z)
 q.rotation.y=PI
 const oak=finish('walnut','#d29968'),base=finish('clapboard',blue),tin=finish('polished','#a1adaa')
 const trim=finish('bronze','#bc8a4d'),bead=finish('enamel','#234948')
 world.wall(x,z,2.46,1.24)
 blob(q,0,.012,0,3.94,2.25,.76)
 box(q,2.136,.465,.777,0,.531,.174,base)
 for(let i=-7;i<=7;i++)box(q,.132,.46,.071,i*.14,.531,.583,base)
 for(const y of [.33,.74])box(q,2.21,.064,.061,0,y,.637,oak)
 for(const s of [-1,1]){
  const u=.872*s
  mesh(q,new T.TorusGeometry(.233,.053,7,22),finish('rubber','#171f23'),u,.287,.64)
  for(let i=0;i<5;i++)box(q,.022,.462,.02,u,.287,.64,tin).rotation.z=i*PI/5
  cyl(q,.06,.06,.12,u,.287,.647,oak).rotation.x=PI/2
  for(const v of [-.401,.567])cyl(q,.031,.036,1.84,s*1.029,1.288,v,oak)
  beam(q,[1.025*s,2.12,-.671],[1.025*s,1.984,.898],.023,oak)
 }
 awningCloth(q,2.48,.929,-.762,2.041,.197,15,red,ecru)
 for(const side of [-1,1]){
  const x=side*1.029
  for(const v of [-.396,.568]){
   for(const y of [.847,.966,1.64,1.93])cyl(q,.045,.045,.037,x,y,v,trim,8)
   beam(q,[x,1.572,v],[x*.687,2.016,v],.019,trim,7)
  }
  for(const j of [0,1]){
   const a=.643+j*.059
   mesh(q,new T.TorusGeometry(.198,.016,6,24),trim,.872*side,.287,a)
  }
  beam(q,[side*.851,.03,-.119],[side*.851,.427,-.044],.035,bead)
  ell(q,.059,.033,.047,side*.851,.027,-.119,bead,8)
  cyl(q,.035,.035,.161,side*.872,.287,.639,trim,10).rotation.x=PI/2
  beam(q,[side*1.092,.321,-.203],[side*1.092,.322,.635],.033,oak)
  box(q,.058,.139,.921,side*1.094,.649,.169,base)
  for(let j=-2;j<=2;j++)
   cyl(q,.013,.013,.016,.16*j+.696*side,.751,.667,trim,7).rotation.x=PI/2
 }
 beam(q,[-1.023,.287,.64],[1.023,.287,.64],.031,bead)
 box(q,2.29,.017,.894,0,.761,.206,trim)
 box(q,2.259,.066,.89,0,.805,.208,oak)
 // Shallow zinc tray with chipped ice and fresh catch, facing the walkway.
 const tray=group(q,0,.937,.226)
 tray.rotation.x=.185
 box(tray,1.84,.072,.64,0,0,0,tin,.019)
 const crystal=new T.DodecahedronGeometry(.063,0)
 const ice=[mat('#c9e8eb',.297,.29),mat('#e8f5ef',.204,.247)]
 for(let i=0;i<165;i++){
  const bit=mesh(tray,crystal,ice[i%2],(random(i)-.5)*1.729,.052+.02*random(i+34),(random(i+313)-.5)*.531)
  bit.scale.set(.721+random(i)*.521,.417+random(i+51)*.325,.732+random(i+18)*.146)
  bit.rotation.set(random(i*3)*.42,i,.14)
 }
 const catchOfDay=group(tray)
 for(let i=0;i<3;i++){
  const dx=(i-1)*.583
  const species=freshFish(catchOfDay,i)
  for(let j=-1;j<=1;j++){
   if(!quality&&j)continue
   const o=j?species.clone():species
   if(j)catchOfDay.add(o)
   o.position.set(dx+j*.166,.112,.014*j)
   o.rotation.set(PI*.5,.066*random(i+j),-1.666+(j+1)*.054-i*.045)
   o.scale.setScalar(.412+.057*random(i+j))
   if(!quality)continue
   const l=lemon(catchOfDay,dx+.122*j,.12,-.224+j*.014,.851)
   l.scale.setScalar(1.29)
   basilLeaf(catchOfDay,dx+j*.124,.098,-.173,.473+j,.124,.661)
  }
  if(i)box(tray,.012,.102,.617,dx-.289,.058,0,bead)
  box(tray,.394,.116,.027,dx,.032,.343,trim,.008)
  label(tray,fishName[i],.375,.097,dx,.033,.358,ink,ecru)
  ell(tray,.047,.052,.07,dx+.212,.123,-.159,'#df9e14',10).rotation.z=.713
 }
 for(const s of [-1,1])box(tray,1.84,.105,.016,0,.064,.315*s,tin)
 box(q,1.019,.52,.055,0,.538,.682,oak,.015)
 poster(q,.967,.454,0,.54,.711,board())
 box(q,1.299,.193,.032,0,1.924,.977,trim,.014)
 label(q,'C A R L O   M A R I N O',1.265,.157,0,1.924,.997,ink,ecru)
 for(const s of [-1,1]){
  box(q,.026,.035,.095,s*.566,1.971,.93,trim)
  ell(q,.011,.011,.009,s*.614,1.926,.998,trim,6)
 }
 // Floats threaded along the stall and a small amber task light.
 for(let i=-6;i<=6;i++)if(Math.abs(i)>2){
  const u=i*.134,h=1.65+i*i*.0042
  beam(q,[u,h,.586],[u,1.96,.586],.005,'#cbaa7e')
  ell(q,.042,.069,.042,u,h,.586,i%2?red:ecru)
 }
 cyl(q,.014,.014,.304,-.788,1.89,.585,ink)
 cyl(q,.051,.14,.087,-.788,1.736,.585,ink)
 ell(q,.052,.058,.052,-.788,1.687,.585,frosted()).castShadow=false
 const task=group(q,.806,1.69,.595)
 dropLantern(task,0,0,0,.51)
 cyl(task,.011,.011,.189,0,.239,0,trim)
 fixedLamp(scene,x+.788,1.68,z-.586,1.741,4.794,{cone:.673})
 fixedLamp(scene,x-.806,1.674,z-.595,1.536,4.22,{cone:.715})
 fixedLamp(scene,x,2.04,z-.12,1.286,3.572,{width:1.02,cone:.465})
 batch(q,true)
 combineInterior(catchOfDay)
 world.town.near.push({q:catchOfDay,x,z,range:quality?13.625:9.43})
 const keeper=world.npc(x,z+.532,3,PI,'fishmonger')
 const staff=world.walkers.at(-1)
 staff.staff={angle:PI}
 world.hotSpot(x,z-.85,'fishmonger','Carlo Marino ile konuş',1.85)
 return keeper
}
export function wharf(world){
 dinnerSpot(world)
 const keeper=cart(world),q=group(world.static,quay.x,0,25.54)
 const wood=finish('walnut','#ce9660'),metal=finish('polished','#96a3a5')
 for(let j=-5;j<=5;j++){
  plank(q,j*.225,.004,-.53,.221,.026,1.469,j+5)
  for(const v of [.106,-1.161])cyl(q,.013,.012,.005,j*.225,.019,v,metal,7)
 }
 world.floors.add(quay.x,.017,25.01,2.465,1.463)
 const u=1.018
 cyl(q,.19,.134,.362,u,.203,-.268,metal,24)
 cyl(q,.177,.177,.013,u,.387,-.268,ink,24)
 const dark=finish('enamel',ink),bronze=finish('bronze','#bb954a')
 hawser(q,u-.056,.019,-.796,.231)
 for(const h of [.068,.096,.304,.311,.38])
  cyl(q,.136+h*.15,.135+h*.15,.009,u,h,-.268,metal)
 for(const k of [-1,1])cyl(q,.033,.027,.033,u+k*.173,.32,-.268,bronze,8).rotation.z=PI/2
 cord(q,[[u-.18,.321,-.268],[u-.171,.465,-.315],[u,.562,-.364],[u+.174,.465,-.315],[u+.18,.321,-.268]],.006,metal,18)
 beam(q,[u-.067,.557,-.364],[u+.067,.557,-.364],.019,dark)
 const hook=u+.283
 box(q,.141,.182,.125,hook,1.049,.209,dark,.011)
 beam(q,[hook,.99,.205],[hook,1.615,.205],.03,dark)
 beam(q,[hook,1.556,.205],[hook,1.686,-.128],.023,bronze)
 beam(q,[hook,1.296,.205],[hook,1.642,-.048],.012,bronze)
 dropLantern(q,hook,1.467,-.128,.721)
 fixedLamp(scene,quay.x+hook,1.471,25.423,3.246,4.473,{cone:.473})
 const idle=group(q)
 idle.userData.moving=true
 beam(idle,[u,.15,-.01],[.79,1.96,.477],.014,ink)
 beam(idle,[u,.21,.006],[.962,.61,.114],.021,wood)
 cyl(idle,.066,.066,.088,.949,.62,.057,metal).rotation.z=PI/2
 cyl(idle,.044,.044,.108,.949,.62,.057,dark).rotation.z=PI/2
 beam(idle,[1.001,.62,.057],[1.02,.561,.045],.009,metal)
 cyl(idle,.015,.014,.062,1.041,.561,.045,wood).rotation.z=PI/2
 for(const j of [0,.29,.57,.84,1]){
  const x=.962-j*.172,y=.61+j*1.347,z=.114+j*.363
  mesh(idle,new T.TorusGeometry(.021,.005,4,10),bronze,x,y,z-.026).rotation.x=PI*.399
  cyl(idle,.018,.017,.027,x,y,z,dark,7).rotation.x=.251
 }
 beam(idle,[.95,.622,.057],[.79,1.96,.451],.0018,metal,4)
 batch(idle)
 box(q,1.058,.261,.045,-.767,.884,.21,wood)
 for(const side of [-1,1])label(q,'OLTA   YERİ',1.016,.235,-.767,.884,.21+side*.026,ink,ecru,side<0?PI:0)
 batch(q)
 world.hotSpot(quay.x,quay.z,'rod','Oltayı al',1.57)
 return {keeper,idle}
}
