import {T,scene,cam,PI,tau,sin,cos,group,mesh,box,cyl,beam,ell,batch,finish,canvasMat,poster} from './engine.js'
import {glassPane} from './surfaces.js'
import {beacon} from './beacon.js'
import {cord} from './cedar.js'
import {lifebuoy} from './seawalk.js'
import {dropLantern,glazedPane,signLight} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {lanternRock} from './kayak.js'

const brass=()=>finish('bronze','#d29743')
const rail=()=>finish('enamel','#143434')
const cap=()=>finish('enamel','#255555')

function plate(){
 return canvasMat(960,210,(g,w,h)=>{
  g.fillStyle='#153d41';g.fillRect(0,0,w,h)
  g.strokeStyle='#daae5f';g.lineWidth=6
  g.beginPath();g.roundRect(14,14,w-28,h-28,28);g.stroke()
  g.fillStyle='#ffebbd';g.font='bold 35px Georgia';g.textAlign='center'
  g.fillText('F   E   N   E   R',480,63)
  g.font='bold 93px Georgia'
  g.fillText('CAPE SOL',480,164,825)
  for(const s of [-1,1]){
   g.fillStyle='#d9a35a'
   g.fillRect(480+224*s-73,48,146,4)
  }
 },false)
}

function galleryStair(q){
 const iron=rail(),gold=brass(),hemp=finish('canvas','#cfaa70')
 const stone=finish('quay','#d8c4a5',1.4,.15)
 const p=group(q)
 p.rotation.y=2.231
 const lamp=(u,y,v,w,r)=>{
  const x=q.position.x+u*cos(2.231)+v*sin(2.231),z=q.position.z-u*sin(2.231)+v*cos(2.231)
  fixedLamp(scene,x,y,z,w,r,{angle:2.231,cone:.597})
 }
 const frame=finish('marble','#f4e2c0'),oak=finish('timber','#174643')
 box(p,1.139,2.22,.323,0,3.174,1.299,frame,.046)
 box(p,.937,2.116,.27,0,3.126,1.377,iron,.02)
 for(let j=0;j<6;j++)box(p,.144,1.953,.056,(j-2.5)*.15,3.131,1.502,oak,.004)
 for(const s of [-1,1]){
  const u=s*.574
  box(p,.102,2.164,.121,u,3.164,1.392,frame,.016)
  box(p,.155,.182,.154,u,2.183,1.388,stone,.009)
  box(p,.336,.515,.027,s*.195,2.716,1.541,rail(),.014)
  box(p,.281,.451,.024,s*.195,2.716,1.556,oak,.008)
  box(p,.69,.117,.103,0,3.49+s*.357,1.533,iron,.012)
  box(p,.096,.646,.074,s*.349,3.49,1.55,iron)
  for(const a of [-1,1]){
   const v=s*.149,y=3.49+a*.15
   box(p,.282,.277,.03,v,y,1.569,glazedPane(),.008)
  }
  beam(p,[u,3.882,1.397],[u,4.232,1.755],.029,gold)
 }
 for(const y of [2.279,2.954,3.974]){
  box(p,.162,.041,.029,-.366,y,1.543,gold,.009)
  cyl(p,.018,.018,.099,-.455,y,1.574,gold,7)
 }
 box(p,.093,.231,.021,.365,3.066,1.559,gold,.019)
 ell(p,.048,.046,.046,.365,3.103,1.62,gold)
 box(p,1.438,.086,.832,0,4.293,1.424,cap()).rotation.x=.206
 box(p,1.457,.051,.061,0,4.219,1.832,gold)
 box(p,1.266,.154,.571,0,2.124,1.714,stone)
 box(p,1.222,.04,.554,0,2.204,1.714,frame)
 box(p,1.318,.32,.077,0,4.661,1.336,gold,.023)
 poster(p,1.278,.277,0,4.661,1.377,plate())
 signLight(p,0,4.862,1.324,.091)
 lamp(0,4.819,1.78,2.14,4.16)
 beam(p,[-.816,4.02,1.13],[-.816,4.02,1.613],.027,iron)
 beam(p,[-.816,4.02,1.613],[-.816,3.908,1.613],.014,gold)
 dropLantern(p,-.816,3.621,1.613,.982)
 lamp(-.816,3.621,1.613,4.947,5.614)
 for(const s of [-1,1]){
  const x=s*.428
  const u=2.514
  cord(p,[[x,2.094,1.957],[x,2.779,1.967],[x,2.898,2.194],[x,2.791,2.487],[x,2.536,u],[x,-.801,u+.51]],.039,iron,23)
  for(let j=1;j<8;j++)cyl(p,.044,.044,.057,x,.075+j*.277,u+.441-.042*j,gold,10)
 }
 for(let i=0;i<9;i++){
  const y=1.84-.284*i
  beam(p,[-.428,y,2.61+.045*i],[.428,y,2.61+.045*i],.036,iron,9)
 }
 let previous
 for(let j=0;j<=18;j++){
  const a=.368+j*(tau-.736)/18
  const u=2.13*sin(a),v=2.13*cos(a)
  cyl(p,.029,.04,.749,u,2.422,v,iron,9)
  cyl(p,.075,.091,.047,u,2.098,v,gold,9)
  ell(p,.045,.055,.045,u,2.811,v,gold,8)
  if(previous){
   const start=previous,end=[u,2.737,v]
   cord(p,[start,[(start[0]+u)*.502,2.614,(start[2]+v)*.502],end],.017,hemp,7,5)
  }
  previous=[u,2.737,v]
 }
 const ring=group(p)
 ring.rotation.y=-1.162
 lifebuoy(ring,0,2.573,2.143,.974)
 batch(ring);batch(p)
}

// The same painted shell carries daylight gloss, the light of the
// keeper's lamp at the gallery door and a damp band below the stonework.
export function lighthouse(root){
 const q=group(root,lanternRock.x,0,lanternRock.z)
 const white=finish('limewash','#faedd5',2.317,.437)
 const red=finish('limewash','#dd4129',2.317,.437)
 const sand=finish('quay','#d6c4aa',4.2,.817)
 const roof=cap(),iron=rail(),gold=brass()
 const marble=finish('marble','#f5e3c6',3.51,.266)
 const shape=(r0,r1,h,y,m,n=48)=>cyl(q,r0,r1,h,0,y,0,m,n)
 shape(2.17,2.621,2.133,.849,sand)
 shape(2.258,2.143,.169,1.884,stoneTrim())
 shape(2.301,2.307,.131,2.009,marble)
 shape(1.429,1.583,.393,2.271,stoneTrim())
 shape(1.471,1.486,.063,2.465,marble)
 for(let j=0;j<5;j++){
  const r=1.426-.092*j
  shape(r-.092,r,1.103,3.02+j*1.102,j%2===1?red:white)
 }
 shape(1.046,1.022,.119,7.967,marble)
 shape(1.472,.975,.45,8.202,white)
 shape(1.554,1.552,.174,8.479,roof)
 shape(1.562,1.561,.033,8.532,gold)
 shape(1.534,1.552,.032,8.583,iron)
 shape(1.019,1.019,.322,8.74,red)
 shape(1.059,1.048,.069,8.898,roof)
 shape(.978,1.059,.039,8.953,gold)
 shape(1.071,.979,.059,10.153,gold)
 shape(1.109,1.11,.119,10.23,roof)
 shape(1.176,1.107,.034,10.315,gold)
 shape(.16,1.166,.539,10.594,roof)
 shape(.146,.168,.061,10.899,iron)
 shape(.021,.049,1.156,11.058,gold,14)
 ell(q,.114,.131,.114,0,10.968,0,gold)
 for(let j=0;j<20;j++){
  const a=j*tau/20,u=sin(a),v=cos(a)
  const at=(r,y)=>[r*u,y,r*v]
  cyl(q,.022,.031,.744,...at(1.459,8.959),iron,7)
  cyl(q,.055,.061,.072,...at(1.459,8.626),gold,7)
  ell(q,.033,.049,.033,...at(1.459,9.339),gold,7)
  beam(q,at(.14,10.872),at(1.141,10.351),.015,iron,5)
  if(j%2)continue
  cyl(q,.042,.049,1.241,...at(.932,9.537),roof,8)
  for(const y of [9.021,9.532,10.059])cyl(q,.061,.057,.047,...at(.932,y),gold,8)
  beam(q,at(.997,8.023),at(1.449,8.417),.061,iron,7)
  const b=a+.2*PI
  beam(q,at(.931,9.586),[.931*sin(b),9.586,.931*cos(b)],.017,roof,7)
 }
 for(const [r,y,d,m] of [[1.458,8.871,.023,iron],[1.458,9.078,.015,iron],[1.458,9.314,.031,gold]]){
  mesh(q,new T.TorusGeometry(r,d,6,48),m,0,y,0).rotation.x=PI*.5
 }
 for(let j=0;j<4;j++){
  const a=PI*.5*j+2.44,u=sin(a),v=cos(a),h=5.486+j*.582,r=1.428-(h-2.471)*.083
  const frame=group(q,u*r,h,v*r)
  frame.rotation.set(-.082,a,0,'YXZ')
  box(frame,.497,.756,.125,0,0,0,marble,.023)
  box(frame,.375,.649,.046,0,0,.074,iron,.008)
  box(frame,.311,.586,.039,0,0,.085,glazedPane(),.008)
  box(frame,.364,.029,.024,0,0,.116,gold)
  box(frame,.022,.64,.027,0,0,.116,gold)
  box(frame,.557,.077,.213,0,-.397,0,marble,.013)
  batch(frame)
 }
 galleryStair(q)
 batch(q)
 const glass=glassPane({color:0xcbe6e4,metalness:.394,opacity:.193,roughness:.13,transparent:true,depthWrite:false})
 const panels=shape(.927,.927,1.232,9.54,glass,30)
 panels.castShadow=false;panels.renderOrder=2
 q.traverse(o=>o.layers.enable(2))
 fixedLamp(scene,q.position.x,9.601,q.position.z,8.17,5.91,{cone:.176})
 return beacon(q,cam)
}

function stoneTrim(){
 return finish('masonry','#dccdb1',3.392,.416)
}
