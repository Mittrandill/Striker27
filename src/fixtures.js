// Fixture order is shared by the league, the turnstiles and the ticket office.
export const fixtureInterval=4*1440
export function schedule(round){
 const list=[0,1,2,3,4,5,6,7]
 for(let k=0;k<round%7;k++)list.splice(1,0,list.pop())
 return list.slice(0,4).map((v,i)=>((i+round)%2?[v,list[7-i]]:[list[7-i],v]))
}
export const opponent=c=>schedule(c.round).find(p=>p.includes(c.club)).find(x=>x!==c.club)
export const away=c=>schedule(c.round).some(([,visitor])=>visitor===c.club)
