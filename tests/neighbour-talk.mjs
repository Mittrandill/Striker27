import assert from 'node:assert/strict'
import {people,byId} from '../src/cast-list.js'
import {createCareer} from '../src/career.js'
import {meetPerson,answerPerson,conversationPage,residentsToVisit,stories,about} from '../src/encounters.js'
import {greeting,localVoice} from '../src/neighbour-talk.js'
import {lifeStory} from '../src/directory.js'

const lines=new Set(),heard=new Set()
for(const {id,name} of people){
 const c=createCareer()
 const v=localVoice(c,id)
 assert.ok(v.intro.length>20&&!lines.has(v.intro),name)
 lines.add(v.intro)
 assert.ok(v.tip.length>24&&v.label&&v.action)
 if(v.action.startsWith('contact:'))assert.ok(byId.has(+v.action.slice(8)))
 const n=meetPerson(c,id,true)
 const opening=conversationPage(c,id,'hello')
 assert.equal(opening.line,v.intro)
 assert.equal(n.visits,1)
 assert.ok(lifeStory(id,opening,true,true).includes('storyline:'+id+':tip'))
 assert.equal(conversationPage(c,id,'tip').line,v.tip)
 assert.equal(n.choice,undefined)
 const variations=[0,1,2,3,4,5,6].map((sky,j)=>{
  c.climate={sky}
  return greeting(c,id,{interlude:{kind:j%2?'drink':'message'}},j+1)
 })
 assert.ok(new Set(variations).size>=2,name)
 for(const choice of [0,1]){
  const test=structuredClone(c)
  answerPerson(test,id,choice)
  assert.ok(!about(test,id))
  assert.equal(residentsToVisit(test).length,1)
  test.date+=1440
  assert.ok(!about(test,id))
  assert.equal(conversationPage(test,id).page,'news')
  const task=about(test,id)
  if(!task){
   assert.equal(residentsToVisit(test).length,0)
   continue
  }
  assert.equal(residentsToVisit(test)[0][0],'askAbout:'+id)
  const linked=stories[id][4]
  meetPerson(test,linked,true)
  const preview=conversationPage(test,linked,'hello')
  assert.equal(preview.shared[0].source,id)
  assert.ok(lifeStory(linked,preview,true,true).includes('askAbout:'+id))
  const thread=conversationPage(test,linked,'echo'+id)
  assert.equal(thread.line,task.line)
  assert.ok(!heard.has(task.line))
  heard.add(task.line)
  assert.equal(residentsToVisit(test).length,0)
  assert.equal(test.encounters[linked].choice,undefined)
  const stored=JSON.parse(JSON.stringify(test))
  conversationPage(stored,linked,'echo'+id)
  assert.deepEqual(stored.diary,test.diary)
  assert.equal(about(stored,id).heard,true)
 }
}
assert.equal(heard.size,42)
console.log(lines.size+' personal greetings, local tips, 42 linked memories and next-day journal persistence passed')
