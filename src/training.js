// A fixture is four days apart from the previous one. Match day and the
// recovery day stay free. Store attendance, not a second copy of the calendar.
export const blocks={
 stretch:{name:'Dinamik esneme',minutes:10,x:-18.03,z:-39,venue:'gym',goal:4,task:'Gövde ve bacak · 4 hareket'},
 lift:{name:'Halterle squat',minutes:45,x:-16.27,z:-34.52,venue:'gym',goal:5,task:'5 kontrollü tekrar',skill:4},
 bike:{name:'Bisiklet',minutes:45,x:-11.41,z:-34.56,venue:'gym',goal:3,task:'3 tempo aralığı',skill:0},
 touch:{name:'Top sektirme',minutes:40,goal:6},
 study:{name:'Taktik çalışması',minutes:65,goal:3},
 slalom:{name:'Topla slalom',minutes:25,x:-103,z:-44,venue:'club',goal:6,task:'Topla 6 kapıdan geç',skill:3},
 rondo:{name:'Üçe bir pas',minutes:25,x:-134,z:-44,venue:'club',goal:5,task:'Savunmayı geçip 5 pas tamamla',skill:2},
 drill:{name:'Bitiricilik',minutes:35,x:-120,z:-16.5,venue:'club',goal:5,task:'Kaleciye karşı 5 şut',skill:1}
}
export const venues={gym:'Pulse Spor Salonu',club:'Kulüp sahası'}
export const trustCost=5
export const fine=c=>Math.round(c.salary*.05)
export function sessions(c){
 const matchDay=Math.floor(c.next/1440)*1440
 return [
  {venue:'gym',open:matchDay-2880+480,close:matchDay-2880+1140,ids:['stretch',c.round%2?'bike':'lift']},
  {venue:'club',open:matchDay-1440+540,close:matchDay-1440+1080,ids:[c.round%2?'rondo':'slalom','drill']}
 ]
}
export function prepareSchedule(c){
 if(c.training?.fixture===c.next)return
 // Old saves may open in the middle of a match week. Allow a minimum
 // of two game hours to reach the facility and complete the first session.
 const excused=sessions(c).filter(s=>s.close-c.date<120).map(s=>s.venue)
 c.training={fixture:c.next,done:[],excused,missed:[],deduction:0,
  attended:c.training?.attended||0,absences:c.training?.absences||0}
}
export function status(c,s){
 const t=c.training
 if(t.excused.includes(s.venue))return 'excused'
 if(t.missed.includes(s.venue))return 'missed'
 if(s.ids.every(id=>t.done.includes(id)))return 'complete'
 return c.date<s.open?'upcoming':'active'
}
export function nextSession(c){
 return c.training&&sessions(c).find(s=>['active','upcoming'].includes(status(c,s)))
}
export function nextBlock(c,s=nextSession(c)){
 return s?.ids.find(k=>!c.training.done.includes(k))
}
export function lastStart(c,s){
 return s.close-s.ids.reduce((n,id)=>n+(c.training.done.includes(id)?0:blocks[id].minutes),0)
}
export function restConflict(c,minutes){
 const s=nextSession(c)
 if(!s)return
 const start=lastStart(c,s)
 if((c.date<=start&&c.date+minutes>start)||c.date+minutes>=s.close)return s
}
export function routeTo(id){
 const {name,x,z,venue}=blocks[id]
 return {id:'practice',block:id,name:(venue==='gym'?'Pulse':'Kulüp')+' · '+name,x,z}
}
// Check the room where the attempt began. A bench bought for the apartment
// can improve fitness but never signs the player into the club's session.
export function takesAttendance(c,id,venue){
 if(!c.training||c.place!=='street'||!venue||blocks[id]?.venue!==venue||c.training.done.includes(id))return false
 const s=sessions(c).find(s=>s.venue===venue)
 return s.ids.includes(id)&&status(c,s)==='active'&&c.date+blocks[id].minutes<=s.close
}
export function signIn(c,id,venue,score){
 if(!takesAttendance(c,id,venue))return
 const t=c.training,s=sessions(c).find(s=>s.venue===venue)
 t.done.push(id)
 t.report??={}
 t.report[id]={at:c.date+blocks[id].minutes,score}
 if(status(c,s)==='complete'){
  t.attended++
  return 'complete'
 }
 return 'partial'
}
export function overdue(c){
 const t=c.training
 if(!t||c.date<Math.floor(c.next/1440)*1440-2880+1140||t.missed.length+t.excused.length===2)return []
 return sessions(c).filter(s=>c.date>=s.close&&status(c,s)==='active')
}
