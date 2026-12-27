// Play complete fixtures with the same inputs as match-lab. Track the
// presentation clock and real clip boundaries independently of rendering.
import assert from 'node:assert/strict'
import {writeFileSync,mkdirSync} from 'node:fs'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {systems,approaches} from '../src/formations.js'
import {Commentator,lines} from '../src/commentary.js'
import {delivery,fragments,identify} from '../src/broadcast-play.js'
import {broadcastText} from '../src/broadcast-text.js'
import {speechDelay} from '../src/audio.js'
import {input,random} from './fixture-controls.mjs'

const lookup=new Map([...Object.keys(lines),...Object.keys(fragments)].map(id=>[delivery(id,lines).join('|'),id]))
function fixture(seed,seconds,enabled=true){
 const c=makePlayer('Alex Rowan',seed%3,seed%8)
 c.formation=Math.floor(seed/3)%systems.length
 c.trust=82;c.round=seed%7
 c.approach=seed%approaches.length;c.climate={sky:seed%7,season:seed%4}
 const roll=random(15317+seed*31)
 let booth,voice
 const log=[],events=[]
 function play(start,end,priority,analysis=false){
  const time=booth.now,id=lookup.get(start+'|'+end)
  const text=broadcastText[id]||fragments[id]?.[3]
  assert.ok(text,id)
  if(id.startsWith('call'))assert.equal(identify(m,m.owner),id)
  const wait=speechDelay(voice,time,priority,analysis)
  if(wait===false)return false
  if(voice&&!wait&&voice.until>time)voice.cut=voice.until-time
  const at=time+.055+wait
  voice={at,until:at+end-start,minute:Math.ceil(m.minute),id,text,priority,analysis,cut:0}
  log.push(voice)
  return .055+wait
 }
 const notify=(type,data)=>{
  if(!enabled)return
  booth.event(type,data)
  if(['goal','save','nearMiss','post','end'].includes(type))events.push([type,+booth.now.toFixed(1),+m.minute.toFixed(1),booth.lastCall])
 }
 const m=new Match(c,notify,seconds,false,random(773+seed*19))
 booth=new Commentator(m,play,seed)
 const control={seed,layout:seed%2,sent:0}
 m.key('KeyW',true)
 for(let ticks=0;ticks<seconds*23+260&&!m.over;ticks++){
  input(m,roll,ticks,control)
  for(let i=0;i<3&&!m.over;i++){
   const slow=m.celebrate>0&&m.celebrate<1.7
   m.update((slow?.72:1)/30)
   if(slow)booth.extra+=.28/30
   if(enabled)booth.update()
  }
 }
 assert.ok(m.over&&m.minute===90)
 if(!enabled)return m.result
 assert.ok(log[0].id.startsWith('kick'))
 assert.ok(log.at(-1).id.startsWith('end'))
 assert.equal(log.filter(q=>q.priority===5).length,m.result.scoring.length+1)
 let quiet=0,spoken=0
 for(const [i,q] of log.entries()){
  spoken+=q.until-q.at-q.cut
  if(i)quiet=Math.max(quiet,q.at-log[i-1].until)
 }
 const stats={seed,seconds,away:m.isAway,score:m.result.score.join('-'),calls:log.length,
  different:new Set(log.map(i=>i.id)).size,names:log.filter(v=>v.id.startsWith('call')).length,
  analyst:log.filter(v=>v.analysis).length,quiet:+quiet.toFixed(1),speech:Math.round(spoken/booth.now*100),
  cut:log.filter(v=>v.cut>.25).length}
 return {stats,log,events,result:m.result}
}
const count=+(process.argv[2]||12),seconds=+(process.argv[3]||150)
assert.ok(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(seconds)&&seconds>0)
const report=[]
for(let i=0;i<count;i++){
 const run=fixture(i,seconds)
 if(process.argv.includes('--compare'))assert.deepEqual(fixture(i,seconds,false),run.result,'commentary changed gameplay')
 report.push(run)
}
console.table(report.map(r=>r.stats))
const entries=report.flatMap(r=>r.log)
console.log('Calls:',entries.length,'Cut > 250 ms:',entries.filter(q=>q.cut>.25).length)
if(process.argv.includes('--report')){
 mkdirSync('tests/captures',{recursive:true})
 writeFileSync('tests/captures/commentary-'+seconds+'.json',JSON.stringify(report,null,1))
}
