import {glassPane} from './surfaces.js'
import {T,PI,mesh,canvasMat,tex,floor,poster,flat,finish,group,box,ell,beam,cyl,glow,batch,blob,sin,cos,label} from './engine.js'
import {colors} from './data.js'
import {palm,shrub} from './foliage.js'
import {pastryCase} from './bakery.js'
import {coffeeArt} from './coffee-art.js'
import {coffeeShelf,tulips} from './coffee-shelf.js'
import {espressoMachine} from './espresso-machine.js'

const coal='#1b2221',brass='#d1a564',milk='#f0e1c6'
function menuBoard(p,x,z){
 const q=group(p,x,0,z)
 q.rotation.y=-.35
 const board=canvasMat(384,576,(g,w,h)=>{
  g.fillStyle='#1e302b';g.fillRect(0,0,w,h)
  g.strokeStyle='#c6995d';g.lineWidth=3;g.strokeRect(12,12,w-24,h-24)
  g.textAlign='center';g.fillStyle='#fff1cb';g.font='italic 700 52px Georgia';g.fillText('Günün',w/2,104)
  g.font='700 47px Georgia';g.fillText('menüsü',w/2,164)
  for(const [j,t] of ['Simit & çay','Köfte & ayran','Çift espresso','Limonata'].entries()){
   g.font='italic 34px Georgia';g.fillText(t,w/2,268+55*j)
  }
  g.fillStyle='#dca657';g.font='600 21px Arial';g.fillText('K I Y I    •    B E B E K',w/2,518)
 },false)
 for(const s of [-1,1]){
  const a=group(q,0,.58,.14*s);a.rotation.x=-s*.24
  for(const i of [-1,1])box(a,.043,1.19,.052,i*.357,0,0,finish('walnut'))
  box(a,.69,1.047,.035,0,.041,0,finish('walnut'))
  if(s>0)poster(a,.65,.98,0,.04,.023,board)
 }
 blob(q,0,.01,0,1.25,1,.7);batch(q,true)
}
function canopy(p,s){
 const q=group(p,4*s,2.99,.098),metal=finish('bronze',brass)
 const material=canvasMat(1024,512,(g,w,h)=>{
  g.fillStyle='#e6d3b3';g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=128){
   g.fillStyle='#1d4337';g.fillRect(x,0,60,h)
   g.fillStyle='#2a5341';g.fillRect(x+66,0,3,h);g.fillRect(x+119,0,3,h)
   g.fillStyle='#8f703f';g.fillRect(x+62,0,1,h)
  }
  g.fillStyle='#00000022';g.fillRect(0,h-8,w,8)
 },false)
 const top=poster(q,5.65,1.82,0,-.191,.91,material)
 top.rotation.x=-PI/2+.211;top.castShadow=true
 poster(q,5.65,.157,0,-.458,1.796,material).castShadow=true
 for(const i of [-1,1])beam(q,[i*2.69,-.87,.01],[i*2.69,-.383,1.793],.016,metal)
 box(q,5.68,.033,.035,0,-.54,1.799,metal)
 for(let i=0;i<7;i++){
  const x=(i-3)*.79
  ell(q,.036,.052,.036,x,-.6,1.745,flat('#ffcd87',3.9),9)
  if(i%2===1)glow(q,x,-.602,1.77,.58,.54,'#ffb964',.44)
 }
 batch(q)
}
function bistro(p,x,z,detail,far){
 const q=group(p,x,0,z),m=finish('bronze','#625743'),top=finish('walnut','#f8dfc7')
 cyl(q,.566,.566,.054,0,.746,0,top,40)
 cyl(q,.57,.562,.014,0,.717,0,finish('bronze',brass),40)
 cyl(q,.047,.064,.71,0,.37,0,m,16)
 cyl(q,.115,.312,.111,0,.074,0,m,22)
 for(const s of [-1,1]){
  const chair=group(q,.837*s,0,0)
  chair.rotation.y=-s*PI*.5+.12
  const seat=finish('leather','#9f5939',2,2)
  box(chair,.452,.082,.438,0,.477,0,seat,.038)
  for(const t of [-1,1]){
   beam(chair,[t*.2,.02,.21],[t*.166,.446,.16],.02,m)
   beam(chair,[t*.211,.02,-.21],[t*.177,.91,-.264],.021,m)
   beam(chair,[t*.183,.231,.19],[t*.187,.231,-.21],.011,m)
  }
  for(let j=0;j<3;j++)box(chair,.473,.073,.046,0,.718+.091*j,-.258,top,.015)
  blob(chair,0,.019,0,.98,.89,.69)
 }
 blob(q,0,.021,0,1.67,1.57,.85)
 tulips(detail,x+.014,.773,z+.213,x+z,far)
 batch(q,true)
}
export function coffeeHouse(p,{fine,far}){
 coffeeShelf(fine,far,p)
 espressoMachine(fine,far,p)
 const q=group(p),m=finish('bronze',brass),g=finish('enamel','#103d31')
 const glowLine=flat('#ffcc83',2.2)
 for(const s of [-1,1]){
  for(const y of [3.082,3.846])box(q,6.88,.019,.028,s*3.46,y,.269,m)
  box(q,6.94,.057,.062,s*3.45,3.006,.207,g)
  box(q,1.92,.02,.02,s*4.62,3.451,.28,m)
  for(const i of [-1,1])box(q,.1,.1,.019,s*(4.62+i*1.03),3.448,.281,m).rotation.z=PI/4
  for(const x of [1.1,3.01,4.95,6.86]){
   box(q,.036,2.91,.026,x*s,1.548,.13,m)
   box(q,.167,.14,.28,x*s,.27,0,g)
  }
  for(const x of [2.04,4.03,5.92]){
   box(q,1.85,.052,.057,x*s,2.31,.072,g)
   for(const t of [-1,1])box(q,.035,.62,.042,x*s+t*.31,2.65,.07,g)
  }
  box(q,.141,2.98,.32,1.011*s,1.5,.056,g)
  box(q,.025,.634,.074,1.008*s,1.31,.236,m)
  canopy(q,s)
  for(let j=0;j<2;j++){
   const center=(2.42+j*3.64)*s
   box(q,1.47,.32,.36,center,.235,.316,finish('walnut'),.027)
   for(const a of [-1,1])box(q,1.51,.044,.39,center,.235+a*.141,.318,m)
   for(let k=0;k<4;k++)shrub(q,center+(k-1.5)*.33,.36,.32,.178,.24,30,j*17+k*7,true)
  }
  palm(q,s*1.62,.89,1.07)
  for(const z of [2.1,-2.19,-5.31])bistro(q,s*5,z,fine,far)
  const lamp=group(q,.84*s,2.984,.481)
  beam(lamp,[0,0,-.42],[0,.08,0],.029,m)
  cyl(lamp,.069,.165,.106,0,.035,0,m,24)
  cyl(lamp,.13,.13,.023,0,-.027,0,flat('#ffce88',4),24)
  glow(lamp,0,-.059,.01,.87,.75,'#ffbd77',.55)
 }
 menuBoard(q,2.744,1.81)
 floor(q,1.81,1.13,0,.019,.656,finish('canvas','#2e3930',4,2))
 // The narrow mosaic strip runs parallel to the oak boards at the bar.
 floor(q,7.19,1.395,0,.013,-3.824,finish('ceramic','#d9eee6',1.8,.35))
 for(const z of [-4.533,-3.117])box(q,7.195,.009,.026,0,.015,z,m)
 for(const y of [.19,1.12])box(q,1.66,.003,.023,0,.023,y,'#c3a878')
 // A full-depth, illuminated pastry counter with a brass kick rail.
 const bar=group(q,0,0,-4.97)
 box(bar,7,1.04,.82,0,.52,0,finish('walnut','#7d6954',3,1))
 for(let j=0;j<76;j++)box(bar,.054,.893,.071,-3.446+j*.092,.532,.432,finish('walnut',j%3?'#ffeac8':'#e3c5ab'),.007)
 box(bar,7.18,.083,.931,0,1.078,0,finish('limewash',milk,4,.5),.018)
 box(bar,7.07,.027,.077,0,1.017,.422,glowLine)
 box(bar,7.05,.067,.076,0,.087,.448,m)
 for(let j=-3;j<=3;j++){
   glow(bar,j,1.002,.458,1.68,.231,'#ffad54',.36)
   beam(bar,[j,.21,.41],[j,.21,.62],.016,m)
 }
 beam(bar,[-3.39,.21,.61],[3.39,.21,.61],.021,m,12)
 const pos=group(bar,-.918,1.12,.04)
 box(pos,.27,.027,.193,0,.014,0,coal,.012)
 box(pos,.053,.216,.062,0,.127,0,coal)
 box(pos,.481,.3,.047,0,.268,0,coal,.018).rotation.x=-.18
 label(pos,'K I Y I',.43,.19,0,.272,.047,'#123129','#ffdca9')
 const cabinet=group(bar,2.303,1.14,.01)
 const glass=glassPane({color:0xcde9f2,transparent:true,opacity:.15,metalness:.7,roughness:.08,depthWrite:false})
 box(cabinet,1.83,.58,.656,0,.285,0,glass).castShadow=false
 for(const s of [-1,1])for(const a of [-1,1])box(cabinet,.022,.58,.023,.907*s,.279,.317*a,m)
 for(let j=0;j<3;j++)box(cabinet,1.86,.027,.67,0,j*.281,0,j===1?m:finish('walnut'))
 pastryCase(group(q,2.303,1.14,-4.96))
 const {wrapper}=coffeeArt()
 for(let j=0;j<3;j++){
  const x=.71+j*.19,z=.048+.04*sin(j*3.6)
  for(let i=0;i<4-j;i++){
   cyl(bar,.053,.043,.123,x,1.182+.021*i,z,milk,32)
   cyl(bar,.055,.055,.009,x,1.246+.021*i,z,'#ffedc2',32)
  }
  cyl(bar,.049,.049,.002,x,1.248+.021*(3-j),z,'#855a3e',32)
  mesh(bar,new T.CylinderGeometry(.052,.047,.071,32,1,true),wrapper,x,1.175,z).rotation.y=.24*j
 }
 tulips(fine,-1.61,1.12,-4.84,2,far)
 for(const x of [-2.76,-2.32]){
   cyl(bar,.176,.17,.362,x,1.31,0,finish('enamel',x<-2.5?coal:milk),22)
   cyl(bar,.18,.18,.049,x,1.513,0,m,22)
 }
 batch(q,true)
}

function waterfront(q,c,editing){
 const bronze=finish('bronze','#544733'),timber=finish('walnut','#f8dbb5')
 // Limit the joinery to the actual opening between the two plaster piers.
 const rise=x=>2.43+.944*(1-(x/3.6)**2)
 for(let j=-3;j<=3;j++){
  const x=j*1.2,h=rise(x)
  box(q,j%3?.041:.101,h,.081,x,h/2,-5,bronze)
 }
 box(q,7.21,.124,.162,0,.061,-5,timber)
 box(q,7.2,.037,.071,0,2.414,-5,bronze)
 for(const s of [-1,1]){
  box(q,.027,.241,.045,s*.049,1.168,-4.923,finish('bronze',brass))
 }
 if(editing)return
 const cap=new T.Shape()
 cap.moveTo(-3.6,3.57)
 cap.lineTo(3.6,3.57)
 for(let j=0;j<=32;j++){
  const x=3.6-j*.225
  cap.lineTo(x,rise(x))
  if(j)beam(q,[x,rise(x),-4.936],[x+.225,rise(x+.225),-4.936],.041,timber,8)
 }
 cap.closePath()
 const arch=new T.ExtrudeGeometry(cap,{bevelEnabled:false,depth:.113})
 mesh(q,arch,finish('limewash',colors[c.wall],.5,.5),0,0,-5.071)
 // The linen narrows at the brass tie and pools slightly towards the sill.
 for(const s of [-1,1]){
  const panel=new T.PlaneGeometry(.959,3.197,54,12)
  const a=panel.attributes.position
  for(let j=0;j<a.count;j++){
   const x=a.getX(j),y=a.getY(j),gather=Math.exp(-((y+.414)**2)*1.832)
   a.setZ(j,.059*sin(x*49+y*.207)+.013*cos(x*32-.17*y))
   a.setX(j,x*(1.118-.581*gather)-s*.251*(1-gather))
  }
  panel.computeVertexNormals()
  mesh(q,panel,finish('canvas','#e2caab',2,5),s*3.48,1.626,-4.76)
  const brassMat=finish('bronze',brass)
  box(q,1.4,.053,.098,s*3.265,3.248,-4.764,brassMat)
  box(q,.564,.066,.156,s*3.48,1.212,-4.758,brassMat,.022)
 }
}

function bedroomWall(q,lamps){
 const x=5.244,wood=finish('walnut','#f1ca99'),gold=finish('bronze',brass)
 // A clay arch and pair of reading lights form a permanent alcove. The bed
 // and its upholstered headboard are a separate, movable furniture item.
 const shape=new T.Shape()
 shape.moveTo(-1.322,.155)
 shape.lineTo(1.322,.155)
 shape.lineTo(1.322,1.826)
 shape.absarc(0,1.826,1.322,0,PI,false)
 shape.closePath()
 mesh(q,new T.ShapeGeometry(shape,16),finish('limewash','#bf7657',.56,.56),x,0,-4.95,false)
 for(let j=-13;j<=13;j++){
  box(q,.082,1.237,.048,x+j*.097,.668,-4.91,wood)
 }
 box(q,2.676,.06,.104,x,1.304,-4.897,wood)
 // Glazed ceramic plates mounted on the inside of the arch.
 for(const [dx,y,r,color] of [[0,2.225,.353,'#21535b'],[-.461,2.472,.171,milk],[.474,2.032,.149,'#406a66']]){
  const ceramic=finish('enamel',color)
  for(const [k,size] of [1,.895,.804,.706,.611].entries()){
   cyl(q,r*size,r*size,.032,x+dx,y,-4.911+k*.012,k%2?gold:ceramic,28).rotation.x=PI/2
  }
  if(!dx)for(let j=0;j<12;j++){
   const a=j*PI/6
   ell(q,.019,.081,.009,x+.108*sin(a),y+.108*cos(a),-4.834,milk,7).rotation.z=-a
  }
 }
 for(const side of [-1,1]){
  const u=x+1.193*side
  cyl(q,.088,.088,.081,u,1.651,-4.91,gold,18).rotation.x=PI/2
  box(q,.041,.041,.156,u,1.651,-4.828,gold)
  cyl(q,.071,.081,.267,u,1.711,-4.748,lamps?flat('#ffdc94',1.97):milk,14)
  for(const y of [1.579,1.844])cyl(q,.086,.086,.023,u,y,-4.748,gold,14)
  if(lamps)glow(q,u,1.723,-4.66,.957,.921,'#ffb46c',.437)
 }
}

function gallery(q,c){
 const wood=finish('walnut','#ebcaad'),gold=finish('bronze',brass)
 for(const side of [-1,1]){
  // Reveal the story photograph on the gallery wall without overlapping
  // the kitchen backsplash when the player finishes the story.
  const award=c.story===5&&side<0
  const x=side*6.916,y=1.965,ry=-side*PI/2
  box(q,.051,1.789,2.592,x,y,.138,wood)
  box(q,.03,1.697,2.492,x-side*.034,y,.138,milk)
  poster(q,2.216,1.345,x-side*.051,y+(award?.056:0),.138,tex(side>0||award?'court':'city',1,1,true,0xe6dccb),ry)
  box(q,.109,.045,1.12,x-side*.091,2.983,.138,gold)
  if(c.lamps)box(q,.069,.015,1.043,x-side*.091,2.956,.138,flat('#ffe4bd',1.85))
  if(award)label(q,'YAMUK KALE    /    '+(c.storySponsor?'27':'BEBEK'),1.42,.129,x+.056,1.235,.138,null,coal,ry)
 }
}

function doorway(parent,lamps){
 const q=group(parent,0,0,.235)
 const wood=finish('walnut','#cfa57b'),brassMat=finish('bronze',brass)
 box(q,1.68,2.61,.209,0,1.303,4.911,wood)
 box(q,1.427,2.477,.061,0,1.241,4.789,finish('clapboard','#295758',.845,1.414))
 for(const s of [-1,1]){
  box(q,.093,2.58,.056,s*.785,1.291,4.779,wood)
  for(const y of [.617,1.574])box(q,.528,.762,.043,s*.303,y,4.744,finish('walnut','#70867a'))
  box(q,.085,.389,.067,s*.507,1.117,4.707,brassMat,.016)
  box(q,.187,.04,.041,s*.423,1.145,4.665,brassMat,.008)
  const x=s*1.36
  box(parent,.106,.404,.032,x,1.932,4.923,brassMat)
  box(parent,.069,.338,.024,x,1.932,4.902,lamps?flat('#ffdfad',1.8):milk)
  if(lamps)glow(parent,x,1.93,4.881,.637,.864,'#ffc575',.36)
 }
 box(q,1.749,.095,.231,0,2.569,4.822,wood)
 label(q,'27',.308,.193,0,2.219,4.742,'#212f32',milk,PI)
 box(q,1.648,.023,.249,0,.011,4.81,wood)
 batch(q)
}

export function apartmentDetails(p,c,editing){
 const q=group(p),brassMat=finish('bronze',brass),timber=finish('walnut','#f6d6a9',3,1)
 waterfront(q,c,editing)
 for(const s of [-1,1]){
  box(q,.093,.162,9.955,s*6.908,.081,0,timber)
  box(q,3.382,.162,.072,s*5.278,.081,-4.927,timber)
  if(!editing){
   box(q,6.069,.162,.084,s*3.912,.081,4.898,timber)
   box(q,.152,.157,9.91,s*6.861,3.434,0,timber)
   box(q,.037,.039,9.83,s*6.767,3.401,0,c.lamps?flat('#ffd28d',2.5):coal)
   for(const x of [1.817,3.611,5.382]){
    box(q,.109,.12,9.96,x*s,3.487,0,timber)
   }
  }
 }
 if(!editing){
  bedroomWall(q,c.lamps)
  gallery(q,c)
  doorway(q,c.lamps)
  for(const z of [-3.311,3.348])for(const x of [-5.827,-2.839,0,2.839,5.827]){
   cyl(q,.088,.091,.023,x,3.506,z,brassMat,18)
   cyl(q,.067,.067,.017,x,3.491,z,c.lamps?flat('#ffda92',3):coal,18)
   if(c.lamps)glow(q,x,3.47,z,.63,.58,'#ffbc77',.32)
  }
 }
 batch(q)
}
