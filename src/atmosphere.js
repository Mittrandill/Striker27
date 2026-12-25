// The visiting end is behind the negative-Z goal. It is on the right
// in the sideline camera. Keep the sound centred behind the player.
const endPan=(m,side)=>m.cam===1?(side?.32:-.17):0
const late=m=>Math.min(1,Math.max(0,(m.minute-70)/18))
const margin=(m,side)=>m.result.score[side]-m.result.score[1-side]

// Take a snapshot before the ball is repositioned for a restart. A save
// belongs to the keeper's supporters, a miss to the shooting team's end.
export function fanReaction(m,kind,team){
 const goal=kind==='goal',save=kind==='save'
 const side=goal||save?team:m.last?.side??(m.ball.z>0?1:0)
 const diff=margin(m,side)
 const decisive=goal?diff===0||diff===1:save?diff===0||diff===1:diff===0||diff===-1
 const drama=decisive?late(m):0
 const weight=decisive?1+.19*drama:Math.abs(diff)>1?.77:.92
 const shooter=m.lastShot&&m.clock-m.lastShot.time<3?m.lastShot.player:null
 return {kind,side,at:m.clock,pan:endPan(m,side),weight,drama,shooter}
}

// Shared by the sound mixer, scarves and spectators. All timing uses
// match seconds, including pauses and the cut back to the centre circle.
export function atmosphere(m,event){
 const {ball:b,dead}=m
 const player=dead?.taker||m.owner||m.last
 const side=player?.side
 const range=player?Math.hypot(b.x,52.5-b.z*player.dir):53
 const diff=player?margin(m,side):0
 const urgency=player&&(diff===0||diff===-1)?late(m):0
 let tension=0,energy=0
 if(!m.awaiting&&!m.foul&&!m.over&&m.celebrate<=0&&m.hold<=0){
  if(dead){
   const run=dead.run!=null
   if(dead.kind==='penalty'){
    tension=.9
    energy=run?-.54:-.32
   }else if(dead.kind==='corner'||dead.kind==='freeKick'&&range<32){
    tension=run?.81:.52
    energy=tension*.79
   }
  }else{
   tension=Math.min(1,Math.max(0,(35-range)/23))
   if(m.shot&&range<31||m.second&&range<19)tension=1
   energy=tension
  }
  if(energy>0)energy+=urgency*(.06+.13*tension)
 }
 const pressure=tension>.72&&energy>0
 const lift=tension*(.22+.12*urgency)
 let home=side===0?lift:0,away=side===1?lift:0
 if(event){
  const {kind,at,side:team,weight,drama}=event
  const age=m.clock-at
  if(kind==='goal'){
   const remaining=Math.max(0,Math.min(1,(4.1+drama*1.6-age)/2.3))
   const joy=remaining*Math.min(1,weight)
   if(team===0)home=Math.max(home,joy)
   else away=Math.max(away,joy)
   // Leave room for the visiting fans after a goal against the hosts.
   energy+=(team===0?.34:-.37)*remaining
  }else{
   const pulse=Math.max(0,1-age/1.65)*weight
   if(kind==='save'){
    if(team===0)home=Math.max(home,.71*pulse)
    else away=Math.max(away,.71*pulse)
   }else if(!m.second&&!m.shot)energy-=.23*pulse
  }
 }
 return {home,away,tension,pressure,energy,pan:endPan(m,side)*tension}
}
