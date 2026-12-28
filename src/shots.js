import {stamp} from './match-time.js'

// Store the ball in the shooter's frame, in decimetres. Both teams attack
// towards the top of the same diagram. No live player or scene references.
export function launchShot(m,p){
 const b=m.ball,shots=m.result.shots
 m.result.teams[p.side].shots++
 const kind=m.restart==='penalty'||m.restart==='freeKick'?m.restart:'normal'
 m.attempt={id:shots.length,...stamp(m),side:p.side,
  number:p.number,you:p===m.me,kind,outcome:'live',path:[],elevation:[],
  distance:Math.round(Math.hypot(b.x,52.5-b.z*p.dir)*100)/100}
 shots.push(m.attempt)
 measureShot(m)
 traceShot(m)
}

// Aerial and rebound finishes adjust their launch velocity after the kick.
export function measureShot(m,kind){
 const {attempt,ball:b}=m
 attempt.speed=Math.round(Math.hypot(b.vx,b.vy,b.vz)*3.6)
 if(kind&&(attempt.kind==='normal'||kind==='header'||kind==='volley'))attempt.kind=kind
}

export function traceShot(m,outcome){
 const s=m.attempt
 if(!s||s.outcome!=='live'&&outcome!=='goal')return
 const b=m.ball,dir=s.side?1:-1
 const x=Math.round(-dir*b.x*10),z=Math.max(0,Math.round((52.5-dir*b.z)*10))
 const path=s.path,n=path.length
 const height=Math.round(100*b.y)
 s.height=Math.max(s.height||0,height)
 // Sample by metres travelled, independently of rendering frequency.
 if(!n||outcome||b.bounceSpeed>0||(path[n-2]-x)**2+(path[n-1]-z)**2>=100){
  path.push(x,z)
  s.elevation.push(height)
 }
 if(outcome){
  s.outcome=outcome
  Object.assign(s,stamp(m))
 }
}

// The opening scene starts just after a low finish from 12 metres.
// Use the same shot schema as a live strike, without manufacturing a clip.
export function openingGoal(result,number,minute){
 const path=[],elevation=[]
 for(let n=0;n<=12;n++){
  const t=n/12
  path.push(Math.round(-39+65*t),120-10*n)
  elevation.push(Math.round(13+143*t-119*t*t))
 }
 result.shots.push({id:0,minute,side:1,number,you:false,kind:'normal',outcome:'goal',
  path,elevation,height:Math.max(...elevation),distance:12.62,speed:89})
 result.teams[1].shots++
 result.score[1]++
 result.scoring.push({minute,side:1,score:result.score.slice(),number,own:false,you:false})
}
export function shotTotals(shots){
 let goals=0,onTarget=0,distance=0
 for(const s of shots){
  if(s.outcome==='goal')goals++
  if(s.outcome==='goal'||s.outcome==='save')onTarget++
  distance+=s.distance
 }
 return {goals,onTarget,count:shots.length,average:shots.length?distance/shots.length:0}
}
