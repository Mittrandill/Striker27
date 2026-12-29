import {T,scene,group,mesh,poster,box,beam,finish,flat,canvasMat,batch,PI,glow,label} from './engine.js'
import {flattenShell} from './house-fabric.js'
import {fixedLamp} from './street-lights.js'
import {clubEmblem} from './club-emblems.js'
import {roofRigging} from './arena-rigging.js'
import {centreZ,front} from './ground-plan.js'

export const midnight='#112a42',steel='#879ba8',ink='#111f2e',ivory='#fff6db',ice='#b9edff',lime='#c8fc68'
export function crest(club){
 return canvasMat(640,640,g=>clubEmblem(g,club,320,320,615),true,true)
}

// Deep, individually mounted channel letters for the south portico.
// Paths are in sign space, with a one-unit cap height.
const outlines={
 A:['0,0 .35,1 .64,1 1,0 .753,0 .685,.218 .307,.218 .241,0','.376,.42 .612,.42 .494,.798'],
 Z:['0,.808 0,1 .91,1 .91,.817 .295,.202 .91,.202 .91,0 0,0 0,.19 .602,.808'],
 U:['0,1 .227,1 .227,.306 .31,.206 .571,.206 .66,.306 .66,1 .89,1 .89,.23 .703,0 .19,0 0,.23'],
 R:['0,0 0,1 .694,1 .894,.819 .894,.523 .713,.369 .956,0 .673,0 .469,.331 .229,.331 .229,0','.229,.529 .578,.529 .663,.604 .663,.742 .585,.806 .229,.806'],
 E:['0,0 0,1 .807,1 .807,.807 .229,.807 .229,.602 .757,.602 .757,.413 .229,.413 .229,.194 .825,.194 .825,0'],
 N:['0,0 0,1 .217,1 .681,.39 .681,1 .91,1 .91,0 .705,0 .228,.622 .228,0']
}
function letters(p){
 const forms=new Map(),s=2.42
 const shape=path=>path.split(' ').map(t=>{
  const [x,y]=t.split(',').map(Number)
  return new T.Vector2(x,y)
 })
 const rim=finish('brushed','#829cab')
 for(const [j,letter] of [...'AZURE ARENA'].entries()){
  if(letter===' ')continue
  if(!forms.has(letter)){
   const [edge,hole]=outlines[letter],q=new T.Shape(shape(edge))
   if(hole)q.holes.push(new T.Path(shape(hole)))
   const g=new T.ExtrudeGeometry(q,{depth:.071,bevelSize:.006,bevelThickness:.006,bevelSegments:1})
   forms.set(letter,g)
  }
  const geo=forms.get(letter),x=(j-5.46)*s*1.134
  for(let i=0;i<2;i++){
   const m=mesh(p,geo,i?flat('#f8fbf8',1.57):rim,x,8.794,front+2.26+i*.174)
   m.scale.set(s,s,i?.363:s)
  }
 }
}

function outerBay(p,x,z,angle,l,run,straight,club){
 const q=group(p,x,0,z);q.rotation.y=angle
 const frame=finish('brushed','#a8bac5'),dark=finish('enamel','#183349')
 const glass=finish('polished',run%3?'#335264':'#425d6a')
 const lamp=flat(ice,1.39),lit=flat('#ffe1ab',1.26)
 // Dark continuous glazing set behind a woven metal outer screen.
 box(q,l+.18,23.89,.63,0,17.19,-.53,glass)
 for(const y of [6.8,12.42,17.81,22.94,28.16]){
  box(q,l+.14,.41,1.18,0,y,.066,dark)
  box(q,l+.145,.121,.175,0,y+.198,.69,frame)
  box(q,l+.146,.072,.143,0,y-.215,.564,y===12.42?flat(club[3],1.31):lamp)
 }
 const n=Math.max(2,Math.round(l/1.61))
 for(let i=0;i<n;i++){
  const u=l*((i+.5)/n-.5)
  box(q,.093,21.41,.33,u,17.21,.04,dark)
  for(let k=0;k<4;k++){
   if((k+i+run*13)%4===2)continue
   const y=10.65+5.116*k
   box(q,l/n-.199,.121,.102,u+l/n*.5,y,-.082,(k+i)%2?lit:lamp)
  }
 }
 for(const side of [-1,1]){
  const a=side*l*.484
  beam(q,[a,6.81,.758],[0,18.3,1.422],.214,frame,7)
  beam(q,[a,28.81,1.58],[0,18.3,1.422],.176,frame,7)
  beam(q,[a,12.76,.812],[0,18.3,1.422],.086,dark,5)
  beam(q,[a,22.754,.87],[0,18.3,1.422],.082,dark,5)
 }
 for(let i=0;i<n*2;i++){
  const u=(i+.5)/(n*2),h=7.129+3.816*(.5+.5*Math.cos((run+u)*PI/9))
  const fin=box(q,.242,h,1.252,l*(u-.5),28.73-h*.5,1.67,i%5?frame:finish('enamel',club[2]))
  fin.rotation.y=.498+.26*Math.cos((run+u)*.91)
  fin.rotation.x=.076
 }
 box(q,l+.22,.767,5.99,0,29.041,-.125,frame)
 box(q,l+.22,.352,.16,0,28.86,2.924,dark)
 box(q,l+.226,.123,.15,0,29.176,2.979,lamp)
 box(q,l+.171,.132,.2,0,28.58,2.344,flat(club[3],1.35))
 // A shallow upstand ties the crown to the existing canopy's mitred edge.
 box(q,l+.28,.398,6.54,0,28.791,-3.957,finish('brushed','#abbaC2'))
 if(straight)return
 box(q,l+.166,6.421,.63,0,3.198,-.34,finish('stone','#8b9aa2'))
 box(q,l*.88,4.713,.26,0,2.353,.115,dark)
 for(let i=0;i<=6;i++)box(q,.093,4.97,.247,(i/6-.5)*l*.89,2.411,.266,frame)
 for(const k of [1,3.166,4.704])box(q,l*.89,.116,.38,0,k,.26,frame)
 box(q,l+.181,.076,.123,0,5.65,.11,lit)
 box(q,.396,6.793,.472,-l*.473,3.336,.288,dark)
 if(run%3===1)box(q,l*.734,.56,.28,0,5.071,.17,finish('enamel',club[2]))
}

// Tall club colours identify the two ends and north stand from the train
// and above the roof. The entrance and its sign stay on the south side.
function endBanners(q,club,emblem,spacing){
 const fabric=finish('canvas',club[2]),border=flat(club[3],1.121)
 const metal=finish('brushed','#d1d4ca')
 box(q,13.204,15.815,.667,0,14.294,1.826,midnight)
 poster(q,11.826,11.826,0,14.586,2.174,emblem)
 for(const s of [-1,1]){
  box(q,.235,15.742,.164,s*6.496,14.302,2.214,border)
  box(q,12.756,.216,.611,0,14.302+7.843*s,2.217,metal)
  for(const [off,height] of [[-.32,10.734],[.32,14.841]]){
   const x=(spacing+off*6.041)*s
   box(q,3.732,height,.175,x,20.178-height*.5,2.568,fabric)
   box(q,.249,height,.071,x+s*1.51,20.178-height*.5,2.692,border)
   for(const y of [20.178,20.178-height])box(q,3.843,.151,.201,x,y,2.644,metal)
  }
 }
}

// Chords around a rounded rectangle. The roof and facade enclose all four
// stands, even when the camera flies over the far end of the ground.
function shell(root,club,emblem){
 const r=10.5,halfX=79,halfZ=59.5
 let run=0
 for(let j=0;j<4;j++){
  const p=group(root),angle=j*PI/2,nx=Math.sin(angle),nz=Math.cos(angle)
  const half=j%2?halfZ:halfX,d=j%2?halfX+r:halfZ+r
  if(j){
   const end=group(p,nx*d,0,nz*d)
   end.rotation.y=angle
   endBanners(end,club,emblem,half*.521)
  }
  const n=j%2?16:20,l=2*half/n
  for(let i=0;i<n;i++){
   const u=-half+l*(i+.5)
   outerBay(p,nx*d+nz*u,nz*d-nx*u,angle,l,run++,!j&&Math.abs(u)<39.51,club)
  }
  for(let i=0;i<5;i++){
   const a=angle+PI*(i+.5)/10,rho=Math.cos(PI/20)*r
   outerBay(p,nx*(d-r)+nz*half+Math.sin(a)*rho,nz*(d-r)-nx*half+Math.cos(a)*rho,a,2*r*Math.sin(PI/20),run++,false,club)
  }
  flattenShell(p)
  batch(p)
  // The shell is outside the small, player-centred sun shadow on most
  // views. The portico below supplies the close, moving shadow.
  p.traverse(o=>o.castShadow=false)
 }
}

function signBridge(p,club,name,emblem){
 const face=finish('lining','#102336',9,1)
 box(p,41.66,5.99,1.41,0,9.788,front+1.49,face)
 for(const s of [-1,1]){
  for(let i=0;i<9;i++)box(p,.163,5.848,.34,s*(20.928+.357*i),9.79,front+1.749,steel).rotation.y=s*.4
  box(p,41.63,.128,.52,0,9.79+s*2.963,front+2.157,flat(s===1?ice:club[3],1.23))
  poster(p,4.172,4.172,s*17.879,9.706,front+2.237,emblem)
  for(const offset of [26.4,34.79,50.62]){
   const x=offset*s,flag=canvasMat(320,832,g=>{
    g.fillStyle=club[2];g.fillRect(0,0,320,832)
    g.fillStyle=club[3]
    for(let i=0;i<8;i++){
     g.beginPath();g.moveTo(i*69-336,0);g.lineTo(i*69-315,0);g.lineTo(i*69-637,832);g.lineTo(i*69-658,832);g.fill()
    }
    clubEmblem(g,club,160,284,264)
    g.font='900 83px Arial';g.textAlign='center';g.fillStyle=club[3];g.fillText(club[1],160,503)
    g.font='bold 144px Arial';g.fillText('27',160,683)
   })
   box(p,4.011,10.166,.188,x,12.564,front+1.979,ink)
   for(const y of [7.541,17.61])box(p,4.421,.129,.187,x,y,front+2.06,steel)
   poster(p,3.877,9.922,x,12.562,front+2.082,flag)
  }
 }
 if(name==='Azure Arena')letters(p)
 else label(p,name.toLocaleUpperCase('tr-TR'),28.5,3.265,0,9.76,front+2.23,null,ivory)
}

export function arenaFacade(club,name){
 const bowl=group(scene,0,0,centreZ),p=group()
 const emblem=crest(club)
 shell(bowl,club,emblem)
 signBridge(p,club,name,emblem)
 const white=finish('brushed','#cfdee1'),dark=finish('enamel',midnight)
 box(p,81.26,.491,11.12,0,5.575,-27.32,white)
 box(p,80.75,.394,10.77,0,5.317,-27.32,dark)
 box(p,81.6,.857,.33,0,5.547,-21.86,dark)
 for(const y of [5.295,5.88])box(p,81.61,.073,.084,0,y,-21.666,flat(y>5.5?club[3]:ice,1.59))
 for(let i=-20;i<=20;i++){
  const x=i*1.988
  box(p,.13,.227,7.331,x,5.043,-25.602,white)
  box(p,.055,.027,5.2,x,4.919,-24.953,flat('#ffefd7',1.89))
  if(i%4===0){
   beam(p,[x,5.89,-22.656],[x,8.73,-27.2],.062,steel)
   fixedLamp(scene,x,4.94,-23.72,31,9.62,{width:6.8,radius2:1.42})
  }
 }
 for(const s of [-1,1])for(const x of [8.55,19.96,37.44]){
  box(p,x===37.44?4.53:x===8.55?5.44:5.85,5.53,.256,s*x,2.652,front-.109,dark)
  for(let j=-5;j<=5;j++){
   box(p,.107,5.24,.518,s*x+j*.338,2.624,front+.157,white).rotation.y=s*.55
   if(j%4===0)box(p,.062,4.86,.057,s*x+j*.338,2.612,front+.448,flat(ice,1.347))
  }
  box(p,1.729,.067,.66,s*x,.07,front+.195,steel)
 }
 for(const s of [-1,1]){
  for(const x of [27,35,11,19]){
   const u=s*x
   fixedLamp(scene,u,10.26,front+2.94,47,9.76,{radius2:1.9})
  }
  glow(p,s*20.12,5.91,-21.448,6.642,1.727,'#c1e6ff',.28)
 }
 batch(p)
 return {emblem,rigging:roofRigging(bowl,club,emblem,name)}
}
