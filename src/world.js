import {garland} from './post-rail.js'
import {countryside} from './countryside.js'
import {yamac} from './yamac.js'
import {inMall,inSupermarket,levelAt,floors,floorHeight,department} from './retail.js'
import {aimSun} from './engine.js'
import {starterInterior} from './starter-house.js'
import {beach} from './beach.js'
import {sandy} from './sand.js'
import {onBeach,beachDepth} from './waves.js'
import {Swimming,quay} from './swimming.js'
import {SeaTrial} from './open-water.js'
import {markers} from './swim-markers.js'
import {Snow} from './snow-surface.js'
import {roll} from './snow.js'
import {Bicycle} from './bicycle.js'
import {CycleTrial} from './cycle-trial.js'
import {cycleMarkers} from './cycle-markers.js'
import {glassPane} from './surfaces.js'
import {jumpAt,jumpDuration} from './stride.js'
import {walkerMotion,groundStep,passPeople,pedestrian} from './pedestrians.js'
import {footballer} from './squad.js'
import {roleSlot} from './formations.js'
import {sound} from './audio.js'
import {townVisibility} from './visibility.js'
import {fitOut,entrance} from './shop-rooms.js'
import {Weather} from './weather.js'
import {T,scene,cam,group,box,ell,cyl,beam,blob,flat,mat,label,poster,floor,glow,batch,human,light,V,PI,ease,arc,hypot,min,max,sin,cos,abs,random} from './engine.js'
import {catalog,colors,clamp,contacts,clubs} from './data.js'
import {bounds} from './career.js'
import {plant,furniture} from './props.js'
import {issueCard} from './club-access.js'
import {pass} from './club-gate.js'
import {idleFriend} from './friend-life.js'
import {clubStaff} from './clubhouse.js'
import {Court} from './court.js'
import {equipment,gymView,guideSet} from './gym.js'
import {recoveryView} from './recovery.js'
import {fenerRow} from './fener-row.js'
import {hallHook,hallMount} from './lantern-home.js'
import {caseGrip,caseReady} from './carry-case.js'
import {inHand,nightWalk} from './carried-lamp.js'
import {workshop} from './workshop.js'
import {harbourMarks} from './sea-marks.js'
import {Harbour} from './harbour.js'
import {wharf} from './wharf.js'
import {pier} from './landing.js'
import {windowGarden} from './window-garden.js'
import {photoFrame} from './photo-frame.js'
import {wearing} from './wardrobe.js'
import {coatRack} from './fitting.js'
import {catAt} from './cat-view.js'
import {settleIn,quay as rod,table} from './shore.js'
import {landing} from './voyage.js'
import {finish,quality,canvasMat,combineInterior} from './engine.js'
import {Streets} from './streets.js'
import {PlayerCar} from './player-car.js'
import {roadside,roadsideStaff,inMarket,inGarage} from './roadside.js'
import {coastFrontage} from './coast-frontage.js'
import {coastGardens} from './coast-gardens.js'
import {Coffee,wasteBins} from './coffee.js'
import {Grasp} from './grasp.js'
import {rainGear,carryUmbrella,pedestrianGear} from './umbrella.js'
import {coffeeHouse,apartmentDetails} from './architecture.js'
import {tree,shrub} from './foliage.js'
import {indoors} from './shops.js'
import {clad} from './house-fabric.js'
import {localCasting} from './people.js'
import {limits} from './lots.js'
import {Town} from './town.js'
export const sites=[['home','Bahçeli ev',-28,0],['gym','Spor salonu',-14,-33],['cafe','Kıyı Kahve',0,0],['store','Mobilya',14,-33],['stadium','Stadyum',28,0]]
const inside=(x,z)=>sites.find(s=>abs(s[2]-x)<7&&z<s[3]&&z>s[3]-7.6)
export const visits=[[-4,20,.4],[4.15,23,PI],[25,2,.37],[29.9,-3.8,0],[3,-2.55,-1.6],[-16.2,-36.5,0]]
export const plans=[
 {name:'Sahil bankı',x:4,z:21,spots:['bench']},
 {name:'Kıyı Kahve · Kasa',x:.38,z:-4.04,spots:['cafe']},
 null,
 {name:'Pulse · Kardiyo',x:-10.42,z:-34.52,spots:['lift','bike']}
]
export function moveShops(c){
 if(c.townVersion)return
 const shift=(x,z)=>Math.abs(Math.abs(x)-14)<7&&z<0&&z>-8?z-33:z
 if(c.place!=='home')c.z=shift(c.x,c.z)
 for(const a of Object.values(c.positions||{}))if(a)a[1]=shift(a[0],a[1])
 for(const p of c.outing?.trail||[])p.z=shift(p.x,p.z)
 c.townVersion=1
}
const black='#19232a',wood='#905737',cream='#f4e5d1',glass=()=>glassPane({color:'#40788a',transparent:true,opacity:.25,metalness:.67,roughness:.088,envMapIntensity:2.5,depthWrite:false})
export class World{
 constructor(c,editing=false){
  moveShops(c)
  settleIn(c)
  if(c.clubCard===undefined)c.clubCard=issueCard(c)
  scene.userData.arriving=true
  this.c=c;this.editing=editing;this.home=c.place==='home';this.static=group();c.positions??={}
  this.walls=[];this.hot=[];this.walkers=[];this.items=[];this.yaw=c.yaw||0;this.pitch=this.home?.142:.079
  this.door=[];this.sun=light(this.home);this.weather=new Weather(c,this.home)
  this.sky=new T.Color(0xb3d4e0);scene.background=this.sky
  scene.fog=new T.FogExp2(0xc8d7dd,this.home?.004:.0088)
  if(this.home)this.apartment()
  else this.block()
  if(!editing)this.updateFrame=photoFrame(this)
  if(!editing&&this.home){
   if(c.mavi?.lamps.length)this.sconce=hallHook(this)
   if(c.farm?.letters||c.mavi?.signs)this.mailRail=garland(this,this.sconce||hallMount(this))
  }
  batch(this.static)
  const player=footballer(c.club,roleSlot(c.role),c)
  this.player=human(scene,{street:true,hero:true,identity:player.id,skin:c.skin,hair:c.hair,shirt:clubs[c.club][2],trim:clubs[c.club][3],club:clubs[c.club][1],pattern:c.club,name:c.name.split(' ').at(-1).toLocaleUpperCase('tr-TR'),num:c.num})
  this.player.root.rotation.y=PI-this.yaw
  if(this.access)this.card=pass(this.player.hand,c)
  this.grasp=new Grasp(this.player)
  this.coffee=new Coffee(this)
  this.jump=0
  this.gear=equipment(this.player.root)
  this.clock=0;this.ready=false
  this.swimming=new Swimming(this)
  if(!this.home)this.trial=new SeaTrial()
  if(!this.home)this.bicycle=new Bicycle(this)
  if(!this.home)this.cycleTrial=new CycleTrial()
  if(this.home||this.swimming.active){c.riding=false;c.driving=false}
  if(c.outing&&!this.home)this.follow(c.outing.i)
  if(!this.home){
   this.auto=new PlayerCar(this)
   scene.onBeforeRender=townVisibility(this,sites,quality)
  }
  this.update(.001,{},0)
 }
 wall(x,z,w,d,tall=true){
  this.walls.push([x,z,w/2,d/2,tall])
 }
 hotSpot(x,z,id,name,r=1.6){this.hot.push({x,z,id,name,r})}
 resident(i,interact=true,look=null){
  const serial=this.walkers.length
  const coach=interact&&i===5
  return human(scene,{serial,coach,friend:interact,identity:interact?320+i:200+serial,look:look||localCasting(i,interact,serial),shirt:['#1f5062','#974937','#161a23','#242934','#cbbe9a','#573641'][i%6],hair:[0,3,2,1,0,2][i%6],skin:[1,0,3,1,0,1][i%6],street:true,longHair:i===1||i===4,trim:i===4?'#946e53':'#c2c5cf'})
 }
 npc(x,z,i,angle=0,interact=true,look=null){
  const q=this.resident(i,interact,look),coach=interact&&i===5
  q.root.position.set(x,0,z);q.root.rotation.y=angle
  const o={q,x,z,i,friend:interact,coach}
  if(interact){
   this.hotSpot(x,z,'friend:'+i,contacts[i][0]+' ile konuş',1.85);this.wall(x,z,.38,.38,false)
   o.spot=this.hot.at(-1);o.wall=this.walls.at(-1)
  }
  this.walkers.push(o);return q
 }
 follow(i){
  const o=this.walkers.find(v=>v.friend&&v.i===i)
  if(!o)return
  this.companion=o
  this.walls=this.walls.filter(w=>w!==o.wall)
  this.auto?.paths()
  o.spot.r=-1
  this.trail=this.c.outing.trail??=[{x:this.c.x,z:this.c.z}]
 }
 goodbye(){
  const o=this.companion
  if(o){
   o.spot.r=1.85;o.spot.x=o.wall[0]=o.x;o.spot.z=o.wall[1]=o.z
   // After a walk the friend may stop in a doorway. Leave a clear passage.
   this.companion=null
  }
  this.c.outing=null
 }
 walkTogether(dt){
  const c=this.c,o=this.companion,t=this.trail
  const tail=t.at(-1)
  if(!tail||hypot(c.x-tail.x,c.z-tail.z)>.32)t.push({x:c.x,z:c.z})
  const motion=o.motion??=walkerMotion()
  const gap=hypot(o.x-c.x,o.z-c.z)
  const lead=t[0]||c
  const desired=min(6.1,max(0,(t.length-4)*.69,(gap-1.01)*2.5))
  // Build momentum only along the walked trail. The companion follows
  // corners and doorways even when the player is already out of sight.
  let left=dt*groundStep(motion,lead.x-o.x,lead.z-o.z,desired,dt),speed=0
  while(t.length){
   const p=t[0],dx=p.x-o.x,dz=p.z-o.z,d=hypot(dx,dz)
   if(t.length<6&&hypot(o.x-c.x,o.z-c.z)<1.15)break
   if(d<.01){t.shift();continue}
   if(left<=0)break
   const step=min(d,left)
   o.x+=dx*step/d;o.z+=dz*step/d;left-=step;speed+=step/dt
   if(step>=d)t.shift()
  }
  const a=t[0]||c
  if(!speed)motion.vx=motion.vz=0
  o.q.root.rotation.y+=arc(o.q.root.rotation.y,Math.atan2(a.x-o.x,a.z-o.z))*min(1,dt*10)
  o.q.root.position.set(o.x,0,o.z)
  c.positions[o.i]=[o.x,o.z,o.q.root.rotation.y]
  return speed
 }
 destination(s){
  const plan=plans[this.c.outing?.k]
  return !!(plan&&this.companion&&plan.spots.includes(s?.id))
 }
 apartment(){
  const c=this.c,p=this.static
  this.title='Evim'
  if(c.starter)starterInterior(this)
  else {
  const flooring=c.floor===2?finish('ceramic','#eef7ff',2.1,1.5):
    finish('floor',c.floor===1?'#a78470':'#ffeedc',4.2,3)
  floor(p,14,10,0,0,0,flooring)
  const tint=colors[c.wall]
  const side=finish('limewash',tint,5,1.8)
  const paint=finish('limewash',tint,1.72,1.8)
  for(const s of [-1,1]){
   box(p,.14,3.6,10,s*7,1.8,0,side)
   box(p,3.42,3.6,.14,s*5.29,1.8,-5.035,paint)
  }
  if(!this.editing){
   // Recess the entrance into the back wall so the camera never starts
   // inside the door frame when returning from the garden.
   for(const s of [-1,1])box(p,6.18,3.6,.13,s*3.91,1.8,5,finish('limewash',tint,3.09,1.8))
   box(p,1.64,1.04,.13,0,3.08,5,finish('limewash',tint,.82,.52))
   box(p,14,.15,10,0,3.6,0,finish('clapboard',cream,7,5))

  }
  apartmentDetails(p,c,this.editing)
  this.hotSpot(0,4.5,'exit','Sokağa çık',2)
  }
  for(const [i,row] of c.home.entries()){
   const [id,x,z,rot]=row,[,w,d,,action]=catalog[id]
   const obj=furniture(scene,row,c,this.editing)
   this.items.push(obj)
   if(id!=='carpet')this.wall(...bounds(row),['kitchen','fridge','case','book'].includes(id))
   if(action)this.hotSpot(x,z,'item:'+i,catalog[id][0],Math.max(w,d)/2+1.36)
  }
  if(c.guest>=0&&!this.editing){
   const spots=[[1.52,2.7],[-1.27,2.18],[1.47,.82],[-1.57,.984],[0,.39]]
   const [x,z]=spots.find(([x,z])=>this.can(x,z)&&hypot(c.x-x,c.z-z)>.76)||spots[0]
   this.npc(x,z,c.guest,Math.atan2(c.x-x,c.z-z))
  }
  if(!this.editing){
   this.herbs=windowGarden(this)
   coatRack(this)
   if(c.tabby.visiting)this.cat=catAt(this,scene)
  }
  this.indoor=new T.PointLight(0xffd4a2,c.lamps?9:0,9);this.indoor.position.set(...(c.starter?[-.74,2.54,-.78]:[-4.95,2.35,-2.65]));scene.add(this.indoor)
  const lamp=c.home.find(r=>r[0]==='light')
  if(lamp&&c.lamps){
   const bulb=new T.PointLight(0xffb979,5.5,5)
   bulb.position.set(lamp[1],1.45,lamp[2]);scene.add(bulb)
   this.bulb=bulb
  }
 }
 // The overhead editor only needs the selected object's transform. Switching
 // back to play rebuilds the walking and interaction bounds from the save.
 previewMove(index){
  const [,x,z,rotation]=this.c.home[index]
  const item=this.items[index]
  item.position.set(x,0,z)
  item.rotation.y=rotation*PI*.5
  item.updateMatrixWorld(true)
  this.coffee.sync()
  if(this.bulb&&index===this.c.home.findIndex(r=>r[0]==='light'))this.bulb.position.set(x,1.45,z)
 }
 block(){
  const p=this.static
  floor(p,128,48,0,-.028,-96.3,finish('stone','#ede4d6',29,11))
  floor(p,160,87.8,0,-.028,-28.4,finish('stone','#ede4d6',36,20))
  floor(p,107.5,10.2,26.25,-.028,20.6,finish('stone','#ede4d6',24,2.36))
  floor(p,22.5,10.2,-68.75,-.028,20.6,finish('stone','#ede4d6',5,2.36))
  beach(this)
  this.snow=new Snow()
  this.streets=new Streets(this)
  this.shopInteriors=[]
  roadside(this)
  wasteBins(this)
  // Layered water, skyline, and the far bank.
  this.harbour=new Harbour()
  this.marks=harbourMarks(this)
  this.workshop=workshop(this)
  this.row=fenerRow(this)
  quay(this)
  this.pier=pier(this)
  this.court=new Court(this)
  this.pools=canvasMat(128,128,q=>{
    const gradient=q.createRadialGradient(64,64,0,64,64,64)
    gradient.addColorStop(0,'#ffe5b6af');gradient.addColorStop(.44,'#ffb96543');gradient.addColorStop(1,'#fb914100')
    q.fillStyle=gradient;q.fillRect(0,0,128,128)
  },true,true)
  this.pools.blending=T.AdditiveBlending
  this.pools.forceSinglePass=true
  this.streetLight=new T.PointLight(0xffbe74,0,10.8)
  this.doorLight=new T.PointLight(0xffb45e,0,6.8)
  this.doorLight.position.set(0,2.5,1.51)
  scene.add(this.streetLight,this.doorLight)
  for(let i=-7;i<=7;i++){
   const x=i*9+4
   if(onBeach(x,18))continue
   if(i%2===0&&abs(x)<36){
    for(const z of [5.55,16]){
     cyl(p,.049,.09,4.83,x,2.4,z,black)
     cyl(p,.43,.37,.12,x,4.797,z,black)
     cyl(p,.35,.31,.046,x,4.71,z,flat('#fff0ce'))
     glow(p,x,4.68,z,2.27,1.32,'#ffbc6f',.3)
     floor(p,9.84,9.84,x,.009,z,this.pools)
     this.wall(x,z,.18,.18)
    }
   }
   if(abs(x)>2){
    tree(p,x,18.02,.85+random(i)*.39);this.wall(x,18,.56,.56)
    floor(p,5.5,3.55,x,.001,18,finish('lawn','#d5e6ab',2,1))
    for(const s of [-1,1])box(p,5.6,.13,.14,x,.045,18+1.82*s,cream)
    for(let k=0;k<6;k++)shrub(p,x-2+k*.8,.022,18.94,.47,.89,quality?97:48,i*123+k*17,true)
    for(const s of [-1,1])box(p,.09,.77,.46,x+s*.76,.38,21,black)
    for(let j=0;j<5;j++)box(p,2,.072,.1,x,.52,20.84+j*.116,finish('walnut'))
    for(let j=0;j<4;j++)box(p,2,.094,.068,x,.67+j*.118,20.78,finish('walnut'))
    this.wall(x,21,2,.54,false);this.hotSpot(x,21,'bench','Bankta dinlen')
   }
  }
  for(let i=-2;i<=2;i++){
    const start=this.walls.length,h=this.hot.length,z=sites[i+2][3]
    const block=group(p,0,0,z)
    this.shop(i,block)
    batch(block)
    for(const w of this.walls.slice(start))w[1]+=z
    for(const spot of this.hot.slice(h))spot.z+=z
    if(i!==-2)this.wall(i*14,z-8.22,14,1.65)
  }
  for(const {decor} of this.shopInteriors)combineInterior(decor)
  this.town=new Town(this)
  coastFrontage(this)
  coastGardens(this)
  visits.forEach((v,i)=>{
    const [x,z,a]=this.c.positions[i]||v
    this.npc(x,z,i,a)
    if(this.c.positions[i])this.walls.pop()
  })
  this.npc(.96,-5.82,3,-.22,false,'chef')
  this.barista=this.walkers.at(-1)
  this.barista.staff={angle:-.22}
  for(let i=0;i<8;i++){
    this.npc(i*8-28,i%2?15.12:3.39,i%6,0,false)
    this.walkers.at(-1).dir=i%3?1:-1
  }
  roadsideStaff(this)
  clubStaff(this)
  this.yamac=yamac(this)
  this.country=countryside(this)
  this.wharf=wharf(this)
 }
 shop(i,p){
  const x=i*14
  const id=sites[i+2]?.[0]
  const accent=['#243d41','#232728','#173c37','#644933','#122642'][i+2]||'#434442'
  const name=['RIVA    •    27','P U L S E    /    G Y M','K I Y I    K A H V E','F O R M    E V','B O Ğ A Z    A R E N A'][i+2]||'B O Ğ A Z    P A S A J I'
  if(id==='home'){
   // The house and its path are built with the rest of the cottages.
   if(!this.c.starter)this.hotSpot(x,.4,'enter','Evine gir',1.91)
   return
  }
  const brick=finish('brick','#ffdfb9'),stone=finish('masonry','#ebceaa')
  const wall=id==='gym'||id==='cafe'?brick:finish('painted',id==='store'?'#ffdcae':'#cfdbde')
  const casing=finish('clapboard',accent),panel=finish('lining',accent)
  const brass=finish('bronze','#e4af62')
  clad(p,14,.22,.55,x,4,.015,casing)
  clad(p,14,4,.19,x,2,-7.5,wall)
  clad(p,14,.14,7.5,x,3.94,-3.75,finish('limewash','#f2dfbe'))
  for(const y of [3.021,3.903])box(p,13.983,.045,.074,x,y,.256,brass)
  box(p,14.02,.092,.657,x,4.086,.04,finish('walnut','#f4dab4'))
  entrance(p,x,id)
  floor(p,14,7.39,x,.008,-3.7,id==='gym'?finish('gymFloor','#454951',11,6):
   id==='stadium'?finish('ceramic','#718da1',3,2):finish('floor','#ebd2b4',4,2))
  clad(p,13.96,.91,.48,x,3.45,.02,panel)
  label(p,name,9.05,.77,x,3.46,.27,null,id==='gym'?'#c5ff4f':'#fff6da')
  for(const s of [-1,1]){
   clad(p,.23,4,7.55,x+s*6.9,2,-3.7,wall)
   clad(p,.41,3.97,.52,x+s*6.736,1.985,.08,wall)
   clad(p,.49,.61,.611,x+s*6.736,.303,.073,stone)
   for(const y of [.617,2.864])box(p,.506,.076,.63,x+s*6.736,y,.08,brass)
   clad(p,.373,.86,7.32,x+s*6.9,.426,-3.721,stone)
   clad(p,5.67,.105,.34,x+s*3.853,.401,.071,casing)
   for(const j of [2.06,3.99,5.8])clad(p,1.95,.057,.121,x+s*j,2.38,.031,casing)
   clad(p,5.9,.37,.224,x+s*4,.18,0,id==='store'?brick:stone)
   box(p,5.9,2.77,.086,x+s*4,1.66,0,glass()).castShadow=false
   for(const j of [1.11,3.01,4.95,6.86])clad(p,.146,3.11,.24,x+s*j,1.55,0,casing,true)
   this.wall(x+s*4,0,5.92,.22)
   this.wall(x+s*6.9,-3.62,.25,7.62)
   for(let j=0;j<2;j++){
    const k=x+s*(1.65+j*3.15)
    cyl(p,.018,.018,.82,k,3.54,-3,black)
    cyl(p,.084,.32,.27,k,3.05,-3,black)
    cyl(p,.274,.292,.04,k,2.923,-3,flat('#fff0bd'))
    glow(p,k,2.87,-3,1.48,1.1,'#ffbb69')
   }
   if(id&&id!=='cafe')plant(p,x+s*1.7,.69,1.04)
  }
  this.wall(x,-7.5,14,.3)
  if(id==='cafe'){
   this.shopLights=[]
   for(const side of [-1,1]){
    const lamp=new T.PointLight(0xffbd78,9.5,6.8)
    lamp.position.set(side*1.65,2.77,-3.2)
    scene.add(lamp);this.shopLights.push(lamp)
   }
   this.shopLight=new T.PointLight(0xffd19d,8,7.5);scene.add(this.shopLight)
  }
  const decor=group(p)
  this.shopInteriors.push({decor,x,z:sites[i+2][3]})
  fitOut(this,decor,x,id)
  if(id==='cafe'){
   const detail=this.cafeStock={fine:group(decor),far:group(decor)}
   coffeeHouse(decor,detail)
   batch(detail.far)
   combineInterior(detail.fine)
   // Keep both versions separate from the room's shared batches.
   detail.far.visible=detail.fine.visible=false
   this.wall(0,-4.93,7.16,.94,false)
   this.hotSpot(.38,-4.04,'cafe','Sipariş ver',1.66)
   this.wall(2.74,1.8,.71,.51,false)
   for(const s of [-1,1])for(const z of [2.1,-2.19,-5.31]){
    this.wall(s*5,z,2.06,1.03,false)
   }
  }else if(id==='gym'){
   this.machines=new Map()
   this.hotSpot(x+5.23,-5.99,'locker','Bankta dinlen',1.04)
   for(let j=0;j<3;j++)this.hotSpot(x-5.74+1.71*j,-6,'stretch','Esneme yap · 10 dk',.99)
   for(const s of [-1,1])for(let j=0;j<2;j++){
    const row=[s>0?'bike':'weights',x+s*(3.58+(j&&s>0?.84:0)),-1.52-j*2.06,0,3]
    const machine=furniture(decor,row,this.c);this.wall(...bounds(row),false)
    this.hotSpot(row[1],row[2],s>0?'bike':'lift',s>0?'Kardiyo yap':'Ağırlık çalış',1.97)
    this.machines.set(this.hot.at(-1),machine)
   }
  }else if(id==='store'){
   for(const row of [['sofa',x-3,-2.62,1,2],['bed',x+3.98,-5.79,0,3],['book',x,-7,0,2],['tv',x-4,-6,0,1],['light',x+5.8,-1,0,2]]){
    furniture(decor,row,this.c);this.wall(...bounds(row),false)
   }
   this.hotSpot(x,-2.9,'store','Mobilyaları incele',3.28)
  }else{
   label(p,'S T R I K E R    27',8,1.1,x,2.32,-7.37,null,'#baff51')
   for(const k of [-4,-2,0,2,4]){
    box(p,.56,1,.74,x+k,.5,-5.48,black)
    box(p,.59,.06,.79,x+k,1.03,-5.48,flat('#c0fa3d'))
   }
   this.wall(x,-5.48,9,.87,false);this.hotSpot(x,-4.27,'stadium','Oyuncu girişini kullan',2.18)
  }
 }
 location(){
  const c=this.c
  if(this.home)return 'Evim'
  if(inMarket(c.x,c.z))return 'Kıyı 27 · Market'
  if(c.swim)return c.swim==='sea'?'Boğaz · Yüzme':'Sedir · Havuz'
  if(hypot(c.x-landing.x,c.z-landing.z)<4.85)return 'Bebek İskelesi'
  if(hypot(c.x-rod.x-1.19,c.z-rod.z)<4.22)return 'Rıhtım · Saffet Reis'
  if(hypot(c.x-table.x,c.z-table.z)<3.1)return 'Rıhtım · Sofra'
  if(c.x>166)return this.country.name(c)
  if(c.x>62){
   if(inMall(c.x,c.z))return 'Yamaç AVM · '+(levelAt(c)+1)+'. kat · '+floors[levelAt(c)]
   if(inSupermarket(c.x,c.z))return 'Bereket Süpermarket'
   if(c.z< -98)return 'Yamaç · Ihlamur Parkı'
   if(c.z< -71)return 'Yamaç · Alışveriş meydanı'
   if(c.z< -37)return 'Yamaç · Büyük otopark'
   if(c.z>13.4)return 'Doğu Kordonu'
   if(c.z< -20)return 'Yamaç Caddesi'
   if(c.z<5&&c.x>117&&c.x<146)return 'İğde Parkı'
   if(c.z<5&&c.x>=72&&c.x<114)return c.x<94?'Kıyı 27 · Benzinlik':'Sahil Oto · Servis'
   return 'Doğu Sahil Yolu'
  }
  if(onBeach(c.x,c.z))return beachDepth(c.x,c.z)>.05?'Bebek Plajı · Sığ su':'Bebek Plajı'
  if(this.access?.near(c))return 'Bebek SK · Güvenlik'
  if(c.x< -62)return this.court.location(c.x,c.z)
  if(abs(c.x+28)<6.76&&c.z>=0&&c.z<2.91)return 'Riva 27 · Bahçe'
  const merchant=indoors(c.x,c.z)
  if(merchant){
   if(merchant.id==='books'&&c.x>17.78&&c.z> -2.72)return 'Limon · Okuma köşesi'
   if(merchant.id==='bakery'&&c.x< -17.78&&c.z> -2.72)return 'Köşe · Taş fırın'
   return merchant.name
  }
  const building=inside(c.x,c.z)
  if(building){
   const dx=c.x-building[2],dz=c.z-building[3]
   if(building[0]==='gym'&&dz< -4.86){
    if(dx>1.58)return 'Pulse · Soyunma odası'
    if(dx< -1.12)return 'Pulse · Esneme alanı'
   }
   if(building[0]==='store'&&dx>1.4&&dz< -2.37)return 'Form · Yatak odası'
   if(building[0]==='cafe'&&abs(dx)>3.71&&dz< -4.07)return 'Kıyı · Loca'
   return building[1]
  }
  if(c.z<0||abs(c.x)>38&&c.z<10)return this.town.area(c.x,c.z)
  return c.z>=14?'Sahil yolu':'Bebek Caddesi'
 }
 spot(){
  if(this.pose==='sit'||this.auto?.busy)return null
  if(this.c.driving||this.auto?.manual)return this.auto.spot()
  if(onBeach(this.c.x,this.c.z)&&beachDepth(this.c.x,this.c.z)>.035&&!this.swimming.active&&!this.c.riding){
   if(this.companion)return {id:'wading',name:'Yüzmek için yürüyüşü tamamla'}
   if(this.c.hand!=null)return {id:'wading',name:'Yüzmek için önce elini boşalt'}
  }
  if(this.trial?.active||this.swimming.active)return this.trial?.spot(this.c)||this.swimming.spot()
  if(this.c.riding)return {id:'dismount',name:'Bisikletten in'}
  // Let the player turn from the door of a parked car to the attendant.
  let staff
  if(!this.home&&this.c.x>74)for(const s of this.staff){
   const dx=s.x-this.c.x,dz=s.z-this.c.z
   if(dx*dx+dz*dz>=s.r*s.r||s.id==='cashier'&&!inMarket(this.c.x,this.c.z))continue
   if(dx*sin(this.yaw)-dz*cos(this.yaw)>.48*hypot(dx,dz))return s
   staff=s
  }
  const extra=this.auto?.spot()||staff||this.coffee.spot()
  if(extra)return extra
  const c=this.c
  if(this.access?.near(c)&&!this.access.grant)return {id:'reader',name:'Güvenlik · Görevliyle konuş'}
  let best=null,score=1e3
  for(const s of this.hot){
   if(!this.home&&inside(c.x,c.z)!==inside(s.x,s.z))continue
   if(s.merchant&&indoors(c.x,c.z)!==s.merchant)continue
   const d=hypot(s.x-c.x,s.z-c.z)
   if(d>s.r||s.open&&!s.open())continue
   if(inMall(s.x,s.z)&&!inMall(c.x,c.z)||inSupermarket(s.x,s.z)&&!inSupermarket(c.x,c.z))continue
   if(s.id==='shopWest'||s.id==='shopEast')s.name=department(c,s.id).name+' · Ürünleri incele'
   const k=d+.51*(cos(this.yaw)*(s.z-c.z)-sin(this.yaw)*(s.x-c.x))/(d+.01)
   if(this.destination(s))return s
   if(k<score){score=k;best=s}
  }
  return best||this.trial?.spot(c)||this.court?.pitchSpot(c)
 }
 can(x,z){
  if(this.swimming?.active)return this.swimming.contains(x,z)
  if(!this.home&&onBeach(x,z)){
   if(z>25.53&&(x< -56.85||x> -28.15))return false
   if((this.c.hand!=null||this.c.riding||this.companion)&&beachDepth(x,z)>.17)return false
   return !this.paths.hits(x,z)
  }
  if(this.home?(abs(x)>6.68||abs(z)>4.64):
    (x< -limits.west||x>limits.east||z< -limits.north||z>limits.south||x< -62&&(z>1||z< -117.5)))return false
  if(this.access&&!this.access.can(this.c,x,z))return false
  if(this.c.mallFloor&&levelAt(this.c)&&!inMall(x,z))return false
  if(this.c.riding&&(this.country?.inside(x,z)||inMall(x,z)||inSupermarket(x,z)))return false
  if(this.c.riding&&(inside(x,z)||indoors(x,z)||inMarket(x,z)||this.court?.inside(x,z)||this.paths.hits(x,z,.34)))return false
  if(this.paths)return !this.paths.hits(x,z)
  return !this.walls.some(([a,b,w,d])=>abs(a-x)<w+.209&&abs(b-z)<d+.209)
 }
 leap(){
  if(!this.jump&&!this.pose&&!this.editing&&!this.c.riding&&!this.c.driving&&!this.swimming.active)this.jump=jumpDuration
 }
 update(dt,keys,clock){
  const c=this.c,avatar=this.player,root=avatar.root
  this.clock=clock
  if(this.access){
   this.access.update(c,this.companion,dt)
   if(c.x< -32)this.access.render()
  }
  let swim=this.swimming.active
  const cycling=c.riding,club=this.court?.inside(c.x,c.z)
  const mall=!this.home&&inMall(c.x,c.z)
  if(!mall&&c.mallFloor)delete c.mallFloor
  const farmhouse=this.country?.inside(c.x,c.z)
  const indoor=farmhouse||mall||inSupermarket(c.x,c.z)||club||inside(c.x,c.z)||indoors(c.x,c.z)||inMarket(c.x,c.z)||inGarage(c.x,c.z)
  const atmosphere=this.weather.update(this.recovery?.sky||this.pastime?.sky||c,dt,this.sun,!!indoor)
  this.snow?.start(c,this.weather.climate,atmosphere,dt)
  const snow=swim||farmhouse||club||this.home||mall||inSupermarket(c.x,c.z)?0:this.snow.depth(c.x,c.z)
  // Probe just ahead of the front tyre, not on the groove it just carved.
  const soft=!swim&&this.sand&&snow<=.008&&sandy(c.x,c.z)
  const surface=soft?this.sand:snow>.008?this.snow:null
  const grip=cycling?surface?.grip(c.x+.74*sin(root.rotation.y),c.z+.74*cos(root.rotation.y)):surface?.grip(c.x,c.z)
  const loose=grip?.loose||0
  const lightness=atmosphere.daylight*(1-.58*atmosphere.cloud),warm=1-lightness
  this.auto?.update(dt,keys,warm,atmosphere.rain)
  if(c.driving||this.auto?.manual||this.auto?.busy||this.station||this.pastime||this.grasp.drop)keys={}
  if(this.editing){
   cam.position.set(0,16.8,3.6);cam.lookAt(0,0,0)
   const landscape=cam.aspect>1
   const panel=landscape?min(318,innerWidth*.29):0
   const usable=(innerWidth-panel)/innerHeight
   cam.fov=2*Math.atan((c.starter?max(4.95,4.55/usable):max(6.75,8.6/usable))/17)*180/PI
   cam.setViewOffset(innerWidth,innerHeight,panel/2,landscape?0:innerHeight*.17,innerWidth,innerHeight)
   cam.updateProjectionMatrix()
  }
  const turn=+!!keys.ArrowRight-+!!keys.ArrowLeft
  this.yaw+=turn*dt*2.3
  const sx=+!!keys.KeyD-+!!keys.KeyA,sz=+!!(keys.KeyW||keys.ArrowUp)-+!!(keys.KeyS||keys.ArrowDown)
  const dist=hypot(sx,sz),sprint=(keys.ShiftLeft||keys.ShiftRight)&&c.energy>8
  const x0=c.x,z0=c.z
  const depth=beachDepth(c.x,c.z)
  const target=swim?(sprint?2.16:1.17):cycling?(sprint?9.4:5.85):(sprint?5.16:1.68)/(1+depth*1.87)
  const resistance=!grip?1:cycling?grip.bike:sprint?grip.run:grip.walk
  const braking=cycling&&keys.Space
  const requested=dist&&!braking&&this.pose!=='sit'&&!this.recovery?target*resistance:0
  const walking=!cycling&&!swim&&!c.driving&&!this.auto?.manual&&!this.auto?.busy&&!this.editing&&!this.pose
  if(!walking||!this.pace||this.lastGround&&hypot(c.x-this.lastGround.x,c.z-this.lastGround.z)>.18)this.stepState=null
  if(walking){
   const s=this.stepState??=walkerMotion()
   const dx=sx*cos(this.yaw)+sz*sin(this.yaw),dz=sx*sin(this.yaw)-sz*cos(this.yaw)
   const air=jumpAt(this.jump)?.air
   this.pace=groundStep(s,dx,dz,requested,dt,loose,air>0&&air<1,air===0)
   if(this.pace>.01){
    const angle=Math.atan2(s.vx,s.vz)
    root.rotation.y+=arc(root.rotation.y,angle)*(1-Math.exp(-dt*(this.pace>3?12:19)))
    const next=passPeople(this,c.x,c.z,s.vx*dt,s.vz*dt)
    if(this.can(next.x,c.z))c.x=next.x
    else s.vx=0
    if(this.can(c.x,next.z))c.z=next.z
    else s.vz=0
    if(dt>0){s.vx=(c.x-x0)/dt;s.vz=(c.z-z0)/dt}
   }
   this.lastGround={x:c.x,z:c.z}
  }else this.pace=cycling?roll(this.pace||0,requested,grip,dt,braking):
   requested||swim?ease(this.pace||0,requested,swim?3.4:14-6*loose,dt):0
  const speed=this.pace
  if(!walking&&(dist||(swim||cycling)&&speed>.015)&&!this.editing&&this.pose!=='sit'&&!this.recovery){
   const targetHeading=dist?this.yaw+Math.atan2(sx,sz):PI-root.rotation.y
   const steering=cycling?6-2.1*(grip?.slick||0):swim?8:13
   root.rotation.y+=arc(root.rotation.y,PI-targetHeading)*min(1,dt*steering)
   let heading=cycling||swim?PI-root.rotation.y:targetHeading
   if(cycling&&grip){
    const last=this.travelAngle??heading
    const change=arc(last,heading)
    heading=last+change*(1-Math.exp(-dt*9*grip.brake))
    this.travelAngle=heading
   }else this.travelAngle=null
   const u=c.x+sin(heading)*speed*dt,v=c.z-cos(heading)*speed*dt
   if(this.can(u,c.z))c.x=u
   if(this.can(c.x,v))c.z=v
  }
  const actual=dt>0?hypot(c.x-x0,c.z-z0)/dt:0
  this.rideSpeed=cycling?actual:0
  if(cycling&&actual<.015)this.pace=0
  if(!cycling)this.travelAngle=null
  const effort=swim?.23*actual:actual<.05?0:cycling?(actual>3?.09:0)+.17*loose:
   ((actual>3||sprint&&grip) ? .26 : 0)+(sprint?.21:.086)*loose
  c.energy=max(0,c.energy-dt*effort)
  if(!c.driving&&!this.can(c.x,c.z)&&!this.editing&&this.pose!=='sit'){
   for(let r=.25;r<14;r+=.25){
    let ok=false
    for(let j=0;j<16;j++){
     const x=c.x+cos(j*PI/8)*r,z=c.z+sin(j*PI/8)*r
     if(this.can(x,z)){c.x=x;c.z=z;ok=true;break}
    }
    if(ok)break
   }
  }
  this.swimming.shoreline()
  swim=this.swimming.active
  const elevation=(!swim&&onBeach(c.x,c.z)?this.sand.height(c.x,c.z):0)+snow*(cycling?.34:.23)+levelAt(c)*floorHeight
  c.yaw=this.yaw
  this.jump=Math.max(0,this.jump-dt)
  const jump=jumpAt(this.jump),up=jump?.height||0
  root.position.set(c.x,elevation+.025+up,c.z)
  avatar.shade.position.y=.018-up
  this.bicycle?.update(actual*dt,requested>0,braking)
  const shirt=swim||this.pastime?.type==='break'||this.station&&this.station.set.kind!=='study'?'kit':this.fitting?.id||wearing(c)
  this.grasp.dress(shirt,shirt==='craft'?(this.fitting?.stencil??c.mavi?.stencil):0,c)
  const umbrella=rainGear(this,atmosphere,dt)
  this.swimming.update(dt,actual,root.rotation.y,jump,atmosphere)
  if(this.cycleTrial?.active){
   const event=this.cycleTrial.step(c,dt,x0,z0)
   if(event){
    this.trialMessage=event
    sound(this.cycleTrial.active?'hit':'go')
   }
   this.showCourse??=cycleMarkers()
   if(!this.cycleTrial.active)this.showCourse(null)
  }
  if(this.trial?.active){
   const event=this.trial.step(c,dt)
   if(event){
    this.trialMessage=event
    sound(this.trial.active?'hit':c.swim==='sea'?'go':'hover')
   }
   this.showMarkers??=markers()
   if(!this.trial.active)this.showMarkers(null)
  }
  const scan=this.access?.scan&&!jump&&!swim&&!cycling&&!this.pose?this.access.scan:0
  if(this.card)this.card.visible=scan>.065
  const manual=this.auto?.manual
  if(this.auto?.boarding?.step(this.auto,dt)){
   this.auto.boarding=null
   root.position.set(c.x,elevation+.025,c.z)
  }
  const piece=inHand(this),crate=caseReady(this)&&!c.farm.stowed
  const holding=this.pov&&!c.driving&&!cycling&&!scan&&(!!piece||crate||umbrella||!!this.grasp.drop||this.pose==='drink'||this.pose==='eat'||(!this.pose&&(c.hand!=null||!!this.grasp.pick?.model)))
  const steering=!!(this.pov&&c.driving&&!this.auto?.busy)
  this.grasp.view(holding||steering||this.station?.set.kind==='study'||this.pastime?.phase==='landed'||this.pastime?.arms)
  if(holding)root.rotation.y=PI-this.yaw
  this.grasp.approach(this,dt)
  if(avatar.motion){
   avatar.motion.effort=this.stepState?.effort||0
   const set=this.station?.set
   avatar.motion.load=set?.kind==='bike'?set.rpm/105:set?.kind==='lift'?.19+.66*set.effort:set?.kind==='stretch'?.25*set.effort:0
   avatar.motion.brake=this.stepState?.brake||0
   avatar.motion.bank=this.stepState?.bank||0
  }
  const step=avatar.animate(dt,manual?abs(this.auto.drive.speed):actual,0,manual?'push':swim?'swim':cycling?'ride':jump?'jump':this.pose,
    swim?this.swimming.stroke*PI*2:cycling?this.bicycle.phase:clock,jump,soft?loose*.39:loose,this.swimming.drive,scan)
  this.sand?.animate(dt,this.weather.climate.age,atmosphere,root.rotation.y,step,actual,snow,avatar.support)
  this.swimming.footprint(dt,root.rotation.y,step,avatar.support)
  this.snow?.player(c,root.rotation.y,step,actual,dt)
  if(step)sound(snow>.022?(step==='land'?'snowLand':'crunch'):soft?depth>.055?'wade':step==='walk'?'sand':'sandRun':step)
  if(!this.station){
   this.gear.bar.visible=false
   if(this.gear.tablet)this.gear.tablet.panel.visible=false
   if(this.gear.issue)this.gear.issue.panel.visible=false
   if(this.gear.touch)this.gear.touch.ball.visible=this.gear.touch.shade.visible=false
  }
  this.grasp.update(this,dt,actual,scan)
  if(this.umbrella)carryUmbrella(this,atmosphere,dt,actual)
  this.herbs?.update()
  this.sconce?.show(clock,dt,lightness)
  this.mailRail?.refresh(clock)
  this.cat?.(clock,dt,c)
  this.town?.update(dt,clock,c,lightness)
  if(this.onSwing&&this.pose==='sit'){
   // Move with the seat around its overhead pivot without changing the save position.
   const a=this.town.swing.rotation.x
   root.position.z-=1.776*sin(a)
   root.position.y+=1.776*(1-cos(a))
  }
  this.country?.family(c)
  for(const o of this.walkers){
   if(o.aboard){
    if(o.task)o.task.root.visible=false
    // An off-camera pedestrian may still have an open umbrella when the
    // same rig is moved to the ferry bench, even on a later clear day.
    if(o.umbrella?.visible)pedestrianGear(this,o,atmosphere,0,0)
    continue
   }
   const drift=this.snow?.active?this.snow.depth(o.x,o.z):0
   const stroll=1.14*(1-1.46*drift)
   if(o.dir){
    // Keep a passing pedestrian clear of the parked coupé's door sweep.
    o.lane??=o.z
    const car=this.auto.p,dx=abs(o.x-car.x),dz=o.lane-car.z
    const clearance=this.auto.stopped?max(0,2.76-abs(dz)):0
    const z=o.lane+(dz<0?-1:1)*clearance*min(1,max(0,(5.2-dx)/2.65))
    const side=clamp((z-o.z)*2,-.91,.91)
    const turn=this.paths.hits(o.x,o.z+side*dt)?0:side
    pedestrian(this,o,o.dir*Math.sqrt(1-turn*turn),turn,stroll,dt)
    if(abs(o.x)>(o.z>10?31:35))o.dir=-Math.sign(o.x)
   }
   const d2=(o.x-c.x)**2+(o.z-c.z)**2
   if(inMall(o.x,o.z))o.q.root.position.y=levelAt(c)*floorHeight
   const far=o.closed||d2>(o.friend?900:529)
   o.q.root.visible=!far
   if(far&&this.companion!==o)continue
   if(o.staff&&!o.serving){
    const greeting=o.guard?d2<72&&!!(this.access.open||this.access.lobby):d2<6.25&&!c.driving&&!c.riding
    const face=greeting?Math.atan2(c.x-o.x,c.z-o.z):o.staff.angle
    o.q.root.rotation.y+=arc(o.q.root.rotation.y,face)*min(1,dt*5)
    o.pose=greeting?'talk':''
   }
   // Simulation and root motion stay at the game tick. Only the skeleton
   // mixer for distant background characters runs at a lower rate.
   o.elapsed=(o.elapsed||0)+dt
   if(this.companion!==o&&d2>144&&o.elapsed<(d2>324?1/18:1/28))continue
   const stride=this.companion===o&&!this.pastime?.duo?this.walkTogether(dt):o.pace||0
   if(o.q.motion){
    const angle=o.q.root.rotation.y
    const look=(c.x-o.x)*cos(angle)-(c.z-o.z)*sin(angle)
    o.q.motion.glance=d2<8.41&&!o.serving?clamp(look*.14,-.118,.118):null
    const set=this.station?.set
    o.q.motion.encourage=set&&set.venue==='gym'&&(o.coach||o===this.companion)&&set.phase==='return'&&set.clean?
     sin(Math.PI*Math.min(1,set.time/.67)):0
    o.q.motion.effort=o.motion?.effort||0
    o.q.motion.brake=o.motion?.brake||0
    o.q.motion.bank=o.motion?.bank||0
    o.q.motion.flinch=o.flinch||0
    if(o.flinch)o.flinch*=Math.exp(-o.elapsed*6)
   }
   const hop=jumpAt(o.jump)
   if(o.jump!=null){
    o.q.root.position.y=(hop?.height||0)+drift*.23
    o.q.shade.position.y=.018-o.q.root.position.y
   }
   if(!o.serving&&o.jump==null&&(o.dir||o.pace!=null||o===this.companion))o.q.root.position.y=drift*.23
   const foot=o.q.animate(o.elapsed,stride,0,hop?'jump':o.pose||'',clock+o.i,hop,drift*4)
   if(o.friend&&!this.home)idleFriend(this,o,d2,o.elapsed,atmosphere)
   if(!this.home&&(o.umbrella||atmosphere.rain>.41))pedestrianGear(this,o,atmosphere,o.elapsed,stride)
   if(this.station&&(o.coach||o===this.companion)&&stride<.4&&d2<49)guideSet(o,this.station,o.elapsed)
   if(foot&&drift>.015&&d2<125){
    o.support=-(o.support||1)
    this.snow.field.foot(o.x,o.z,o.q.root.rotation.y,o.support)
   }
   o.elapsed=0
  }
  this.streets?.update(c,dt,warm,this.snow)
  this.snow?.finish(dt)
  if(this.harbour){
   this.harbour.update(clock,lightness,atmosphere,this.weather.climate,c,dt)
   this.pier.align(this.harbour.ferry)
   this.workshop.update(clock)
   this.row.update(clock,lightness,atmosphere.wind)
   this.marks.update(this.weather.climate.age,atmosphere.wind,lightness)
  }
  if(this.streetLight){
   this.pools.opacity=.235*warm
   this.streetLight.position.set(4+18*Math.round((c.x-4)/18),4.47,c.z<11?5.55:16)
   this.streetLight.intensity=c.z>0&&abs(c.x)<36?warm*19:0
   this.doorLight.position.set(0,2.5,1.51)
   this.doorLight.color.set(0xffb45e);this.streetLight.color.set(0xffbe74)
   this.doorLight.intensity=2.5+warm*12.5
  }
  if(this.shopLight){
   this.shopLight.color.set(0xffd19d)
   for(const {decor,x,z} of this.shopInteriors)decor.visible=c.z>z-9&&(c.x-x)**2+(c.z-z)**2<35*35
   const shop=inside(c.x,c.z),stall=indoors(c.x,c.z)
   this.shopLight.position.set(shop?.[2]??0,2.73,(shop?.[3]??0)-4.95)
   this.shopLight.intensity=shop&&shop[0]!=='cafe'?12:4.5
   if(stall){
    this.shopLight.position.set(stall.x-1.48*sin(stall.angle),2.57,stall.z-1.48*cos(stall.angle))
    this.shopLight.intensity=6.7+warm*5.5
   }else if(c.z>19&&abs(c.x+9.832)<5.2){
    this.shopLight.position.set(-9.832,2.24,24.676)
    this.shopLight.intensity=(.568+warm*4.81)*clamp(5.2-abs(c.x+9.832),0,1)*clamp(c.z-19,0,1)
   }else if(c.z>19&&abs(c.x-17.65)<4.7){
    this.shopLight.position.set(17.65,2.17,24.34)
    this.shopLight.intensity=(1.09+warm*3.88)*clamp(4.7-abs(c.x-17.65),0,1)*clamp(c.z-19,0,1)
   }else if(c.x>70){
    const bay=c.x>94,market=!bay&&c.z< -9
    this.shopLight.position.set(bay?105:82,bay?3.76:market?2.81:3.68,bay?-10.2:market?-15.18:-1.55)
    this.shopLight.intensity=(bay?37:market?18:21)*(1+.72*warm)
   }
  }
  if(piece&&!this.lantern)this.lantern=nightWalk(this)
  this.lantern?.update(piece,dt,actual,lightness,elevation)
  if(crate&&!this.carryCase)this.carryCase=caseGrip(this)
  this.carryCase?.(crate,dt,actual)
  this.court?.view(c,lightness)
  this.yamac?.(c,dt,lightness)
  this.country?.update(c,dt,lightness)
  aimSun(this.sun,root.position)
  if(this.auto?.boarding){
   this.auto.boarding.view(this.auto)
   return
  }
  if(this.auto?.station.active){
   root.visible=!c.driving
   this.auto.station.view()
   return
  }
  if(c.driving){
   root.visible=steering&&this.grasp.steer(this.auto.model,c.car.yaw)
   this.auto.camera()
   this.auto.settle(dt)
   return
  }
  if(this.editing)return
  if(this.pastime)return this.pastime.view(this,dt)
  if(this.recovery)return recoveryView(this)
  if(this.pad)this.pad.visible=false
  if(this.station)return gymView(this)
  const at=V(c.x,swim?this.swimming.eye:elevation+1.37+up*.32,c.z)
  const dx=-sin(this.yaw),dz=cos(this.yaw)
  let range=manual?5.26:this.pov?.09:swim?2.87:this.home||indoor?2.76:cycling?4.88:4.09
  for(let r=.37;r<range;r+=.09){
   const x=c.x+dx*r,z=c.z+dz*r
   const blocked=this.home
    ?abs(x)>6.87||abs(z)>4.87||this.walls.some(([a,b,w,d,tall])=>tall&&abs(x-a)<w+.13&&abs(z-b)<d+.13)
    :this.paths.hits(x,z,.435,true)||this.access?.blocks(x,z,.23)||levelAt(c)&&!inMall(x,z)
   if(blocked){range=r-.09;break}
  }
  this.distance=this.ready?min(range,ease(this.distance,range,7,dt)):range
  this.ready=true;root.visible=this.distance>1.31
  if(!root.visible&&!swim)at.y=elevation+1.595+up
  if(holding)root.visible=true
  cam.position.set(c.x+this.distance*dx,max(swim?this.swimming.eye:-.15,at.y+this.distance*Math.tan(swim?max(.12,this.pitch+.17):this.pitch)),c.z+this.distance*dz)
  if(c.swim==='sea'&&!this.pov&&cam.position.z<27.18){
   // A line from a submerged swimmer to the normal follow camera passes
   // through the concrete quay and the raised ladder rails. Rise and move
   // towards open water as the rail approaches, then blend out at sea.
   const rim=clamp((27.18-cam.position.z)/1.91,0,1)
   const lift=rim*rim*(3-2*rim)
   cam.position.z=max(cam.position.z,min(c.z-.876,26.52))
   cam.position.y+=max(0,this.swimming.eye+2.41-cam.position.y)*lift
  }
  cam.lookAt(at)
  this.grasp.drop?.view(this)
  if(holding&&this.grasp.pick){
   const p=this.grasp.pick
   const follow=this.grasp.bend||0
   const axis=V(0,1,0),target=V(p.x,p.y,p.z)
   const eye=V(.135,.526,-.205).applyAxisAngle(axis,root.rotation.y).add(target)
   cam.position.lerp(eye,follow)
   const aim=V(.129,.078,.118).applyAxisAngle(axis,root.rotation.y).add(target).sub(cam.position).normalize()
   at.set(0,0,-1).applyQuaternion(cam.quaternion).lerp(aim,.947*follow)
   cam.lookAt(at.add(cam.position))
  }
  if(holding&&this.grasp.lift){
   const close=this.grasp.lift
   cam.position.x-=dx*.136*close
   cam.position.z-=dz*.136*close
   cam.position.y+=.102*close
  }
  this.auto?.settle(dt)
  if(this.trial?.active)this.showMarkers(this.trial.target,this.weather.climate.age,atmosphere.wind)
  if(this.cycleTrial?.active)this.showCourse(this.cycleTrial,this.snow,clock)
 }
}
