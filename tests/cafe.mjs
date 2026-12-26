import assert from 'node:assert/strict'
import {makePlayer,createCareer} from '../src/career.js'
import {hold,held,itemName,sip,transfer} from '../src/belongings.js'
import {Barista,shift,coffeeIssue,cupTime,priceFor,cupsRemaining,handover,freeAfter,cupSize} from '../src/barista.js'
import {coffees} from '../src/drinks.js'
import {freeTop,alignCups,clearTop} from '../src/table-space.js'
const reload=c=>JSON.parse(JSON.stringify(c))

function tick(g,fps,until,n=12){
 for(let i=0;i<fps*n&&!until();i++)g.step(1/fps)
 assert.ok(until(),g.phase+' timed out at '+fps+' fps')
}
for(const fps of [8,15,27,60,144]){
 const c=createCareer()
 c.car={cargo:[]}
 for(let i=0;i<freeAfter+1;i++){
  const kind=i%3,g=new Barista(c,kind),cost=i===freeAfter?0:coffees[kind].price
  const {cash,date}=c
  assert.equal(priceFor(c,kind),cost)
  assert.ok(!handover(c,g))
  tick(g,fps,()=>g.phase==='serve')
  assert.equal(c.cash,cash)
  assert.equal(c.hand,null)
  assert.deepEqual(g.levels,g.goal)
  tick(g,fps,()=>g.phase==='delivered')
  assert.equal(handover(c,g).price,cost)
  assert.equal(handover(c,g),undefined)
  assert.equal(c.cash,cash-cost)
  assert.equal(c.date,date+cupTime)
  assert.equal(itemName(held(c)),coffees[kind].name)
  assert.equal(c.sips,2)
  c.energy=50
  assert.ok(sip(c))
  transfer(c,'store')
  assert.equal(c.hand,null)
  c.car=reload(c.car)
  transfer(c,'take',0)
  assert.equal(held(c).brew||0,kind)
  assert.equal(c.sips,1)
  assert.ok(sip(c));assert.ok(!sip(c))
  assert.equal(c.energy,50+coffees[kind].effect.energy)
  assert.equal(itemName(held(c)),'Boş bardak')
  hold(c,null)
  assert.equal(c.brew,undefined)
 }
 assert.equal(c.kahve.beans,0)
}
for(const fps of [10,25,60,120]){
 let c=makePlayer()
 const start=c.cash,when=c.date
 assert.equal(shift(c).served,0)
 for(let i=0;i<3;i++){
  const g=new Barista(c)
  const duplicate=new Barista(c)
  assert.equal(g.index,i)
  assert.equal(g.kind,i)
  g.serve()
  assert.equal(g.phase,'fill')
  g.input(true)
  g.select(0)
  assert.equal(g.tap,1)
  tick(g,fps,()=>g.full)
  assert.equal(g.total,cupSize)
  assert.equal(g.stars,0)
  g.reset()
  assert.equal(g.total,0)
  assert.equal(g.running,false)
  for(const tap of [1,2,0]){
   if(!g.goal[tap])continue
   g.select(tap)
   tick(g,fps,()=>g.spot===tap)
   g.input(true)
   tick(g,fps,()=>g.levels[tap]>=g.goal[tap]-3.7)
   g.input(false)
  }
  assert.equal(g.stars,3)
  assert.ok(g.canServe)
  g.serve()
  assert.equal(g.phase,'serve')
  assert.equal(handover(c,g),undefined)
  tick(g,fps,()=>g.phase==='delivered')
  assert.equal(handover(c,g).tip,45)
  assert.equal(handover(c,g),undefined)
  duplicate.phase='delivered'
  assert.equal(handover(c,duplicate),undefined)
  assert.equal(cupsRemaining(c),2-i)
  c=reload(c)
 }
 assert.equal(c.kahve.perfect,3)
 assert.equal(c.cash,start+300)
 assert.equal(c.date,when+45)
 assert.ok(coffeeIssue(c))
 c.date=1440+419
 assert.ok(coffeeIssue(c));c.date++
 assert.equal(coffeeIssue(c),undefined)
 assert.equal(cupsRemaining(c),3)
 assert.equal(shift(c).earned,0)
 c.date=1440+1246
 assert.ok(coffeeIssue(c))
}
{
 const c=makePlayer()
 c.cash=50
 assert.ok(coffeeIssue(c,0))
 c.cash=200
 c.next=c.date+14
 assert.ok(coffeeIssue(c,0))
 assert.ok(coffeeIssue(c))
 c.next+=1200
 c.outing={i:4,k:1}
 assert.ok(coffeeIssue(c))
 delete c.outing
 const g=new Barista(c)
 g.input(true)
 tick(g,60,()=>g.total>=95)
 g.input(false);g.serve()
 assert.equal(g.stars,0)
 tick(g,60,()=>g.phase==='delivered')
 assert.equal(handover(c,g).tip,0)
 assert.equal(c.cash,255)
}
for(const type of ['desk','table','coffee','island']){
 const c=makePlayer()
 Object.assign(c,{x:0,z:.85,home:[['plant',4,1,1,0],[type,0,0,0,0]],cups:[{place:'street',x:12,y:.3,z:15}]})
 const p=freeTop(c,0)
 assert.equal(p.support,1)
 const a={...p,sips:1,place:'home',brew:1}
 c.cups.push(a)
 assert.notEqual(freeTop(c,0)?.slot,p.slot)
 c.home[1]=[type,2,1,1,2]
 alignCups(c)
 assert.ok(Math.abs(a.x-2-p.z)<1e-7)
 assert.ok(Math.abs(a.z-1+p.x)<1e-7)
 assert.equal(a.y,p.y)
 assert.ok(!clearTop(c,0))
 c.home.shift()
 assert.equal(a.support,0)
 assert.equal(a.brew,1)
 assert.ok(clearTop(c,0))
 assert.equal(a.support,undefined)
 assert.equal(a.y,.025)
 assert.deepEqual(c.cups[0],{place:'street',x:12,y:.3,z:15})
}
console.log('Kıyı Kahve · three recipes, all taps, cup levels, cargo, shifts, handover, loyalty, save/reload and furniture passed')
