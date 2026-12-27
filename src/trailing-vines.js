import {T,PI,beam,V,sin,cos,random,quality} from './engine.js'
import {Leaves} from './foliage.js'
import {Blossoms} from './blossoms.js'

// Trailing shoots hang under the eaves. Each goes through a few woody
// joints before dividing into leaves and clusters of paper-thin bracts.
export function trailingVines(q,x,y,z,reach,length,seed=0,colour='#d23863',blooms=q){
 const leaves=new Leaves(),flowers=new Blossoms()
 const greens=['#4e7833','#87a543','#416537','#6c902c','#77973b'].map(c=>new T.Color(c))
 const steps=Math.max(4,Math.ceil(Math.abs(reach)*5)),from=V(),next=V()
 let prev=V(x,y,z)
 for(let j=0;j<=steps;j++){
  const f=j/steps,key=seed+17*j
  const start=x+f*reach,rise=y-.148*sin(f*PI)-.073*random(key)
  const a=V(start,rise,z+.051*sin(j))
  if(j)beam(q,prev.toArray(),a.toArray(),.015,'#665133',5)
  prev=a;from.copy(a)
  const d=.264+length*(1-f)*(.414+.613*random(key-3))
  const n=Math.ceil(d/.153)
  for(let k=0;k<n;k++){
   const id=key+k*71
   const u=start+.098*sin(k*.971+key),h=rise-d*(k+1)/n
   next.set(u,h,z+.061*sin(k*.87+key)+.035)
   beam(q,from.toArray(),next.toArray(),.009,'#716831',5)
   from.copy(next)
   const count=quality?12:7
   for(let b=0;b<count;b++){
    const t=b*2.4+id,leaf=id+b*21,w=.051+.043*random(leaf)
    const o=V(u+.067*cos(t),h+.134*random(leaf+67),next.z+.037)
    leaves.blade(o,V(.163*cos(t),.135*sin(t),.064+.145*random(leaf+6)),w,.119,greens[b%5],sin(t)*1.08)
   }
   if(random(id+16)>.59)flowers.cluster(u+.13*sin(id),h+.066,next.z+.19,.089,.101,.087,quality?7:4,
    random(id+998)>.78?'#f69491':colour)
  }
 }
 leaves.finish(q,false)
 if(flowers.samples.length)flowers.draw(blooms)
}
