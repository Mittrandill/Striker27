import assert from 'node:assert/strict'
import * as sim from '../src/career.js'
import {Match} from '../src/match.js'
import {clubs,catalog,contacts} from '../src/data.js'

const roster = new Set()
for(let week=0;week<7;week++){
 const pairs=sim.schedule(week)
 assert.equal(new Set(pairs.flat()).size,8)
 for(const p of pairs)roster.add([...p].sort().join())
}
assert.equal(roster.size,28)
const a=sim.makePlayer()
const b=sim.makePlayer()
a.stats[0]++
assert.notEqual(a.stats[0],b.stats[0])
a.home[0][1]++
assert.notEqual(a.home[0][1],b.home[0][1])
assert.equal(Object.keys(catalog).length,20)
assert.ok(!sim.valid(b,['bike',0,4,0,2],-1))
assert.ok(!sim.valid(b,['sofa',-.6,.7,0,2],-1))
assert.ok(sim.valid(b,['ball',-3.7,3,0,4],-1))
assert.ok(!sim.valid(b,['desk',6.7,2,1,4],-1))
assert.deepEqual(sim.bounds(['desk',2,2,1]),[2,2,.9,1.57])
const poor=sim.makePlayer()
poor.cash=0
const empty=JSON.stringify(poor)
sim.eat(poor,6);assert.equal(JSON.stringify(poor),empty)
sim.eat(poor,0);assert.ok(poor.water>90)
const trained=sim.makePlayer(),old=trained.stats[0]
sim.exercise(trained,0,5)
assert.equal(trained.stats[0],old+1)
assert.ok(trained.water<41&&trained.food<55&&trained.energy<66)
sim.rest(trained,'sleep')
assert.ok(trained.energy>95&&trained.water<30)
for(const i of contacts.keys()){
 for(const opt of [1,2]){
  const c=sim.makePlayer()
  for(let step=1;step<=3;step++){
   sim.chat(c,i,opt)
   sim.chat(c,i,opt)
   assert.equal(c.talked[i],step)
   sim.advance(c,1440)
  }
  assert.equal(c.chats[i].length,3)
 }
}
const pal=sim.makePlayer()
sim.meet(pal,0,2);assert.equal(pal.guest,-1)
sim.chat(pal,0,1);sim.meet(pal,0,2);assert.equal(pal.guest,0)
const wallet=pal.cash
sim.meet(pal,0,4);assert.equal(pal.cash,wallet)
sim.advance(pal,181);assert.equal(pal.guest,-1)
const bad=sim.makePlayer(),good=sim.makePlayer()
Object.assign(bad,{energy:10,food:0,water:0,mood:25})
sim.eat(good,6);sim.eat(good,4);sim.skip(bad);sim.skip(good)
assert.ok(sim.ready(good)-sim.ready(bad)>40)
assert.equal(sim.starter(bad),false);assert.equal(sim.starter(good),true)
assert.equal(new Match(bad,()=>{}).start,57)
assert.ok(new Match(good,()=>{}).stamina>85)
assert.equal(sim.before(bad),0)
const balance=bad.cash
assert.ok(sim.pay(bad,30,5))
assert.equal(bad.cash,balance)
for(let club=0;club<clubs.length;club++){
 const c=sim.makePlayer('Ada',0,club)
 c.stats.fill(92)
 for(let k=0;k<7;k++){
  const other=sim.opponent(c)
  sim.skip(c)
  const r=sim.settle(c,{score:[3,0],goals:1,assists:1,note:9.4,passes:14})
  assert.equal(r.foe,other)
  assert.equal(c.table[other].ga>=3,true)
  assert.equal(c.table[c.club].pts,3*(k+1))
  assert.ok(c.table.every(row=>row.played===k+1))
  assert.equal(c.table.reduce((a,b)=>a+b.gf-b.ga,0),0)
  assert.equal(c.goals,k+1)
 }
 assert.equal(c.offers.length,4)
 assert.equal(c.trophies,1)
 assert.ok(c.earned>=7*4000)
 const wage=c.salary
 sim.sign(c,1)
 assert.notEqual(c.club,club)
 assert.ok(c.salary>wage)
 assert.equal(c.season,2);assert.equal(c.round,0)
 assert.equal(c.career[0].goals,7)
}
for(let role=0;role<3;role++){
 let ended=0
 const c=sim.makePlayer('Bora',role)
 const m=new Match(c,(event,out)=>{if(event==='end'){ended++;assert.ok(out.note>=3&&out.note<=10)}},34)
 assert.equal(m.players.length,22)
 assert.ok(m.players.slice(11).every(p=>Math.hypot(p.x,p.z)>9))
 m.key('KeyW',true);m.key('ShiftLeft',true)
 for(let n=0;n<9000&&!m.over;n++){
  if(n%240===130){m.key('KeyJ',true);m.key('KeyJ',false)}
  if(n%190===60)m.key('Space',true)
  if(n%190===91)m.key('Space',false)
  m.update(1/90)
  assert.ok(Number.isFinite(m.ball.x+m.ball.y+m.ball.z+m.stamina))
 }
 assert.equal(ended,1)
 assert.ok(m.result.goals+m.result.assists<=m.result.score[0])
}
console.log('Passed · 28 fixtures, 8 careers, 36 conversations, camp, friends, training, apartment and 3 live matches')
import {Finishing} from '../src/drill.js'
const drill=new Finishing(97)
for(let n=0;n<5;n++){
 drill.step(.55,n%2?1:-1)
 drill.shoot(true)
 drill.step(.43,0)
 assert.equal(drill.shoot(false),true)
 for(let j=0;j<121;j++)drill.step(1/60,0)
 assert.equal(drill.tries,n+1)
}
assert.equal(drill.done,true)
assert.equal(drill.goals,5)
console.log('Passed · five aimed shots from alternating sides')
import {choose,stage,challenge,gamePhoto} from '../src/story.js'
for(const choice of [1,2]){
 const c=sim.makePlayer()
 choose(c,0,choice)
 assert.equal(stage(c),0)
 choose(c,1,choice);choose(c,0,choice);challenge(c,2)
 assert.equal(stage(c),2)
 challenge(c,3)
 gamePhoto(c,{forfeit:true})
 assert.equal(stage(c),3)
 gamePhoto(c,{goals:1})
 choose(c,1,choice)
 assert.equal(stage(c),5)
 const ending=JSON.stringify(c)
 choose(c,1,choice)
 assert.equal(JSON.stringify(c),ending)
}
console.log('Passed · Yamuk Kale, both endings and single reward')
