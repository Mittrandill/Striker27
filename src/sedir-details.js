import {T,PI,group,scene,box,cyl,beam,mesh,blob,poster,canvasMat,finish,quality,random,sin} from './engine.js'
import {clad} from './house-fabric.js'
import {Leaves,sage,GroundFlowers} from './foliage.js'
import {frosted,dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {lathe} from './meals.js'

const dark=()=>finish('enamel','#253331'),gold=()=>finish('bronze','#d8a453')
const slate=['#233e43','#375549','#384956'],coral=['#d45350','#d43f6d','#ee9d45']
function light(lot,x,y,z,power,range,options){
 fixedLamp(scene,lot.u+x*lot.b,y,lot.v+z*lot.b,power,range,options)
}

export function gateLight(f,lot,x,z){
 const iron=dark(),bead=gold()
 for(const [w,h,y,m] of [[.263,.046,1.19,iron],[.226,.023,1.222,bead],[.212,.215,1.331,frosted()],
   [.231,.034,1.445,iron],[.265,.026,1.474,iron],[.19,.016,1.493,bead]]){
  const item=box(f,w,h,w,x,y,z,m)
  if(y===1.331)item.castShadow=false
 }
 for(const a of [-1,1])for(const b of [-1,1])box(f,.023,.223,.023,x+.106*a,1.333,z+.106*b,iron)
 light(lot,x,1.377,z,lot.villa?1.269:.973,4.604)
}
export function doorstep({fine:f,shell:p,lot}){
 const {style,b,len,villa}=lot
 const ink=finish('enamel',slate[style%3]),brass=gold(),z=len+.052
 const id=2+style*2+(b>0?1:0)
 const plaque=canvasMat(384,299,(c,w,h)=>{
  c.fillStyle=slate[style%3];c.fillRect(0,0,w,h)
  c.strokeStyle='#d4a658';c.lineWidth=7
  c.strokeRect(8,8,w-16,h-16)
  c.textAlign='center';c.fillStyle='#fef6e3'
  c.font='bold 194px Georgia';c.fillText(id,192,190)
  c.fillStyle='#f2c26e';c.font='bold 39px Arial'
  c.fillText(villa?'C E D A R':'T E R R A',192,255,315)
 },false)
 box(f,.359,.282,.047,-1.18,.868,z,brass,.012)
 poster(f,.344,.268,-1.18,.868,z+.024,plaque)
 box(f,.147,.219,.034,1.18,.886,z,ink,.011)
 box(f,.138,.073,.039,1.18,.939,z+.014,brass)
 cyl(f,.037,.037,.023,1.18,.848,z+.025,brass,10).rotation.x=PI/2
 cyl(f,.029,.029,.028,1.18,.848,z+.024,ink,10).rotation.x=PI/2
 // Rebated oak door with a stepped threshold, letter slot and cast bell.
 for(const side of [-1,1]){
  box(p,.029,2.467,.073,side*.591,1.382,.153,brass)
  box(p,.182,.043,.245,side*.673,.259,.133,ink)
  box(f,.17,.084,.191,side*.673,2.553,.121,brass)
 }
 for(let j=-3;j<=3;j++)box(f,.016,2.22,.02,j*.159,1.414,.162,'#613720')
 box(f,.351,.078,.051,0,1.116,.18,brass,.008)
 box(f,.303,.036,.008,0,1.117,.208,ink)
 box(f,.36,.037,.079,0,1.154,.191,brass,.006).rotation.x=.347
 box(f,.079,.454,.038,.471,1.24,.177,ink)
 for(const y of [1.092,1.426])cyl(f,.017,.021,.119,.471,y,.227,brass,8).rotation.x=PI/2
 cyl(f,.021,.021,.433,.471,1.259,.277,brass,10)
 for(const x of [0,-.941,.941]){
  if(!x||villa){
   const y=villa?2.944:2.657
   cyl(f,.097,.097,.051,x,y,.728,ink,14)
   cyl(f,.071,.067,.014,x,y-.031,.728,frosted(),14).castShadow=false
   light(lot,x,y-.105,.78,x?1.991:3.416,4.218,{cone:.849})
  }
 }
 const rug=finish('weave',style%2?'#915038':'#77593d',1.31,.714)
 box(f,1.097,.026,.551,0,.201,.456,rug)
 for(const x of [-.483,.483])box(f,.023,.01,.547,x,.211,.456,ink)
 for(const v of [.198,.709])box(f,.983,.009,.019,0,.212,v,ink)
 blob(f,0,.065,1.026,2.984,.814,.612)
 if(!villa)return
 for(const sign of [-1,1]){
  // Spill from the warm rooms reaches the balcony and deck below.
  const large=sign!==(style%2?-1:1),u=sign*(large?3.16:2.26)
  if(litRoom(style,large,0))light(lot,u,1.76,.526,3.451,5.164,{width:2.061,angle:lot.angle,front:true})
  if(litRoom(style,large,1))light(lot,u,4.718,-.112,3.321,5.72,{width:1.864,angle:lot.angle,front:true})
  const post=sign*(large?5.195:3.512)
  for(const y of [.114,2.91])box(f,.291,.183,.291,post,y,1.26,ink)
  for(const y of [.201,2.82])box(f,.302,.022,.302,post,y,1.26,brass)
 }
}
export function litRoom(style,wide,level){
 const top=[2,1,1,2,0,2],below=[1,2,0,1,2,0]
 return (level?top:below)[style]===(wide?2:1)
}

export function pathLight(f,lot,x,z){
 const ink=dark()
 cyl(f,.053,.066,.24,x,.127,z,ink,7)
 cyl(f,.056,.043,.063,x,.276,z,frosted(),7).castShadow=false
 cyl(f,.061,.072,.022,x,.315,z,gold(),7)
 cyl(f,.043,.062,.032,x,.34,z,ink,7)
 light(lot,x,.52,z,.496,2.53,{cone:.758})
}

// A short runner hangs over both ends. A set of cups and flowers belongs
// to the same close-range group as the fittings of the terrace.
function table(f,wood,style,flowers,leaves){
 const oak=finish('walnut','#e0b993'),ivory='#fff2d9',iron=dark()
 const stripe=slate[style%3],cloth=finish('weave',ivory),thread=finish('weave',stripe)
 const x=-4.43,z=3.39
 for(let j=-3;j<=3;j++)
  box(f,2.76,.078,.159,x,.82,z+.17*j,j%2?wood:oak)
 for(const side of [-1,1]){
  box(f,2.541,.102,.066,x,.744,z+.473*side,wood)
  box(f,.061,.102,.998,x+1.192*side,.744,z,wood)
  for(const u of [-1.191,1.191]){
   box(f,.103,.67,.101,x+u,.397,z+.44*side,iron)
   box(f,.118,.055,.117,x+u,.111,z+.44*side,gold())
  }
  const v=z+side*.599
  box(f,.531,.304,.012,x,.717,v,cloth)
  for(const r of [-.223,.223]){
   box(f,.022,.302,.017,x+r,.717,v,thread)
   box(f,.022,.01,1.192,x+r,.869,z,thread)
  }
  for(const j of [-1,1]){
   const u=x+.882*j,w=z+.984*side
   // Curved open backs are tilted away from the central table.
   for(const a of [-1,1]){
    for(const b of [-1,1])beam(f,[u+a*.282,.066,w+b*.257],[u+a*.257,.48,w+b*.212],.033,wood,7)
    beam(f,[u+a*.257,.463,w+side*.216],[u+a*.266,1.078,w+side*.308],.033,wood,7)
    box(f,.031,.069,.453,u+a*.256,.393,w,wood)
   }
   box(f,.596,.058,.537,u,.447,w,wood)
   box(f,.563,.082,.516,u,.508,w,cloth,.031)
   for(let i=0;i<3;i++)box(f,.516,.092,.034,u,.744+.122*i,w+side*(.256+.018*i),i===2?oak:wood).rotation.x=side*.146
  }
 }
 box(f,.531,.008,1.205,x,.863,z,cloth)
 const vase=group(f,x,.867,z),glaze=finish('enamel',stripe)
 lathe(vase,[[.078,0],[.123,.057],[.137,.134],[.119,.19],[.062,.234],[.051,.299],[.064,.305],[.062,.321],[.045,.321],[.044,.285]],glaze,16)
 cyl(vase,.135,.136,.014,0,.144,0,gold(),16)
 for(let j=-2;j<=2;j++){
  const y=1.328+.074*random(j+style)
  beam(f,[x,1.145,z],[x+.069*j,y,z+.093*sin(j*4.4)],.005,'#3a6129',5)
  flowers.cluster(x+.069*j,y,z+.093*sin(j*4.4),.053,.043,.061,7,j%2?ivory:coral[style%3])
 }
 leaves.bush(x,1.167,z,.165,.211,22,style+2,sage)
 const ceramic=finish('ceramic',ivory)
 for(const a of [-1,1]){
  const cup=group(f,x+.82*a,.859,z+.302*a)
  lathe(cup,[[0,0],[.084,0],[.102,.012],[.102,.021],[.078,.011],[.031,.011],[.039,.018],[.051,.057],[.055,.121],[.048,.121],[.045,.102],[0,.096]],ceramic,16)
  mesh(cup,new T.TorusGeometry(.031,.007,5,14),ceramic,a*.058,.077,0)
  cyl(cup,.048,.046,.022,0,.091,0,'#4e2818',14)
  cyl(cup,.054,.054,.007,0,.103,0,glaze,14)
 }
 blob(f,x,.072,z,4.74,3.71,.723)
}

export function patio({shell:p,fine:f,lot,wood}){
 const {style}=lot
 const base=-4.48,ink=dark(),brass=gold()
 const leaves=new Leaves(),petals=new GroundFlowers()
 const stone=finish('marble','#e2c8a6')
 clad(p,5.474,.087,4.654,base,.009,3.521,stone)
 for(let j=0;j<22;j++){
  const plank=finish('driftwood',j%3?'#c59365':'#a87c59')
  clad(p,5.38,.027,.201,base,.055,1.346+j*.207,plank)
 }
 for(const a of [-1,1]){
  const x=base+a*2.29
  for(const b of [-1,1]){
   const z=3.515+b*1.975
   box(p,.149,2.786,.149,x,1.41,z,wood)
   box(p,.262,.157,.265,x,.145,z,stone)
   box(f,.187,.173,.184,x,.283,z,ink)
   for(const y of [.361,2.716])box(f,.199,.037,.197,x,y,z,brass)
   for(const y of [2.687,2.766])box(f,.236,.049,.239,x,y,z,wood)
   beam(f,[x,2.222,z],[x-.587*a,2.824,z],.055,wood,6)
   beam(f,[x,2.222,z],[x,2.824,z-.589*b],.055,wood,6)
   blob(f,x,.073,z,.863,.754,.798)
  }
  box(p,.156,.165,4.322,x,2.862,3.516,wood)
  box(p,5.157,.192,.195,base,2.866,3.515+a*1.975,wood)
  const u=base+a*1.011
  beam(f,[u,2.743,3.446],[u,2.944,3.446],.016,ink)
  dropLantern(f,u,2.452,3.446,1.011)
  light(lot,u,2.425,3.446,5.491,6.3,{cone:.438})
 }
 for(let j=0;j<14;j++){
  const x=base+(j-6.5)*.382
  box(p,.139,.146,4.45,x,3.002,3.52,wood)
  for(const z of [1.32,5.724])box(f,.143,.073,.086,x,2.96,z,brass)
 }
 box(p,2.578,.105,.113,base,2.914,3.446,wood)
 // Flowering vine on the outside beam. Sparse openings keep the slat
 // shadows readable on the boards and chairs below.
 for(let j=0;j<21;j++){
  const x=base+(j-10)*.239,z=5.602+.102*sin(j*.739+style)
  const y=2.831+.125*sin(j*.856+style)
  leaves.bush(x,y,z,.352,.372,quality?23:15,j+style*3,j%4?undefined:sage)
  if(j%3)petals.cluster(x,y+.136,z+.224,.197,.173,.145,10,coral[style%3])
  if(j%4===1)for(let a=1;a<5;a++){
   const u=x+.09*sin(j*4+a*1.64),v=y-.118*a
   leaves.bush(u,v,z+.107,.143,.209,10,a+j)
   petals.cluster(u,v+.062,z+.174,.102,.099,.11,3,a===4?'#ffe2c4':coral[style%3])
  }
 }
 const planter=finish('enamel',slate[style%3])
 for(const side of [-1,1]){
  const x=side*(side===(style%2?-1:1)?2.113:3.31)
  box(f,1.538,.269,.308,x,3.966,1.648,planter)
  box(f,1.568,.048,.336,x,4.102,1.648,brass)
  for(const a of [-1,1])box(f,.043,.374,.357,x+a*.563,3.934,1.616,ink)
  for(let j=-3;j<=3;j++){
   const u=x+j*.209,h=.257+.084*sin(j+style)
   leaves.bush(u,4.086,1.673,.211,h,24,style+j+81,sage)
   petals.cluster(u,4.062+h,1.73,.164,.103,.154,9,j%3?coral[(style+1)%3]:'#ffffe4')
  }
 }
 table(f,wood,style,petals,leaves)
 leaves.finish(f)
 petals.draw(f)
}
