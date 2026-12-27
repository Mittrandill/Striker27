import assert from 'node:assert/strict'
import {createCareer,away,opponent} from '../src/career.js'
import {systems,roleSlot,positionName,approaches,clubSystem} from '../src/formations.js'
import {clubs} from '../src/data.js'
import {briefingPlan} from '../src/coach-talk.js'
import {teamRoute,changingRoom,meeting,sessions} from '../src/training.js'
import {wear,wearing,streetwear} from '../src/wardrobe.js'
import {teamRoom,lineup} from '../src/ui.js'
const first=createCareer()
Object.assign(first,{...changingRoom,place:'street',name:'Alex Rowan'})
assert.equal(teamRoute(first,'stretch').id,'teamRoom')
assert.match(teamRoom(first),/prepareTeam/)
assert.match(lineup(first,false),/prepareMatch/)
assert.doesNotMatch(lineup(first,true),/prepareMatch/)
assert.doesNotMatch(lineup(first,false,0,undefined,true),/prepareMatch/)
for(const s of sessions(first)){
 if(s.key==='ball')first.training.excused.push('fitness')
 first.date=s.close-.01
 for(const task of s.ids){
  const before=structuredClone(first)
  const plan=briefingPlan(first,'team')
  assert.equal(plan.shots[2].speaker,'Marco Serra')
  assert.equal(plan.shots.at(-1).id,'exit')
  assert.deepEqual(first,before)
  first.training.done.push(task)
 }
}
assert.equal(briefingPlan(first,'team'),null)
for(const id of ['suit','ferry','brick']){
 first.closet=['suit']
 wear(first,id)
 assert.equal(wearing(first),id)
 assert.equal(briefingPlan(first,'change').out,true)
 wear(first,'kit')
 assert.equal(teamRoute(first,'stretch').x,meeting.x)
 assert.equal(briefingPlan(first,'change').out,false)
 assert.equal(streetwear(JSON.parse(JSON.stringify(first))),id)
 wear(first,streetwear(first))
 assert.equal(wearing(first),id)
}
const roles=new Set()
for(const [formation,shape] of systems.entries())for(const role of [0,1,2])for(const trust of [0,100])for(const [approach,plan] of approaches.entries()){
 const c=Object.assign(createCareer('Evan Holt',role,formation,17),{formation,approach,trust,round:formation%7})
 const copy=structuredClone(c)
 const m=briefingPlan(c,'match')
 assert.deepEqual(c,copy)
 const foe=opponent(c)
 assert.ok(m.heading.includes(clubs[foe][0]))
 assert.ok(m.shots[2].label.includes(systems[clubSystem(foe)].name))
 assert.equal(m.shots[2].speaker,'Adrian Cole')
 assert.ok(m.shots[3].label.includes(plan.name))
 assert.ok(m.shots[4].label.includes(positionName(shape,roleSlot(role))))
 assert.ok(m.shots[4].label.includes(trust?'İlk 11':'57. dakika'))
 assert.ok(m.shots[4].line.startsWith('Evan, '))
 assert.ok(m.shots.at(-1).label.includes(away(c)?'otobüsü':'tüneli'))
 assert.doesNotMatch(JSON.stringify(m),/undefined|NaN/)
 roles.add(shape.roles[roleSlot(role)])
}
console.log('Locker · both training days, change and restore, 144 match talks across '+roles.size+' roles, substitutes and starters passed')
