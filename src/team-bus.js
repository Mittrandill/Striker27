import {group,box,cyl,flat,label,batch,cam,aimSun,finish,PI,floor,blob} from './engine.js'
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
 box(p,.1,2.44,.1,-65.78,1.22,-47.36,ink)
 label(p,'P   SPORCU',2.15,.59,-65.78,2.15,-47.47,'#195989',cream,PI)
 w.wall(-65.78,-47.36,.12,.12,false)
 batch(p)
 const bus=group(parent,-76.82,0,-40.5),white=flat('#ffefc8',1.8),glass=finish('polished','#32475b')
 w.wall(-76.82,-40.5,2.56,11.69)
 w.hotSpot(teamStop[2],teamStop[3],'teamBus',away(w.c)?'Takım otobüsüne bin · '+clubs[opponent(w.c)][5]:'Takım otobüsü · Maç programı',2.15)
 box(bus,2.47,2.86,11.58,0,1.92,0,paint,.21)
 box(bus,2.29,.23,6.26,0,3.39,.52,cream,.09)
 box(bus,2.42,1.69,.16,0,2.29,-5.75,glass,.067)
 label(bus,away(w.c)?'DEPLASMAN     /     '+clubs[opponent(w.c)][5].toLocaleUpperCase('tr-TR'):'TAKIM OTOBÜSÜ',2,.21,0,2.94,-5.842,ink,gold,PI)
 box(bus,1.5,.3,.13,0,.95,-5.79,ink)
 label(bus,'34  SK  027',.61,.14,0,.61,-5.835,cream,ink,PI)
 for(const s of [-1,1]){
  box(bus,.091,1.29,11.25,s*1.219,2.48,0,ink)
  for(let j=0;j<9;j++){
   const z=-4.924+1.23*j
   box(bus,.058,1.085,1.172,s*1.254,2.492,z,glass)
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
 box(bus,.085,2.28,1.013,1.274,1.59,-4.935,glass)
 for(const z of [-5.45,-4.42])box(bus,.055,2.31,.048,1.323,1.59,z,cream)
 blob(bus,0,.028,0,4.2,15,.84)
 batch(bus)
 return elapsed=>{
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
