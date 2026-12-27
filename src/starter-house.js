import {T,PI,scene,group,mesh,box,cyl,ell,beam,flat,finish,floor,poster,label,batch,random,quality,sin,cos,canvasMat} from './engine.js'
import {gardenFence,gardenDetails} from './cottage-yard.js'
import {cottageDoor,entrance} from './cottage-entry.js'
import {doorCut} from './home-door.js'
import {studioPrint} from './story-print.js'
import {dryingLine} from './drying-line.js'
import {wallGarden} from './wall-garden.js'
import {curtains} from './window-linen.js'
import {stationView} from './railway.js'
import {fixedLamp} from './street-lights.js'
import {frosted,dropLantern} from './lamp-fittings.js'
import {glassPane} from './surfaces.js'
import {glazing} from './room-windows.js'
import {ceilingLamp} from './interior-fixtures.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {tree,shrub} from './foliage.js'
import {colors,clubs} from './data.js'
import {starterLot,studio} from './starter-layout.js'

export const isStarterLot=lot=>lot===starterLot
const timber='#674631',iron='#2e3838',teal='#336760',linen='#eed7ad',brass='#b48d4f'

// A feathered portion of the scanned wall. The original surface shows
// through the edges of the patch, so repainting also tints the old lime.
function flaked(p,x,y,z,w,h,tint,variant){
 const coat=finish('chipped',tint),m=coat.clone()
 m.onBeforeCompile=coat.onBeforeCompile
 m.customProgramCacheKey=coat.customProgramCacheKey
 m.vertexColors=true;m.transparent=true;m.depthWrite=false
 const g=new T.PlaneGeometry(w,h,28,24),{uv}=g.attributes
 const tinting=new T.BufferAttribute(new Float32Array(4*uv.count),4)
 for(let i=0;i<uv.count;i++){
  const u=uv.getX(i),v=uv.getY(i)
  const r=Math.hypot(u-.5,v-.5)+.041*random(i+317)
  tinting.setXYZW(i,1,1,1,.933*(1-T.MathUtils.smoothstep(r,.315,.504)))
  if(variant)uv.setXY(i,.814+.446*u,.094+.361*v)
  else uv.setXY(i,.046+.598*u,.389+.474*v)
 }
 g.setAttribute('color',tinting)
 mesh(p,g,m,x,y,z+.003,false)
}
function sash(p,m,x,lit,style){
 box(p,1.409,1.641,.104,x,1.668,.059,timber)
 m.windows(p,x,1.668,.126,1.242,1.487,lit,style)
 box(p,1.629,.088,.346,x,.841,.14,linen)
 box(p,.056,1.573,.061,x,1.668,.139,linen)
 for(const y of [1.384,1.928])box(p,1.264,.045,.061,x,y,.139,linen)
}
// The front faces the pedestrian street. Keep the original fence line,
// sight-blocking façade, approach and central gate from the parcel.
export function starterHouse(t,lot){
 const {u,v,w,d,h,frontage,len}=lot,m=t.materials,world=t.world
 const q=group(t.root,u,0,v),p=group(q),near=group(q)
 const wall=(x,z,a,b,tall=true)=>world.wall(u+x,v+z,a,b,tall)
 const stucco=finish('limewash','#d8b884'),stone=finish('masonry','#c6baa0')
 if(world.c.starter){
  doorCut(p,w,h,d,h/2,-d*.5,stucco,.554,2.376)
  doorCut(p,w+.06,.418,d+.06,.196,-d*.5,stone,.554,2.376)
 }else{
  clad(p,w,h,d,0,h/2,-d*.5,stucco)
  clad(p,w+.06,.418,d+.06,0,.196,-d*.5,stone)
 }
 pitchedRoof(group(p,0,0,-d/2),m,w,d,h,4,stucco)
 wall(0,-d*.5,w,d)
 entrance(p,world,u,v)
 if(world.c.starter)world.hotSpot(u,v+.54,'enter','Terra Sokak 3 · Evine gir',1.52)
 const back=group(p,0,0,-d)
 back.rotation.y=PI
 for(const s of [-1,1]){
  const x=s*2.072
  sash(p,m,x,s===1,s===1?1:2)
  const side=group(p,s*w*.5,0,-d*.5)
  side.rotation.y=s*PI/2
  for(const dx of [-1.734,1.734])sash(side,m,dx,false)
  for(const a of [-1,1]){
   const shutter=group(near,x+a*.901,1.675,.076)
   if(s===-1&&a===1)shutter.rotation.z=.084
   box(shutter,.355,1.59,.068,0,0,0,finish('clapboard',teal))
   for(let j=-6;j<=6;j++)box(shutter,.342,.061,.048,0,j*.119,.046,j%4?teal:'#487971').rotation.x=-.4
   for(const y of [-.581,.581])box(shutter,.372,.056,.022,0,y,.086,iron)
  }
 }
 flaked(near,-1.509,.594,0,1.501,.429,'#d8b884',0)
 flaked(near,2.895,2.714,0,.633,.817,'#d8b884',1)
 flaked(near,1.024,1.006,0,.446,.598,'#d8b884',1)
 const e=len-.16,half=frontage*.5-.18,span=half-1.168
 floor(p,frontage-.3,len,0,-.013,len*.5,finish('lawn','#bcc08d',3,2))
 gardenFence(p,near,lot,wall)
 for(const s of [-1,1]){
  const x=s*(half-span*.5)
  for(let i=0;i<5;i++)shrub(q,x+(i-2)*.463,0,e-.512,.441,.52+.397*random(i),38,i+7,true)
 }
 tree(q,-2.801,3.519,.737,'lemon')
 wall(-2.801,3.519,.452,.458)
 const updateShirt=dryingLine(q,world.c),updateFlowers=gardenDetails(q,near,back,t,lot,wall)
 t.updateYard=climate=>{updateShirt(climate);updateFlowers(climate)}
 wall(2.636,3.08,2.55,.147,false)
 flattenShell(p);flattenShell(near);batch(p);batch(near)
 near.userData.near=quality?28:19
 t.blocks.push({q,x:u,z:v+3,range:quality?62:52})
}

// Keep the complete railway behind the window. Its local origin is the
// centre of this plot, while the station remains in town coordinates.
function stationGarden(p,world){
 const x=-starterLot.u,z=-(starterLot.v-starterLot.d*.5)
 const root=group(p,x,0,z)
 const pane=glassPane({color:'#344854',roughness:.18,metalness:.49,envMapIntensity:1.84})
 const materials={roof:finish('tiles','#ffbea8'),oldTile:finish('tiles','#e6bc9e'),pane,windows:glazing()}
 const trains=stationView({root,materials}),blooms=wallGarden(p,-5.293)
 world.stationView=(date,v)=>{
  trains(date)
  blooms.visible=v.cold<.5
 }
 floor(p,54,13.2,0,-.042,-7.88,finish('lawn','#cfd397',12,3.25))
 floor(p,54,6.842,0,-.023,-10.841,finish('plaza','#d9bdad',16,2.1))
 clad(p,24,.684,.172,0,.324,-5.293,finish('masonry','#b7aa96'))
 for(let j=-7;j<=7;j++)shrub(p,j*.846,-.045,-6.024,.531,.83+.26*random(j),32,j,true)
 tree(p,-4.408,-6.368,.689,'lemon')
 tree(p,4.97,-11.349,1.083,'olive')
 const brick=finish('brick','#e2be98')
 for(const s of [-1,1]){
  const u=x+20.573*s
  clad(p,19.57,4.277,6,u,2.125,z-125.022,brick)
  box(p,20.15,.133,6.327,u,4.299,z-125.022,teal)
  box(p,20.15,.211,4.191,u,4.724,z-123.471,materials.oldTile).rotation.x=.28
  for(let j=-3;j<=3;j++){
   const a=u+j*2.596
   box(p,2.293,2.804,.136,a,1.671,z-121.973,linen)
   materials.windows(p,a,1.651,z-121.89,2.052,2.517,j%2===0,2)
   for(const k of [-1,1])box(p,.088,2.675,.084,a+k*.374,1.648,z-121.845,teal)
   box(p,2.191,.102,.086,a,2.24,z-121.842,teal)
   box(p,2.289,.075,.937,a,3.167,z-121.526,j%2?teal:'#974d2b').rotation.x=.247
   box(p,2.289,.177,.063,a,2.976,z-121.079,j%2?teal:'#974d2b')
  }
  tree(p,x+s*13.74,z-123.29,1.127,'cypress')
  const lx=x+s*5.78
  fixedLamp(scene,lx,3.151,z-121.247,6.743,5.31,{width:4.365,cone:.877})
 }
 for(let i=-5;i<=5;i++){
  const u=x+i*4.937
  const h=7.64+3.396*random(837+i)
  box(p,5,h,7,u,h/2-1.08,-39.632,finish('limewash',i%2?'#cbba96':'#dfa683'))
  box(p,5.16,.419,7.35,u,h-1.057,-39.625,materials.oldTile)
  for(const a of [-1,0,1])for(let k=0;k<3;k++){
   box(p,.811,1.487,.123,u+1.36*a,h-2.621-2.667*k,-36.116,k===1&&a===0?frosted():pane)
  }
 }
 fixedLamp(scene,x,3.567,z-123.156,7.17,6.416,{cone:.77})
 for(let i=-2;i<=2;i++){
  const a=.786+i*5.357
  const column=finish('enamel',teal)
  cyl(p,.036,.075,2.697,a,1.294,-7.332,column,12)
  cyl(p,.085,.137,.372,a,.181,-7.332,column,10)
  beam(p,[a,2.654,-7.332],[a+.46,2.739,-7.332],.032,column)
  dropLantern(p,a+.46,2.501,-7.332,.868)
  fixedLamp(scene,a+.46,2.377,-7.332,5.814,5.264,{cone:.728})
 }
}
function pennant(p,c,x,z){
 const [name,,shirt,trim]=clubs[c.club]
 const badge=canvasMat(384,512,(q,w,h)=>{
  q.beginPath()
  q.moveTo(0,0);q.lineTo(w,0);q.lineTo(w,408);q.lineTo(w/2,h);q.lineTo(0,408);q.closePath()
  q.clip()
  q.fillStyle=shirt;q.fillRect(0,0,w,h)
  q.strokeStyle=trim;q.lineWidth=16;q.stroke()
  q.fillStyle=trim;q.textAlign='center'
  q.font='bold 40px Arial';q.fillText(name.toLocaleUpperCase('tr-TR'),w/2,78,w-37)
  q.font='bold 234px Arial';q.fillText(String(c.num),w/2,312,w-57)
  q.font='bold 38px Arial';q.fillText(c.name.split(' ').at(-1).toLocaleUpperCase('tr-TR'),w/2,386,w-48)
  for(let i=1;i<h;i+=3){q.fillStyle='#15191b24';q.fillRect(0,i,w,1)}
 },false,true)
 poster(p,.656,.875,x,1.858,z+.037,badge)
 beam(p,[x-.374,2.31,z+.055],[x+.374,2.31,z+.055],.018,timber)
 for(const s of [-1,1])beam(p,[x,2.568,z+.038],[x+.31*s,2.31,z+.044],.007,linen)
}

function playbook(p){
 const surface=canvasMat(640,432,(q,w,h)=>{
  q.fillStyle='#25483e';q.fillRect(0,0,w,h)
  for(let j=0;j<3000;j++){
   q.fillStyle=j%2?'#b6c59525':'#11170d23'
   q.fillRect(w*random(j),h*random(j+32),2+11*random(j+15),1)
  }
  q.strokeStyle='#d7dec1';q.lineWidth=4
  q.strokeRect(26,27,w-52,h-54)
  q.beginPath();q.arc(w/2,h/2,52,0,2*PI);q.stroke()
  q.beginPath();q.moveTo(w/2,27);q.lineTo(w/2,h-27);q.stroke()
  for(const x of [26,w-26]){
   const s=x===26?1:-1
   q.strokeRect(x,109,84*s,215);q.strokeRect(x,165,s*34,99)
   q.strokeRect(x,188,-s*14,54)
  }
  q.strokeStyle='#ebbf58';q.lineWidth=6;q.setLineDash([12,6])
  q.beginPath();q.moveTo(214,265);q.lineTo(339,168);q.lineTo(441,83);q.lineTo(528,105);q.lineTo(454,194);q.stroke()
  q.setLineDash([])
  for(const [x,y] of [[61,214],[146,94],[158,201],[177,341],[212,265],[259,124],[339,168],[306,302],[441,83],[403,293],[454,194]]){
   q.fillStyle='#efe8c9';q.beginPath();q.arc(x,y,11,0,PI*2);q.fill()
  }
  q.strokeStyle='#e68461'
  for(const [x,y] of [[281,184],[248,280],[372,77],[399,231],[491,259],[518,163],[579,213]]){
   q.beginPath();q.moveTo(x-8,y-8);q.lineTo(x+8,y+8);q.moveTo(x+8,y-8);q.lineTo(x-8,y+8);q.stroke()
  }
 },false)
 const frame=group(p,-1.73,1.827,0)
 box(frame,1.296,.923,.062,0,0,.04,timber)
 poster(frame,1.184,.814,0,0,.074,surface)
 box(frame,.537,.041,.094,.238,-.43,.083,timber)
 beam(frame,[.187,-.396,.087],[.278,-.396,.092],.011,linen)
}

function livedIn(p,c,x,z){
 const kitchen=group(p,-x,0,0)
 kitchen.rotation.y=PI/2
 box(kitchen,1.563,.047,.144,1.793,1.921,.074,timber)
 for(const dx of [-.586,.586])beam(kitchen,[1.793+dx,1.738,.011],[1.793+dx,1.9,.122],.012,iron)
 for(const j of [0,1,2,3]){
  const u=1.286+.149*j,h=.155+.028*sin(j*1.86)
  cyl(kitchen,.053,.063,h,u,1.949+h/2,.074,finish('enamel',j%2?linen:'#ab573f'))
  cyl(kitchen,.057,.057,.021,u,1.957+h,.074,teal)
 }
 for(let j=0;j<3;j++)cyl(kitchen,.072,.057,.029,2.227,1.96+j*.026,.071,finish('enamel',linen))
 box(kitchen,1.418,.026,.031,1.81,1.684,.031,timber)
 for(const j of [0,1,2]){
  const u=1.418+j*.156,metal=j===2?timber:finish('polished','#93988e')
  beam(kitchen,[u,1.687,.031],[u,1.687,.081],.014,iron)
  beam(kitchen,[u,1.693,.067],[u,1.503,.067],.012,metal)
  ell(kitchen,.042,.066,.023,u,1.461,.068,metal,9)
 }
 // The scarf stays with the room. Its colours follow the active club.
 const hall=group(p,0,0,z)
 hall.rotation.y=PI
 if(c.story===5)studioPrint(hall,c)
 box(hall,1.32,.122,.035,1.833,1.772,.021,timber)
 for(const u of [1.362,1.676,1.99,2.304])beam(hall,[u,1.748,.031],[u,1.797,.121],.014,brass)
 const [,,shirt,trim]=clubs[c.club]
 for(const s of [-1,1]){
  const scarf=group(hall,1.676+s*.055,1.799,.097)
  scarf.rotation.z=s*.069
  const h=.769+s*.071
  box(scarf,.139,h,.031,0,-h*.5,0,finish('canvas',shirt))
  for(let j=0;j<3;j++)box(scarf,.14,.021,.034,0,-h+.061+j*.059,0,finish('canvas',trim))
  for(let j=-4;j<=4;j++)box(scarf,.007,.041,.009,j*.015,-h-.018,0,linen)
 }
 box(hall,.142,.153,.041,-.926,1.239,.026,linen)
 box(hall,.096,.077,.023,-.926,1.242,.053,teal)
 box(hall,1.294,.041,.216,0,.018,0,timber)
 box(hall,1.087,.008,.581,0,.004,.501,finish('canvas','#8c643c',3,2))
 for(const y of [.246,.283,.721,.758])box(hall,1.087,.004,.018,0,.009,y,iron)
}

export function starterInterior(world){
 const {c,editing}=world,p=group(world.static)
 const {x,z}=studio,h=2.928,w=x*2,d=z*2,tint=colors[c.wall]
 const plaster=finish('limewash',tint),dado=finish('painted',c.wall?'#b09a7c':'#799285')
 const pine=finish('timber','#694733')
 // Keep the triangles at the threshold small even when the trailing camera
 // is flush with the door and an edge is on the projection plane.
 const boards=c.floor===2?finish('ceramic','#d7dedb',1.5,1.71):
  c.floor===1?finish('floor','#b09279',2.41,2.67):finish('pineBoards','#eedac4',1.904,2.116)
 mesh(p,new T.PlaneGeometry(w,d,6,8),boards,0,0,0,false).rotation.x=-PI/2
 for(const s of [-1,1]){
  world.wall(s*(x+.091),0,.182,d+.332)
  world.wall(0,s*(z+.091),w+.332,.182)
  clad(p,.16,h,d,x*s+.08*s,h/2,0,plaster)
  clad(p,.052,.85,d,x*s-.026*s,.425,0,dado)
  box(p,.068,.061,d,x*s-.034*s,.871,0,pine)
  box(p,.086,.125,d,x*s-.043*s,.063,0,pine)
  clad(p,x-1.004,h,.16,s*(x+1.004)*.5,h/2,-z-.08,plaster)
  if(!editing){
   clad(p,x-.65,h,.16,s*(x+.65)*.5,h/2,z+.08,plaster)
   box(p,.064,h,.052,s*(x-.032),h/2,z-.026,pine)
   clad(p,x-.65,.85,.052,s*(x+.65)*.5,.425,z-.026,dado)
   box(p,x-.65,.061,.068,s*(x+.65)*.5,.871,z-.034,pine)
   box(p,x-.65,.125,.086,s*(x+.65)*.5,.063,z-.043,pine)
  }
 }
 clad(p,2.008,.836,.16,0,.418,-z-.08,plaster)
 clad(p,2.008,h-2.417,.16,0,(h+2.417)/2,-z-.08,plaster)
 clad(p,w,.85,.052,0,.425,-z+.026,dado)
 box(p,w,.061,.068,0,.871,-z+.034,pine)
 box(p,w,.125,.086,0,.063,-z+.043,pine)
 for(const u of [-1,0,1])box(p,.089,1.616,.151,u,1.636,-z,pine)
 for(const y of [.866,1.966,2.423])box(p,2.102,.074,.142,0,y,-z,pine)
 box(p,2.33,.085,.29,0,.819,-z+.014,linen)
 world.hotSpot(0,z-.281,'exit','Terra Sokak’a çık',1.781)
 if(!editing){
  clad(p,1.3,h-2.313,.16,0,(h+2.313)/2,z+.08,plaster)
  const entry=group(p,0,0,z+.137)
  entry.rotation.y=PI;cottageDoor(entry,world)
  box(p,w,.12,d,0,h+.055,0,finish('oakBoards','#ecdece',1.631,1.821))
  for(let j=-2;j<=2;j++)box(p,w,.143,.144,0,h-.069,1.393*j,pine)
  curtains(p,-z)
  pennant(p,c,2.148,-z)
  flaked(p,-2.26,2.163,-z,1.231,.969,tint,0)
  const side=group(p,x,0,0)
  side.rotation.y=-PI/2
  playbook(side);livedIn(p,c,x,z)
  flaked(side,.673,1.434,0,1.277,1.045,tint,1)
  ceilingLamp(p,-.74,-.78,c.lamps)
  const view=group(world.static)
  stationGarden(view,world);batch(view)
 }
 flattenShell(p);batch(p)
}
