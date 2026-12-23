import {T,group,box,cyl,mesh,flat,finish,canvasMat,poster,label,batch,PI} from './engine.js'
import {tank,failure} from './maintenance.js'

const {cos,sin,min,abs}=Math
const sweep=t=>PI*(.75+1.5*t)
const cream='#eee5cb',ink='#151b1f'
function ring(p,r,t,z,m){
 return mesh(p,new T.TorusGeometry(r,t,16,r>.12?128:64),m,0,0,z)
}
function disc(p,r,z,m,h=.009){
 const o=cyl(p,r,r,h,0,0,z,m,48)
 o.rotation.x=PI/2
 return o
}
function panel(p,x,y,z,tilt=.18){
 const q=group(p,x,y,z)
 q.rotation.set(0,-PI/2,-tilt,'ZYX')
 return q
}
function wheel(parent,id,r,chrome){
 const sedan=id==='w212',mini=id==='mini'
 const q=panel(parent,0,0,0,0)
 const rim=finish(sedan?'leather':mini?'walnut':'enamel',sedan?'#22202a':mini?'#ed9957':cream)
 ring(q,r,sedan?.019:.014,0,rim)
 ring(q,r-.009,.002,-.009,chrome)
 const n=mini?3:sedan?4:2
 for(let i=0;i<n;i++){
  const arm=group(q)
  arm.rotation.z=sedan?[.09,PI-.09,1.36*PI,1.64*PI][i]:mini?2*PI*i/3+PI/6:i*PI
  box(arm,r-.018,sedan?.051:.024,.014,r*.55,0,-.008,sedan?rim:chrome,.006)
  if(sedan){
   box(arm,.066,.034,.008,.108,0,.003,finish('rubber',ink),.004)
   for(let j=-1;j<=1;j++)box(arm,.009,.002,.002,.108+j*.016,0,.008,flat(cream))
  }else if(mini){
   for(let j=0;j<4;j++){
    const cut=disc(arm,.007-j*.0008,0,ink,.002)
    cut.position.x=.05+j*.023
   }
  }else box(arm,.105,.014,.006,.09,0,.001,rim,.003)
 }
 const hub=sedan?.057:.039
 disc(q,hub,-.019,sedan?rim:chrome,.056)
 ring(q,hub*.81,.003,.01,chrome)
 disc(q,hub*.77,.011,sedan?rim:mini?ink:'#972e20')
 if(sedan){
  ring(q,.021,.0018,.016,chrome)
  for(let i=0;i<3;i++){
   const star=group(q)
   star.rotation.z=i*PI*2/3
   box(star,.0025,.021,.002,0,.01,.017,chrome)
  }
 }else label(q,mini?'MINI':'500',.042,.017,0,0,.017,null,cream)
 batch(q,true)
}

// Fixed enamel scales, independent metal bezels and pivoting hand meshes.
function dial(p,x,y,r,type,paper,chrome){
 const q=group(p,x,y,.009),clock=type==='clock'
 const fg=paper?'#362d26':'#fff0d0'
 disc(q,r+.008,-.014,finish('rubber',ink),.029)
 ring(q,r+.002,.004,.001,chrome)
 const face=canvasMat(384,384,g=>{
  g.translate(192,192)
  const grad=g.createRadialGradient(0,0,42,0,0,192)
  grad.addColorStop(0,paper?'#fff1cd':'#2d3339');grad.addColorStop(1,paper?'#c1ac85':'#09151a')
  g.fillStyle=grad;g.fillRect(-192,-192,384,384)
  g.textAlign='center';g.textBaseline='middle'
  const count=clock?60:type==='fuel'?10:40
  for(let i=0;i<=(clock?59:count);i++){
   const a=clock?i*PI/30-PI/2:sweep(i/count),major=i%5===0
   g.strokeStyle=g.fillStyle=type==='rpm'&&i>31||type==='fuel'&&i<2?'#dc4730':fg
   g.lineWidth=major?6:2.5
   g.beginPath();g.moveTo(177*cos(a),177*sin(a));g.lineTo((major?148:163)*cos(a),(major?148:163)*sin(a));g.stroke()
   if(!major)continue
   const mark=clock?i/5||12:type==='km/h'?4*i:type==='fuel'?['E','½','F'][i/5]:i/5
   g.font='bold 31px Arial'
   g.fillText(String(mark),121*cos(a),121*sin(a))
  }
  if(!clock){
   g.font='bold 23px Arial';g.fillStyle=fg
   g.fillText(type==='rpm'?'×1000':type==='fuel'?'L':type,0,63)
  }
 })
 mesh(q,new T.CircleGeometry(r,56),face,0,0,.003,false)
 const needle=(l,z)=>{
  const pin=group(q,0,0,z)
  box(pin,l*r,r*.041,.001,r*(l/2-.13),0,0,flat(clock?fg:'#e33b23'))
  return pin
 }
 const hand=needle(.99,.006),minute=clock?needle(.72,.008):null
 disc(q,r*.083,.009,chrome,.004)
 hand.name=type==='km/h'?'speedometer':type==='rpm'?'tachometer':type
 return fraction=>{
  hand.rotation.z=clock?PI/2-fraction*PI/30:-sweep(min(1,fraction))
  if(minute)minute.rotation.z=PI/2-fraction*PI/360
 }
}

export function classicCabin(local,steering,id,car){
 const sedan=id==='w212',mini=id==='mini',trim=finish('polished','#b2b5b6')
 const leather=finish('leather',sedan?'#292529':'#272620')
 const dash=finish(sedan||mini?'walnut':'enamel',sedan?'#ac7146':mini?'#e29558':'#87c7b1')
 wheel(steering,id,car.wheel[4],trim)
 const g=group(local)
 box(g,.22,.497,car.width*.85,.677,.412,0,leather,.038)
 box(g,.83,.065,car.width*.85,.226,.334,0,leather)
 const board=panel(g,sedan?.493:mini?.55:.561,sedan?.834:.744,0)
 const width=sedan?1.48:mini?1.186:1.089
 box(board,width,.182,.041,0,0,-.023,dash,.016)
 box(board,width,.039,.081,0,.104,-.024,leather,.017)
 for(const y of [-.086,.084])box(board,width-.016,.006,.005,0,y,0,trim,.002)
 const dialAt=(q,x,y,r,type,paper=false)=>dial(q,x,y,r,type,paper,trim)
 let speed,tach,fuel,clock,lights
 if(sedan){
  const cluster=panel(g,.432,.923,-.36,.26)
  box(cluster,.392,.108,.118,0,.038,-.052,leather,.035)
  box(cluster,.411,.179,.078,0,-.009,-.042,leather,.035)
  speed=dialAt(cluster,0,0,.060,'km/h')
  tach=dialAt(cluster,-.128,-.008,.046,'rpm')
  fuel=dialAt(cluster,.128,-.008,.046,'fuel')
  clock=dialAt(board,0,.03,.034,'clock')
  for(const x of [-.106,.106,-.654]){
   box(board,.118,.063,.018,x,.031,.006,trim,.008)
   box(board,.111,.055,.008,x,.031,.014,ink,.004)
   for(let j=-2;j<=2;j++)box(board,.104,.003,.009,x,.031+j*.009,.018,'#515155')
   box(board,.017,.006,.014,x,.031,.021,trim,.003)
  }
  lights=group(cluster,0,-.041,.016)
 }else if(mini){
  const centre=panel(g,.48,.797,-.049,.27)
  centre.rotation.y+=.19
  box(centre,.236,.207,.128,0,-.013,-.071,leather,.062)
  speed=dialAt(centre,0,0,.084,'km/h',true)
  const pods=panel(g,.505,.813,.319,.37)
  box(pods,.203,.113,.1,0,0,-.052,leather,.046)
  fuel=dialAt(pods,.048,0,.039,'fuel')
  tach=dialAt(pods,-.048,0,.039,'rpm')
  lights=group(centre,0,-.053,.017)
  label(board,'COOPER',.128,.028,-.357,.008,.004,null,cream)
 }else{
  const instrument=panel(g,.51,.853,-.25,.36)
  disc(instrument,.09,-.048,finish('enamel',cream),.094)
  speed=dialAt(instrument,0,0,.071,'km/h',true)
  lights=group(instrument,0,-.044,.017)
  fuel=dialAt(board,.06,.043,.032,'fuel',true)
  label(board,'500',.093,.051,.228,0,.004,null,cream)
  box(board,.164,.011,.013,.227,-.045,.004,trim,.005)
 }
 if(!sedan){
  for(const s of [-1,1]){
   const vent=group(board,s*(width/2-.062),.02,.003)
   disc(vent,.038,.002,ink)
   ring(vent,.04,.004,.004,trim)
   for(let j=-2;j<=2;j++)box(vent,.068-.005*abs(j),.004,.005,0,j*.012,.008,'#52534e')
  }
 }
 const radio=group(board,mini?0:.062,sedan?-.044:-.019,.005)
 box(radio,.151,.046,.013,0,0,0,trim,.007)
 box(radio,.144,.039,.009,0,0,.008,ink,.004)
 for(const s of [-1,1]){
  const knob=group(radio,.056*s,0,.016)
  disc(knob,.014,0,trim)
  disc(knob,.011,.006,leather)
 }
 label(radio,sedan?'FM   97.2':'88  92  96  100  104',.076,.022,0,0,.014,'#20231e','#f4cb89')
 const odometer=canvasMat(256,62,()=>{})
 poster(lights,.062,.015,0,0,.002,odometer)
 batch(board,true)
 let last=''
 return (d,p,inside,on,date)=>{
  steering.rotation.x=-d.steer*2.03
  g.visible=inside
  if(!inside)return
  const km=abs(d.speed)*3.6
  speed(km/160);tach?.(failure(p)?0:d.rpm/8000);fuel(p.fuel/tank)
  clock?.(date)
  const signal=d.flash?d.signal:'',reading=String(Math.floor(p.mileage/100)).padStart(6,'0')
  const key=reading+signal+on
  if(key===last)return
  last=key
  const q=odometer.map.image.getContext('2d')
  q.fillStyle='#0d1513';q.fillRect(0,0,256,62)
  q.font='bold 39px monospace';q.fillStyle=on?'#ffce7b':cream;q.textAlign='center'
  q.fillText(reading.slice(0,-1)+'.'+reading.slice(-1),128,45)
  q.fillStyle='#6aff9a'
  if(signal==='left'||signal==='hazard')q.fillText('◀',23,43)
  if(signal==='right'||signal==='hazard')q.fillText('▶',233,43)
  odometer.map.needsUpdate=true
 }
}
