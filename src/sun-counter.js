import {T,PI,group,box,cyl,beam,ell,poster,mesh,finish,batch,combineInterior,canvasMat,mat,random,sin,cos,label,blob,flat} from './engine.js'
import {basilLeaf,lemon,rim,lathe} from './meals.js'
import {produce} from './sun-garden.js'
import {pressAt} from './lemonade.js'
import {photoData,printAt} from './postcards.js'
import {liquid} from './liquid.js'
import {soda,juiceColor,carrier,fruitSeal} from './sun-bottle.js'
const green='#0e5345',red='#ba442d',cream='#fff0cd'
const brass=()=>mat('#cd8740',.293,.603)
const crock=()=>mat(green,.324,.102)
function clear(){
 return new T.MeshStandardMaterial({color:'#b7efe9',transparent:true,opacity:.188,depthWrite:false,
  metalness:.12,roughness:.11,envMapIntensity:1.82})
}
function badge(){
 return canvasMat(1024,240,(g,w,h)=>{
  g.fillStyle=cream;g.fillRect(0,0,w,h)
  g.strokeStyle=red;g.lineWidth=6;g.strokeRect(14,14,w-28,h-28)
  fruitSeal(g,135,120,90)
  g.fillStyle=green;g.font='italic bold 123px Georgia';g.textAlign='center';g.fillText('Solis',602,129)
  g.font='bold 32px Arial';g.fillStyle=red;g.fillText('S O Ğ U K    L İ M O N A T A',608,194)
  for(let i=0;i<9000;i++){
   g.fillStyle=i%2?'#ad46121b':'#fffeea33'
   g.fillRect(random(i)*w,random(i+491)*h,3,2)
  }
 },false)
}

// The small press feeds a measured beaker. Both the slotted cone
// and the rack-and-pinion move about the same fixed column.
function reamer(p){
 const base=group(p,-.201,.97,.625)
 const iron=brass(),enamel=crock(),steel=mat('#c1b6a0',.186,.648)
 box(base,.213,.041,.341,0,.027,-.024,enamel,.015)
 box(base,.206,.013,.332,0,.056,-.024,iron,.005)
 box(base,.17,.009,.136,0,.065,-.091,finish('rubber','#25221b'),.004)
 cyl(base,.018,.025,.382,0,.222,.088,steel,28)
 cyl(base,.03,.045,.077,0,.093,.088,enamel,22)
 box(base,.073,.152,.201,0,.399,.062,enamel,.018)
 for(const x of [-.04,.04]){
  cyl(base,.043,.043,.009,x,.409,.082,iron,22).rotation.z=PI/2
  cyl(base,.02,.02,.022,x,.409,.082,steel,8).rotation.z=PI/2
 }
 box(base,.083,.049,.132,0,.17,.053,enamel,.009)
 const tray=group(base,0,.188,0)
 lathe(tray,[[.003,0],[.033,.003],[.067,.031],[.073,.063],[.069,.066],[.064,.049],[.022,.029],[0,.024]],steel)
 rim(tray,.071,.0035,.063,iron)
 cyl(tray,.006,.046,.05,0,.057,0,cream,24)
 cyl(tray,.014,.011,.052,0,-.008,-.021,steel)
 beam(tray,[0,-.027,-.021],[0,-.047,-.104],.009,iron)
 const half=group(tray,0,.063,0)
 const shell=mesh(half,new T.SphereGeometry(.059,32,19,0,PI*2,0,PI*.504),mat('#ffc11a',.42),0,0,0)
 shell.scale.y=.931
 const slice=lemon(half,0,0,0,PI)
 slice.scale.setScalar(1.791)
 const shaft=group(base)
 cyl(shaft,.013,.013,.244,0,.157,0,steel,16)
 lathe(shaft,[[.073,0],[.071,.012],[.058,.042],[.042,.057],[.019,.067]],enamel)
 rim(shaft,.072,.004,.006,iron)
 const crank=group(base,-.054,.415,.083)
 beam(crank,[0,0,0],[0,0,-.341],.009,iron,12)
 beam(crank,[.006,0,-.34],[-.141,0,-.34],.015,finish('walnut','#713620'),14)
 for(const x of [-.145,0])cyl(crank,.017,.017,.012,x,0,-.34,iron,14).rotation.z=PI/2
 const cup=group(base,0,.071,-.11)
 const m=clear()
 lathe(cup,[[0,.001],[.041,.003],[.042,.008],[.045,.071],[.042,.071],[.039,.011],[0,.009]],m,30)
 rim(cup,.044,.002,.071,steel)
 const fill=liquid(cup,.008,.067,.038,.041,juiceColor(false))
 const drip=cyl(base,.0029,.0031,.031,0,.136,-.106,juiceColor(false))
 for(const fixed of [base,crank,tray,shaft])batch(fixed)
 return {base,crank,shaft,half,fill,drip,cup}
}

function urn(p){
 const base=group(p,.131,.97,.669)
 const copper=brass(),iron=crock(),m=clear()
 cyl(base,.132,.135,.023,0,.019,0,iron,48)
 for(let j=0;j<4;j++){
  const a=PI*(j+.5)*.5
  box(base,.018,.244,.019,sin(a)*.103,.136,cos(a)*.103,copper,.004)
 }
 cyl(base,.14,.134,.019,0,.242,0,iron,48)
 // Batch only the fixed enamel and copper. Liquid height and flow
 // are per-frame changes, independent of the stand.
 const glass=lathe(base,[[.089,.253],[.116,.257],[.121,.273],[.121,.47],[.118,.483],[.113,.493],[.106,.493],[.113,.475],[.116,.266]],m)
 glass.renderOrder=2
 for(const h of [.253,.274,.482])rim(base,.122,.004,h,copper)
 rim(base,.113,.006,.494,m)
 const fill=liquid(base,.26,.483,.115,.115,juiceColor(false))
 const slices=group(fill.surface)
 const herbs=group(fill.surface)
 for(let i=0;i<7;i++){
  const a=i*2.399
  basilLeaf(herbs,.05*sin(a),.001,.05*cos(a),a,.057,.22)
 }
 for(let i=0;i<4;i++){
  const a=.86+1.25*i,ring=lemon(slices,.064*cos(a),.002,.067*sin(a),i*.079)
  ring.rotation.z=i*.137-.18
  box(slices,.033,.03,.04,-.048*cos(a),-.014,-.055*sin(a),mat('#ffefb2',.184),.008).rotation.y=a
 }
 combineInterior(slices)
 combineInterior(herbs)
 const drops=group(base)
 for(let i=0;i<47;i++){
  const a=(random(i+7)-.5)*2.48
  const r=.0009+.0018*random(44+i)
  ell(drops,r,r*1.16,r,.121*sin(a),.284+.15*random(i),-.121*cos(a),mat('#fff3c6',.144,.294),5)
 }
 // A brass stopcock over a removable drip tray.
 beam(base,[0,.293,-.114],[0,.293,-.253],.011,copper,16)
 cyl(base,.021,.014,.061,0,.283,-.253,copper,24)
 cyl(base,.011,.009,.059,0,.327,-.253,iron,18)
 const valve=group(base,0,.362,-.253)
 box(valve,.202,.023,.028,-.059,0,0,finish('walnut','#9f4127'),.009)
 for(const x of [-.155,.036])cyl(valve,.015,.015,.009,x,0,0,copper,14).rotation.z=PI/2
 const stream=cyl(group(base),.0042,.0034,.029,0,.24,-.253,juiceColor(false))
 box(base,.139,.009,.127,0,.008,-.253,copper,.004)
 for(let i=-4;i<=4;i++)box(base,.119,.003,.007,0,.014,-.253+i*.011,iron)
 const bottle=soda(p,true)
 const level=group(bottle.root)
 for(const h of [.76,.9])rim(level,.0338,.00125,.007+.138*h,mat(h===.76?'#00906a':'#b63919',.43))
 batch(drops);batch(valve)
 // The transparent shell is separate. Keep the deforming liquid out
 // of the fixed batch even if another part later uses its material.
 const moving=group(base)
 moving.add(fill.body)
 batch(base)
 return {base,fill,bottle,herbs,valve,stream}
}

function cabinet(p){
 const top=group(p),wood=finish('timber','#b97842'),paint=finish('painted',green)
 for(const s of [-1,1])for(const k of [-1,1]){
  box(top,.083,.978,.092,.863*s,.494,.643+.297*k,paint)
 }
 for(let i=-3;i<=3;i++){
  box(top,1.906,.066,.105,0,.933,.661+.107*i,finish('timber',i%2?'#ba8255':'#c08a58'),.005)
 }
 for(let j=-8;j<=8;j++)box(top,.097,.721,.047,j*.099,.566,.342,paint)
 for(const h of [.257,.873])box(top,1.801,.053,.081,0,h,.318,wood)
 for(const s of [-1,1])box(top,.075,2.868,.085,.838*s,1.433,.971,wood)
 for(let i=-5;i<=5;i++){
  const fabric=finish('canvas',i%2?red:cream)
  box(top,.204,.05,1.666,.203*i,2.794,.485,fabric).rotation.x=-.118
  box(top,.201,.202,.025,.203*i,2.606,-.337,fabric)
 }
 box(top,1.782,.029,.051,0,2.633,.85,flat('#ffe8b4',1.247))
 const sign=badge()
 poster(top,1.451,.342,0,2.24,.934,sign,PI)
 poster(top,1.158,.279,0,.57,.316,sign,PI)
 batch(top)
}

function props(root){
 const p=group(root),shell=mat('#f3ecd1',.359)
 const bowl=group(p,-.566,.969,.581)
 lathe(bowl,[[.051,0],[.071,.007],[.131,.072],[.142,.103],[.139,.109],[.122,.073],[.07,.014]],shell)
 rim(bowl,.139,.004,.104,crock())
 for(let i=0;i<7;i++){
  const f=produce(bowl,'lemon'),t=i*2.389
  f.position.set(.073*sin(t),.056+.015*i,.074*cos(t));f.rotation.set(i+.63,0,1.052)
  basilLeaf(bowl,.064*sin(t),.111+.009*i,.079*cos(t),-t+PI,.078,.387)
 }
 const wood=finish('timber','#86532f')
 box(p,.186,.018,.234,-.406,.978,.783,wood,.009)
 for(let i=0;i<3;i++)lemon(p,-.445+.033*i,.993,-.03*i+.833,.063)
 cyl(p,.051,.036,.12,.46,1.036,.863,mat('#ba5e36',.71),18)
 for(let i=0;i<13;i++)basilLeaf(p,.46,1.102,.863,i*2.383,.125,.22+.094*i)
 for(const x of [-.201,.131])blob(root,x,.971,.664,.452,.486,.681)
 const q=group(root)
 const kit=reamer(q),jug=urn(q),rack=carrier(q)
 rack.root.position.set(.426,.967,.529)
 rack.root.rotation.y=.163
 rack.handle.rotation.x=1.31
 const pour=cyl(q,.006,.005,1,0,0,0,juiceColor(false))
 pour.visible=false
 batch(p);combineInterior(p)
 return {kit,jug,rack,pour}
}
function familyPicture(parent){
 const frame=group(parent,.544,1.465,.978)
 frame.rotation.y=PI-.083
 frame.rotation.z=-.024
 const edge=group(frame),oak=finish('walnut','#67381c')
 box(edge,.434,.306,.019,0,0,-.013,oak,.004)
 for(const s of [-1,1]){
  box(edge,.443,.018,.031,0,.148*s,0,oak,.003)
  box(edge,.018,.307,.031,.212*s,0,0,oak,.003)
  beam(edge,[s*.151,.147,-.003],[s*.093,.65,-.014],.0027,'#d8c195',6)
  ell(edge,.005,.005,.003,s*.151,.147,.016,brass(),6)
 }
 batch(edge)
 const mat=canvasMat(896,616,(g,w,h)=>{
  g.fillStyle=cream;g.fillRect(0,0,w,h)
  g.font='italic bold 34px Georgia';g.textAlign='center'
  g.fillStyle=green;g.fillText('Solis ailesine sevgilerle',448,580)
 },false)
 poster(frame,.409,.281,0,0,.003,mat)
 let current
 return (c,id)=>{
  if(current===id)return
  frame.visible=false
  current=id
  if(!id)return
  const print=printAt(c,id)
  if(!photoData(print?.src))return
  const image=new Image()
  image.onload=()=>{
   if(current!==id)return
   mat.map.image.getContext('2d').drawImage(image,38,22,820,512)
   mat.map.needsUpdate=frame.visible=true
  }
  image.src=print.src
 }
}
export function pressStand(w,farm){
 const p=group(farm,pressAt.x,0,pressAt.z)
 p.rotation.y=PI
 cabinet(p)
 w.wall(pressAt.x,pressAt.z-.659,1.854,.692,false)
 w.hotSpot(pressAt.x,pressAt.z,'lemonPress','Solis · Limonata presi',1.47)
 let objects,near,portrait
 function setup(){
  if(!objects){
   near=group(p)
   objects=props(near)
  }
  return objects
 }
 function reset(){
  if(!objects)return
  const {kit,jug,rack,pour}=objects
  kit.half.visible=jug.bottle.root.visible=kit.drip.visible=jug.stream.visible=pour.visible=false
  kit.crank.rotation.x=.394
  kit.shaft.position.y=.354
  kit.cup.position.set(0,.071,-.11)
  kit.cup.rotation.set(0,0,0)
  kit.fill.level(0)
  jug.herbs.visible=false
  jug.valve.rotation.z=0
  jug.fill.body.material=juiceColor(false)
  jug.fill.level(.76)
  rack.root.position.set(.426,.967,.529)
  rack.root.rotation.y=.163
  rack.show({},0)
  rack.handle.rotation.x=1.31
 }
 return {p,setup,update(c){
  const d=(c.x-pressAt.x)**2+(c.z-pressAt.z)**2
  p.visible=d<104**2
  if(!objects&&d<16**2){setup();reset()}
  if(near)near.visible=d<22**2
  if(!portrait&&c.farm?.portrait&&near?.visible)portrait=familyPicture(near)
  portrait?.(c,c.farm?.portrait)
 },reset}
}
