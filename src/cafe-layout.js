// One address for the table model, its chairs, service, the player's
// reach and the two seated cameras. Dennis writes at the seventh table.
export const tables=[
 {x:-5,z:2.1},{x:-5,z:-2.19},{x:-5,z:-5.31},
 {x:5,z:2.1},{x:5,z:-2.19},{x:5,z:-5.31},
 {x:-2.463,z:-1.55}
].map((p,i)=>({...p,number:i+1}))

export function nearestTable(c,range){
 let best,limit=range*range
 for(const table of tables){
  if((table.z>0)!==(c.z>0))continue
  const d=(table.x-c.x)**2+(table.z-c.z)**2
  if(d<limit){limit=d;best=table}
 }
 return best
}
export const overhang={width:5.65,depth:2.871,centre:4.01,top:2.99,slope:.459}
