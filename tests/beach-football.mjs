import assert from 'node:assert/strict'
import {createCareer,advance} from '../src/career.js'
import {timetable} from '../src/households.js'
import {beachPlan,pitchOpen,beachState,beachDate,board,beachField,validSquad,challengeDay,upcomingBeach,goalLimit,gameSeconds,sandStyle} from '../src/beach-plans.js'
import {askAgain,playingOrder,settleBeach,beachError} from '../src/beach-results.js'
import {beachConversation} from '../src/beach-banter.js'
import {meetPerson,conversationPage} from '../src/encounters.js'
import {sandControls} from '../src/beach-controls.js'
import {SandFootball} from '../src/beach-football.js'
import {layouts} from '../src/match-input.js'
import {notesFor} from '../src/diary.js'

const career=()=>Object.assign(createCareer(),{place:'street',x:board.x,z:board.z-1,climate:{sky:0}})
const ids=beachPlan(career()).ids
// Rain, lightning or snow before 16:00 cannot start a dry evening game early.
for(const [day,season] of [[20,0],[45,1],[10,3]]){
 const c=career()
 c.climate={season}
 c.date=day*1440+956
 const e=beachPlan(c)
 assert.ok(e.open&&e.start-c.date<61)
 assert.equal(pitchOpen(c,e),false)
 for(const id of e.ids){
  const p=timetable(c,id)
  assert.ok(p.game?.waiting)
  assert.match(p.label,/Havanın açılmasını/)
 }
 c.date=day*1440+965
 assert.ok(pitchOpen(c,e))
 for(const id of e.ids){
  const p=timetable(c,id)
  assert.equal(p.game?.waiting,false)
  assert.match(p.label,/ısınıyor/)
 }
 c.date=e.end
 assert.ok(!pitchOpen(c,e))
}
const play=(more={})=>new SandFootball(ids,{seed:1849,human:true,...more})

// The same control sequence is integrated at fixed simulation steps, even
// when direction changes and button releases land between render frames.
function sequence(hz,layout){
 const g=play(),input=sandControls(g,layout),k=layouts[layout]
 const wait=s=>{for(let j=0;j<Math.round(s*hz);j++){input.axes();g.step(1/hz)}}
 wait(1.4)
 input.control(k.pass,true)
 input.control(k.pass,true)
 wait(.1)
 assert.equal(g.passer,g.hero)
 input.control(k.pass,false)
 wait(.4)
 assert.equal(g.hero.passes,1)
 assert.equal(g.owner,g.players[0])
 const x=g.hero.x
 input.control(k.right,true)
 input.control(k.run,true)
 wait(.4)
 assert.ok(g.hero.x>x+.96,'movement away from the ball')
 input.control(k.pass,true)
 input.control(k.pass,false)
 input.control(k.right,false)
 input.control(k.run,false)
 wait(1.3)
 input.control(k.shoot,true);wait(.3)
 input.control(k.shoot,false)
 wait(3.6)
 return {score:g.score,goals:g.goals,ball:g.ball,players:g.players,elapsed:g.elapsed}
}
const reference=sequence(30,0)
for(const layout of [0,1])for(const hz of [30,60,120])assert.deepEqual(sequence(hz,layout),reference)
for(const [i,k] of layouts.entries()){
 const g=play(),input=sandControls(g,i)
 g.step(1.33)
 input.control(k.shoot,true);input.control('Space',true)
 g.step(.22)
 assert.ok(g.control.power>.39)
 input.control(k.shoot,false)
 assert.equal(g.control.shot,null)
 input.control('Space',false)
 g.step(.01)
 assert.equal(g.hero.shots,1)
 assert.ok(g.ball.vx>9)
 input.release()
 assert.equal(g.control.power,0)
 assert.equal(g.control.held,false)
}

function strike(z,y=0){
 const g=play()
 g.step(1.4)
 g.kick(g.hero,7,0,11,0)
 Object.assign(g.ball,{x:beachField.half-.2,z,y,vx:11,vz:0,vy:0})
 g.elapsed=gameSeconds-.01
 return g
}
{
 const g=strike(0)
 g.step(2/120)
 assert.equal(g.done,undefined)
 assert.equal(g.remaining,0)
 g.step(.22)
 assert.equal(g.phase,'goal')
 assert.deepEqual(g.score,[1,0])
 g.step(3)
 assert.ok(g.done)
}
for(const [z,y] of [[beachField.goal,0],[0,beachField.bar-beachField.radius]]){
 const g=strike(z,y)
 g.step(.11)
 assert.equal(g.score[0],0)
 assert.ok(g.ball.vx<0)
}
{
 const g=strike(1.35)
 g.elapsed=5;g.step(.17)
 assert.equal(g.phase,'out')
 assert.equal(g.out.label,'Kale vuruşu')
 g.step(.75)
 assert.equal(g.owner.side,1)
 assert.equal(g.phase,'play')
}

// Equalisers alternate the kick-taker on both sides, independently of
// which pair scored the first goal. No two players share a starting mark.
for(const first of [0,1]){
 const g=play(),kicks=[[g.owner.i],[]]
 for(const side of [first,1-first,first,1-first]){
  g.last=g.players[side*2]
  g.scoreGoal(side)
  g.step(1.8)
  assert.equal(g.phase,'ready')
  assert.equal(g.owner.side,1-side)
  kicks[g.owner.side].push(g.owner.i)
  assert.equal(new Set(g.players.map(p=>p.x+'/'+p.z)).size,4)
  for(const p of g.players)assert.ok(p.dir*p.x<0)
 }
 assert.equal(kicks[0][0],kicks[0][2])
 for(const [a,b] of kicks)assert.notEqual(a,b)
}
{
 const events=[]
 const g=play({emit:k=>events.push(k)})
 g.step(1.48)
 const p=g.players[2]
 g.kick(g.hero,7,0,9,1.3)
 g.lock=0
 Object.assign(g.ball,{x:p.x-.205,z:p.z,y:.69,vx:9,vz:0})
 g.contest()
 assert.equal(g.last,p)
 assert.ok(!g.owner&&!g.shooter&&g.ball.vx<0)
 assert.equal(events.at(-1),'block')
 g.step(.04)
 assert.equal(events.filter(k=>k==='block').length,1)
}

const outcomes=new Set()
let goals=0,shots=0,shortGames=0
for(let seed=1;seed<=64;seed++){
 const g=play({human:false,seed:seed*179})
 g.step(121)
 assert.ok(g.done)
 assert.ok(g.score.every(n=>n>=0&&n<=goalLimit))
 assert.ok(Math.max(...g.score)===goalLimit||g.remaining===0)
 assert.equal(g.goals.length,g.score[0]+g.score[1])
 assert.equal(g.players.reduce((n,p)=>n+p.goals,0),g.goals.filter(k=>!k.own).length)
 assert.ok(g.players.every(p=>Number.isFinite(p.move+p.x+p.z)&&Math.abs(p.x)<=beachField.half&&Math.abs(p.z)<=beachField.width))
 outcomes.add(g.score.join('-'))
 shortGames+=+(g.remaining>0)
 shots+=g.players.reduce((n,p)=>n+p.shots,0)
 goals+=g.goals.length
}
assert.ok(outcomes.size>=6&&goals>55&&shots>goals&&shortGames>1)
console.log('Beach football · two layouts at 30/60/120 Hz, pass, shot, post, restarts and last kick passed ·',outcomes.size,'scores in 64 simulations,',goals,'goals,',shots,'shots')

{
 const c=career(),names=new Set(),crews=new Set(),captains=new Set(),partners=new Map()
 for(let d=0;d<112;d++){
  const e=beachPlan(c,d)
  assert.ok(e.open&&validSquad(e.ids))
  c.date=e.start
  assert.equal(beachDate(c),d)
  for(const [slot,id] of e.ids.entries()){
   names.add(id)
   if(slot%2===0)captains.add(id)
   if(!partners.has(id))partners.set(id,new Set())
   partners.get(id).add(e.ids[slot^1])
   const p=timetable(c,id)
   assert.equal(p.key,'break')
   assert.equal(p.game.sandSlot,slot)
   assert.equal(p.breakAt,p.game)
   assert.ok(p.game.at>=p.open&&p.game.end<p.close)
   assert.ok(!p.meeting||p.meeting.end<=p.game.at||p.meeting.at>=p.game.end)
   assert.ok(beachConversation(c,id).line)
  }
  crews.add(e.ids.join())
  c.date=e.end
  for(const id of e.ids)assert.ok(!timetable(c,id).game)
 }
 assert.equal(names.size,15)
 assert.deepEqual(new Set([...names].map(sandStyle)),new Set(['wing','cover','pivot','finish']))
 assert.equal(crews.size,42)
 assert.deepEqual(captains,names)
 for(const group of partners.values())assert.ok(group.size>=3,'Everybody must play with different teammates')
}
{
 const c=career(),e=beachPlan(c)
 assert.equal(e.start,615)
 assert.equal(beachState(c),'soon')
 assert.equal(beachError(c),'')
 c.date=e.start
 assert.equal(beachState(c),'now')
 for(const sky of [3,4,5,6]){
  c.climate.sky=sky
  assert.equal(beachState(c),'rain')
  assert.ok(!upcomingBeach(c))
  for(const id of e.ids)assert.equal(timetable(c,id).game,undefined)
 }
 c.climate.sky=1
 c.civic={medicalLeave:{234:607}}
 assert.equal(beachState(c),'absent')
 assert.ok(!timetable(c,212).game)
 assert.ok(upcomingBeach(c).day>e.day)
 delete c.civic.medicalLeave[234]
 assert.equal(beachState(c),'now')
 c.civic.rescue={id:236,at:c.date}
 assert.equal(beachState(c),'absent')
 delete c.civic.rescue
 c.outing={i:2}
 assert.match(beachError(c),/buluşma/)
 c.outing=null;c.next=c.date+20
 assert.match(beachError(c),/takım otobüsüne/)
}

for(const side of [0,1,-1]){
 const c=career(),event=beachPlan(c)
 const g=new SandFootball(playingOrder(event,side),{human:side>=0,seed:152})
 advance(c,event.start-c.date)
 assert.ok(!settleBeach(c,event,side,g))
 assert.ok(!c.sandGames)
 g.step(120)
 const r=settleBeach(c,event,side,g)
 assert.equal(c.date,event.start+22)
 assert.equal(c.goals+c.assists+c.apps,0)
 assert.equal(c.sandGames.played,+(side>=0))
 assert.deepEqual(r.score,side===1?g.score.slice().reverse():g.score)
 assert.deepEqual(r.score,[0,1].map(n=>r.timeline.filter(goal=>goal.side===n).length))
 assert.deepEqual(r.timeline.map(g=>g.id),g.goals.map(g=>g.id))
 assert.ok(r.timeline.every((g,i)=>g.at>=0&&g.at<=gameSeconds&&(!i||g.at>=r.timeline[i-1].at)))
 assert.equal(r.goals,r.timeline.filter(g=>g.id===0&&!g.own).length)
 assert.equal(r.assists,r.timeline.filter(g=>g.assist===0).length)
 assert.equal(notesFor(c,0)[0].mark,'shirt')
 assert.equal(beachState(c),'done')
 const snapshot=JSON.stringify(c)
 assert.ok(!settleBeach(c,event,side,g))
 assert.equal(JSON.stringify(c),snapshot)
 assert.ok(!askAgain(c,4))
 if(side<0){
  assert.equal(c.xp,0)
  assert.ok(!askAgain(c,0))
  continue
 }
 const id=event.ids[side?0:2]
 meetPerson(c,id,true)
 const greeting=conversationPage(c,id,'hello')
 assert.ok(greeting.onSand)
 assert.equal(greeting.sand.action,'sand:again:0')
 assert.ok(!conversationPage(c,id,'hello').onSand)
 assert.ok(conversationPage(c,id,'sand').onSand)
 assert.equal(challengeDay(c),1)
 assert.ok(askAgain(c,0))
 assert.ok(!askAgain(c,0))
 const next=JSON.parse(JSON.stringify(c))
 advance(next,1440+600-next.date)
 const challenge=beachPlan(next)
 assert.ok(challenge.repeat)
 assert.equal(challenge.minute,615)
 assert.deepEqual(challenge.ids,event.ids)
 assert.ok(!beachPlan(next,2).repeat,'a missed game cannot take over the rest of the week')
 assert.ok(beachConversation(next,id).line.includes('Rövanş'))
 const rematch=play()
 rematch.step(111)
 advance(next,challenge.start-next.date)
 assert.ok(settleBeach(next,challenge,side,rematch))
 assert.deepEqual(beachPlan(next).ids,event.ids,'the board lists the rematch players, not the cancelled fixture')
 assert.equal(next.sandGames.played,2)
}
{
 // Two defenders, a scorer and a substitute remember the same goal
 // after a reload. The hero's assist has ID zero and must be retained.
 const c=career()
 advance(c,650-c.date)
 const round={ids:[234,212,215,236],side:1,day:0,score:[0,1],goals:0,assists:1,passes:3,decisive:215,
  timeline:[{side:1,id:215,at:69,assist:0,range:6.1,wide:false}]}
 c.sandGames={rounds:[round]}
 const playLine=(c,id)=>{
  meetPerson(c,id,true)
  const card=conversationPage(c,id,'sand')
  assert.ok(card.sand.moment)
  const detail=conversationPage(c,id,'sandPlay')
  assert.equal(detail.line,card.sand.moment.line)
  assert.ok(!/undefined|null/.test(detail.line))
  return card.sand.moment
 }
 const replies=round.ids.map(id=>playLine(c,id))
 assert.equal(new Set(replies.map(r=>r.line)).size,4)
 assert.ok(replies.every(r=>r.ask.includes('0–1')&&r.line.includes('Süre')))
 assert.match(replies[2].line,/Pası tam önüme/)
 assert.match(replies[3].line,/hizasındaydım/)
 const copy=JSON.parse(JSON.stringify(c))
 assert.deepEqual(round.ids.map(id=>playLine(copy,id)),replies)
 round.goals=1;round.assists=0
 Object.assign(round.timeline[0],{id:0,assist:215})
 assert.match(playLine(c,215).line,/Topu sana/)
 Object.assign(round.timeline[0],{id:234,own:true,assist:undefined})
 assert.match(playLine(c,234).line,/bizim ağda/)
 round.timeline=[];round.score=[0,0];round.shots=[[215,3],[0,0]]
 assert.match(playLine(c,215).line,/3 kere/)
 assert.match(playLine(c,236).line,/pası/)
 delete round.timeline
 assert.equal(beachConversation(c,234).moment,undefined)
}
function winInvitation(c){
 const e=beachPlan(c)
 advance(c,e.start-c.date)
 const g=play()
 g.step(111)
 assert.ok(settleBeach(c,e,0,g))
 assert.ok(askAgain(c,e.day))
}
{
 // At the start of a regular career day two is rainy in the morning,
 // but the afternoon game can go ahead. It must not cancel day three.
 const c=career()
 delete c.climate
 winInvitation(c)
 const previous=c.sandGames.rounds[0]
 assert.equal(previous.againOn,2)
 const extra=beachPlan(c,1)
 assert.ok(extra.open&&!extra.repeat)
 advance(c,extra.start-c.date)
 const g=new SandFootball(extra.ids,{human:true})
 g.step(117)
 assert.ok(settleBeach(c,extra,0,g))
 assert.ok(!askAgain(c,extra.day))
 advance(c,2880+590-c.date)
 assert.equal(beachPlan(c).repeat,previous)
 assert.deepEqual(beachPlan(c).ids,ids)
 advance(c,111)
 assert.equal(previous.resolved,'missed')
 assert.ok(notesFor(c,2).some(n=>n.title==='Rövanşa yetişemedim'))
 advance(c,1)
 assert.equal(notesFor(c,2).filter(n=>n.title==='Rövanşa yetişemedim').length,1)
 assert.ok(!beachPlan(c,3).repeat)
}
for(const absent of [true,false]){
 const c=career()
 winInvitation(c)
 const promise=c.sandGames.rounds[0]
 if(absent)c.civic={medicalLeave:{234:1450}}
 else c.climate.sky=3
 advance(c,1440+590-c.date)
 assert.equal(promise.moved,absent?234:'weather')
 assert.equal(promise.againOn,2)
 const note=notesFor(c,1).find(n=>n.title==='Plaj rövanşı ertelendi')
 assert.ok(note)
 assert.ok(note.detail.includes(absent?'Jade':'Hava'))
 if(absent)assert.ok(note.detail.includes('Gün 3'))
 delete c.civic;c.climate.sky=0
 assert.ok(!beachPlan(c).repeat)
 advance(c,1440)
 assert.equal(beachPlan(c).repeat,promise)
 assert.ok(beachConversation(c,234).line.includes('Rövanş'))
}
{
 const c=career()
 winInvitation(c)
 c.climate.sky=5
 c.next=12*1440
 for(let i=1;i<=8;i++){
  advance(c,i*1440+530-c.date)
  if(i>=2&&i<7)assert.equal(notesFor(c,i).filter(n=>n.title.includes('rövanş')).length,0,'Do not repeat a weather warning every morning')
 }
 assert.equal(c.sandGames.rounds[0].resolved,'cancelled')
 assert.ok(notesFor(c,7).some(n=>n.title==='Plaj rövanşı iptal oldu'))
}
console.log('Beach fixtures · 112 days, 15 locals, rain, snow, illness, watching, attendance, scoring, promises and reload passed')
