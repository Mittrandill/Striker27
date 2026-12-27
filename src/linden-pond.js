import {T,group,PI,box,poster,mesh,ell,cyl,blob,batch,combineInterior,finish,scene,random,quality,sin,cos} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {faience} from './fountain.js'
import {fixedLamp} from './street-lights.js'
import {carp} from './koi.js'
import {lilyWater,pondBed} from './pond-light.js'
import {frosted} from './lamp-fittings.js'

const x=126.031,z=-116.747,y=.457

function pads(p){
 const paper=finish('paint','#fff0d8'),petal=finish('paint','#dd6381')
 const leaves=['#377749','#437748','#8aab4a','#719953'].map(c=>finish('paint',c))
 const green=finish('enamel','#536f34')
 const leaf=new T.CircleGeometry(1,22,.118,2*PI-.236).rotateX(-PI/2)
 const pos=leaf.attributes.position
 for(let k=1;k<pos.count;k++)pos.setY(k,.055+.043*cos(k*2.71))
 leaf.computeVertexNormals()
 for(const [id,[u,v]] of [[-4.431,-1.116],[-3.326,1.174],[-.728,-1.174],[1.487,1.119],[3.947,-1.016],[4.271,.811]].entries()){
  for(let j=0;j<10;j++){
   const seed=id*101+j,a=2.398*seed,d=.147+.397*random(seed)
   const dx=u+.361*cos(a)*(1.42+d),dz=v+d*sin(a),r=.095+.124*random(seed+87)
   const pad=mesh(p,leaf,leaves[j%4],dx,y+.003+.002*j,dz,false)
   pad.rotation.y=a;pad.scale.set(r,r*.68,r*.934)
   if(j<3)cyl(p,.006,.007,.342,dx,.297,dz,green,5)
   if(j>1)continue
   const flower=group(p,dx,y+.034+j*.027,dz)
   flower.rotation.y=a
   for(let i=0;i<18;i++){
    const angle=i*PI*.2,radius=i<10?.073:.037
    const e=ell(flower,.027,.018,i<10?.084:.058,sin(angle)*radius,i<10?.019:.064,cos(angle)*radius,i<10&&id%3!==2?petal:paper,quality?9:6)
    e.rotation.order='YXZ';e.rotation.set(i<10?-.413:-.934,angle,0)
   }
   ell(flower,.029,.043,.029,0,.083,0,'#f8ba37',8)
  }
 }
 flattenShell(p);batch(p)
 // Combine identical pad materials without disturbing the live water.
 combineInterior(p)
}
function edge(p,band,short){
 const stone=finish('marble','#e3cda5'),base=finish('masonry','#908369')
 const brass=finish('bronze','#d5a44d'),trim=finish('enamel','#225c58')
 const len=short?3.716:11.322
 clad(p,len,.42,.353,0,.217,0,base)
 box(p,len,.061,.395,0,.352,0,brass)
 box(p,len,.266,.015,0,.197,-.183,trim)
 poster(p,len,.244,0,.193,.18,band)
 box(p,len,.119,.391,0,.408,0,trim)
 const count=short?4:12
 for(let i=0;i<count;i++){
  const u=len*((i+.5)/count-.5)
  clad(p,len/count-.009,.089,.419,u,.483,0,stone)
  box(p,len/count-.018,.008,.024,u,.533,.112,brass)
 }
}
export function lindenPond(w,parent){
 const p=group(parent,x,0,z),frame=group(p)
 const east=faience(4),south=faience(11)
 const iron=finish('enamel','#1d4642'),tile=finish('marble','#e3d0ac')
 for(const s of [-1,1]){
  const a=group(frame,0,0,2.039*s),b=group(frame,5.465*s,0,0)
  a.rotation.y=s>0?0:PI;b.rotation.y=s*PI/2
  edge(a,south,false);edge(b,east,true)
  for(const k of [-1,1]){
   const dx=5.457*s,dz=2.027*k
   box(frame,.592,.61,.573,dx,.302,dz,tile)
   box(frame,.626,.055,.606,dx,.589,dz,iron)
   cyl(frame,.108,.139,.239,dx,.726,dz,frosted(),12)
   cyl(frame,.016,.211,.11,dx,.893,dz,iron,12)
   for(const m of [-1,1])box(frame,.026,.253,.033,dx+.132*m,.738,dz,iron)
   fixedLamp(scene,x+dx,.841,z+dz,3.48,4.259,{cone:.346})
  }
 }
 flattenShell(frame);batch(frame);combineInterior(frame)
 const bed=new T.PlaneGeometry(10.627,3.756).rotateX(-PI/2)
 mesh(p,bed,pondBed(),0,.071,0,false)
 // No walking-floor registration at water height. The four sides match
 // the low obstacle used by the pathfinder all the way to its corners.
 lilyWater(p,x,z,y)
 const moving=group(p)
 const swim=carp(moving)
 const plants=group(p)
 pads(plants)
 w.wall(x,z,11.428,4.504,false)
 blob(p,0,.011,0,16.85,7.654,.921)
 const light=finish('bronze','#d3a448')
 for(const u of [-2.57,2.57]){
  cyl(p,.111,.111,.063,u,.091,0,light,12)
  cyl(p,.087,.087,.071,u,.094,0,frosted(),12)
  fixedLamp(scene,x+u,.996,z,3.726,3.642,{width:.483,cone:.22})
 }
 batch(p)
 return (c,{age,cover,now})=>{
  const range=(c.x-x)**2+(c.z-z)**2
  moving.visible=range<(quality?20:13)**2&&cover<.661
  if(moving.visible)swim(age)
  plants.visible=cover<.38&&now.cold<.518
 }
}
