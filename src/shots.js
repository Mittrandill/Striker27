// Store the ball in the shooter's frame, in decimetres. Both teams attack
// towards the top of the same diagram. No live player or scene references.
export function launchShot(m,p){
 const b=m.ball,shots=m.result.shots
 m.result.teams[p.side].shots++
 const kind=m.restart==='penalty'||m.restart==='freeKick'?m.restart:'normal'
 m.attempt={id:shots.length,minute:Math.max(1,Math.ceil(m.minute)),side:p.side,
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
  s.minute=Math.min(90,Math.max(1,Math.ceil(m.minute)))
 }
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
