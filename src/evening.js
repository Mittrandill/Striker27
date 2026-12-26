import {clamp,contacts} from './data.js'
import {advance,before,day,update,gain,record} from './career.js'
import {forecast} from './climate.js'
import {jot} from './diary.js'
import {crafts} from './blue-hour.js'
import {lampById} from './throwing.js'
import {conversations,promiseOf} from './evening-stories.js'

export const pier={x:-9.832,z:25.312}
export const blueWalk=['evening','Mavi Saat · Fener sırası',pier.x,pier.z-1.089]
export const lightingHours=[18*60+30,23*60+45]
export const publicHooks=5
export const meetingMinutes=15
export const untilEvening=c=>Math.max(0,lightingHours[0]-c.date%1440)
export const eveningDuration=c=>Math.ceil(untilEvening(c))+meetingMinutes
export function guestIssue(c,i){
 if(i===-1)return
 if(!Number.isInteger(i)||!contacts[i])return 'Bu kişi listede yok.'
 if(c.bonds[i]<15)return 'Biraz tanışın · Yakınlık 15 gerekli.'
 if(c.dates['meet'+i]===day(c))return 'Bugün buluştunuz.'
 if(c.dates.evening===day(c))return 'Bu akşamki buluşmanı yaptın.'
}
export function eveningIssue(c,id,i=-1){
 if(c.riding||c.driving||c.swim||c.outing)return 'Önce yolculuğunu veya yürüyüşünü tamamla.'
 if(c.hand!=null)return 'Feneri tutabilmek için elindekini bırak.'
 if(!lampById(c,id))return 'Toprak Atölye’den fenerini al.'
 const duration=eveningDuration(c)
 if(c.date%1440+duration>lightingHours[1])return 'Bugünlük ışıklar söndü. Yarın 18.30’da bekleriz.'
 if(duration>before(c))return 'Maç saati yaklaştı. Maçtan sonra uğra.'
 const f=forecast({...c,date:c.date+duration})
 if(f.thunder||f.index===6)return 'Fırtına dinene kadar buluşmalar ertelendi.'
 return guestIssue(c,i)
}

export function gather(c,id,i=-1){
 if(eveningIssue(c,id,i))return
 const piece=lampById(c,id),arrival=c.date
 advance(c,eveningDuration(c))
 return {piece,i,arrival,day:day(c),lit:false,closed:false}
}
export function unhook(c,id){
 const m=crafts(c),slot=m.hung.indexOf(id)
 if(slot<0)return false
 m.hung.splice(slot,1)
 return true
}
export function lightAtPier(c,meeting){
 const m=crafts(c)
 const {piece:p,i}=meeting
 if(meeting.lit||meeting.closed||meeting.day!==day(c)||!lampById(c,p.id)||guestIssue(c,i))return
 unhook(c,p.id)
 if(m.home===p.id)m.home=0
 if(m.carry===p.id)m.carry=0
 m.hung.unshift(p.id)
 m.hung.length=Math.min(publicHooks,m.hung.length)
 const first=c.dates.illuminated!==day(c)
 c.dates.illuminated=day(c)
 if(first){
  update(c,{mood:6})
  gain(c,10)
  m.nights=(m.nights||0)+1
 }
 const guest=i>=0?contacts[i][0]:''
 if(guest){
  c.dates.evening=c.dates['meet'+i]=day(c)
  c.bonds[i]=clamp(c.bonds[i]+3)
  const memory=m.friends[i]??={visits:0,active:'',finished:[]}
  memory.visits++
 }
 const note={id:p.id,i,day:day(c),at:Math.floor(c.date),choice:-1}
 m.evenings.unshift(note)
 if(m.evenings.length>16)m.evenings.length=16
 meeting.note=note
 meeting.lit=true
 const title=guest?guest+' ile Mavi Saat':'Mavi Saat'
 jot(c,'anchor',title,p.name+(first?' · Moral +6':''))
 return record(c,title+' · '+p.name)
}
export function conversation(c,meeting){
 const i=meeting.i
 if(!meeting.lit||i<0)return
 const f=crafts(c).friends[i],lines=conversations[i]
 const pending=promiseOf(c,i)
 if(pending)return {text:'Şu konuştuğumuz “'+pending.title+'” işini unutmadım. Acelemiz yok. Şu ışığı biraz izleyelim.',pending}
 if(f.finished.length>=2)return {text:lines.return+' Bu sefer ne yapsak diye düşünmeyelim. Böyle iyi.'}
 return {text:f.visits>1?lines.return:lines.lead,options:lines.choices}
}
export function promiseChoice(c,meeting,index){
 if(!meeting.lit||meeting.closed||meeting.i<0||meeting.note.choice!==-1||!(index===0||index===1))return
 const option=conversations[meeting.i].choices[index]
 const state=crafts(c).friends[meeting.i]
 if(state.active||state.finished.includes(option.id))return
 state.active=option.id
 meeting.note.choice=index
 jot(c,'people',contacts[meeting.i][0]+' · '+option.title,option.job)
 return option
}
