import {PI,T,group,box,cyl,beam,ell,blob,flat,glow,finish,batch,poster,canvasMat,mesh,quality} from './engine.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {flattenShell} from './house-fabric.js'
import {glassPane} from './surfaces.js'
import {wheel} from './gar-signage.js'
import {assignVehicle} from './transport.js'
import {trainPosition,doorTravel} from './train-clock.js'
import {collector,wheelsets,gangway} from './train-gear.js'
import {carriageRoom,lightInside} from './train-cabin.js'

const deep='#174c49',mint='#206050',gold='#d99843',cream='#f1dfbe',ink='#182527'
const paint=()=>finish('enamel',mint),porcelain=()=>finish('enamel',cream)
const brass=()=>finish('bronze',gold),gasket=()=>finish('rubber',ink)

// Build panes in the car frame rather than its world position. The door
// windows share the same translation as the glass and handles in that leaf.
function windows(){
 const m=glassPane({color:'#325663',roughness:.223,metalness:.469,envMapIntensity:1.43,transparent:true,opacity:.294,depthWrite:false,side:T.DoubleSide})
 m.forceSinglePass=true
 const parts=[]
 return {
  add(x,y,z,w,h,angle=0,tilt=0){
   const g=new T.PlaneGeometry(w,h)
   parts.push(g.rotateX(tilt).rotateY(angle).translate(x,y,z))
  },
  finish(p){
   if(parts.length)mesh(p,mergeGeometries(parts),m,0,0,0,false)
  }
 }
}
function insignia(){
 const city=canvasMat(800,179,(g,w,h)=>{
  g.fillStyle=deep;g.fillRect(0,0,w,h)
  g.strokeStyle=gold;g.lineWidth=8;g.strokeRect(7,7,w-14,h-14)
  wheel(g,160,86,1.039,cream)
  g.fillStyle=cream;g.font='bold 88px Arial';g.fillText('ASTER',312,118)
  g.fillStyle='#ffba61';g.fillText('27',639,118)
 },false)
 city.emissiveMap=city.map;city.emissive.setRGB(.119,.093,.061)
 const number=canvasMat(820,150,(g,w,h)=>{
  g.fillStyle='#10252a';g.fillRect(0,0,w,h)
  g.fillStyle='#ffbe53';g.font='bold 120px Arial';g.fillText('27',33,117)
  g.fillStyle='#fbe6ad';g.fillText('A S T E R',237,117)
  g.fillStyle='#2036395e'
  for(let j=0;j<h;j+=5)g.fillRect(0,j,w,1)
  for(let i=0;i<w;i+=5)g.fillRect(i,0,1,h)
 })
 return {city,number}
}

function skirt(q,x,width,s){
 box(q,width,1.247,.147,x,1.404,1.333*s,porcelain())
 box(q,width,.567,.179,x,1.049,s*1.345,paint())
 box(q,width,.097,.167,x,1.437,s*1.347,brass())
 box(q,width,.057,.163,x,1.513,s*1.347,finish('enamel','#ab4a34'))
 box(q,width,.073,.17,x,.784,s*1.369,gasket())
 box(q,width,.063,.181,x,2.018,s*1.357,paint())
 const band=finish('enamel','#408271')
 for(let j=0;j<3;j++)box(q,width-.024,.017,.025,x,.918+j*.127,s*1.439,band)
}

function body(q,direction,labels,pane){
 const green=paint(),rubber=gasket(),trim=brass()
 box(q,14.976,.339,2.817,0,3.553,0,porcelain(),.151)
 box(q,14.729,.099,2.878,0,3.489,0,green,.039)
 for(const s of [-1,1]){
  skirt(q,0,8.418,s)
  for(const k of [-1,1])skirt(q,k*6.712,1.646,s)
  box(q,15.021,.292,.137,0,3.27,s*1.333,green)
  box(q,15.021,.078,.171,0,3.342,s*1.351,trim)
  // All eight windows are apertures between continuous rails and stiles.
  const spans=[[-7.154,-6.111],...Array.from({length:6},(_,j)=>[-3.917+j*1.34,-2.783+j*1.34]),[6.126,7.172]]
  let edge=-7.507
  const section=(from,to)=>{
   if(to-from>.002)box(q,to-from,1.156,.139,(from+to)*.5,2.591,s*1.331,green)
  }
  for(const [a,b] of spans){
   if(a>edge+1.67){
    section(edge,edge< -5?-5.89:4.209)
    edge=edge< -5?-4.209:5.89
   }
   const x=.5*(a+b),w=b-a
   section(edge,a)
   for(const u of [a,b])box(q,.058,1.164,.156,u,2.591,s*1.352,rubber)
   for(const y of [2.046,3.123])box(q,w+.031,.077,.173,x,y,s*1.348,rubber)
   box(q,w,.048,.16,x,2.902,s*1.35,rubber)
   box(q,w+.03,.031,.199,x,1.999,s*1.352,trim)
   const origin=direction*(7.71+x)
   pane.add(origin,2.594,direction*s*1.388,w,1.081,s===direction?0:PI)
   edge=b
  }
  section(edge,7.507)
  for(const sign of [-1,1]){
   const x=5.049*sign
   box(q,1.868,.07,.179,x,3.138,s*1.378,rubber)
   box(q,1.898,.053,.229,x,3.197,s*1.395,trim)
   for(const k of [-1,1])box(q,.089,2.937,.171,x+.849*k,1.762,s*1.334,green)
   for(let j=0;j<2;j++){
    box(q,1.88,.041,.236,x,.281+j*.086,s*1.517,j?trim:rubber)
   }
   for(const a of [-1,1])box(q,.071,.624,.269,x+.821*a,.522,s*1.311,green)
  }
  box(q,1.868,.451,.074,0,1.762,s*1.419,trim,.027)
  poster(q,1.808,.405,0,1.762,s*1.46,labels.city,s<0?PI:0)
 }
 box(q,.147,2.663,2.701,-7.446,2.102,0,green)
}

function door(frame,centre,dir,z,glass,mobile){
 // All left leaves move together in world X, likewise all right leaves.
 // Only the platform side releases. The other side keeps both latches shut.
 const x=centre+.399*dir,f=Math.sign(z)
 const white=porcelain(),dark=gasket(),brz=brass()
 const panel=(w,h,a,y,d,m,deep=.053)=>{
  box(frame,w,h,deep,x+a,y,z+d*f,m)
 }
 panel(.784,1.567,0,1.189,0,white)
 panel(.784,.329,0,2.941,0,white)
 for(const s of [-1,1]){
  const offset=s*.342
  panel(.108,1.015,offset,2.394,0,white)
  panel(.037,.97,s*.29,2.405,.014,dark,.084)
 }
 for(const y of [1.971,2.836])panel(.611,.068,0,y,.014,dark,.084)
 panel(.771,.368,0,.587,.003,paint(),.061)
 panel(.779,.052,0,.782,.011,brz,.051)
 panel(.771,.045,0,1.892,.029,brz,.034)
 panel(.028,2.712,-.381*dir,1.754,.013,dark,.078)
 panel(.678,.256,0,1.073,.027,finish('polished','#97835c'),.026)
 for(let i=0;i<6;i++)panel(.514,.018,0,1.003+i*.029,.041,dark,.01)
 for(const s of [-1,1])panel(.292,.017,s*.166,.856,.028,brz,.021)
 glass.add(x,2.408,z+f*.029,.571,.877,f===1?0:PI)
 if(!mobile)return
 const grip=x-.217*dir
 for(const y of [1.348,1.689]){
  cyl(frame,.034,.034,.087,grip,y,z+.066,brz,10).rotation.x=PI/2
 }
 beam(frame,[grip,1.348,z+.107],[grip,1.689,z+.107],.017,dark,8)
 panel(.172,.055,.19*dir,1.685,.034,paint(),.024)
 panel(.119,.012,.182*dir,1.685,.049,white,.012)
}

function cab(q,direction,labels,pane){
 const white=porcelain(),green=paint(),brz=brass(),dark=gasket()
 const nose=group(q,7.456,0,0)
 nose.rotation.y=PI/2
 box(nose,2.713,1.214,.362,0,1.391,0,white,.122)
 box(nose,2.781,.556,.481,0,1.002,-.064,green,.119)
 box(nose,2.672,.053,.046,0,1.308,.179,brz)
 box(nose,2.587,.185,.294,0,.767,.031,dark,.036)
 box(nose,2.657,.074,.281,0,.854,.044,brz,.009)
 box(nose,2.736,.39,.296,0,3.422,-.026,green,.079)
 box(nose,1.997,.341,.064,0,3.425,.137,dark,.021)
 poster(nose,1.889,.313,0,3.422,.174,labels.number)
 box(nose,.135,1.355,.182,0,2.584,.011,green)
 box(nose,.912,.228,.052,0,1.68,.192,green,.014)
 poster(nose,.857,.193,0,1.679,.222,labels.city)
 for(const s of [-1,1]){
  const x=s*.638
  box(nose,.186,1.48,.24,s*1.264,2.573,-.011,white,.031)
  const screen=group(nose,x,2.591,.096)
  screen.rotation.x=-.129
  pane.add(direction*15.262,2.591,-direction*x,1.121,1.276,direction*PI/2,-.129)
  for(const b of [-1,1]){
   box(screen,.073,1.325,.118,b*.566,0,0,dark)
   box(screen,1.154,.07,.121,0,b*.619,0,dark)
  }
  const a=[-.388*s,-.623,.119]
  beam(screen,a,[.128*s,-.185,.102],.016,dark)
  beam(screen,[-.301*s,-.293,.103],[.453*s,-.119,.102],.021,green)
  cyl(screen,.041,.044,.121,a[0],a[1],.089,brz,10).rotation.x=PI/2
  const main=direction===1
  for(const k of [0,1]){
   const u=(k?.661:.986)*s,y=1.579,r=k?.088:.134
   cyl(nose,r+.057,r+.057,.122,u,y,.181,green,17).rotation.x=PI/2
   cyl(nose,r+.023,r+.023,.048,u,y,.244,brz,18).rotation.x=PI/2
   const lens=k?(main?'#dc4d26':'#fc392e'):(main?'#fff2c8':'#bcd7ca')
   const on=(k===0)===main
   ell(nose,r,r,.037,u,y,.266,on?flat(lens,main?3.68:2.369):dark,15)
   if(on)glow(nose,u,y,.334,main?1.855:1.038,main?1.61:1.038,main?'#ffe096':'#fa3518',main?.725:.587)
  }
  // Hydraulic buffers and a folding coupling.
  cyl(nose,.129,.129,.298,.892*s,.773,.172,dark,16).rotation.x=PI/2
  box(nose,.467,.241,.069,.892*s,.773,.346,finish('enamel','#394142'),.031)
  for(let j=0;j<4;j++)box(nose,.406,.022,.042,.641*s,1.005+.061*j,.172,dark)
  beam(nose,[s*1.28,2.977,.034],[s*1.531,2.893,.19],.015,green,6)
  box(nose,.192,.292,.058,s*1.531,2.781,.183,dark,.028).rotation.y=-.446*s
 }
 box(nose,.257,.337,.494,0,.744,.167,dark,.021)
 box(nose,.41,.195,.094,0,.729,.436,brz,.03)
 box(nose,.186,.097,.062,0,.722,.467,dark)
}

export function railcars(t,trackZ){
 const root=group(t.root,0,0,trackZ),shell=group(root),gear=group(root)
 const far=group(root),room=group(root),pane=windows(),labels=insignia(),full=!!t.world
 root.userData.moving=true
 assignVehicle(root,821)
 t.train=root
 for(const direction of [-1,1]){
  const car=group(shell,direction*7.71),base=group(gear,direction*7.71)
  if(direction<0){car.rotation.y=PI;base.rotation.y=PI}
  body(car,direction,labels,pane)
  cab(car,direction,labels,pane)
  const remote=group(far,direction*7.71)
  remote.rotation.y=base.rotation.y
  if(full){collector(base);wheelsets(base)}
  box(remote,13.51,.208,2.181,0,3.713,0,finish('enamel','#6d7b79'))
  box(remote,14.49,.436,1.922,0,.58,0,gasket())
  box(remote,2.223,.287,1.79,-2.348,3.911,0,finish('enamel','#6d7b79'))
  for(const s of [-1,1]){
   box(remote,2.461,.409,2.164,s*3.226,.401,0,gasket())
   beam(remote,[1.934,3.799,s*.342],[.791,4.487,s*.342],.047,gasket(),5)
   beam(remote,[.791,4.487,s*.342],[1.924,5.069,s*.342],.037,gasket(),5)
  }
  box(remote,.127,.057,1.2,1.924,5.111,0,brass())
  carriageRoom(room,direction,full&&!!quality)
 }
 const sliding=[]
 for(const side of [-1,1]){
  const leaf=group(root),glass=windows()
  for(const x of [-7.71,7.71])for(const offset of [-5.049,5.049]){
   door(leaf,x+offset,side,1.473,glass,true)
   door(shell,x+offset,side,-1.473,pane,false)
  }
  batch(leaf);glass.finish(leaf)
  sliding.push({leaf,side})
 }
 gangway(shell)
 for(const q of [gear,shell,far]){flattenShell(q);batch(q)}
 pane.finish(shell);lightInside(room)
 blob(root,0,.201,0,31.51,4.15,.712)
 const ranges=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  const geo=o.geometry
  if(geo.userData.structural!=null)ranges.push(geo)
  if(!full)o.castShadow=false
 })
 let detailed
 const level=close=>{
  if(detailed===close)return
  detailed=close
  for(const g of ranges)g.setDrawRange(0,close?Infinity:g.userData.structural)
  gear.visible=close;far.visible=!close
 }
 if(full)t.trainView=(eye,zoom)=>{
  const distance=Math.hypot(Math.max(0,Math.abs(eye.x-root.position.x)-15.6),eye.z-trackZ)
  level(distance<(quality===2?31:quality?22:15)*zoom*(detailed?1.09:1))
 }
 level(full)
 return (date,visible)=>{
  root.visible=visible
  root.position.x=trainPosition(date)
  if(!visible)return
  const gap=.748*doorTravel(date)
  for(const {leaf,side} of sliding)leaf.position.x=gap*side
 }
}
