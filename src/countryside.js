import {T,quality,group,box,cyl,ell,floor,finish,batch,random,scene,human} from './engine.js'
import {solisRounds} from './solis-rounds.js'
import {millTrack} from './mill-track.js'
import {stoneMill} from './stone-mill.js'
import {mill,reserve} from './valley-layout.js'
import {visitorCourt} from './visitor-court.js'
import {servili} from './servili.js'
import {tree,shrub,Leaves} from './foliage.js'
import {farmMeadow} from './meadow.js'
import {onBank,valleyBanks} from './valley-banks.js'
import {valleyPlants} from './valley-plants.js'
import {valleyStream} from './valley-stream.js'
import {aqueduct} from './aqueduct.js'
import {lavenderField} from './valley-lavender.js'
import {valleySoil} from './valley-ground.js'
import {farmSoil,soilMaterial} from './farm-soil.js'
import {farmhouse} from './farmhouse.js'
import {orchard,windbreak} from './farm-orchard.js'
import {courtLights} from './farm-lights.js'
import {farmGate} from './farm-gate.js'
import {stall} from './farm-stall.js'
import {farmyard} from './farmyard.js'
import {countryRoad} from './country-road.js'
import {tractor} from './tractor.js'
import {family,familyCast,nightAtFarm,corners,feeders} from './farm-life.js'
import {pressStand} from './sun-counter.js'
import {makeVines} from './sun-garden.js'
import {feedingRig} from './farm-tools.js'

const ink='#19323b'

function fields(w,parent){
 const p=group(parent),veg=group(p),foliage=new Leaves(),fruit=[]
 const soil=finish('loam','#cb977b',.687,10.75)
 // Raised tomato and pepper beds, tied stakes and drip lines with open paths between.
 const leaf=new T.Color('#678d3a'),post=finish('timber','#ad8955')
 for(let j=0;j<9;j++){
  const x=466.4+j*3.74
  box(p,1.53,.185,24,x,.062,-82,soil)
  w.wall(x,-82,1.54,24,false)
  for(const s of [-1,1])box(p,.096,.246,24,x+s*.793,.118,-82,post)
  box(p,.045,.049,23.74,x-.47,.184,-82,ink)
  for(let i=0;i<25;i++){
   const z=-70.86-i*.935,seed=j*27+i
   const h=.74+random(seed)*.46
   if(i%3===0)box(p,.051,1.54,.051,x,.824,z,post)
   if(!i)for(const y of [.58,.97])box(p,.02,.02,22.59,x,y,-82,ink)
   const a=x+.21*Math.sin(seed)
   cyl(p,.019,.028,h,a,.16+.5*h,z,'#59742c',5)
   for(let k=0;k<3;k++){
    const b=seed+k*2.12,u=Math.sin(b),v=Math.cos(b),y=.43+k*h*.26
    foliage.bush(a+.18*u,y,z+.19*v,.39,.336,7,seed+k)
    foliage.blade({x:a,y,z},{x:u*.57,y:.14,z:v*.57},.078,.108,leaf)
    ell(veg,.09,j%2?.14:.085,.083,a+.31*u,y+.038,z+.33*v,j%2?'#a6bd39':k===1?'#ef6338':'#cd3923',6)
   }
  }
 }
 foliage.finish(p,false)
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  const x=465+i*6.09,z=-105.8-7.33*j
  const plant=tree(p,x,z,.83+.13*random(x+z),'lemon')
  w.wall(x,z,.53,.53)
  fruit.push(plant.getObjectByName('lemons'))
 }
 for(const x of corners.harvestVeg)w.hotSpot(x,-82,'harvestVeg','Domates ve biber topla',3.2)
 for(const x of corners.harvestLemon)w.hotSpot(x,-103.66,'harvestLemon','Limon topla',3.73)
 const watering=orchard(w,p)
 batch(p);batch(veg)
 return c=>{
  const d=(c.x-478)**2+(c.z+95)**2
  p.visible=d<104**2
  watering(d)
  veg.visible=d<49**2
  const ripe=d<49**2
  for(const f of fruit)f.visible=ripe
 }
}

function residents(w){
 const folk=family.map(({name},i)=>{
  const o={q:human(scene,familyCast(i)),i,id:731+i,x:0,z:0,friend:false,staff:{angle:0}}
  w.walkers.push(o)
  w.hotSpot(0,0,'family:'+i,name+' ile konuş',1.97)
  o.spot=w.hot.at(-1)
  return o
 })
 if(w.farmStay)return solisRounds(w,folk)
 let atHome
 return c=>{
  const home=nightAtFarm(c)
  if(home===atHome)return
  atHome=home
  folk.forEach((o,i)=>{
   const [x,z]=home?family[i].home:family[i].out
   o.x=o.spot.x=x;o.z=o.spot.z=z
   o.q.root.position.set(x,0,z)
   o.q.root.rotation.y=o.staff.angle=home?[1.6,-.45,-1.32][i]:[0,-1.27,1.51][i]
  })
 }
}

export function countryside(w){
 const root=group(scene),valley=group(w.static),cem=group(w.static),farm=group(root)
 root.userData.landscape=true
 // This rectangle is hillside above the headland, outside the playable strip.
 w.wall(336,-3,340,58)
 const land=valleySoil(quality)
 floor(root,217,119,271.5,-.026,-88.5,soilMaterial(land,finish('lawn','#bdc581',57,30.852)))
 // Extend below the ridge, beyond the mapped orchard soil and the snow line.
 floor(root,149,15,447.5,-.079,-142,finish('highland','#a6b071',21,2.12))
 const ground=farmSoil(root),meadow=farmMeadow(farm,ground)
 const road=countryRoad(w,root),perimeter=windbreak(farm)
 const beds=servili(w,cem);visitorCourt(w,cem)
 const rotor=stoneMill(w,valley)
 millTrack(w,valley)
 valleyBanks(w,valley)
 aqueduct(valley);valleyStream(valley);lavenderField(w,valley)
 const herbs=valleyPlants(valley,land)
 const trees=[]
 for(let j=0;j<11;j++){
  const p=group(valley),base=170+30*j
  for(let i=0;i<13;i++){
   const x=base+random(j*29+i)*29,z=-78-random(i*79+j)*52
   if(x>238&&x<322||x>384||reserve(x,z)||onBank(x,z,1.43)||x>322&&land.cover(x,z)>.465)continue
   tree(p,x,z,.76+.51*random(i+base),i%4?'olive':'cypress')
   w.wall(x,z,.45,.45)
   for(let k=0;k<3;k++)shrub(p,x+1.3*k,0,z-1,.95,1.1,14,i+k,true)
  }
  trees.push([p,base+15])
 }
 farmGate(w,group(farm))
 const counter=stall(w,group(farm)),lamps=courtLights(w,farm)
 const vehicles=group(farm)
 tractor(w,vehicles,431,-91.8,'#bd3c28')
 tractor(w,vehicles,454.5,-92.35,'#206483',true)
 const house=farmhouse(w,farm),yard=farmyard(w,farm),crops=fields(w,farm)
 const vines=makeVines(farm),stand=pressStand(w,farm)
 return {root,rotor,vines,stand,family:residents(w),room:house.room,inside:house.inside,feed:yard.feed,
  name(c){
   if(house.inside(c.x,c.z))return 'Solis ailesi · Çiftlik evi'
   if(c.x>388&&c.z< -63)return 'Solis Çiftliği · '+(c.x<427?'Ağıllar':c.x<458?'Avlu':c.z< -100?'Limonluk':'Bostan')
   if(c.x>240&&c.x<320&&c.z< -97)return 'Cypress Mezarlığı'
   if(Math.abs(c.x-280)<17&&c.z< -71)return 'Cypress · Ziyaretçi otoparkı'
   if(c.x>310&&c.x<342&&c.z> -56)return 'Cypress · Vista Seyir Yeri'
   if(Math.hypot(c.x-mill.x,c.z-mill.z)<24)return 'Cypress · Yel değirmeni'
   return 'Cypress yolu'
  },
  update(c,dt,light){
   for(const id of feeders)if(w.country[id]&&Math.abs(c.x-corners[id][0])>=19)w.country[id].root.visible=false
   cem.visible=Math.abs(c.x-280)<156
   valley.visible=c.x>45&&c.x<479
   root.visible=c.x>25
   if(!root.visible)return
   road(c,dt,light)
   rotor.advance(w.weather.climate.now.gust,dt)
   if(valley.visible)herbs(c)
   for(const [p,x] of trees)p.visible=Math.abs(c.x-x)<76
   if(cem.visible)beds(c)
   farm.visible=c.x>250
   if(!farm.visible)return
   vehicles.visible=Math.abs(c.x-443)<85
   perimeter(c)
   house.update(c,dt);yard(c,dt);crops(c);counter(c);lamps(c);stand.update(c);meadow(c)
   if(c.x>410)vines.update(c,w.pastime)
   if(c.x<449)for(const id of feeders){
    if(w.pastime?.id===id)continue
    const close=Math.abs(c.x-corners[id][0])<19&&Math.abs(c.z+90)<19
    const rig=w.country[id]||(close&&c.farm?.picking?.[id]?feedingRig(w,id):null)
    rig?.refresh(c,close,dt)
   }
   if(house.inside(c.x,c.z)){
    for(const [lamp,x] of [[w.doorLight,438.32],[w.shopLight,443.25],[w.streetLight,448.167]]){
     lamp.position.set(x,3.12,-107.07)
     lamp.color.set('#ffe0b7')
     lamp.intensity=12+9*(1-light)
    }
   }else if(Math.hypot(c.x-450,c.z+85)<12){
    w.shopLight.position.set(450,2.62,-84.22)
    w.shopLight.intensity=6.24*(1-light)
   }
  }}
}
