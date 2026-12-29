import {group,box,cyl,flat,label,batch,cam,aimSun,finish,PI,floor,blob} from './engine.js'
import {people} from './cast-list.js'
import {servicePlates,assignVehicle} from './transport.js'
import {driver} from './vehicles.js'
import {board} from './riders.js'
import {clubs} from './data.js'
import {away,opponent} from './career.js'

export const teamStop=['teamBus','Kulüp · Takım otobüsü',-74.6,-44.5]
const unitStep=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const ink='#11202d',cream='#faf6e7',gold='#edae40'
export function clubParking(w,parent){
 const p=group(parent)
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
 w.wall(-76.82,-40.5,2.56,11.69)
 w.hotSpot(teamStop[2],teamStop[3],'teamBus',away(w.c)?'Takım otobüsüne bin · '+clubs[opponent(w.c)][5]:'Takım otobüsüne bin · Azure Arena',2.15)
 const bus=teamCoach(parent,w.c)
 w.coachBus=bus
 bus.position.set(-76.82,0,-40.5)
 let cabin,last=0
 return elapsed=>{
  if(!cabin){
   const actors=w.walkers
   const crew=[817,323,322,427,...people.filter(p=>p.club===w.c.club).map(p=>p.id),'player']
   const unit={id:817,model:bus,point:bus.position}
   w.c.civic.teamTrip={at:w.c.date,driver:817,plate:servicePlates[817],passengers:crew.slice(1)}
   for(const id of crew){
    const o=actors.find(a=>a.id===id)
    if(o)board(o,unit)
   }
   cabin=passengers(bus,w,crew)
   w.player.root.rotation.y=-PI/2
  }
  for(const [i,o] of cabin.entries())o.userData.observe?.(elapsed-last,i?.145*Math.sin(elapsed*1.3+i):-.171)
  const dt=elapsed-last
  last=elapsed
  // The forward entry has its own stairwell and sliding leaf. The seated
  // version of the player only appears once the walking rig is inside.
  const t=Math.max(0,elapsed-2.982)
  const slide=unitStep(elapsed/.573)*(1-unitStep((elapsed-2.33)/.62))
  bus.userData.door(slide)
  w.access.open=Math.min(1,elapsed*1.32);w.access.render()
  w.court.root.visible=true;w.court.squad.show(false)
  cabin.at(-1).visible=elapsed>=2.319
  w.player.root.visible=!cabin.at(-1).visible
  aimSun(w.sun,bus.position)
  if(elapsed<2.983){
   const step=Math.min(2.847,Math.max(0,elapsed-.162)*1.347)
   const x=3.172-step
   w.player.root.position.set(-76.82+x,.027+unitStep((1.47-x)/1.109)*.961,-45.435)
   w.player.shade.position.y=.018-unitStep((1.47-x)/1.109)*.96
   w.player.animate(dt,step&&step<2.847?1.347:0,0,'',elapsed)
   cam.position.set(-70.918-elapsed*.366,1.543+elapsed*.128,-42.523)
   cam.lookAt(-75.009,1.482,-45.39)
   return false
  }
  // Pull straight out of the bay, then follow a six metre radius bend.
  const d=Math.min(30,Math.max(0,t-.28)**2*1.58)
  const a=Math.min(PI/2,Math.max(0,(d-7.5)/6))
  bus.position.x=-76.82+6*(1-Math.cos(a))+Math.max(0,d-7.5-3*PI)
  bus.position.z=-40.5-Math.min(7.5,d)-6*Math.sin(a)
  bus.rotation.y=-a
  if(d<11)cam.position.set(-70.84,2.11+t*.46,-51.2)
  else cam.position.set(-56.71,2.37,-50.13)
  cam.lookAt(bus.position.x,1.61,bus.position.z)
  return d>=27
 }
}

export function teamCoach(parent,c){
 const [name,,paint,trim]=clubs[c.club]
 const bus=group(parent),white=flat('#ffefc8',1.8),glass=finish('polished','#32475b')
 assignVehicle(bus,817)
 const windows=glass.clone()
 windows.transparent=true;windows.depthWrite=false;windows.opacity=.43
 box(bus,2.47,1.477,10.119,0,1.219,.731,paint,.161)
 box(bus,1.312,1.477,1.74,-.579,1.219,-4.919,paint,.092)
 box(bus,2.45,1.477,.324,0,1.219,-5.626,paint,.105)
 for(let j=0;j<4;j++){
  const x=1.122-.274*j
  box(bus,.284,.251,1.083,x,.124+.241*j,-4.94,ink)
  box(bus,.286,.036,1.073,x,.258+.241*j,-4.94,white)
 }
 box(bus,.113,1.744,1.084,.084,1.839,-4.917,ink)
 cyl(bus,.035,.035,1.882,.927,1.563,-4.411,cream)
 box(bus,2.47,.342,11.581,0,3.178,0,paint,.147)
 box(bus,2.416,1.35,.139,0,2.496,5.709,paint,.048)
 box(bus,2.32,.166,10.013,0,1.875,.714,ink)
 for(let j=0;j<9;j++)for(const side of [-1,1]){
  if(!j&&side>0)continue
  const x=side*.795,z=-4.924+1.23*j
  box(bus,.622,.721,.193,x,2.174,z+.231,ink,.052)
  box(bus,.461,.267,.187,x,2.536,z+.224,'#364251',.064)
  box(bus,.587,.113,.469,x,1.994,z-.062,ink,.023)
 }
 box(bus,2.29,.23,6.26,0,3.39,.52,cream,.09)
 box(bus,2.42,1.69,.16,0,2.29,-5.75,windows,.067)
 label(bus,away(c)?'DEPLASMAN     /     '+clubs[opponent(c)][5].toLocaleUpperCase('tr-TR'):'AZURE ARENA',2,.21,0,2.94,-5.842,ink,gold,PI)
 box(bus,1.5,.3,.13,0,.95,-5.79,ink)
 label(bus,servicePlates[817],.61,.14,0,.61,-5.835,cream,ink,PI)
 for(const s of [-1,1]){
  const span=s>0?9.929:11.25,mid=s>0?.661:0
  for(const y of [1.954,3.039])box(bus,.091,.087,span,s*1.219,y,mid,ink)
  for(let j=s>0?1:0;j<9;j++){
   const z=-4.924+1.23*j
   box(bus,.058,1.085,1.172,s*1.254,2.492,z,windows)
   box(bus,.036,.82,.077,s*1.282,2.47,z+.54,'#829daa')
  }
  box(bus,.045,.108,span,s*1.242,1.765,mid,trim)
  box(bus,.045,.082,span,s*1.242,.595,mid,cream)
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
 const leaf=group(bus)
 box(leaf,.1,1.356,1.137,0,1.148,0,paint)
 box(leaf,.085,1.102,1.131,0,2.377,0,windows)
 box(leaf,.128,.081,1.127,0,.594,0,cream)
 box(leaf,.13,.109,1.122,0,1.765,0,trim)
 for(const z of [-.559,.56])box(leaf,.115,2.624,.042,0,1.678,z,cream)
 batch(leaf)
 bus.userData.door=t=>leaf.position.set(1.266+.186*unitStep(t*4),0,-4.935+1.248*unitStep((t-.115)/.885))
 bus.userData.door(0)
 blob(bus,0,.028,0,4.2,15,.84)
 batch(bus)
 return bus
}

export function passengers(bus,w,crew){
 bus.userData.passengerIds=crew.slice(1)
 return crew.map((id,i)=>{
  const player=id==='player',seat=i?i+1:0
  const body=driver(bus,[seat%2?.786:-.786,2.526,-4.92+1.23*Math.floor(seat/2)],i%3,
    player?w.player.identity.seed:id,player?w.c:undefined)
  body.rotation.y=PI/2
  return body
 })
}
