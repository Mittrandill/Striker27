import {reflectingWall} from './facade-light.js'
import {fixedLamp} from './street-lights.js'
import {bindings,volume,stack,loaf,displayCase} from './shop-bays.js'
import {dressCounter,interiorWalls} from './shop-fittings.js'
import {glassPane} from './surfaces.js'
import {departures} from './gar-signage.js'
import {newspaper} from './reading-alcove.js'
import {shopContacts} from './counter-shadows.js'
import {craftCounter} from './merchant-tools.js'
import {counterNote} from './counter-note.js'
import {annex} from './shop-rooms.js'
import {T,PI,scene,group,box,cyl,ell,batch,finish,flat,label,poster,canvasMat,glow,random} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {awning,flowers} from './townhouse.js'
import {counterWidth,localPoint,trading,opening} from './shops.js'
import {Blossoms} from './blossoms.js'
import {sportsCounter} from './outfitter.js'
import {morningBread} from './bakery.js'
import {shopWindow} from './shop-light.js'

const ivory='#fae8c8',oak='#91613d',gold='#dfa45b',iron='#293335'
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

function books(p,x,y,z,w,j){
 const q=group(p,x,y,z+.045)
 const count=Math.ceil(w/1.396)
 const span=w/count
 for(let k=0;k<count;k++){
  const centre=(k-(count-1)*.5)*span
  const seed=127*k+j*47+35
  if((k*2+j)%3===1){
   const small=span-.36
   if(j%2===1)volume(q,(j+k*2)%6,centre-span/2+.17,0,.342,.083)
   else stack(q,centre-span/2+.17,0,5+j%3,seed+4)
   bindings(q,centre+.174,0,small,seed)
  }else bindings(q,centre,0,span-.019,seed)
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
  if(seed!==3)morningBread(q,x,y,z,width,seed)
  else for(let j=0;j<Math.floor(width/.365);j++)loaf(q,x-width*.5+.21+.353*j,y+.091,z,.93,seed+j)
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
function counter(q,s,career){
 const w=counterWidth(s)
 const board=finish('clapboard','#f2d8b1')
 clad(q,w,.959,.674,0,.475,-2.88,board)
 clad(q,w+.096,.083,.784,0,.989,-2.88,finish('walnut','#f6d0aa'))
 for(const y of [.115,.898])box(q,w,.065,.054,0,y,-2.531,s.color)
 box(q,.317,.037,.239,-w*.294,1.048,-2.853,finish('enamel','#171d1e'),.008)
 box(q,.314,.066,.237,-w*.294,1.093,-2.853,iron)
 box(q,.34,.252,.05,-w*.294,1.238,-2.83,iron).rotation.x=.34
 const back=s.depth-.298
 box(q,w,2.35,.267,0,1.212,-back,s.color)
 if(s.id==='sports')sportsCounter(q,s,career)
 else for(let j=0;j<4;j++){
  const h=.408+j*.5
  box(q,w,.051,.382,0,h,-back+.114,oak)
  goods(q,s.id,0,h+.03,-back+.154,w-.233,j+1)
 }
 for(const side of [-1,1])cyl(q,.015,.015,.839,side*w*.31,3.251,-2.71,iron)
 dressCounter(q,s)
}

export function storefront(t,s,i){
 const m=t.materials,w=s.width,d=s.depth,h=3.95
 fixedLamp(scene,s.x,2.481,s.z,3.3,5.08,{angle:s.angle,width:w-.784,cone:.596})
 fixedLamp(scene,s.x,3.22,s.z,1.19,2.18,{angle:s.angle,width:w*.77,front:true})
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
 const [cx,cz]=localPoint(s,0,-d/2)
 reflectingWall(scene,cx,cz,s.angle?d:w,s.angle?w:d,h,s.color)
 const shell=group(root,0,0,-d/2)
 pitchedRoof(shell,m,w,d,h,i%2?2:1,finish('limewash',ivory),false)
 clad(shell,w,.132,d,0,h-.146,0,finish('clapboard',ivory))
 clad(shell,w,h,.19,0,h/2,-d/2+.084,facade)
 box(shell,w,.047,d,0,-.012,0,i%2?finish('floor','#eedac5',3,2):finish('ceramic','#f3dfb5',1.18,.79))
 wall(0,-d+.08,w,.19)
 const detail=group(root)
 detail.userData.near=20
 counter(detail,s,t.world.c)
 const glass=glassPane({color:'#73969a',roughness:.19,metalness:.42,transparent:true,opacity:.19,depthWrite:false})
 for(const side of [-1,1]){
  const x=side*(w*.5-.083),mid=side*(halfDoor+sideSpan/2)
  if(narrow)clad(shell,.168,h,d,x,h*.5,0,facade)
  else{
   // A recessed window pocket. The original interior line stays clear
   // of the reading counter and of the passage past the shelves.
   for(const end of [-1,1])clad(shell,.168,h,(d-4.742)*.5,x,h*.5,end*(d+4.742)*.25,facade)
   clad(shell,.168,.981,4.743,x,.49,0,facade)
   clad(shell,.168,h-2.794,4.743,x,(h+2.794)*.5,0,facade)
  }
  clad(shell,.257,.71,d+.017,x,.345,0,narrow?stone:finish('marble','#dbc5ad'))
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
   displayCase(bay,s,side)
   signboard(bay,s,4.14,0,3.325,.133)
   batch(bay)
  }
 }
 wall(0,-2.898,narrow?w:4.32,.768,false)
 let fire
 if(!narrow){
  fire=annex(detail,s,wall)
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
 t.world.npc(x,z,(i+1)%6,s.angle,s.id)
 const seller=t.world.walkers.at(-1)
 const showcase=s.id==='pottery'?null:shopWindow(t.world,root,s,seller,halfDoor)
 t.world.hotSpot(...localPoint(s,0,-2.221),s.id,s.prompt,1.572)
 const spot=t.world.hot.at(-1)
 spot.merchant=s
 if(s.id==='books'){
  t.world.hotSpot(...localPoint(s,3.073,-4.351),s.id,s.prompt,.79)
  t.world.hot.at(-1).merchant=s
  t.world.hot.at(-1).open=()=>trading(s,t.world.c.date)
 }
 const room=group(root)
 room.userData.near=17
 shopContacts(room,s)
 interiorWalls(room,s)
 craftCounter(room,s)
 const timetable=s.id==='roastery'?departures(room,t,s.width*.5-.215,1.624,-2.467,.711):null
 const read=s.id==='books'?newspaper(room):null
 const note=counterNote(room,s,seller)
 flattenShell(room);batch(room)
 const halo=glow(root,0,2.589,-1.41,2.692,1.238,'#ffb459',.35)
 flattenShell(shell);batch(shell)
 if(s.id==='books')flattenShell(detail)
 batch(detail);batch(root)
 t.blocks.push({q:root,x:s.x,z:s.z,range:70})
 let wasOpen
 return (date,light,clock)=>{
  showcase?.show(clock,light)
  if(fire)fire.value=clock
  if(room.visible){
   note(t.world.c)
   read?.(t.world.c)
   timetable?.(date)
  }
  const open=trading(s,date)
  if(wasOpen===open)return
  wasOpen=open
  hatch.visible=!open
  if(!seller.agenda)seller.closed=!open
  halo.visible=open
  spot.name=open?s.prompt:s.name+' kapalı · '+opening(s)
 }
}
