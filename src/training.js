// Both sessions meet at midfield. The session key, not the building,
// distinguishes days in the attendance ledger.
export const changingRoom={id:'teamRoom',name:'Kulüp · Soyunma odası',x:-78.12,z:-75.168}
export function teamRoute(c,id){
 const ready=c.outfit==='kit'||c.training?.done.includes(id==='run'?'stretch':id==='drill'?'rondo':'')
 return ready?routeTo(id):{...changingRoom,block:id}
}
export const meeting={x:-117,z:-58}
export const onPitch=(x,z)=>Math.abs(x+120)<34&&Math.abs(z+58)<52.5
export const blocks={
 stretch:{name:'Dinamik esneme',minutes:10,venue:'club',goal:4,task:'Takımla 4 hareket'},
 run:{name:'Tempo koşusu',minutes:45,venue:'club',goal:3,task:'3 aralıkta takıma ayak uydur',skill:4},
 lift:{name:'Halterle squat',minutes:45,venue:'gym',goal:5,task:'5 kontrollü tekrar',skill:4},
 bike:{name:'Bisiklet',minutes:45,venue:'gym',goal:3,task:'3 tempo aralığı',skill:0},
 touch:{name:'Top sektirme',minutes:40,goal:6},
 study:{name:'Taktik çalışması',minutes:65,goal:3},
 slalom:{name:'Topla slalom',minutes:25,x:-103,z:-44,venue:'club',goal:6,task:'Topla 6 kapıdan geç',skill:3},
 rondo:{name:'Üçe bir pas',minutes:25,x:-134,z:-44,venue:'club',goal:5,task:'Savunmayı geçip 5 pas tamamla',skill:2},
 drill:{name:'Bitiricilik',minutes:35,x:-120,z:-16.5,venue:'club',goal:5,task:'Kaleciye karşı 5 şut',skill:1},
 freeKick:{name:'Frikik',minutes:30,x:-120,z:-28.5,venue:'club',goal:5,task:'23 metreden barajlı 5 vuruş',skill:1}
}
export const venues={gym:'Pulse Spor Salonu',club:'Kulüp sahası'}
export const trustCost=5
export const fine=c=>Math.round(c.salary*.05)
export function sessions(c){
 const matchDay=Math.floor(c.next/1440)*1440
 return [
  {key:'fitness',venue:'club',open:matchDay-2880+480,close:matchDay-2880+1140,ids:['stretch','run']},
  {key:'ball',venue:'club',open:matchDay-1440+540,close:matchDay-1440+1080,ids:['rondo','drill']}
 ]
}
export function prepareSchedule(c){
 const t=c.training
 if(t?.fixture===c.next){
  if(t.version===2)return
  // Honour partial sets, completed days, exemptions and fines on old saves.
  const replace=id=>({lift:'run',bike:'run',slalom:'rondo',gym:'fitness',club:'ball'})[id]||id
  for(const field of ['done','excused','missed'])t[field]=t[field].map(replace)
  if(t.report)t.report=Object.fromEntries(Object.entries(t.report).map(([id,r])=>[replace(id),r]))
  t.version=2
  return
 }
 const excused=sessions(c).filter(s=>s.close-c.date<120).map(s=>s.key)
 c.training={version:2,fixture:c.next,done:[],excused,missed:[],deduction:0,
  attended:t?.attended||0,absences:t?.absences||0}
}
export function status(c,s){
 const t=c.training
 if(t.excused.includes(s.key))return 'excused'
 if(t.missed.includes(s.key))return 'missed'
 if(s.ids.every(id=>t.done.includes(id)))return 'complete'
 return c.date<s.open?'upcoming':'active'
}
export function nextSession(c){
 return c.training&&sessions(c).find(s=>['active','upcoming'].includes(status(c,s)))
}
export function nextBlock(c,s=nextSession(c)){
 return s?.ids.find(k=>!c.training.done.includes(k))
}
export function remainingMinutes(c,s){
 return s.ids.reduce((n,id)=>n+(c.training.done.includes(id)?0:blocks[id].minutes),0)
}
// Preferred start to finish on time. Check-in remains open until close.
// Reserve the full remaining programme once the player actually joins.
// A preview, an individual exercise and a calendar pin never reserve it.
export function lastStart(c,s){return s.close-remainingMinutes(c,s)}
export function joinUntil(c,s){
 const a=c.training?.arrival
 if(a?.session!==s.key||a.fixture!==c.next||a.at<s.open||a.at>=s.close)return s.close
 const cap=s.ids.reduce((sum,id)=>sum+blocks[id].minutes,0)
 if(!(a.length>0&&a.length<=cap))return s.close
 return Math.max(s.close,a.at+a.length)
}
export function checkIn(c){
 const s=gathering(c)
 if(!s||c.date>=s.close||c.hand!=null||c.place!=='street'||c.driving||c.riding||c.swim)return false
 const t=c.training
 if(t.arrival?.session!==s.key||t.arrival.fixture!==c.next||c.date+remainingMinutes(c,s)>joinUntil(c,s))
  t.arrival={session:s.key,fixture:c.next,at:c.date,length:remainingMinutes(c,s)}
 return true
}
export function gathering(c){
 const s=nextSession(c)
 return s&&c.date>=s.open&&c.date<joinUntil(c,s)?s:null
}
export function restConflict(c,minutes){
 const s=nextSession(c)
 if(!s)return
 const start=lastStart(c,s)
 if((c.date<=start&&c.date+minutes>start)||c.date+minutes>=joinUntil(c,s))return s
}
export function routeTo(id){
 return {id:'team',block:id,name:'Takım · Orta saha',...meeting}
}
export function takesAttendance(c,id,venue,team=false){
 if(!team||venue!=='club'||c.place!=='street'||Math.hypot(c.x-meeting.x,c.z-meeting.z)>5)return false
 const s=gathering(c)
 return !!s&&nextBlock(c,s)===id
}
export function signIn(c,id,venue,score,team){
 if(!takesAttendance(c,id,venue,team))return
 const t=c.training,s=gathering(c)
 checkIn(c)
 t.done.push(id)
 t.report??={}
 t.report[id]={at:c.date+blocks[id].minutes,score}
 if(status(c,s)==='complete'){
  delete t.arrival
  t.attended++
  return 'complete'
 }
 return 'partial'
}
export function overdue(c){
 const t=c.training
 if(!t||c.date<Math.floor(c.next/1440)*1440-2880+1140||t.missed.length+t.excused.length===2)return []
 return sessions(c).filter(s=>c.date>=joinUntil(c,s)&&status(c,s)==='active')
}

// A full night's sleep offsets a waking day. Coffee and snacks restore
// energy but leave the sleep clock alone. Old saves start rested.
export function strain(c){
 const awake=(c.awake||0)/60
 const reasons=[]
 if(c.food<25)reasons.push('Açlık')
 if(c.energy<25)reasons.push('Yorgunluk')
 if(c.water<25)reasons.push('Susuzluk')
 if(awake>=16)reasons.push('Uykusuzluk')
 const faint=c.energy<8||c.water<7||awake>=22||reasons.length>=3
 const sick=c.food<10||reasons.length>=2&&c.food<18
 const incident=faint?'faint':sick?'sick':null
 const warning=incident==='faint'?'Bayılma riski':incident?'Kusma riski':reasons.length?'Düşük verim':''
 return {incident,reduced:!!reasons.length,reason:reasons.join(' · '),warning,awake}
}
