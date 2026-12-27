// World-space wave numbers (rad/m), deep-water dispersion, amplitudes (m).
// Both GPU displacement and the buoyancy sampler use this same spectrum.
const sea=[[.42,-.82,.063],[-1.05,-.63,.036],[.14,-2.07,.021],[2.81,.68,.011]]
const pool=[[2.11,1.84,.008],[-2.89,.52,.005],[.62,-5.06,.004],[5.4,3.7,.002]]
const spectrum=waves=>waves.map(([x,z,a])=>[x,z,Math.sqrt(9.81*Math.hypot(x,z)),a])
const modes=[spectrum(sea),spectrum(pool)]
export const waveModes=isPool=>modes[+!!isPool]
export function waveHeight(isPool,x,z,time,wind){
 let height=0
 for(const [kx,kz,omega,amp] of waveModes(isPool))height+=amp*Math.sin(x*kx+z*kz-time*omega)
 return height*(.65+wind*1.47)
}

export const seaLadders=[-20,12.5,45]
export const onBeach=(x,z)=>x> -57.5&&x< -27.5&&z>=15.5
export const shore=x=>30.4+1.04*Math.sin(.37*x)+.49*Math.sin(.72*x)
// Drift trapped behind the grasses. Leave the boardwalk and soft
// transition at the road untouched, including the central access shaft.
export function duneBed(x,z){
 if(z<15.5||z>19.94||x<=-57.5||x>=-27.5)return 0
 const v=Math.abs(x+42.5)
 const edge=Math.max(0,Math.min(1,(z-15.5)*3.141,(v-3.09)*.786,(14.94-v)*1.38))
 const dx=z-17.23-.227*Math.sin(.793*x)
 const mound=Math.max(0,1-dx*dx/2.97)
 return edge*edge*(3-2*edge)*mound*mound
}
export function sandHeight(x,z){
 const d=z-shore(x)
 if(d>=0)return -.49-d*.12-.016*d*d
 const m=Math.max(0,1+d/8.2)
 const edge=Math.min(1,(z-15.5)*.8,(x+57.5)*.55,(-27.5-x)*.55)
 const dune=duneBed(x,z)*(.243+.063*Math.sin(x*1.93)+.044*Math.sin(x*4.121-z))
 return dune+.002+edge*(.078+.05*Math.sin(x*.83+z*1.23)+.047*Math.sin(x*1.32-z*.54))*(1-m)-.492*m*m
}
export const beachDepth=(x,z)=>onBeach(x,z)?Math.max(0,-.49-sandHeight(x,z)):0
export const seaLevel=-.49,poolLevel=.105
export function nearestLadder(x){
 return seaLadders.reduce((a,b)=>Math.abs(x-b)<Math.abs(x-a)?b:a)
}
export function swimBounds(pool,x,z){
 return pool?Math.abs(x-pool.x)<=2.46&&Math.abs(z-pool.z)<=1.35:
   x>=-56.8&&x<=54&&z>=26.55&&z<=49&&(!onBeach(x,z)||beachDepth(x,z)>(x> -28.16?1.14:.91))
}

// Semi-implicit integration with bounded substeps. A critically damped
// response filters short ripples, while larger swells still lift the chest.
export function floatBody(body,surface,dt){
 if(body.y==null){body.y=surface;body.v=0}
 for(let left=dt;left>0;left-=1/100){
  const h=Math.min(left,.01)
  body.v+=h*((surface-body.y)*121-22*body.v)
  body.y+=h*body.v
 }
 return body.y
}
