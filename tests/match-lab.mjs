// Reproduce an entire fixture with a fixed input stream and isolated random
// generator. All commands are sampled at 10 Hz, independent of render rate.
import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {systems,approaches} from '../src/formations.js'
import {passTimes} from '../src/match-input.js'
import {input,random} from './fixture-controls.mjs'

const charge=process.argv.includes('--power')

function play(seed,hz){
 const c=makePlayer('Deniz',seed%3,seed%8)
 c.formation=Math.floor(seed/3)%systems.length
 c.approach=(seed+Math.floor(seed/(3*systems.length)))%approaches.length
 c.climate={sky:seed%7,season:seed%4}
 const roll=random(15317+seed*31)
 const m=new Match(c,()=>{},90,true,random(773+seed*19))
 const control={seed,layout:seed%2,sent:0}
 if(charge)m.passSeconds=passTimes[seed%passTimes.length]
 m.key('KeyW',true)
 const samples=[]
 let ticks=0,frames=0
 for(;ticks<2200&&!m.over;ticks++){
  input(m,roll,ticks,control,charge)
  for(let i=0;i<hz/10;i++){m.update(1/hz);frames++}
  const b=m.ball
  assert.ok(Number.isFinite(b.x+b.y+b.z+b.vx+b.vy+b.vz+m.stamina)&&b.y>=.098,'invalid ball')
  assert.ok(m.players.every(p=>Number.isFinite(p.x+p.z+p.face+p.vx+p.vz)&&Math.abs(p.x)<37&&Math.abs(p.z)<56),'invalid player')
  assert.ok(!m.owner||!m.shot,'shot in possession')
  if(process.argv.includes('--compare')&&ticks%10===9){
   samples.push([b.x,b.y,b.z,b.vx,b.vy,b.vz,b.spin,b.rollSpeed,m.stamina,m.players.indexOf(m.owner),
    ...m.players.flatMap(p=>[p.x,p.z,p.vx,p.vz,p.face,p.action?.kind])])
  }
 }
 assert.ok(m.over,'match did not finish')
 const r=m.result
 assert.ok(r.teams.every(t=>t.passes<=t.attempts&&t.saves>=0))
 assert.ok(r.goals+r.assists<=r.score[0])
 assert.equal(r.shots.length,r.teams[0].shots+r.teams[1].shots)
 assert.ok(r.shots.every(s=>s.outcome!=='live'&&s.path.every(Number.isFinite)))
 const {reviews,addedFirst,added,firstDuration,duration}=r
 assert.ok(addedFirst>=1&&added>=1&&firstDuration>=(45+addedFirst)*60&&duration>=(90+added)*60)
 assert.equal(reviews.filter(q=>q.decision==='goal').length<=r.scoring.length,true)
 return {score:r.score,teams:r.teams,shots:r.shots,reviews,addedFirst,added,firstDuration,duration,frames,ticks,note:r.note,samples,sent:control.sent}
}
const count=Number(process.argv[2]??6),start=Number(process.argv[3]??0)
assert.ok(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(start)&&start>=0)
const totals={goals:0,first:{},second:{},reviews:{},changed:0}
const time=performance.now()
for(let i=start;i<start+count;i++){
 try{
  const {frames,...fixture}=play(i,60)
  if(process.argv.includes('--compare')){
   for(const hz of [30,120]){
    const {frames,...replay}=play(i,hz)
    assert.deepEqual(replay,fixture,'different result at '+hz+' Hz')
   }
  }
  totals.goals+=fixture.score[0]+fixture.score[1]
  for(const [bag,n] of [[totals.first,fixture.addedFirst],[totals.second,fixture.added]])bag[n]=(bag[n]||0)+1
  for(const {type,initial,decision} of fixture.reviews){
   totals.reviews[type]=(totals.reviews[type]||0)+1
   if(decision!==initial)totals.changed++
  }
  if(charge)totals.powerPasses=(totals.powerPasses||0)+fixture.sent
  for(const t of fixture.teams)for(const key in t)totals[key]=(totals[key]||0)+t[key]
 }catch(error){console.error('Reproduce with node tests/match-lab.mjs 1 '+i+' --compare'+(charge?' --power':''));throw error}
}
console.log(JSON.stringify({start,count,totals,seconds:+((performance.now()-time)/1000).toFixed(2)}))
