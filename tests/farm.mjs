import assert from 'node:assert/strict'
import {farmStop,mixIssue,breakIssue,fullCase,serveCrate,LemonPress,lowMark,highMark} from '../src/lemonade.js'
import {teammates,practiceNote,promisesDone,squadPhotoOpen,mate} from '../src/sun-crew.js'
import {transfer,capacity} from '../src/belongings.js'
import {createCareer,day,advance,completeTraining,sign} from '../src/career.js'
import {settleIn,bagLimit,pickedToday,plateUp,nourish,recipes,usePortion,buyProduce} from '../src/shore.js'
import {freshBite} from '../src/shore-talk.js'
import {chores,corners,basketSlot,harvestLog,pickedStem,workIssue,helped,harvested,putInBasket,knowsRecipe} from '../src/farm-life.js'
import {banners,canInvite,onList,inviteFarm,rememberVisit,afterGame} from '../src/farm-tickets.js'
import {FarmRound} from '../src/farm-round.js'
import {TeamBreak} from '../src/team-break.js'
import {postbag,mailTime,unreadCards,unreadShopCards,framed,frameCard,readCard,matchPost} from '../src/keepsakes.js'
import {keepShot,pinShot,removeShot} from '../src/postcards.js'

function save(){
 const c=createCareer('Bora')
 settleIn(c)
 return Object.assign(c,{place:'street',x:465,z:-82})
}
{
 const c=save()
 assert.equal(farmStop(c)?.target,'cows')
 c.farm={feedCows:0,harvestVeg:0,picking:{harvestLemon:{day:0,slots:[0],rows:[0]}}}
 assert.equal(farmStop(c)?.target,'orchard')
 c.farm.harvestLemon=0
 assert.equal(farmStop(c)?.target,'hens')
 c.farm.feedHens=0
 c.shore.stock.lemon=1
 assert.equal(farmStop(c)?.target,'lemonPress')
 c.farm.pressed=0
 assert(!farmStop(c))
 c.date+=1440
 c.shore.stock.lemon=0
 assert.equal(farmStop(c)?.target,'orchard')
 c.date=1440+1199
 assert(!farmStop(c))
}
const step=(turn,hz,secs)=>{for(let j=0;j<Math.round(hz*secs);j++)turn.step(1/hz)}
for(const hz of [15,30,60,90,120,144,240]){
 let c=save()
 for(const [id,{key,minutes}] of Object.entries(chores)){
  const initial=c.date,count=key&&c.shore.stock[key]
  assert(!helped(c,id))
  assert.equal(workIssue(c,id),undefined)
  const round=new FarmRound(c,id,0)
  round.hold(true);step(round,hz,.35);round.hold(false)
  step(round,hz,1)
  assert.equal(round.charge,0)
  assert.equal(harvestLog(c,id).length,0)
  round.hold(true);step(round,hz,.8)
  assert(!round.choose(2))
  assert.equal(round.stage,'pass')
  assert.equal(harvestLog(c,id).length,0,'items in flight not saved')
  const stale=round.turn
  round.hold(false);step(round,hz,1.7)
  assert.deepEqual(harvestLog(c,id),[1])
  assert.equal(putInBasket(c,stale,0),undefined)
  assert.equal(putInBasket(c,{...stale,before:1},1),undefined)
  assert.equal(putInBasket(c,{...stale,before:1},3),undefined)
  assert.equal(c.date,initial)
  c=JSON.parse(JSON.stringify(c))
  const row=round.feed?0:2
  const again=new FarmRound(c,id,row)
  assert.equal(again.choose(1),id==='harvestLemon')
  assert(again.choose(2))
  again.hold(true);again.tug(1.1);again.hold(false)
  step(again,hz,2)
  assert.deepEqual(harvestLog(c,id),[1,2])
  assert.equal(c.farm.picking[id].rows[2],row)
  assert.equal(c.date,initial)
  if(key)assert.equal(c.shore.stock[key],count)
  assert.equal(again.target,0)
  again.hold(true);step(again,hz,2.2)
  assert.equal(again.stage,'packed')
  assert.equal(c.date,initial+minutes)
  assert(harvested(c,id)&&helped(c,id))
  assert.match(workIssue(c,id),/Yarın/)
  assert.equal(putInBasket(c,{...stale,before:2},0),undefined)
  assert.equal(c.date,initial+minutes)
  if(key)assert.equal(c.shore.stock[key],count+1)
 }
 assert(knowsRecipe(c))
 assert.equal(c.date,531)
 advance(c,1440)
 assert(knowsRecipe(c))
 assert.deepEqual(harvestLog(c,'feedCows'),[])
 assert(!harvested(c,'feedCows'))
}
// Collect from the same relative stem on different trees. A save
// from before the separate stem indices must still hide the right fruit.
for(const [id,stems] of [['harvestLemon',[1,1,1]],['harvestVeg',[0,0,1]]]){
 let c=save()
 const key=chores[id].key,stock=c.shore.stock[key]
 for(const [row,i] of stems.entries()){
  const round=new FarmRound(c,id,row)
  assert(!pickedStem(c,id,row,i))
  assert(round.choose(i))
  round.hold(true)
  step(round,60,2)
  assert.equal(round.slots.length,row+1)
  assert.equal(new Set(round.slots).size,row+1)
  if(row===0)delete c.farm.picking[id].stems
  c=JSON.parse(JSON.stringify(c))
  for(let j=0;j<=row;j++){
   for(let k=0;k<3;k++)assert.equal(pickedStem(c,id,j,k),k===stems[j])
  }
  if(row===1&&key==='veg'){
   const more=new FarmRound(c,id,2)
   assert(!more.choose(0)&&!more.choose(2))
   assert(more.choose(1))
  }
  assert(!putInBasket(c,{id,row,day:day(c),before:row+1},i))
 }
 assert.equal(c.shore.stock[key],stock+1)
 advance(c,1440)
 for(const [row,i] of stems.entries())assert(!pickedStem(c,id,row,i))
}
{
 const c=save()
 c.date=1196
 assert.equal(workIssue(c,'feedCows'),undefined)
 assert.match(workIssue(c,'harvestLemon'),/yetişmez/)
 c.date=1200
 assert.match(workIssue(c,'harvestLemon'),/06.00/)
 c.date=360;c.hand=0
 assert.match(workIssue(c,'harvestVeg'),/elindekini/)
 c.hand=null;c.shore.stock.veg=bagLimit
 assert.match(workIssue(c,'harvestVeg'),/yer yok/)
 c.next=c.date+1
 assert.match(workIssue(c,'feedCows'),/Maça/)
 assert(!putInBasket(c,{id:'harvestLemon',day:day(c)-1,row:1,before:0},2))
 assert.equal(c.farm,undefined)
}
console.log('Farm · all four chores, early release, flight, saved stems, re-entry, eligibility and once-only rewards at 15–240 Hz passed')

// Exhaust the valid ordered choices. Serialize between picks so that
// sparse compartments and identical branches on other rows are exercised.
for(const [id,expected] of Object.entries({feedCows:6,feedHens:6,harvestVeg:270,harvestLemon:504})){
 const initial=save(),{minutes,key}=chores[id]
 function explore(c,taken){
  if(taken.length===3){
   assert.equal(c.date,initial.date+minutes)
   assert.equal(new Set(harvestLog(c,id)).size,3)
   for(const i of taken)assert(pickedStem(c,id,Math.floor(i/3),i%3))
   if(key)assert.equal(c.shore.stock[key],initial.shore.stock[key]+1)
   return 1
  }
  assert.equal(c.date,initial.date)
  let paths=0
  for(let i=0;i<corners[id].length*3;i++){
   const row=Math.floor(i/3),stem=i%3,pepper=stem===1
   const same=taken.filter(n=>(n%3===1)===pepper).length
   const valid=!taken.includes(i)&&(id!=='harvestVeg'||same<(pepper?1:2))
   assert.equal(basketSlot(c,id,row,stem)>=0,valid)
   if(!valid)continue
   const next=JSON.parse(JSON.stringify(c)),turn={id,row,day:day(c),before:taken.length}
   assert(putInBasket(next,turn,stem))
   assert(!putInBasket(next,turn,stem))
   paths+=explore(next,[...taken,i])
  }
  return paths
 }
 assert.equal(explore(initial,[]),expected)
}
console.log('Farm · 786 ordered combinations across all rows and feeders passed')

function familySave(){
 const c=save()
 c.farm=Object.fromEntries(Object.keys(chores).map(id=>[id,0]))
 Object.assign(c.shore.stock,{lemon:2,herb:1})
 c.car={cargo:[]}
 return c
}
// Uneven frame pacing exercises the part of the final frame that falls
// after the valve hits a stop. Re-enter between committed steps.
{
 let seed=74222
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 for(let i=0;i<500;i++){
  const c=familySave(),at=c.date,chosen=[]
  let press=new LemonPress(c)
  for(let n=0;n<3000&&press.stage!=='packed';n++){
   if(press.stage==='press'||press.stage==='fill'&&chosen.length===press.filled.length)press.hold(true)
   press.step(random()<.057?.057+random()*.083:.004+random()*.026)
   if(press.stage==='fill'&&press.down&&press.dose>=.797){
    chosen.push(press.dose)
    press.hold(false)
   }
   if(press.changed&&press.stage!=='packed'&&random()<.44)press=new LemonPress(c)
   else press.changed=false
  }
  assert.equal(press.stage,'packed')
  assert.equal(c.farm.case.grade,3)
  assert.equal(c.shore.stock.lemon,1)
  assert.equal(c.date,at+15)
  for(let j=0;j<3;j++)assert(Math.abs(chosen[j]-c.farm.case.levels[j])<1e-6)
 }
}
function bottle(s,hz,until){
 assert.equal(s.stage,'fill')
 s.hold(true)
 const index=s.filled.length
 let limit=hz*4
 while(s.dose<until&&limit-->0)s.step(1/hz)
 assert(limit>0)
 const estimate=s.dose
 s.hold(false)
 if(estimate<lowMark){
  step(s,hz,1.3)
  assert.equal(s.stage,'fill')
  assert(Math.abs(estimate-s.fill)<.000002)
  return
 }
 step(s,hz,2)
 assert.equal(s.filled.length,index+1)
 assert(Math.abs(estimate-s.filled[index])<.000002,'last drops match forecast')
}
for(const hz of [15,30,60,90,120,144,240]){
 const reload=()=>JSON.parse(JSON.stringify(c))
 let c=familySave()
 assert.equal(mixIssue(c,true),undefined)
 const when=c.date
 let s=new LemonPress(c)
 assert(s.flavour(true))
 s.hold(true);step(s,hz,.4);s.hold(false);step(s,hz,.5)
 assert.equal(s.lever,0)
 assert(!c.farm.juice)
 s.hold(true);step(s,hz,2.05)
 assert.equal(s.squeeze,1)
 assert(!s.flavour(false))
 c=reload();s=new LemonPress(c)
 assert(s.herb)
 assert.equal(s.squeeze,1)
 s.hold(true);step(s,hz,2.04)
 assert.equal(s.stage,'mix')
 c=reload();s=new LemonPress(c)
 assert.equal(s.stage,'mix')
 step(s,hz,2.2)
 bottle(s,hz,.38)
 bottle(s,hz,.81)
 assert.equal(c.date,when)
 assert.equal(c.shore.stock.lemon,2)
 assert.equal(c.shore.stock.herb,1)
 c=reload();s=new LemonPress(c)
 assert.equal(s.stage,'fill','no second pour on resume')
 assert.equal(s.filled.length,1)
 bottle(s,hz,lowMark)
 s.hold(true);step(s,hz,5)
 assert(s.filled.at(-1)>highMark)
 assert.equal(s.stage,'packed')
 const b=fullCase(c)
 assert.equal(b.grade,2)
 assert(b.herb)
 assert(!c.farm.juice)
 assert.equal(c.date,when+15)
 assert.equal(c.shore.stock.lemon,1)
 assert.equal(c.shore.stock.herb,0)
 s.hold(true);step(s,hz,1)
 assert.equal(c.date,when+15)
 assert.match(mixIssue(c),/paylaş/)
 c.car.cargo=Array(capacity).fill({id:0})
 assert.match(transfer(c,'crate'),/dolu/)
 assert.equal(c.farm.case,b)
 c.car.cargo=[]
 transfer(c,'crate')
 assert.equal(transfer(c,'crate'),undefined)
 assert(!c.farm.case)
 assert.match(breakIssue(c),/bagaj/)
 assert.equal(serveCrate(c,b,0),undefined)
 c=reload()
 assert.equal(fullCase(c).grade,2)
 assert.match(mixIssue(c),/bagaj/)
 transfer(c,'take',0)
 assert(!c.car.cargo.length)
 assert.equal(serveCrate(c,b,0),undefined,'stale case')
 const fresh=fullCase(c)
 assert.equal(serveCrate(c,fresh,4),undefined)
 assert.match(serveCrate(c,fresh,0),/söz verdin/)
 assert.equal(serveCrate(c,fresh,0),undefined)
 assert.equal(c.date,when+27)
 assert(!fullCase(c))
 assert.match(mixIssue(c),/Bugünlük/)
 assert.equal(c.xp,7)
 assert.equal(c.farm.plans.rondo.name,mate(c,0).name)
}
{
 const c=familySave()
 const b=c.farm.case={herb:false,grade:3}
 assert(serveCrate(c,b,-1))
 assert(!c.farm.plans)
 c.farm.case=b
 assert.match(breakIssue(c),/bugün/)
 c.date=1440+400
 assert.match(breakIssue(c),/07.00/)
 c.date=1440+510
 c.next=c.date+11
 assert.match(breakIssue(c),/Maça/)
 c.next=c.date+10000
 assert.equal(breakIssue(c),undefined)
 c.hand=0
 assert.match(breakIssue(c),/elindekini/)
 assert.match(mixIssue(save()),/dört/)
}
{
 const c=familySave()
 c.next=20000
 for(const [i,t] of teammates.entries()){
  c.date=i*1440+510
  Object.assign(c,{energy:90,food:90,water:80,mood:60,awake:40})
  const b=c.farm.case={herb:false,grade:3}
  const attendance=JSON.stringify(c.training)
  assert(serveCrate(c,b,i))
  assert.equal(JSON.stringify(c.training),attendance)
  assert(!squadPhotoOpen(c))
  assert.equal(practiceNote(c,t.id,'club',5),undefined)
  c.date++
  assert.equal(practiceNote(c,t.id,'street',5),undefined)
  assert.equal(practiceNote(c,t.id,'club',t.goal-1),undefined)
  assert.equal(promisesDone(c),i)
  const text=completeTraining(c,t.id,'club',t.goal)
  assert.match(text,/\+8 XP/)
  assert.equal(promisesDone(c),i+1)
  assert.equal(practiceNote(c,t.id,'club',5),undefined)
 }
 assert(squadPhotoOpen(JSON.parse(JSON.stringify(c))))
 const photo={src:'data:image/jpeg;base64,abcd',name:'Takım fotoğrafı',team:true}
 assert.equal(keepShot(c,photo,c.date,()=>false),undefined)
 assert(!c.farm.portrait)
 const first=keepShot(c,photo).id
 assert.equal(c.farm.portrait,first)
 {
  const career=structuredClone(c),home=career.club,next=(home+1)%8
  const moveClub=club=>{career.offers=[{id:club,wage:4200,bonus:800}];sign(career,0)}
  const prior=structuredClone(career.farm.plans)
  moveClub(home)
  assert.deepEqual(career.farm.plans,prior)
  moveClub(next)
  assert.equal(promisesDone(career),0)
  assert(!squadPhotoOpen(career))
  assert.equal(career.farm.portrait,first)
  assert.equal(career.postcards.photos[0].teamClub,home)
  career.date=1440*4+540
  assert(serveCrate(career,career.farm.case={herb:false,grade:1},0))
  assert.equal(career.farm.plans.rondo.club,next)
  moveClub(home)
  assert(squadPhotoOpen(career))
  assert.deepEqual(career.farm.plans,prior)
  moveClub(next)
  assert.equal(career.farm.plans.rondo.club,next)
  assert.equal(promisesDone(career),0)
 }
 keepShot(c,photo,c.date,()=>false)
 assert.equal(c.farm.portrait,first)
 const second=keepShot(c,photo).id
 removeShot(c,first)
 assert.equal(c.farm.portrait,second)
 removeShot(c,second)
 assert.equal(c.farm.portrait,undefined)
 assert(squadPhotoOpen(c))
}
console.log('Lemonade · flavour, partial bottles, flow prediction, packing, trunk, sharing and three optional training promises passed')

for(const hz of [15,30,60,120,240]){
 const c=familySave(),when=c.date
 c.farm.juice={filled:[.812],squeeze:2,combined:true,herb:true}
 c.shore.stock.herb=0
 assert.match(mixIssue(c),/fesleğen/)
 assert(new LemonPress(c).herb)
 delete c.farm.juice
 const b=c.farm.case={grade:3,herb:false}
 const s=new TeamBreak(c)
 s.choose(2)
 s.reply(true);s.choose(1)
 assert.equal(s.pick,2)
 step(s,hz,3)
 assert.equal(s.stage,'offer')
 s.reply(true)
 step(s,hz,3.4)
 assert.equal(c.date,when)
 assert.equal(fullCase(c),b)
 assert(!c.farm.plans)
 const retry=new TeamBreak(c)
 retry.reply(true);step(retry,hz,3)
 retry.reply(false);step(retry,hz,4.2)
 assert.equal(c.date,when+12)
 assert.equal(retry.stage,'finish')
 assert(!c.farm.plans)
 assert(!fullCase(c))
 step(s,hz,1)
 assert(s.done&&s.error)
 assert(!c.farm.plans)
 assert.equal(c.farm.rounds,1)
 assert.equal(c.date,when+12)
 assert.equal(c.xp,8)
}
console.log('Bench · interruption, sharing without a promise and atomic team photo replacement passed')

{
 const c=save()
 for(const id of ['feedHens','harvestVeg','harvestLemon']){
  for(let i=0;i<3;i++)assert(putInBasket(c,{id,day:day(c),row:0,before:i},i))
 }
 assert(['veg','eggs','lemon'].every(k=>pickedToday(c,k)))
 buyProduce(c,'veg',1)
 const stove=()=>({recipe:recipes[0],phase:'done',grade:2})
 const pan=stove()
 assert(plateUp(c,pan))
 assert(!pickedToday(c,'veg')&&!pickedToday(c,'eggs'))
 assert(!plateUp(c,pan))
 const breakfast=structuredClone(c.shore.tin)
 assert.deepEqual(breakfast.fresh,['veg','eggs'])
 for(let i=0;i<6;i++)assert(freshBite(i,breakfast))
 c.shore.tin=null
 assert(plateUp(c,stove()))
 const usual=c.shore.tin
 assert(!usual.fresh)
 assert(!freshBite(0,usual))
 assert.equal(nourish(c,breakfast).mood,nourish(c,usual).mood+4)
 const lemons=c.shore.stock.lemon
 advance(c,1440)
 assert.equal(c.shore.stock.lemon,lemons)
 assert(!pickedToday(c,'lemon'))
 assert.equal(usePortion(c,'lemon'),false)
 assert.equal(c.shore.stock.lemon,lemons-1)
}
console.log('Kitchen · same-day harvest, one fresh serving, dialogue, bonus and next-day inventory passed')

for(const [sign] of banners.entries()){
 const c=save()
 assert(!canInvite(c)&&!inviteFarm(c,sign))
 c.farm={shared:0}
 assert(canInvite(c))
 for(const invalid of [null,1.1,-2,4,NaN,'0','length']){
  assert(!inviteFarm(c,invalid))
  assert(!onList({farm:{ticket:{sign:invalid}}},false,false))
 }
 assert(inviteFarm(c,sign))
 assert(!canInvite(c))
 assert(!inviteFarm(c,(sign+1)%3))
 const reload=JSON.parse(JSON.stringify(c))
 assert(!onList(reload,true,false))
 assert(!onList(reload,false,true))
 assert(onList(reload,false,false))
 assert.equal(reload.farm.ticket.sign,sign)
 const result={foe:4,score:[2,1],goals:1,assists:0}
 const memory=rememberVisit(reload,result)
 assert.equal(memory.sign,sign)
 assert.equal(memory.number,c.num)
 assert(!onList(reload,false,false))
 assert(!rememberVisit(reload,result))
 result.score[0]++
 assert.deepEqual(memory.score,[2,1])
 for(let i=0;i<3;i++){
  const lines=[memory,{...memory,goals:0,assists:1},{...memory,forfeit:true},
   ...[[2,0],[1,1],[0,3]].map(score=>({...memory,goals:0,score}))].map(info=>afterGame(info,i))
  assert.equal(new Set(lines).size,6)
  assert(lines.every(text=>typeof text==='string'&&text.length>20))
 }
 assert(!canInvite(reload))
 reload.farm.shared=1
 assert(canInvite(reload))
}
console.log('Supporters · ticket eligibility, three banners, quick/away, persistent memories and 18 replies passed')

{
 let c=save()
 const write=(sign,forfeit=false)=>{
  const stamp=day(c)
  ;(c.farm??={}).shared=stamp
  assert(inviteFarm(c,sign))
  c.round++
  return rememberVisit(c,{forfeit,foe:3,score:[2,sign],goals:+(sign===0),assists:+(sign===1)})
 }
 write(0,true)
 assert(!c.farm.letters)
 const scores=[]
 for(let i=0;i<3;i++){
  c.date+=1440
  const v=write(i)
  assert(v.posted)
  scores.push(v.score)
  c=JSON.parse(JSON.stringify(c))
  const id='stand'+i
  assert(!frameCard(c,id)&&!readCard(c,id))
  c.date=mailTime(v)-1
  assert.equal(postbag(c).length,i)
  c.date++
  assert.equal(postbag(c).length,i+1)
  assert.equal(unreadCards(c),i+1)
  assert.equal(unreadShopCards(c),0)
 }
 const before=JSON.stringify(c.farm.letters)
 c.date+=1440;c.num=39;c.club=6
 assert(!write(1).posted)
 assert.equal(JSON.stringify(c.farm.letters),before)
 assert.deepEqual(matchPost(c).map(p=>p.visit.score),scores)
 assert.equal(new Set(matchPost(c).map(p=>p.message)).size,3)
 for(const card of postbag(c)){
  assert(card.visit.club!==c.club&&card.visit.number!==c.num)
  assert(!frameCard(c,card.id))
  assert(readCard(c,card.id)&&!readCard(c,card.id))
  assert(frameCard(c,card.id))
  assert.equal(framed(c).id,card.id)
 }
 assert(!unreadCards(c))
 const photo=keepShot(c,{src:'data:image/jpeg;base64,YQ==',name:'Ev'})
 assert(pinShot(c,photo.id)&&!framed(c))
 assert(frameCard(c,'stand1')&&!c.postcards.pin)
 assert.equal(framed(JSON.parse(JSON.stringify(c))).id,'stand1')
}
console.log('Kale arkası · delayed mail, unique match prints, early exit, transfer, pinning and reload passed')
