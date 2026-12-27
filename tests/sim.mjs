import assert from 'node:assert/strict'
import * as sim from '../src/career.js'
import {Match} from '../src/match.js'
import {authorized} from '../src/club-access.js'
import {clubs,catalog,contacts} from '../src/data.js'

import {district,limits} from '../src/lots.js'
import {Walkways} from '../src/walkways.js'
import {FrameBudget} from '../src/frame-budget.js'
import {merchants,trading,visitShop} from '../src/shops.js'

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
assert.equal(Object.keys(catalog).length,22)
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
 assert.ok(authorized(c))
 assert.ok(c.salary>wage)
 assert.equal(c.season,2);assert.equal(c.round,0)
 assert.equal(c.career[0].goals,7)
}
for(let role=0;role<3;role++){
 let ended=0
 const c=sim.makePlayer('Theo',role)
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
console.log('Passed · Side Net, both endings and single reward')

// The same parcel boundaries, street graph and collision radii are used in play.
assert.equal(district.length,43)
for(const [i,p] of district.entries()){
 const [x,z,x1,z1]=p.bounds
 assert.ok(x>=-limits.side&&z>=-limits.north&&x1<=limits.side&&z1<=limits.south)
 assert.ok(p.len>2.5&&p.side>=.7&&p.w>4.5&&p.d>4)
 assert.ok(Math.abs(p.depth-p.len-p.rear-p.d)<1e-5)
 for(const {bounds:[a,b,c,d]} of district.slice(i+1)){
  assert.ok(x1<=a||x>=c||z1<=b||z>=d,'Overlapping parcel at '+p.street)
 }
}
const walls=district.map(({bounds:[x,z,u,v]},i)=>[(x+u)/2,(z+v)/2,(u-x)/2,(v-z)/2,i%3!==0])
const paths=new Walkways(walls)
for(let x=-62;x<62;x+=.87)for(let z=-limits.north;z<25;z+=1.51){
 for(const [pad,tall] of [[.209,false],[.435,true]]){
  assert.equal(paths.hits(x,z,pad,tall),walls.some(([a,b,w,d,t])=>(!tall||t)&&Math.abs(a-x)<w+pad&&Math.abs(b-z)<d+pad))
 }
}
for(const x of [-60,60])assert.ok(paths.nearest(x,20)>=0)
const budget=new FrameBudget()
let ms=100
const frames=(n,dt,adaptive=true)=>{
 let scale
 for(let f=0;f<n;f++)scale=budget.sample(ms+=dt,adaptive)
 return scale
}
assert.equal(frames(90,16.67),1)
assert.equal(frames(1,3500),1)
assert.equal(frames(60,33.33),.9)
assert.equal(frames(120,16.67),.9)
assert.equal(frames(245,16.67),1)
assert.equal(frames(400,33.33),.70)
assert.equal(frames(1,33.33,false),1)
assert.equal(frames(1,410),1)
assert.equal(frames(25,16.67),1)
assert.equal(frames(5,73),.8)
assert.equal(frames(5,73),.75)
assert.equal(frames(12,73,false),1)
for(const s of merchants){
 const c=sim.makePlayer()
 const [open,close]=s.hours
 assert.equal(trading(s,60*open-1),false)
 assert.equal(trading(s,60*open+1440),true)
 assert.equal(trading(s,60*close),false)
 c.cash=0;c.date=open*60
 const before=JSON.stringify(c)
 visitShop(c,s)
 assert.equal(JSON.stringify(c),before)
}
console.log('Parcels, walkways, adaptive rendering and shops passed')

import {Climate,forecast,skies} from '../src/climate.js'
{
 const c={date:0},seen=new Set()
 for(let day=0;day<56;day++)for(let slot=0;slot<6;slot++){
  c.date=day*1440+slot*240+11
  const f=forecast(c)
  assert.equal(f.season,Math.floor(day/7)%4)
  assert.equal(f.next,forecast({date:c.date+240}).index)
  assert.deepEqual(f,forecast(JSON.parse(JSON.stringify(c))))
  seen.add(f.index)
 }
 assert.equal(seen.size,skies.length)
 c.date=735
 c.climate={season:1,sky:0}
 const weather=new Climate(c)
 c.climate={season:3,sky:6}
 const transition=weather.update(c,.05)
 assert.ok(transition.snow>0&&transition.snow<.1&&transition.daylight>.9)
 const date=c.date=1380
 assert.equal(weather.update(c,.01).daylight,0)
 for(let i=0;i<900;i++)weather.update(c,.04)
 assert.ok(weather.cover>.96&&weather.now.daylight<.001)
 c.climate.sky=4
 let flash=false
 for(let i=0;i<500;i++){
  weather.update(c,.04)
  if(weather.lightning>.9)flash=true
 }
 assert.ok(flash&&weather.wet>.9&&weather.cover<.3)
 assert.equal(c.date,date)
 console.log('Four seasons, seven weather states, lightning and accumulation passed')
}
