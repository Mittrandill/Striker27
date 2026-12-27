import {T,PI,box,beam,cyl,ell,group,scene,mesh,poster,finish,batch,blob,canvasMat} from './engine.js'
import {clad} from './house-fabric.js'
import {lathe,rim} from './meals.js'
import {springMaterials} from './park-spring.js'
import {frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {faience} from './fountain.js'

function inscription(){
 return canvasMat(1024,178,(g,w,h)=>{
  g.fillStyle='#1d4943';g.fillRect(0,0,w,h)
  g.strokeStyle='#d6b66e';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20)
  g.font='bold 89px Georgia';g.fillStyle='#f3e3c5';g.textAlign='center'
  g.fillText('Cypress  Çeşmesi',512,116,882)
 },false)
}

// A single shallow basin at the end of the avenue. The outlet, splash
// centre and animated water ring use the same local frame.
export function wallSpring(w,p){
 const z=-125.126,x=280,q=group(p,x,0,z)
 const ivory=finish('marble','#f7e9cf'),pale=finish('marble','#d4c2a1'),dark=finish('oxide','#305950')
 const brass=finish('bronze','#c2934b'),stone=finish('masonry','#bcaf95')
 clad(q,3.742,2.478,.658,0,1.216,-.246,stone)
 for(const [width,h,d,y,m] of [[3.973,.229,1.087,.097,pale],[3.81,.089,.879,.238,dark],[3.882,.126,.956,2.459,pale],
 [4.163,.056,1.185,2.552,brass],[4.179,.108,1.237,2.621,dark]]){
  box(q,width,h,d,0,y,-.163,m)
 }
 const enamel=faience(2)
 for(const y of [.407,1.719,2.293])poster(q,1.697,.211,0,y,.249,enamel)
 clad(q,1.677,1.136,.181,0,1.067,.14,ivory)
 const band=faience(1)
 for(const d of [-1,1]){
  const u=d*1.529
  for(const [a,b,h,y,m] of [[.251,.288,.213,.373,ivory],[.127,.171,1.737,1.318,pale],[.235,.128,.177,2.234,ivory],
   [.272,.263,.078,2.369,brass],[.162,.172,.063,.653,brass],[.141,.148,.046,2.113,dark]])
   cyl(q,a,b,h,u,y,.294,m,10)
  box(q,.391,2.115,.151,d*1.072,1.331,.186,dark)
  for(let j=0;j<6;j++)poster(q,.353,.351,1.072*d,.455+.35*j,.269,band)
  for(let i=0;i<6;i++){
   const stem=ell(q,.064,.163,.023,d*(.538+.125*Math.sin(i*.594)),.723+i*.138,.244,dark,8)
   stem.rotation.z=d*(.462+i*.061)
  }
  beam(q,[d*.542,.609,.251],[d*.542,1.351,.251],.014,brass,7)
  cyl(q,.058,.104,.187,u,2.771,-.16,ivory)
  ell(q,.101,.116,.101,u,2.951,-.16,brass)
  fixedLamp(scene,x+d*.683,2.296,z+.752,4.041,3.914,{cone:.31})
 }
 box(q,2.487,.472,.298,0,2.011,.235,brass)
 poster(q,2.396,.416,0,2.011,.389,inscription())
 box(q,2.121,.034,.128,0,2.365,.374,frosted())
 const origin=.914,bowl=group(q,0,0,origin)
 lathe(bowl,[[.52,.008],[.529,.128],[.453,.163],[.389,.211],[.531,.34],[.561,.46],[.607,.49],
  [.601,.553],[.519,.555],[.484,.461],[.328,.344],[0,.344]],ivory,40)
 rim(bowl,.564,.013,.464,brass)
 rim(bowl,.522,.013,.147,dark)
 const {jet,water}=springMaterials()
 mesh(bowl,new T.CircleGeometry(.524,48).rotateX(-PI/2),water,0,.496,0,false)
 const t=origin-.024
 for(const [r,depth,m] of [[.283,.245,dark],[.228,.286,brass],[.147,.32,ivory],[.093,.36,brass]])
  cyl(q,r,r,.059,0,1.186,depth,m,24).rotation.x=PI/2
 beam(q,[0,1.186,.35],[0,1.186,t],.047,brass,15)
 for(const u of [.454,.621,.807])cyl(q,.061,.061,.047,0,1.186,u,dark).rotation.x=PI/2
 cyl(q,.061,.054,.157,0,1.148,t,brass)
 cyl(q,.053,.066,.029,0,1.078,t,dark)
 mesh(q,new T.CylinderGeometry(.016,.01,.583,8,4,true),jet,0,.777,t,false)
 blob(q,0,.011,.691,3.627,3.286,.732)
 batch(q)
 w.wall(x,z,4.102,.99)
 w.wall(x,z+origin,1.216,1.225,false)
 w.hotSpot(x,z+origin,'spring','Cypress Çeşmesi’nden su iç',1.768)
 w.hot.at(-1).springName='Cypress Çeşmesi'
}
