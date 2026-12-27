// Map, collision, camera and geometry share the same landmark and track.
export const mill={x:204,z:-112,r:3.733,hub:8.437,radius:6.224,axle:4.338}
export const arches={x:326,z:-29.25,width:7.236,bays:8}
export const awning={z:-52.101,depth:3.231,width:4,top:3.285}
export const lavenderRow=(j,x)=>-44.883+j*2.068+.498*Math.sin((x-arches.x)*.23+j*.36)+.0069*(x-325)**2
export const scenicStop={x:arches.x,z:-49.18}
export const lookout={x:204,z:-91.45}
export const millSeat={x:198.682,z:-105.314}
export const trailStart=-54.231,trailEnd=-103.713
export function trackAt(z){
 if(z<=-90)return mill.x
 const t=Math.max(0,(z+90)/(trailStart+90))
 const turn=t*t*(3-2*t)
 return mill.x+3*turn-4.58*Math.sin(Math.PI*t)**2*Math.cos(4*t)
}
export const track=Array.from({length:45},(_,i)=>{
 const z=trailStart+(trailEnd-trailStart)*i/44
 return [trackAt(z),z]
})
export function reserve(x,z){
 return Math.hypot(x-mill.x,z-mill.z)<11.818||
  z>=trailEnd-2&&z<trailStart&&Math.abs(x-trackAt(z))<4.518
}

// Only a small lag follows the gusts, preventing abrupt changes of speed
// at a weather transition. Integrating the exponential exactly keeps the
// sails in the same place at 30 and 120 frames per second.
export function turnMill(state,gust,dt){
 const target=.076+.57*Math.max(0,Math.min(gust,1)),rate=.55
 const delta=state.speed-target,change=-Math.expm1(-dt*rate)
 state.angle=(state.angle+target*dt+delta*change/rate)%(2*Math.PI)
 state.speed-=delta*change
 return state.angle
}
