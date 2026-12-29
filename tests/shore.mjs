import assert from 'node:assert/strict'
import {createCareer,makePlayer,advance,day,meet,chat} from '../src/career.js'
import {letters,finished,finishLetter,sendPrint,stamps,printFor,hasMessage} from '../src/letters.js'
import {hold,held,itemName,transfer} from '../src/belongings.js'
import {Cast,seaWarning} from '../src/angling.js'
import {teaLines,teaEnd,teaIssue} from '../src/tea-talk.js'
import {Shirt,giveShirt,giftIssue,cols,rows} from '../src/kit-gift.js'
import {breakingWater} from '../src/audio.js'
import {canopy,dampness,sheltered} from '../src/rain-kit.js'
import {arrival,outlook} from '../src/ui.js'
import {Stove} from '../src/stove.js'
import {answerAtTable,dinnerLines} from '../src/shore-talk.js'
import {clothes,owns,wear,wearing} from '../src/wardrobe.js'
import {careFor,atHome,fed,makeRoom,homeReady,feedProblem} from '../src/cat-care.js'
import {caughtOnFilm,exhibit,keepShot,pinShot,removeShot,printAt,rollLimit,readyToPrint} from '../src/postcards.js'
import {nextTurn,routeLength,matches,keywords} from '../src/wayfinding.js'
import {helpOnFarm,harvested,nightAtFarm,putInBasket} from '../src/farm-life.js'
import {dailyAgenda,dailyHint,journal} from '../src/daybook.js'
import {jot,notesFor} from '../src/diary.js'
import {sailTimes,sailError,embark,seaStory,answerAtSea,fare,cruiseTime,course,serviceTime,landing} from '../src/voyage.js'
import {
 settleIn,buyProduce,growth,tendPlant,plantState,land,anglingMinutes,recipes,bagLimit,fishLimit,
 cookError,plateUp,nourish,mealInHand,inviteError,packedMeal,serve,picnicMinutes
} from '../src/shore.js'

function player(legacy=false){
 const c=legacy?makePlayer():createCareer()
 settleIn(c)
 return c
}

// A legacy save starts without a farm journal. A refused chore must not
// consume its daily allowance, even when the inventory is full.
{
 const c=player(true)
 c.date=359
 assert.ok(nightAtFarm(c))
 assert.match(helpOnFarm(c,'feedHens'),/06.00/)
 c.date=360
 c.shore.stock.eggs=bagLimit
 assert.match(helpOnFarm(c,'feedHens'),/yer yok/)
 assert.ok(!harvested(c,'feedHens'))
 c.shore.stock.eggs--
 assert.match(helpOnFarm(c,'feedHens'),/Daha/)
 for(const i of [0,1,2])putInBasket(c,{id:'feedHens',row:0,day:0,before:i},i)
 assert.equal(c.shore.stock.eggs,bagLimit)
 assert.equal(c.date,364)
 assert.match(helpOnFarm(c,'feedHens'),/Yarın/)
 assert.equal(c.date,364)
 c.date=1200
 assert.ok(nightAtFarm(c))
 c.date=1440+360
 assert.ok(!harvested(c,'feedHens'))
 assert.ok(!nightAtFarm(c))
}

// A gift commits once the recipient has the shirt, even if the photo
// is discarded. The fixed cloth step must agree across frame rates.
let finalShirt
for(const hz of [10,20,60,144]){
 const s=new Shirt(0,4)
 s.step(.34)
 assert.equal(s.phase,'offer')
 s.give()
 for(let j=0;j<hz*4;j++)s.step(1/hz)
 assert.equal(s.phase,'portrait')
 assert.equal(s.arms,false)
 assert.ok(s.points.every(Number.isFinite))
 for(let x=0;x<=cols;x++){
  const height=s.points[3*x+1]-s.points[3*(x+rows*(cols+1))+1]
  assert.ok(height>.623&&height<.847,'shoulders support the hem')
 }
 if(finalShirt)assert.deepEqual(s.points,finalShirt)
 finalShirt=s.points
}
for(let i=0;i<6;i++)for(const personal of [true,false]){
 const c=player(i===3)
 const {cash,date}=c
 c.bonds[i]=20
 const s=new Shirt(i)
 s.personal=personal
 assert.equal(giftIssue(c,i),undefined)
 assert.match(giftIssue({...c,hand:7},i),/elini/)
 assert.match(giftIssue({...c,cash:649},i),/Bakiyen/)
 assert.match(giftIssue({...c,next:date+9},i),/Maç/)
 assert.match(giftIssue({...c,outing:{i,k:0}},i),/yolculuğunu/)
 const start=structuredClone(c)
 s.give();s.step(1.37)
 assert.equal(giveShirt(c,s),undefined)
 assert.deepEqual(c,start)
 s.step(1.72)
 assert.ok(giveShirt(c,s))
 assert.equal(c.cash,cash-650)
 assert.equal(c.date,date+10)
 assert.equal(c.bonds[i],30)
 assert.deepEqual(c.gifts[i],{day:day(c),personal,club:c.club,num:c.num})
 assert.equal(c.chats[i].at(-1)[2],s.reply)
 assert.equal(giveShirt(c,s),undefined)
 assert.match(giftIssue(JSON.parse(JSON.stringify(c)),i),/Bugün/)
}

// Two settings, both replies and all six friends. Stop before the first
// sip, resume another day and check the exact answer that was remembered.
for(let i=0;i<6;i++)for(let choice=0;choice<2;choice++)for(const home of [false,true]){
 const c=player(i===2)
 const {cash,date}=c
 c.bonds[i]=41
 if(!home){c.place='street';c.outing={i,k:0}}
 assert.equal(teaIssue(c,i,home),undefined)
 c.hand=7
 assert.match(teaIssue(c,i,home),/elini/)
 c.hand=null
 assert.match(teaIssue({...c,cash:0},i,home),/Bakiyen/)
 assert.match(teaIssue({...c,next:date+12},i,home),/Maç/)
 const story=teaLines(c,i,home)
 const session={i,home,phase:'sip',answer:story.choices[choice]}
 const before=structuredClone(c)
 assert.equal(teaEnd(c,session),undefined)
 assert.deepEqual(c,before)
 session.phase='done'
 assert.ok(teaEnd(c,session))
 assert.equal(c.date,date+(home?40:70))
 assert.equal(c.cash,cash-(home?155:60))
 assert.equal(c.teas[i].choice,choice)
 assert.equal(c.guest,home?i:-1)
 assert.equal(c.chats[i].length,before.chats[i].length+1)
 assert.equal(c.chats[i].at(-1)[1],story.choices[choice].answer)
 assert.ok(teaIssue(c,i,home))
 const after=structuredClone(c)
 assert.equal(teaEnd(c,session),undefined)
 assert.deepEqual(c,after)
 advance(after,1440)
 const memory=teaLines(after,i,home)
 assert.notEqual(memory.line,story.line)
 after.teas[i].choice=1-choice
 assert.notEqual(teaLines(after,i,home).line,memory.line)
}

for(const sampleRate of [22050,44100,48000,96000]){
 let seed=19
 const context={sampleRate,createBuffer:(channels,n)=>{
  const data=Array.from({length:channels},()=>new Float32Array(n))
  return {getChannelData:i=>data[i]}
 }}
 const wave=breakingWater(context,()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296))
 assert.notDeepEqual(wave.getChannelData(0),wave.getChannelData(1))
 for(const channel of [0,1]){
  const a=wave.getChannelData(channel),rms=Math.sqrt(a.reduce((s,f)=>s+f*f,0)/a.length)
  assert.ok(a[0]===0&&a.at(-1)===0)
  assert.ok(rms>.02&&rms<.074&&a.every(v=>Math.abs(v)<.8))
 }
}

{
 const c=player()
 for(const [date,at,closed] of [[359.99,420,true],[360,420,false],[420,420,false],[420.99,420,false],[421,480,false],
  [1252,1260,false],[1260.55,1260,false],[1261,1860,true],[1859,1860,false]]){
  c.date=date
  const sail=sailTimes(c)
  assert.equal(sail.at,at)
  assert.equal(sail.arrive,at+40)
  assert.equal(sail.closed,closed)
  assert.ok(sail.wait>=0)
  assert.equal(sail.minutes,at+40-date)
 }
 c.date=510
 assert.match(dailyAgenda(c),/coast:way:ferry/)
 for(const date of [0,379,419,420,420.9,460,479,1260,1300,1439])assert.equal(serviceTime({...c,date}),0)
 assert.equal(serviceTime({...c,date:440.5}),cruiseTime*.5)
 assert.equal(serviceTime({...c,date:440.5,climate:{sky:4}}),0)
 for(const [data,re] of [[{climate:{sky:4}},/Fırtına/],[{climate:{sky:6}},/Fırtına/],[{hand:0},/elini/],
   [{driving:true},/yaya/],[{riding:true},/yaya/],[{swim:'sea'},/yaya/],[{outing:{i:3}},/yaya/],
   [{next:579.999},/maç/],[{cash:fare-.1},/bakiyen/],[{date:1280},/Gişe/]]){
  const poor={...c,...data}
  const original=structuredClone(poor)
  assert.match(sailError(poor),re)
  assert.equal(embark(poor),undefined)
  assert.deepEqual(poor,original)
 }
 assert.match(sailError(c,2),/yakınlık/)
 assert.match(sailError(c,7),/listede/)
 assert.match(sailError({...c,cash:fare},0),/bakiyen/)
 const purse=c.cash
 const alone=embark(c)
 assert.equal(c.cash,purse-fare)
 assert.equal(c.date,580)
 assert.equal(seaStory(alone),null)
 assert.equal(answerAtSea(c,alone,1),undefined)
 const mood=c.mood
 assert.equal(embark(c).count,2)
 assert.ok(c.mood<mood,'no second daily reward')
}
for(let i=0;i<6;i++)for(const answer of [0,1]){
 const c=player(i%2)
 c.bonds[i]=20
 const purse=c.cash
 const trip=embark(c,i)
 assert.equal(c.cash,purse-2*fare)
 assert.equal(c.bonds[i],26)
 assert.match(sailError(c,i),/Bugün/)
 assert.equal(answerAtSea(c,trip,2),undefined)
 assert.equal(answerAtSea(c,trip,answer),seaStory(trip)[2+answer*2])
 assert.equal(answerAtSea(c,trip,1-answer),undefined)
 assert.equal(c.bonds[i],28)
 const copy=JSON.parse(JSON.stringify(c))
 assert.deepEqual(copy.shore.sailing,trip)
 assert.equal(copy.chats[i].at(-1)[2],seaStory(trip)[2+answer*2])
}
{
 let last=course(0)
 const start=last
 for(let j=1;j<=cruiseTime*100;j++){
  const p=course(j/100),{x,z,yaw}=p
  assert.ok(p.ratio>=last.ratio&&Math.hypot(x-last.x,z-last.z)<.082)
  const da=yaw-last.yaw
  assert.ok(Math.abs(Math.atan2(Math.sin(da),Math.cos(da)))<.004,'steering')
  for(let a=-10;a<=10;a+=.5)for(const b of [-2.62,2.62]){
   const X=x+Math.cos(yaw)*a+Math.sin(yaw)*b,Z=z-Math.sin(yaw)*a+Math.cos(yaw)*b
   assert.ok(X>54||Z>49.36,'swimming lane')
   assert.ok(Z>26.8&&Z<123&&X<104,'waterfront')
   if(Math.abs(X-landing.x)<1.69)assert.ok(Z>29.65,'clear of the gangway')
   for(const k of [-1,1])assert.ok(Math.hypot(X-10-k*42.54,Z-91-k*6.26)>8,'bridge foot')
  }
  last=p
 }
 assert.ok(Math.hypot(last.x-start.x,last.z-start.z)<.001&&last.speed<.001&&last.yaw===start.yaw)
}

{
 const c=player()
 assert.match(dailyHint(c),/menemenlik/)
 c.shore.stock.veg=0
 assert.match(dailyHint(c),/domates ve biber/)
 assert.match(dailyAgenda(c),/routeTraining:stretch/)
 c.date=1042
 assert.match(dailyHint(c),/18:05/)
 c.training.done.push('stretch','run')
 assert.match(dailyAgenda(c),/routeTraining:rondo/)
 assert.match(dailyAgenda(c),/Yoklama tamam/)
 for(let d=0;d<12;d++){
  c.date=d*1440+75
  jot(c,'anchor','Yeni gün')
  c.date+=72
  jot(c,'food','Kahvaltı')
 }
 assert.equal(Object.keys(c.diary).length,7)
 assert.equal(notesFor(c,11)[0].title,'Kahvaltı')
 for(let i=0;i<32;i++)jot(c,'boat','<test>')
 assert.equal(notesFor(c,11).length,24)
 assert.doesNotMatch(journal(c,11),/<test>/)
 assert.match(journal(c,5),/Kahvaltı/)
}

for(const legacy of [true,false]){
 const c=player(legacy)
 assert.equal(wearing(c),legacy?'kit':'ferry')
 assert.equal(c.shore.stock.veg,1)
 c.shore.stock.veg=0
 const saved=JSON.parse(JSON.stringify(c))
 assert.equal(settleIn(saved).stock.veg,0,'empty cupboards remain empty')
 const start=c.cash
 c.date=419
 assert.match(buyProduce(c,'veg'),/kapalı/)
 c.date++
 buyProduce(c,'veg',bagLimit)
 assert.equal(c.cash,start-32*bagLimit)
 assert.match(buyProduce(c,'veg'),/Çantada/)
 c.cash=0
 assert.match(buyProduce(c,'eggs'),/yetersiz/)
 assert.equal(c.shore.stock.eggs,1)
 assert.equal(plantState(c),'dry')
 const time=c.date
 tendPlant(c,'dry')
 assert.equal(plantState(c),'growing')
 assert.equal(tendPlant(c,'dry'),undefined)
 advance(c,growth-1)
 assert.equal(plantState(c),'growing')
 assert.equal(tendPlant(c,'ready'),undefined)
 advance(c,1)
 assert.equal(plantState(c),'ready')
 c.shore.stock.herb=bagLimit
 assert.match(tendPlant(c,'ready'),/yer yok/)
 c.shore.stock.herb=0
 tendPlant(c,'ready')
 assert.equal(c.shore.stock.herb,1)
 assert.equal(c.date,time+growth+6)
 assert.equal(plantState(c),'dry')
}
function cast(c,hz,force=.44){
 const s=new Cast(c)
 s.input(true);s.step(force*1.24);s.input(false)
 for(let j=0;j<10*hz&&s.phase!=='bite';j++)s.step(1/hz)
 assert.equal(s.phase,'bite')
 return s
}
function reel(s,hz){
 for(let j=0;j<hz*16&&s.phase!=='landed';j++){
  if(s.tension<.29)s.input(true)
  if(s.tension>.73)s.input(false)
  s.step(1/hz)
 }
 assert.equal(s.phase,'landed')
}
const species=new Set()
for(const hz of [10,27,60,120]){
 for(let k=0;k<96;k++){
  const c=player()
  c.climate={sky:k%4,season:k%4}
  c.shore.casts=k;c.shore.catches=k
  const s=cast(c,hz,(k%21)/21)
  reel(s,hz)
  const {price,kind,cm}=s.fish
  species.add(kind)
  const time=c.date,cash=c.cash,choice=['sell','free','keep'][k%3]
  assert.ok(land(c,s,choice))
  assert.equal(land(c,s,choice),undefined)
  assert.equal(c.shore.best[kind],cm)
  assert.equal(c.cash,cash+(choice==='sell'?price:0))
  assert.equal(c.shore.fish.length,+(choice==='keep'))
  assert.equal(owns(c,clothes[3]),choice==='free')
  assert.equal(c.date,time+anglingMinutes)
 }
}
assert.equal(species.size,4)
{
 const c=player(),start=c.date
 const s=new Cast(c)
 s.input(true);s.step(.3);s.input(false,true)
 assert.equal(s.phase,'ready')
 assert.equal(land(c,s,'miss'),undefined)
 assert.equal(c.date,start)
 for(const mode of ['wait','snap','slack']){
  const trial=cast(c,30)
  if(mode!=='wait')trial.input(true)
  if(mode==='slack')trial.input(false)
  trial.step(7)
  assert.equal(trial.phase,'lost')
  assert.equal(land(c,trial,'keep'),undefined)
  assert.ok(land(c,trial,'miss'))
 }
 assert.equal(c.shore.catches,0)
 assert.equal(c.date,start+anglingMinutes*3)
 c.shore.fish=Array(fishLimit).fill({kind:1})
 const extra=cast(c,60)
 reel(extra,60)
 assert.equal(land(c,extra,'keep'),undefined)
 assert.ok(land(c,extra,'free'))
 assert.equal(c.shore.fish.length,fishLimit)
 for(const sky of [4,6]){
  c.climate={sky}
  assert.match(seaWarning(c),/deniz/)
 }
 c.climate={sky:0}
 c.date=c.next-5
 assert.match(seaWarning(c),/Maça/)
 assert.match(cookError(c,recipes[0]),/Maça/)
}
function cook(c,i,perfect=true){
 const r=recipes[i],s=new Stove(r,true)
 assert.equal(cookError(c,r),'')
 s.input(true);s.step(.02);s.input(false)
 assert.equal(s.phase,'ready')
 s.input(true);s.step(.2);s.input(false,true)
 assert.equal(s.scores.length,0)
 const time=c.date
 for(let j=0;j<3;j++){
  assert.equal(s.phase,'ready')
  s.input(true)
  while(s.heat<(perfect?s.target:.09))s.step(1/27)
  s.input(false)
  assert.equal(s.phase,'turn')
  assert.equal(plateUp(c,s),undefined)
  assert.equal(c.date,time)
  s.step(1.55)
 }
 assert.equal(s.grade,perfect?2:0)
 assert.ok(plateUp(c,s))
 assert.equal(plateUp(c,s),undefined)
 assert.equal(c.date,time+r.minutes)
 return packedMeal(c)
}
{
 const c=player(),s=c.shore
 c.car={cargo:[]}
 s.stock.herb=1
 const first=cook(c,0)
 assert.equal(first.herb,true)
 assert.equal(s.stock.herb+s.stock.eggs+s.stock.veg,0)
 hold(c,s.tin);s.tin=null
 assert.match(itemName(held(c)),/Fesleğenli/)
 transfer(c,'store')
 assert.equal(c.hand,null)
 const fish={kind:1,cm:28}
 assert.match(cookError(c,recipes[2]),/limonlu/)
 s.fish.push(fish,fish,fish)
 s.stock.lemon=3;s.stock.veg=1
 const overdone=cook(c,1,false)
 assert.equal(overdone.herb,false)
 s.tin=null
 assert.match(cookError(c,recipes[2]),/limonlu/)
 const seared=cook(c,1)
 assert.equal(seared.kind,1)
 assert.match(cookError(c,recipes[2]),/sefer/)
 s.tin=null
 const stew=cook(c,2)
 assert.equal(s.fish.length,0)
 transfer(c,'take',0)
 assert.equal(mealInHand(c),first)
 assert.equal(packedMeal(c),first)
 assert.equal(s.tin,stew)
 const food=c.food=0
 assert.equal(nourish(c,first).food,57)
 assert.equal(c.food,food+57)
 assert.equal(serve(c,stew,1,answerAtTable(c,1,1)),undefined)
 assert.ok(serve(c,first,1,answerAtTable(c,1,1),'picture'))
 assert.equal(c.hand,null)
 assert.equal(packedMeal(c),stew)
 assert.equal(c.dates.meet1,day(c))
 assert.match(inviteError(c,1),/Bugün/)
 assert.equal(owns(c,clothes[6]),true)
}
for(const i of [0,1,2,3,4,5])for(const choice of [0,1]){
 const c=player(),meal=c.shore.tin={id:12,kind:2,grade:2,herb:false}
 c.bonds[i]=19
 assert.match(inviteError(c,i),/yakınlık/)
 c.bonds[i]=25
 const first=dinnerLines(c,i)
 const answer=answerAtTable(c,i,choice)
 const time=c.date
 assert.ok(serve(c,meal,i,answer,'picture'))
 assert.equal(serve(c,meal,i,answer),undefined)
 assert.equal(c.xp,12)
 assert.equal(c.date,time+picnicMinutes)
 assert.ok(c.bonds[i]>25)
 const next=JSON.parse(JSON.stringify(c))
 next.date+=1440
 next.shore.tin={...meal}
 const again=dinnerLines(next,i)
 assert.notEqual(again.line,first.line)
 assert.ok(serve(next,next.shore.tin,i,answerAtTable(next,i,0),'replacement'))
 assert.equal(next.xp,12)
 assert.equal(next.shore.album[i].photo,'picture')
 assert.equal(next.shore.suppers,2)
}
{
 const c=player(),start=c.cash
 assert.match(wear(c,'rain'),/Vector Sport/)
 c.date=1320
 assert.match(wear(c,'rain',true),/kapalı/)
 c.date=500
 assert.match(wear(c,'sail',true),/balığı/)
 assert.equal(c.cash,start)
 wear(c,'rain',true);wear(c,'ferry');wear(c,'rain')
 assert.equal(c.cash,start-1190)
 assert.equal(wearing(JSON.parse(JSON.stringify(c))),'rain')
 assert.deepEqual(c.closet,['rain'])
 assert.equal(wearing({...c,outfit:'unknown'}),'kit')
}
{
 const c=player(),mood=c.mood=50
 c.date=520
 assert.ok(!homeReady(c))
 assert.ok(!makeRoom(c))
 careFor(c)
 careFor(c,true)
 assert.ok(fed(c))
 assert.match(careFor(c,true),/doyurdu/)
 assert.equal(c.mood,mood+6,'same-day feeding after petting')
 assert.equal(c.shore.stock.kibble,0)
 assert.equal(c.tabby.visits,1)
 c.date+=1440
 assert.match(feedProblem(c),/Verde/)
 buyProduce(c,'kibble')
 careFor(c,true);careFor(c)
 assert.equal(c.tabby.visits,2)
 c.date+=1440;careFor(c)
 assert.ok(homeReady(c))
 c.place='street';assert.ok(!makeRoom(c))
 c.place='home';assert.ok(makeRoom(c))
 assert.ok(!makeRoom(c))
 const load=JSON.parse(JSON.stringify(c))
 for(const [minute,home] of [[1079,false],[1080,true],[1439,true],[1440,true],[1859,true],[1860,false]]){
  load.date=minute+4320
  assert.equal(atHome(load),home)
 }
 const old=makePlayer();old.catDay=day(old);settleIn(old)
 assert.equal(old.tabby.last,day(old));assert.equal(old.tabby.visits,1)
}
{
 const c=player(true),bond=c.bonds[1],fans=c.fans
 const shoot=subject=>keepShot(c,{subject,film:2,name:'Kıyı',src:'data:image/jpeg;base64,/9j/2Q=='})
 assert.ok(!keepShot(c,{src:'data:text/html;base64,SGVsbG8='}))
 const a=shoot('cat')
 shoot('cat');shoot('');shoot('clock')
 assert.equal(caughtOnFilm(c).size,2)
 assert.equal(readyToPrint(c),false)
 assert.ok(!exhibit(c,a.id))
 const b=shoot('boat')
 assert.equal(readyToPrint(c),true)
 assert.ok(pinShot(c,a.id))
 assert.ok(exhibit(c,a.id))
 assert.equal(c.bonds[1],bond+9)
 assert.equal(c.fans,fans+12)
 const loaded=JSON.parse(JSON.stringify(c))
 assert.deepEqual(printAt(loaded,loaded.postcards.pin),a)
 assert.deepEqual(printAt(loaded,loaded.postcards.cover),a)
 removeShot(loaded,a.id)
 assert.equal(loaded.postcards.pin,0)
 assert.equal(loaded.postcards.cover,0)
 assert.ok(exhibit(loaded,b.id))
 assert.equal(loaded.bonds[1],bond+9,'only the first exhibition awards friendship')
 assert.equal(loaded.chats[1].length,1)
 for(let j=0;j<rollLimit;j++)shoot('station')
 assert.equal(c.postcards.photos.length,rollLimit)
 assert.equal(shoot('bridge'),undefined)
 assert.deepEqual(printAt(c,a.id),a,'an occupied frame is never overwritten')
}
{
 const path=[[0,2],[0,0],[0,-4],[4,-4],[4,-4.23]]
 assert.deepEqual(nextTurn(path),{metres:6,way:'sağa dön'})
 assert.deepEqual(nextTurn([[0,2],[0,0],[-2,0]]),{metres:2,way:'sola dön'})
 assert.equal(nextTurn([[0,2],[0,0],[.4,0]]),undefined)
 assert.equal(nextTurn([[0,0],[.001,2],[-.01,4]]),undefined,'no turn across ±π')
 assert.equal(routeLength(path),10.23)
 assert.ok(matches(keywords('rod','Carlo Marino · Olta yeri'),'BALIK'))
 assert.ok(matches(keywords('grocer','Verde'),'veRDE manav'))
 assert.ok(matches(keywords('books','Orbit Books'),'SERGI'))
 assert.ok(matches(keywords('books','Orbit Books'),'kitabevi Iris'))
 assert.ok(matches(keywords('bakery','Alba Bakery'),'fırın alba'))
 assert.ok(matches(keywords('pottery','Terra Studio'),'Alma çömlek'))
 assert.ok(matches(keywords('cafe','Café Mira'),'cafe Clara'))
 assert.ok(!matches(keywords('books','Orbit Books'),'spor'))
}
{
 const replies=new Set()
 for(let i=0;i<6;i++)for(let k=1;k<=2;k++){
  const c=player()
  for(let j=0;j<3;j++){
   assert.equal(hasMessage(c,i),true)
   chat(c,i,k)
   assert.equal(hasMessage(c,i),false)
   replies.add(c.chats[i].at(-1)[2])
   c.date+=1440
  }
 }
 assert.equal(replies.size,36)
}
// Landmark prints survive a save and trigger Sofia's own response at the shop.
for(const [subject,title,answer] of [['lighthouse','Cape Sol Feneri',/dilek/],['fortress','Luna Hisarı',/mavi/],['windmill','Cypress Yel Değirmeni',/sayfa/],['aqueduct','Cypress Su Kemeri',/lavanta/]]){
 const c=player(true)
 for(const name of ['clock','bridge',subject])keepShot(c,{subject:name,film:0,src:'data:image/jpeg;base64,/9j/2Q=='})
 const copy=JSON.parse(JSON.stringify(c)),p=copy.postcards.photos[0]
 assert.equal(p.name,title)
 assert.equal(caughtOnFilm(copy).size,3)
 assert.ok(exhibit(copy,p.id))
 assert.match(copy.chats[1].at(-1)[2],answer)
 assert.equal(copy.postcards.cover,p.id)
}
for(const early of [true,false]){
 const c=player(early),held=[]
 for(const {subject} of letters){
  const p=keepShot(c,{subject,film:1,src:'data:image/jpeg;base64,/9j/2Q=='})
  held.push(p.id)
 }
 if(early)exhibit(c,held[0])
 for(const [i,l] of letters.entries()){
  assert.equal(finishLetter(c,l.event),'')
  assert.equal(printFor(c,i).id,held[i])
  assert.ok(!sendPrint(c,i,held[(i+1)%6]))
  assert.ok(sendPrint(c,i,held[i]))
  assert.ok(!sendPrint(c,i,held[i]),'no second postcard for one request')
  assert.equal(finished(c,i),i===1&&early,'only the exhibition is retroactive')
 }
 removeShot(c,held[5])
 const save=JSON.parse(JSON.stringify(c))
 assert.equal(printFor(save,5),undefined)
 assert.deepEqual(save.mail[5],c.mail[5])
 const tee=clothes.find(o=>o.id==='post')
 assert.equal(owns(save,tee),false)
 careFor(save,false)
 assert.equal(finished(save,5),false)
 careFor(save,true)
 assert.equal(finished(save,5),true,'feeding after the petting reward still delivers the letter')
 assert.ok(hasMessage(save,5))
 if(!early)exhibit(save,held[0])
 assert.equal(stamps(save),2)
 const cast={fish:{kind:0,cm:22,price:75},phase:'landed'}
 land(save,{...cast},'sell')
 assert.equal(finished(save,3),false)
 land(save,cast,'free')
 assert.equal(stamps(save),3)
 assert.ok(owns(save,tee))
 wear(save,'post')
 meet(save,2,0)
 meet(save,4,1)
 save.shore.tin={id:11,grade:2,herb:true,kind:null}
 serve(save,save.shore.tin,0,answerAtTable(save,0,0))
 assert.equal(stamps(save),6)
 const copy=JSON.parse(JSON.stringify(save))
 assert.equal(wearing(copy),'post')
 assert.equal(copy.postcards.photos.length,5)
 for(const [i,l] of letters.entries()){
  assert.equal(finishLetter(copy,l.event),'')
  assert.equal(copy.bonds[i],save.bonds[i])
  assert.equal(copy.chats[i].filter(m=>m[2]===l.done).length,1)
 }
}
// The loading postcard is a read-only preview even on a pre-album save.
{
 const old=makePlayer()
 delete old.training
 delete old.postcards
 const before=JSON.stringify(old)
 assert.match(arrival(old),/shorePrint/)
 assert.equal(JSON.stringify(old),before)
 const c=createCareer()
 c.date=1020
 assert.match(arrival(c),/Kulüp sahası.*18:05/)
 c.postcards={pin:9,photos:[{id:9,src:'data:image/jpeg;base64,MTIzNA=='}]}
 assert.match(arrival(c),/<img src="data:image\/jpeg/)
 c.postcards.photos[0].src='bad" onload="test'
 assert.doesNotMatch(arrival(c),/onload|<img/)
 c.date=c.next-30
 assert.match(arrival(c),/takım otobüsüne bin/)
 assert.match(arrival({...c,round:1}),/takım otobüsüne bin/)
 for(const sky of [0,3,4,5,6]){
  c.climate={sky,season:3,time:3}
  const report=outlook(c)
  assert.equal(report.includes('Sefer iptal'),sky===4||sky===6)
  assert.equal(report.split('<li ').length-1,5)
  assert.ok(report.includes('Yarın 07:00')===false)
 }
 c.date=22*60
 assert.match(outlook(c),/Yarın 07:00/)
}

// Rain follows the same roof mask as the particles. Dampness is independent
// of frame rate, stays bounded, and dries naturally after swimming.
{
 assert.deepEqual([canopy({}),canopy({umbrella:0}),canopy({umbrella:3}),canopy({umbrella:4}),canopy({umbrella:null})],[1,0,3,1,1])
 const roof={width:6,height:6,data:new Uint8Array(36)}
 roof.data[3*6+3]=68
 assert.ok(sheltered(roof,0,0))
 assert.ok(!sheltered(roof,-.01,0)&&!sheltered(roof,0,-.01)&&!sheltered(roof,384,0))
 function wet(hz,cover,jacket){
  let w=0
  for(let i=0;i<hz*18;i++)w=dampness(w,1/hz,1,.82,cover,jacket)
  return w
 }
 const soaked=wet(60)
 assert.ok(soaked>.61&&soaked<.64)
 assert.ok(Math.abs(soaked-wet(24))<1e-9&&Math.abs(soaked-wet(144))<1e-9)
 assert.equal(wet(60,1),0)
 assert.ok(wet(60,0,true)<soaked*.25)
 assert.ok(dampness(1,.04,0,.82,1)>.999)
 assert.equal(dampness(1,80,1,0),0)
}
console.log('Shore · wet clothes, shelter, 384 casts, tension and release, groceries, plant growth, recipes, cargo, 12 dinner choices, saves, clothing, cat visits, gallery, 36 replies, six postcard stories, routes and 12 ferry dialogues, 24 tea scenes, 12 shirt gifts, cloth and water audio passed')
