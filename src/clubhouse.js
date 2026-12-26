import {T,group,box,cyl,beam,flat,finish,floor,canvasMat,poster,batch,label,PI,combineInterior} from './engine.js'
import {buildGate} from './club-gate.js'
import {clad} from './house-fabric.js'
import {glassPane} from './surfaces.js'
import {Leaves,sage} from './foliage.js'

const navy='#143043',sea='#047b80',gold='#ecbd65',white='#f5eed9',iron='#233437'
const origin={x:-74,z:-59}
export const inClub=(x,z)=>Math.abs(x-origin.x)<5.99&&z<origin.z&&z>origin.z-19
export function clubRoom(x,z){
 if(z< -71)return 'Kulüp · Soyunma odası'
 if(z< -64.5)return 'Kulüp · Fizyoterapi'
 return 'Bebek Spor Kulübü'
}

function crest(){
 return canvasMat(384,448,q=>{
  q.beginPath();q.moveTo(20,26);q.lineTo(364,26);q.lineTo(364,226)
  q.bezierCurveTo(364,341,249,397,192,424);q.bezierCurveTo(135,397,20,341,20,226)
  q.closePath();q.fillStyle=sea;q.fill()
  q.strokeStyle=gold;q.lineWidth=18;q.stroke()
  q.fillStyle=navy;q.fillRect(29,35,326,142)
  q.fillStyle=white;q.textAlign='center';q.font='900 105px Arial';q.fillText('BSK',192,144)
  q.strokeStyle=white;q.lineWidth=13
  for(let y=228;y<332;y+=43){
   q.beginPath();q.moveTo(108,y);q.quadraticCurveTo(147,y-35,192,y)
   q.quadraticCurveTo(237,y+35,276,y);q.stroke()
  }
 },true,true)
}

function tactics(){
 return canvasMat(1024,650,(q,w,h)=>{
  q.fillStyle='#235946';q.fillRect(0,0,w,h)
  q.lineWidth=4;q.strokeStyle='#e3f3c4'
  q.strokeRect(24,24,w-48,h-48);q.strokeRect(24,129,148,392);q.strokeRect(w-172,129,148,392)
  q.strokeRect(510,24,4,h-48);q.beginPath();q.arc(512,325,81,0,2*PI);q.stroke()
  for(let j=0;j<2;j++){
   const points=[[76,330],[194,100],[205,255],[211,421],[194,562],[312,185],[356,330],[319,489],[473,98],[479,318],[443,558]]
   for(const [i,[x,y]] of points.entries()){
    q.fillStyle=j?'#ea6a45':'#f8d771';q.beginPath();q.arc(j?w-x:x,y,23,0,2*PI);q.fill()
    q.fillStyle=navy;q.font='bold 27px Arial';q.textAlign='center';q.fillText(i+1,j?w-x:x,y+8)
   }
  }
  q.setLineDash([14,9]);q.beginPath();q.moveTo(332,182);q.quadraticCurveTo(491,35,716,90);q.stroke()
  q.setLineDash([]);q.beginPath();q.moveTo(675,55);q.lineTo(716,90);q.lineTo(660,108);q.stroke()
 })
}

// The canopy, two rows of windows and the open central aisle give a line
// of sight from the turning at Çamlı Yol to the tactics board inside.
export function clubhouse(world,root){
 const {x:ox,z:oz}=origin,p=group(root,ox,0,oz),inside=group(p)
 const wall=(x,z,w,d,tall=true)=>world.wall(ox+x,oz+z,w,d,tall)
 const hot=(x,z,...args)=>world.hotSpot(ox+x,oz+z,...args)
 const clay=finish('brick','#cf9d75'),paint=finish('painted','#efe4ce')
 const timber=finish('timber','#a45e36'),bronze=finish('bronze',gold)
 const glass=glassPane({color:'#8bb2b6',transparent:true,depthWrite:false,opacity:.28,roughness:.17,metalness:.4})
 const badge=crest()
 floor(p,12,19,0,.008,-9.5,finish('ceramic','#c7b8a4',4,7))
 clad(p,12.42,.23,19.22,0,3.86,-9.694,paint)
 clad(p,12,3.78,.25,0,1.88,-18.875,paint)
 wall(0,-18.875,12,.25)
 for(const s of [-1,1]){
  const x=5.9*s
  wall(x,-9.5,.22,19)
  clad(p,.22,.88,18.84,x,.44,-9.47,clay)
  clad(p,.22,1.07,19,x,3.23,-9.5,paint)
  box(p,.08,1.88,18.88,x,1.79,-9.49,glass).castShadow=false
  for(let i=0;i<10;i++){
   const z=-.18-2.07*i
   box(p,.34,3.75,.124,x,1.89,z,navy)
   if(i<9)box(p,.126,1.86,.053,x,1.8,z-1.035,iron)
  }
  clad(p,2.16,3.85,.53,s*4.95,1.9,-.14,clay)
  box(p,2.39,2.85,.069,s*2.68,1.44,-.09,glass).castShadow=false
  for(const offset of [1.48,2.68,3.88])box(p,.109,3.09,.17,s*offset,1.52,-.08,navy)
  box(p,2.46,.07,.15,s*2.68,.96,-.09,bronze)
  wall(s*3.74,-.11,4.55,.27)
  for(let i=0;i<7;i++)box(p,.074,2.73,.081,s*(4.29+i*.211),1.44,.18,timber)
  // Full-height cross walls with a generous gap along the central aisle.
  for(const z of [-5.5,-12]){
   clad(p,4.49,3.8,.18,s*3.63,1.9,z,paint)
   box(p,.123,3.02,.269,1.38*s,1.51,z,sea)
   box(p,4.49,.13,.24,s*3.63,.085,z,navy)
   wall(s*3.63,z,4.49,.18)
  }
  box(p,.22,.44,19.61,s*6.26,4.03,-9.692,navy)
  box(p,.122,.096,19.62,s*6.362,3.756,-9.692,gold)
  if(s<0){
   box(p,.23,1.02,18.93,-6.11,3.215,-9.5,navy)
   label(p,'B E B E K   S P O R   K U L Ü B Ü',12,.83,-6.238,3.216,-9.5,navy,white,-PI/2)
   for(const z of [-17.5,-1.5])poster(p,.753,.865,-6.239,3.207,z,badge,-PI/2)
  }
  for(let i=0;i<3;i++){
   const z=-2.7-i*6.2
   box(p,2.78,.084,.27,s*3,3.699,z,flat('#fff7e2',1.67))
  }
 }
 box(p,12.7,1.21,.4,0,3.59,0,navy)
 box(p,12.69,.096,.09,0,4.217,.19,bronze)
 label(p,'B E B E K    S P O R    K U L Ü B Ü',8.7,.74,0,3.692,.211,navy,white)
 for(const s of [-1,1])poster(p,.84,.991,s*5.11,3.63,.211,badge)
 box(p,6.34,.128,2.32,0,2.945,.99,sea)
 box(p,6.39,.081,.083,0,2.939,2.156,bronze)
 for(const s of [-1,1])beam(p,[s*3.03,3.19,.19],[s*3.03,3,1.96],.025,iron)
 floor(p,2.61,1.09,0,.02,.78,finish('rubber',navy))
 // An open trophy vitrine and registration desk, one on each side of the entrance.
 box(inside,3.33,2.44,.438,-3.56,1.23,-5.11,navy)
 for(const y of [.48,1.37,2.33])box(inside,3.28,.058,.55,-3.56,y,-4.72,timber)
 for(const s of [-1,1])box(inside,.066,1.96,.49,-3.56+1.57*s,1.39,-4.73,timber)
 for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
  const x=-3.56+i*.599,y=.512+j*.89,z=-4.708
  const cup=finish('bronze',j?'#d9b75e':'#cfddda')
  box(inside,.32,.091,.29,x,y+.043,z,iron)
  cyl(inside,.046,.11,.23,x,y+.204,z,cup)
  cyl(inside,.179,.06,.286,x,y+.441,z,cup)
  for(const s of [-1,1])beam(inside,[x+s*.08,y+.348,z],[x+s*.229,y+.532,z],.024,cup,6)
 }
 label(inside,'KUPALAR',1.71,.28,-3.56,2.603,-5.386,sea,white)
 wall(-3.56,-4.9,3.36,.94)
 hot(-3.56,-4.134,'trophy','Kariyer kupalarını incele',1.23)
 box(inside,3.28,.96,.83,3.51,.48,-3.17,sea)
 for(let i=-7;i<=7;i++)box(inside,.092,.85,.067,3.51+i*.217,.48,-2.742,timber)
 box(inside,3.48,.087,1,3.51,.981,-3.17,white)
 box(inside,.238,.31,.109,4.46,1.169,-3.14,iron)
 box(inside,.81,.45,.096,4.46,1.463,-3.14,navy)
 poster(inside,1.4,1.64,3.58,2.07,-5.385,badge)
 label(inside,'DANIŞMA',1.92,.29,3.51,.534,-2.68,navy,white)
 wall(3.51,-3.17,3.48,1,false)
 hot(3.51,-2.19,'reception','Aslı · Danışma ve kadro',1.66)
 // Recovery room. Keep the mats passable and the two therapy tables solid.
 label(inside,'TOPARLANMA',2.7,.36,3.56,2.44,-11.882,sea,white)
 floor(inside,10.96,5.87,0,.014,-8.75,finish('gymFloor','#858982',6,3))
 for(const x of [2.39,3.79,5.09]){
  box(inside,.893,.018,2.1,x,.026,-8.76,finish('rubber',x===3.79?sea:navy))
  cyl(inside,.096,.096,.89,x,.125,-9.74,gold).rotation.z=PI/2
 }
 for(const z of [-7.31,-10.12]){
  const x=-3.63
  for(const a of [-1,1])for(const b of [-1,1])box(inside,.067,.724,.067,x+.69*a,.38,z+.27*b,iron)
  box(inside,2.1,.16,.83,x,.795,z,finish('leather','#a3d0c7'),.048)
  box(inside,.35,.13,.56,x-.79,.914,z,finish('canvas',white),.06)
  wall(x,z,2.1,.83,false)
 }
 box(inside,1.31,1.31,.24,-3.62,2.19,-11.758,white)
 box(inside,.71,.206,.11,-3.62,2.19,-11.624,'#ba3926')
 box(inside,.205,.713,.11,-3.62,2.19,-11.621,'#ba3926')
 // Mirrored changing bays, slatted benches and team shirts.
 for(const s of [-1,1]){
  for(let j=0;j<7;j++){
   const z=-12.744-j*.856
   box(inside,.55,2.18,.808,5.48*s,1.1,z,navy)
   box(inside,.42,.38,.754,5.13*s,.235,z,timber)
   box(inside,.42,.12,.757,5.13*s,2.123,z,sea)
   box(inside,.81,2.086,.048,5.24*s,1.09,z-.404,timber)
   const shirt=finish('canvas',j%3===2?white:sea)
   box(inside,.076,.677,.38,5.135*s,1.343,z,shirt)
   for(const v of [-1,1])box(inside,.089,.248,.16,5.13*s,1.522,z+.239*v,shirt).rotation.x=.34*v
   box(inside,.083,.61,.045,5.125*s,1.341,z-.104,gold)
  }
  wall(5.285*s,-15.29,1.04,6)
  for(let i=-2;i<=2;i++)box(inside,.089,.084,3.8,3.264*s+i*.113,.467,-15.41,timber)
  for(const v of [-1,1])box(inside,.477,.43,.068,3.264*s,.216,-15.41+v*1.39,iron)
  wall(3.264*s,-15.41,.56,3.8,false)
 }
 box(inside,3.36,2.16,.109,0,1.747,-18.675,timber)
 poster(inside,3.206,2.014,0,1.747,-18.601,tactics())
 label(inside,'TAKTİK',1.38,.26,0,3.124,-18.701,navy,white)
 hot(0,-17.73,'study','Taktik çalış · 65 dk',1.47)
 batch(inside);combineInterior(inside);batch(p)
 return inside
}

// The three desks are off the main aisle. Staff use the same gaze and
// greeting animations as the other people who work in town.
export function clubStaff(world){
 for(const [x,z,angle,look,i] of [
  [-71.1,-63.17,0,'blue',1],[-76.5,-67.7,1.3,'trainer',4],[-72.05,-73.85,-1.16,'denim',2],
  [-66.24,-57.52,.91,'suit',0],[-72.14,-60.06,-.63,'suit',3]
 ]){
  world.npc(x,z,i,angle,false,look)
  world.walkers.at(-1).staff={angle}
  if(look==='suit')world.walkers.at(-1).guard=true
  world.wall(x,z,.45,.45,false)
 }
 world.hotSpot(-76.3,-67.7,'physio','Dilan · Fizyoterapist',1.88)
 world.hotSpot(-72.25,-73.85,'kitman','Orhan · Malzemeci',1.62)
}

// Routes are kept at the same grade as the neighbourhood, with open crossings
// through the railings. These coordinates also define the gaps for navigation.
export function approach(world,p){
 floor(p,106.2,119,-115,-.021,-58.25,finish('lawn','#c6ce95',24,27))
 floor(p,20,118.5,-72,-.013,-58.25,finish('stone','#ddd5be',5,30))
 const hedge=new Leaves()
 const wood=finish('timber','#a05f35'),steel=finish('enamel',navy)
 function railing(x,a,b){
  const z=(a+b)/2,d=b-a
  box(p,.31,.38,d,x,.19,z,'#c6c8c4')
  for(const y of [.42,1.02])box(p,.092,.073,d,x,y,z,steel)
  const count=Math.ceil(d/2.4)
  for(let j=0;j<=count;j++)box(p,.084,1.05,.077,x,.54,a+d*j/count,steel)
  world.wall(x,z,.36,d,false)
 }
 for(const [a,b] of [[-117,-94],[-90,-78.6],[-58,-57],[-51,-23],[-19,-.7]])railing(-81.58,a,b)
 for(const [a,b] of [[-117.65,-57],[-51,1.3]])railing(-62.25,a,b)
 for(const z of [-92,-54,-21.06]){
  const d=z===-54?5.64:3.55
  floor(p,19.91,d,-72,-.006,z,finish('plaza','#d8b898',7,1))
  for(const s of [-1,1]){
   box(p,19.93,.013,.118,-72,.001,z+s*(d/2-.182),navy)
   box(p,19.91,.014,.054,-72,.001,z+s*(d/2-.314),gold)
   for(const x of [-63.67,-80.34]){
    const at=z+s*d*.611
    box(p,.44,1.43,.44,x,.715,at,steel)
    box(p,.39,.225,.39,x,1.49,at,flat('#ffedc6',1.43))
    box(p,.456,.086,.456,x,1.647,at,steel)
    world.wall(x,at,.47,.47)
   }
  }
 }
 world.access=buildGate(world,p,crest())
 // Timber fins mark the club gate from the neighbourhood side.
 for(const s of [-1,1]){
  box(p,.68,4.63,.71,-64,2.315,-54+s*2.81,steel)
  for(let i=-1;i<=1;i++)box(p,.134,4.03,.096,-63.6,2.02,-54+s*2.81+.19*i,wood)
  world.wall(-64,-54+s*2.81,.86,.71)
 }
 box(p,.79,1.24,7,-64,4.65,-54,navy)
 box(p,.848,.064,7.04,-64,4.035,-54,gold)
 label(p,'BEBEK   SPOR   KULÜBÜ',5.9,.67,-63.58,4.81,-54,navy,white,PI/2)
 label(p,'TAKIM   SAHASI   ›',4.02,.55,-64.42,4.64,-54,navy,gold,-PI/2)
 for(const [z,d] of [[-105,16],[-83,7],[-10,10]]){
  for(const x of [-79,-65]){
   box(p,2.19,.31,d,x,.145,z,white)
   box(p,1.95,.1,d-.18,x,.272,z,'#534738')
   world.wall(x,z,2.19,d,false)
   for(let i=0;i<d;i++)hedge.bush(x,.31,z-d/2+i+.5,.777,.9,15,i+z,sage)
  }
 }
 hedge.finish(p,false)
 const signX=-81.58,signZ=-56.788
 box(p,.127,2.84,.113,signX,1.42,signZ,steel)
 box(p,.108,1.02,3.34,signX,2.462,signZ,steel)
 label(p,'KULÜP   BİNASI    ›',3.14,.433,signX+.069,2.688,signZ,navy,white,PI/2)
 label(p,'‹    ORTA    SAHA',3.14,.433,signX+.069,2.24,signZ,navy,gold,PI/2)
 world.wall(signX,signZ,.23,.23)
 for(const z of [.68,-117.13]){
  box(p,105,.54,.29,-115,.246,z,'#c6c8c4')
  for(const y of [.56,1.27])box(p,105,.069,.074,-115,y,z,steel)
  for(let x=-167;x<=-63;x+=2)box(p,.098,1.26,.083,x,.628,z,steel)
  world.wall(-115,z,105,.32,false)
 }
 batch(p)
}
