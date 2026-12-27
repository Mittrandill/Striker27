import {pathsAtlas} from './paths-atlas.js'
import {mill,track,trackAt,millSeat,arches,lavenderRow} from './valley-layout.js'
const {PI,sin,cos}=Math

// A shared field mask blends the stone footing into the dust. The track
// narrows at the path and widens into the gravel apron around the mill.
export function valleySoil(q){
 const map=pathsAtlas(163,-148,217,119,[4,6,8][q])
 const {stroke,brush}=map
 brush(0,track,1.152,1.035)
 for(const s of [-1,1]){
  const ruts=track.map(([x,z])=>[x+s*(.716+.056*sin(z*.6)),z])
  brush(3,ruts,.077,.192,.671)
  stroke(2,[mill.x+5.061*s,-109.28],[mill.x+4.989*s,-113.47],.878,.78,.963)
 }
 stroke(0,[mill.x,-107],[mill.x,-110.9],4.41,2.478,.948)
 stroke(1,[mill.x,-107.68],[mill.x,-110.51],2.39,1.05)
 stroke(1,[millSeat.x,millSeat.z],[millSeat.x+1.955,millSeat.z+.132],.967,1.263,.912)
 const arc=Array.from({length:47},(_,j)=>{
  const a=2*PI*j/46
  return [mill.x+6.32*cos(a),mill.z+6.172*sin(a)]
 })
 brush(0,arc,.577,1.032,.831)
 brush(1,track.slice(0,3),1.177,.543,.879)
 for(const z of [-63,-77,-89,-101])for(const s of [-1,1]){
  const u=trackAt(z)+s*2.367
  stroke(2,[u,z-.954],[u,z+1.089],.587,1,.895)
 }
 // Uneven gravel shoulders along the car park and lay-by. This is one
 // continuous piece of terrain, so snow and footprints cross the seams.
 stroke(0,[264,-91],[296,-91],6.44,2.83,.943)
 stroke(0,[280,-73],[280,-83],4.035,2.266,.79)
 stroke(0,[316,-51.31],[336,-51.31],3.211,2.17,.913)
 // The narrow approach divides the beds, then forks towards the two
 // central arches just short of the steep river bank.
 const ax=arches.x
 stroke(0,[ax,-48.1],[ax,-37.76],.831,.526,.979)
 stroke(1,[ax,-48.1],[ax,-40.74],.509,.403,.893)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const bed=Array.from({length:25},(_,i)=>{
    const x=ax+s*(1.276+i*.559)
    return [x,lavenderRow(j,x)]
   })
   brush(2,bed,.245,.479,.881)
  }
  brush(0,[[ax,-38.62],[ax+.486*s,-37.084],[ax+2.462*s,-35.796],[ax+3.502*s,-33.226]],.548,.685,.932)
  stroke(2,[ax+1.43*s,-46.577],[ax+1.66*s,-40.976],.22,.578,.928)
 }
 stroke(0,[166,-29.213],[380,-29.381],.781,1.491,.692)
 for(let i=-4;i<=4;i++){
  const x=ax+i*arches.width
  stroke(2,[x,-31.632],[x,-30.074],.739,1.291,.842)
  stroke(0,[x,-31.34],[x,-32.29],.514,.561,.781)
 }
 for(const z of [-101.16,-124.692])stroke(2,[242.92,z],[317.027,z],.883,.712,.919)
 // Two narrow rows through the eastern olive grove.
 brush(0,[[351,-68.68],[351.482,-77.03],[350.318,-88.7],[350.218,-100],[347.817,-109.43],[348.438,-123]],.876,1.337,.842)
 brush(0,[[327,-101.771],[339.17,-102.535],[350,-102.378],[367.76,-101.68],[379.996,-103.2]],.703,1.386,.727)
 return map
}
