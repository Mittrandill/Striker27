import {glassPane} from './surfaces.js'
import {annex} from './shop-rooms.js'
import {T,PI,group,box,cyl,ell,batch,finish,flat,label,poster,canvasMat,glow,random} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {awning,flowers} from './townhouse.js'
import {localPoint,trading,opening} from './shops.js'
import {Blossoms} from './blossoms.js'

const ivory='#fae8c8',oak='#91613d',gold='#dfa45b',iron='#293335'
const covers=['#455d50','#b3352e','#dba55e','#21426b','#ede0bc','#205b5f','#7a2820']
function signboard(parent,shop,width,x,y,z,title=shop.sign){
 const m=canvasMat(1024,176,(g,w,h)=>{
  g.clearRect(0,0,w,h)
  g.strokeStyle='#f5c589';g.lineWidth=3;g.strokeRect(9,9,w-18,h-18)
  g.fillStyle='#fff1d3';g.textAlign='center';g.textBaseline='middle'
  g.font='bold 97px Georgia, serif'
  g.fillText(title,w/2,96,853)
  for(const u of [52,w-52]){
   g.save();g.translate(u,h/2);g.rotate(Math.PI/4)
   g.fillStyle='#efbe79';g.fillRect(-10,-10,20,20);g.restore()
  }
 },false,true)
 m.emissiveMap=m.map;m.emissive=new T.Color(.38,.27,.18);m.roughness=.65
 clad(parent,width+.07,.716,.064,x,y,z+.012,finish('clapboard',shop.color))
 for(const edge of [-1,1]){
  box(parent,width+.083,.042,.105,x,y+edge*.36,z+.018,finish('bronze',gold))
  box(parent,.033,.72,.091,x+edge*(width/2+.024),y,z+.025,finish('bronze',gold))
 }
 poster(parent,width,.672,x,y,z+.048,m)
}

function bread(p,x,y,z,i){
 const tone=['#d58a40','#d29b59','#e3a252','#bf692d'][i%4]
 const loaf=ell(p,.164,.089,.12,x,y,z,tone,8)
 loaf.rotation.y=.1*i
 for(let k=-1;k<=1;k++)box(p,.017,.017,.12,x+k*.054,y+.076,z,'#fbe2a7').rotation.y=.26
}
function books(p,x,y,z,w,j){
 for(let k=0;k<Math.floor(w/.087);k++){
  const u=x-w/2+.064+k*.087,h=.235+.119*random(k*5+j)
  const book=box(p,.074,h,.174,u,y+h*.5,z,covers[(j*12+k)%7])
  if(k%7===4)book.rotation.z=.091
  if(k%2)box(p,.066,.016,.009,u,y+h*.8,z+.089,gold)
 }
}

function goods(q,id,x,y,z,width,seed){
 if(id==='roastery'){
  const count=Math.floor(width/.325)
  for(let j=0;j<count;j++){
   const u=x+(j-(count-1)/2)*.325
   if(seed%2){
    const h=.238+random(j)*.098
    box(q,.27,h,.156,u,y+h/2,z,'#c89d73')
    box(q,.279,.041,.178,u,y+h,z,'#966846')
    box(q,.196,.11,.017,u,y+.136,z+.079,j%2?'#633e2d':'#265550')
    ell(q,.031,.042,.016,u,y+.136,z+.091,ivory,6).rotation.z=-.44
   }else{
    cyl(q,.109,.08,.173,u,y+.086,z,ivory,10)
    cyl(q,.101,.101,.008,u,y+.174,z,iron,10)
    ell(q,.062,.055,.024,u+.092,y+.105,z,ivory,6)
   }
  }
 }else if(id==='pottery'){
  const count=Math.floor(width/.4)
  for(let j=0;j<count;j++){
   const u=x+(j-(count-1)/2)*.4
   const glaze=finish('enamel',['#b85332','#ecba61','#368c86',ivory][(j+seed)%4])
   cyl(q,.141,.087,.189,u,y+.095,z,glaze,10)
   cyl(q,.151,.151,.034,u,y+.188,z,ivory,10)
   if((seed+j)%3===0){
    cyl(q,.072,.141,.083,u,y+.244,z,glaze,10)
    cyl(q,.081,.072,.094,u,y+.331,z,glaze,10)
   }else{
    cyl(q,.127,.127,.02,u,y+.201,z,'#4b362a',10)
    for(const s of [-1,0,1])ell(q,.051,s?.071:.117,.056,u+.061*s,y+.268,z,'#51794a',7).rotation.z=-s*.65
    ell(q,.044,.026,.042,u,y+.39,z,seed%2?'#f37768':'#f7c646',6)
   }
  }
 }else if(id==='bakery'){
  for(let j=0;j<Math.floor(width/.365);j++)bread(q,x-width*.5+.21+.353*j,y+.102,z,seed+j)
 }else if(id==='books'){
  books(q,x,y,z,width,seed)
 }else if(id==='florist'){
  const bloom=new Blossoms()
  const n=Math.max(1,Math.round(width/.393))
  for(let j=0;j<n;j++){
   const u=x+(j-(n-1)/2)*.39
   cyl(q,.138,.087,.239,u,y+.119,z,'#ae5941',9)
   for(let k=0;k<4;k++)ell(q,.096,.143,.095,u+.081*Math.cos(k*2),y+.28,z+.084*Math.sin(k*2),'#496334',6)
   bloom.cluster(u,y+.381,z,.154,.109,.154,11,['#fee393','#ffede5','#f44668','#ea7735'][(seed+j)%4])
  }
  bloom.draw(q)
 }else{
  for(const side of [-1,1]){
   const u=x+side*width*.243
   ell(q,.133,.133,.133,u,y+.132,z,ivory,10)
   for(let k=0;k<5;k++)cyl(q,.043,.05,.019,u+.105*Math.cos(k*1.26),y+.132+.105*Math.sin(k*1.26),z+.074,iron,5).rotation.x=PI/2
  }
 }
}
function display(q,s,width,x,z){
 box(q,width,.601,.633,x,.3,z,s.color)
 for(const h of [.61,1.127]){
  box(q,width,.055,.637,x,h,z,oak)
  goods(q,s.id,x,h+.026,z+.071,width,h<1?1:4)
 }
}
function counter(q,s){
 const w=s.width>5?4.26:s.width-1.034
 const board=finish('clapboard','#f2d8b1')
 clad(q,w,.959,.674,0,.475,-2.88,board)
 box(q,w+.096,.083,.784,0,.989,-2.88,finish('walnut','#ecc598'))
 for(const y of [.115,.898])box(q,w,.065,.054,0,y,-2.531,s.color)
 box(q,.314,.066,.237,-w*.294,1.093,-2.853,iron)
 box(q,.34,.252,.05,-w*.294,1.238,-2.83,iron).rotation.x=.34
 if(s.id==='roastery'){
  box(q,1.18,.55,.44,.764,1.316,-2.969,s.color,.05)
  for(const y of [1.063,1.479])box(q,1.176,.074,.346,.764,y,-2.691,finish('bronze',gold))
  for(const x of [.444,.754,1.064]){
   cyl(q,.069,.059,.103,x,1.407,-2.656,iron)
   cyl(q,.058,.046,.095,x,1.148,-2.643,ivory)
  }
  label(q,'ESPRESSO   •   80 ₺',1.96,.38,0,.54,-2.498,s.color,ivory)
 }
 const back=s.depth-.298
 box(q,w,2.35,.267,0,1.212,-back,s.color)
 for(let j=0;j<4;j++){
  const h=.408+j*.5
  box(q,w,.051,.382,0,h,-back+.114,oak)
  if(s.id==='sports'&&j>=2)continue
  goods(q,s.id,0,h+.03,-back+.154,w-.233,j+1)
 }
 if(s.id==='sports'){
  for(let j=-1;j<=1;j++){
   const x=j*.72,mat=[ivory,'#ae2535','#1a3d66'][j+1]
   box(q,.439,.598,.048,x,1.851,-back+.216,mat)
   for(const dir of [-1,1])box(q,.158,.242,.051,x+dir*.244,2.017,-back+.221,mat).rotation.z=dir*.51
   label(q,['7','10','27'][j+1],.294,.377,x,1.88,-back+.248,null,j===-1?s.color:ivory)
  }
 }
 for(const side of [-1,1]){
  const x=side*w*.31
  cyl(q,.015,.015,.839,x,3.251,-2.71,iron)
  cyl(q,.071,.21,.173,x,2.761,-2.71,oak,12)
  cyl(q,.192,.181,.041,x,2.667,-2.71,flat('#ffdeae',2.67),10)
 }
 if(s.id==='bakery'||s.id==='books'){
  const sign=s.id==='books'?'GÜNÜN DERGİSİ':'GÜNLÜK AÇMA'
  label(q,sign,2.044,.414,0,.553,-2.489,'#292e28',ivory)
 }
}

export function storefront(t,s,i){
 const m=t.materials,w=s.width,d=s.depth,h=3.95
 const root=group(t.root,s.x,0,s.z)
 root.rotation.y=s.angle
 const wood=finish('clapboard',s.color),stone=finish('masonry','#ffe1b8')
 const facade=i===0||i===3?finish('brick','#ffe3c8'):finish('painted',i===1?'#ede2c6':'#ffd3a7')
 const base=i===0||i===3?facade:stone
 const narrow=w<5,halfDoor=narrow?.773:1.086,sideSpan=w*.5-halfDoor
 const wall=(x,z,width,depth,tall=true)=>{
  const [u,v]=localPoint(s,x,z)
  t.world.wall(u,v,s.angle?depth:width,s.angle?width:depth,tall)
 }
 const shell=group(root,0,0,-d/2)
 pitchedRoof(shell,m,w,d,h,i%2?2:1,finish('limewash',ivory),false)
 clad(shell,w,.132,d,0,h-.146,0,finish('clapboard',ivory))
 clad(shell,w,h,.19,0,h/2,-d/2+.084,facade)
 box(shell,w,.047,d,0,-.012,0,i%2?finish('floor','#eedac5',3,2):finish('ceramic','#f3dfb5',1.18,.79))
 wall(0,-d+.08,w,.19)
 const detail=group(root)
 detail.userData.near=20
 counter(detail,s)
 const glass=glassPane({color:'#73969a',roughness:.19,metalness:.42,transparent:true,opacity:.19,depthWrite:false})
 for(const side of [-1,1]){
  const x=side*(w*.5-.083),mid=side*(halfDoor+sideSpan/2)
  clad(shell,.168,h,d,x,h*.5,0,facade)
  clad(shell,.257,.71,d+.017,x,.345,0,stone)
  wall(x,-d*.5,.168,d)
  for(const u of [side*halfDoor,x]){
   clad(root,.198,3.39,.301,u,1.69,0,wood,true)
   for(const y of [.34,2.72])box(root,.241,.05,.337,u,y,0,finish('bronze',gold))
  }
  clad(root,.248,3.86,.356,x,1.93,.011,facade)
  clad(root,sideSpan,.122,.322,mid,.393,.024,wood)
  clad(root,sideSpan,.368,.216,mid,.164,0,base)
  box(root,sideSpan,2.431,.043,mid,1.534,0,glass).castShadow=false
  box(root,sideSpan,.1,.31,mid,2.456,0,wood)
  if(!narrow)for(const k of [-1,1])box(root,.056,2.51,.093,mid+sideSpan*.166*k,1.542,0,wood)
  wall(mid,0,sideSpan,.25)
  display(detail,s,sideSpan-.165,mid,-.465)
  wall(mid,-.436,sideSpan,.823,false)
  if(!narrow){
   flowers(detail,mid,.452,.201,sideSpan-.335,i)
   const bay=group(root,x+side*.121,0,-d*.5)
   bay.rotation.y=side*PI/2
   clad(bay,d-.861,1.967,.095,0,1.899,0,wood)
   for(let j=-1;j<=1;j++){
    box(bay,1.425,1.632,.064,j*1.535,1.911,.067,m.pane)
    for(const y of [1.397,2.225])box(bay,1.487,.045,.055,j*1.535,y,.114,ivory)
   }
   signboard(bay,s,4.14,0,3.325,.133)
   batch(bay)
  }
 }
 wall(0,-2.898,narrow?w:4.32,.768,false)
 if(!narrow){
  annex(detail,s,wall)
  wall(0,-5.3,4.29,.65,false)
  wall(0,-3.649,.46,.43,false)
 }
 clad(root,w,.995,.368,0,3.325,0,facade)
 for(const y of [2.832,3.78])box(root,w+.073,.065,.398,0,y,0,gold)
 signboard(root,s,narrow?w-.167:5.61,0,3.352,.192)
 awning(root,w-.11,2.948,.193,m.strips[s.style],narrow?.807:1.096)
 box(root,halfDoor*2,.224,.203,0,2.746,0,wood)
 const mat=finish('canvas',s.color)
 box(root,halfDoor*1.64,.028,.864,0,.026,-.21,mat)
 const hatch=group(root,0,0,-2.453),shutter=narrow?w-.317:4.25
 box(hatch,shutter,1.672,.062,0,1.864,0,wood)
 for(let k=0;k<13;k++)box(hatch,shutter+.048,.025,.06,0,1.091+k*.127,.036,s.color)
 label(hatch,opening(s),1.753,.397,0,1.802,.079,iron,ivory)
 batch(hatch)
 const [x,z]=localPoint(s,0,-3.649)
 t.world.npc(x,z,(i+1)%6,s.angle,false,['chef','jacket','rose','track','chef','jacket'][i])
 const seller=t.world.walkers.at(-1)
 t.world.hotSpot(...localPoint(s,0,-2.221),s.id,s.prompt,1.572)
 const spot=t.world.hot.at(-1)
 spot.merchant=s
 if(s.id==='books'){
  t.world.hotSpot(...localPoint(s,3.073,-4.351),s.id,s.prompt,.79)
  t.world.hot.at(-1).merchant=s
  t.world.hot.at(-1).open=()=>trading(s,t.world.c.date)
 }
 const light=glow(root,0,2.589,-1.41,2.692,1.238,'#ffb459',.35)
 flattenShell(shell);batch(shell)
 batch(detail);batch(root)
 t.blocks.push({q:root,x:s.x,z:s.z,range:70})
 let wasOpen
 return date=>{
  const open=trading(s,date)
  if(wasOpen===open)return
  wasOpen=open
  seller.closed=hatch.visible=!open
  light.visible=open
  spot.name=open?s.prompt:s.name+' kapalı · '+opening(s)
 }
}
