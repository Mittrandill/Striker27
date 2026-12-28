import {T,PI,scene,group,box,cyl,beam,ell,mesh,floor,finish,batch,random,canvasMat,combineInterior,blob} from './engine.js'
import {clad,face,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {glassPane} from './surfaces.js'
import {GroundFlowers,Leaves,sage} from './foliage.js'
import {furniture} from './props.js'
import {frosted,dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {fruitSeal} from './sun-bottle.js'
import {trailingVines} from './trailing-vines.js'
import {curtains,washingLine} from './domestic-linen.js'
import {pantry,familyDetails} from './farm-rooms.js'
import {catalog} from './data.js'

const ox=443,oz=-109,half=7.8,depth=4.8,height=3.68
const oak='#674631',milk='#f7e3bc',teal='#346358',iron='#2e3838',brass='#c39753'
const sides=[-1,1]
const inside=(x,z)=>Math.abs(x-ox)<half&&Math.abs(z-oz)<depth

// The same wall fragments define both the aperture and the collision
// footprint. The camera can follow a visitor through the open double doors.
function facade(p,wall,x,z,yaw,span,windows,entrance,materials){
 const {stucco,stone,glass}=materials
 const q=group(p,x,0,z)
 q.rotation.y=yaw
 const block=(u,length)=>{
  if(x)wall(x,z-Math.sign(x)*u,.29,length)
  else wall(u,z,length,.29)
 }
 const solid=(lo,hi,top=height)=>{
  const u=(lo+hi)/2,len=hi-lo
  clad(q,len,.61,.32,u,.305,0,stone)
  clad(q,len,top-.61,.29,u,(top+.61)/2,0,stucco)
  box(q,len,.078,.366,u,.611,0,milk)
  clad(q,len,.729,.044,u,.377,-.178,finish('clapboard','#879d83'),true)
  box(q,len,.082,.055,u,.777,-.186,milk)
  box(q,len,.034,.062,u,.721,-.188,teal)
  box(q,len,.109,.064,u,.066,-.188,oak)
  block(u,len)
 }
 const cuts=entrance?[...windows,0].sort((a,b)=>a-b):windows
 let edge=-span
 for(const u of cuts){
  const door=entrance&&u===0,r=door?1.04:.755,top=door?2.74:2.48
  solid(edge,u-r)
  edge=u+r
  clad(q,2*r,height-top,.29,u,(height+top)*.5,0,stucco)
  if(door)continue
  solid(u-r,u+r,.89)
  const window=group(q,u,1.685,0)
  box(window,1.46,1.53,.024,0,0,0,glass).castShadow=false
  curtains(window,u+z)
  const wx=ox+x+Math.cos(yaw)*u,wz=oz+z-Math.sin(yaw)*u
  fixedLamp(scene,wx,1.817,wz,entrance?2.28:1.72,4.067,{width:1.13,angle:yaw})
  for(const s of sides){
   box(window,.076,1.65,.335,s*.719,0,0,milk)
   box(window,1.645,.101,.357,0,s*.762,0,milk)
   box(window,.028,1.43,.066,.351*s,0,0,milk)
   if(!entrance)continue
   const a=s*.974
   box(window,.36,1.62,.078,a,0,.195,teal)
   for(const k of [-1,0,1])box(window,.093,1.49,.034,a+k*.109,0,.244,'#427769')
   for(const k of sides){
    box(window,.365,.102,.045,a,k*.522,.267,teal)
    box(window,.195,.037,.038,a-s*.112,k*.522,.297,iron)
   }
  }
  box(window,.056,1.51,.116,0,0,0,milk)
  for(const y of [-.254,.254])box(window,1.463,.037,.077,0,y,0,milk)
  box(window,1.771,.105,.393,0,-.845,.102,oak)
  box(window,1.764,.084,.252,0,.834,.075,oak)
 }
 solid(edge,span)
}

function entrance(p,wall,tiles){
 // The door leaves are parked on the rail under a projecting tiled gable.
 box(p,4.82,.067,.082,0,2.845,5.11,iron)
 box(p,2.24,.118,.411,0,2.715,4.8,oak)
 floor(p,5.16,3.04,0,.009,6.23,finish('stone','#eacda2',2,1))
 floor(p,1.71,.77,0,.013,5.42,finish('weave','#b57c44',2,1))
 for(const s of sides){
  const x=s*1.596
  box(p,.095,2.703,.401,s*1.034,1.351,4.8,oak)
  box(p,1.039,2.615,.106,x,1.345,5.044,teal)
  for(let j=-2;j<=2;j++)box(p,.184,2.47,.043,x+.195*j,1.347,5.102,'#3d7464')
  for(const k of sides){
   box(p,.976,.097,.06,x,1.347+.962*k,5.144,teal)
   box(p,.062,.389,.056,x+.333*k,2.681,5.145,iron)
   cyl(p,.066,.066,.033,x+.333*k,2.835,5.193,brass,10).rotation.x=PI/2
  }
  box(p,.063,.331,.064,x-.36*s,1.153,5.183,brass)
  const post=s*2.33,z=7.51
  wall(post,z,.42,.42)
  box(p,.194,2.89,.194,post,1.456,z,oak)
  clad(p,.401,.562,.408,post,.281,z,finish('masonry','#dbc4a4'))
  box(p,.44,.091,.44,post,.601,z,milk)
  beam(p,[post,2.17,z],[post-s*.613,2.849,z],.086,oak,6)
  beam(p,[post,2.17,z],[post,2.849,z-.68],.086,oak,6)
  box(p,.194,.211,2.76,post,2.825,6.213,oak)
  const edge=2.712*s,rise=1.438,slope=Math.hypot(edge,rise)
  // Roof tiles run downwards from the ridge. A thinner lining forms
  // the soffit under the open timber truss.
  const cap=group(p,0,2.99,5.593)
  cap.rotation.y=s*PI/2
  face(cap,[[-2.36,0,2.712],[2.36,0,2.712],[2.36,rise,0],[-2.36,rise,0]],
   [0,0,4.72,0,4.72,slope,0,slope],tiles)
  box(p,slope,.105,4.72,edge*.5,3.639,5.593,oak).rotation.z=-s*Math.atan2(rise,2.712)
  box(p,slope+.042,.152,.109,edge*.5,3.68,7.956,milk).rotation.z=-s*Math.atan2(rise,2.712)
  beam(p,[s*1.58,2.93,z],[0,4.19,z],.078,oak)
 }
 box(p,5.33,.183,.219,0,2.845,7.51,oak)
 box(p,.166,1.32,.183,0,3.57,7.51,oak)
 beam(p,[0,4.42,3.33],[0,4.42,8.06],.086,'#a74e31')
 dropLantern(p,0,2.373,6.32,1.143)
 beam(p,[0,2.683,6.32],[0,4.315,6.32],.021,iron)
 fixedLamp(scene,ox,2.363,oz+6.32,6.721,7.222,{cone:.537})
 const badge=canvasMat(288,288,g=>fruitSeal(g,144,144,145),false)
 cyl(p,.361,.361,.081,0,3.491,7.659,teal,40).rotation.x=PI/2
 mesh(p,new T.CircleGeometry(.292,40),badge,0,3.491,7.704,false)
 mesh(p,new T.TorusGeometry(.341,.019,5,36),finish('bronze',brass),0,3.491,7.703)
 for(const s of sides){
  box(p,.232,.043,.233,2.33*s,.713,7.51,brass)
  box(p,.232,.085,.233,2.33*s,2.59,7.51,iron)
  for(const x of [1.012,2.334]){
   for(const y of [2.853,2.925])ell(p,.025,.024,.016,s*x,y,7.623,brass,6)
  }
 }
}

function planting(p,wall){
 const leaves=new Leaves(),petals=new GroundFlowers()
 for(const s of sides){
  const u=s*5.18
  wall(u,5.56,5.18,.932,false)
  clad(p,5.18,.28,.932,u,.14,5.56,finish('masonry','#e0c296'))
  box(p,5.03,.033,.813,u,.289,5.56,'#523626')
  for(let i=0;i<21;i++){
   const x=u+(i-10)*.233,z=5.56+.19*Math.sin(i*4)
   const h=.27+.386*random(i+u)
   leaves.bush(x,.271,z,.272,h,22,i+u,sage)
   const tint=['#db5556','#fff6da','#f0b034'][Math.floor(i/4)%3]
   for(let j=0;j<5;j++)petals.add(x+.124*Math.sin(j*2.4),.267+h+.047*Math.cos(j),z+.107*Math.cos(j*2.4),.078,tint,.49)
  }
  const x=s*1.84
  wall(x,7.64,.52,.52,false)
  blob(p,x,.023,7.64,.978,.928,.713)
  cyl(p,.291,.194,.536,x,.266,7.64,'#b65e3f',24)
  for(const [h,r] of [[.038,.207],[.409,.278]]){
   cyl(p,r,r-.008,.037,x,h,7.64,teal,24)
   cyl(p,r+.004,r,.011,x,h+.024,7.64,milk,24)
  }
  trailingVines(p,s*2.419,2.904,7.741,-s*1.413,.643,s*44,s<0?'#c84339':'#ef7a69')
  trailingVines(p,s*7.34,3.467,5.257,-s*3.917,.812,s*33,s<0?'#f0d889':'#e26048')
  cyl(p,.31,.31,.078,x,.515,7.64,'#d78652')
  leaves.bush(x,.48,7.64,.38,.65,64,x)
  petals.cluster(x,1.035,7.64,.259,.211,.245,43,s===1?'#ffdaac':'#e94466')
 }
 leaves.finish(p);petals.draw(p)
}

function harvest(p,x,z,grapes){
 const wood=finish('timber','#b7804a')
 box(p,.74,.053,.491,x,.047,z,wood)
 for(const s of sides){
  box(p,.042,.31,.486,x+s*.351,.173,z,wood)
  for(const y of [.12,.251])box(p,.742,.104,.026,x,y,z+s*.253,wood)
 }
 for(let j=0;j<5;j++)for(let k=0;k<3;k++){
  const u=x+(j-2)*.126,v=z+(k-1)*.141,h=.262+.05*random(j+k)
  if(grapes)for(let a=0;a<7;a++)
   ell(p,.036,.041,.035,u+.042*Math.cos(a*2.4),h+.071-a*.015,v+.043*Math.sin(a*2.4),'#54324d',6)
  else{
   ell(p,.071,.064,.073,u,h,v,j%2?'#e9532e':'#b73322',7)
   ell(p,.021,.011,.029,u,h+.063,v,teal,6)
  }
 }
}

function yard(p,wall){
 planting(p,wall)
 for(const s of sides){
  const x=s*1.816
  harvest(p,x,6.53,s<0)
  wall(x,6.53,.76,.528,false)
 }
 const dry=washingLine(p,wall)
 batch(p)
 return dry
}

function table(p,x,z){
 const q=group(p,x,0,z)
 const wood=finish('timber','#a06a3a')
 box(q,2.233,.082,1.039,0,.763,0,wood)
 for(const a of sides)for(const s of sides){
  box(q,.089,.74,.088,a*.96,.37,s*.405,oak)
  const u=a*.648,v=s*.846
  box(q,.482,.075,.484,u,.464,v,wood)
  for(const k of sides){
   box(q,.042,.441,.043,u+k*.19,.223,v-s*.184,oak)
   box(q,.042,.931,.043,u+k*.19,.468,v+s*.19,oak)
  }
  for(const h of [.72,.87])box(q,.44,.093,.047,u,h,v+s*.19,wood)
 }
 beam(q,[0,2.365,0],[0,height,0],.016,iron)
 cyl(q,.093,.325,.23,0,2.309,0,brass,18)
 cyl(q,.251,.251,.018,0,2.186,0,frosted(),24)
 ell(q,.099,.072,.099,0,2.177,0,frosted(),14)
 fixedLamp(scene,ox+x,2.11,oz+z,3.53,4.292,{cone:.767})
}

function rooms(p,wall,c,room){
 const layout=[
  ['pantry',-4.7,-4.27,0,3],['fridge',-6.39,-4.15,0,0],['book',-2.38,-4.34,0,2],
  ['sofa',7,2.108,3,3],['carpet',5.079,2.073,0,5],['table',5.083,2.176,1,2],
  ['chair',4.16,.197,0,2],['light',6.88,.078,0,2],
  ['bed',5.59,-3.16,0,4],['carpet',-4.68,0,0,4],['plant',-7.05,3.93,0,0]
 ]
 for(const row of layout){
  const [id,x,z,rot]=row,[,a,b]=catalog[id]
  if(id!=='carpet')wall(x,z,rot%2?b:a,rot%2?a:b,['fridge','book','plant'].includes(id))
  const piece=furniture(p,row,c)
  if(id==='bed')Object.assign(room,{id:'farmBed',bed:piece,row:[id,ox+x,oz+z,rot],x:ox+x-1.54,z:oz+z})
 }
 const q=group(p)
 table(q,-4.68,0)
 wall(-4.68,0,2.27,2.208,false)
 for(let j=-3;j<=3;j++)box(q,.145,.153,9.348,j*2.16,3.377,0,oak)
 for(const x of [-4.68,.25,5.167]){
  const z=1.928
  cyl(q,.216,.242,.079,x,3.347,z,oak,24)
  cyl(q,.237,.24,.042,x,3.294,z,brass,24)
  ell(q,.195,.147,.195,x,3.272,z,frosted(),16)
  fixedLamp(scene,ox+x,3.067,oz+z,6.69,6.47,{cone:.76,clip:[435.3,450.7,-113.8,-104.2]})
 }
 fixedLamp(scene,448.31,2.782,-112.368,4.273,4.07,{cone:.561,clip:[446.24,450.7,-113.8,-109.57]})
 pantry(q)
 wall(-7.31,-.143,.592,2.25)
 flattenShell(q);batch(q);combineInterior(q)
 return familyDetails(p)
}

export function farmhouse(w,parent){
 const root=group(parent,ox,0,oz),shell=group(root),garden=group(root),interior=group(root)
 const wall=(x,z,width,d,tall=true)=>w.wall(ox+x,oz+z,width,d,tall)
 const materials={
  stucco:finish('limewash','#f5d9a6'),stone:finish('masonry','#e0c296'),
  glass:glassPane({color:'#94bcbf',transparent:true,opacity:.29,roughness:.23,depthWrite:false}),
  roof:finish('tiles','#ffc3a3'),pane:finish('polished','#344754')
 }
 facade(shell,wall,0,depth,0,half,[-6.086,-3.599,3.599,6.086],true,materials)
 facade(shell,wall,0,-depth,PI,half,[-.55],false,materials)
 for(const s of sides)facade(shell,wall,s*half,0,s*PI/2,depth+.145,[-2.48,2.48],false,materials)
 // A separate sleeping room opens towards the centre of the house.
 for(const [x,z,width,d] of [[5.434,-.578,4.45,.152],[3.21,-3.735,.152,1.85],[3.21,-.862,.152,.72]]){
  clad(shell,width,3.471,d,x,1.736,z,materials.stucco)
  wall(x,z,width,d)
 }
 box(shell,.184,.881,1.6,3.21,3.033,-2.013,oak)
 pitchedRoof(shell,materials,15.91,9.903,height,0,materials.stucco)
 entrance(shell,wall,materials.roof)
 floor(shell,15.52,9.544,0,.006,0,finish('floor','#edcfae',7,4))
 flattenShell(shell);batch(shell);combineInterior(shell)
 const dry=yard(garden,wall)
 const room={},details=rooms(interior,wall,w.c,room)
 if(w.farmStay)w.hotSpot(room.x,room.z,room.id,'Odanda uyu',1.22)
 return {inside,room,update(c){
  const d=(c.x-ox)**2+(c.z-oz)**2
  root.visible=d<170**2
  garden.visible=d<53**2
  interior.visible=d<36**2
  details.visible=d<19**2
  if(d<32**2)dry()
 }}
}
