import {lavenderRow as zRow} from './valley-layout.js'
import {frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {T,group,quality,random,batch,cos,sin,box,blob,cyl,scene,finish} from './engine.js'
import {Leaves,GroundFlowers,sage,tree} from './foliage.js'
import {clad} from './house-fabric.js'
import {tideStone} from './tide-rock.js'

const lavender=['#9061ad','#855aa1','#6961aa','#aa80b1','#c694c6','#9172a9']
const stem=new T.Color('#798b57')

function terrace(q,j,x,seed){
 const y=-.024,z=zRow(j,x)
 const plant=new Leaves(),buds=new GroundFlowers()
 const n=quality?16:12
 for(let i=0;i<n;i++){
  const u=x+((i+.5)/n-.5)*4.616,v=zRow(j,u)
  const h=.286+.194*random(i+seed)+.076*j
  plant.bush(u,y,v,.451,h,quality?10:6,i+seed,sage)
  for(let k=0;k<(quality?7:4);k++){
   const a=seed+k*2.4,b=.153+.198*random(i+seed+k)
   const dx=b*cos(a),dz=b*sin(a)
   const len=h+.036+.187*random(seed*19+i*k)
   plant.blade({x:u,y,z:v},{x:dx,y:len,z:dz},.029,.041,stem)
   const pos=[u+dx*.941,y+len-.06,v+dz*.941]
   const tint=lavender[(seed+i+k)%lavender.length]
   for(let b=0;b<4;b++)buds.add(pos[0]+b*dx*.046,pos[1]+b*.052,pos[2]+b*dz*.046,.074-.006*b,tint,.947)
  }
 }
 blob(q,x,-.006,z,8.292,2.046,.741)
 plant.finish(q,false);buds.draw(q)
}
export function lavenderField(w,root){
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const q=group(root)
   for(let k=0;k<3;k++)terrace(q,j,326+s*(3.445+4.63*k),317+j*3+k+7*s)
  }
 }
 const q=group(root),brass=finish('bronze','#ac7741'),metal=finish('oxide','#24433b')
 const stone=finish('masonry','#aea38e'),coping=finish('stonework','#c9b798')
 const foliage=new Leaves()
 for(const s of [-1,1]){
  const u=326+8.066*s
  clad(q,13.288,.421,.437,u,.173,-46.741,stone)
  w.wall(u,-46.741,13.328,.477,false)
  for(let k=0;k<17;k++){
   box(q,.769,.116,.507,u+(k-8)*.783,.432,-46.741,coping)
   const x=u+(k-8)*.783
   foliage.bush(x,-.014,-46.021,.455,.454+.163*random(312+x),13,11*k,sage)
  }
  for(const x of [326+1.396*s,326+7.791*s,326+14.618*s]){
   box(q,.566,.618,.537,x,.302,-46.741,stone)
   box(q,.642,.104,.613,x,.647,-46.741,coping)
   const strip=box(q,.371,.076,.038,x,.478,-46.458,frosted())
   strip.castShadow=false
   box(q,.416,.097,.047,x,.486,-46.482,metal)
   box(q,.463,.039,.129,x,.541,-46.469,brass)
   fixedLamp(scene,x,.838,-46.146,2.973,4.942,{width:.52})
   if(Math.abs(x-326)<2){
    box(q,.04,.072,.268,x-.292*s,.455,-46.741,frosted()).castShadow=false
    box(q,.129,.041,.327,x-.281*s,.517,-46.741,brass)
    fixedLamp(scene,x-.479*s,.492,-46.747,1.694,3.471)
   }
   w.wall(x,-46.741,.593,.622,false)
  }
  // Recess the low guide lights among the stems. Their broad lip
  // shields direct glare at seated eye height.
  for(const k of [0,1,2,3]){
   const x=326+s*(1.291+3.886*k),z=zRow(2,x)+.562
   cyl(q,.042,.058,.57,x,.275,z,metal,8)
   cyl(q,.108,.103,.173,x,.642,z,frosted(),8).castShadow=false
   cyl(q,.117,.148,.076,x,.759,z,metal,8)
   cyl(q,.153,.153,.023,x,.731,z,brass,8)
   cyl(q,.129,.083,.078,x,.541,z,metal,8)
   fixedLamp(scene,x,.719,z-.282,2.739,4.618,{cone:.271})
  }
  for(let i=0;i<6;i++){
   const x=326+s*(5.37+5.031*i),z=-35.723+1.249*sin(i*5.47)+s*.216
   const species=i%3===0?'cypress':'olive'
   tree(root,x,z,species==='cypress'?.697:.523+.381*random(x),species)
   w.wall(x,z,.529,.529)
   const low=group(root)
   for(let k=0;k<6;k++){
    const u=x+2.169*sin(k*2.399),v=z+1.621*cos(k*2.399),r=.246+.447*random(x+11*k)
    tideStone(low,u,-.094,v,r,.896*r,r*.837,k+i*5+s,'scree',1)
    foliage.bush(u+.416,-.035,v,.772,.783+.491*random(u),18,k,sage)
   }
   batch(low)
  }
 }
 foliage.finish(q,false);batch(q)
}
