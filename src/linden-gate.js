import {scene,PI,group,box,cyl,ell,beam,finish,flat,canvasMat,poster,blob,batch,combineInterior} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {cord} from './cedar.js'
import {fixedLamp} from './street-lights.js'
import {dropLantern,frosted} from './lamp-fittings.js'

const shade='#184238',dark='#143533',teal='#328073'
const gilt='#ebc17a',linen='#fff2ce',caramel='#c28a45'
const iron=()=>finish('enamel',dark)
const bronze=()=>finish('bronze','#ca9856')

function emblem(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r,r)
 g.fillStyle=gilt;g.beginPath();g.arc(0,0,1.11,0,PI*2);g.fill()
 g.fillStyle=shade;g.beginPath();g.arc(0,0,1.041,0,PI*2);g.fill()
 g.fillStyle=gilt;g.beginPath()
 g.moveTo(0,-.521)
 g.bezierCurveTo(-.46,-1.02,-1.14,-.252,-.416,.272)
 g.lineTo(0,.84);g.lineTo(.421,.27)
 g.bezierCurveTo(1.16,-.246,.473,-1.01,0,-.521);g.fill()
 g.strokeStyle=shade;g.lineWidth=.047
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const a=.44-i*.093,v=-.246+.24*i
  g.beginPath();g.moveTo(0,v-.148);g.lineTo(s*a,v+.084);g.stroke()
 }
 g.beginPath();g.moveTo(0,-.739);g.lineTo(0,.718);g.stroke();g.restore()
}

function banner(out){
 return canvasMat(1600,282,(g,w,h)=>{
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  g.strokeStyle=gilt;g.lineWidth=6;g.strokeRect(13,13,w-26,h-26)
  for(const x of [141,1459])emblem(g,x,h/2,77)
  g.textAlign='center';g.fillStyle=linen
  g.font='bold 122px Georgia';g.fillText(out?'Ç I K I Ş':'WILLOW   PARKI',800,147,1066)
  g.fillStyle=gilt;g.font='bold 50px Arial'
  g.fillText(out?'‹   ALTIS AVM       •       PANORA   ›':'A T L A S       •       A L T I S',800,225,1028)
 })
}
function relief(p,s,x,y,z){
 for(let k=0;k<5;k++){
  const a=s*(.441-.147*k),u=x+s*(.129+.092*k),v=y+.145*k
  const leaf=ell(p,.057,.158,.029,u,v,z,bronze(),8)
  leaf.rotation.z=-s*.863+a
 }
 cord(p,[[x,y-.126,z],[x+s*.238,y+.242,z],[x+s*.416,y+.641,z]],.011,bronze(),11,5)
}
export function lindenGate(w,p){
 const q=group(p,112,0,-99)
 const trim=bronze(),metal=iron(),stone=finish('masonry','#e3c99f'),cap=finish('marble','#f6e6ca')
 const lintel=finish('walnut','#d1a071')
 for(const s of [-1,1]){
  const x=s*3.165
  clad(q,.709,2.996,.791,x,1.492,0,stone)
  for(const [y,r,h,mat] of [[.106,.977,.219,cap],[.277,.844,.093,trim],[2.711,.795,.089,trim],[2.849,.829,.19,cap],[2.983,1.029,.072,metal]]){
   box(q,r,h,r+.035,x,y,0,mat)
  }
  for(const t of [-1,1]){
   box(q,.482,2.127,.093,x,1.501,.412*t,metal)
   for(const k of [-1,1])box(q,.026,2.057,.02,x+k*.205,1.501,.464*t,trim)
   for(let k=0;k<6;k++){
    const y=.722+k*.317
    box(q,.197,.197,.025,x,y,.464*t,k%2?teal:caramel).rotation.z=PI/4
    cyl(q,.044,.044,.035,x,y,.482*t,trim,9).rotation.x=PI/2
   }
   const z=.921*t
   beam(q,[x,2.767,t*.424],[x,2.952,z],.032,metal)
   beam(q,[x,2.792,z],[x,3.101,z],.029,trim)
   dropLantern(q,x,2.448,z,1.179)
   fixedLamp(scene,112+x,2.423,-99+z,7.389,5.317,{cone:.527})
  }
  w.wall(112+x,-99,1.014,1.055)
  blob(q,x,.009,0,3.166,2.78,.779)
  const v=5.675*s
  clad(q,4.344,.44,.494,v,.218,0,stone)
  box(q,4.401,.126,.539,v,.464,0,cap)
  for(let j=0;j<19;j++){
   const a=v+(j-9)*.223,h=.7+.159*Math.cos((j-9)*.349)
   cyl(q,.018,.019,h,a,.532+h/2,0,metal,6)
   cyl(q,.002,.039,.099,a,.557+h,0,trim,6)
  }
  for(const h of [.609,.964])box(q,4.412,.045,.051,v,h,0,metal)
  clad(q,.546,1.352,.592,7.831*s,.676,0,stone)
  box(q,.643,.093,.713,7.831*s,1.368,0,cap)
  w.wall(112+v,-99,4.881,.56,false)
 }
 clad(q,7.531,.238,1.309,0,3.154,0,lintel)
 for(let i=-10;i<=10;i++){
  const x=i*.368
  box(q,.146,.138,1.997,x,3.337,0,metal)
  for(const s of [-1,1])box(q,.124,.112,.037,x,3.338,.999*s,trim)
 }
 const yAt=x=>3.362+.839*(1-(x/3.534)**2)
 for(const t of [-1,1]){
  const z=t*.558
  for(const y of [0,.093]){
   const points=Array.from({length:17},(_,i)=>{
    const x=(i-8)*.445
    return [x,yAt(x)+y,z]
   })
   cord(q,points,y?.025:.047,y?trim:metal,43,7)
  }
  for(let i=-8;i<=8;i++){
   const x=i*.394,h=yAt(x)-3.391
   if(h>.07)cyl(q,.018,.018,h,x,3.391+h*.5,z,metal,6)
  }
  for(const x of [-2.53,0,2.53])box(q,.093,.297,.531,x,3.156,.821*t,metal)
  box(q,5.467,1.002,.124,0,3.181,1.094*t,metal)
  poster(q,5.313,.936,0,3.181,1.163*t,banner(t<0),t<0?PI:0)
  box(q,5.395,.042,.067,0,2.661,1.094*t,flat('#ffdea3',1.714))
  for(const s of [-1,1])relief(q,s,s*.103,3.672,t*1.172)
 }
 fixedLamp(scene,112,2.596,-99,17.593,5.183,{width:4.643,cone:.796})
 flattenShell(q);batch(q);combineInterior(q)
}

export function gardenLamp(w,p,x,z,dir=1){
 const stand=iron(),trim=bronze(),q=group(p,x,0,z)
 cyl(q,.092,.173,.31,0,.152,0,stand)
 cyl(q,.053,.079,3.084,0,1.807,0,stand)
 for(const h of [.327,.54,2.382,3.028,3.293])cyl(q,.094,.088,.063,0,h,0,trim,10)
 const stem=[[0,2.813,0],[0,3.095,.135*dir],[0,3.242,.541*dir],[0,3.081,.847*dir],[0,2.929,.837*dir]]
 cord(q,stem,.032,stand,14,6)
 beam(q,[0,2.507,0],[0,3.146,.569*dir],.02,trim,6)
 cyl(q,.026,.029,.162,0,2.996,.835*dir,stand,7)
 ell(q,.068,.123,.071,0,3.442,0,trim,8)
 dropLantern(q,0,2.556,.835*dir,1.357)
 fixedLamp(scene,x,2.618,z+.835*dir,20.072,7.635,{cone:.468})
 w.wall(x,z,.261,.261)
 blob(q,0,.006,0,1.572,1.447,.697)
 batch(q)
}

export function lowLamp(w,p,x,z){
 const metal=iron(),trim=bronze()
 cyl(p,.082,.126,.689,x,.337,z,metal,8)
 cyl(p,.087,.103,.196,x,.773,z,frosted(),8)
 for(const y of [.672,.874])cyl(p,.112,.108,.034,x,y,z,trim,8)
 cyl(p,.053,.146,.089,x,.917,z,metal,8)
 fixedLamp(scene,x,.841,z,3.75,4.179,{cone:.5})
 w.wall(x,z,.238,.238,false)
}
