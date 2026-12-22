import {T,PI,group,mesh,box,cyl,ell,beam,flat,finish,floor,poster,label,batch,random,quality,sin,cos,glow,canvasMat} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {tree,shrub} from './foliage.js'
import {colors,clubs} from './data.js'
import {starterLot,studio} from './starter-layout.js'

export const isStarterLot=lot=>lot===starterLot
const timber='#674631',iron='#2e3838',teal='#336760',linen='#eed7ad',brass='#b48d4f'

// Broken, irregular edges around a patch of exposed backing brick. Map the
// masonry in wall coordinates so neighbouring patches keep the same courses.
function weathered(p,x,y,z,rx,ry,seed){
 const shape=new T.Shape()
 for(let j=0;j<40;j++){
  const a=2*PI*j/40,r=.66+.33*random(seed+j)
  const u=rx*r*cos(a),v=ry*r*sin(a)
  if(j)shape.lineTo(u,v)
  else shape.moveTo(u,v)
 }
 shape.closePath()
 const g=new T.ShapeGeometry(shape),uv=g.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+x)/1.46,(uv.getY(j)+y)/1.46)
 const edge=mesh(p,g,finish('plaster','#a49273'),x,y,z+.002,false)
 edge.scale.set(1.14,1.14,1)
 mesh(p,g,finish('brick','#be8768'),x,y,z+.004,false)
 for(const s of [-1,1]){
  let point=[x+s*.623*rx,y,z+.003]
  for(let k=0;k<6;k++){
   const next=[point[0]+s*rx*(.036+.17*random(seed+k)),point[1]+ry*(s*.181+.567*(random(seed-k)-.5)),point[2]]
   beam(p,point,next,.0055-k*.00069,'#85735c',4);point=next
  }
 }
}
function door(p){
 box(p,1.24,2.29,.091,0,1.145,.044,finish('timber','#443429'))
 for(const s of [-1,1]){
  box(p,.096,2.317,.136,s*.593,1.159,.067,timber)
  box(p,.468,1.265,.061,s*.259,.847,.121,finish('clapboard',teal),.014)
  box(p,.378,1.162,.034,s*.259,.852,.166,finish('clapboard','#47766a'))
 }
 box(p,1.33,.102,.154,0,2.296,.074,timber)
 box(p,1.052,.68,.048,0,1.883,.111,finish('polished','#314b50'))
 for(let i=-2;i<=2;i++)box(p,.034,.68,.039,i*.239,1.883,.144,teal)
 for(const y of [.141,1.517,2.17])box(p,1.098,.098,.095,0,y,.137,teal)
 box(p,.109,.232,.044,.454,1.043,.186,iron,.014)
 beam(p,[.451,1.087,.209],[.451,1.087,.261],.024,brass)
 beam(p,[.451,1.087,.265],[.332,1.087,.265],.019,brass)
 cyl(p,.015,.015,.008,.455,.991,.21,brass).rotation.x=PI/2
}
function sash(p,m,x,lit){
 box(p,1.409,1.641,.104,x,1.668,.059,timber)
 box(p,1.242,1.487,.047,x,1.668,.102,lit?m.windows.warm:m.windows.cool).castShadow=false
 box(p,1.629,.088,.346,x,.841,.14,linen)
 box(p,.056,1.573,.061,x,1.668,.139,linen)
 for(const y of [1.384,1.928])box(p,1.264,.045,.061,x,y,.139,linen)
}
function washingLine(p,c){
 const sample=j=>[1.364+j*.318,2.071+(j-4)**2*.009,3.08]
 for(const x of [1.364,3.908])cyl(p,.032,.043,2.314,x,1.147,3.08,timber)
 for(let i=0;i<8;i++)beam(p,sample(i),sample(i+1),.008,iron,5)
 const [, ,shirt,trim]=clubs[c.club]
 for(const j of [2,4,6]){
  const [x,y,z]=sample(j),g=group(p,x,y,z)
  if(j===4){
   box(g,.491,.648,.043,0,-.326,0,finish('canvas',shirt),.019)
   for(const s of [-1,1]){
    box(g,.201,.253,.049,s*.284,-.149,0,finish('canvas',shirt)).rotation.z=s*.51
    box(g,.192,.019,.052,s*.339,-.251,0,trim).rotation.z=s*.51
   }
   label(g,String(c.num),.317,.327,0,-.31,.024,null,trim)
   box(g,.489,.023,.046,0,-.591,0,trim)
  }else{
   g.rotation.z=(j-4)*.061
   const h=j===2?.959:.789
   box(g,.431,h,.041,0,-h*.5,0,finish('canvas',j===2?linen:'#a24c34'))
   for(const a of [.073,.101])box(g,.43,.015,.043,0,-h+a,0,j===2?teal:linen)
  }
  for(const dx of [-.173,.173])box(g,.019,.092,.052,dx,.007,.016,timber)
 }
}

// The front faces the pedestrian street. Keep the original fence line,
// sight-blocking façade, approach and central gate from the parcel.
export function starterHouse(t,lot){
 const {u,v,w,d,h,frontage,depth,len}=lot,m=t.materials,world=t.world
 const q=group(t.root,u,0,v),p=group(q),near=group(q)
 const wall=(x,z,a,b,tall=true)=>world.wall(u+x,v+z,a,b,tall)
 const stucco=finish('limewash','#d8b884'),stone=finish('masonry','#c6baa0')
 clad(p,w,h,d,0,h/2,-d*.5,stucco)
 clad(p,w+.06,.418,d+.06,0,.196,-d*.5,stone)
 pitchedRoof(group(p,0,0,-d/2),m,w,d,h,4,stucco)
 wall(0,-d*.5,w,d)
 door(group(p,0,.086,.014))
 if(world.c.starter)world.hotSpot(u,v+.54,'enter','Kiremit Sokak 3 · Evine gir',1.52)
 for(let i=0;i<3;i++)box(p,1.93-.16*i,.034,1.11-.23*i,0,.016+.032*i,.548-.115*i,finish('stonework','#b1a18a'))
 // Faded corrugated porch, with alternating ridges and wire braces.
 const cover=group(p,0,2.665,.535)
 cover.rotation.x=.206
 box(cover,2.162,.059,1.235,0,0,0,finish('enamel','#754437'))
 for(let i=-10;i<=10;i++)box(cover,.052,.049,1.237,.102*i,.037,0,i%4?brass:'#834130')
 for(const s of [-1,1])beam(p,[s*.868,2.071,.048],[s*.868,2.541,1.074],.023,iron)
 box(p,.338,.293,.068,-.843,1.774,.03,linen)
 label(p,'3',.306,.267,-.843,1.774,.066,'#144854',linen)
 box(p,.177,.327,.137,.842,1.923,.12,iron)
 box(p,.148,.256,.096,.842,1.924,.175,flat('#ffd083',1.78))
 const back=group(p,0,0,-d)
 back.rotation.y=PI
 sash(back,m,0,false)
 for(const s of [-1,1]){
  const x=s*2.072
  sash(p,m,x,s===1)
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
 weathered(near,-1.509,.594,0,.736,.197,7)
 weathered(near,2.895,2.714,0,.276,.382,29)
 weathered(near,1.024,1.006,0,.204,.296,15)
 const half=frontage*.5-.18,e=len-.16,span=half-1.168
 floor(p,frontage-.3,len,0,-.013,len*.5,finish('lawn','#bcc08d',3,2))
 for(let i=0;i<8;i++){
  const step=box(p,1.31,.04,.59,.064*sin(4*i),.006,1.35+i*.623,finish('concrete',i%3?'#cfbea5':'#af9e87'))
  step.rotation.y=.033*cos(2*i)
 }
 for(const s of [-1,1]){
  const x=s*(half-span*.5)
  clad(p,.164,.645,depth-.32,s*half,.311,e-depth*.5,stone)
  wall(s*half,e-depth*.5,.17,depth-.32,false)
  clad(p,span,.319,.212,x,.145,e,stone)
  wall(x,e,span,.223,false)
  for(const dx of [1.172,half]){
   box(p,.373,1.055,.39,s*dx,.517,e,finish('stonework','#cbb08a'))
   box(p,.451,.076,.452,s*dx,1.071,e,'#e5cfa9')
  }
  for(const y of [.454,.821])box(p,span,.073,.08,x,y,e-.072,timber)
  for(let j=-6;j<=6;j++){
   const y=.609+.103*random(10*s+j)
   box(p,.137,y,.052,x+.211*j,.292+y/2,e,j%3?teal:timber).rotation.z=.067*sin(j*4)
  }
  for(let i=0;i<5;i++)shrub(q,x+(i-2)*.463,0,e-.512,.441,.52+.397*random(i),38,i+7,true)
 }
 label(near,'KİREMİT SK.  3',1.225,.255,-2.286,.727,e+.058,'#234642',linen)
 tree(q,-2.801,3.519,.737,'lemon')
 wall(-2.801,3.519,.452,.458)
 washingLine(near,world.c)
 wall(2.636,3.08,2.55,.147,false)
 for(let j=0;j<4;j++){
  const x=-2.826+.44*j,y=.31+.123*random(j)
  cyl(near,.209,.132,y,x,y/2,.634,'#b86b49')
  cyl(near,.218,.211,.058,x,y,.634,'#d78652')
  shrub(near,x,y,.634,.26,.44,38,j+1,true)
 }
 wall(-2.164,.634,1.77,.405,false)
 flattenShell(p);flattenShell(near);batch(p);batch(near)
 near.userData.near=quality?28:19
 t.blocks.push({q,x:u,z:v+3,range:quality?62:52})
}

// A shallow view through the rear sash. Model the near bank and station wing
// at their actual distances so the view shifts with the player.
function stationGarden(p){
 floor(p,36,27,0,-.041,-16,finish('lawn','#bfbd85',8,6))
 floor(p,36,5.16,0,-.021,-9.54,finish('plaza','#d9b996',11,2))
 clad(p,24,.684,.172,0,.324,-5.293,finish('masonry','#b7aa96'))
 box(p,24,.081,.213,0,.682,-5.293,'#dccbb4')
 for(let j=-7;j<=7;j++)shrub(p,j*.846,-.045,-5.66,.561,.815+.214*random(j),32,j,true)
 tree(p,-2.314,-6.83,.704,'lemon')
 tree(p,4.97,-11.349,1.083,'olive')
 const x=-starterLot.u,z=-122-(starterLot.v-starterLot.d*.5)
 const stone=finish('brick','#c19977'),stucco=finish('limewash',linen)
 clad(p,18,3.98,6,x,1.953,z-3,stucco)
 clad(p,18,.876,6.02,x,.416,z-3,stone)
 for(let k=-3;k<=3;k++){
  const u=x+k*2.443
  box(p,1.514,2.217,.096,u,1.986,z+.051,teal)
  for(const a of [-1,1])box(p,.615,2.02,.061,u+.361*a,1.986,z+.12,finish('polished','#48605b'))
  box(p,1.443,.081,.082,u,2.346,z+.171,teal)
  clad(p,.336,3.98,.196,u+1.138,1.953,z,stone)
 }
 box(p,18.84,.191,3.941,x,4.553,z-1.313,finish('tiles','#d8a788',9,2)).rotation.x=.353
 box(p,18.9,.136,.145,x,3.886,z+.546,teal)
 clad(p,4.23,5.396,2.408,x,2.686,z-.496,stucco)
 for(const s of [-1,1]){
  clad(p,.482,5.428,.512,x+s*1.959,2.711,z+.66,stone)
  box(p,2.76,.182,3.312,x+s*1.17,5.92,z-.421,finish('tiles','#e1b39d')).rotation.z=-s*.482
 }
 box(p,3.622,1.171,1.966,x,5.452,z-.331,stucco)
 cyl(p,.56,.56,.089,x,4.537,z+.73,teal,24).rotation.x=PI/2
 cyl(p,.46,.46,.031,x,4.537,z+.789,linen,24).rotation.x=PI/2
 label(p,'BEBEK GARI',3.204,.442,x,3.423,z+.735,teal,linen)
 for(const s of [-1,1])clad(p,19.57,4.277,6,x+s*20.573,2.125,z-3,stone)
}
function curtain(p,x,z){
 const g=new T.PlaneGeometry(.426,1.846,32,16),a=g.attributes.position
 for(let i=0;i<a.count;i++){
  const u=a.getX(i),y=a.getY(i),pinch=Math.exp(-((y+.21)**2)*15)
  a.setX(i,u*(1-.63*pinch)+Math.sign(x)*.095*pinch)
  a.setZ(i,.031*sin(52*u+.41*y)+.014*cos(91*u))
 }
 g.computeVertexNormals()
 mesh(p,g,finish('canvas','#c49065',2,2),x,1.608,z+.114)
 box(p,.22,.064,.088,x+Math.sign(x)*.095,1.387,z+.116,linen)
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
 const pot=.612
 cyl(p,.088,.061,.116,pot,.919,-z+.063,'#b86b49')
 cyl(p,.094,.093,.031,pot,.98,-z+.063,'#d78652')
 for(let j=0;j<18;j++){
  const a=j*2.398
  const leaf=ell(p,.029,.084,.037,pot+.068*sin(a),1.023+.092*random(j),-z+.064+.052*cos(a),j%2?'#6a8836':'#3d591e',7)
  leaf.rotation.z=-sin(a)*.92
 }
 // The scarf stays with the room. Its colours follow the active club.
 const hall=group(p,0,0,z)
 hall.rotation.y=PI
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
  c.floor===1?finish('floor','#b09279',2.41,2.67):finish('clapboard','#a98c72',4.25,4.72)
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
 for(const y of [.866,1.799,2.423])box(p,2.102,.074,.142,0,y,-z,pine)
 box(p,2.33,.085,.29,0,.819,-z+.014,linen)
 world.hotSpot(0,z-.281,'exit','Kiremit Sokak’a çık',1.781)
 if(!editing){
  clad(p,1.3,h-2.313,.16,0,(h+2.313)/2,z+.08,plaster)
  const entry=group(p,0,0,z+.137)
  entry.rotation.y=PI;door(entry)
  box(p,w,.12,d,0,h+.055,0,finish('clapboard','#d0bf9e',4,4))
  for(let j=-2;j<=2;j++)box(p,w,.143,.144,0,h-.069,1.393*j,pine)
  beam(p,[-1.323,2.546,-z+.098],[1.323,2.546,-z+.098],.023,iron)
  for(const s of [-1,1])curtain(p,s*.956,-z)
  pennant(p,c,2.148,-z)
  weathered(p,-2.271,2.067,-z,.581,.316,61)
  weathered(p,-2.508,1.803,-z,.219,.115,53)
  const side=group(p,x,0,0)
  side.rotation.y=-PI/2
  playbook(side);livedIn(p,c,x,z)
  weathered(side,.906,1.447,0,.631,.243,15)
  weathered(side,.472,1.673,0,.224,.095,40)
  // A single old enamel pendant hangs over the table.
  const lx=-.74,lz=-.78
  beam(p,[lx,h,lz],[lx,2.517,lz],.011,iron)
  cyl(p,.08,.234,.134,lx,2.559,lz,finish('enamel',teal),20)
  ell(p,.066,.082,.066,lx,2.486,lz,c.lamps?flat('#ffdaa2',3):linen)
  if(c.lamps)glow(p,lx,2.482,lz,.892,.73,'#ffc878',.42)
  const view=group(world.static)
  stationGarden(view);batch(view)
 }
 flattenShell(p);batch(p)
}
