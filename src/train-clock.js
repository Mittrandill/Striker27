// One 30-minute cycle from the first arrival of the game day.
// :00 and :30 arrival, :10 and :40 departure. Times are game minutes.
export const dwell=10
export const trainCycle=date=>date%30
export function trainPosition(date){
 const m=trainCycle(date)
 return m<dwell?0:m<20?.733*(m-dwell)**2:-.733*(30-m)**2
}
function ease(t){
 const a=Math.min(1,Math.max(0,t))
 return a*a*(3-2*a)
}
export function doorTravel(date){
 const m=trainCycle(date)
 return ease((Math.min(m,dwell-m)-.117)/.594)
}
export function departure(date){
 const minute=trainCycle(date)
 const scheduled=date-minute+(minute<dwell?dwell:30+dwell)
 const arrives=scheduled-dwell
 const parked=minute<dwell
 const waiting=Math.ceil((parked?scheduled:arrives)-date)
 return {scheduled,arrives,parked,waiting}
}
export function timeText(date){
 const h=Math.floor(date/60)%24,m=Math.floor(date)%60
 return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')
}
