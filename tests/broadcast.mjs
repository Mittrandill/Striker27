import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {makePlayer} from '../src/career.js'
import {footballer} from '../src/squad.js'
import {speechDelay} from '../src/audio.js'
import {Commentator,lines,goalCall} from '../src/commentary.js'
import {broadcastText} from '../src/broadcast-text.js'
import {identify,homeSide,scoreLine,clockLine,closing,delivery,fragments} from '../src/broadcast-play.js'

const m=new Match(makePlayer('Custom Player',0,0,23),()=>{},150,true)
m.exhibition=false
const calls=Object.fromEntries([...Object.keys(lines),...Object.keys(fragments)].map(id=>[delivery(id,lines).join('|'),id]))
function booth(seed=1){
 return new Commentator(m,(a,b,priority,voice=false)=>{
  const key=calls[a+'|'+b]
  assert.ok(key)
  assert.equal(voice,/^a[A-Z]/.test(key)||key==='earlyBall',key)
  return true
 },seed)
}
for(const [id,[base,,,text]] of Object.entries(fragments)){
 const [start,end]=delivery(id,lines)
 assert.ok(text&&start>=lines[base][0]&&end<=lines[base][1]&&end-start>.7,id)
}
for(let n=0;n<88;n++){
 const player=footballer(Math.floor(n/11),n%11)
 assert.equal(identify(m,player),'call'+n)
 assert.ok(broadcastText['call'+n].includes(player.name.split(' ').at(-1)))
}
assert.equal(identify(m,m.me),undefined)
m.me.number=9
assert.equal(identify(m,m.me),'nine')
m.me.name='Alex Rowan'
assert.equal(identify(m,m.me),'nick')
function goals(sequence,minute=32,identical=false){
 m.minute=minute
 const r=m.result
 r.score=[0,0]
 r.scoring=[]
 r.shots=[]
 for(const [j,side] of sequence.entries()){
  r.score[side]++
  r.scoring.push({score:r.score.slice(),side,number:identical?8:1+j})
  r.shots.push({outcome:'goal',kind:'normal',distance:16,side})
 }
}
function announce(){
 const b=booth()
 b.event('goal')
 return b.lastCall
}
for(const trip of [false,true]){
 m.isAway=trip
 const h=homeSide(m),v=1-h
 goals([v])
 assert.equal(goalCall(m),'away')
 assert.equal(closing(m),'endAway')
 goals([h])
 assert.equal(goalCall(m),'lead')
 assert.equal(closing(m),'endWin')
 goals([h,v])
 assert.match(announce(),/^equal2?$/)
 assert.equal(scoreLine(m),'tieOne')
 goals([v,h,h])
 assert.equal(announce(),'comeback')
 assert.equal(scoreLine(m),'twoOne')
 assert.equal(closing(m),'endCome')
 goals([h,h,v])
 assert.equal(announce(),'closeGap')
 assert.equal(scoreLine(m),undefined)
 goals([v,h],89)
 assert.equal(announce(),'lateTie')
 goals([h],89)
 assert.equal(announce(),'lateWinner')
 goals([v,v,v],54,true)
 assert.equal(announce(),'triple')
 goals([v,h,v,h],44)
 assert.equal(scoreLine(m),'tieTwo')
 assert.equal(closing(m),'endDraw')
 goals([])
 assert.equal(closing(m),'endLevel')
 m.exhibition=true
 assert.equal(closing(m),'freeEnd')
 m.exhibition=false
}
goals([],16)
assert.equal(clockLine(m,0),'quietStart')
m.result.shots.push({minute:11,outcome:'save'})
assert.equal(clockLine(m,0),undefined)
m.minute=45.3
assert.equal(clockLine(m,0),'half')
m.minute=57
assert.equal(clockLine(m,0),undefined)
m.minute=60.2
assert.equal(clockLine(m,0),'lastThirty')
goals([0],84)
assert.equal(clockLine(m,1),'latePush')
assert.equal(clockLine(m,0),undefined)
goals([],34)
{
 const b=booth()
 const p=m.me
 m.owner=b.player=p
 m.clock=10;b.receivedAt=9.83;p.age=.16
 assert.ok(b.callPlayer(p))
 assert.equal(b.lastCall,'nick')
 assert.equal(b.callPlayer(p),false)
 m.clock=19
 assert.equal(b.callPlayer(p),false,'a stale reception cannot call a name')
 const off=new Commentator(m,()=>false)
 off.levels({sound:false,captions:true})
 assert.ok(off.say('head',3))
 assert.equal(off.caption.id,'head')
 off.levels({sound:false,captions:false})
 assert.equal(off.caption,null)
 assert.equal(off.say('goal',5),false)
}
{
 const b=booth()
 const s={outcome:'post',kind:'normal',minute:34}
 m.result.shots.push(s)
 Object.assign(m.ball,{x:3.48,y:1,z:-52.4,vz:-11})
 b.event('post')
 assert.equal(b.lastCall,'','do not call a rebound before the ball crosses')
 s.outcome='goal'
 m.result.score=[1,0]
 m.result.scoring.push({score:[1,0],number:11,side:0})
 m.isAway=false
 b.event('goal')
 assert.equal(b.lastCall,'postIn')
}
{
 const b=booth()
 const s={outcome:'miss',kind:'penalty',minute:34}
 m.result.shots.push(s)
 b.restartCall({kind:'goalKick',taker:m.players[11]})
 assert.equal(b.lastCall,'penMiss')
 assert.equal(b.queue[0].id,'aMissedPen')
 assert.equal(b.missedPenalty(),false)
}
const shot={until:4,priority:3,analysis:false}
assert.equal(speechDelay(shot,3,1,false),false)
assert.equal(speechDelay(shot,3,4,false),0)
assert.equal(speechDelay(shot,3.75,4,false),.25)
assert.equal(speechDelay(shot,3.75,5,false),0)
console.log('Broadcast · 88 names, short calls, home/away, scoreboard, lead changes, substitutes, posts, captions and priority passed')
