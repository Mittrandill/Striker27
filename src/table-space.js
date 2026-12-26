// Places clear of the books, laptop, fruit bowl and coffee machine. Keep
// these in item space so a drink moves with the furniture in the editor.
const surfaces={
 table:[.442,[-.416,-.146],[.452,.128],[-.125,.153]],
 desk:[.802,[-.566,.231],[.552,.229],[.488,-.207]],
 island:[.967,[-.768,.257],[-.77,-.247],[-.349,.206],[.826,.219],[.857,-.201]],
 coffee:[.967,[-.371,.081],[.371,.088]]
}
function point(row,slot){
 const [type,x,z,turn]=row
 const [y,...anchors]=surfaces[type]
 const [dx,dz]=anchors[slot]
 const a=turn*Math.PI/2,u=Math.cos(a),v=Math.sin(a)
 return {x:x+dx*u+dz*v,y,z:z+dz*u-dx*v}
}
export function freeTop(c,yaw){
 let best,score=1.17
 for(const [support,row] of c.home.entries()){
  const surface=surfaces[row[0]]
  if(!surface)continue
  for(let slot=0;slot<surface.length-1;slot++){
   const p=point(row,slot)
   const x=p.x-c.x,z=p.z-c.z,r=Math.hypot(x,z)
   if(r>1.23)continue
   const forward=(x*Math.sin(yaw)-z*Math.cos(yaw))/(r||1)
   const distance=r-.213*forward
   if(distance>=score||c.cups?.some(o=>o.place==='home'&&Math.hypot(p.x-o.x,p.z-o.z)<.16))continue
   best={...p,support,slot}
   score=distance
  }
 }
 return best
}
export function alignCups(c){
 for(const p of c.cups||[]){
  if(p.place!=='home'||p.support==null)continue
  const row=c.home[p.support]
  if(surfaces[row?.[0]]?.[p.slot+1])Object.assign(p,point(row,p.slot))
  else onFloor(p)
 }
}
function onFloor(p){
 p.y=.025;delete p.support;delete p.slot
}
export function clearTop(c,index){
 let moved=false
 for(const p of c.cups||[]){
  if(p.place!=='home'||p.support==null)continue
  if(p.support===index){onFloor(p);moved=true}
  else if(p.support>index)p.support--
 }
 return moved
}
