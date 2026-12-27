import assert from 'node:assert/strict'
import {clubs,contacts} from '../src/data.js'
import {byId,people} from '../src/cast-list.js'
import {backgrounds} from '../src/backgrounds.js'
import {stories} from '../src/encounters.js'
import {worldEdition,upgradeCareer} from '../src/career-upgrade.js'
import {createCareer} from '../src/career.js'
import {authorized} from '../src/club-access.js'

const first=p=>p.name.split(' ')[0]
assert.equal(new Set(people.map(first)).size,people.length)
for(const [i,contact] of contacts.entries())assert.ok(contact[0].startsWith(first(byId.get(320+i))))
for(const p of people){
 const story=stories[p.id]
 const link=byId.get(story.at(-1))
 const text=JSON.stringify([p,story,backgrounds[p.id]])
 assert.ok(text.includes(first(link)),p.name+' lost their link to '+link.name)
 assert.doesNotMatch(text,/\bBebek\b|İstanbul|Boğaziçi|Kiremit Sokak/)
}
assert.equal(new Set(clubs.map(c=>c[1])).size,8)
for(const [i,club] of clubs.entries())assert.equal(people.filter(p=>p.club===i&&p.place===club[0]).length,11)
assert.equal(upgradeCareer(null),null)
const c=createCareer('Deniz Kaya')
assert.equal(c.worldEdition,worldEdition)
delete c.worldEdition
c.news=['İlk maaşın hesabında. Kiremit Sokak 3’teki küçük evin anahtarını teslim aldın.','Emre · Bahşiş · −₺25','İzmir Yıldız 0 – 2 Boğaziçi FK','Fenerin hazır · Bebek']
c.encounters={201:{first:0,last:2,choice:1,on:2}}
c.diary={2:[{at:3002,mark:'cup',title:'Kale arkasında Güneş ailesi',detail:'BOĞ  2 – 0  İZM'}]}
c.chats[0]=[['Emir’e bırakırım.','Limon Kitabevi’ne gidelim.','Kıyı Kahve’de buluşalım.',{at:32,photo:1}]]
c.postcards={next:2,cover:1,pin:1,photos:[{id:1,subject:'station',name:'Bebek Garı',src:'data:image/jpeg;base64,Emir=='}]}
c.mavi={lamps:[{name:'Bebek',id:1}]}
c.shore={album:[{day:1,meal:13,reply:'Hasan geldi.',photo:'Emine'}]}
const save=structuredClone(c)
const migrated=upgradeCareer(c)
assert.equal(migrated.worldEdition,worldEdition)
assert.equal(migrated.name,save.name)
assert.ok(authorized(migrated))
for(const key of ['encounters','clubCard','training','mavi','stats','club','cash','table','home','dates','talked','bonds'])assert.deepEqual(c[key],save[key],key)
assert.equal(c.news[0].includes('Terra Sokak 3'),true)
assert.deepEqual(c.news.slice(1),['Noah · Bahşiş · −€25','Nova Stars 0 – 2 Azure FC','Fenerin hazır · Bebek'])
assert.deepEqual(c.chats[0][0],['Luca’ya bırakırım.','Orbit Books’a gidelim.','Café Mira’da buluşalım.',save.chats[0][0][3]])
assert.equal(c.diary[2][0].detail,'AZR  2 – 0  NVS')
assert.equal(c.diary[2][0].title,'Kale arkasında Solis ailesi')
assert.deepEqual(c.postcards.photos[0],{...save.postcards.photos[0],name:'Aster Garı'})
assert.equal(c.shore.album[0].reply,'Mateo geldi.')
assert.equal(c.shore.album[0].photo,'Emine')
assert.deepEqual(upgradeCareer(JSON.parse(JSON.stringify(c))),c)
console.log('Port Azure · shared surnames, 178 links, eight clubs and legacy captions without changing career or user content passed')
