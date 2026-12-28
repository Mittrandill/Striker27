import {sandHeight} from './waves.js'

// Share the canopy centres with the rain and puddle mask.
export const shades=[-54.3,-50.57,-34.38,-30.77].map((x,i)=>{
 const z=21.2+Math.sin(i*4)
 return {x,z,y:sandHeight(x,z),tone:['#cb4e32','#167675','#d37932','#206988'][i],angle:.17*Math.cos(i*6.7)}
})
const x=-42.5,step=.342
export const walkway=Array.from({length:16},(_,j)=>{
 const z=15.67+j*step
 const middle=sandHeight(x,z)
 const a=sandHeight(x-1,z),b=sandHeight(x+1,z)
 const dx=(b-a)/2,dz=(sandHeight(x,z+.145)-sandHeight(x,z-.145))/.29
 const top=.074+Math.max(middle,(a+b)/2)
 return {x,z,dx,dz,top}
})
export function slatHeight(u,v){
 const j=Math.max(0,Math.min(15,Math.round((v-15.67)/step)))
 const p=walkway[j]
 return p.top+(u-x)*p.dx+(v-p.z)*p.dz
}
