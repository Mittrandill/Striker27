import {T,PI,scene,group,batch,finish,box,cyl,beam,ell,mesh,poster,canvasMat,glow,sin,cos,random} from './engine.js'
import {dropLantern,frosted} from './lamp-fittings.js'
import {cord} from './cedar.js'
import {fixedLamp} from './street-lights.js'
import {clad} from './house-fabric.js'
import {mountDoor} from './home-door.js'

const pine='#664330',brass='#c29b62',teal='#255953',ink='#174242',blue='#173c57',cream='#f6e4b7'

function texturedGlass(){
 const m=canvasMat(600,360,(g,w,h)=>{
  const glow=g.createLinearGradient(0,0,0,h)
  glow.addColorStop(0,'#24424b');glow.addColorStop(.57,'#517674');glow.addColorStop(1,'#2a4b54')
  g.fillStyle=glow;g.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=9){
   const a=g.createLinearGradient(i,0,i+9,0)
   a.addColorStop(0,'#10393b97');a.addColorStop(.67,'#ced7b955');a.addColorStop(1,'#102a2d61')
   g.fillStyle=a;g.fillRect(i,0,9,h)
  }
  for(let i=0;i<3501;i++){
   g.fillStyle=i%2?'#b7e8de26':'#1d3b4d3d'
   g.fillRect(w*random(i),h*random(313+i),.7+2*random(20+i),2+9*random(i+13))
  }
 },false)
 m.roughness=.263;m.metalness=.247;m.envMapIntensity=1.57
 return m
}

export function cottageDoor(frame,world){
 const active=world?.c.starter
 const door=active?mountDoor(world,frame,.531,.104,.471,1.105,.193):null
 const p=door?.leaf||frame,handle=door?.handle||p
 const walnut=finish('walnut','#e4c5a8'),paint=finish('enamel',teal),trim=finish('enamel','#548573')
 const gilt=finish('bronze',brass),dark=finish('enamel',ink)
 box(p,active?1.067:1.245,active?2.232:2.291,.089,0,active?1.129:1.145,.047,walnut)
 box(p,1.084,2.223,.024,0,1.137,.101,dark)
 for(const s of [-1,1]){
  box(frame,.106,2.318,.166,s*.598,1.159,.082,walnut,.007)
  box(frame,.033,2.306,.036,s*.554,1.151,.177,finish('timber',pine))
  box(p,.084,2.176,.049,s*.476,1.139,.132,paint,.007)
  for(const [h,y] of [[.652,.489],[.467,1.142]]){
   const x=s*.217
   box(p,.397,h,.037,x,y,.121,paint,.006)
   box(p,.328,h-.063,.033,x,y,.141,trim,.012)
   box(p,.282,h-.107,.032,x,y,.147,finish('enamel','#38665b'),.012)
   for(const a of [-1,1]){
    box(p,.018,h-.052,.023,x+.169*a,y,.164,paint,.004)
    box(p,.348,.018,.023,x,y+a*(h-.043)*.5,.164,paint,.004)
   }
  }
 }
 for(const y of [.22,1.164,2.049])cyl(frame,.012,.012,.102,-.531*(door?.side??1),y,.168,gilt)
 box(frame,1.403,.096,.193,0,2.311,.091,walnut,.008)
 box(frame,1.332,.025,.196,0,2.257,.103,gilt)
 box(p,.061,1.348,.041,0,.735,.145,paint,.006)
 for(const y of [.116,.852,1.44,2.155])box(p,1.031,.094,.061,0,y,.135,paint,.008)
 box(p,1.054,.048,.022,0,.04,.16,gilt)
 for(let i=-5;i<=5;i++)cyl(p,.0055,.006,.01,i*.094,.037,.174,dark,8).rotation.x=PI/2
 poster(p,.886,.636,0,1.8,.127,texturedGlass())
 for(const y of [1.568,2.026])box(p,.656,.025,.027,0,y,.15,paint)
 for(const s of [-1,1]){
  box(p,.027,.668,.037,s*.326,1.795,.151,paint)
  for(const j of [-1,1]){
   beam(p,[0,1.797+j*.234,.153],[s*.234,1.797,.153],.009,gilt)
   beam(p,[s*.234,1.797,.153],[s*.327,1.797+j*.104,.153],.006,gilt)
  }
 }
 cyl(p,.034,.034,.024,0,1.797,.159,gilt,18).rotation.x=PI/2
 // Hinged mail slot, handle backplate, lock and the screws that hold them.
 box(p,.321,.074,.019,0,.852,.177,finish('bronze','#734b2a'),.006)
 box(p,.281,.039,.015,0,.85,.193,dark,.002)
 box(p,.287,.035,.008,0,.859,.201,gilt,.003).rotation.x=-.467
 box(p,.089,.236,.023,.471,1.067,.178,gilt,.013)
 for(const y of [.969,1.166])cyl(p,.005,.005,.009,.47,y,.19,dark,8).rotation.x=PI/2
 for(const [y,r] of [[1.034,.018],[1.106,.027]])cyl(p,r,r,.026,.47,y,.19,gilt,16).rotation.x=PI/2
 cyl(p,.008,.009,.005,.47,1.036,.205,dark).rotation.x=PI/2
 box(p,.008,.019,.008,.47,1.027,.205,dark)
 cord(handle,[[.471,1.105,.181],[.471,1.105,.249],[.451,1.105,.267],[.393,1.105,.264],[.32,1.11,.257]],.015,gilt,20,9)
 ell(handle,.021,.019,.018,.324,1.11,.258,gilt)
 if(door)batch(p,true)
}

function enamelTag(p){
 const plate=canvasMat(408,498,g=>{
  g.fillStyle=blue;g.fillRect(0,0,408,498)
  g.beginPath();g.roundRect(18,18,372,462,34)
  g.strokeStyle=cream;g.lineWidth=10;g.stroke()
  g.fillStyle=cream;g.textAlign='center'
  g.font='bold 43px Arial';g.fillText('TERRA',204,89)
  g.font='bold 40px Arial';g.fillText('SOKAK',204,138)
  g.fillRect(73,167,262,4)
  g.font='bold 237px Georgia';g.fillText('3',204,370)
  g.font='bold 29px Arial';g.fillText('A S T E R',204,455)
 },false)
 plate.roughness=.317;plate.metalness=.151
 box(p,.346,.452,.061,-.835,1.748,.038,finish('enamel',blue),.022)
 poster(p,.321,.428,-.835,1.748,.071,plate)
 for(const s of [-1,1])for(const a of [-1,1])ell(p,.006,.006,.004,-.835+s*.128,1.748+a*.174,.073,brass,8)
}
function doorstep(p,world,x,z){
 // Limestone bullnose, little terracotta risers and a woven coir mat.
 const stone=finish('quay','#f2ddaf'),ceramic=finish('enamel','#904637')
 for(let i=0;i<3;i++){
  const width=1.984-.135*i,depth=1.256-.236*i
  const y=.022+i*.032
  clad(p,width,.034,depth,0,y-.017,.5*depth,stone)
  box(p,width+.031,.031,.11,0,y-.005,depth-.009,finish('brushed','#d0bb9c'),.008)
  for(const side of [-1,1])box(p,.062,.011,depth-.098,side*(width*.5-.049),y+.004,(depth-.098)*.5,ceramic)
  box(p,width-.159,.016,.022,0,y-.019,depth+.049,ceramic)
  for(let j=-8;j<=8;j++)box(p,.018,.013,.013,j*.084,y-.019,depth+.064,cream).rotation.z=PI/4
  world.floors.add(x,y,z+depth/2,width,depth)
 }
 const mat=canvasMat(640,320,(g,w,h)=>{
  g.fillStyle='#9e6539';g.fillRect(0,0,w,h)
  g.strokeStyle=ink;g.lineWidth=9
  for(const a of [21,42])g.strokeRect(a,a,w-2*a,h-2*a)
  for(let j=0;j<5;j++){
   g.save();g.translate(123+99*j,h/2);g.rotate(PI/4)
   for(const [r,color] of [[36,teal],[27,cream],[20,redTile],[12,teal]]){
    g.fillStyle=color;g.fillRect(-r,-r,2*r,2*r)
   }
   g.restore()
  }
  for(let k=0;k<19000;k++){
   g.fillStyle=k%2?'#2d14082c':'#f5dd8942'
   g.fillRect(random(k)*w,random(701+k)*h,1,2+random(k-31)*7)
  }
 },false)
 mat.roughness=.97;mat.normalMap=finish('weave','#ffffff',4,2).normalMap
 box(p,.901,.013,.432,0,.093,.442,finish('canvas','#663a22'))
 poster(p,.902,.434,0,.101,.442,mat).rotation.x=-PI/2
 world.floors.add(x,.101,z+.442,.901,.432)
}
const redTile='#a93e2c'
function cover(p){
 const hood=group(p,0,2.654,.596),copper=finish('bronze','#8b5f40')
 hood.rotation.x=.231
 const paint=finish('enamel',teal),wood=finish('timber',pine)
 box(hood,2.235,.096,1.37,0,-.028,0,wood)
 for(let j=-11;j<=11;j++){
  const x=.095*j
  box(hood,.091,.022,1.358,x,-.082,0,j%3?paint:finish('enamel','#3a7162'))
  // Shallow channels with curved caps bend over the eave.
  mesh(hood,new T.CylinderGeometry(.056,.053,1.412,9,1,true,0,PI).rotateY(-PI/2).rotateX(-PI/2),j%4?finish('oxide','#c98366'):finish('oxide','#e49c76'),x,.026,0)
 }
 for(const s of [-1,1]){
  box(hood,.091,.164,1.441,s*1.121,.004,0,paint,.008)
  box(hood,.059,.078,1.374,s*.936,-.129,0,wood)
  const x=.937*s
  box(p,.061,.531,.067,x,2.332,.098,copper)
  beam(p,[x,2.113,.12],[x,2.359,1.211],.022,copper)
  cord(p,[[x,2.103,.143],[x,2.21,.314],[x,2.322,.457],[x,2.364,.806],[x,2.398,1.194]],.017,copper)
  for(const y of [2.138,2.49])cyl(p,.013,.014,.019,x,y,.134,brass,8).rotation.x=PI/2
 }
 box(hood,2.244,.144,.092,0,-.012,.675,paint)
 box(hood,2.301,.022,.026,0,-.05,.729,copper)
 beam(hood,[-1.132,.076,.701],[1.132,.076,.701],.033,copper)
}
export function entrance(p,world,x,z){
 cottageDoor(group(p,0,.086,.011),world)
 doorstep(p,world,x,z)
 enamelTag(p)
 cover(p)
 // The bell and lamp have their own enamel escutcheons.
 const green=finish('enamel',teal),bronz=finish('bronze',brass)
 box(p,.13,.188,.051,.822,1.268,.037,green,.014)
 cyl(p,.042,.042,.032,.822,1.264,.073,bronz,20).rotation.x=PI/2
 cyl(p,.029,.029,.041,.822,1.264,.081,cream,20).rotation.x=PI/2
 cyl(p,.091,.091,.084,.816,2.219,.055,bronz,18).rotation.x=PI/2
 cord(p,[[.816,2.217,.053],[.816,2.285,.177],[.816,2.259,.329],[.816,2.18,.334]],.017,green)
 dropLantern(p,.816,1.954,.336,.849)
 cyl(p,.087,.089,.016,.816,1.817,.337,frosted(),12)
 glow(p,.816,1.891,.431,.93,.99,'#ffb767',.396)
 fixedLamp(scene,x+.801,1.89,z+.501,6.447,4.838,{cone:.59})
 fixedLamp(scene,x-.84,1.786,z+.649,1.201,3.631,{cone:.343})
 fixedLamp(scene,x+2.072,1.587,z+.131,2.646,3.857,{width:1.241})
 fixedLamp(scene,x,2.39,z+.992,2.57,3.965,{width:1.79,cone:.952})
}
