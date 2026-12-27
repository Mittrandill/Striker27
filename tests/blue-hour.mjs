import assert from 'node:assert/strict'
import {settleIn,recipes,plateUp,land} from '../src/shore.js'
import {keepShot,getRoll,pinShot} from '../src/postcards.js'
import {mailTime,cardAt,postbag,unreadCards,readCard,frameCard,framed} from '../src/keepsakes.js'
import {SeaTrial,circuit,launch} from '../src/open-water.js'
import {nextDrink,handover} from '../src/barista.js'
import {careFor} from '../src/cat-care.js'
import {merchants,visitShop,localPoint} from '../src/shops.js'
import {orders,findOrder,ordersDone,pinnedOrder,follow,usedBy,completeCollection,boatInlay,materials,nextBasket,spec,fits,samples,saleIssue,signOff,displayMinutes,artisanGoal} from '../src/commissions.js'
import {outfit,owns,wear,wearing} from '../src/wardrobe.js'
import {restConflict} from '../src/training.js'
import {guestIssue,publicHooks,eveningIssue,eveningDuration,gather,lightAtPier,unhook,conversation,promiseChoice} from '../src/evening.js'
import {kept,conversations,promiseOf,newReplies} from '../src/evening-stories.js'
import {createCareer,day,advance,completeTraining} from '../src/career.js'
import {Kayak,pots,slip,relative,guideTo,guidedStroke,steer,rudder,distance,clearance,mooring,reefs,piers} from '../src/kayak.js'
import {crafts,glassLimit,remaining,availablePot,nextMark,kayakIssue,launchKayak,landGlass,beachKayak} from '../src/blue-hour.js'
import {Pendant} from '../src/pendulum.js'
import {Wheel,carryLamp,carried,benchIssue,collect,cleanName,canSet,fire,workMinutes,kilnLeft,firingTime,shelveDraft,resumeWheel,shelf,atHomeLamp} from '../src/throwing.js'
import {forecast} from '../src/climate.js'
import {Yakamoz,visibility} from '../src/yakamoz.js'

let reference
for(const rate of [24,30,60,120,144]){
 const k=new Kayak()
 for(let i=0;i<rate*5;i++)k.step(1/rate,{ahead:true})
 assert(k.speed>2&&k.speed<3.92&&k.metres>9)
 if(!reference)reference=k
 assert(distance(k,reference)<.0001&&Math.abs(k.yaw-reference.yaw)<.0001)
 assert.equal(k.catch,reference.catch)
 k.stop()
 assert(!k.speed&&!k.dip&&!k.pull)
}
{
 const k=new Kayak(),input={}
 steer(input,'KeyW',true);steer(input,'ArrowUp',true);steer(input,'KeyW',false)
 assert.equal(rudder(input).drive,1)
 steer(input,'ArrowUp',false);assert(!rudder(input).drive)
 k.request(1,0)
 for(let j=0;j<80;j++)k.step(1/60,input)
 assert.equal(k.catch,1)
 assert(k.metres>.66)
 for(let j=0;j<100;j++)k.step(1/60,{back:true})
 assert(k.vz<0)
}
for(const b of [...piers,...reefs.slice(0,1)]){
 const k=new Kayak({x:b.x,z:b.z-10,yaw:Math.PI})
 for(let i=0;i<420;i++){
  k.step(1/30,{ahead:true})
  assert(clearance(k.x,k.z)>.299)
  if(k.bump>.37)break
 }
 assert(k.bump>.37)
 const {x,z}=k
 for(let i=0;i<91;i++)k.step(1/30,{back:true})
 assert(distance(k,{x,z})>1)
}
// Route both ways across every pair, starting with a heading that the
// player could have left after collecting another basket.
let passes=0
for(const rate of [24,60,144])for(const wind of [0,.94]){
 const stops=[...pots,slip]
 for(const start of stops)for(const goal of stops){
  if(start===goal)continue
  const dt=1/rate,k=new Kayak({...start,yaw:1.164*passes})
  for(let i=0;i<rate*45&&distance(k,goal)>3.28;i++){
   const next=guideTo(k,goal)
   k.step(dt,guidedStroke(k,{ahead:true},next,goal,dt),wind)
   assert(Number.isFinite(relative(k,goal)))
   assert(k.bump<.74,'guidance collision')
  }
  assert(distance(k,goal)<3.29,start.name+' → '+goal.name)
  const end=mooring(k,goal)
  assert(clearance(end.x,end.z)>.5)
  assert(distance(end,goal)<.812)
  passes++
 }
}
{
 const c=createCareer()
 const {date}=c
 assert.equal(remaining(c),6)
 for(const flag of ['riding','driving','swim','outing','hand']){
  const busy={...c,[flag]:flag==='hand'?0:true}
  assert(kayakIssue(busy)&&!launchKayak(busy))
 }
 assert(!launchKayak({...c,next:date+29}))
 let storm
 for(let i=1;i<10000&&!storm;i++){
  const sample={...c,date:510+i*360,next:1e8}
  const f=forecast(sample)
  if(f.thunder||f.index===6)storm=sample
 }
 assert(storm&&kayakIssue(storm))
 const trip=launchKayak(c)
 assert.equal(c.date,date+30)
 assert.equal(landGlass(c,trip,9),undefined)
 for(let i=0;i<6;i++){
  assert(landGlass(c,trip,i))
  assert(!landGlass(c,trip,i)&&!availablePot(c,i))
 }
 const m=crafts(c)
 assert.deepEqual(m.glass,[2,2,2])
 assert.equal(remaining(c),0)
 const points=c.level*100+c.xp
 assert(beachKayak(c,trip,{...slip,metres:140}))
 assert(!beachKayak(c,trip,{...slip,metres:140}))
 assert.equal(m.distance,140);assert.equal(m.tours,1)
 const another=launchKayak(c)
 beachKayak(c,another,{...slip,metres:140})
 assert.equal(c.level*100+c.xp,points+12)
 advance(c,1440)
 const next=JSON.parse(JSON.stringify(c))
 assert.equal(remaining(next),6)
 const fresh=launchKayak(next)
 assert(!landGlass(next,trip,0))
 assert(landGlass(next,fresh,0))
 assert.equal(crafts(next).visited[0],day(next))
 crafts(next).glass[2]=glassLimit
 assert(!landGlass(next,fresh,2))
}
console.log('Kayak, '+passes+' passages, weather, landings and daily stock OK')

// A saved draft owns neither stock nor time. A committed firing owns
// both, survives closing time, and can only be collected once.
let silhouette
for(const rate of [24,30,60,120,144]){
 const w=new Wheel()
 for(let i=0;i<rate;i++)w.step(1/rate,1,.043)
 for(let i=0;i<rate;i++)w.step(1/rate,-1,.36)
 assert(w.shaped&&w.height>.235&&w.height<.338)
 for(let i=1;i<w.r.length;i++)assert(Math.abs(w.r[i]-w.r[i-1])<=10)
 silhouette??=w.r.slice()
 assert.deepEqual(w.r,silhouette)
 w.reset()
 assert(!w.shaped)
 w.undo()
 assert.deepEqual(w.r,silhouette)
}
{
 const c=createCareer(),w=new Wheel(),s=crafts(c)
 const {cash,date}=c
 assert.equal(benchIssue(c,'try'),undefined)
 assert(benchIssue(c))
 w.press(.6,31)
 assert(!fire(c,w))
 s.glass=[1,0,2]
 assert(canSet(c,w.beads,0))
 w.beads=[0,0]
 assert(!canSet(c,[0],0))
 assert(!fire(c,w))
 w.beads=[0,2,2];w.motif=1
 shelveDraft(c,w,' Deniz <script> ')
 const draft=resumeWheel(JSON.parse(JSON.stringify(c)))
 assert.equal(draft.motif,1)
 assert.deepEqual(draft.beads,w.beads)
 assert.deepEqual(s.glass,[1,0,2])
 assert.equal(c.date,date)
 assert(!s.draft.name.includes('<'))
 assert.equal(cleanName('  Breeze  ve    Gül '),'Breeze ve Gül')
 assert(!fire({...c,next:date+20},w,'Geç'))
 const lamp=fire(c,w,'Atlas')
 assert.equal(lamp.name,'Atlas')
 assert.equal(c.cash,cash)
 assert.equal(c.date,date+workMinutes)
 assert.equal(kilnLeft(c),firingTime)
 assert.deepEqual(s.glass,[0,0,0]);assert(!s.draft)
 assert(!collect(c)&&!fire(c,w,'Tekrar'))
 w.beads[0]=1
 assert.deepEqual(lamp.beads,[0,2,2])
 const restored=JSON.parse(JSON.stringify(c))
 advance(restored,firingTime)
 assert.deepEqual(collect(restored),lamp)
 assert(!collect(restored))
 assert(shelf(restored,lamp.id))
 assert.equal(atHomeLamp(restored).name,'Atlas')
 assert(!shelf(restored,78231))
 assert.equal(crafts(restored).home,1)
 restored.date=19*60+14
 const t=crafts(restored)
 t.glass=[2,2,2]
 assert(fire(restored,w,'Gün batımı'))
 assert.equal(restored.cash,cash-65)
 assert(benchIssue(restored,'wait'))
 advance(restored,firingTime)
 assert(!collect(restored),'closed workshop')
 advance(restored,1440+8*60-restored.date)
 assert.equal(collect(restored).id,2)
 assert.equal(t.lamps.length,2)
}
console.log('Wheel input, inventory, kiln, draft and home display OK')

function summer(){
 const c=createCareer()
 settleIn(c)
 const m=crafts(c),w=new Wheel()
 m.glass=[2,1,0];w.beads=[0,1]
 w.press(.28,24)
 fire(c,w,'Yaz')
 advance(c,firingTime)
 assert(collect(c))
 c.place='street'
 return c
}
{
 const c=summer(),m=crafts(c)
 assert(restConflict(c,eveningDuration(c)))
 assert(!gather(c,0,0))
 assert(guestIssue(c,2)&&guestIssue(c,7)&&guestIssue(c,-2))
 assert(guestIssue(c,2.3))
 assert(!guestIssue(c,4),'15 bond should suffice')
 for(const flag of ['riding','driving','swim','outing','hand']){
  const busy={...c,[flag]:flag==='hand'?0:true}
  assert(eveningIssue(busy,1,0)&&!gather(busy,1,0))
 }
 assert(!gather({...c,next:900},1))
 assert(!gather({...c,date:1411},1))
 const storm=Array.from({length:400},(_,i)=>({...c,date:i*1440+1138,next:1e8})).find(p=>{
  const f=forecast({...p,date:p.date+15})
  return f.thunder||f.index===6
 })
 assert(storm&&/Fırtına/.test(eveningIssue(storm,1)))
 assert(shelf(c,1))
 const meeting=gather(c,1)
 assert.equal(c.date,1125)
 meeting.closed=true
 assert(!lightAtPier(c,meeting))
 assert.equal(m.home,1)
 assert(!m.hung.length)
 const solo=gather(c,1),xp=c.xp
 assert(lightAtPier(c,solo))
 assert(!lightAtPier(c,solo))
 assert(!conversation(c,solo)&&!promiseChoice(c,solo,0))
 assert.equal(m.home,0)
 assert(!shelf(c,1))
 const guest=gather(c,1,4)
 assert(lightAtPier(c,guest))
 assert(!gather(c,1,1))
 assert(!gather(c,1,4))
 assert.equal(m.nights,1)
 assert.equal(c.xp,xp+10)
 assert.equal(m.hung.length,1)
 assert(!promiseChoice(c,guest,3))
 guest.closed=true
 assert(!promiseChoice(c,guest,1))
 assert(!promiseOf(c,4))
 for(let i=2;i<=publicHooks+1;i++){
  m.lamps.push({...m.lamps[0],id:i})
  assert(lightAtPier(c,gather(c,i)))
 }
 assert.equal(m.hung.length,publicHooks)
 assert(!unhook(c,1))
 assert(shelf(c,1))
 assert(unhook(c,2)&&!unhook(c,2))
 assert(shelf(c,2))
 assert.equal(c.xp,xp+10)
}
const tasks={
 rondo:c=>completeTraining(c,'rondo','club',4),
 slalom:c=>completeTraining(c,'slalom','club',5),
 drill:c=>completeTraining(c,'drill','club',5),
 stretch:c=>completeTraining(c,'stretch','gym',4),
 study:c=>{
  completeTraining(c,'study','home',1)
  assert(promiseOf(c,3))
  visitShop(c,merchants.find(m=>m.id==='books'))
 },
 ship:c=>{
  const shot={src:'data:image/jpeg;base64,SGVsbG8=',subject:'boat'}
  keepShot(c,{...shot,subject:'bridge'})
  assert(promiseOf(c,1))
  const before=JSON.stringify(c)
  assert(!keepShot(c,shot,c.date,()=>false))
  assert.equal(JSON.stringify(c),before)
  assert(keepShot(c,shot,c.date,()=>newReplies(c)===1))
  assert.equal(getRoll(c).photos.length,2)
 },
 cook:c=>plateUp(c,{recipe:recipes[0],phase:'done',grade:1}),
 release:c=>land(c,{fish:{kind:2,cm:18},phase:'landed'},'free'),
 feed:c=>careFor(c,true),
 serve:c=>handover(c,{index:0,work:true,phase:'delivered',day:day(c),kind:nextDrink(c),stars:2}),
 swim:c=>{
  const lap=new SeaTrial()
  Object.assign(c,launch)
  lap.toggle(c)
  c.swim='sea'
  for(const p of circuit){
   Object.assign(c,p)
   lap.step(c,7)
  }
  c.swim=null
 },
 dock:c=>{
  const a=launchKayak(c)
  beachKayak(c,a,{...slip,metres:9})
  assert(promiseOf(c,4))
  beachKayak(c,launchKayak(c),{...slip,metres:12})
 }
}
for(const [i,person] of conversations.entries()){
 for(const [choice,offer] of person.choices.entries()){
  const c=summer()
  c.date=1150
  c.bonds[i]=23
  const start=gather(c,1,i)
  assert(!promiseChoice(c,start,choice))
  lightAtPier(c,start)
  assert.equal(c.bonds[i],26)
  assert.equal(conversation(c,start).text,person.lead)
  assert.equal(promiseChoice(c,start,choice),offer)
  assert.equal(conversation(c,start).pending,offer)
  assert(!promiseChoice(c,start,1-choice))
  assert(!kept(c,person.choices[1-choice].id))
  const loaded=JSON.parse(JSON.stringify(c))
  assert.equal(promiseOf(loaded,i),offer)
  tasks[offer.id](loaded)
  assert.equal(newReplies(loaded),1,offer.id)
  assert(!promiseOf(loaded,i))
  assert.equal(loaded.bonds[i],31,offer.id)
  assert(!kept(loaded,offer.id))
  assert.equal(loaded.bonds[i],31)
  assert.equal(loaded.mavi.evenings[0].kept,loaded.mavi.friends[i].note.date)
  assert.deepEqual(loaded.mavi.friends[i].finished,[offer.id])
  loaded.next=1e8
  for(let d=1;d<100;d++){
   loaded.date=d*1440+1130
   if(!eveningIssue(loaded,1,i))break
  }
  const again=gather(loaded,1,i)
  assert(lightAtPier(loaded,again))
  assert.equal(conversation(loaded,again).text,person.return)
  assert(!promiseChoice(loaded,again,choice))
  assert(promiseChoice(loaded,again,1-choice))
 }
}
console.log('Evening hours, weather, hook ownership, six guests, twelve promises, rewards and save rollback OK')

{
 const c=summer()
 const m=crafts(c)
 assert(!carryLamp(c,2))
 assert(shelf(c,1))
 assert(!carryLamp(c,1),'cannot reach through a wall')
 c.place='home'
 assert(carryLamp(c,1))
 assert(!m.home)
 assert.equal(carried(c),m.lamps[0])
 assert.equal(carried(JSON.parse(JSON.stringify(c))).id,1)
 assert(shelf(c,1)&&!m.carry)
 shelf(c,0);c.place='street';c.hand=0
 assert(!carryLamp(c,1))
 c.hand=null
 assert(carryLamp(c,1))
 assert(lightAtPier(c,gather(c,1)))
 assert(!m.carry&&!carryLamp(c,1))
 assert(unhook(c,1))
 assert(carryLamp(c,1))
 assert(carryLamp(c,0)&&!carried(c))
}
for(const rate of [15,24,30,60,120,144,240]){
 const p=new Pendant()
 let peak=0
 for(let i=0;i<=rate*2;i++){
  const t=i/rate
  p.step(Math.sin(t*8)*.24,1.68*Math.min(1,t),1/rate,.28)
  peak=Math.max(peak,Math.hypot(p.x,p.z))
 }
 assert(peak>.18&&peak<.2)
 assert(Math.abs(p.x-.1)<.008&&Math.abs(p.z+.016)<.003)
 for(let j=0;j<rate*3;j++)p.step(Math.sin(16)*.24,1.68,1/rate,.28)
 assert(Math.hypot(p.x,p.z)<.001)
 p.step(22,-138,1/rate)
 assert(!p.x&&!p.z)
}
console.log('Lantern location and hand swing at 15–240 Hz OK')

{
 const c=summer(),m=crafts(c),tee=outfit('craft')
 const bakery=findOrder('bakery'),first=m.lamps[0]
 const books=findOrder('books')
 m.glass=[0,0,0]
 assert.deepEqual(materials(c,books),{colors:[2],extra:1,complete:false})
 const target=nextBasket(c,books,slip)
 assert.equal(pots[target].glass,2)
 m.visited[target]=day(c)
 m.glass[2]++
 assert.equal(materials(c,books).extra,1)
 const other=nextBasket(c,books,pots[target])
 assert(other>=0&&other!==target)
 m.glass[pots[other].glass]++
 assert(materials(c,books).complete)
 assert.equal(nextBasket(c,books,slip),-1)
 m.glass=[0,0,0]
 m.visited=pots.map((p,i)=>p.glass===2?day(c):-1)
 assert(!materials(c,books).complete)
 assert.equal(nextBasket(c,findOrder('roastery'),slip),0)
 assert.equal(nextMark(c,5,true),6)
 assert.equal(nextMark(c,5),0)
 m.visited.fill(day(c))
 assert.equal(nextMark(c,5),6)
 assert(!owns(c,tee)&&!ordersDone(c))
 assert(!follow(c,'pottery'))
 assert(follow(c,'sports')&&pinnedOrder(c)===findOrder('sports'))
 assert(follow(c,'')&&!pinnedOrder(c))
 assert(fits(bakery,first))
 assert(!fits(findOrder('books'),first))
 assert(!fits(findOrder('roastery'),{...first,motif:2,beads:[0,1,2],r:[129]}))
 assert(!fits(findOrder('sports'),{...first,glaze:4,r:[96]}))
 assert(!fits(findOrder('books'),{...first,beads:[2],motif:1}))
 assert(!fits(findOrder('florist'),{...first,motif:1}))
 assert(fits(findOrder('sports'),{...first,glaze:4,r:[95]}))
 assert(fits(findOrder('roastery'),{...first,motif:2,beads:[0,1,2],r:[130]}))
 assert(!signOff(c,bakery,first),'must meet the shopkeeper')
 function visit(o){[c.x,c.z]=localPoint(o.shop,0,-1.64)}
 visit(bakery)
 const base=c.date
 c.date=19*60-5
 assert(!signOff(c,bakery,first),'closing in five minutes')
 c.date=19*60
 assert(!signOff(c,bakery,first),'closed')
 c.date=base
 assert(!signOff(c,bakery,{...first}))
 assert(!signOff(c,{...bakery,price:9999},first))
 for(const k of ['riding','driving','swim','outing','hand']){
  const prev=c[k];c[k]=k==='hand'?0:true
  assert(saleIssue(c,bakery,first))
  c[k]=prev
 }
 assert.equal(m.signs?.bakery,undefined)
 assert(shelf(c,1))
 // Make valid pieces through the normal wheel, then sell the individual drawings.
 for(const o of orders.slice(1)){
  const wheel=new Wheel()
  wheel.press(.47,35);wheel.press(.941,-32)
  wheel.motif=o.motif||0;wheel.glaze=o.glaze||0
  wheel.beads=o.id==='books'?[2,0]:o.colors.slice()
  m.glass=[2,2,2]
  const signed=fire(c,wheel,o.title)
  advance(c,firingTime)
  assert.equal(collect(c),signed)
  assert(spec(o,signed).every(pair=>pair[1]))
 }
 const {cash:money,xp,date}=c,lights=m.lamps.slice()
 let revenue=0
 for(const [i,o] of orders.entries()){
  const piece=lights.at(-1-i)
  visit(o)
  assert(follow(c,o.id))
  assert(samples(c,o).includes(piece))
  assert(!saleIssue(c,o,piece))
  assert(signOff(c,o,piece))
  assert.equal(ordersDone(c),i+1)
  assert.equal(usedBy(c,piece.id),o)
  assert.equal(completeCollection(c),orders.length===i+1)
  assert(!pinnedOrder(c))
  assert(!follow(c,o.id))
  assert(!signOff(c,o,piece))
  assert.equal(owns(c,tee),i+1>=artisanGoal)
  revenue+=o.price
  assert.equal(c.cash,money+revenue)
  assert.equal(c.date,date+displayMinutes*(i+1))
  assert.equal(c.xp,xp+10)
  if(i===0){
   const florist=findOrder('florist')
   visit(florist)
   assert(fits(florist,first)&&!samples(c,florist).includes(first))
   assert(!signOff(c,florist,first))
  }
 }
 assert.equal(revenue,1360)
 assert.deepEqual(boatInlay(c),lights.slice().reverse())
 m.plain=true
 assert(!boatInlay(c))
 m.plain=false
 assert.equal(m.royalties,revenue)
 assert.deepEqual(m.lamps,lights)
 assert.equal(atHomeLamp(c),first)
 assert.equal(c.mavi.stencil,lights.at(-artisanGoal).id)
 wear(c,tee.id,false,0)
 assert.equal(m.stencil,0)
 wear(c,tee.id,false,1)
 wear(c,tee.id,false,9999)
 assert.equal(m.stencil,1)
 const loaded=JSON.parse(JSON.stringify(c))
 assert.equal(wearing(loaded),'craft')
 assert.equal(ordersDone(loaded),orders.length)
 const stamp=loaded.mavi.signs.bakery,when=mailTime(stamp)
 assert.equal(when%1440,420)
 assert.equal(Math.floor(when/1440),1+Math.floor(stamp.at/1440))
 loaded.date=when-.01
 assert(!unreadCards(loaded)&&!postbag(loaded).length)
 assert(!readCard(loaded,'bakery')&&!frameCard(loaded,'bakery'))
 loaded.date=when
 assert.equal(unreadCards(loaded),orders.length)
 assert.deepEqual(postbag(loaded).map(p=>p.id),orders.map(o=>o.id))
 assert(!frameCard(loaded,'bakery'))
 assert(readCard(loaded,'bakery')&&!readCard(loaded,'bakery'))
 assert.equal(unreadCards(loaded),orders.length-1)
 const roll=getRoll(loaded),photo=keepShot(loaded,{src:'data:image/jpeg;base64,QQ==',name:'Martılar'})
 assert(pinShot(loaded,photo.id))
 assert(frameCard(loaded,'bakery'))
 assert.deepEqual(framed(loaded).piece,first)
 assert(!roll.pin)
 assert.equal(roll.photos.length,1)
 assert(pinShot(loaded,photo.id))
 assert(!framed(loaded))
 assert(frameCard(loaded,'bakery')&&frameCard(loaded,'bakery')&&!framed(loaded))
 const old=JSON.parse(JSON.stringify(loaded))
 old.date+=9*1440
 assert.equal(postbag(old).length,orders.length)
 assert.equal(unreadCards(old),orders.length-1)
 assert(!readCard(old,'bakery'))
 assert(!cardAt(old,'missing'))
 assert.equal(old.cash,loaded.cash)
 assert.equal(loaded.cash,money+revenue)
}
console.log('Five shopfronts, unique prints, closing times, saved fees and the new wardrobe unlock OK')

{
 const light=(hour,sky)=>visibility(forecast({climate:{season:1,sky},date:hour*60}))
 assert.equal(light(12,0),0)
 assert(light(23,0)>.9&&light(23,3)<.27&&light(23,5)<.2)
 for(const size of [100,160]){
  const beds=[]
  for(const rate of [15,30,60,144]){
   const bed=new Yakamoz(size)
   const pixels=bed.data
   bed.reset(-44,58)
   bed.stir(-44.8,58.4,.736,.82)
   const peak=Math.max(...pixels)
   assert(peak>175)
   // Follow a passing hull. The plume must remain near the original spot.
   for(let i=1;i<=rate;i++)bed.step(1/rate,-44+i/rate*3,58+i/rate)
   assert.equal(bed.data,pixels)
   const faint=Math.max(...pixels),i=pixels.indexOf(faint)
   assert(faint>6&&faint<peak)
   assert(Math.abs(bed.x+(i%size+.5)/bed.scale+44.8)<.27)
   assert(Math.abs(bed.z+(Math.floor(i/size)+.5)/bed.scale-58.4)<.27)
   beds.push(pixels.slice())
   for(let j=0;j<rate*4;j++)bed.step(1/rate,-41,59)
   assert(!bed.left&&!pixels.some(Boolean))
   bed.stir(-41,59,1,.8)
   bed.step(.04,-21,101)
   assert(!pixels.some(Boolean),'no ghost tracks after changing scenes')
   bed.step(.16,-21,101,{yaw:.5,speed:2.6,vx:0,vz:2.6})
   assert(pixels.some(Boolean))
  }
  for(const grid of beds)assert.deepEqual(grid,beds[0])
 }
}
console.log('Night water, world-space eddies, wake expiry and daylight at 15–144 Hz OK')
