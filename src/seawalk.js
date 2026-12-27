import {T,PI,scene,group,box,cyl,beam,ell,mesh,poster,finish,batch,canvasMat,sin,cos,quality} from './engine.js'
import {seaLadders} from './waves.js'
import {landing} from './voyage.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'

const edge=25.748
const paint=()=>finish('enamel','#183a3a')
const gold=()=>finish('bronze','#c79750')
const metal=()=>finish('polished','#afbcc0')
function post(p,x,detail,beacon=false){
 const green=paint(),brass=gold()
 cyl(p,.037,.051,1.074,x,.545,edge,green,detail?11:6)
 cyl(p,.081,.095,.136,x,.073,edge,green,detail?10:6)
 if(!detail){
  cyl(p,.063,.053,.126,x,1.118,edge,brass,7)
  return
 }
 box(p,.221,.046,.222,x,.027,edge,green)
 for(const s of [-1,1])for(const k of [-1,1])
  cyl(p,.013,.013,.017,x+s*.082,.054,edge+k*.082,brass,6)
 for(const [r0,r1,h,y,m] of [
  [.054,.084,.068,.17,green],[.061,.069,.024,.199,brass],
  [.058,.058,.052,.307,green],[.053,.053,.017,.352,brass],
  [.056,.056,.064,.748,green],[.057,.054,.036,.984,brass],
  [.062,.047,.083,1.024,green],[.076,.076,.034,1.089,green],
  [.047,.059,.035,1.122,brass]
 ])cyl(p,r0,r1,h,x,y,edge,m,9)
 if(beacon){
  cyl(p,.047,.047,.136,x,1.164,edge,frosted(),12).castShadow=false
  cyl(p,.029,.07,.056,x,1.251,edge,green)
 }else ell(p,.048,.059,.048,x,1.172,edge,brass,9)
}

function bars(p,x,end,detail,ornament){
 const mid=(x+end)*.5,iron=paint(),brass=gold()
 for(const [h,r,m] of [[.314,.019,iron],[.747,.021,iron],[1.068,.031,brass]]){
  beam(p,[x,h,edge],[end,h,edge],r,m,detail?9:5)
 }
 if(!detail)return
 for(const s of [-1,1]){
  const u=mid+s*(end-x)*.315
  beam(p,[u,.314,edge],[u,1.047,edge],.012,iron,5)
  box(p,.051,.034,.05,u,.742,edge,brass)
  if(ornament){
   const a=mid+.123*s,b=a+.226*s
   beam(p,[a,.456,edge],[b,.743,edge],.014,iron,6)
   beam(p,[a,.622,edge],[b,.317,edge],.014,iron,6)
  }
 }
 if(ornament){
  mesh(p,new T.TorusGeometry(.177,.016,5,24),iron,mid,.531,edge)
  mesh(p,new T.TorusGeometry(.148,.009,4,24),brass,mid,.531,edge)
  cyl(p,.033,.033,.074,mid,.531,edge,brass,9).rotation.x=PI/2
  for(let j=0;j<4;j++){
   const t=PI*.5*j
   beam(p,[mid,.531,edge],[mid+.163*cos(t),.531+.163*sin(t),edge],.009,brass,5)
  }
 }
}

// Smaller brass castings, intermediate stanchions and scrolls share
// the same batch as the structural frame. Far away only draw that frame.
export function railing(parent,left,right){
 const regular=2.5
 for(let span=left;span<right;span+=20){
  const last=Math.min(span+20,right)
  const near=group(parent),far=new T.Group()
  for(let a=span;a<last;a+=regular){
   const b=Math.min(right,a+regular)
   const entry=seaLadders.includes(a),exit=seaLadders.includes(b)
   const braced=Math.abs(a/regular)%2===1&&!entry&&!exit
   const ramp=a<=landing.x&&landing.x<b
   const u=a+(entry?.749:0),v=b-(exit?.749:0)
   for(const p of [near,far]){
    const detail=p===near
    if(!entry&&!ramp)post(p,a,detail)
    if(!ramp&&v-u>.089)bars(p,u,v,detail,braced)
    if(b===right&&right!==67.5)post(p,b,detail)
   }
  }
  batch(near);batch(far)
  const frame=near.children[0].geometry
  frame.userData.distant=far.children[0].geometry
  frame.userData.switchDistance=[12,24,31][quality]
 }
}

const signs=new WeakMap()
function sign(){
 if(signs.has(scene))return signs.get(scene)
 const plate=canvasMat(512,152,(q,w,h)=>{
  q.fillStyle='#123e4b';q.fillRect(0,0,w,h)
  q.strokeStyle='#c9b277';q.lineWidth=4
  q.beginPath();q.roundRect(7,7,w-14,h-14,19);q.stroke()
  q.fillStyle='#fff3d3';q.font='bold 75px Georgia';q.textAlign='center'
  q.fillText('YÜZME',313,103,315)
  q.strokeStyle=q.fillStyle;q.lineWidth=7;q.lineJoin='round';q.lineCap='round'
  q.beginPath();q.arc(102,58,12,0,2*PI);q.fill()
  q.beginPath();q.moveTo(43,88);q.lineTo(88,68);q.lineTo(63,43);q.lineTo(43,55);q.stroke()
  for(const y of [91,110]){
   q.beginPath()
   for(let j=0;j<91;j++)q.lineTo(31+j,y+5*sin(j*PI/21))
   q.stroke()
  }
 },false)
 signs.set(scene,plate)
 return plate
}

// Continuous grab line with four slack arcs outside the canvas ring.
// Put the same rescue equipment on the pier and the swimming ladders.
export function lifebuoy(p,x,y,z,size=1){
 const red=finish('canvas','#e95726'),white=finish('canvas','#f9ecd5'),hemp=finish('canvas','#e1c78a')
 mesh(p,new T.TorusGeometry(.306*size,.081*size,10,48),red,x,y,z)
 const rope=[]
 for(let j=0;j<4;j++){
  const a=.5*PI*j+.25*PI
  const wrap=new T.TorusGeometry(.306*size,.084*size,10,6,.363)
  mesh(p,wrap,white,x,y,z).rotation.z=a-.1815
  for(let k=0;k<5;k++){
   const t=a+PI*k*.1,r=size*(.354+.114*sin(k*PI*.2))
   rope.push(new T.Vector3(r*cos(t),r*sin(t),size*.004*cos(2*t)))
  }
 }
 const line=new T.CatmullRomCurve3(rope,true)
 mesh(p,new T.TubeGeometry(line,44,.012*size,5,true),hemp,x,y,z)
}
function boarding(p,x){
 const rail=metal(),green=paint(),brass=gold()
 for(const s of [-1,1]){
  const a=x+s*.749
  post(p,a,true,true)
  fixedLamp(scene,a,1.202,edge,1.887,3.108,{cone:.603})
  const curve=new T.CatmullRomCurve3([[1.077,25.743],[1.086,25.931],[1.053,26.091],[.994,26.191],[.832,26.255],[.416,26.269],[-1.525,26.269]]
   .map(([y,z])=>new T.Vector3(0,y,z)))
  mesh(p,new T.TubeGeometry(curve,23,.039,8,false),rail,a,0,0)
  for(const h of [-.261,-1.286]){
   beam(p,[a,h,25.842],[a,h,26.273],.039,rail)
   cyl(p,.113,.113,.046,a,h,25.856,green,10).rotation.x=PI/2
  }
 }
 for(let j=0;j<5;j++){
  const h=-.05-j*.296
  box(p,1.507,.059,.225,x,h,26.209,rail,.011)
  box(p,1.355,.016,.171,x,h+.032,26.219,finish('rubber','#284244'),.006)
  for(let k=-4;k<=4;k++)box(p,.026,.008,.14,x+k*.147,h+.041,26.219,brass)
  for(const s of [-1,1])
   cyl(p,.053,.053,.087,x+s*.749,h,26.269,brass,9)
 }
 const u=x+1.578
 lifebuoy(p,u,.637,25.59,.983)
 for(const s of [-1,1]){
  const a=u+s*.199
  box(p,.048,.241,.227,a,.917,25.695,green,.018)
  box(p,.057,.042,.09,a,.792,25.621,brass)
 }
 const v=x-1.601
 box(p,1.264,.397,.058,v,.708,edge,brass,.013)
 box(p,1.246,.384,.068,v,.708,edge,green,.012)
 for(const s of [-1,1]){
  poster(p,1.215,.359,v,.708,edge+.035*s,sign(),s<0?PI:0)
  beam(p,[v+s*.448,.902,edge],[v+s*.448,1.068,edge],.009,brass,5)
 }
}
export function swimmingRails(p){
 railing(p,-65,-57.5)
 railing(p,-27.5,67.5)
 for(const x of seaLadders){
  const ladder=group(p)
  boarding(ladder,x)
  batch(ladder)
 }
}
