import {kept} from './evening-stories.js'
import {before,day,available,gain,update,record} from './career.js'

export const launch={x:-42.5,z:23.8}
export const sign={x:-40.54,z:20.16}
export const buoys=[{x:-42.5,z:39},{x:-49.5,z:45.5},{x:-35.5,z:45.5}]
export const circuit=[...buoys,buoys[0]]
const distance=(c,p)=>Math.hypot(c.x-p.x,c.z-p.z)
export const seconds=t=>(t/100).toFixed(2).replace('.',',')+' sn'

// Only the best time and daily reward belong to the career. A paused
// session keeps its live stopwatch, but a reloaded save resumes free swim.
export class SeaTrial{
 constructor(){
  this.next=-1
  this.elapsed=0
 }
 get active(){return this.next>=0}
 get target(){return circuit[this.next]}
 get label(){return this.next===0?'Başlangıç':this.next===3?'Finiş':(this.next+1)+'. şamandıra'}
 spot(c){
  if(this.active)return {id:'trial',name:'Parkurdan ayrıl'}
  if(c.swim==='sea'?distance(c,buoys[0])<1.65:!c.swim&&(distance(c,launch)<2.9||distance(c,sign)<1.75)){
   return {id:'trial',name:'Yüzme parkuru'+(c.seaBest?' · '+seconds(c.seaBest):' · Başla')}
  }
 }
 stop(){
  this.next=-1
  return 'Yüzme parkurundan ayrıldın.'
 }
 toggle(c,friend){
  if(this.active)return this.stop()
  if(!this.spot(c)||c.riding)return
  if(friend)return 'Önce arkadaşınla yürüyüşünü tamamla.'
  if(c.hand!=null)return 'Yüzmek için önce elini boşalt.'
  if(!before(c))return 'Maç vakti. Kulüpteki takım otobüsüne git.'
  this.elapsed=0
  this.next=c.swim?1:0
  return this.next?'Süre başladı · 2, 3 ve 1 numaralı şamandıralara yüz.':'1 numaralı şamandıraya yüz. Süre orada başlar.'
 }
 step(c,dt){
  if(!this.active)return
  if(!before(c)||c.riding||c.swim&&c.swim!=='sea')return this.stop()
  if(!c.swim){
   if(this.next||distance(c,launch)>19)return this.stop()
   return
  }
  if(this.next)this.elapsed+=dt
  if(distance(c,this.target)>1.65)return
  if(++this.next<circuit.length)return this.next===1?'Süre başladı · 2. şamandıraya yüz.':this.label+' yönüne yüz.'
  const time=Math.round(this.elapsed*100)
  this.next=-1
  const best=!c.seaBest||time<c.seaBest
  if(best)c.seaBest=time
  kept(c,'swim')
  const reward=available(c,'seaTrial')
  if(reward){
   c.dates.seaTrial=day(c)
   gain(c,24);update(c,{mood:4})
  }
  const message=(best?'Yeni rekor':'Tur')+' · '+seconds(time)+(reward?' · +24 XP · Moral +4':'')
  if(best||reward)record(c,'Aster Plajı · '+message)
  return message
 }
}
