import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {familyCast} from '../src/farm-life.js'
import {localCasting} from '../src/residents.js'
import {backgrounds} from '../src/backgrounds.js'
import {people,locals,league,byId} from '../src/cast-list.js'
import {createCareer,day} from '../src/career.js'
import {directory,stories,meetPerson,answerPerson,conversationPage,newsFor,sceneChoice} from '../src/encounters.js'
import {contactList,lifeStory} from '../src/directory.js'
import {directoryLink} from '../src/ui.js'

const ids=list=>list.map(record=>record.id)
assert.equal(locals.length,90)
assert.equal(league.length,8*11)
assert.equal(byId.size,people.length)
assert.equal(new Set(people.map(p=>p.name)).size,people.length)
assert.deepEqual(Object.keys(stories).map(Number),ids(people).sort((a,b)=>a-b))
assert.deepEqual(Object.keys(backgrounds),Object.keys(stories))
const c=createCareer()
delete c.encounters // previous career format
assert.deepEqual(directory(c,'known'),[])
assert.equal(directory(c,'league').length,88)
assert.equal(directory(c,'town').length,90)
assert.equal(directory(c).length,178)
assert.deepEqual(ids(directory(c,'all','ıRIs')), [201])
assert.deepEqual(ids(directory(c,'town','  orbit books  ')),[214,201,218])
assert.deepEqual(ids(directory(c,'town','Liman Kitabevi')),[214,201,218])
assert.deepEqual(ids(directory(c,'town','TAKSI')),[802])
assert.deepEqual(ids(directory(c,'all','KEMAN yapimcisi')),[801])
assert.equal(directory(c,'league','azure fc').length,11)
assert.equal(directory(c,'town','Azure FC').length,0)
assert.ok(directory(c).slice(0,11).every(p=>p.club===0))
c.club=7
assert.ok(directory(c).slice(0,11).every(p=>p.club===7))
assert.equal(meetPerson(c,-1),undefined)
assert.equal(c.encounters,undefined)
assert.equal(answerPerson(c,201,1),false)
const text=new Set()
for(const person of people){
 const {id,name,age,place,job}=person
 assert.match(name,/^\S+ \S+/)
 assert.ok(age&&place&&job&&!name.includes('çalışanı'))
 const [past,question,a,b,link]=stories[id]
 assert.ok(byId.has(link)&&link!==id,name+' link '+link)
 const [home,origin,goal]=backgrounds[id]
 assert.ok(home&&origin.length>65&&goal.length>45,name)
 for(const line of [past,question,...a,...b,origin,goal]){
  assert.ok(line.trim()&&!text.has(line)&&!/[<>|]/.test(line),name+' '+line)
  text.add(line)
 }
 assert.equal(a.length,3)
 assert.equal(b.length,3)
 assert.deepEqual(ids(directory(c,'all',name)),[id])
 assert.ok(contactList(c,'all',name).includes('data-act="contact:'+id+'"'))
 for(const i of [0,1]){
  const run=structuredClone(c),option=i?b:a
  const note=meetPerson(run,id)
  assert.equal(note.first,day(run))
  assert.equal(conversationPage(run,id).line,past)
  assert.equal(conversationPage(run,id,'question').line,question)
  const earlyYears=conversationPage(run,id,'roots')
  assert.equal(earlyYears.line,origin)
  assert.ok(lifeStory(id,earlyYears,false,true).includes(home))
  assert.equal(conversationPage(run,id,'future').line,goal)
  assert.equal(note.choice,undefined)
  const options=lifeStory(id,conversationPage(run,id,'question'),false,false)
  assert.ok(options.includes(name)&&options.includes(job)&&options.includes(place))
  assert.ok(options.includes('data-act="opinion:'+id+':'+i+'"')&&options.includes(option[0]))
  assert.equal(answerPerson(run,id,-1),false)
  assert.equal(answerPerson(run,id,i),true)
  assert.equal(sceneChoice(run,id),undefined)
  assert.equal(answerPerson(run,id,1-i),false)
  assert.equal(conversationPage(run,id).line,option[1])
  assert.equal(newsFor(run,id),false)
  assert.ok(!lifeStory(id,conversationPage(run,id),false,false).includes(option[2]))
  const saved=JSON.parse(JSON.stringify(run))
  saved.date+=1440
  assert.equal(sceneChoice(saved,id),i)
  assert.equal(newsFor(saved,id),true)
  assert.equal(directory(saved)[0].id,id)
  assert.equal(directory(saved,'known').length,1)
  assert.ok(directoryLink(saved).includes('1 kişiden haber'))
  const nextDay=meetPerson(saved,id,true)
  assert.equal(nextDay.here,true)
  assert.equal(nextDay.first,note.first)
  assert.equal(nextDay.last,note.first+1)
  assert.equal(newsFor(saved,id),true)
  const followUp=conversationPage(saved,id)
  assert.equal(followUp.line,option[2])
  assert.equal(sceneChoice(JSON.parse(JSON.stringify(saved)),id),i)
  assert.equal(newsFor(saved,id),false)
  assert.ok(lifeStory(id,followUp,false,false).includes('data-act="contact:'+link+'"'))
  assert.ok(lifeStory(id,followUp,true,true).includes(option[2]))
  assert.equal(answerPerson(saved,id,1-i),false)
  assert.equal(conversationPage(saved,id,'past').line,past)
 }
}
assert.equal(text.size,people.length*10)

// Check the distributed pack, including the 4 skin x 5 hair combinations
// reserved for the playable character. Compare actual head displacements.
const bytes=gunzipSync(readFileSync(new URL('../models/people/heads.gz',import.meta.url)))
const end=bytes.readUInt32LE(0)+4
const {people:profiles,meshes,maps}=JSON.parse(bytes.subarray(4,end))
function range([offset,size]){
 assert.ok(offset>=0&&size>0&&end+offset+size<=bytes.length)
 return bytes.subarray(end+offset,end+offset+size)
}
for(const map of Object.values(maps))assert.equal(range(map).toString('ascii',8,12),'WEBP')
for(const mesh of Object.values(meshes)){
 const vertices=range(mesh.base).length/6
 assert.ok(Number.isInteger(vertices))
 const tri=range(mesh.index)
 assert.equal(tri.length%6,0)
 for(let i=0;i<tri.length;i+=2)assert.ok(tri.readUInt16LE(i)<vertices)
 if(mesh.uv)assert.equal(range(mesh.uv).length,vertices*8)
 if(mesh.shade)assert.equal(range(mesh.shade).length,vertices)
 for(const values of Object.values(mesh.morphs||{}))assert.equal(range(values).length,vertices*6)
}
const faces=new Set()
for(const {id,age,name} of people){
 const p=profiles[id]
 assert.equal(p.age,age,name)
 assert.equal(range(p.scalp).length,33*33)
 for(const kind of ['head','eyes','brows','lashes','teeth'])assert.equal(p.parts.filter(part=>part[0]===kind).length,1)
 for(const [kind,key,map,delta] of p.parts){
  assert.ok(meshes[key],key)
  if(map)assert.ok(maps[map],map)
  if(delta)assert.equal(range(delta).length,meshes[key].base[1])
  if(kind==='head')faces.add((delta?range(delta):Buffer.alloc(meshes[key].base[1])).toString('base64'))
 }
}
assert.equal(faces.size,people.length)
for(let club=0;club<8;club++)assert.equal(new Set(league.filter(p=>p.club===club).map(p=>profiles[p.id].cut)).size,11)
for(let skin=0;skin<4;skin++)for(let hair=0;hair<5;hair++)assert.ok(profiles[88+skin*7+hair])
// These three costumes used to include head coverings. The hair must
// remain visible at the stand, on walks, in portraits and at matches.
for(const [cast,outfit,cut] of [[familyCast(0),'rose','waves'],[localCasting(0,'route9'),'pink','knot'],[localCasting(0,'cashier'),'blue','round']]){
 assert.equal(cast.look,outfit)
 const profile=profiles[cast.identity]
 assert.equal(profile.cut,cut)
 assert.ok(profile.parts.some(([kind])=>kind==='hair'||kind==='sculpt'))
}
assert.equal(Object.keys(profiles).length,people.length+20)
console.log(people.length+' named characters with distinct head meshes, '+text.size+' lines and '+people.length*2+' saved dialogue branches OK')
