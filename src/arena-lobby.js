import {T,PI,beam,group,box,cyl,poster,canvasMat,flat,finish,floor,blob,batch} from './engine.js'
import {clubs,time} from './data.js'
import {schedule} from './fixtures.js'
import {authorized} from './club-access.js'
import {clubEmblem} from './club-emblems.js'

const navy='#112941',black='#0c1d2a',frost='#e2f2f7',lime='#bcfb56'
const silver=()=>finish('polished','#a7baca')
const iron=()=>finish('enamel',navy)

function fixture(g,c){
 const pair=schedule(c.round).find(ids=>ids.includes(c.club))
 const home=pair[0]===c.club,closed=c.round>=7
 const write=(message,x,y,width,size,tint=frost)=>{
  g.fillStyle=tint;g.font='bold '+size+'px Arial';g.textAlign='center';g.fillText(message,x,y,width)
 }
 const gradient=g.createLinearGradient(0,0,0,474)
 gradient.addColorStop(0,'#203e57');gradient.addColorStop(1,'#051421')
 g.fillStyle=gradient;g.fillRect(0,0,1920,474)
 g.fillStyle='#102438';g.fillRect(0,0,1920,79)
 if(closed){
  clubEmblem(g,clubs[c.club],276,257,276)
  write(c.season+'. SEZON',960,60,720,54,lime)
  write('SEZON TAMAMLANDI',1040,248,1090,102)
  write(clubs[c.club][0]+'    /    '+c.rank+'. sıra',1040,371,1200,76)
  return
 }
 for(const [j,id] of pair.entries()){
  const team=clubs[id],x=j?1532:388
  g.save()
  g.translate(x,79)
  if(j)g.scale(-1,1)
  // Blocks of club colour behind each original crest, mirrored at centre.
  for(let k=0;k<9;k++){
   g.fillStyle=k%2?team[3]:team[2]
   const u=-566+41*k
   g.beginPath();g.moveTo(u,0);g.lineTo(u+31,0);g.lineTo(u+203,243);g.lineTo(u+172,243);g.fill()
  }
  g.restore()
  clubEmblem(g,team,x,208,208)
  write(team[0],x,413,677,85)
 }
 write(c.season+'. SEZON      /      '+(c.round+1)+'. HAFTA',960,54,832,47)
 for(const x of [144,1776])write('S   2 7',x,54,217,46,lime)
 write('GÜN   '+(Math.floor(c.next/1440)+1),960,169,436,49)
 write(time(c.next),960,300,457,127,lime)
 write(home?'AZURE ARENA':'DEPLASMAN',960,399,470,51)
 g.fillStyle=lime;g.fillRect(0,463,1920,11)
}
function backWall(p,w){
 const frame=iron(),metal=silver(),lamp=flat('#9cdefd',1.677)
 for(const s of [-1,1]){
  box(p,1.56,3.82,.158,s*4.937,1.91,-7.323,frame)
  for(let i=0;i<5;i++){
   const x=s*(4.274+i*.241)
   box(p,.133,3.72,.213,x,1.93,-7.168,metal).rotation.y=.43*s
   box(p,.038,3.51,.045,x+.074*s,1.922,-7.036,lamp)
  }
  box(p,.169,3.842,.278,s*3.582,1.921,-7.168,frame)
 }
 box(p,11.517,1.674,.291,0,4.409,-7.299,frame)
 box(p,10.841,.043,.199,0,3.804,-7.084,lamp)
 // The dark recess behind the readers uses the same two colours as the
 // pitch tunnel. Its sign shows the next career fixture in home-away order.
 box(p,8.302,1.651,.159,0,.826,-7.313,frame)
 for(let i=-13;i<=13;i++)box(p,.139,1.552,.114,.301*i,.81,-7.164,finish('rubber',black))
 box(p,8.499,2.239,.331,0,2.52,-7.103,frame,.087)
 for(const y of [1.433,3.598])box(p,8.438,.026,.056,0,y,-6.92,metal)
 for(const s of [-1,1])box(p,.058,2.02,.039,4.187*s,2.524,-6.928,lamp)
 let context
 const display=canvasMat(1920,474,g=>{context=g;fixture(g,w.c)})
 display.color.multiplyScalar(1.217)
 poster(p,8.142,2.01,0,2.522,-6.932,display)
 let {club,round,season,next}=w.c
 return c=>{
  if(c.club===club&&c.round===round&&c.season===season&&c.next===next)return
  ;({club,round,season,next}=c)
  fixture(context,c);display.map.needsUpdate=true
 }
}
function scanner(g,c,on){
 g.fillStyle=black;g.fillRect(0,0,512,276)
 if(on){
  clubEmblem(g,clubs[c.club],115,137,165)
  g.textAlign='center';g.fillStyle=lime
  g.font='bold 111px Arial';g.fillText('#'+c.num,345,141,244)
  g.font='bold 46px Arial';g.fillStyle=frost;g.fillText('OYUNCU',345,213,257)
 }else{
  g.strokeStyle=frost;g.lineWidth=14;g.lineCap='round'
  g.strokeRect(58,87,159,111)
  g.fillStyle=lime;g.fillRect(65,123,145,20)
  for(let i=0;i<3;i++){
   g.beginPath();g.arc(200,146,78+34*i,-.53,.53);g.stroke()
  }
  g.fillStyle=lime;g.beginPath()
  g.moveTo(413,57);g.lineTo(466,121);g.lineTo(437,121);g.lineTo(437,197)
  g.lineTo(390,197);g.lineTo(390,121);g.lineTo(361,121);g.fill()
 }
 g.fillStyle=on?lime:'#8dcee9';g.fillRect(0,260,512,16)
}
function gates(p,w){
 const trim=iron(),metal=silver(),pad=finish('rubber',black),rail=finish('enamel','#345873')
 const cap=flat('#def6fd',1.59),strip=flat(lime,1.22)
 let ctx
 const face=canvasMat(512,276,g=>{ctx=g;scanner(g,w.c,false)})
 const glass=new T.MeshStandardMaterial({color:0x3aaac2,metalness:.51,roughness:.079,transparent:true,opacity:.477,depthWrite:false})
 const z=-5.476,leaves=[]
 // The entrance is merged into one static mesh in public visits. Keep
 // the actual hinge axes outside that batch only during the team arrival.
 const frame=w.arriving?group(undefined,p.position.x,p.position.y,p.position.z):p
 for(let i=-2;i<=2;i++){
  const x=i*2,q=group(p,x,0,z)
  box(q,.563,.123,.866,0,.079,0,pad,.026)
  box(q,.499,.952,.802,0,.554,0,trim,.062)
  box(q,.428,.73,.042,0,.567,.397,rail,.019)
  box(q,.321,.628,.025,0,.546,.411,pad)
  for(let k=0;k<6;k++)box(q,.245,.012,.019,0,.31+k*.046,.429,rail)
  for(const s of [-1,1]){
   box(q,.024,.743,.032,s*.188,.572,.426,metal)
   box(q,.026,.387,.024,s*.186,.73,.438,cap)
   beam(q,[.102*s,.692,.44],[0,.778,.44],.014,strip,7)
   beam(q,[.102*s,.772,.44],[0,.858,.44],.014,strip,7)
  }
  box(q,.55,.049,.862,0,1.013,0,strip,.022)
  box(q,.564,.111,.865,0,1.081,0,metal,.043)
  box(q,.444,.035,.274,0,1.141,-.221,trim,.016)
  box(q,.491,.071,.286,0,1.183,.213,pad,.028).rotation.x=.358
  poster(q,.44,.237,0,1.224,.228,face).rotation.x=-PI/2+.358
  for(const d of [-1,1]){
   if(Math.abs(x+d)>3)continue
   cyl(q,.063,.063,.858,d*.265,.606,0,metal)
   cyl(q,.064,.064,.059,d*.265,1.016,0,strip)
   const leaf=group(frame,x+d*.265,0,z)
   box(leaf,.617,.686,.037,d*.342,.622,0,glass).castShadow=false
   for(const h of [.284,.955])box(leaf,.631,.024,.048,.354*d,h,0,metal)
   box(leaf,.03,.691,.064,.662*d,.618,0,strip)
   for(const k of [-1,0,1])box(leaf,.047,.241,.056,d*(.358+.109*k),.602,.006,rail).rotation.z=-.417
   if(w.arriving){
    batch(leaf)
    leaves.push({leaf,d,lane:x+d})
   }
  }
  blob(p,x,.018,z,1.368,1.527,.54)
 }
 let key=''
 return (c,party)=>{
  if(party)for(const {leaf,d,lane} of leaves){
   const person=party.find(o=>o.lane===lane)
   if(!person?.q.root.visible)continue
   const distance=person.q.root.position.z-frame.position.z-z
   leaf.rotation.y=d*1.49*T.MathUtils.smoothstep(2.04-distance,0,1.11)
  }
  const active=(w.arriving||c.x**2+(c.z+27.29)**2<=2.5**2)&&authorized(c)
  const state=active?c.club+'-'+c.num:''
  if(key===state)return
  key=state;scanner(ctx,c,active);face.map.needsUpdate=true
 }
}

function runner(p){
 const tread=finish('rubber','#163046')
 floor(p,2.771,4.872,0,.018,-2.629,tread)
 for(const side of [-1,1]){
  for(const d of [1.12,1.276])box(p,.021,.004,4.67,side*d,.021,-2.621,finish('enamel','#80a8b6'))
  for(let k=0;k<6;k++)box(p,.374,.003,.066,.168*side,.023,-3.471-k*.193,finish('paint',lime)).rotation.y=-side*.374
 }
 const print=canvasMat(832,528,(g,b,h)=>{
  g.fillStyle='#142d44';g.fillRect(0,0,b,h)
  g.textAlign='center';g.font='italic 900 137px Arial';g.fillStyle=lime;g.fillText('S 2 7',416,186)
  g.fillStyle=frost;g.font='bold 91px Arial';g.fillText('OYUNCU',416,322)
  g.font='bold 87px Arial';g.fillText('G İ R İ Ş İ',416,428)
 },false)
 print.bumpMap=print.map;print.bumpScale=.0014
 floor(p,1.941,1.234,0,.022,-1.922,print)
}
export function playerEntrance(p,w){
 runner(p)
 const board=backWall(p,w),readers=gates(p,w)
 return party=>{
  board(w.c);readers(w.c,party)
 }
}
