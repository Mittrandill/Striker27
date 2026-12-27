import {T,PI,scene,group,box,cyl,ell,beam,batch,mesh,finish,random,glow,quality} from './engine.js'
import {clad} from './house-fabric.js'
import {printCard} from './window-prints.js'
import {fixedLamp} from './street-lights.js'
import {glassPane} from './surfaces.js'
import {trailingVines} from './trailing-vines.js'
import {frosted,signLight,plaqueBracket} from './lamp-fittings.js'
import {localPoint} from './shops.js'

const colours=['#963f2b','#356467','#273d50','#a16a37','#c68e39','#75403e','#325649','#ccae6e','#424366']
const pages='#ded1ac',gold='#d7a34d'
export function bindings(q,x,y,width,seed){
 let left=x-width*.5
 for(let i=0;i<23;i++){
  const key=i*31+seed,w=.052+.058*random(key),h=.233+.117*random(key+16)
  if(left+w>x+width*.5)break
  const u=left+w*.5,z=.082-.045*random(key+3)
  const cover=colours[Math.floor(random(key+84)*colours.length)]
  box(q,w,h,.211,u,y+h*.5,z-.109,cover)
  box(q,w*.85,h*.071,.012,u,y+h*.729,z,gold)
  box(q,w*.66,h*.041,.012,u,y+h*.575,z,i%2?pages:'#937049')
  if(i%3)box(q,w*.93,.01,.012,u,y+.032,z,gold)
  left+=w+.002
 }
}
export function stack(q,x,y,n,seed){
 for(let k=0;k<n;k++){
  const w=.218+.073*random(seed+k),c=colours[(k*5+seed)%colours.length]
  const xx=x+.033*(random(k+seed)-.5)
  const a=.195*random(k+seed)-.087
  box(q,w,.036,.167,xx,y+.023,0,pages).rotation.y=a
  for(const h of [.004,.042])box(q,w+.015,.008,.176,xx,y+h,0,c).rotation.y=a
  y+=.048
 }
}
export function volume(q,index,x,y,size,angle=0){
 const edge=finish('paper','#b48237'),w=size*.743
 box(q,w+.019,size+.015,.061,x,y+size*.5,.031,edge).rotation.y=angle
 printCard(q,index,x+.032*Math.sin(angle),y+size*.5,.031+.032*Math.cos(angle),w,size,angle)
}
export function deskLamp(q,x,y){
 const brass=finish('bronze',gold),glass=finish('enamel','#266357')
 cyl(q,.119,.134,.043,x,y+.024,-.027,brass,18)
 cyl(q,.017,.021,.362,x,y+.185,-.027,brass,10)
 beam(q,[x-.164,y+.342,-.027],[x+.164,y+.342,-.027],.014,brass)
 ell(q,.204,.076,.103,x,y+.359,-.017,glass)
 ell(q,.174,.028,.091,x,y+.319,-.013,frosted(),10).castShadow=false
}
function bookcase(q,other){
 const shelf=finish('timber','#814d2e')
 const left=other?1.538:-1.538,right=-left
 for(const side of [left,right])for(const y of [1.468,1.911,2.354]){
  box(q,1.447,.042,.326,side,y,-.006,shelf)
  box(q,1.448,.009,.019,side,y+.007,.151,gold)
 }
 for(const [j,y] of [1.053,1.489,1.932,2.375].entries()){
  if(j===1){
   volume(q,other?2:3,left-.422,y,.343,.054)
   bindings(q,left+.213,y,.915,185)
  }else bindings(q,left,y,1.36,190+j*21)
  if(j===2){
   stack(q,right-.383,y,6,632)
   volume(q,other?3:2,right+.055,y,.369)
   volume(q,1,right+.484,y,.333,-.095)
  }else if(j===0){
   stack(q,right+.427,y,5,53)
   bindings(q,right-.179,y,.918,14)
  }else bindings(q,right,y,1.366,93+j*131)
 }
 // The ferry ticket from Iris's story is tucked into an open book.
 const posterId=other?1:0
 box(q,.885,1.136,.048,0,2.054,-.141,finish('bronze',gold))
 printCard(q,posterId,0,2.054,-.115,.839,1.093)
 const leather=finish('leather','#b66f48')
 for(const s of [-1,1]){
  const a=s*.213
  box(q,.314,.364,.05,s*.155,1.262,.024,leather).rotation.y=a
  box(q,.29,.337,.038,s*.152,1.265,.059,pages).rotation.y=a
  for(let k=0;k<7;k++)box(q,.215,.008,.005,s*.152,1.159+k*.029,.081,'#ad9b7b').rotation.y=a
 }
 printCard(q,other?5:4,.123,1.346,.112,.158,.222,.214,0,-.148)
 stack(q,-.529,1.053,5,129)
 deskLamp(q,.507,1.053)
}
export function loaf(q,x,y,z,size,seed){
 const crust=finish('canvas',seed%2?'#bc712f':'#da8e39')
 ell(q,.184*size,.09*size,.124*size,x,y,z,crust,quality?11:7).rotation.y=.119*Math.sin(x*38)
 for(let i=-1;i<=1;i++){
  const u=x+i*.078*size
  const slice=ell(q,.016*size,.016*size,.087*size,u,y+(.081-.009*Math.abs(i))*size,z+.026,'#fee0ab',6)
  slice.rotation.y=.45;slice.rotation.x=.413
 }
}
function roll(q,x,y,z,angle,split=false){
 const m=finish('canvas','#db8b36')
 for(let j=0;j<(split?2:1);j++){
  const geom=new T.TorusGeometry(.095,.034,6,18,split?PI:2*PI)
  const ring=mesh(q,geom,m,x,y+(j?.03:0),z)
  ring.rotation.set(-.61,angle,j*PI)
 }
 for(let i=0;i<15;i++){
  const a=2*PI*i/15,r=.096
  const u=r*Math.sin(a),v=r*Math.cos(a)
  ell(q,.006,.012,.007,x+u,y+.81*v+.022,z-.56*v+.024,'#fada94',5).rotation.z=a
 }
}
function bakery(q,other){
 const shelf=finish('timber','#a35c35')
 box(q,.842,1.034,.05,0,2.104,-.153,finish('bronze',gold))
 printCard(q,other?7:6,0,2.104,-.117,.798,.986)
 for(const side of [-1,1]){
  const mid=side*1.538
  for(let k=0;k<3;k++){
   const y=1.085+.495*k
   box(q,1.38,.062,.311,mid,y,-.016,shelf)
   box(q,1.39,.042,.053,mid,y+.059,.13,finish('bronze','#a67941'))
   if((k===0&&side===1)||(k===1&&side===-1)){
    for(let j=-2;j<=2;j++)roll(q,mid+j*.26,y+.167,.014,.038*j+.217*Math.sin(4.41*j))
   }else{
    for(let j=-1;j<=1;j++)loaf(q,mid+j*.407,y+.127,0,.981,k+j)
    for(const j of [-1,1])loaf(q,mid+j*.205,y+.241,-.056,.869,k+1)
   }
  }
 }
 const plate=finish('enamel','#ffecc4')
 cyl(q,.163,.21,.147,0,1.127,-.008,plate,18)
 box(q,1.102,.034,.28,0,1.211,-.006,plate)
 for(let i=-1;i<=1;i++)roll(q,.342*i,1.36,.031,i*.083,i===0)
 for(const x of [-.58,.58]){
  cyl(q,.098,.124,.369,x,1.222,-.041,finish('ceramic','#b7cace'),12)
  for(let k=-3;k<=3;k++){
   const u=x+k*.042,v=1.787+.066*random(k+x)
   beam(q,[x,1.201,-.041],[u,v,-.04],.005,'#caa054',5)
   ell(q,.018,.085,.021,u,v,-.04,'#e3ae46',6).rotation.z=-k*.08
  }
 }
}

function shopMedallion(bay,x,books){
 const q=group(bay,x,3.064,.61)
 const dark=finish('enamel',books?'#133937':'#77312b')
 const brass=finish('bronze','#dda551')
 plaqueBracket(bay,x,3.453,0,0,.859)
 for(const s of [-1,1])beam(q,[0,.243,.122*s],[0,.549,.122*s],.012,brass)
 cyl(q,.298,.298,.072,0,0,0,brass,32).rotation.z=PI*.5
 cyl(q,.272,.272,.08,0,0,0,dark,32).rotation.z=PI*.5
 if(books){
  for(const s of [-1,1]){
   box(q,.104,.179,.151,0,0,.083*s,'#f9dfa4').rotation.x=-s*.163
   box(q,.119,.019,.156,0,-.071,.085*s,brass).rotation.x=-s*.163
   for(let i=0;i<3;i++)box(q,.113,.007,.091,0,-.014+.029*i,.086*s,dark).rotation.x=-s*.163
  }
 }else{
  for(const s of [-1,1]){
   const ring=mesh(q,new T.TorusGeometry(.128,.034,7,23),brass,s*.038,0,0)
   ring.rotation.y=PI/2
  }
  for(let k=0;k<3;k++)ell(q,.066,.061,.023,0,.17,(k-1)*.086,'#f8dda1',6).rotation.x=(k-1)*.449
 }
 batch(q)
}

function windowGlass(){
 const pane=glassPane({color:'#91b8bd',roughness:.16,metalness:.37,transparent:true,opacity:.173,depthWrite:false})
 pane.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 sight=normalize(vViewPosition);
   float edge=pow(1.-max(.0,dot(normal,sight)),3.);
   vec3 reflected=inverseTransformDirection(reflect(-sight,normal),viewMatrix);
   float sky=smoothstep(-.056,.179,reflected.y);
   float shimmer=sky*pow(.5+.5*sin(reflected.x*12.+reflected.y*17.),9.);
   diffuseColor.a=.074+.349*edge+.097*sky;
   outgoingLight+=vec3(.096,.131,.159)*sky+vec3(.073,.081,.091)*shimmer;
   #include <opaque_fragment>
  `)
 }
 pane.customProgramCacheKey=()=>'bookshop-glazing'
 return pane
}
export function displayCase(bay,s,side){
 const wood=finish('clapboard',s.color),metal=finish('bronze',gold)
 const books=s.id==='books',alley=books?side<0:side>0
 for(const h of [.093,.719])clad(bay,s.depth+.018,.114,.212,0,h,-.044,finish('marble',h<.3?'#978777':'#e9dfd1'))
 const rear=books?'#674331':'#723624',y=1.905
 clad(bay,4.855,1.85,.04,0,y,-.205,finish('walnut',rear))
 for(const x of [-2.31,-.769,.769,2.31]){
  box(bay,.067,1.861,.361,x,y,-.008,wood)
  box(bay,.033,1.846,.019,x,y,.183,metal)
 }
 for(const h of [1.001,2.808]){
  box(bay,4.846,.104,.388,0,h,-.008,wood)
  box(bay,4.876,.026,.045,0,h,.186,metal)
 }
 for(const x of [-2.424,2.424]){
  box(bay,.149,1.952,.326,x,y,-.002,wood)
  box(bay,.194,.119,.38,x,1.076,-.003,metal)
 }
 box(bay,5.052,.079,.453,0,.917,-.004,finish('marble','#f4e1b9'))
 box(bay,4.969,.1,.39,0,2.896,.013,wood)
 for(const x of [-1.544,0,1.544]){
  box(bay,.456,.018,.115,x,2.735,.002,frosted()).castShadow=false
  glow(bay,x,2.704,.043,.749,.405,'#ffb963',.191)
 }
 for(const x of [-1.468,1.468])signLight(bay,x,3.799,.108)
 const details=group(bay)
 details.userData.near=quality?29:17
 if(!alley){
  const left=books?-1:1
  trailingVines(details,2.591*left,3.877,.188,-left*.922,1.717,books?177:102,books?'#d14060':'#dc683b')
  shopMedallion(bay,-2.466*left,books)
 }
 if(books)bookcase(details,alley)
 else bakery(details,alley)
 batch(details)
 const pane=mesh(bay,new T.PlaneGeometry(4.617,1.752),windowGlass(),0,y,.156,false)
 pane.renderOrder=1
 const [x,z]=localPoint(s,side*(s.width*.5+.232),-s.depth*.5)
 const angle=s.angle+side*PI/2
 const [u,v]=localPoint(s,side*(s.width*.5+.446),-s.depth*.5)
 fixedLamp(scene,u,1.46,v,1.238,1.879,{width:4.06,angle})
 fixedLamp(scene,x,2.431,z,4.23,4.486,{width:4.4,angle,cone:.51,front:true})
 fixedLamp(scene,x,3.626,z,2.875,2.327,{width:3.88,angle,cone:.79,front:true})
}
