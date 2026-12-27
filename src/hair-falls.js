import {Vector3} from 'three'
import {braid} from './flowing-hair.js'

const {PI,sin,cos,abs,max,min}=Math
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
const mm=(x,y,z)=>new Vector3(.001*x,.001*y,.001*z)

export const longCuts={
 knot:[14.87,5.6,39,65,0],
 bow:[16.16,7.48,27,65,.39],
 pony:[17.12,7.43,32,66,0],
 highbun:[17.55,9.68,33,66,0],
 plait:[16.47,9.6,26,64,.2],
 loose:[24.41,15.69,24,64,.79],
 flow:[25.13,11.73,28,65,1.74],
 page:[17.5,12.81,23,64,.83],
 bangs:[21.92,13.7,21,65,3.39],
 round:[26.28,15.7,26,65,.19],
 bobtail:[21.8,15.4,23,67,.31],
 bobcut:[23.56,13.82,24,65,.21],
 bob:[21.07,13.33,25,63,.37],
 straight:[21.86,15.4,23,66,1.57]
}

const tails={
 // Ear, nape and variation in the ends (millimetres). The wave argument
 // controls both bending and the amount of curl towards the jaw.
 loose:[171,194,27,1],
 flow:[38,97,21,1.26],
 bob:[97,91,12,.37],
 bobtail:[119,47,12,.36],
 bobcut:[72,76,16,.62],
 round:[92,69,9,.48],
 page:[50,57,14,.18],
 bangs:[132,141,13,.42],
 straight:[155,167,14,.14],
 mullet:[53,139,26,1.11],
 highbun:[101,128,21,.84]
}

// The layers at the ear hang from different heights on the temporal
// bone. Beyond the widest point they follow gravity instead of the
// contour of the skull, with individually staggered, tapered ends.
function cascade(c){
 const {sample,rand,range,cut,volume,add,line,side}=c
 const [ear,nape,length,wave]=tails[cut]
 const mullet=cut==='mullet',tucked=cut==='flow',rounded=cut==='round'
 const minYaw=mullet?1.73:tucked?1.24:cut==='highbun'?1.36:.974
 const count=mullet?122:tucked?126:176
 const k=range(-PI,PI)
 for(let i=0;i<count;i++){
  const sign=i%2?1:-1
  const x=(i+rand())/count
  const yaw=sign*mix(minYaw,PI+.052,x)
  const facing=1-smooth(1.06,1.92,abs(yaw))
  const aft=smooth(1.62,2.86,abs(yaw))
  const phase=6.22*yaw+k+range(-.79,.79)
  const undercoat=i%5===0||i%5===3
  const fullness=(undercoat?.367:1)*volume
  const lift=range(4.34,11.13)*fullness
  const sweep=sign*(tucked?.47:mullet?.18:.05)-side*wave*.079*cos(phase)
  const start=range(25,35)
  const mid=mix(14,18.31,aft)
  const knots=[
   sample(yaw-sweep,start,-3.71),
   sample(yaw-sweep*.87,mix(start,mid,.29),lift*.46),
   sample(yaw-sweep*.39,mix(start,mid,.71),lift),
   sample(yaw,mid,lift*.77)
  ]
  const p=knots[3]
  const span=max(.081+.007*aft,Math.hypot(p.x,p.z))
  const drop=mix(ear,nape,cut==='bobtail'?smooth(1.09,2.5,abs(yaw)):aft)
   +length*(.54*cos(phase)+range(-.64,.67))+(volume-1)*18.6
  const floor=min(p.y-.036,line-.001*drop)
  const move=range(-.094,.097)+sign*(rounded&&facing?-.21:tucked?.17:.028)
  for(let j=1;j<=6;j++){
   const t=j/6
   const curl=wave*sin(phase+7.93*t)
   const angle=yaw+t*move+.066*t*curl
   const bounce=(rounded?18.8:8.96)*sin(PI*t)
   const flare=(tucked?1.17:mullet?-8.3:rounded?-14.52:-11.63)*t*t+curl*8.72*t
    +smooth(.68,1,t)*6.23*cos(phase*1.67)
   const r=span+.001*(lift*.48+bounce+flare+2.7)*smooth(0,.39,t)
   const q=new Vector3(r*sin(angle),mix(p.y,floor,t),r*cos(angle))
   if(drop>126){
    q.x+=sign*t**3*facing*.012
    q.z-=t**3*(.026*aft-.019*facing)
   }
   knots.push(q)
  }
  const radius=range(2.8,5.89)*(undercoat?1.39:1)
  add(knots,radius,(undercoat?.672:1)*range(.67,1.18),{flat:undercoat?.79:.49,steps:19,faces:5,tip:range(.76,.931)})
 }
}

function faceFrame(c){
 const {cut,skin,ring,rand,range,add,line,side}=c
 const fringe=['page','straight','bangs'].includes(cut)
 const short=['bobcut','page','round'].includes(cut)
 const offset=cut==='bobtail'?.354:cut==='bobcut'?-.268:fringe?.018:.116
 const flow=cut==='flow'
 for(let i=0;i<77;i++){
  const sign=i%2?1:-1
  const t=(i+rand())/77
  const lift=range(5.47,12.44)
  const wave=sin(8.71*t+offset)
  const shift=range(-.05,.05)
  const split=offset*(1-t*.94)
  const v=mix(fringe?1.014:.815,2.19,t)+shift
  const end=sign*(.878+.053*wave+shift+.119*t)
  const x=n=>mix(split,end,n)
  const fall=flow?.21:-.034+.07*wave
  const path=[
   skin(split,v-.043,-3.49,7),
   skin(x(.194),v+.061+shift,lift*.67,10),
   skin(x(.391),v+.063,lift,12),
   skin(x(.607),v+.04,lift*.96,13)
  ]
  if(t<.51){
   const sweep=flow?.19:.061
   const angle=.866+t*.938+sweep+shift
   const reach=.019+.033*t
   const y=line-(flow?.024:short?.056:.105)+.017*wave
   const p=skin(sign*.662,v+fall,lift*.75,12)
   const bound=path.at(-1)
   p.y=min(p.y,bound.y-.003)
   p.x+=side*sign*.0046
   path.push(p)
   const edge=ring(angle*sign,15.68,0,0)
   const turn=side*sign
   const s=new Vector3(turn*(.079+shift*.073),min(p.y-.023,line+.058+reach*.39),min(edge.z+.008,p.z))
   path.push(s)
   const drift=angle+(flow?.29:.123)
   path.push(new Vector3(turn*(.089+.006*wave),min(s.y-.017,line+.017),.086*cos(drift)+.004))
   path.push(new Vector3(turn*(.09+.006*wave),mix(line+.005,y,.57),.084*cos(drift)+.004*wave))
   path.push(new Vector3(turn*(.081+.006*wave),y+.009*wave,.085*cos(drift)+.007*wave))
  }else{
   path.push(skin(end,v+fall,lift*.55,12))
   path.push(skin(sign*1.15,v+.073,-3.42,11))
  }
  add(path,range(2.92,5.38),range(.67,1.23),{steps:19,flat:.57,tip:.918})
 }
 if(!fringe)return
 for(let i=0;i<54;i++){
  const u=2*(i+rand())/54-1
  const phase=sin(u*7.49)
  const yaw=u*.754
  const swing=cut==='page'?.097*phase-.144:range(-.047,.066)
  const fall=cut==='bangs'?27-5*abs(u):cut==='straight'?31:18-6*phase
  const length=fall+range(-3.7,4.32)
  const end=ring(yaw+swing,3.68,-length,12.34)
  end.y=max(line+.012,end.y)
  add([skin(.49*u,1.52,-2),skin(.59*u,1.18,3.79),
   ring(yaw,15.45,7.2,5.46),ring(yaw+swing*.41,9.81,2.9,9.8),
   ring(yaw+swing*.84,5.8,-length*.42,11.65+phase),end],
   range(2.85,5.63),range(.64,1.26),{flat:.42,steps:13,tip:range(.769,.91)})
 }
}

// Pull a section back to its actual binding point. The shaded band, knot
// and loose tails all share that point when changing head shape or size.
function bound(c){
 const {cut,volume,side,rand,range,skin,ring,add,sample,line}=c
 const high=cut==='highbun',low=cut==='bow'||cut==='plait'
 const pony=cut==='pony'
 const axis=new Vector3(0,high?.919:low?-.071:pony?.466:.816,-1).normalize()
 const anchor=sample(PI,high?28:low?11:pony?21:26,5)
 const width=new Vector3(side,0,0)
 const radial=width.clone().cross(axis).normalize()
 const base=anchor.clone().addScaledVector(axis,pony?.009:-.006)
 function around(origin,a,r,h){
  return origin.clone().addScaledVector(width,r*.001*cos(a)).addScaledVector(radial,.001*r*sin(a)).addScaledVector(axis,.001*h)
 }
 for(let i=0;i<104;i++){
  const a=(i+rand())/104*PI*2-PI,front=1-smooth(.59,1.49,abs(a))
  const lift=range(3.8,9.13)
  const target=around(anchor,a,range(6,15),5)
  const knots=[]
  if(front>.43){
   const u=a*.682
   knots.push(ring(a,range(4.1,9.68),-2,-2.4),ring(a,13.51,3.4,2.5),
    skin(u,1.21,lift,11),skin(u*.91,1.54,lift),skin(u*.71,1.89,lift*.82))
   if(low||pony)knots.push(skin(u*.63,2.31,lift*.61),skin(u*.46,low?2.81:2.48,lift*.38))
  }else{
   const start=range(6.48,13.61)
   const step=(Math.sign(a)*PI-a)
   const end=low?12.5:pony?20.87:high?26.3:24.8
   for(let k=0;k<=5;k++){
    const t=k/5
    knots.push(sample(side*(a+step*t*.86),mix(start,end,t)+(low?3.73:1.71)*sin(PI*t),
     lift*sin(t*PI*.94)-3.43*smooth(.22,0,t)))
   }
  }
  knots.push(target,anchor.clone())
  add(knots,range(3.41,6.31),range(.64,1.21),{steps:18,faces:5,flat:.41,tip:.94})
 }
 for(let i=0;i<3;i++){
  const path=[]
  for(let j=0;j<=14;j++)path.push(around(anchor,j*PI/7,14.47+sin(j)*.41,4.8+i*2.54))
  add(path,1.98,.235,{steps:21,curl:true,flat:.88,end:.79})
 }
 if(pony){
  for(let i=0;i<64;i++){
   const a=(i+rand())/64*PI*2
   const spread=range(.31,1.02)*(.67+.33*volume)
   const x=cos(a)*spread,z=sin(a)*spread
   const tip=range(168,238)
   const phase=range(.34,2.62)
   const p=around(base,a,9.83*spread,0)
   const fall=range(.68,1.18)
   const knots=[anchor,p]
   for(let j=1;j<=10;j++){
    const t=j/10
    const flick=sin(6.67*t+phase)*t
    const drift=mm(x*(13+12*t)+10.92*flick,24.7*sin(PI*t)+z*9-tip*t**1.9,
     -(41+11*z)*(1-(1-t)**3)-z*6.3-14*t*fall-14.82*sin(4.2*t)*fall+13*flick)
    knots.push(p.clone().add(drift))
   }
   add(knots,range(3.14,6),range(.58,1.24),{steps:23,tip:.824+.056*cos(a*9),flat:.67})
  }
 }else if(cut==='plait'){
  const path=[]
  for(let j=0;j<=75;j++){
   const t=j/75
   path.push(anchor.clone().add(mm(side*25*t*t,-188*t,-32*sin(t*2.8)-18*t)))
  }
  braid(c,path,11.78,5.21,3,.94,true)
  const tail=path.at(-1)
  for(let j=0;j<23;j++){
   const phase=j*2.39
   const x=sin(phase)*5.3,z=cos(phase)*5.3
   add([tail.clone().add(mm(x,9,z)),tail.clone().add(mm(.61*x,-1,.67*z)),
    tail.clone().add(mm(x*1.31,-13,z*1.29)),tail.clone().add(mm(x*1.37+3,range(-43,-21),z-5))],
    range(1.71,3.26),range(.67,1.03),{steps:7,tip:.83})
  }
 }else{
  const r=(low?29.1:high?31.8:25.1)*(.68+.32*volume)
  for(let i=0;i<74;i++){
   const a=(i+rand())/74*2*PI
   const shift=range(-.27,.29)
   const start=around(anchor,a,7.87,-5.12)
   const size=r*range(.81,1.214)
   const roll=range(.71,1.31)
   const knot=[start]
   for(let j=1;j<=11;j++){
    const t=j/11
    const angle=a+shift+roll*2.81*t
    const radius=sin(t*PI)*size+5.62+1.73*sin(a*4)
    const depth=size*(.56-.999*cos(PI*t)+.168*sin(5*t+3*a))
    knot.push(around(base,angle,radius,depth))
   }
   knot.push(around(base,a+3.11,2.92,9.87))
   add(knot,range(2.91,5.66),range(.56,1.31),{steps:21,flat:.69,faces:5,tip:.974})
  }
  if(high)cascade(c)
 }
}

export function longHair(c){
 if(c.cut==='mullet')cascade(c)
 else if(c.cut==='highbun'||!tails[c.cut])bound(c)
 else{
  faceFrame(c)
  cascade(c)
 }
}
