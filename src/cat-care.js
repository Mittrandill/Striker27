import {kept} from './evening-stories.js'
import {day,record,update} from './career.js'
import {finishLetter} from './letters.js'
import {jot} from './diary.js'

export const squareCat={x:-5.64,z:-16.28}
export const visitsNeeded=3
export function meetTabby(c){
 // Existing careers can have a petting date but no feeding history.
 return c.tabby??={visits:c.catDay==null?0:1,last:c.catDay??-1,fed:-1,visiting:false}
}
export const atHome=c=>c.tabby.visiting&&(c.date%1440>=1080||c.date%1440<420)
export const homeReady=c=>c.tabby.visits>=visitsNeeded
export const fed=c=>c.tabby.fed===day(c)
export function feedProblem(c){
 if(c.hand!=null)return 'Önce elini boşalt.'
 if(fed(c))return 'Tarçın bugün karnını doyurdu.'
 if(!c.shore.stock.kibble)return 'Dalından’da kedi maması bulabilirsin.'
}
export function careFor(c,feed=false){
 const t=c.tabby,today=day(c)
 if(feed){
  const error=feedProblem(c)
  if(error)return error
  c.shore.stock.kibble--;t.fed=today
  kept(c,'feed')
 }else{
  if(c.catDay===today)return 'Tarçın gözlerini kısıp eline sokuldu.'
  c.catDay=today
 }
 const first=t.last!==today
 if(first||feed)jot(c,'mood',feed?'Tarçın’a mama verdim.':'Tarçın’ı sevdim.',atHome(c)?'Evim':'Çınar Meydanı')
 if(first){t.visits++;t.last=today}
 const message=feed?'Tarçın mama kabını tertemiz yaptı.':'Tarçın kuyruğunu kaldırıp mırladı.'
 const note=feed?finishLetter(c,'feed'):''
 if(!first)return message+note
 update(c,{mood:6})
 if(t.visits===visitsNeeded)return record(c,'Tarçın artık seni tanıyor. Kıyı Defteri’nden evine bir minder koyabilirsin.')+note
 return message+' Moral +6'+note
}
export function makeRoom(c){
 if(!homeReady(c)||c.tabby.visiting||c.place!=='home')return
 c.tabby.visiting=true
 return record(c,'Tarçın’ın minderi hazır. Akşam altıdan sabah yediye kadar evinde.')
}
