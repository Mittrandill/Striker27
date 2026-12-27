// Timing is measured in presentation seconds. Football decisions are made
// from the match clock and the state that has actually happened on the pitch.
const homeClubs=['atAzure','atNova','atArden','atMaris','atSolara','atNorth','atVerdon','atArc']
const numbers={7:'seven',9:'nine',10:'ten',11:'eleven'}
export const homeSide=m=>m.isAway?1:0
export const host=m=>homeClubs[m.isAway?m.foe:m.c.club]
export const isGuest=(m,side)=>side!==homeSide(m)
export const trailed=(m,side)=>m.result.scoring.some(g=>g.score[side]<g.score[1-side])

// Shirt numbers can change after a transfer. IDs stay with the footballer.
// Never transmit or synthesize the user's name at runtime.
export function identify(m,p){
 if(p===m.me)return p.name?.trim().split(/\s+/).at(-1)?.toLowerCase()==='rowan'?'nick':numbers[p.number]
 if(Number.isInteger(p.id)&&p.id>=0&&p.id<88)return 'call'+p.id
}

export function scoreLine(m){
 const [a,b]=m.result.score
 const hi=Math.max(a,b),lo=Math.min(a,b)
 const scores={'10':'firstScore','11':'tieOne','20':'twoZero','21':'twoOne','22':'tieTwo','30':'threeZero'}
 const prev=m.result.scoring.at(-2)
 const extended=!prev||Math.abs(prev.score[0]-prev.score[1])<hi-lo
 if(!extended&&hi!==lo)return
 return scores[String(hi)+lo]||(hi-lo===2?'twoUp':hi-lo>2?'roof':null)
}
export function closing(m){
 const [a,b]=m.result.score
 if(m.exhibition)return 'freeEnd'
 if(a===b)return a===0?'endLevel':'endDraw'
 const won=+(b>a)
 if(trailed(m,won))return 'endCome'
 return isGuest(m,won)?'endAway':'endWin'
}

// Spoken time checks have small validity windows. An attack can displace
// a time check entirely. A substitute never hears a stale first-half line.
export function clockLine(m,side){
 const t=m.minute,[a,b]=m.result.score
 if(t>=88.35)return 'noTime'
 if(t>=83&&a!==b&&m.result.score[side]+1===m.result.score[1-side])return 'latePush'
 if(t>=73&&t<80&&Math.abs(a-b)===1)return 'oneUp'
 if(t>=60&&t<63)return 'lastThirty'
 if(t>=45&&t<48)return 'half'
 if(t>=15&&t<18&&!a&&!b&&!m.result.shots.some(s=>s.minute<=15&&['goal','save'].includes(s.outcome)))return 'quietStart'
}

// A direction should be called only after the receiver or the flight path
// makes it visible. Coordinates follow the attacking team's own perspective.
export function ballRoute(p,q,mode){
 const x=q.x-p.x,dz=(q.z-p.z)*p.dir
 if(mode==='loft'&&Math.hypot(x,dz)>16)return 'loft'
 if(p.job==='cb'&&q.job==='cb')return 'defense'
 if(dz< -6)return 'deep'
 if(dz>5&&q.z*p.dir>28&&q.z*p.dir<37&&Math.abs(q.x)<11)return 'edgePass'
 if(Math.abs(q.x)>24&&Math.abs(x)>7)return 'channel'
 if(Math.abs(dz)<2.7&&Math.abs(x)>5)return 'square'
 if(mode==='short'&&Math.hypot(x,dz)<9)return 'shortPass'
}
export function supportSide(m,p){
 const nearby=m.players.filter(q=>q!==p&&q.side===p.side&&q.j&&
  Math.abs(q.x-p.x)>5&&Math.abs(q.x-p.x)<15&&(q.z-p.z)*p.dir>0&&(q.z-p.z)*p.dir<8&&q.vz*p.dir>2.4)
 if(!nearby.length)return
 const q=nearby[0]
 return (q.x-p.x)*p.dir<0?'wideRight':'wideLeft'
}

// Short readings end at measured rests in the original recordings.
// Use relative offsets so that a repack cannot move us into another line.
export const fragments={
 openShort:['break2',0,1.12,'Önü bomboş!'],
 rushShort:['break2',1.125,null,'Kaleci çıkıyor!'],
 liveShort:['returnPlay',.824,null,'Şimdi tehlike var!'],
 spinShort:['spin',0,1.56,'Kendi etrafında döndü.'],
 aBody:['aTrick',0,3.061,'Topu değil, önce omzunu gösteriyor.']
}
export function delivery(id,bank){
 const part=fragments[id]
 if(!part)return bank[id]
 const [source,from,to]=part
 const [start,end]=bank[source]
 return [start+from,to==null?end:start+to]
}
