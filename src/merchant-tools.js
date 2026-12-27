import {T,PI,group,box,cyl,beam,mesh,ell,finish,sin,cos,random} from './engine.js'
import {houseplant} from './houseplants.js'
import {boots} from './kit-room.js'
import {espressoMachine,pitch,spoutZ,trayY} from './espresso-machine.js'
import {morningBread} from './bakery.js'

const ivory='#f7e9c6',ink='#1b3734',red='#b73a22'
const brass=()=>finish('bronze','#ddb065')
const metal=()=>finish('polished','#c6cdc8')

function stringBag(q,x,y,z,side){
 const wrap=finish('paper',side?'#e6b981':'#c98f5d'),w=.309
 const a=group(q,x,y,z)
 a.rotation.y=side?.125:-.172
 box(a,w,.332,.168,0,.166,0,wrap,.011)
 for(const s of [-1,1])box(a,w,.103,.014,0,.376,s*.048,wrap).rotation.x=-s*.697
 box(a,w+.006,.028,.066,0,.43,.01,finish('paper','#d09c65'))
 box(a,.06,.07,.012,0,.399,.046,red).rotation.x=-.463
 cyl(a,.082,.082,.007,0,.185,.084,ink,22).rotation.x=PI/2
 for(const s of [-1,1]){
  beam(a,[0,.124,.09],[s*.026,.231,.09],.002,ivory,5)
  for(let i=0;i<4;i++)ell(a,.013,.006,.005,s*(.011+.006*i),.164+i*.018,.091,ivory,6).rotation.z=-.417*s
 }
}
function bakery(q){
 const tin=metal(),tray=brass()
 const p=group(q,1.052,0,-.022)
 p.rotation.y=-.042
 box(p,1.169,.04,.542,0,.024,0,tray,.014)
 box(p,1.148,.009,.53,0,.047,0,finish('canvas','#fff0c5'))
 for(let j=0;j<4;j++)for(const s of [-1,1]){
  box(p,1.141,.003,.007,0,.053,s*(.207+.011*j),j%2?'#ab543b':'#dd8061')
 }
 for(const s of [-1,1]){
  box(p,1.172,.047,.014,0,.051,s*.27,tray)
  box(p,.016,.049,.549,s*.58,.051,0,tray)
  beam(p,[s*.636,.094,-.104],[s*.636,.094,.104],.009,tray)
  for(const d of [-1,1])beam(p,[s*.58,.05,d*.109],[s*.636,.094,d*.104],.009,tray)
 }
 for(const x of [-.148,.426])morningBread(p,x,.055,-.116,x<0?.823:.343,3)
 morningBread(p,-.036,.054,.109,1.131,1)
 const tongs=group(q,1.889,.142,.039)
 tongs.rotation.y=1.519
 for(const s of [-1,1]){
  beam(tongs,[-.163,0,0],[.163,.011,s*.039],.01,tin)
  ell(tongs,.066,.012,.034,.171,.011,s*.035,tin,9)
 }
 stringBag(q,-1.807,.002,-.132,true)
 stringBag(q,-1.613,.002,.107,false)
 const pin=group(q,-.204,.057,-.064)
 pin.rotation.y=-.33
 cyl(pin,.046,.046,.281,0,0,0,finish('timber','#de9c55'),14).rotation.z=PI/2
 for(const s of [-1,1])cyl(pin,.019,.021,.069,s*.172,0,0,tray).rotation.z=PI/2
 for(let j=0;j<26;j++){
  const x=.086+.212*random(j),z=.217*random(j+29)
  ell(q,.004,.003,.009,x,.005,z,j%5?ivory:'#e99546',5).rotation.y=7.33*j
 }
 // A folded apron with a red selvedge.
 for(let i=0;i<3;i++){
  box(q,.287,.039,.469,1.888,.026+i*.039,-.014,finish('canvas','#ffd9a4'),.012)
  box(q,.287,.019,.473,1.888,.029+i*.039,-.013,red)
 }
}

function coffee(q){
 const chrome=metal(),ceramic=finish('enamel',ivory),gilt=brass()
 const machine=group(q,.847,-.977*.767,7.26*.767-.384)
 machine.scale.setScalar(.767)
 espressoMachine(machine,null,machine,true)
 for(let k=0;k<3;k++){
  const x=(k-1)*pitch
  cyl(machine,.081,.079,.012,x,trayY+.008,spoutZ,ceramic,22)
  cyl(machine,.058,.042,.091,x,trayY+.062,spoutZ,ceramic,24)
  cyl(machine,.051,.051,.006,x,trayY+.105,spoutZ,k===1?'#64331c':'#7e705d',21)
  mesh(machine,new T.TorusGeometry(.03,.006,6,16),ceramic,x+.057,trayY+.066,spoutZ)
 }
 const mill=group(q,-1.559,0,-.018)
 mill.rotation.y=.366
 const shell=finish('enamel','#4b3328')
 box(mill,.268,.049,.278,0,.026,0,shell,.016)
 cyl(mill,.091,.1,.344,0,.189,-.057,shell,18)
 cyl(mill,.119,.118,.062,0,.341,-.061,gilt,22)
 cyl(mill,.129,.07,.18,0,.468,-.061,'#60412e',18)
 for(let j=0;j<41;j++){
  const a=2.399*j,y=.011+.014*(j%12),d=.071+.316*y
  ell(mill,.017,.018,.011,sin(a)*d,.378+y,cos(a)*d-.061,j%3?'#563025':'#8e5531',6)
 }
 cyl(mill,.13,.13,.031,0,.569,-.061,chrome,20)
 cyl(mill,.039,.039,.033,0,.591,-.061,shell,18)
 box(mill,.092,.117,.117,0,.26,.058,chrome,.014)
 cyl(mill,.067,.053,.088,0,.091,.066,gilt)
 const brassPot=group(q,1.599,0,-.082)
 cyl(brassPot,.071,.111,.139,0,.072,0,gilt,24)
 cyl(brassPot,.084,.07,.044,0,.159,0,gilt,24)
 cyl(brassPot,.075,.073,.006,0,.181,0,ink,24)
 beam(brassPot,[.066,.133,0],[.197,.226,.104],.013,gilt)
 beam(brassPot,[.174,.211,.089],[.298,.296,.176],.019,shell)
}

function flowers(q){
 const metalwork=metal(),gilt=brass()
 const pot=group(q,.839,.001,-.034)
 pot.scale.setScalar(.535)
 houseplant(pot,'plant')
 const cloth=finish('canvas','#e6c899')
 for(let i=0;i<3;i++){
  const x=[.222,.381,.317][i],z=[-.104,-.092,.168][i],w=[.194,.155,.123][i]
  cyl(q,.073,.073,w,x,w*.5,z,i===0?cloth:i===1?red:'#4a6b45',14)
  for(const y of [.012,w-.009])cyl(q,.078,.078,.014,x,y,z,gilt,16)
  cyl(q,.022,.022,.006,x,w+.001,z,ink,9)
 }
 for(const s of [-1,1]){
  const y=s>0?.015:.022
  mesh(q,new T.TorusGeometry(.032,.006,7,14),red,1.159,y,.143+.03*s).rotation.x=PI/2
  beam(q,[1.135,y,.143+.032*s],[.956,y,.143-.023*s],.007,metalwork)
 }
}
function pottery(q){
 const pot=group(q,.95,.001,-.068)
 pot.scale.setScalar(.809)
 houseplant(pot,'cactus')
 const paints=['#297c78','#da9146','#7b3038','#3172a4']
 const x=1.532,z=-.02
 cyl(q,.091,.077,.186,x,.099,z,finish('enamel',ivory),19)
 for(const y of [.058,.084,.11])cyl(q,.089,.09,.014,x,y,z,'#225676',18)
 cyl(q,.086,.087,.005,x,.193,z,ink,18)
 for(let j=0;j<17;j++){
  const a=j*2.4,r=.096+.037*random(j),v=.292+.156*random(j+27)
  const pos=k=>[x+sin(a)*r*k,.071+(v-.071)*k,z+cos(a)*r*k]
  beam(q,pos(0),pos(.823),.007,finish('timber','#ae6841'),6)
  beam(q,pos(.81),pos(.954),.011,metal(),6)
  ell(q,.012,.027,.013,...pos(.994),paints[j%4],7).rotation.z=-sin(a)*.305
 }
 const board=group(q,.344,.021,.066)
 board.rotation.y=.263
 cyl(board,.225,.206,.041,0,0,0,finish('timber','#9c693d'),30)
 for(let j=0;j<6;j++){
  const x=sin(j*PI/3)*.124,z=cos(j*PI/3)*.124
  cyl(board,.059,.039,.048,x,.046,z,ivory,14)
  cyl(board,.052,.052,.008,x,.067,z,finish('enamel',paints[j%4]),14)
 }
}
function sports(q){
 const stand=group(q,.287,0,.056)
 stand.rotation.y=-.469
 box(stand,.39,.034,.382,0,.022,0,finish('enamel','#243641'),.012)
 box(stand,.392,.007,.389,0,.021,0,brass())
 const pair=group(stand,0,-.425,-.215)
 boots(pair,4,finish('canvas','#ffb65a'))
 for(let i=0;i<4;i++){
  const x=1.149,z=.123-.082*i
  cyl(q,.051,.049,.12,x,.074,z,['#e78c3c','#bc2b30','#116a74',ink][i],16)
  for(const y of [.016,.137])cyl(q,.056,.056,.012,x,y,z,ivory,14)
 }
}

export function craftCounter(p,s){
 if(s.id==='books')return
 const q=group(p,0,1.032,-2.88)
 ;({bakery,florist:flowers,roastery:coffee,pottery,sports})[s.id](q)
}
