import assert from 'node:assert/strict'
import {createCareer,chat,report,day,settle,rest,meet,completeTraining} from '../src/career.js'
import {contacts} from '../src/data.js'
import {task,promises} from '../src/threads.js'
import {hasMessage} from '../src/letters.js'
import {plateUp,recipes,settleIn} from '../src/shore.js'
import {careFor} from '../src/cat-care.js'
import {visitShop,merchants} from '../src/shops.js'
import {handover,nextDrink} from '../src/barista.js'
import {keepShot} from '../src/postcards.js'
import {embark} from '../src/voyage.js'
import {topic} from '../src/catch-up.js'
import {choose,challenge,gamePhoto,stage} from '../src/story.js'

const copy=c=>JSON.parse(JSON.stringify(c))
function player(){
 const c=createCareer()
 c.date=612
 c.climate={season:1,sky:0}
 settleIn(c)
 return c
}
const score={score:[2,1],goals:1,assists:1,note:8}
const shot={subject:'boat',src:'data:image/jpeg;base64,/9j/2Q=='}
const actions=new Set(),answers=new Set()
for(const [i,p] of contacts.entries())for(const [j,question] of p[4].entries())for(const k of [1,2]){
 const c=player(),key=i*3+j
 c.talked[i]=j
 const [line,,bonus,reply,event,closing]=question[k]
 const money=c.cash,skills=c.stats.slice()
 assert.ok(!chat(c,i,0))
 assert.ok(chat(c,i,k))
 assert.equal(c.chats[i][0][1],line)
 assert.equal(c.chats[i][0][2],reply)
 assert.deepEqual(c.stats,skills)
 assert.equal(c.cash,money)
 const active=task(c,key)
 assert.equal(active.event,event)
 assert.equal(promises(c,i).length,1)
 assert.equal(hasMessage(c,i),false)
 assert.ok(!report(c,key))
 chat(c,i,k)
 assert.equal(c.chats[i].length,1)
 actions.add(event)
 switch(event){
  case 'study':visitShop(c,merchants.find(s=>s.id==='books'));break
  case 'feed':careFor(c);assert.ok(!task(c,key).ready);careFor(c,true);break
  case 'cook':plateUp(c,{recipe:recipes[0],grade:2,phase:'done'});break
  case 'serve':handover(c,{phase:'delivered',day:day(c),work:true,index:0,kind:nextDrink(c),stars:3});break
  case 'boat':{
   const old=copy(c)
   assert.equal(keepShot(c,shot,c.date,()=>false),undefined)
   assert.deepEqual(copy(c),old)
   keepShot(c,{...shot,subject:'bridge'})
   assert.ok(!task(c,key).ready)
   assert.ok(keepShot(c,shot))
   break
  }
  case 'guest':embark(c,0);assert.ok(!task(c,key).ready);embark(c,i);break
  case 'sleep':
   rest(c,'sleep',359);assert.ok(!task(c,key).ready)
   rest(c,'sleep',360);break
  case 'bench':case 'lunch':case 'together':{
   const n={bench:0,lunch:1,together:3}[event]
   meet(c,(i+1)%6,n,n===3)
   assert.equal(task(c,key).ready,false)
   meet(c,i,n,n===3);break
  }
  case 'match':case 'contribute':
   settle(c,{...score,forfeit:true})
   assert.ok(!task(c,key).ready)
   if(event==='contribute'){
    settle(c,{...score,goals:0,assists:0})
    assert.ok(!task(c,key).ready)
   }
   settle(c,score)
   break
  default:
   c.hand=1
   completeTraining(c,event,'club',5)
   assert.ok(!task(c,key).ready)
   delete c.hand
   completeTraining(c,event,['stretch','bike'].includes(event)?'gym':'club',4)
 }
 const loaded=copy(c)
 assert.ok(task(loaded,key).ready,event)
 assert.ok(hasMessage(loaded,i))
 const before=loaded.cash
 assert.ok(report(loaded,key))
 if(bonus==='money')assert.equal(loaded.cash,before+1200)
 assert.equal(loaded.chats[i].at(-1)[2],closing)
 answers.add(closing)
 if(event==='boat'){
  const m=loaded.chats[i].at(-1)
  assert.equal(m[3].photo,loaded.postcards.photos[0].id)
  assert.doesNotMatch(m[1],/\/5/)
 }
 assert.equal(promises(loaded,i).length,0)
 const current=structuredClone(loaded)
 assert.ok(!report(loaded,key))
 assert.deepEqual(loaded,current)
}
assert.equal(actions.size,18)
assert.equal(answers.size,36)
{
 const c=player()
 chat(c,0,1)
 chat(c,2,1)
 chat(c,3,1)
 completeTraining(c,'rondo','club',2)
 for(const i of [0,2,3])assert.ok(report(c,i*3))
 assert.equal(c.stats[2],player().stats[2]+3)
}
for(let i=0;i<6;i++){
 const c=player(),topics=new Set()
 c.talked[i]=3
 assert.equal(promises(c,i).length,0)
 assert.equal(hasMessage(c,i),false)
 for(let d=0;d<8;d++){
  c.date=d*1440+500;c.next=c.date+3*1440
  const row=topic(c,i)
  assert.equal(row.length,3)
  topics.add(row[0])
 }
 assert.ok(topics.size>=4)
}
{
 const c=player()
 choose(c,1,2)
 choose(c,0,1)
 challenge(c,2)
 challenge(c,0)
 assert.equal(c.storyBest,2);assert.equal(c.storyTries,2)
 assert.equal(stage(c),2)
 challenge(c,5)
 assert.equal(stage(c),3)
 assert.equal(gamePhoto(c,{...score,forfeit:true}),false)
 assert.equal(stage(c),3)
 assert.ok(gamePhoto(c,score))
 settle(c,score)
 assert.equal(c.storyMatch.round,c.round)
 assert.equal(c.storyMatch.foe,c.results[0].foe)
 assert.equal(gamePhoto(c,score),false)
 assert.equal(stage(c),4)
}
console.log('36 conversations · 18 activities · interrupted actions, wrong companions, payment, save/restore and Side Net match checks passed')
