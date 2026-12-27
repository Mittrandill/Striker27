import assert from 'node:assert/strict'
import {createCareer,settle} from '../src/career.js'
import {Match} from '../src/match.js'
import {challenge} from '../src/duels.js'
import {resolveReview,areaMargin,crossing} from '../src/video-referee.js'
import {random} from './fixture-controls.mjs'
import {stoppage} from '../src/match-time.js'

function match(video=true){
 const events=[]
 const m=new Match(createCareer(),kind=>events.push(kind),90,true,random(81))
 m.events=events;m.awaiting=false;m.hold=0;m.video=video
 return m
}
function paused(m){
 const snapshot=()=>JSON.stringify([m.clock,m.time,m.ball,m.players.map(p=>[p.x,p.z]),m.result])
 const start=snapshot()
 m.key('Space',true);m.key('KeyJ',true)
 m.update(20)
 m.key('KeyJ',false);m.key('Space',false)
 assert.equal(snapshot(),start)
 assert.equal(m.result.reviews.length,0)
 assert.ok(!m.over&&!m.dead&&!m.charge)
 assert.equal(resolveReview(m),true)
 assert.equal(resolveReview(m),false)
 assert.equal(m.result.reviews.length,1)
 assert.equal(m.review,null)
}
for(const hz of [30,60,120])for(const [side,dir,a,call,final] of [
 [0,1,36.08,'penalty','freeKick'],[1,-1,35.81,'freeKick','penalty'],
 [0,1,42,'penalty','penalty'],[0,1,35.96,'freeKick','freeKick']
]){
 const m=match()
 const p=m.players[side*11+10],q=m.players[(1-side)*11+4],z=p.dir*a
 m.take(p)
 Object.assign(p,{x:1,z,face:Math.PI})
 Object.assign(m.ball,{x:1,z:z+p.dir*dir*.47})
 Object.assign(q,{x:1,z:z-p.dir*dir*1.7})
 challenge(m,q,true)
 for(let i=0;i<hz*1.5&&!m.review;i++)m.update(1/hz)
 assert.equal(m.review.type,'penalty')
 assert.equal(m.review.initial,call)
 assert.equal(m.review.decision,final)
 assert.equal(m.result.teams[q.side].fouls,1)
 const z0=m.foul.contact.z
 paused(m)
 assert.equal(m.restart,final)
 assert.equal(m.ball.z,final==='penalty'?41.5*p.dir:z0)
 assert.equal(m.owner,p)
 assert.equal(m.officials[0].signal.kind,final)
 assert.equal(m.result.teams[q.side].fouls,1)
 assert.equal(m.stoppage.seconds,93+(final==='penalty'?75:45))
}
assert.equal(areaMargin(20.16,-36,-1),0)
assert.ok(areaMargin(-20.1601,36,1)<0)
const point=crossing({x:3.8,y:1,z:-52.72},3.1,2,-52.52)
assert.ok(Math.abs(point.x-3.45)<.0001&&Math.abs(point.y-1.5)<.0001)

// Keep the offside line from the pass even if defenders drop, for either goal.
function pass(side,gap,video=true,restart=null,late=0){
 const m=match(video),p=m.players[side*11+8],q=m.players[side*11+10],d=p.dir
 if(late){
  m.stoppage={...stoppage(late),added:1,extra:1.21}
  m.minute=late*45
  m.time=m.minute+m.stoppage.extra
 }
 for(const t of m.players)if(t.side!==side)t.z=d*(t.j?35:51)
 m.take(p)
 m.restart=restart
 Object.assign(p,{x:2,z:29*d})
 Object.assign(m.ball,{x:2,z:29*d})
 Object.assign(q,{x:-2,z:(35+gap)*d})
 m.pass(p,q,'through')
 assert.ok(!m.offside?.includes(q))
 for(const t of m.players)if(t.side!==side)t.z=d*(t.j?42:51)
 m.clock=.52
 Object.assign(m.ball,{x:q.x,z:q.z})
 m.take(q)
 assert.equal(m.passer,p)
 m.give(q,0,d*53,26,2,'shot');m.shot=true
 m.clock=1.44
 Object.assign(m.ball,{x:0,y:.46,z:52.7*d})
 m.out()
 return m
}
for(const side of [0,1])for(const gap of [.063,0,-.18]){
 const m=pass(side,gap)
 assert.equal(m.review.type,'offside')
 assert.equal(m.result.score[side],0)
 assert.equal(m.result.scoring.length,0)
 assert.equal(m.result.goals,0)
 assert.equal(m.result.assists,0)
 assert.equal(m.result.shots[0].outcome,'live')
 assert.equal(m.review.runner.frame.line,side?35:-35)
 paused(m)
 const good=gap<=0
 assert.equal(m.result.reviews[0].decision,good?'goal':'offside')
 assert.equal(m.result.score[side],+good)
 assert.equal(m.result.scoring.length,+good)
 assert.equal(m.result.shots[0].outcome,good?'goal':'offside')
 assert.equal(m.events.filter(e=>e==='goal').length,+good)
 assert.equal(m.result.goals,+(!side&&good))
 assert.equal(m.restart,good?null:'offside')
 if(!good)assert.equal(m.owner.side,1-side)
 const sim=pass(side,gap,false)
 assert.deepEqual(m.result,sim.result)
 settle(m.c,m.result)
 assert.equal(m.c.results[0].reviews[0].mm,Math.round(gap*1000))
 assert.equal(m.c.goals,m.result.goals)
 assert.ok(JSON.stringify(m.c.results).length<2500,'replays must stay out of career data')
}
// A live attack is still being checked after the board has expired.
// A disallowed goal ends the period. A valid goal gets its celebration.
for(const half of [1,2])for(const gap of [.063,-.18]){
 const m=pass(half-1,gap,true,null,half)
 assert.ok(m.review&&!m.interval&&!m.over)
 paused(m)
 assert.equal(m.result.reviews[0].half,half)
 assert.equal(m.result.reviews[0].minute,45*half+2)
 assert.equal(m.result.score[half-1],+(gap<0))
 if(gap<0){
  assert.ok(m.celebrate>0&&!m.interval&&!m.over)
  assert.equal(m.result.scoring[0].half,half)
  m.update(2.47)
 }
 assert.equal(!!m.interval,half===1)
 assert.equal(!!m.over,half===2)
 assert.equal(m.events.filter(e=>e===(half===1?'halftime':'end')).length,1)
 assert.ok(!m.dead&&!m.review)
 if(half===1)assert.deepEqual(m.result.halfScore,m.result.score)
}
for(const restart of ['corner','throw','goalKick']){
 const m=pass(0,.06,true,restart)
 assert.notEqual(m.review?.type,'offside')
 if(m.review)paused(m)
 assert.equal(m.result.goals,1)
}
{
 const m=match()
 m.time=89.95
 for(const p of m.players)p.stun=3
 Object.assign(m.ball,{x:3.19,y:.71,z:-47})
 m.give(m.me,3.19,-53,24,1,'shot');m.shot=true
 m.update(.6)
 assert.equal(m.review.type,'line')
 assert.equal(m.result.score[0],0)
 paused(m)
 assert.equal(m.result.goals,1)
 assert.equal(m.result.scoring[0].minute,91)
 m.update(2.44)
 assert.equal(m.review,null)
 assert.equal(m.result.reviews.length,1)
}
console.log('Video referee · live and skipped reviews, penalty line corrections, pass-time offside, confirmed goals, career stats')
