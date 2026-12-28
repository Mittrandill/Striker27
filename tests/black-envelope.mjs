import assert from 'node:assert/strict'
import {prepareEnvelope,retired,closedCareer,farmOnly,offerFor,pendingDeal,decideDeal,settleDeal,odds} from '../src/black-envelope.js'
import {advance,makePlayer,createCareer,day,skip,sign,settle,simulate,completeTraining} from '../src/career.js'
import {decisionSave} from '../src/decision-save.js'
import {upgradeCareer} from '../src/career-upgrade.js'
import {authorized} from '../src/club-access.js'
import {inFarm,newShift,orderFor,payRate} from '../src/solis-work.js'
import {putInBasket,workIssue,choreIds} from '../src/farm-life.js'
import {shotTotals} from '../src/shots.js'
import {Match} from '../src/match.js'

const reload=c=>upgradeCareer(JSON.parse(JSON.stringify(c)))
const atOffer=(seed,round)=>{
 const c=createCareer('Tomas Reed')
 c.envelope.seed=seed
 while(c.round<round){
  assert(!offerFor(c))
  settle(c,simulate(c))
 }
 assert(offerFor(c))
 return c
}
{
 const c=makePlayer()
 assert(!offerFor(c))
 assert(prepareEnvelope(c))
 const {seed}=c.envelope
 assert(!prepareEnvelope(c))
 assert.equal(c.envelope.seed,seed)
 const legacy=reload(c)
 assert.equal(legacy.envelope.seed,seed)
 assert.equal(offerFor(legacy),null)
}
// A known career where the first envelope is on match three, followed
// by an offer on the season finale two seasons later, at a different club.
{
 let c=atOffer(0,2)
 const offer=offerFor(c)
 assert.deepEqual(offerFor(reload(c)),offer)
 assert.equal(offer.price,100000)
 assert(!decideDeal(c,'later'))
 assert.equal(decideDeal(c,'accept').outcome,'signed')
 c=reload(c)
 assert(!offerFor(c))
 assert(!decideDeal(c,'refuse'))
 assert.equal(pendingDeal(c).price,offer.price)
 const quick=new Match(c,()=>{},130,true)
 assert.deepEqual(quick.result.score,[0,0])
 for(const trust of [10,99]){
  c.trust=trust
  const match=new Match(c,()=>{},135)
  assert.deepEqual(match.result.score,[0,1])
  assert.equal(match.result.scoring.length,1)
  assert.equal(match.result.scoring[0].minute,2)
  assert.equal(match.minute,trust<20?57:2)
  assert.equal(match.time,trust<20?0:3)
  assert.equal(match.result.teams[1].shots,1)
  assert.deepEqual(shotTotals(match.result.shots),{goals:1,onTarget:1,count:1,average:12.62})
 }
 skip(c)
 const {cash,earned}=c
 const sim=simulate(c)
 assert(sim.score[1]>=1)
 const result=settle(c,sim)
 assert.equal(result.deal.caught,false)
 assert.equal(c.cash,cash+result.income+offer.price)
 assert.equal(c.earned,earned+result.income+offer.price)
 assert.equal(c.envelope.history[0].returnSeason,3)
 assert(!pendingDeal(c))
 assert.equal(settleDeal(c),null)
 assert.equal(c.cash,cash+result.income+offer.price)
 assert.equal(c.results[0].deal.price,offer.price)
 while(c.season<3||c.round<6){
  assert(!offerFor(c))
  if(c.offers){
   if(c.season===1)c.offers.push({id:4,wage:6000,bonus:1000})
   sign(c,c.season===1?c.offers.length-1:0)
  }else settle(c,simulate(c))
 }
 c=reload(c)
 assert.equal(c.club,4)
 const second=offerFor(c)
 assert(second.repeat)
 assert.equal(second.price,c.salary*50)
 assert(decideDeal(c,'accept'))
 const again=settle(c,simulate(c))
 assert(again.deal.repeat&&!again.deal.caught)
 assert(c.offers.length)
 sign(c,0)
 assert.equal(c.season,4)
 assert(!pendingDeal(c))
 assert.equal(c.envelope.history.length,2)
}
{
 const c=atOffer(0,2)
 assert.equal(decideDeal(c,'refuse').outcome,'refused')
 assert(!closedCareer(c))
 assert(!offerFor(reload(c)))
 assert(!decideDeal(c,'accept'))
 assert.deepEqual(new Match(c,()=>{}).result.score,[0,0])
 assert(!settle(c,simulate(c)).deal)
}
function locked(c){
 const before=structuredClone(c)
 assert(!offerFor(c))
 assert(!decideDeal(c,'accept'))
 assert(!simulate(c))
 assert(!settle(c,{score:[3,0]}))
 assert(!sign(c,0))
 assert(completeTraining(c,'run','club',5))
 skip(c)
 assert.deepEqual(c,before)
}
{
 const c=atOffer(2,6)
 assert.equal(decideDeal(c,'refuse').outcome,'killed')
 const dead=reload(c)
 assert(closedCareer(dead)&&retired(dead)&&!farmOnly(dead))
 locked(dead)
 advance(dead,100)
 assert.equal(dead.date,c.date)
 assert(!newShift(dead))
 assert(workIssue(dead,'feedCows'))
}
for(const [seed,round] of [[23,5],[116,6]]){
 const c=atOffer(seed,round)
 assert(decideDeal(c,'accept'))
 const {cash}=c
 c.sandGames={rounds:[{again:true},{again:true,resolved:'played'}]}
 const r=settle(c,{score:[0,3],note:3,goals:0,assists:0,passes:0,forfeit:true})
 assert(r.deal.caught)
 const farm=reload(c)
 assert(farmOnly(farm))
 assert(!closedCareer(farm))
 assert(!authorized(farm))
 assert.equal(farm.salary,0)
 assert.equal(farm.cash,cash+r.income)
 assert.equal(farm.offers,null)
 assert.deepEqual(farm.sandGames.rounds.map(r=>r.resolved),['cancelled','played'])
 assert(inFarm(farm.x,farm.z)&&!inFarm(28,-4))
 locked(farm)
 const old=day(farm),stats=farm.apps
 const orders=new Set()
 // Full bags and a passed kickoff date must not stop a farm career.
 farm.shore={stock:{eggs:100,lemon:100,veg:100}}
 for(let n=1;n<=20;n++){
  orders.add(orderFor(farm).id)
  for(const id of choreIds){
   const before=farm.cash
   for(let i=0;i<3;i++){
    assert(!workIssue(farm,id))
    const turn={id,row:0,day:day(farm),before:i}
    assert(putInBasket(farm,turn,i))
    assert(!putInBasket(farm,turn,i))
   }
   assert(workIssue(farm,id))
   assert.equal(farm.cash,before+payRate(farm,id))
  }
  assert.equal(farm.envelope.work.days,n)
  assert.equal(farm.envelope.work.jobs,4*n)
  assert.equal(farm.envelope.work.today,800)
  assert.equal(farm.envelope.work.total,n*800)
  assert(newShift(farm))
  assert.equal(farm.envelope.work.today,0)
  assert.equal(farm.apps,stats)
 }
 assert.equal(orders.size,4)
 assert.equal(day(farm),old+20)
 assert.equal(farm.cash,cash+r.income+16000)
 // A player staying up past midnight must still get that morning's order.
 const afterMidnight=reload(farm)
 const target=day(afterMidnight)+1
 afterMidnight.date=target*1440+12
 const order=orderFor(afterMidnight)
 assert(newShift(afterMidnight))
 assert.equal(afterMidnight.date,target*1440+390)
 assert.equal(afterMidnight.envelope.work.day,target)
 assert.equal(orderFor(afterMidnight),order)
 locked(reload(farm))
}

// These two tabs share the same local slot, but their in-memory copies
// advance independently. Simulate an old tab being hidden after a choice.
for(const seed of [0,2,23]){
 const c=atOffer(seed,seed===0?2:seed===2?6:5)
 let data=JSON.stringify(c),fail=false,blocks=0
 const browser=()=>({getItem:()=>data,setItem(k,value){if(fail)throw Error('quota');data=value}})
 const tab=()=>decisionSave(browser,'test',()=>blocks++)
 const live=tab(),old=tab()
 c.x+=1
 assert(old.store(JSON.stringify(c)))
 const oldRaw=data
 decideDeal(c,seed===2?'refuse':'accept')
 fail=true
 assert.throws(()=>live.store(JSON.stringify(c)),/quota/)
 assert.equal(data,oldRaw)
 fail=false
 assert(live.store(JSON.stringify(c)))
 assert(!old.store(oldRaw))
 assert.equal(blocks,1)
 assert.equal(data,JSON.stringify(c))
 const preMatch=tab()
 const prior=data
 if(!retired(c)){
  settle(c,simulate(c))
  assert(live.store(JSON.stringify(c)))
  assert(!preMatch.store(prior))
  assert.equal(blocks,2)
  assert.equal(data,JSON.stringify(c))
 }
 assert(!old.store(oldRaw))
}

// Play every fixture in 60 seasons and check *all* sliding ten-season
// windows, including windows crossing S10/S11. Test both player choices.
let first=0,second=0,deaths=0,caught=0,accepted=0,quiet=0,eligible=0
const sample=6000,seasons=60
for(let seed=0;seed<sample;seed++){
 const c={club:0,salary:4000,earned:0,cash:0,envelope:{seed,history:[]}}
 const visits=[]
 for(c.season=1;c.season<=seasons&&!retired(c);c.season++){
  if(c.season===11&&!visits.length)quiet++
  const last=c.envelope.history.at(-1)
  const due=last?.returnSeason===c.season
  if(!last||c.season-last.season>10)eligible++
  let seen=0
  for(c.round=0;c.round<7;c.round++){
   const proposal=offerFor(c)
   if(!proposal)continue
   assert.equal(++seen,1)
   assert.equal(proposal.repeat,due)
   assert(!last||due||c.season-last.season>10)
   if(due)second++
   else first++
   visits.push(c.season)
   assert(visits.length<3||c.season-visits.at(-3)>=10)
   const refusal=structuredClone(c)
   if(decideDeal(refusal,'refuse').outcome==='killed')deaths++
   if(seed%4===3){
    decideDeal(c,'refuse')
   }else{
    const entry=decideDeal(c,'accept')
    accepted++
    if(settleDeal(c).caught)caught++
    if(entry.outcome==='paid'&&!due){
     assert(entry.returnSeason-c.season>=2&&entry.returnSeason-c.season<=4)
    }else assert(!entry.returnSeason)
   }
   assert(!offerFor(c))
  }
  if(due)assert.equal(seen,1)
 }
}
const within=(n,all,p)=>assert(Math.abs(n/all*100-p)<1.4)
within(first,eligible,odds.visit)
within(deaths,first+second,odds.death)
within(caught,accepted,odds.caught)
assert(quiet>sample*.45&&quiet<sample*.63)
assert(second>1000&&caught>1000)
console.log(sample+' careers × up to '+seasons+' seasons · '+quiet+' quiet first decades · '+first+' first offers / '+eligible+' eligible seasons · '+second+' return visits · '+caught+' caught / '+accepted+' accepted · '+deaths+' fatal refusals / '+(first+second)+' choices · rolling limit, lockouts, reloads and 20 farm shifts passed')
