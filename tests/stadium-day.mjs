import assert from 'node:assert/strict'
import {createCareer,advance,skip,settle,away,opponent,simulate} from '../src/career.js'
import {byId} from '../src/cast-list.js'
import {backgrounds} from '../src/backgrounds.js'
import {portraitCasting} from '../src/residents.js'
import {greeting} from '../src/terrace-talk.js'
import {doorTravel,trainPosition} from '../src/train-clock.js'
import {coachZ,portals,groundLayout,withinGrounds} from '../src/ground-plan.js'
import {arenaTrainTime,homeFixture,issueTicket,guestPass,tourPass,seatPrice,tourPrice,railError,stadiumTrain,gatesOpen,standFill,gateMinutes,gateGuests,guestSeat,matchGuest} from '../src/match-day.js'
import {fanSchedule,sampleTrip,recordEntry,coachCentre,frontCast} from '../src/fan-trips.js'
import {outfit,wear,wearing} from '../src/wardrobe.js'
import {Walkways} from '../src/walkways.js'

const walls=[]
groundLayout({wall(x,z,w,d,tall=true){walls.push([x,z,w*.5,d*.5,tall])},hotSpot(){}})
const paths=new Walkways(walls)
const can=(x,z)=>withinGrounds(x,z)&&!paths.hits(x,z)
const points=[...portals,['train','',0,3.8]]
for(const [id,,x,z] of points){
 assert(can(x,z),id+' is walkable')
 for(const [other,,u,v] of points){
  if(other===id)continue
  const route=paths.localRoute(x,z,{x:u,z:v})
  for(let i=1;i<route.length;i++){
   const [a,b]=route[i-1],[p,q]=route[i]
   for(let j=0;j<=170;j++)assert(can(a+(p-a)*j/170,b+(q-b)*j/170),id+' to '+other)
  }
 }
}
assert(!can(0,-28.75)&&!can(29,-30.28)&&!can(14,-26.12)&&!can(0,7.48))

// The train does not create a second career or change who owns the car.
const c=createCareer(),opening=c.date,initial=c.cash
assert.match(railError(c),/perona/)
c.place='street'
for(const patch of [{riding:true},{driving:true},{hand:0},{outing:{i:0}},{date:c.next-10}]){
 const saved={...c,...patch}
 const bytes=JSON.stringify(saved)
 assert(stadiumTrain(saved,advance))
 assert.equal(JSON.stringify(saved),bytes)
}
assert.equal(stadiumTrain(c,advance),undefined)
assert.equal(c.place,'arena');assert.equal(c.date,opening+6)
assert.equal(c.civic.express.id,821)
assert.equal(trainPosition(arenaTrainTime(c)),0)
assert.equal(doorTravel(arenaTrainTime(c)),1)
assert(trainPosition(arenaTrainTime(c,c.date+12))>0)
assert.deepEqual(c.civic.express.passengers,['player'])
assert(can(c.x,c.z))
assert(away(c))
const match=homeFixture(c)
assert.equal(match.round,1)
assert.equal(match.at,c.next+4*1440)
assert.equal(guestPass(c),null)
assert.match(issueTicket({...c,cash:1},321),/yetersiz/)
assert.match(issueTicket(c,817),/seç/)
assert.equal(c.cash,initial)
assert.match(issueTicket(c,321),/Sofia/)
assert.match(issueTicket(c,324),/zaten/)
issueTicket(c,'tour');issueTicket(c,'tour')
assert(tourPass(c));assert(!tourPass({...c,date:c.date+1440}))
assert.equal(c.cash,initial-seatPrice-tourPrice)
assert.equal(guestPass(c).id,321)
assert.match(wear(c,'support',true),/Arena/)
assert.notEqual(wearing(c),'support')
wear(c,'support',{name:'Azure Arena',arena:true})
assert.equal(wearing(c),'support')
assert.equal(c.cash,initial-seatPrice-tourPrice-outfit('support').price)
const saved=JSON.parse(JSON.stringify(c))
assert.equal(guestPass(saved).id,321)
assert(!matchGuest(saved),'The ticket is for the next home game')
assert.match(wear(saved,'kit'),/giydin/)
assert.match(wear(saved,'support'),/giydin/)
assert.equal(saved.cash,c.cash)
assert.equal(saved.supportClub,c.club)
advance(c,c.next-c.date)
assert.equal(stadiumTrain(c,advance),undefined)
assert.equal(c.place,'street')
assert.equal(c.date,c.next)
assert.equal(c.civic.express.toArena,false)
settle(c,simulate(c))
assert.equal(guestPass(c).at,c.next)
assert.equal(guestPass(c).foe,opponent(c))
assert(!away(c))
skip(c)
const forfeit=structuredClone(c)
settle(c,simulate(c))
assert(!guestPass(c));assert.equal(c.arena.last.id,321)
assert(c.news.some(text=>text.includes('Sofia Laurent')))
const result=settle(forfeit,{score:[0,3],note:3,goals:0,assists:0,passes:0,forfeit:true})
assert(!forfeit.arena.last&&!forfeit.arena.guest)
assert(forfeit.news.some(text=>text.includes('iade')))
assert(result)
assert.equal(homeFixture({...c,round:7}),undefined)

for(let club=0;club<8;club++)for(let round=0;round<7;round++){
 const c={club,round,date:3000,season:1,next:3100}
 const atHome=!away(c),home=homeFixture(c)
 assert.equal(gatesOpen(c),atHome)
 assert.equal(standFill({...c,date:c.next-gateMinutes}),0)
 assert.equal(standFill({...c,date:c.next-gateMinutes/2}),atHome?.5:0)
 assert.equal(standFill({...c,date:c.next}),atHome?1:0)
 assert.equal(standFill({...c,date:c.next},true),1)
 if(atHome)assert.equal(home.round,round)
 if(home){
  const game={...c,round:home.round}
  assert(!away(game))
  assert.equal(opponent(game),home.foe)
 }
 for(const film of [false,true]){
  const flow=fanSchedule(c,film)
  assert.equal(new Set(flow.map(t=>t.id)).size,flow.length)
  if(!film&&atHome){
   assert.equal(new Set(flow.map(t=>greeting(c,t))).size,flow.length)
   assert(flow.some(t=>t.stages[0].action==='alight'))
   assert(flow.every(t=>t.scan+2.82<=gateMinutes/1.1))
  }
  for(const trip of flow){
   assert(byId.has(trip.id)&&backgrounds[trip.id]&&portraitCasting(trip.id))
   if(!film&&!atHome)assert(!trip.stages.some(s=>s.action==='scan'))
   if(!film)for(const v of trip.stages.filter(s=>s.action==='alight'||s.action==='board')){
    const station=arenaTrainTime(c,atHome?c.next-gateMinutes:0)
    for(const dt of [v.start,v.end])assert(doorTravel(station+1.1*(trip.start+dt))>.99)
   }
   for(let t=trip.start+.04;t<trip.end;t+=.18){
    const q=sampleTrip(trip,t)
    if(q.action==='inside'||q.action==='turnstile'||q.action==='board'||q.action==='alight')continue
    assert(can(q.x,q.z),'Fan '+trip.id+' meets an obstacle at '+[q.x,q.z])
    if(film&&t>=0&&t<=7)assert(Math.abs(q.x-coachCentre(t))>=6.27||Math.abs(q.z-coachZ)>=1.839,'Fan on the bus lane')
   }
  }
  if(film||atHome)for(let t=0;t<(film?16.4:137);t+=.33){
   const visitors=flow.map(trip=>sampleTrip(trip,t)).filter(Boolean)
   for(let i=0;i<visitors.length;i++)for(const b of visitors.slice(i+1)){
    const a=visitors[i]
    assert(Math.hypot(a.x-b.x,a.z-b.z)>=.53,'Two fans overlap')
   }
  }
 }
}
// Walking to the shop across a timetable boundary must not move an
// existing visitor or make one disappear. The same applies after a save.
for(const date of [990,1080,1170,1260]){
 const c={club:0,round:0,date,season:1,next:3960,civic:{express:{toArena:true,date:820}}}
 const snapshot=m=>fanSchedule(m,false).map(t=>sampleTrip(t,date/1.1)).filter(Boolean)
 assert.deepEqual(snapshot(c),snapshot({...c,date:date-.01}))
}
const guest={...saved,round:1,date:match.at-50,next:match.at}
assert.equal(matchGuest(guest).seat,guestSeat)
assert.match(greeting(guest,{id:805}),/Sofia Laurent/)
assert.match(greeting(guest,{id:214}),/Forma tam olmuş/)
assert.match(greeting(guest,{id:321,invited:true}),/Bilet geldi/)
assert.equal(matchGuest(guest).row,1)
for(const id of gateGuests){
 const state=structuredClone(guest)
 state.arena.guest.id=id
 for(const family of [false,true]){
  const row=frontCast(family,matchGuest(state))
  assert.equal(row[1].identity,id)
  assert.equal(new Set(row.map(p=>p.identity)).size,7)
  assert.deepEqual(row.map(p=>p.identity).filter(n=>n>=731&&n<=733).sort(),family?[731,732,733]:[])
 }
 for(const arrival of [false,true]){
  const schedule=fanSchedule(state,arrival)
  assert.equal(schedule.filter(t=>t.id===id).length,1)
  assert(schedule.find(t=>t.id===id&&t.invited&&t.side===0))
 }
}
assert(fanSchedule(guest,true).some(f=>f.id===321&&f.invited))
recordEntry(guest,321);recordEntry(guest,321)
assert.deepEqual(guest.arena.admission.ids,[321])
assert(!fanSchedule(guest,true).some(f=>f.id===321))
console.log('Stadium · 42 walking routes, 56 fixture schedules, admission and store receipts, return at kickoff and named fan queues passed')
