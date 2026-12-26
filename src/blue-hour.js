import {kept} from './evening-stories.js'
import {day,advance,before,update,record,gain} from './career.js'
import {forecast} from './climate.js'
import {jot} from './diary.js'
import {pots,boathouse,distance,slip} from './kayak.js'

export const paddleTime=30
export const glass=[
 {name:'Turkuaz',hex:'#36d4bd',ink:'#036c66'},
 {name:'Bal köpüğü',hex:'#ffb94f',ink:'#9c4d13'},
 {name:'Kobalt',hex:'#659dff',ink:'#29599b'}
]
export const blueStops=[
 ['kayak','Bebek Plajı · Deniz kanosu',boathouse.x,boathouse.z]
]
export function crafts(c){
 return c.mavi??={
  glass:[0,0,0],visited:[],trips:0,baskets:0,distance:0,tours:0,landings:0,
  studio:null,lamps:[],serial:0,home:0,hung:[],evenings:[],friends:{}
 }
}
export const bagSize=c=>crafts(c).glass.reduce((n,g)=>n+g,0)
export const glassLimit=12
export const availablePot=(c,i)=>!!pots[i]&&crafts(c).visited[i]!==day(c)&&crafts(c).glass[pots[i].glass]<glassLimit
export const remaining=c=>pots.reduce((n,p,i)=>n+Number(availablePot(c,i)),0)
// Manual cycling includes the beach. After a haul, finish the circuit
// before recommending home even if the trip started mid-route.
export function nextMark(c,index,manual=false){
 const home=pots.length
 for(let i=1;i<=home+1;i++){
  const target=(index+i)%(home+1)
  if(target===home?manual:availablePot(c,target))return target
 }
 return home
}
export function kayakIssue(c){
 if(c.riding||c.driving||c.swim||c.outing)return 'Kano için plaja yaya ve tek başına gel.'
 if(c.hand!=null)return 'Küreği almak için önce elini boşalt.'
 if(before(c)<paddleTime)return 'Kıyı turu maç saatine yetişmiyor.'
 const rough=f=>f.thunder||f.index===6
 if(rough(forecast(c))||rough(forecast({...c,date:c.date+paddleTime})))return 'Fırtına geçene kadar kanolar kıyıda kalıyor.'
}
export function launchKayak(c){
 if(kayakIssue(c))return
 const s=crafts(c)
 advance(c,paddleTime)
 s.trips++
 return {id:s.trips,found:[],closed:false}
}
export function landGlass(c,trip,i){
 const s=crafts(c)
 if(trip.closed||s.trips!==trip.id||!Number.isInteger(i)||!availablePot(c,i))return
 const {glass:id,name}=pots[i]
 s.visited[i]=day(c)
 s.glass[id]++;s.baskets++
 trip.found.push(i)
 if(s.baskets===1)jot(c,'anchor','İlk deniz camım',name+' · '+glass[id].name)
 return glass[id]
}
export function beachKayak(c,trip,k){
 const s=crafts(c)
 if(trip.closed||s.trips!==trip.id)return
 trip.closed=true
 const ashore=distance(k,slip)<3.6&&k.metres>=12
 const metres=Math.round(k.metres),all=trip.found.length===pots.length
 s.distance+=metres
 if(ashore){s.landings++;kept(c,'dock')}
 if(all)s.tours++
 const award=ashore&&c.dates.paddle!==day(c)
 if(award){
  update(c,{mood:7})
  c.dates.paddle=day(c)
  gain(c,12)
 }
 const message=metres+' m · '+trip.found.length+' deniz camı'+(award?' · Moral +7':'')
 jot(c,'anchor',all?'Altı şamandıra':ashore?'Kürekle plaja döndüm':'Kano turu',message)
 return record(c,'Bebek Plajı · '+message)
}
