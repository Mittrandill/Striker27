import {forecast} from './climate.js'
import {jot} from './diary.js'
import {time} from './data.js'
import {byId} from './cast-list.js'

// Coordinates are in metres. The camera looks out to sea, so the positive
// playing direction (right on screen) points west in the street scene.
export const beachField={x:-42.5,z:24.43,half:6.08,width:3.065,goal:.943,bar:1.02,radius:.108}
export const board={x:-44.46,z:20.03}
export const beachPin=['beachBall','Aster Plajı · Kumda 2’ye 2',board.x,board.z-.62]
export const gameMinutes=22
export const rematchAt=615
export const gameSeconds=75
export const goalLimit=3
export const teamNames=['Laguna','Mercan']
export const teamColors=['#40e8c2','#ff835b']
// The same local keeps their playing style when the lineup or shirt changes.
const styles={
 208:'wing',211:'pivot',212:'wing',213:'cover',215:'pivot',216:'pivot',
 232:'cover',234:'cover',236:'finish',239:'cover',320:'wing',322:'pivot',
 325:'finish',665:'wing',667:'finish'
}
export const sandStyle=id=>styles[id]
export const firstName=id=>byId.get(id)?.name.split(' ')[0]
export const beachDate=c=>Math.floor(c.date/1440)

// Captains occupy slots 0 and 2. A visitor takes the second position
// on their chosen side. Later rounds avoid the regular afternoon visits.
const rota=[
 [615,234,212,215,236],
 [1008,215,665,234,667],
 [608,236,208,212,211],
 [1006,320,665,322,234],
 [657,213,239,232,216],
 [1002,325,211,212,667],
 [606,208,236,215,234]
]
const roll=day=>(day+2*Math.floor(day/7))%7
// Each group gets all three pairings. On the return legs both pairs
// switch ends and hand their captain's band to their teammate.
const pairings=[[0,1,2,3],[1,2,3,0],[2,0,3,1]]
function rotate(regular,week){
 const ids=pairings[week%3].map(i=>regular[i])
 return Math.floor(week/3)%2?ids.reverse():ids
}
const approved=new Set(rota.flatMap(row=>row.slice(1)))
export function validSquad(ids){
 return Array.isArray(ids)&&ids.length===4&&new Set(ids).size===4&&ids.every(id=>approved.has(id))
}
export const latestRound=c=>c.sandGames?.rounds?.[0]
export const pendingChallenge=c=>c.sandGames?.rounds?.find(r=>r.again&&!r.resolved)
const unsafe=weather=>weather.rain>.32||weather.snow>.19||weather.thunder>.1
// A dry afternoon fixture can follow a wet lunch. The clock decides
// eligibility at kickoff, while the current sky controls today's warm-up.
export function pitchOpen(c,event,weather=forecast(c)){
 return event.open&&c.date>=event.start-61&&c.date<event.end&&
  (c.date>=event.start||!unsafe(weather))
}
// A rematch has a date. It rolls forward only for bad weather or illness,
// never just because the player missed a game.
export function challengeDay(c,round=latestRound(c)){
 if(!validSquad(round?.ids)||!Number.isInteger(round.day))return
 for(let d=Math.max(round.day+1,round.againOn||0);d<=round.day+7;d++){
  if(!unsafe(forecast({date:d*1440+rematchAt,climate:c.climate}))&&
     !round.ids.some(id=>unavailable(c,id,d)))return d
 }
}
export function nextChallenge(c,day=beachDate(c)){
 const r=pendingChallenge(c)
 return r&&r.day<day&&r.day+7>=day&&challengeDay(c,r)===day?r:null
}
const unavailable=(c,id,day)=>{
 const med=c.civic?.medicalLeave?.[id],ride=c.civic?.rescue
 return Number.isFinite(med)&&Math.floor(med/1440)===day&&med<=c.date||
  ride?.id===id&&Math.floor(ride.at/1440)===day
}
// Keep a promise independent from any other pickup games played before
// it. Never reconstruct a missed date from a later weather override.
export function trackChallenge(c){
 const r=pendingChallenge(c)
 if(!r)return
 const day=beachDate(c)
 if(day===r.day||!Number.isInteger(r.againOn)||day<r.againOn)return
 const at=r.againOn*1440+rematchAt
 const patient=r.ids.find(id=>unavailable(c,id,r.againOn))
 if(unsafe(forecast({date:at,climate:c.climate}))||patient){
  const previous=r.moved
  r.moved=patient||'weather'
  r.againOn++
  const when=challengeDay(c,r)
  if(when!=null)r.againOn=when
  if(r.againOn>r.day+7){
   r.resolved='cancelled'
   jot(c,'calendar','Plaj rövanşı iptal oldu','Bir hafta içinde takımın toplanabileceği bir sabah bulamadık.')
   return
  }
  if(previous!==r.moved||when!=null){
   const why=patient?firstName(patient)+' bugün dinleniyor.':'Hava sahaya çıkmaya uygun değil.'
   jot(c,'calendar','Plaj rövanşı ertelendi',why+' '+(when!=null?
    'Yeni tarih · Gün '+(when+1)+' · '+time(rematchAt):'Yeni tarih için maç panosuna bak.'))
  }
  if(day>=r.againOn)trackChallenge(c)
 }else if(c.date>=at+55){
  r.resolved='missed'
  jot(c,'calendar','Rövanşa yetişemedim','Aster Plajı · '+firstName(r.ids[2*r.side])+' ile aynı takımda olacaktık.')
 }
}
const cache=new WeakMap()
export function beachPlan(c,day=beachDate(c)){
 const latest=latestRound(c),promise=pendingChallenge(c),again=promise?.againOn
 const previous=cache.get(c)
 const sky=c.climate?.sky,season=c.climate?.season
 if(previous?.day===day&&previous.sky===sky&&previous.season===season&&previous.latest===latest&&
    previous.promise===promise&&previous.again===again&&previous.patient===c.civic?.rescue?.id&&
    !previous.event.missing&&!previous.event.ids.some(id=>unavailable(c,id,day)))return previous.event
 const repeat=nextChallenge(c,day)
 const [hour,...regular]=rota[roll(day)]
 const closed=latest?.day===day&&validSquad(latest.ids)
 const ids=closed?latest.ids.slice():repeat?repeat.ids.slice():rotate(regular,Math.floor(day/7))
 const minute=repeat||closed&&latest.rematch?rematchAt:hour
 const start=1440*day+minute,end=start+55
 const weather=forecast({date:start,climate:c.climate})
 const wet=unsafe(weather)
 const missing=ids.find(id=>unavailable(c,id,day))
 const event={day,minute,start,end,ids,repeat,wet,weather,missing,closed,
  open:!wet&&!missing&&!closed}
 cache.set(c,{day,sky,season,latest,promise,again,patient:c.civic?.rescue?.id,event})
 return event
}

// The first step is always the same entrance used by the public, never
// a shortcut through the sun loungers. The four warm-up marks leave the
// boardwalk and swimming gate clear.
const marks=[[-40.64,21.71],[-38.56,21.72],[-44.34,21.74],[-46.42,21.67]]
export function sandDuty(c,id,day,minute,open,close,resume,weather){
 if(!approved.has(id))return
 const game=beachPlan(c,day)
 const index=game.ids.indexOf(id)
 if(index<0||!game.open)return
 const start=game.minute
 // The lifeguard and painter also use the signalled crossings inland.
 const lead=(id===320?58:id===212?89:id===215?97:98)+(id+day)%8
 const at=Math.max(open,start-lead,start>=900?resume+1:0)
 const end=Math.min(close-1,start+55)
 if(minute>=end)return
 const [x,z]=marks[index]
 const waiting=!pitchOpen(c,game,weather)
 const status=waiting?(unsafe(weather||forecast(c))?'Havanın açılmasını bekliyor':'Takımını bekliyor'):
  minute<start?'Maç için ısınıyor':'Kumda 2’ye 2'
 return {x,z,sandSlot:index,at,end,kickoff:game.start,waiting,label:'Aster Plajı · '+status,activity:waiting?'look':'stretch'}
}
export function beachState(c,event=beachPlan(c)){
 if(event.closed)return 'done'
 if(event.missing)return 'absent'
 if(event.wet)return 'rain'
 if(c.date>=event.end)return 'over'
 if(c.date>=event.start)return 'now'
 return 'soon'
}
export function upcomingBeach(c){
 const today=beachPlan(c)
 if(today.open&&today.end>c.date)return today
 for(let j=1;j<=7;j++){
  const next=beachPlan(c,today.day+j)
  if(next.open)return next
 }
}
