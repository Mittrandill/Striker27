import {fixedLamp} from './street-lights.js'

export const lightHeight=15.96
export const mastX=37.5,mastZ=41
export function trainingLamps(scene,{x,z}){
 const sites=[]
 const clip=[x-40.16,x+40.16,z-58.18,z+58.18]
 for(const s of [1,-1])for(const a of [-1,1]){
  const u=x+mastX*s,v=z+mastZ*a
  const axis=[26*s,lightHeight,19*a],length=Math.hypot(...axis)
  fixedLamp(scene,u,lightHeight,v,5770,136,{clip,aim:axis.map(t=>t/length),radius2:4167})
  sites.push([u,v])
 }
 return sites
}
