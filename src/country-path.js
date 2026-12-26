const {sin,cos}=Math
export const turn=481
const nodes=[[158,-54],[176,-54],[207,-49],[257,-63],[345,-63],[385,-49],[turn,-49]]
export const smooth=t=>t*t*(3-2*t)

// Each bend meets its next straight with a horizontal tangent. Offset the
// edges along the normal, so both lanes keep their width through the bends.
export function at(x,d=0){
 const i=nodes.findIndex(([end],j)=>j&&end>=x)
 const [a,z]=nodes[i-1],[b,v]=nodes[i],t=(x-a)/(b-a)
 const yaw=Math.atan((z-v)*6*t*(1-t)/(b-a))
 return {x:x+d*sin(yaw),z:z+(v-z)*smooth(t)+d*cos(yaw),yaw}
}
export const countryPoints=Array.from({length:turn-157},(_,j)=>{
 const {x,z}=at(158+j)
 return [x,z]
})
export const countryPath='M'+countryPoints.filter((_,i)=>i%3===0||i===turn-158)
 .map(([x,z])=>x+' '+z.toFixed(2)).join(' L')

// West of the shops and inside either property, local paths take over.
// For trips between them use the road and the actual driveway junctions.
export function connection(x,z){
 if(x<=158)return 158
 if(z< -69&&x>=240&&x<=320)return 280
 if(z< -56&&x>=382)return 443
 return Math.min(turn,Math.round(x))
}
export const junction=x=>countryPoints[x-158]
