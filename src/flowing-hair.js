import {Vector3} from 'three'

const {PI,sin,cos,abs,sqrt,max,min}=Math
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}

export const layers={
 // bulk at the crown, back, fade width, rise at the brow, fringe.
 waves:[28.2,12.3,29,63,1.42],
 curls:[28,10.5,31,67,1.52],
 coils:[18.3,5.6,39,68,.36],
 afro:[54.3,28.7,24,66,.74],
 twists:[12.98,7.5,34,65,0],
 dreads:[18.1,11.81,29,65,0],
 woven:[7.64,4.1,27,66,0],
 rope:[9.32,4.6,26,68,0]
}

// Roots occupy annular bands of roughly equal area. Use the local
// tangent plane, including at the forehead. Wind tightly or let an
// open wave tumble down in front of the next cluster.
function curls({cut,sample,line,volume,range,rand,add,side}){
 const afro=cut==='afro',tight=afro||cut==='coils'
 const total=afro?381:tight?335:214
 const fringe=afro?57:tight?35:47
 const pole=new Vector3(0,line,0)
 const offset=range(-PI,PI)
 for(let i=0;i<total+fringe;i++){
  const border=i<fringe
  const az=border?mix(-.844,.844,(i+rand())/fringe):((i*2.39996+offset)%(2*PI))-PI
  const from=border?range(8.18,14):mix(37.6,afro?9.9:tight?14.1:12.94,sqrt((i-fringe+rand())/total))
  const at=sample(az,from)
  const normal=at.clone().sub(pole).normalize()
  const wave=sin(5*az+from*.32+offset)
  const shift=side*range(-.92,.92)
  const w=new Vector3(cos(az),0,-sin(az)).applyAxisAngle(normal,shift)
  const fall=w.clone().cross(normal)
  const length=range(.69,1.25)*(1+.28*(volume-1))
  const size=(tight?range(3.27,6.47):range(6.38,11.69))*length
  const radius=(tight?range(1.44,3.48):range(2.04,4.91))*(afro?1.32:1)
  const turn=rand()<.53?1:-1
  const phase=range(.07,PI)
  const coils=tight?range(.93,1.77):range(.827,1.37)
  const rise=(afro?10.27:tight?6.18:9.14)*length+range(-1.46,3.54)+wave*1.87
  const slide=(afro?17:tight?11.4:25.7)*length
  const n=tight?10:12
  const loose=rand()<.214
  const path=[]
  for(let k=0;k<=n;k++){
   const t=k/n,bow=4*t*(1-t)
   const a=t*2*PI*coils+phase+.211*sin(7.83*t+phase)
   const spread=sin(a)*size*turn*(.41+.676*bow)
   const lift=rise*bow-5.1*(1-bow)+.655*size*cos(a)*bow
   const run=slide*(t-(border?.253:.46))-(.23+.45*bow)*size*cos(a)
   const p=at.clone().addScaledVector(normal,.001*lift)
    .addScaledVector(w,.001*(spread+wave*t*3.82)).addScaledVector(fall,.001*run)
   if(border){
    p.y-=.001*t*t*max(0,(tight?2.28:6.72)+4.15*wave)
    p.z+=.001*t*t*(tight?4.28:8.81)
   }
   if(loose)p.addScaledVector(normal,.001*t**3*(4+.28*size))
   path.push(p)
  }
  add(path,radius,range(.64,1.23),{steps:tight?14:18,flat:tight?.81:.68,faces:5,curl:true})
 }
}

function waves(c){
 const {range,rand,side,add,volume,sample,ring,skin,line}=c
 const wave=range(0,PI)
 // A loose S-shaped forelock feeds into smaller waves on the sides.
 for(let i=0;i<74;i++){
  const u=2*(i+rand())/74-1
  const a=.82*u
  const phase=sin(9*u+wave)
  const shift=range(-.076,.076)
  const height=range(6.3,12.67)*(1.27-.62*abs(u))
  const angle=range(-.83,.83)
  const end=ring(a-.085*phase+shift,range(4.9,9.63),-4.36-7.61*phase,7.8+2.71*angle)
  end.y=max(end.y,line+.032)
  add([skin(.69*u+.17,1.698+shift,-3.51),skin(.737*u+.151,1.47+shift,height*.42),
   skin(.746*u+.036+shift,1.24+shift,height*.92),ring(a-.12+shift,17.4+angle*2.35,6.22,5.49),
   ring(a-.186+shift,13.21+1.53*angle,7.83+5*phase,7.87),
   ring(a-.07+shift,9.35+angle,3.1+2.9*phase,12.61+phase*3),end],
   range(2.62,4.63),range(.63,1.25),{flat:.57,steps:14,tip:.88})
 }
 for(let i=0;i<141;i++){
  const yaw=(i+rand())*2*PI/141-PI
  const front=smooth(.92,.4,abs(yaw))
  const start=range(25,37)
  const end=range(8.47,16.7)+front*5.1
  const phase=sin(11.2*yaw+.09*end)
  const knots=[]
  for(let j=0;j<7;j++){
   const t=j/6
   const a=yaw+side*(.221*sin(7.1*t+phase)-.214*(1-t))+.06*phase
   const rise=(sin(PI*t)*10.76+cos(t*11+phase)*3.3-3)*volume
   knots.push(sample(a,mix(start,end,t),rise))
  }
  add(knots,range(2.73,5.46),range(.63,1.23),{steps:11,flat:.51})
 }
}

// Wind two or three sections around the same transported axis. Alternate
// the crossing strand at the front of a plait. A raised ridge follows a
// cornrow all the way to the nape rather than ending at the crown.
export function braid(c,axis,radius,turns,threads,colour,tail=false,steps=0){
 const count=axis.length-1
 const strands=Array.from({length:threads},()=>[])
 const wide=new Vector3(1,0,0),dir=new Vector3(),out=new Vector3()
 const phase=c.range(-PI,PI)
 for(let j=0;j<=count;j++){
  const mid=axis[j],t=j/count
  dir.subVectors(axis[min(j+1,count)],axis[max(0,j-1)]).normalize()
  if(!j&&abs(dir.x)>.9)wide.set(0,0,1)
  out.crossVectors(wide,dir).normalize()
  wide.crossVectors(dir,out).normalize()
  const roll=t*turns*PI*2+phase
  const end=tail?1-.69*smooth(.69,1,t):1
  const radiusM=radius*.001*end*(.66+.34*smooth(0,.14,t))
  for(let i=0;i<threads;i++){
   const theta=roll+2*PI*i/threads
   const x=sin(theta)*(threads===3?1.137:.59)
   const y=threads===3?sin(2*theta)*.567:cos(theta)*.59
   strands[i].push(mid.clone().addScaledVector(wide,x*radiusM).addScaledVector(out,y*radiusM))
  }
 }
 for(const path of strands)c.add(path,radius*(threads===3?.72:.762),colour*c.range(.81,1.23),{
  steps:steps||count,faces:5,curl:true,flat:.89,end:tail?.08:steps?.23:.38
 })
}
// Keep the exposed part between the rows on both the real skin and
// the opaque distant scalp. Polar coordinates also span the rear seam.
function furrow(v){
 return .031*sin(2.96*v-.8)
}
export function rowCoverage(cut,side,x,y,z){
 const rows=cut==='rope'?12:15
 const v=(Math.atan2(y,z)+2*PI)%(2*PI)
 const u=side*Math.atan2(x,Math.hypot(y,z))-furrow(v)
 const nearest=u*rows/2.28+rows*.5
 const dist=abs(nearest-Math.floor(nearest)-.5)
 return 1-smooth(.248,.487,dist)*smooth(1.167,1.024,abs(u))*smooth(cut==='rope'?2.73:3.73,cut==='rope'?2.32:3.37,v)
}

function cornrows(c){
 const {range,skin,cut,side,line,volume}=c
 const double=cut==='rope',rows=double?12:15
 const n=double?45:53
 for(let i=0;i<rows;i++){
  const a=2*(i+.5)/rows-1
  const sign=Math.sign(a)
  const flow=[]
  const b=range(-PI,PI)
  const span=range(2.94,3.13)
  const r=(double?5.29:range(3.64,4.34))*(.62+.38*volume)
  for(let j=0;j<=n;j++){
   const t=j/n
   const extension=double?smooth(.49,1,t):0
   const v=.813+span*t-.183*a*a
   const u=mix(1.14*a,sign*.48,extension)+furrow(v)+.008*sin(7.51*t+b)
   const rise=1.37+.764*sin(PI*t)+.39*cos(39*t)-5.78*smooth(.057,0,t)
   const p=skin(u,v,rise,6)
   if(extension){
    const x=side*sign*(.039+.011*sin(PI*a))
    const q=new Vector3(x,line-.023,-.102)
    p.lerp(q,extension**2)
   }
   flow.push(p)
  }
  braid(c,flow,r,double?6:8,3,range(.64,1.15))
 }
 if(double)for(const sign of [-1,1]){
  const axis=[]
  for(let j=0;j<=53;j++){
   const t=j/53
   axis.push(new Vector3(sign*(.04+.013*sin(t*4.2)+.028*t),line-.019-.202*t,
    -.093-.041*sin(t*PI*.81)-.019*t))
  }
  braid(c,axis,9.7,7.45,3,.85,true)
 }
}
function locs(c){
 const {rand,range,cut,sample,side,line,volume,add}=c
 const short=cut==='twists'
 const bands=short?[26,23,21,17,9,4]:[22,23,19,14,9,4]
 for(let b=0;b<bands.length;b++)for(let i=0;i<bands[b];i++){
  const count=bands[b],level=b/bands.length
  const yaw=(i+range(.21,.79)+b*.417)*2*PI/count
  const a=Math.atan2(sin(yaw),cos(yaw))
  const front=smooth(1.46,.59,abs(a))
  const h=(short?10:9)+26.6*level+range(-.71,.82)
  const wave=range(.62,1.18)*(1+.52*(volume-1))
  const r=(short?range(3.33,4.88):range(3.32,5.167))*(.82+.18*volume)
  const colour=range(.56,1.15)
  const flit=range(-.18,.18)-side*.19*front
  const bend=range(-.052,.052)
  const phase=range(-PI,PI)
  const angle=yaw+flit
  const axis=[]
  if(short){
   const n=16
   const peak=range(13,29)*wave
   for(let j=0;j<=n;j++){
    const t=j/n
    const run=(4+8.3*level)*t+range(-.14,.14)
    const rise=peak*sin(2.33*t)-2.84
    const p=sample(yaw+flit*(t+.071)-.132*side*t*t,h-run,rise)
    p.y+=.001*(cos(4.1*t+phase)*t*6.36-4.2*t*t)
    axis.push(p)
   }
   braid(c,axis,r,2.35+rand(),2,colour,true)
  }else{
   // The roots hug the head. Gravity takes over just after the turn
   // above the temple, avoiding straight spikes at the open ends.
   const lead=smooth(.4,1.43,abs(a))*Math.sign(a)
   const turn=angle+.14*lead
   // A loc leaves the scalp in its own tangent plane, then turns
   // down close to the crown. Short, uneven offsets break up the
   // paired fibres before they fall either side of the ear.
   const roll=range(4.51,7.12)+level*1.31
   const set=range(8.48,12.83)
   const lift=range(.72,3.39)+level*1.28
   const wobble=range(.018,.063)
   for(let j=0;j<=12;j++){
    const t=j/12
    const row=mix(h,set,t*(.89+.11*t))+sin(PI*t)*(1-level)*1.73
    const rise=-3.3+(roll*wave+3.3)*smooth(0,.29,t)+lift*sin(PI*t)
    const az=mix(yaw,turn,t)+wobble*sin(7.1*t+phase)*t
    const v=sample(az,row,rise)
    v.y+=.001*t*(1.28*sin(8*t+phase)+lift*(1-t))
    axis.push(v)
   }
   const peak=axis.at(-1)
   const pivot=Math.atan2(peak.x,peak.z)
   const radius=Math.hypot(peak.x,peak.z)
   const floor=line+.001*mix(range(-78,11),range(21,57),front)
   const drift=range(-.16,.16)+.061*lead
   const sink=range(2.6,9.6)
   for(let j=1;j<=9;j++){
    const t=j/9
    const az=pivot+t*drift+bend*sin(7*t+phase)*t
    const span=radius+.001*(smooth(0,.5,t)*(5.12+7.77*front)
     -t*t*sink+3.47*sin(t*5.8+phase)*t)
    const v=new Vector3(span*sin(az),mix(peak.y,min(peak.y-.018,floor),t),span*cos(az))
    // Part most sections around the pinna instead of forming a
    // vertical curtain at the widest ear contour.
    const s=sin(phase+.84)
    const ear=smooth(.068,.011,v.y-line)*smooth(.067,.027,abs(v.z+.012))
    const cross=s>.48
    if(!cross)v.z+=ear*((v.z>-.004?.024:-.046)-v.z)
    const clearance=cross?.103:.093
    v.x+=Math.sign(v.x)*ear*max(0,clearance-abs(v.x))
    axis.push(v)
   }
   if((i+3*b)%4===2)add(axis,r*1.07,colour*.83,{steps:26,faces:7,curl:true,flat:.89,end:range(.13,.45),twist:range(-2.6,2.6)})
   else braid(c,axis,r*1.08,range(1.98,3.87),2,colour,false,28)
  }
 }
}

export function flowingHair(c){
 switch(c.cut){
  case 'coils':case 'afro':case 'curls':return curls(c)
  case 'waves':return waves(c)
  case 'woven':case 'rope':return cornrows(c)
  case 'twists':case 'dreads':return locs(c)
 }
}
