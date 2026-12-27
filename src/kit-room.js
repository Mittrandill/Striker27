import {PI,group,box,beam,cyl,ell,finish,poster,canvasMat,flat,label,batch,blob} from './engine.js'
import {kitSheet,hangKit} from './hanging-shirt.js'
import {drawTactics} from './touchline-board.js'
import {clubs} from './data.js'
import {roleSlot,selectedSystem} from './formations.js'

const navy='#112a39',sea='#106875',ivory='#fff0d6',gold='#d1a768'
export function boots(q,i,trim=null){
 const leather=finish('suede',['#24364b','#fa7852','#d8e0d4','#98c65d','#079886'][i%5])
 const sole=finish('rubber','#142539'),laces=finish('canvas',ivory)
 for(const s of [-1,1]){
  const x=.105*s
  ell(q,.077,.028,.157,x,.504,.223,sole,9)
  ell(q,.077,.055,.142,x,.538,.232,leather,10)
  ell(q,.067,.079,.094,x,.568,.169,leather,9)
  ell(q,.047,.017,.056,x,.638,.15,sole,9)
  for(let j=0;j<4;j++)beam(q,[x-.029,.627-.009*j,.203+.022*j],[x+.029,.627-.009*j,.21+.022*j],.004,trim&&s>0?trim:laces,4)
  for(const k of [-1,1])for(const r of [-1,1])cyl(q,.01,.008,.023,x+k*.042,.477,.218+r*.088,sole,6)
 }
}
function stores(q,i){
 const tape=finish('canvas','#ded4c0'),caramel=finish('suede','#9e6742')
 for(let j=0;j<3;j++){
  box(q,.347,.082,.294,-.164,.524+.078*j,.218,j===1?caramel:tape,.023)
  box(q,.021,.082,.302,-.272,.524+.078*j,.218,navy)
 }
 for(let j=0;j<2;j++){
  const x=.144+.137*j
  cyl(q,.059,.063,.247,x,.586,.239,finish('enamel',j?sea:gold),12)
  cyl(q,.056,.056,.034,x,.731,.239,navy,12)
  cyl(q,.016,.023,.037,x,.762,.239,ivory,10)
 }
 box(q,.824,.064,.432,0,.882,.174,caramel)
 if(i===11){
  box(q,.661,.265,.296,0,1.058,.21,finish('canvas',sea),.079)
  for(const s of [-1,1]){
   box(q,.036,.274,.291,.169*s,1.058,.2,navy)
   beam(q,[s*.242,1.126,.227],[s*.095,1.296,.223],.012,navy,6)
  }
  beam(q,[-.095,1.296,.223],[.095,1.296,.223],.016,navy)
  label(q,'A A C',.263,.079,0,1.061,.384,sea,ivory)
 }else{
  for(let j=0;j<3;j++){
   const x=(j-1)*.237
   cyl(q,.109,.11,.682,x,1.258,.21,finish('rubber',[sea,'#c05532',gold][j]),12)
   for(const s of [-1,1])cyl(q,.111,.111,.037,x,1.251+s*.219,.21,navy,12)
   cyl(q,.081,.081,.014,x,1.598,.21,navy,12)
  }
 }
 label(q,['DEPLASMAN','ANTRENMAN','KORUMA'][i-11],.734,.118,0,2.103,.389,navy,ivory)
}

function board(q,c,roster){
 const rail=finish('bronze','#c6aa70'),steel=finish('enamel','#365462')
 box(q,3.547,2.428,.147,0,1.687,-18.609,steel)
 box(q,3.413,2.361,.101,0,1.688,-18.503,rail)
 const sheet=canvasMat(1280,896,()=>{},false)
 poster(q,3.271,2.291,0,1.688,-18.447,sheet)
 box(q,3.559,.057,.182,0,.488,-18.447,rail)
 for(let i=0;i<3;i++)cyl(q,.026,.026,.232,-1.423+.289*i,.543,-18.416,[navy,sea,'#a72b33'][i],9).rotation.z=PI/2
 box(q,.26,.071,.095,1.341,.549,-18.424,navy,.019)
 label(q,'T A K T İ K',1.437,.27,0,3.157,-18.706,navy,ivory)
 let old
 return (route='')=>{
  const shape=selectedSystem(c)
  if(old===shape+':'+route)return
  old=shape+':'+route
  drawTactics(sheet.map.image.getContext('2d'),clubs[c.club],shape,roster,route?{slot:roleSlot(c.role),plan:route}:null)
  sheet.map.needsUpdate=true
 }
}

export function kitRoom(inside,c){
 const {order,ink,roster}=kitSheet(c)
 const rack=group(inside),fine=group(inside)
 // These two items leave the locker. Keep the nameplate on the first
 // quad and isolate them from the static room batch.
 const mine=group(inside),shoes=group(mine)
 mine.visible=false
 let jersey
 const shell=finish('paint',navy),wood=finish('timber','#ae7147'),metal=finish('bronze','#b29f7b')
 const shade=finish('rubber','#172329')
 const salt=finish('enamel','#ddd5bd'),led=flat('#fff8e3',1.43)
 for(const s of [-1,1]){
  for(let j=0;j<7;j++){
   const i=(s+1)*3.5+j
   const z=-12.744-j*.856
   const q=group(rack,s*5.265,0,z)
   q.rotation.y=-s*PI*.5
   box(q,.837,2.291,.137,0,1.149,-.069,shell)
   box(q,.839,.345,.511,0,.206,.161,wood)
   box(q,.721,.268,.043,0,.221,.434,shade)
   box(q,.204,.032,.024,0,.279,.471,metal)
   for(const h of [.437,2.211])box(q,.841,.061,.557,0,h,.163,wood)
   box(q,.041,2.314,.567,-.422,1.165,.163,wood)
   if((s>0&&!j)||(s<0&&j===6))box(q,.041,2.314,.567,.422,1.165,.163,wood)
   box(q,.029,2.304,.031,-.421,1.164,.451,metal)
   box(q,.777,.037,.059,0,2.168,.28,led)
   beam(q,[-.424,1.873,.197],[.424,1.873,.197],.014,metal,7)
   if(i<11){
    if(i===4){
     mine.position.copy(q.position)
     mine.rotation.copy(q.rotation)
     jersey=hangKit(q,ink,i,mine)
     boots(shoes,order[i].number)
     batch(shoes)
    }else{
     hangKit(q,ink,i)
     const pair=group(fine,s*5.265,0,z)
     pair.rotation.y=q.rotation.y
     boots(pair,order[i].number)
    }
   }else stores(q,i)
  }
  for(let i=-2;i<=2;i++){
   const x=3.264*s+i*.113
   box(rack,.103,.074,3.856,x,.467,-15.41,wood,.012)
   for(const v of [-1,1])cyl(rack,.013,.013,.011,x,.506,-15.41+v*1.39,metal,7)
  }
  for(const v of [-1,1]){
   const z=-15.41+v*1.39
   box(rack,.537,.069,.148,3.264*s,.388,z,shell)
   for(const k of [-1,1]){
    const x=3.264*s+.19*k
    box(rack,.052,.366,.066,x,.193,z,shell)
    box(rack,.071,.032,.083,x,.031,z,shade)
   }
  }
  for(let j=0;j<3;j++){
   box(rack,.467,.063,.391,s*3.264,.542+j*.058,-16.633,finish('canvas',j===1?sea:ivory),.024)
   box(rack,.469,.066,.026,s*3.264,.542+j*.058,-16.507,j===1?salt:metal)
  }
  blob(inside,3.264*s,.019,-15.41,1.356,5.164,.638)
  blob(inside,5.072*s,.018,-15.31,1.554,8.788,.698)
 }
 const update=board(rack,c,roster)
 update()
 batch(rack,true)
 batch(fine,true)
 inside.userData.kit=(out,plan)=>{
  mine.visible=true
  shoes.visible=!out
  jersey.geometry.setDrawRange(0,out?6:Infinity)
  update(plan)
 }
 return ()=>inside.userData.kit(c.outfit==='kit')
}
