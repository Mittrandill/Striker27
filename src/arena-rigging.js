import {PI,group,box,beam,finish,flat,poster,label,batch,combineInterior} from './engine.js'
import {flattenShell} from './house-fabric.js'
import {eaves,rise,depth} from './arena-roof.js'

// Flyover silhouette and structural upper chords. Each rafter follows the
// slope of the match canopy and fans out along the same mitred corners.
export function roofRigging(bowl,club,emblem,name){
 const frame=group(bowl)
 const white=finish('brushed','#e2ebed'),grey=finish('brushed','#8fa5b2')
 const fascia=finish('enamel','#234254'),shade=finish('enamel','#31465b')
 const strips=flat('#c6ebff',1.31),accent=flat(club[3],1.235)
 const tilt=Math.atan(rise),roof=u=>eaves+rise*u
 for(let j=0;j<4;j++){
  const q=group(frame),long=j%2===0
  const half=long?59:39.5,d=long?39.5:59
  q.rotation.y=j*PI/2
  const span=long?18:12
  for(const u of [.14,2.366,7.864,16.483,24.539]){
   box(q,2*(half+u),.228,.172,0,roof(u)+.129,d+u,grey)
  }
  for(let i=-span;i<=span;i++){
   const t=i/span,x0=t*half,x1=t*(half+depth)
   const at=(u,h)=>[x0+t*u,roof(u)+h,d+u]
   beam(q,at(.05,.192),at(depth,.193),.084,white,5)
   if(i%3)continue
   const height=u=>.64+3.727*Math.sin(u/depth*PI)*(.973-.21*t*t)
   let top=at(0,height(0))
   for(let k=1;k<=8;k++){
    const u=depth*k/8,a=at(u,height(u)),b=at(u,.204)
    beam(q,top,a,.212,white,8)
    beam(q,b,a,.086,grey,6)
    beam(q,b,top,.079,white,5)
    top=a
   }
   box(q,.538,.815,.727,x1,roof(depth)+.482,d+depth,grey)
   if(Math.abs(i)<span)for(const u of [.142,depth-1]){
    const len=3*(half+u)/span
    box(q,len,.154,.092,t*(half+u)+len/2,roof(u)+.861,d+u,strips)
   }
  }
  const outer=d+depth+2.37
  for(let i=0;i<4;i++){
   const z=outer+.39*i
   box(q,2*half+50,.143,.214,0,29.665,z,grey)
  }
  // A suspended maintenance walk, lit below the seam with the outer fins.
  box(q,2*half+.17,.345,.793,0,roof(.03)+.087,d,fascia)
  box(q,2*half+.17,.204,.273,0,roof(.03)+.257,d+.293,white)
  for(const s of [-1,1]){
   const x=s*(half-5.601)
   for(const u of [11.95,16.844])beam(q,[x-4.342,roof(u)+.286,d+u],[x+4.342,roof(u)+.286,d+u],.061,grey,6)
  }
  for(let i=0;i<span;i++){
   const x=(i+.5-span*.5)*2*(half+14.6)/span
   if(!j&&Math.abs(x)<32)continue
   const w=(half+14.6)*1.64/span
   const panel=box(q,w,.067,3.803,x,roof(13.544)+.121,d+13.544,shade)
   panel.rotation.x=-tilt
   for(let j=-2;j<=2;j++){
    const u=13.544+j*.92
    box(q,w,.042,.076,x,roof(u)+.173,d+u,j===0?grey:white)
   }
  }
  if(!j){
   const panel=box(q,56.38,.175,10.16,0,roof(13)+.247,d+13,fascia)
   panel.rotation.x=-tilt
   const letters=label(q,name.toLocaleUpperCase('tr-TR'),41.22,7.451,0,roof(13)+.359,d+13,null,'#f5eee0')
   letters.rotation.x=-PI/2-tilt
   for(const s of [-1,1]){
    poster(q,6.493,6.493,24.096*s,roof(13)+.359,d+13,emblem).rotation.x=-PI/2-tilt
    box(q,56.282,.176,.152,0,roof(13+4.959*s)+.289,d+13+4.959*s,accent)
   }
  }
 }
 flattenShell(frame);batch(frame);combineInterior(frame)
 frame.traverse(o=>o.castShadow=false)
 return frame
}
