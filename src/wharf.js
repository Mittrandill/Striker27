import {T,PI,cos,sin,group,mesh,box,ell,cyl,beam,poster,canvasMat,flat,finish,mat,glow,blob,batch,label,random,quality,combineInterior} from './engine.js'
import {freshFish} from './fish.js'
import {quay,table} from './shore.js'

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
 // Canvas gores, scalloped hem and exposed timber ribs.
 const pole=finish('walnut','#c6925b')
 cyl(q,.032,.039,2.48,0,1.25,.779,pole)
 for(let j=0;j<16;j++){
  const a=j*PI/8,m=finish('canvas',j%2?ecru:blue)
  for(const [top,base,h,y] of [[.04,1.51,.441,2.36],[1.51,1.51,.119,2.08]]){
   const panel=new T.CylinderGeometry(top,base,h,3,1,true,a,PI/8)
   const fabric=mesh(q,panel,m,0,y,.779)
   const underside=panel.clone(),index=underside.index.array
   for(let k=0;k<index.length;k+=3){const x=index[k];index[k]=index[k+2];index[k+2]=x}
   underside.computeVertexNormals()
   mesh(q,underside,m,0,y,.779,false)
   fabric.castShadow=true
  }
  if(j%2===0)beam(q,[0,2.545,.779],[1.5*sin(a),2.114,.779+1.5*cos(a)],.012,pole)
 }
 ell(q,.063,.095,.063,0,2.605,.779,gold)
 cyl(q,.054,.079,.076,0,2.309,.248,paint)
 ell(q,.042,.058,.042,0,2.252,.248,flat('#ffe4b4',1.67))
 glow(q,0,2.251,.248,.544,.522,'#ffbd85',.39)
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
  q.fillText('Saffet Reis',w/2,222)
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
 const tram=finish('canvas',red),canvas=finish('canvas',ecru)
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
 for(let j=-7;j<=7;j++){
  const m=j%2?canvas:tram,u=j*.164
  box(q,.164,.028,1.71,u,2.109,.082,m).rotation.x=.137
  box(q,.164,.156,.024,u,1.912,.919,m)
  ell(q,.082,.046,.012,u,1.837,.919,m,9)
 }
 box(q,2.259,.066,.89,0,.805,.208,oak)
 // Shallow zinc tray with chipped ice and fresh catch, facing the walkway.
 const tray=group(q,0,.937,.226)
 tray.rotation.x=.185
 box(tray,1.84,.072,.64,0,0,0,tin,.019)
 for(let i=0;i<97;i++){
  const bit=box(tray,.119,.057,.071,(random(i)-.5)*1.66,.037,(random(i+313)-.5)*.532,i%3?'#d1e4df':'#f2f7e9')
  bit.rotation.set(random(i*3)*.41,i,.14)
 }
 const catchOfDay=group(tray)
 if(quality){
  const sample=freshFish(catchOfDay,0)
  for(let i=0;i<9;i++){
   const o=i?sample.clone():sample
   if(i)catchOfDay.add(o)
   o.position.set((i-4)*.17,.098,.016*(i%2))
   o.rotation.set(1.57,.08,1.12+i*.037)
   o.scale.setScalar(.37+.053*random(i))
  }
 }
 for(const s of [-1,1])box(tray,1.84,.105,.016,0,.064,.315*s,tin)
 box(q,1.019,.52,.055,0,.538,.682,oak,.015)
 poster(q,.967,.454,0,.54,.711,board())
 label(q,'S A F F E T   R E İ S',1.245,.166,0,1.902,.937,ink,ecru)
 // Floats threaded along the stall and a small amber task light.
 for(let i=-6;i<=6;i++)if(Math.abs(i)>2){
  const u=i*.134,h=1.65+i*i*.0042
  beam(q,[u,h,.586],[u,1.96,.586],.005,'#cbaa7e')
  ell(q,.042,.069,.042,u,h,.586,i%2?red:ecru)
 }
 cyl(q,.014,.014,.304,-.788,1.89,.585,ink)
 cyl(q,.051,.14,.087,-.788,1.736,.585,ink)
 ell(q,.052,.058,.052,-.788,1.687,.585,flat('#ffd072',2))
 glow(q,-.788,1.68,.595,.59,.56,'#efb164',.48)
 batch(q,true)
 combineInterior(catchOfDay)
 world.town.near.push({q:catchOfDay,x,z,range:10})
 const keeper=world.npc(x,z+.532,3,PI,false,'grey')
 const staff=world.walkers.at(-1)
 staff.staff={angle:PI}
 world.hotSpot(x,z-.85,'fishmonger','Saffet Reis ile konuş',1.85)
 return keeper
}
export function wharf(world){
 dinnerSpot(world)
 const keeper=cart(world),q=group(world.static,quay.x,0,25.54)
 const wood=finish('walnut','#ce9660'),metal=finish('polished','#96a3a5')
 for(let j=-5;j<=5;j++){
  box(q,.221,.026,1.469,j*.225,.004,-.53,wood)
  for(const v of [.106,-1.161])cyl(q,.013,.012,.005,j*.225,.019,v,metal,7)
 }
 const u=1.018
 cyl(q,.19,.134,.362,u,.203,-.268,metal,24)
 cyl(q,.177,.177,.013,u,.387,-.268,ink,24)
 for(let i=0;i<5;i++)mesh(q,new T.TorusGeometry(.195,.017,5,25),'#ce9b66',u,.034+i*.031,-.787).rotation.x=PI/2
 const idle=group(q)
 idle.userData.moving=true
 beam(idle,[u,.15,-.01],[.79,1.96,.477],.014,ink)
 beam(idle,[u,.21,.006],[.962,.61,.114],.021,wood)
 cyl(idle,.066,.066,.088,.949,.62,.057,metal).rotation.z=PI/2
 box(q,1.058,.261,.045,-.767,.884,.21,wood)
 for(const side of [-1,1])label(q,'OLTA   YERİ',1.016,.235,-.767,.884,.21+side*.026,ink,ecru,side<0?PI:0)
 batch(q)
 world.hotSpot(quay.x,quay.z,'rod','Oltayı al',1.57)
 return {keeper,idle}
}
