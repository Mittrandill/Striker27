// One draw per season, never per click. The private rolls live on a separate
// stream so that a replay, a transfer or a different simulation can't reroll them.
export const odds={visit:6,caught:25,death:5}
export const farmOnly=c=>c?.envelope?.ending==='farm'
export const closedCareer=c=>c?.envelope?.ending==='death'
export const retired=c=>farmOnly(c)||closedCareer(c)
export const openingMinute=2
export function prepareEnvelope(c){
 if(c.envelope)return false
 c.envelope={seed:Math.floor(Math.random()*4294967296),history:[]}
 return true
}
function draw(seed,season,slot){
 let n=seed+Math.imul(season,0x9e3779b9)+Math.imul(slot,0x6d2b79f5)
 n=Math.imul(n^(n>>>16),0x7feb352d)
 n=Math.imul(n^(n>>>15),0x846ca68b)
 return ((n^(n>>>16))>>>0)/4294967296
}
export function pendingDeal(c){
 const last=c?.envelope?.history.at(-1)
 return last?.outcome==='signed'&&last.season===c.season&&last.round===c.round?last:null
}
export function offerFor(c){
 if(!c?.envelope||retired(c)||c.offers||!(c.round>=0&&c.round<7))return null
 const {seed,history}=c.envelope,last=history.at(-1),{season,round}=c
 // A successful first deal earns exactly one return visit. After a pair
 // (or a refusal), leave ten seasons between that encounter and a new story.
 if(last&&(last.outcome==='signed'||season<=last.season))return null
 const repeat=last?.returnSeason===season
 if(!repeat&&(last&&season-last.season<=10||draw(seed,season,0)*100>=odds.visit))return null
 const first=season===1?2:0
 if(round!==first+Math.floor(draw(seed,season,1)*(7-first)))return null
 const price=Math.max(90000,25*c.salary)*(repeat?2:1)
 return {season,round,club:c.club,repeat,price}
}
export function decideDeal(c,choice){
 const offer=offerFor(c)
 if(!offer||!['accept','refuse'].includes(choice))return null
 const e=c.envelope
 const dies=choice==='refuse'&&draw(e.seed,c.season,2)*100<odds.death
 const entry={...offer,outcome:choice==='accept'?'signed':dies?'killed':'refused'}
 e.history.push(entry)
 if(dies)e.ending='death'
 return entry
}
// Called once, before incrementing the round, for played, simulated and
// forfeited fixtures alike. The fee is never credited twice or paid in advance.
export function settleDeal(c){
 const entry=pendingDeal(c)
 if(!entry)return null
 const e=c.envelope
 if(draw(e.seed,entry.season,3)*100<odds.caught){
  entry.outcome='caught'
  e.ending='farm'
 }else{
  entry.outcome='paid'
  if(!entry.repeat)entry.returnSeason=entry.season+2+Math.floor(draw(e.seed,entry.season,4)*3)
  c.cash+=entry.price
  c.earned+=entry.price
 }
 return {price:entry.price,repeat:entry.repeat,caught:entry.outcome==='caught'}
}
