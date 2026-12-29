import {rainWindow} from './rain-window.js'
import {roomLights} from './room-light.js'
import {byId} from './cast-list.js'
import {garland} from './post-rail.js'
import {farmOnly} from './black-envelope.js'
import {Pavements} from './pavements.js'
import {inFarm,workSpot} from './solis-work.js'
import {countryside} from './countryside.js'
import {yamac} from './yamac.js'
import {inMall,inSupermarket,levelAt,floors,floorHeight,department} from './retail.js'
import {promenadePost} from './lamp-fittings.js'
import {reflectingWall} from './facade-light.js'
import {StadiumGrounds,arenaLights} from './stadium-grounds.js'
import {sheltered} from './ground-plan.js'
import {streetContacts} from './street-contacts.js'
import {fixedLamp,eveningLights} from './street-lights.js'
import {aimSun,renderer} from './engine.js'
import {starterInterior} from './starter-house.js'
import {promenade} from './quay-stone.js'
import {recline} from './sun-rest.js'
import {BeachField} from './beach-field.js'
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
import {WalkingFloors,alignFloor} from './soles.js'
import {jumpAt,jumpDuration} from './stride.js'
import {walkerMotion,groundStep,passPeople,pedestrian,personPosition} from './pedestrians.js'
import {footballer} from './squad.js'
import {roleSlot} from './formations.js'
import {sound} from './audio.js'
import {townVisibility} from './visibility.js'
import {gymGlass} from './gym-glass.js'
import {venue} from './venue-light.js'
import {fitOut,entrance} from './shop-rooms.js'
import {Weather} from './weather.js'
import {T,scene,cam,group,box,ell,cyl,beam,blob,mat,poster,floor,glow,batch,human,light,V,PI,ease,arc,hypot,min,max,sin,cos,abs,random} from './engine.js'
import {catalog,colors,clamp,contacts,clubs} from './data.js'
import {bounds} from './career.js'
import {plant,furniture} from './props.js'
import {issueCard} from './club-access.js'
import {pass} from './club-gate.js'
import {idleResident,sitBySea} from './friend-life.js'
import {counterGreeting} from './daylife.js'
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
import {vehicleAt} from './transport.js'
import {Routines} from './routines.js'
import {dutyPosts} from './civic-staff.js'
import {vineParking} from './vine-parking.js'
import {services} from './service-buildings.js'
import {inPolice,inHospital,civicDistrict} from './civic-sites.js'
import {Streets} from './streets.js'
import {PlayerCar} from './player-car.js'
import {roadside,roadsideStaff,inMarket,inGarage} from './roadside.js'
import {coastFrontage} from './coast-frontage.js'
import {coastGardens} from './coast-gardens.js'
import {tables} from './cafe-layout.js'
import {Coffee,wasteBins} from './coffee.js'
import {Grasp} from './grasp.js'
import {rainGear,carryUmbrella,pedestrianGear} from './umbrella.js'
import {coffeeHouse,apartmentDetails} from './architecture.js'
import {walkGarden,walkwayLamps} from './promenade.js'
import {indoors} from './shops.js'
import {clad} from './house-fabric.js'
import {localCasting} from './residents.js'
import {limits} from './lots.js'
import {Town} from './town.js'
export const sites=[['home','Bahçeli ev',-28,0],['gym','Spor salonu',-14,-33],['cafe','Café Mira',0,0],['store','Mobilya',14,-33],['gallery','Lumen · Fotoğraf galerisi',28,0]]
const inside=(x,z)=>sites.find(s=>abs(s[2]-x)<7&&z<s[3]&&z>s[3]-7.6)
export const visits=[[-4,20,.4],[4.15,23,PI],[25,2,.37],[29.9,-3.8,0],[3,-2.55,-1.6],[-16.2,-36.5,0]]
export const plans=[
 {name:'Sahil bankı',x:4,z:21,spots:['bench']},
 {name:'Café Mira · Kasa',x:.38,z:-4.04,spots:['cafe']},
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
const wood='#905737',cream='#f4e5d1',glass=()=>glassPane({color:'#40788a',transparent:true,opacity:.25,metalness:.67,roughness:.088,envMapIntensity:2.5,depthWrite:false})
export class World{
 // Rebuilding for the editor remains synchronous. On a new street visit,
 // let the browser paint the arrival card between districts.
 static async town(c,progress,arriving=false){
  const w=new World(c,false,true,arriving)
  for(const step of w.populate())await progress(step)
  return w
 }
 constructor(c,editing=false,defer=false,arriving=false){
  moveShops(c)
  settleIn(c)
  if(c.clubCard===undefined)c.clubCard=issueCard(c)
  scene.userData.arriving=true
  this.farmStay=farmOnly(c)
  this.atGround=c.place==='arena'&&!this.farmStay
  this.arriving=arriving
  this.c=c;this.editing=editing;this.home=c.place==='home';this.static=group();c.positions??={}
  this.walls=[];this.hot=[];this.walkers=[];this.items=[];this.yaw=c.yaw||0;this.pitch=this.home?.142:this.atGround?-.077:.079
  this.door=[];this.sun=light(this.home);this.weather=new Weather(c,this.home)
  this.sky=new T.Color(0xb3d4e0);scene.background=this.sky
  scene.fog=new T.FogExp2(0xc8d7dd,this.home?.004:.0088)
  this.floors=new WalkingFloors()
  if(!defer)for(const _ of this.populate()){}
 }
 *populate(){
  const {editing,c}=this
  if(this.home)this.apartment()
  else{
   scene.userData.walkingFloors=this.floors
   if(this.atGround){
    scene.userData.arena=true
    yield 'arena'
    this.grounds=new StadiumGrounds(this)
   }else yield* this.block()
   delete scene.userData.walkingFloors
  }
  if(!this.home&&!this.farmStay)yield 'travel'
  if(!editing&&!this.farmStay&&!this.atGround)this.updateFrame=photoFrame(this)
  if(!editing&&this.home){
   if(c.mavi?.lamps.length)this.sconce=hallHook(this)
   if(c.farm?.letters||c.mavi?.signs)this.mailRail=garland(this,this.sconce||hallMount(this))
  }
  batch(this.static)
  const player=footballer(c.club,roleSlot(c.role),c)
  this.player=human(scene,{street:true,hero:true,appearance:c.appearance,age:c.age,identity:player.id,skin:c.skin,hair:c.hair,height:player.height,mass:player.mass,shirt:clubs[c.club][2],trim:clubs[c.club][3],club:clubs[c.club][1],pattern:c.club,name:c.name.split(' ').at(-1).toUpperCase(),num:c.num})
  this.player.root.rotation.y=PI-this.yaw
  if(this.access)this.card=pass(this.player.hand,c)
  this.grasp=new Grasp(this.player)
  if(!this.farmStay&&!this.atGround)this.coffee=new Coffee(this)
  this.jump=0
  this.gear=equipment(this.player.root)
  this.clock=0;this.ready=false
  this.swimming=new Swimming(this)
  if(!this.home&&!this.farmStay&&!this.atGround){
   this.trial=new SeaTrial()
   this.bicycle=new Bicycle(this)
   this.cycleTrial=new CycleTrial()
  }
  if(this.atGround||this.home||this.swimming.active){c.riding=false;c.driving=false}
  if(c.outing&&!this.home&&!this.atGround)this.follow(c.outing.i)
  if(!this.home){
   if(this.farmStay){
    this.farmNav=new Pavements(this.walls)
    this.paths=this.farmNav.paths
   }else if(!this.atGround){
    this.auto=new PlayerCar(this)
    this.routines=new Routines(this)
    this.beachBall=new BeachField(this)
    scene.onBeforeRender=townVisibility(this,sites,quality)
   }
   scene.userData.evening=eveningLights(scene,renderer,quality,this.atGround?arenaLights:undefined)
  }else{
   this.lighting=roomLights(scene,renderer,quality,this)
   if(!editing)scene.userData.window=rainWindow(scene,this)
  }
  this.update(.001,{},0)
 }
 returnOutside(clock){
  // The last frame of the door animation leaves the avatar in the hall.
  if(this.homeDoor){
   const {hinge,hall,lever}=this.homeDoor
   hinge.rotation.y=0;lever.rotation.z=0;hall.visible=false
  }
  this.yaw=this.c.yaw;this.pitch=.079
  this.player.root.rotation.y=PI-this.yaw
  this.ready=this.pov=false
  this.pace=this.jump=0
  this.stepState=this.lastGround=null
  this.weather.climate.reset(this.c)
  this.routines.time=0
  this.update(.001,{},clock)
 }
 wall(x,z,w,d,tall=true){
  this.walls.push([x,z,w/2,d/2,tall])
 }
 hotSpot(x,z,id,name,r=1.6){this.hot.push({x,z,id,name,r})}
 resident(i,key=null){
  return human(scene,{serial:this.walkers.length,...localCasting(i,key),shirt:['#1f5062','#974937','#161a23','#242934','#cbbe9a','#573641'][i%6],hair:[0,3,2,1,0,2][i%6],skin:[1,0,3,1,0,1][i%6],street:true,longHair:i===1||i===4,trim:i===4?'#946e53':'#c2c5cf'})
 }
 npc(x,z,i,angle=0,key=null){
  const interact=key===null,q=this.resident(i,key),coach=interact&&i===5
  q.root.position.set(x,0,z);q.root.rotation.y=angle
  const id=localCasting(i,key).identity
  const o={q,x,z,i,id,key,friend:interact,coach}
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
  this.routines?.accompany(o)
  this.c.positions[i]=[o.x,o.z,o.q.root.rotation.y]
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
   delete this.c.positions[o.i]
   this.routines?.release(o)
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
  apartmentDetails(p,c,this.editing,this)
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
  if(this.bulb&&index===this.c.home.findIndex(r=>r[0]==='light'))this.lighting.move(x,z)
 }
 *block(){
  if(this.farmStay){
   // Keep the same farm, family, snow, fences and working cameras. The
   // closed road no longer needs a simulated city behind the tree line.
   yield 'country'
   this.staff=[]
   this.snow=new Snow()
   this.streetLight=new T.PointLight(0xffbe74,0,10.8)
   this.doorLight=new T.PointLight(0xffb45e,0,6.8)
   this.shopLight=new T.PointLight(0xffd19d,0,7.5)
   scene.add(this.streetLight,this.doorLight,this.shopLight)
   this.country=countryside(this)
   return
  }
  yield 'shore'
  const p=this.static
  floor(p,128,48,0,-.028,-96.3,finish('stone','#ede4d6',29,11))
  floor(p,160,87.8,0,-.028,-28.4,finish('stone','#ede4d6',36,20))
  promenade(p)
  beach(this)
  this.snow=new Snow()
  if(quality)scene.userData.contacts=streetContacts(scene)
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
  yield 'streets'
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
  const posts=group(p)
  for(let i=-7;i<=7;i++){
   const x=i*9+4
   if(onBeach(x,18))continue
   if(i%2===0&&abs(x)<36){
    for(const z of [5.55,16]){
     const side=z<10?1:-1,lit=z+side*1.089
     promenadePost(posts,x,z,side)
     if(z<10)scene.userData.contacts?.base(x,z,.195)
     fixedLamp(scene,x,4.014,lit,10.71,8.72,{cone:.72})
     floor(p,9.84,9.84,x,.014,lit,this.pools)
     this.wall(x,z,.18,.18)
    }
   }
   if(abs(x)>2){
    walkGarden(this,p,x,i)
   }
  }
  batch(posts)
  walkwayLamps(this,p)
  for(let i=-2;i<=2;i++){
    const start=this.walls.length,h=this.hot.length,z=sites[i+2][3]
    const block=group(p,0,0,z)
    this.shop(i,block)
    batch(block)
    if(i===-1)scene.userData.gymGlass=gymGlass(scene,this,block)
    for(const w of this.walls.slice(start))w[1]+=z
    for(const spot of this.hot.slice(h))spot.z+=z
    if(i!==-2)this.wall(i*14,z-8.22,14,1.65)
  }
  for(const {decor} of this.shopInteriors)combineInterior(decor)
  yield 'town'
  this.town=new Town(this)
  yield 'locals'
  coastFrontage(this)
  this.services=services(this)
  this.vine=vineParking(this)
  coastGardens(this)
  visits.forEach((v,i)=>{
    const saved=this.c.outing?.i===i&&this.c.positions[i]
    const [x,z,a]=saved||v
    this.npc(x,z,i,a)
    if(saved){
     this.walkers.at(-1).workplace={x:v[0],z:v[1],yaw:v[2]}
     this.walls.pop()
    }
  })
  this.npc(.96,-5.82,3,-.22,'barista')
  this.barista=this.walkers.at(-1)
  this.barista.staff={angle:-.22}
  for(let i=0;i<8;i++){
    this.npc(i*8-28,i%2?15.12:3.39,i%6,0,'walk'+i)
    this.walkers.at(-1).dir=i%3?1:-1
  }
  roadsideStaff(this)
  clubStaff(this)
  this.yamac=yamac(this)
  yield 'country'
  this.country=countryside(this)
  yield 'harbour'
  this.wharf=wharf(this)
  dutyPosts(this)
  this.streets.services()
 }
 shop(i,p){
  const x=i*14
  const id=sites[i+2]?.[0]
  const accent=['#243d41','#232728','#173c37','#644933','#122642'][i+2]||'#434442'
  if(id==='home'){
   // The house and its path are built with the rest of the cottages.
   if(!this.c.starter)this.hotSpot(x,.4,'enter','Evine gir',1.91)
   return
  }
  venue(p,id,x,sites[i+2][3])
  reflectingWall(scene,x,sites[i+2][3]-4.5,14,9,4.125,id==='gallery'?'#aec4ca':id==='store'?'#ebc18a':'#d79369')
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
   id==='gallery'?finish('ceramic','#b8aa96',3,2):finish('floor','#ebd2b4',4,2))
  clad(p,13.96,.91,.48,x,3.45,.02,panel)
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
   for(const {x,z} of tables)this.wall(x,z,2.06,1.03,false)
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
   this.hotSpot(x,-2.9,'store','Mobilyaları incele',3.28)
   for(const row of [['sofa',x-3,-2.62,1,2],['bed',x+3.98,-5.79,0,3],['book',x,-7,0,2],['tv',x-4,-6,0,1],['light',x+5.8,-1,0,2]]){
    furniture(decor,row,this.c);this.wall(...bounds(row),false)
    const [type,u,v]=row
    this.hotSpot(u,v,'store',catalog[type][0]+' · Kataloğa bak',type==='bed'?2.73:2.13)
    this.hot.at(-1).product=type
   }
  }else{
   this.hotSpot(x,-4.27,'gallery','Lumen · Fotoğraf sergisini gez',3.2)
  }
 }
 location(){
  if(this.grounds)return this.grounds.location()
  const c=this.c
  if(this.home)return 'Evim'
  const facility=civicDistrict(c.x,c.z)
  if(facility)return facility
  if(inMarket(c.x,c.z))return 'Bay 27 · Market'
  if(c.swim)return c.swim==='sea'?'Azure · Yüzme':'Cedar · Havuz'
  if(hypot(c.x-landing.x,c.z-landing.z)<4.85)return 'Aster İskelesi'
  if(hypot(c.x-rod.x-1.19,c.z-rod.z)<4.22)return 'Rıhtım · Carlo Marino'
  if(hypot(c.x-table.x,c.z-table.z)<3.1)return 'Rıhtım · Sofra'
  if(c.x>166)return this.country.name(c)
  if(c.x>62){
   if(inMall(c.x,c.z))return 'Altis AVM · '+(levelAt(c)+1)+'. kat · '+floors[levelAt(c)]
   if(inSupermarket(c.x,c.z))return 'Panora Süpermarket'
   if(c.z< -98)return 'Altis · Willow Parkı'
   if(c.z< -71)return 'Altis · Alışveriş meydanı'
   if(c.z< -37)return 'Altis · Büyük otopark'
   if(c.z>13.4)return 'Laguna Kordonu'
   if(c.z< -20)return 'Altis Caddesi'
   if(c.z<5&&c.x>117&&c.x<146)return 'Olive Parkı'
   if(c.z<5&&c.x>=72&&c.x<114)return c.x<94?'Bay 27 · Benzinlik':'Apex Auto · Servis'
   return 'Laguna Yolu'
  }
  if(onBeach(c.x,c.z))return beachDepth(c.x,c.z)>.05?'Aster Plajı · Sığ su':'Aster Plajı'
  if(this.access?.near(c))return 'Aster AC · Güvenlik'
  if(c.x< -62)return this.court.location(c.x,c.z)
  if(abs(c.x+28)<6.76&&c.z>=0&&c.z<2.91)return 'Riviera 27 · Bahçe'
  const merchant=indoors(c.x,c.z)
  if(merchant){
   if(merchant.id==='books'&&c.x>17.78&&c.z> -2.72)return 'Orbit · Okuma köşesi'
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
   if(building[0]==='cafe'&&abs(dx)>3.71&&dz< -4.07)return 'Mira · Loca'
   return building[1]
  }
  if(c.z<0||abs(c.x)>38&&c.z<10)return this.town.area(c.x,c.z)
  return c.z>=14?'Sahil yolu':'Aster Caddesi'
 }
 // Use the same room boundaries as purchases. A street conversation must
 // not start through a shop window or pick a speaker on a different floor.
 speaker(id){
  if(this.grounds)return this.grounds.crowd.speaker(id)
  const {c}=this
  if(c.driving||c.riding||c.swim||this.auto?.manual||this.auto?.busy||this.recovery||this.jump||this.pose==='sit')return
  let nearest,score=Infinity
  const consider=o=>{
   const pos=personPosition(o)
   const dx=pos.x-c.x,dz=pos.z-c.z,d=hypot(dx,dz)
   if(d>(o.staff||o.key?2.8:2.22))return
   const person=o.q.identity?.seed??o.id
   if(!byId.has(person)||id!=null&&person!==id||o.closed||o.aboard||o.serving||o.jump>0)return
   if(!this.home&&!o.onField){
    if(inPolice(c.x,c.z)!==inPolice(o.x,o.z)||inHospital(c.x,c.z)!==inHospital(o.x,o.z))return
    if(inside(c.x,c.z)!==inside(o.x,o.z)||indoors(c.x,c.z)!==indoors(o.x,o.z))return
    if(inMarket(o.x,o.z)!==inMarket(c.x,c.z)||inMall(o.x,o.z)!==inMall(c.x,c.z)||
      inSupermarket(o.x,o.z)!==inSupermarket(c.x,c.z))return
    if(this.country?.inside(o.x,o.z)!==this.country?.inside(c.x,c.z))return
   }
   const facing=(dx*sin(this.yaw)-dz*cos(this.yaw))/(d+.01)
   if(id==null&&d>1.48&&facing<-.35)return
   const distance=d-.87*facing
   if(distance<score){score=distance;nearest=o}
  }
  for(const o of this.walkers)consider(o)
  const squad=this.court?.squad
  if(squad?.root.visible&&squad.coach&&this.court.root.visible){
   for(const q of [squad.coach,...squad.players]){
    if(!q.root.visible)continue
    const {x,z}=q.root.getWorldPosition(V())
    consider({q,x,z,onField:true})
   }
  }
  return nearest
 }
 spot(){
  if(this.grounds)return this.grounds.spot()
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
   if(s.present&&!s.present())continue
   const dx=s.x-this.c.x,dz=s.z-this.c.z
   if(dx*dx+dz*dz>=s.r*s.r||s.id==='cashier'&&!inMarket(this.c.x,this.c.z))continue
   if(dx*sin(this.yaw)-dz*cos(this.yaw)>.48*hypot(dx,dz))return s
   staff=s
  }
  const farm=farmOnly(this.c)
  const extra=!farm&&(this.auto?.spot()||staff||this.coffee.spot())
  if(extra)return extra
  const c=this.c
  if(this.access?.near(c)&&!this.access.grant)return {id:'reader',name:'Hector Rivas · Güvenlik'}
  let best=null,score=1e3
  for(const s of this.hot){
   if(farm&&!workSpot(s.id))continue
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
  if(farm)return best
  return best||this.trial?.spot(c)||this.court?.pitchSpot(c)||vehicleAt(this)
 }
 can(x,z){
  if(this.grounds)return this.grounds.can(x,z)
  if(farmOnly(this.c)&&!inFarm(x,z))return false
  if(this.swimming?.active)return this.swimming.contains(x,z)
  if(!this.home&&onBeach(x,z)){
   if(this.beachBall?.blocks(x,z))return false
   if(z>25.53&&(x< -56.85||x> -28.15))return false
   if((this.c.hand!=null||this.c.riding||this.companion)&&beachDepth(x,z)>.17)return false
   return !this.paths.hits(x,z)
  }
  if(this.home?(abs(x)>6.68||abs(z)>4.64):
    (x< -limits.west||x>limits.east||z< -limits.north||z>limits.south||x< -62&&(z>1||z< -117.5)))return false
  if(this.access&&!this.access.can(this.c,x,z))return false
  if(this.c.mallFloor&&levelAt(this.c)&&!inMall(x,z))return false
  if(this.c.riding&&(inHospital(x,z)||inPolice(x,z)||this.country?.inside(x,z)||inMall(x,z)||inSupermarket(x,z)))return false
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
  const office=inHospital(c.x,c.z)||inPolice(c.x,c.z)
  const indoor=this.atGround?sheltered(c.x,c.z):office||farmhouse||mall||inSupermarket(c.x,c.z)||club||inside(c.x,c.z)||indoors(c.x,c.z)||inMarket(c.x,c.z)||inGarage(c.x,c.z)
  this.indoors=!!indoor
  const atmosphere=this.weather.update(this.recovery?.sky||this.pastime?.sky||c,dt,this.sun,!!indoor)
  this.snow?.start(c,this.weather.climate,atmosphere,dt)
  const snow=this.atGround||swim||office||farmhouse||club||this.home||mall||inSupermarket(c.x,c.z)?0:this.snow.depth(c.x,c.z)
  // Probe just ahead of the front tyre, not on the groove it just carved.
  const soft=!swim&&this.sand&&snow<=.008&&sandy(c.x,c.z)
  const surface=soft?this.sand:snow>.008?this.snow:null
  const grip=cycling?surface?.grip(c.x+.74*sin(root.rotation.y),c.z+.74*cos(root.rotation.y)):surface?.grip(c.x,c.z)
  const loose=grip?.loose||0
  this.lighting?.update(atmosphere)
  this.stationView?.(c.date,atmosphere)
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
  const handlebar=cycling&&this.pov
  if(handlebar)this.yaw+=sx*dt*2.03
  const dist=handlebar?Math.max(0,sz):hypot(sx,sz),sprint=(keys.ShiftLeft||keys.ShiftRight)&&c.energy>8
  const x0=c.x,z0=c.z
  const depth=beachDepth(c.x,c.z)
  const target=swim?(sprint?2.16:1.17):cycling?(sprint?9.4:5.85):(sprint?5.16:1.68)/(1+depth*1.87)
  const resistance=!grip?1:cycling?grip.bike:sprint?grip.run:grip.walk
  const braking=cycling&&(keys.Space||handlebar&&sz<0)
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
   const targetHeading=handlebar?this.yaw:dist?this.yaw+Math.atan2(sx,sz):PI-root.rotation.y
   const prior=root.rotation.y
   const steering=cycling?6-2.1*(grip?.slick||0):swim?8:13
   root.rotation.y+=arc(root.rotation.y,PI-targetHeading)*min(1,dt*steering)
   if(cycling&&!this.bicycle.clear(c.x,c.z,root.rotation.y)&&this.bicycle.clear(c.x,c.z,prior))root.rotation.y=prior
   let heading=cycling||swim?PI-root.rotation.y:targetHeading
   if(cycling&&grip){
    const last=this.travelAngle??heading
    const change=arc(last,heading)
    heading=last+change*(1-Math.exp(-dt*9*grip.brake))
    this.travelAngle=heading
   }else this.travelAngle=null
   const u=c.x+sin(heading)*speed*dt,v=c.z-cos(heading)*speed*dt
   if(cycling){
    const clear=this.bicycle.clear(c.x,c.z,root.rotation.y)
    if(this.can(u,v)&&(!clear||this.bicycle.clear(u,v,root.rotation.y))&&this.bicycle.room(u,v,root.rotation.y)){
     c.x=u;c.z=v
    }
   }else{
    if(this.can(u,c.z))c.x=u
    if(this.can(c.x,v))c.z=v
   }
  }
  if(handlebar&&speed<=.015){
   const next=root.rotation.y+arc(root.rotation.y,PI-this.yaw)*min(1,dt*5)
   if(this.bicycle.clear(c.x,c.z,next))root.rotation.y=next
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
  this.bicycle?.update(actual*dt,requested>0,braking,dt)
  const session=this.pastime,photo=session?.type==='sandPhoto'
  const playingSand=photo||session?.type==='sandBall'&&session.game.hero
  const shirt=playingSand?'sand'+(photo?session.round.side:session.side):swim||this.pastime?.type==='break'||this.station&&this.station.set.kind!=='study'?'kit':this.fitting?.id||wearing(c)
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
   this.showMarkers??=markers(this.harbour.surface)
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
  this.grasp.view(holding||handlebar||steering||this.station?.set.kind==='study'||this.pastime?.phase==='landed'||this.pastime?.arms)
  if(holding)root.rotation.y=PI-this.yaw
  this.grasp.approach(this,dt)
  if(avatar.motion){
   if(!swim&&!cycling&&!c.driving){
    const ground=this.home||onBeach(c.x,c.z)?0:this.floors.height(c.x,c.z)
    alignFloor(avatar,ground,.025,dt)
    avatar.shade.position.y-=up
   }
   avatar.motion.effort=this.stepState?.effort||0
   const set=this.station?.set
   avatar.motion.load=set?.kind==='bike'?set.rpm/105:set?.kind==='lift'?.19+.66*set.effort:set?.kind==='stretch'?.25*set.effort:0
   avatar.motion.brake=this.stepState?.brake||0
   avatar.motion.bank=this.stepState?.bank||0
  }
  const step=!playingSand&&avatar.animate(dt,manual?abs(this.auto.drive.speed):this.recovery?.stride??actual,0,manual?'push':swim?'swim':cycling?'ride':jump?'jump':this.pose,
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
  if(cycling)this.bicycle.view.ride(this)
  if(this.umbrella)carryUmbrella(this,atmosphere,dt,actual)
  this.herbs?.update()
  this.sconce?.show(clock,dt,lightness)
  this.mailRail?.refresh(clock)
  this.cat?.(clock,dt,c)
  this.town?.update(dt,clock,c,lightness)
  this.marketBoard?.(c)
  this.serviceTools?.(c)
  if(this.onSwing&&this.pose==='sit'){
   // Move with the seat around its overhead pivot without changing the save position.
   const a=this.town.swing.rotation.x
   root.position.z-=1.776*sin(a)
   root.position.y+=1.776*(1-cos(a))
  }
  this.country?.family(c,dt,atmosphere)
  this.routines?.update(dt,atmosphere)
  this.grounds?.update(dt,clock,lightness)
  this.beachBall?.update(dt,atmosphere)
  const deck=this.harbour?.ride&&!this.harbour.ride.boarding
  for(const o of this.walkers){
   if(o.ballPlaying||o.onPlaza)continue
   if(o.aboard){
    if(o.task)o.task.root.visible=false
    // An off-camera pedestrian may still have an open umbrella when the
    // same rig is moved to the ferry bench, even on a later clear day.
    if(o.umbrella?.visible)pedestrianGear(this,o,atmosphere,0,0)
    continue
   }
   const drift=this.snow?.active?this.snow.depth(o.x,o.z):0
   const stroll=1.14*(1-1.46*drift)
   if(o.dir&&!o.chatting&&!o.commuting&&!o.closed&&!o.resting){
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
   const far=o.closed||d2>(o.friend?900:529)||deck&&(o.x-cam.position.x)**2+(o.z-cam.position.z)**2>900*this.pastime.zoom**2
   o.q.root.visible=!far
   if(far&&this.companion!==o){
    if(o.staff&&o.customerNear&&!o.chatting&&!o.serving){
     o.customerNear=false
     if(o.pose==='talk')o.pose=''
    }
    continue
   }
   if(o.staff&&!o.serving&&!o.chatting&&!o.commuting){
    const nearby=o.guard?d2<72&&!!(this.access.open||this.access.lobby):d2<6.25&&!c.driving&&!c.riding
    const greeting=counterGreeting(o,nearby,dt,c.date)
    const face=greeting?Math.atan2(c.x-o.x,c.z-o.z):o.staff.angle
    o.q.root.rotation.y+=arc(o.q.root.rotation.y,face)*min(1,dt*5)
    o.pose=greeting?'talk':''
   }
   // Simulation and root motion stay at the game tick. Only the skeleton
   // mixer for distant background characters runs at a lower rate.
   o.elapsed=(o.elapsed||0)+dt
   if(this.companion!==o&&d2>144&&o.elapsed<(d2>324?1/18:1/28))continue
   const stride=o.chatting?0:this.companion===o&&!this.pastime?.duo?this.walkTogether(dt):o.pace||0
   if(o.q.motion){
    const angle=o.q.root.rotation.y
    const look=(c.x-o.x)*cos(angle)-(c.z-o.z)*sin(angle)
    const ahead=(c.x-o.x)*sin(angle)+(c.z-o.z)*cos(angle)
    const passing=!o.friend&&!o.staff&&!o.pose&&stride>.15
    const seen=d2<8.41&&!o.serving&&(!passing||ahead>-.18)
    o.q.motion.glance=seen?clamp(look*.14,-.118,.118):null
    o.q.motion.notice=passing&&seen?clamp(Math.atan2(look,max(.32,ahead))*.42,-.43,.43)*min(1,(8.41-d2)*.32):0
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
   if(o.q.motion&&!o.serving){
    const platform=o.staff&&o.q.root.position.y>.08&&!inMall(o.x,o.z)
    const ground=platform?0:onBeach(o.x,o.z)?this.sand.height(o.x,o.z):this.floors.height(o.x,o.z)
    alignFloor(o.q,ground,0,o.elapsed)
    if(hop)o.q.shade.position.y-=hop.height
   }
   if(o.bench)sitBySea(this,o,o.elapsed)
   const foot=o.q.animate(o.elapsed,stride,0,hop?'jump':o.pose||'',clock+o.i,hop,drift*4)
   if(!this.home&&(o.friend||o.interlude||o.task))idleResident(this,o,d2,o.elapsed,atmosphere)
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
  scene.userData.evening?.update(lightness,this.sun)
  if(this.farmStay){
   this.streetLight.intensity=this.doorLight.intensity=this.shopLight.intensity=0
  }else if(this.streetLight){
   this.pools.opacity=.106*warm
   const px=4+18*clamp(Math.round((c.x-4)/18),-2,1),pz=c.z<10.775?6.639:14.911
   this.streetLight.position.set(px,3.91,pz)
   const reach=clamp(1-(px-c.x)**2/81,0,1)*clamp(1-(pz-c.z)**2/54,0,1)
   this.streetLight.intensity=warm*12.7*reach
   this.doorLight.position.set(0,2.5,1.51)
   this.doorLight.color.set(0xffb45e);this.streetLight.color.set(0xffbe74)
   this.doorLight.intensity=2.5+warm*12.5
  }
  if(this.shopLight&&!this.farmStay){
   this.pulsePanel()
   this.formFilm(clock)
   this.coffeeWall()
   this.shopLight.color.set(0xffd19d)
   for(const {decor,x,z} of this.shopInteriors)decor.visible=c.z>z-9&&(c.x-x)**2+(c.z-z)**2<35*35
   const shop=inside(c.x,c.z),stall=indoors(c.x,c.z)
   this.shopLight.position.set(shop?.[2]??0,2.73,(shop?.[3]??0)-4.95)
   this.shopLight.intensity=shop&&shop[0]!=='cafe'?7.65:4.5
   if(shop?.[0]==='gym')this.shopLight.color.set(0xe7faff)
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
    this.shopLight.color.set(market?0xfff1da:0xe1f3ff)
    this.shopLight.position.set(bay?105:82,bay?3.82:market?2.869:3.719,bay?-10.2:market?-15.18:-2.25)
    this.shopLight.intensity=(bay?28:market?16:13)*(1+.351*warm)
   }
  }
  if(piece&&!this.lantern)this.lantern=nightWalk(this)
  this.lantern?.update(piece,dt,actual,lightness,elevation)
  if(crate&&!this.carryCase)this.carryCase=caseGrip(this)
  this.carryCase?.(crate,dt,actual)
  this.court?.view(c,lightness)
  this.services?.(c,warm)
  this.vine?.update(c)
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
  if(handlebar){
   this.ready=false
   root.visible=true
   this.bicycle.view.view(this,cam)
   if(this.cycleTrial?.active)this.showCourse(this.cycleTrial,this.snow,clock)
   return
  }
  if(this.editing)return
  if(this.pastime)return this.pastime.view(this,dt)
  if(this.recovery)return recoveryView(this)
  if(this.lounge&&this.pose==='sit')return recline(this,dt)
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
