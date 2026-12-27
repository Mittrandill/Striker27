// The play clock is compressed. Measure interruptions once per event
// in football seconds. The same interruption takes up a greater share
// of a short fixture. Never charge for menus or for watching the film.
const lost={corner:28,goalKick:21,throw:14,freeKick:36,offside:19,penalty:60,goal:52,review:74}
export function stoppage(half=1){
 return {half,seconds:0,added:0,extra:0,announced:-Infinity,last:null}
}

export function interruption(m,kind){
 const s=m.stoppage
 if(!s||s.added)return
 const scale=Math.max(.75,Math.min(1.25,Math.sqrt(150/(m.seconds||150))))
 s.seconds+=Math.round((lost[kind]||0)*scale)
}

// Preserve the original regulation minute for commentary and existing
// career saves. Events store the minute in which they actually happened.
export function played(m){return m.minute+(m.stoppage?.extra||0)}
export function minuteOf(m){return Math.max(1,Math.ceil(played(m)-1e-9))}
export function minuteLabel(n,half=2){
 const end=half*45
 return n>end?end+'+'+(n-end):String(n)
}
export function stamp(m){
 const minute=minuteOf(m)
 // Only stoppage-time events need a disambiguating half in career saves.
 return m.stoppage?.extra>0&&minute>45*m.stoppage.half?{minute,half:m.stoppage.half}:{minute}
}
export function timeLeft(m){
 const s=m.stoppage
 return m.seconds?Math.max(0,m.seconds*((s?.half||2)*45+(s?.added||0)-played(m))/90):Infinity
}
export function clockText(n){
 const secs=Math.max(0,Math.floor(60*n+1e-7))
 return String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0')
}
export function expired(m){
 return !!m.stoppage.added&&m.stoppage.extra+1e-8>=m.stoppage.added
}
export function dangerousRestart(d){
 return d.kind==='penalty'||d.kind==='corner'||d.kind==='freeKick'&&d.range<36
}

// Do not whistle through a shot, a breaking runner, a ball across the
// six-yard box or its immediate rebound. A safe catch, a clearance or
// turning back out of the attacking third ends that phase of play.
function continueAttack(m){
 const b=m.ball,s=m.stoppage
 const possession=m.owner
 if(possession&&!possession.j)return false
 if(m.shot&&!possession&&Math.hypot(b.vz,b.vx,b.vy)>.72&&m.flightTime<6)return true
 const a=possession||m.last||m.receiver||m.lastTouch
 if(!a)return false
 if(s.last&&s.last.side!==a.side&&possession)return false
 const depth=b.z*a.dir
 const goal=Math.hypot(b.x,52.5-depth)
 const target=!possession&&m.target&&m.receiver?.side===a.side?m.target:null
 const inBehind=target&&target.z*a.dir>=32&&Math.abs(target.x)<25&&b.vz*a.dir>1.4
 const preparing=possession&&(a.action?.kind==='prepare'||a===m.me&&(m.charge||m.pendingShot))
 const moving=b.vz*a.dir>1.6||possession&&a.vz*a.dir>1.6
 const loose=!possession&&m.second?.until>=m.clock&&depth>31&&goal<26
 const cross=!possession&&m.target?.mode==='cross'&&target&&target.z*a.dir>32&&m.flightTime<3
 const finalThird=depth>=29&&goal<32
 const breakaway=depth>21&&moving&&Math.abs(b.x)<22
 if(!cross&&!finalThird&&!breakaway&&!loose&&!inBehind&&!(preparing&&depth>16))return false
 if(!s.last)s.last={side:a.side,closest:goal,progress:m.clock}
 const attack=s.last
 if(goal<attack.closest-.56||loose||cross||inBehind||preparing){
  attack.closest=Math.min(attack.closest,goal)
  attack.progress=m.clock
 }
 // A player standing still or running out the clock near the corner
 // flag cannot extend the game indefinitely.
 return m.clock-attack.progress<(goal<18?3.4:2.24)
}

export function tickMatch(m,dt){
 // A match can also start from a late substitution or a saved match clock.
 if(m.stoppage.half===1&&!m.stoppage.added&&m.start+m.time/m.seconds*90>=45)m.stoppage=stoppage(2)
 const s=m.stoppage,end=s.half*45
 m.time+=dt
 const minute=m.start+m.time/m.seconds*90
 m.minute=Math.min(end,minute)
 s.extra=Math.max(0,minute-end)
 if(!s.added&&minute>=end-1){
  s.added=Math.min(8,Math.max(1,Math.ceil(s.seconds/60)))
  s.announced=m.clock
  if(s.half===1)m.result.addedFirst=s.added
  else m.result.added=s.added
 }
 return !expired(m)||continueAttack(m)
}
