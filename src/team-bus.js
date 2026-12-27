import {group,box,cyl,flat,label,batch,cam,aimSun,finish,PI,floor,blob} from './engine.js'
import {people} from './cast-list.js'
import {servicePlates,assignVehicle} from './transport.js'
import {driver} from './vehicles.js'
import {board} from './riders.js'
import {clubs} from './data.js'
import {away,opponent} from './career.js'

export const teamStop=['teamBus','Kulüp · Takım otobüsü',-74.6,-44.5]
const ink='#11202d',cream='#faf6e7',gold='#edae40'
export function clubParking(w,parent){
 const p=group(parent),[name,,paint,trim]=clubs[w.c.club]
 floor(p,15.8,23.3,-72,.003,-36.17,finish('road','#96938c',5,8))
 for(const [x,n] of [[-67.95,7],[-76.14,2]]){
  for(let j=0;j<=n;j++){
   const z=-25.1-j*3
   box(p,5.32,.012,.095,x,.014,z,cream)
   if(j<n)box(p,.106,.012,2.96,x+Math.sign(x+72)*2.58,.014,z-1.5,cream)
  }
 }
 for(const x of [-78.3,-75.45])box(p,.105,.012,13,x,.014,-40.5,gold)
 // Put the post at the head of the marked row, leaving the pedestrian
 // corridor from the east rail to the security entrance unobstructed.
 const signX=-67.95,signZ=-46.49
 box(p,.1,2.44,.1,signX,1.22,signZ,ink)
 box(p,2.19,.63,.148,signX,2.15,signZ,cream)
 for(const side of [-1,1])label(p,'P   SPORCU',2.15,.59,signX,2.15,signZ+side*.077,'#195989',cream,side<0?PI:0)
 w.wall(signX,signZ,.12,.12,false)
 batch(p)
 const bus=group(parent,-76.82,0,-40.5),white=flat('#ffefc8',1.8),glass=finish('polished','#32475b')
 assignVehicle(bus,817)
 w.coachBus=bus
 const windows=glass.clone()
 windows.transparent=true;windows.depthWrite=false;windows.opacity=.43
 w.wall(-76.82,-40.5,2.56,11.69)
 w.hotSpot(teamStop[2],teamStop[3],'teamBus',away(w.c)?'Takım otobüsüne bin · '+clubs[opponent(w.c)][5]:'Takım otobüsü · Maç programı',2.15)
 box(bus,2.47,1.477,11.58,0,1.219,0,paint,.165)
 box(bus,2.47,.342,11.581,0,3.178,0,paint,.147)
 box(bus,2.416,1.35,.139,0,2.496,5.709,paint,.048)
 box(bus,2.32,.166,11.41,0,1.875,0,ink)
 for(let j=0;j<9;j++)for(const side of [-1,1]){
  const x=side*.795,z=-4.924+1.23*j
  box(bus,.622,.721,.193,x,2.174,z+.231,ink,.052)
  box(bus,.461,.267,.187,x,2.536,z+.224,'#364251',.064)
  box(bus,.587,.113,.469,x,1.994,z-.062,ink,.023)
 }
 box(bus,2.29,.23,6.26,0,3.39,.52,cream,.09)
 box(bus,2.42,1.69,.16,0,2.29,-5.75,windows,.067)
 label(bus,away(w.c)?'DEPLASMAN     /     '+clubs[opponent(w.c)][5].toLocaleUpperCase('tr-TR'):'TAKIM OTOBÜSÜ',2,.21,0,2.94,-5.842,ink,gold,PI)
 box(bus,1.5,.3,.13,0,.95,-5.79,ink)
 label(bus,servicePlates[817],.61,.14,0,.61,-5.835,cream,ink,PI)
 for(const s of [-1,1]){
  for(const y of [1.954,3.039])box(bus,.091,.087,11.25,s*1.219,y,0,ink)
  for(let j=0;j<9;j++){
   const z=-4.924+1.23*j
   box(bus,.058,1.085,1.172,s*1.254,2.492,z,windows)
   box(bus,.036,.82,.077,s*1.282,2.47,z+.54,'#829daa')
  }
  box(bus,.045,.108,11.26,s*1.242,1.765,0,trim)
  box(bus,.045,.082,11.26,s*1.242,.595,0,cream)
  label(bus,name.toLocaleUpperCase('tr-TR'),4.8,.55,s*1.265,1.292,0,paint,cream,s*PI/2)
  box(bus,.49,.18,.096,s*.92,1.09,-5.795,white,.035)
  box(bus,.21,.54,.08,s*1.01,1,5.791,flat('#df2316',1.5))
  box(bus,.29,.09,.14,s*1.32,2.95,-5.41,ink)
  box(bus,.21,.48,.27,s*1.468,2.77,-5.41,ink,.059)
  for(const z of [-3.7,3.11,4.32]){
   for(const [r,x,h,c] of [[.551,1.124,.33,'#18191d'],[.349,1.297,.052,'#bfc8ce'],[.183,1.329,.055,ink]]){
    cyl(bus,r,r,h,x*s,.56,z,c,22).rotation.z=PI/2
   }
  }
 }
 box(bus,.085,2.28,1.013,1.274,1.59,-4.935,windows)
 for(const z of [-5.45,-4.42])box(bus,.055,2.31,.048,1.323,1.59,z,cream)
 blob(bus,0,.028,0,4.2,15,.84)
 batch(bus)
 let cabin,last=0
 return elapsed=>{
  if(!cabin){
   const actors=w.walkers
   const crew=[817,323,322,427,...people.filter(p=>p.club===w.c.club).map(p=>p.id),'player']
   const unit={id:817,model:bus,point:bus.position}
   bus.userData.passengerIds=crew.slice(1)
   w.c.civic.teamTrip={at:w.c.date,driver:817,plate:servicePlates[817],passengers:crew.slice(1)}
   cabin=crew.map((id,i)=>{
    const o=actors.find(a=>a.id===id)
    if(o)board(o,unit)
    const player=id==='player'
    const body=driver(bus,[i%2?.786:-.786,2.526,-4.92+1.23*Math.floor(i/2)],i%3,
      player?w.player.identity.seed:id,player?w.c:undefined)
    body.rotation.y=PI/2
    return body
   })
  }
  for(const [i,o] of cabin.entries())o.userData.observe?.(elapsed-last,i?.145*Math.sin(elapsed*1.3+i):-.171)
  last=elapsed
  // Pull straight out of the bay, then follow a six metre radius bend.
  const d=Math.min(30,Math.max(0,elapsed-.48)**2*1.58)
  const a=Math.min(PI/2,Math.max(0,(d-7.5)/6))
  bus.position.x=-76.82+6*(1-Math.cos(a))+Math.max(0,d-7.5-3*PI)
  bus.position.z=-40.5-Math.min(7.5,d)-6*Math.sin(a)
  bus.rotation.y=-a
  w.access.open=Math.min(1,elapsed*1.32);w.access.render()
  w.court.root.visible=true;w.court.squad.show(false)
  w.player.root.visible=false
  aimSun(w.sun,bus.position)
  if(d<11)cam.position.set(-70.84,2.11+elapsed*.46,-51.2)
  else cam.position.set(-56.71,2.37,-50.13)
  cam.lookAt(bus.position.x,1.61,bus.position.z)
  return d>=27
 }
}
