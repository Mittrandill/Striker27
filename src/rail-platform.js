import {T,PI,scene,group,box,beam,cyl,mesh,finish,sin,cos,glow,quality,random} from './engine.js'
import {clad} from './house-fabric.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'
import {drain} from './street-fittings.js'
import {nameplate} from './gar-signage.js'
import {cord} from './cedar.js'

const sand='#f3e0b8',rail='#263d40'
const gold=()=>finish('bronze','#c09556'),iron=()=>finish('enamel',rail)
const paint=()=>finish('enamel','#245851')

function edge(p,shell,detail){
 // The raised bumps sit on top of scored, contrasting slabs.
 const material=finish('brushed','#edb144')
 box(shell,64,.043,.505,0,-.005,-1.601,iron())
 box(shell,64,.057,.059,0,-.003,-1.282,finish('enamel','#ffdf91'))
 box(shell,64,.133,.184,0,-.035,-1.909,finish('brushed',sand))
 if(!detail){box(p,64,.026,.463,0,.019,-1.589,material);return}
 const points=[]
 for(let i=0;i<156;i++){
  const x=64*((i+.5)/156-.5)
  const tile=box(p,64/156-.009,.026,.463,x,.019,-1.589,material)
  tile.castShadow=false
  if(quality)for(let j=-2;j<=2;j++)for(let k=-1;k<=1;k++)points.push([x+j*.079,-1.593+.127*k])
 }
 if(!points.length)return
 const g=new T.CylinderGeometry(.016,.023,.01,6)
 g.userData.maxDistance=quality===2?16:10
 const m=new T.Matrix4()
 // Group by platform section so the far ends disappear independently.
 const batch=13*15
 for(let start=0;start<points.length;start+=batch){
  const dots=new T.InstancedMesh(g,finish('brushed','#ffe2a4'),batch)
  for(let i=0;i<batch;i++){
   const [x,z]=points[start+i]
   dots.setMatrixAt(i,m.makeTranslation(x,.037,z))
  }
  dots.receiveShadow=true;p.add(dots)
 }
}

function column(shell,p,x){
 const green=paint(),brass=gold()
 cyl(shell,.088,.139,3.281,x,1.635,0,green,12)
 cyl(shell,.184,.209,.51,x,.246,0,green,12)
 for(const [r,y,h] of [[.217,.051,.068],[.197,.481,.048],[.169,.54,.052],[.14,.624,.041],[.126,2.185,.041],[.159,2.389,.086],[.196,3.143,.068]]){
  cyl(p,r,r+.007,h,x,y,0,brass,12)
 }
 for(const s of [-1,1]){
  // Riveted haunch and an open scroll brace in the transverse direction.
  beam(shell,[x,2.359,0],[x,3.474,s*1.511],.057,green,8)
  beam(shell,[x,2.422,0],[x+s*1.19,3.197,0],.047,green,8)
  cord(p,[[x,2.203,s*.078],[x,2.621,s*.196],[x,3.038,s*.593],[x,3.266,s*1.186],[x,3.346,s*1.574]],.032,green,18)
  const ring=mesh(p,new T.TorusGeometry(.224,.019,6,23),brass,x,2.988,s*.48)
  ring.rotation.y=PI/2
  beam(p,[x,3.241,0],[x,3.488,s*1.701],.054,green,7)
 }
 box(p,.413,.082,.432,x,3.237,0,green)
 for(let k=0;k<8;k++){
  const a=k*PI/4
  beam(p,[x+.138*sin(a),.543,.138*cos(a)],[x+.1*sin(a),2.196,.1*cos(a)],.011,green,5)
 }
}
function ceilingLamp(p,x,z){
 const v=group(p,x,0,z),green=paint()
 for(const s of [-1,1]){
  cyl(v,.009,.009,.244,s*.692,3.296,0,iron(),6)
  box(v,.061,.179,.286,s*.953,3.185,0,gold())
 }
 box(v,1.934,.082,.279,0,3.211,0,green)
 box(v,1.851,.068,.216,0,3.146,0,frosted(),.018).castShadow=false
 for(let j=-4;j<=4;j++)box(v,.018,.039,.251,j*.192,3.116,0,green)
 glow(v,0,3.102,0,2.81,.713,'#ffe5b3',.326)
}

export function platformFixtures(t,shell,fine){
 const green=paint(),brass=gold()
 edge(fine,shell,t.world)
 const soffit=finish('lining','#ead1a2')
 box(shell,37.164,.145,.213,0,3.233,0,green)
 for(const side of [-1,1]){
  const pitch=group(shell,0,3.449,side*.861)
  pitch.rotation.x=-side*.138
  clad(pitch,37.07,.107,1.861,0,0,0,green)
  clad(pitch,37.021,.044,1.751,0,-.072,0,soffit)
  if(t.world)for(let j=-23;j<=23;j++)box(pitch,.046,.078,1.819,j*.783,-.112,0,green)
  box(shell,37.24,.121,.119,0,3.538,side*1.758,green)
  box(shell,37.261,.04,.146,0,3.606,side*1.764,brass)
  for(const u of [3.71,10.87,17.5]){
   const x=u*side
   t.world?.wall(x,-130.405,.372,.372)
   if(t.world)column(shell,fine,x)
   else cyl(shell,.1,.155,3.282,x,1.629,0,green,8)
   if(t.world)drain(fine,{x:x-side*.79,z:.617,yaw:0},.025)
  }
  nameplate(shell,'ASTER   /   1',side*6.967,2.72,-1.064,2.502,.461,{seal:true,back:true})
  for(const u of [-.872,.872]){
   const x=side*6.967+u
   cyl(shell,.018,.018,.471,x,3.106,-1.131,iron(),7)
   cyl(shell,.041,.04,.105,x,3.001,-1.131,brass,9)
  }
 }
 if(t.world)for(let i=-5;i<=5;i++){
  const x=i*3.432,z=i%2?.739:-.774
  ceilingLamp(fine,x,z)
  fixedLamp(scene,x,3.083,-130.422+z,6.411,5.632,{width:1.955,cone:.819})
  fixedLamp(scene,x,2.501,-132.045,2.713,3.733,{width:2.959,cone:.629})
 }
}

function tiePlates(p){
 const dark=finish('oxide','#a39889')
 const geo=new T.BoxGeometry(.184,.042,.338)
 geo.userData.maxDistance=quality===2?29:16
 const cap=new T.CylinderGeometry(.021,.026,.041,6)
 cap.userData.maxDistance=quality===2?16:9
 const pose=new T.Matrix4()
 for(let start=-96;start<=96;start+=18){
  const length=Math.min(18,97-start)
  const joint=new T.InstancedMesh(geo,dark,length*2)
  const nuts=quality?new T.InstancedMesh(cap,iron(),length*8):null
  let n=0,m=0
  for(let i=start;i<start+length;i++)for(const s of [-1,1]){
   const x=.64*i,z=.718*s
   joint.setMatrixAt(n++,pose.makeTranslation(x,.08,z))
   if(nuts)for(const a of [-1,1])for(const k of [-1,1])nuts.setMatrixAt(m++,pose.makeTranslation(x+a*.053,.111,z+k*.119))
  }
  joint.receiveShadow=true;p.add(joint)
  if(nuts){nuts.receiveShadow=true;p.add(nuts)}
 }
}
function powerLine(p){
 for(let j=-3;j<=3;j++){
  const x=j*18
  box(p,.143,5.667,.143,x,2.814,-2.318,paint())
  box(p,.323,.536,.314,x,.254,-2.318,finish('brushed',sand))
  box(p,.091,.112,2.967,x,5.543,-.994,paint())
  beam(p,[x,4.326,-2.318],[x,5.55,-.371],.046,iron())
  beam(p,[x,4.976,-2.354],[x,5.161,-.034],.023,iron())
  for(const u of [-2.318,-.671,0]){
   for(let k=0;k<4;k++)cyl(p,.078,.092,.029,x,5.276+.052*k,u,finish('enamel','#655542'),9)
   cyl(p,.034,.036,.47,x,5.368,u,iron(),9)
  }
  for(const s of [-1,1])beam(p,[x,5.565,-2.298],[x,5.111,-2.298+s*.028],.014,gold(),6)
 }
 for(let j=-7;j<=6;j++){
  const x=j*9
  for(let i=0;i<9;i++){
   const a=x+i
   // Keep a straight contact wire and support it from a catenary.
   const rise=k=>5.49+.423*Math.cos(k*PI/18)**2
   beam(p,[a,rise(a),0],[a+1,rise(a+1),0],.017,iron(),5)
   if(i%3===0)beam(p,[a,5.161,0],[a,rise(a),0],.011,iron(),5)
  }
 }
 beam(p,[-63,5.161,0],[63,5.161,0],.021,iron(),6)
}

export function permanentWay(t,rails){
 const steel=finish('polished','#d5cbb4')
 clad(rails,130,.027,4.102,0,-.004,0,finish('scree','#817b74'))
 if(t.world)for(let i=-96;i<=96;i++){
  const color=random(i+2134)>.418?'#866646':'#725440'
  clad(rails,.238,.085,2.337,i*.64,.035,0,finish('driftwood',color))
 }
 for(const s of [-1,1]){
  const z=s*.718
  box(rails,127,.087,.052,0,.134,z,finish('oxide','#b08a64'))
  box(rails,127,.036,.146,0,.108,z,iron())
  box(rails,127,.038,.088,0,.178,z,steel)
 }
 if(t.world)tiePlates(rails)
 if(t.world)powerLine(rails)
}
