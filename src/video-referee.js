import {stamp,interruption} from './match-time.js'

// The on-field assistant retains a small margin. Preserve the actual line
// at the instant the pass leaves the foot, before the runners move again.
// Record only tight decisions and only use them if that player intervenes.
export function passEvidence(m,p,limit){
 m.passFrame=null
 if(limit==null||limit<.01)return
 const close=[]
 for(let i=0;i<m.players.length;i++){
  const q=m.players[i]
  if(q===p||q.side!==p.side||q.z*p.dir<=0)continue
  const gap=q.z*p.dir-limit
  if(gap>=-.84&&gap<=.080001)close.push({index:i,x:q.x,z:q.z,gap})
 }
 if(!close.length)return
 m.passFrame={side:p.side,at:m.clock,line:limit*p.dir,close,
  ball:{x:m.ball.x,y:m.ball.y,z:m.ball.z},
  positions:m.players.map(q=>[q.x,q.z])}
}

export function touchEvidence(m,p){
 const frame=m.passFrame
 m.passFrame=null
 if(!m.last||m.last.side!==p.side){
  m.attackFrame=null
  return
 }
 if(!frame||frame.side!==p.side||m.attackFrame?.gap>1e-6)return
 const runner=frame.close.find(q=>m.players[q.index]===p)
 if(runner)m.attackFrame={frame,...runner,spot:{x:p.x,z:p.z}}
}

export function areaMargin(x,z,dir){
 // A foul on the painted penalty-area line counts as inside.
 return Math.min(20.16-Math.abs(x),dir*z-36)
}
export function penaltyCheck(f){
 const {victim,kind,contact}=f
 if(!contact)return null
 const margin=areaMargin(contact.x,contact.z,victim.dir)
 if(kind!=='penalty'&&margin<-.42)return null
 return {type:'penalty',initial:kind,decision:margin>=0?'penalty':'freeKick',margin,
  side:victim.side,spot:contact,at:f.at}
}

// Measure at the plane where the full ball clears the goal line. Sampling
// the end of a fast step can move a diagonal finish several cm sideways.
export function crossing(b,x,y,z){
 const end=b.z<0?-52.62:52.62
 if(z==null||z===b.z)return {x:b.x,y:b.y,z:b.z}
 const t=Math.min(1,Math.max(0,(end-z)/(b.z-z)))
 return {x:x+(b.x-x)*t,y:y+(b.y-y)*t,z:end}
}
export function goalCheck(m,side,spot){
 const a=m.attackFrame
 if(a&&a.frame.side===side&&(a.gap>1e-6||m.clock-a.frame.at<6.5)){
  return {type:'offside',side,spot,at:m.clock,runner:a,margin:a.gap,
   initial:'goal',decision:a.gap>1e-6?'offside':'goal'}
 }
 const difference=m.result.score[side]-m.result.score[1-side]
 const decisive=difference===-1||difference===0
 const tight=Math.abs(spot.x)>3.11||spot.y>2.02
 const keeper=m.players[(1-side)*11]
 const contested=m.rebound||m.second||m.attempt?.outcome==='post'||
  Math.hypot(keeper.x-spot.x,keeper.z-spot.z)<3.25
 if(!tight&&!m.second&&!(decisive&&(m.minute>=75||contested)))return null
 return {type:'line',initial:'goal',decision:'goal',side,spot,at:m.clock}
}

// Both the live match and a headless simulation settle the same incident
// exactly once. Only the presentation waits for the pitch-side monitor.
export function inspect(m,incident,apply){
 if(m.review)return
 if(!incident)return apply(null)
 m.review={...incident,apply}
 if(!m.video)resolveReview(m)
}
export function resolveReview(m){
 const check=m.review
 if(!check)return false
 const {type,side,initial,decision,margin,apply}=check
 m.review=null
 interruption(m,'review')
 const entry={...stamp(m),type,side,initial,decision}
 if(margin!=null)entry.mm=Math.round(1000*margin)
 m.result.reviews.push(entry)
 if(decision==='goal')m.reviewedGoalTime=m.clock
 apply(check)
 return true
}
export const verdicts={goal:'Gol geçerli',offside:'Gol iptal · Ofsayt',freeKick:'Serbest vuruş',penalty:'Penaltı'}
export const checks={line:'Gol çizgisi',penalty:'Ceza sahası çizgisi',offside:'Ofsayt çizgisi'}
