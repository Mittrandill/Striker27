import {group,box,beam,finish,sin,cos,batch,quality} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {bridgeTowers} from './bridge-towers.js'
import {steelwork} from './strait.js'

// Measured from the middle of the roadway. The shorter backstays are
// also suspended, with less sag than the main span between towers.
export function cableHeight(x){
 const u=Math.abs(x)
 if(u<=43)return 11.719+16.733*(u/43)**2
 const a=(u-43)/71
 return 28.452-(28.452-10.827)*a-7.25*a*(1-a)
}
export function suspension(root,home,lamps,shadows){
 const bridge=group(root,10,0,91),a=bridge.rotation.y=-.146
 bridge.name='Azure Köprüsü'
 function bulb(x,y,z,w,h,d,tint){
  lamps.push([10+x*cos(a)+z*sin(a),y,91+z*cos(a)-x*sin(a),w,h,d,tint,a])
 }
 function cast(x,y,z,power,r,width){
  if(!home)fixedLamp(root,10+x*cos(a)+z*sin(a),y,91+z*cos(a)-x*sin(a),power,r,{width,angle:a})
 }
 bridgeTowers(bridge,bulb,cast)
 const steel=finish('enamel','#a4b7c1'),iron=finish('bronze','#495963')
 const core=finish('enamel','#364d63'),cap=finish('enamel','#819eaa')
 box(bridge,290,.893,5.53,0,9.854,0,core)
 box(bridge,287,.081,5.281,0,10.289,0,finish('road','#99a0b2',54,1))
 for(const side of [-1,1]){
  box(bridge,288,.123,.141,0,10.927,side*2.59,steel)
  box(bridge,288,.178,.173,0,9.522,side*2.767,cap)
  box(bridge,288,.094,.116,0,10.31,side*2.791,steel)
  box(bridge,287,.022,.097,0,10.337,side*2.154,'#e5d6b0')
  for(let x=-125;x<126;x+=4)box(bridge,.086,.58,.084,x,10.617,side*2.59,steel)
  for(let x=-120;x<=120;x+=5){
   bulb(x,10.991,side*2.62,.226,.117,.151,'#fff1ce')
   if(x%10===0){
    box(bridge,.339,.189,.283,x,10.861,side*2.636,iron)
    bulb(x,9.85,2.873*side,.563,.114,.09,'#ffc990')
    cast(x,11.311,3.47*side,5.29,6.382,2.717)
   }
  }
  const cableZ=side*2.69
  function cable(x1,x2){
   const y1=cableHeight(x1),y2=cableHeight(x2)
   beam(bridge,[x1,y1,cableZ],[x2,y2,cableZ],.143,iron,7)
  }
  function hanger(x){
   const y=cableHeight(x),h=y-10.286
   box(bridge,.09,h,.091,x,y-.5*h,cableZ,cap)
   box(bridge,.219,.409,.222,x,10.299,cableZ,iron)
   box(bridge,.169,.362,.168,x,y-.119,cableZ,steel)
  }
  function stud(x,major){
   const y=cableHeight(x)
   const r=major?.245:.136
   bulb(x,y+.024,side*2.853,r,r,r*.77,major?'#9fdaef':'#d3f2f7')
   if(major)box(bridge,.255,.365,.348,x,y,cableZ,cap)
  }
  for(let i=-43;i<43;i+=2)cable(i,i+2)
  for(let i=-39;i<43;i+=4)hanger(i)
  for(let i=-42;i<=42;i+=1.5)stud(i,i%6===0)
  for(const dir of [-1,1]){
   for(let k=43;k<114;k+=4)cable(dir*k,dir*Math.min(114,k+4))
   for(let k=47;k<114;k+=4)hanger(dir*k)
   for(let k=45;k<114;k+=2)stud(dir*k,k%8===1)
   // Backstay terminates at a bolted anchor behind the end pier.
   box(bridge,1.764,.577,.591,114*dir,10.463,cableZ,iron)
   box(bridge,1.622,.129,.551,114*dir,10.806,cableZ,steel)
  }
 }
 const traffic=home?null:steelwork(bridge)
 batch(bridge)
 bridge.traverse(o=>{
  o.castShadow=false
  if(!home&&quality&&o.isMesh&&!o.isInstancedMesh&&!o.material.isMeshBasicMaterial)shadows.push(o)
 })
 return traffic
}
