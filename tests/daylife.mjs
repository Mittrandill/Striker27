import assert from 'node:assert/strict'
import {Object3D} from 'three'
import {Routines} from '../src/routines.js'
import {forecast} from '../src/climate.js'
import {timetable} from '../src/households.js'
import {counterGreeting,selectActivity} from '../src/daylife.js'

import {people} from '../src/cast-list.js'
import {greeting} from '../src/neighbour-talk.js'
import {exchange} from '../src/meetup-talk.js'
import {conversationPage,meetPerson} from '../src/encounters.js'
import {lifeStory} from '../src/directory.js'
const points=[[-4,20],[4.15,23],[25,2],[29.9,-3.8],[3,-2.55],[-16.2,-36.5]]
const career=()=>({date:512,next:3960,civic:{},positions:{},x:-6.54,z:23.21,climate:{season:0,sky:0}})
function world(c,ids=points.map((_,i)=>320+i)){
 const walkers=ids.map((id,i)=>{
  const [x,z]=points[i]
  return {id,i,x,z,friend:id>=320&&id<=325,spot:{},q:{root:new Object3D()}}
 })
 const w={walkers,c,walls:[],hot:[],streets:{line:{v:{hidden:true},state:{},waiting:new Map(),jump(){}},moving:[]}}
 const r=new Routines(w)
 w.paths=r.nav.paths
 return r
}
for(const id of [200,231,240,810,818]){
 const staff={id}
 assert.ok(counterGreeting(staff,true,.03,540))
 for(let j=0;j<100;j++)counterGreeting(staff,true,.03,540+.033*j)
 assert.ok(!counterGreeting(staff,true,.02,544))
 assert.ok(!counterGreeting(staff,true,.02,560))
 counterGreeting(staff,false,.03,560)
 assert.ok(counterGreeting(staff,true,.03,561))
 counterGreeting(staff,false,.03,562)
 assert.ok(!counterGreeting(staff,true,.03,563))
 assert.ok(counterGreeting(staff,true,.03,525))
}
for(const [i] of points.entries()){
 const places=new Set(),times=new Set()
 for(let d=0;d<21;d++){
  const c=career()
  c.date=d*1440+600
  const a=timetable(c,320+i)
  times.add(a.lunch)
  assert.equal(a.key,'work')
  c.date=d*1440+a.lunch
  const stop=timetable(c,320+i)
  assert.equal(stop.key,'break')
  places.add(stop.label)
  c.climate.sky=3
  const rainy=timetable(c,320+i)
  assert.ok(rainy.wet)
  assert.doesNotMatch(rainy.label,/Parkı|Sahil|İskele/)
  c.date=d*1440+a.resume
  assert.equal(timetable(c,320+i).key,'work')
  c.date=d*1440+1438
  assert.equal(timetable(c,320+i).key,'home')
 }
 assert.ok(places.size>=6&&times.size>=10)
}
{
 const c=career()
 const seen=new Set()
 let previous,ball=0
 for(c.date=450;c.date<1230;){
  const state=selectActivity(c,320,forecast(c),previous,0)
  assert.notEqual(state.kind,previous?.kind)
  assert.notEqual(state.kind,previous?.before)
  if(state.kind==='touch'){
   assert.ok(c.date-ball>132&&state.until-c.date<=7.11)
   ball=c.date
  }
  seen.add(state.kind)
  previous=state
  c.date=state.until
 }
 assert.ok(seen.size>=7)
}
{
 const c=career(),r=world(c)
 const left=r.people[0],right=r.people[1]
 // A pair, a paused walker and a walk in progress all survive the same save.
 right.x=-2;right.z=20;right.q.root.position.set(-2,0,20)
 left.peer=right;right.peer=left
 for(const o of [left,right]){
  o.interlude={start:c.date-2,until:c.date+5,kind:'chat',workAt:487,wet:false}
  o.resting=true
 }
 const walking=r.people[2]
 walking.interlude={start:c.date,until:c.date+21,kind:'walk',walkAt:c.date,wet:false}
 assert.ok(r.walk(walking,{x:21.15,z:3.38},'pause','Yürüyüş'))
 r.snapshot()
 const resumed=world(JSON.parse(JSON.stringify(c)))
 assert.equal(resumed.people[0].peer,resumed.people[1])
 assert.equal(resumed.people[1].peer,resumed.people[0])
 assert.equal(resumed.people[0].interlude.workAt,487)
 assert.equal(resumed.people[1].x,-2)
 assert.equal(resumed.people[1].spot.x,-2)
 assert.equal(resumed.people[2].agenda.step.kind,'pause')
 assert.equal(resumed.people[2].interlude.walkAt,c.date)
 resumed.people[0].chatting=true
 resumed.update(.03)
 assert.ok(!resumed.people[1].peer)
 assert.equal(resumed.people[1].activity!==undefined,true)
 r.accompany(walking)
 assert.equal(walking.agenda.step,null)
 assert.equal(walking.interlude,null)
 walking.x-=2
 r.release(walking)
 assert.equal(walking.agenda.step.kind,'post')
 c.date+=180
 const later=world(c)
 assert.ok(!later.people[0].peer)
 assert.ok(!later.people[2].interlude)
}
{
 const c=career(),r=world(c),o=r.people[0]
 c.date=o.agenda.plan.lunch+24;r.update(.1)
 assert.ok(o.atStop&&o.interlude)
 assert.equal(o.activity,o.agenda.plan.label)
 assert.equal(o.interlude.kind,o.agenda.plan.breakAt.activity)
 r.snapshot()
 const saved=world(JSON.parse(JSON.stringify(c))),s=saved.people[0]
 assert.ok(s.atStop)
 assert.equal(s.interlude.kind,o.interlude.kind)
 const p=s.agenda.plan
 saved.w.c.date=p.resume
 saved.update(.1)
 assert.equal(s.agenda.plan.key,'work')
 assert.ok(!s.atStop)
}
const scenes=new Set(),lines=new Set()
for(let d=0;d<28;d++)for(const sky of [0,3]){
 const c=career()
 c.date=d*1440+959;c.climate.sky=sky
 const rooms=new Map()
 for(const p of people){
  const a=timetable(c,p.id)
  if(!a.meeting)continue
  const m=a.meeting,b=timetable(c,m.other).meeting
  assert.ok(b&&b.other===a.id&&m.room===b.room,p.id+' meeting day '+d)
  assert.ok(Math.min(m.end,b.end)-Math.max(m.at,b.at)>28)
  if(d<7&&sky===0){
   const clock={...c,date:d*1440+Math.max(m.at,b.at)+.1}
   const actor={id:p.id,agenda:{plan:timetable(clock,p.id)},atStop:true}
   assert.equal(exchange(actor).met,false)
   assert.match(greeting(clock,p.id,actor,0),/buluşmak/)
   actor.peer={id:m.other}
   const topic=exchange(actor)
   assert.ok(topic?.met&&topic.line.length>50&&topic.reply.length>50)
   assert.equal(topic.id,m.other)
   assert.ok(!lines.has(topic.line))
   lines.add(topic.line)
   scenes.add(topic.title)
   meetPerson(clock,p.id,true)
   const opening=conversationPage(clock,p.id,'hello',actor)
   assert.equal(opening.line,topic.line)
   opening.together=true
   assert.ok(lifeStory(p.id,opening,true,true).includes('hearFriend:'+m.other))
   const second=conversationPage(clock,p.id,'side',actor)
   assert.ok(lifeStory(p.id,second,true,true).includes(topic.reply))
  }
  if(!rooms.has(m.room))rooms.set(m.room,[])
  rooms.get(m.room).push(p.id)
 }
 assert.equal(rooms.size,4)
 for(const members of rooms.values())assert.equal(members.length,2)
}
assert.equal(scenes.size,28)
assert.equal(lines.size,56)
{
 const c=career()
 c.date=953;c.z=14.81
 const r=world(c)
 for(let j=0;j<14;j++){r.update(.12);c.date+=.132}
 const [a,b]=r.people
 assert.ok(a.atStop&&b.atStop)
 assert.equal(a.peer,b)
 assert.equal(b.peer,a)
 c.climate.sky=3
 r.update(1)
 assert.ok(!a.peer&&!b.peer)
 assert.equal(a.agenda.plan.breakAt.room,'cafe')
 assert.equal(a.agenda.plan.breakAt.room,b.agenda.plan.breakAt.room)
}
{
 // An interrupted visit must not be resurrected by loading a save.
 const ids=[236,232],c=career()
 c.date=3*1440+953
 c.climate.sky=3
 const r=world(c,ids),[nico,oscar]=r.people
 r.update(.01)
 assert.equal(nico.peer,oscar)
 r.snapshot()
 const before=world(structuredClone(c),ids)
 assert.equal(before.people[0].peer,before.people[1])
 assert.equal(before.people[0].lastMeeting.id,232)
 c.civic.rescue={id:236,at:c.date}
 nico.aboard=true
 r.update(.8)
 assert.equal(oscar.agenda.plan.key,'work')
 assert.ok(!oscar.peer)
 assert.match(greeting(c,232,oscar,1),/Nico.+ambulans/)
 delete c.civic.rescue
 nico.aboard=false
 nico.discharged=c.date
 c.civic.medicalLeave={236:c.date}
 r.update(.8)
 assert.equal(nico.agenda.step.kind,'home')
 assert.match(greeting(c,232,oscar,1),/Nico.+dinlensin/)
 r.snapshot()
 const resume=world(structuredClone(c),ids),[patient,friend]=resume.people
 assert.equal(patient.agenda.step.kind,'home')
 assert.ok(friend.agenda.plan.meeting.cancelled&&!friend.atStop)
 resume.w.c.date+=175
 resume.update(.01)
 assert.ok(patient.closed&&patient.agenda.plan.recovering)
 assert.match(patient.activity,/dinleniyor/)
 resume.snapshot()
 const loaded=world(structuredClone(resume.w.c),ids)
 assert.ok(loaded.people[0].closed)
 loaded.w.c.date=4*1440+590
 loaded.update(.1)
 assert.equal(loaded.people[0].agenda.plan.key,'work')
 assert.ok(!loaded.people[0].closed&&!loaded.people[0].agenda.plan.recovering)
 assert.equal(loaded.w.c.civic.medicalLeave[236],undefined)
}
console.log('Live routines · 126 rotating breaks, 28 paired scenes, 56 voices, weather, cooldowns, medical leave and resume passed')
