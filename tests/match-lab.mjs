// Reproduce an entire fixture with a fixed input stream and isolated random
// generator. All commands are sampled at 10 Hz, independent of render rate.
import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {systems,approaches} from '../src/formations.js'
import {keyboard,layouts,buttons,passTimes} from '../src/match-input.js'

const charge=process.argv.includes('--power')

function random(seed){
 return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
function input(m,roll,n,control){
 const p=m.me,b=m.ball
 const attack=(m.owner||m.last)?.side===0
 const target=m.receiver===p?m.target:!attack?b:m.owner===p?{x:0,z:-49}:
  {x:p.j===8?-13:b.x*.38,z:Math.max(-44,b.z-7)}
 const x=target.x-p.x,z=target.z-p.z
 const release=()=>{
  const check=m.passLoad&&!m.dead&&!m.me.stun&&!m.me.challenge&&m.owner===m.me
  const guide=m.passGuide
  keyboard(m,control.layout,control.code,false)
  control.code=null
  if(check){
   assert.ok(m.last===m.me&&m.receiver===guide.q,'pass left the previewed lane')
   const alignment=(b.vx*guide.x+b.vz*guide.z)/(Math.hypot(b.vx,b.vz)*Math.hypot(guide.x,guide.z))
   assert.ok(alignment>.94,'pass left the indicated direction')
   control.sent++
  }
 }
 const press=code=>{
  if(charge&&['KeyJ','KeyU','KeyO'].includes(code)){
   control.code=layouts[control.layout][buttons[code]]
   keyboard(m,control.layout,control.code,true)
   control.until=n+(n+control.seed)%Math.round(10*m.passSeconds+2)
   if(control.until===n)release()
  }else{m.key(code,true);m.key(code,false)}
 }
 m.keys.up=z<-.9;m.keys.down=z>.9;m.keys.right=x>.95;m.keys.left=x<-.95
 m.keys.run=Math.hypot(x,z)>5&&m.stamina>15
 if(control.code){
  if(n>=control.until)release()
  return
 }
 if(m.foul||m.celebrate>0||m.dead?.run!=null)return
 if(m.dead){
  if(m.owner===p&&!m.dead.choice&&m.dead.age>.38)press(p.z<-27?'Space':'KeyJ')
  return
 }
 if(m.owner===p&&p.age>.22){
  const threat=m.players.some(o=>o.side&&Math.hypot(o.x-p.x,o.z-p.z)<4.4)
  if(p.z<-30&&Math.abs(p.x)<13)m.shoot(p,.38+roll()*.38,m.input(),roll()<.24)
  else if(threat&&m.skill<=0&&roll()<.23)press('KeyL')
  else if(threat||p.age>1.4)press(Math.abs(p.x)>12&&p.z<-23?'KeyO':roll()<.3?'KeyU':'KeyJ')
 }else if(m.owner?.side&&Math.hypot(x,z)<1.81)press(roll()<.2?'KeyF':'Space')
 else if(m.receiver===p&&b.y>1.1&&p.z<-26&&n%3===0)press('Space')
}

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
  input(m,roll,ticks,control)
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
 return {score:r.score,teams:r.teams,shots:r.shots,frames,ticks,note:r.note,samples,sent:control.sent}
}
const count=Number(process.argv[2]??6),start=Number(process.argv[3]??0)
assert.ok(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(start)&&start>=0)
const totals={goals:0}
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
  if(charge)totals.powerPasses=(totals.powerPasses||0)+fixture.sent
  for(const t of fixture.teams)for(const key in t)totals[key]=(totals[key]||0)+t[key]
 }catch(error){console.error('Reproduce with node tests/match-lab.mjs 1 '+i+' --compare'+(charge?' --power':''));throw error}
}
console.log(JSON.stringify({start,count,totals,seconds:+((performance.now()-time)/1000).toFixed(2)}))
