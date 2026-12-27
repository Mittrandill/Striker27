import {PI,T,scene,group,box,beam,ell,cyl,poster,mesh,canvasMat,finish,sin,cos,random,glow} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {frosted,dropLantern,signLight} from './lamp-fittings.js'
import {excursionPrints} from './rail-art.js'
import {cord} from './cedar.js'
import {clad} from './house-fabric.js'
import {nameplate,stationClock,departures,wheel} from './gar-signage.js'

const teal='#195550',rust='#aa502d',cream='#ffecc6',blue='#1e3349',iron='#1b3131'
const paint=()=>finish('enamel',teal),gold=()=>finish('bronze','#c79348')
const black=()=>finish('enamel',iron)
function stationTiles(){
 const glaze=canvasMat(1280,384,(g,w,h)=>{
  g.fillStyle='#b7aa8a';g.fillRect(0,0,w,h)
  for(let i=0;i<10;i++)for(let j=0;j<3;j++){
   g.save();g.translate(64+i*128,j*128+64)
   g.fillStyle=j===0?'#f7e7c8':i%2?'#418683':'#2e7d7d'
   g.fillRect(-62,-62,124,124)
   if(j===0){
    g.fillStyle=blue
    for(const y of [-58,48])g.fillRect(-62,y,124,11)
    g.fillRect(-62,-5,124,10)
    for(let k=0;k<4;k++){
     g.rotate(PI/2)
     for(const s of [-1,1]){
      g.fillStyle=k%2?teal:blue
      g.beginPath();g.ellipse(s*9,-26,7,19,s*.32,0,2*PI);g.fill()
     }
    }
    g.fillStyle=rust;g.beginPath();g.arc(0,0,14,0,PI*2);g.fill()
    g.fillStyle='#edb054';g.beginPath();g.arc(0,0,6,0,PI*2);g.fill()
   }else{
    g.strokeStyle='#aee1bd68';g.lineWidth=3
    g.beginPath();g.moveTo(-57,57);g.lineTo(-57,-57);g.lineTo(57,-57);g.stroke()
    g.strokeStyle='#09283466'
    g.beginPath();g.moveTo(57,-57);g.lineTo(57,57);g.lineTo(-57,57);g.stroke()
   }
   for(let k=0;k<1500;k++){
    g.fillStyle=k%2?'#f4ddaf22':'#1e383323'
    g.fillRect(124*(random(187+i+k)-.5),124*(random(i*723-k+91*j)-.5),1.5,2)
   }
   g.restore()
  }
 },false)
 glaze.map.wrapS=T.RepeatWrapping;glaze.map.repeat.x=2.5
 glaze.roughness=.275;glaze.metalness=.084
 return glaze
}
function bench(p){
 const teak=finish('walnut','#ecbc82'),post=black()
 for(const s of [-1,1]){
  const a=s*.468
  for(const z of [.137,.416]){
   box(p,.045,.446,.066,a,.232,z,post,.006)
   box(p,.098,.047,.102,a,.048,z,post)
   box(p,.077,.035,.091,a,.393,z,gold())
  }
  box(p,.055,.447,.062,a,.788,.103,post).rotation.x=-.112
  cord(p,[[a,.756,.128],[a,.695,.247],[a,.692,.437],[a,.611,.472],[a,.496,.389]],.018,post,18,7)
  box(p,.074,.039,.252,a,.713,.31,teak,.009)
 }
 for(let j=0;j<4;j++)clad(p,1.272,.05,.102,0,.47,.113+j*.113,teak)
 for(let j=0;j<3;j++){
  const v=.169-j*.016
  clad(p,1.278,.132,.043,0,.61+j*.152,v,teak).rotation.x=-.112
  for(const s of [-1,1])ell(p,.01,.01,.005,.47*s,.614+j*.152,v+.022,gold(),6)
 }
}

function validator(p){
 const q=group(p,-1.838,0,.146)
 q.rotation.y=PI/2
 const paintBlue=finish('enamel','#296561')
 box(q,.642,.094,.68,0,.056,0,black(),.018)
 box(q,.591,1.17,.576,0,.616,0,paintBlue,.046)
 for(const y of [.156,.94])box(q,.605,.038,.605,0,y,0,gold(),.01)
 const upper=group(q,0,1.193,.005)
 upper.rotation.x=-.241
 box(upper,.676,.521,.626,0,.0,0,gold(),.071)
 box(upper,.612,.476,.593,0,.0,.034,black(),.032)
 const screen=canvasMat(456,298,g=>{
  g.fillStyle='#123637';g.fillRect(0,0,456,298)
  g.textAlign='center'
  g.font='bold 93px Arial';g.fillStyle='#ffca6b';g.fillText('27G',228,98)
  g.font='bold 44px Arial';g.fillStyle='#fbebca';g.fillText('PINE YOLU',228,164)
  g.font='bold 33px Arial';g.fillStyle='#9de2c5';g.fillText('ÜCRETSİZ   •   5 DK',228,235)
  g.fillStyle='#66bfa8';g.fillRect(72,274,312,6)
 })
 poster(upper,.537,.356,0,.021,.333,screen)
 for(let j=0;j<4;j++)cyl(upper,.013,.013,.009,-.119+.078*j,-.197,.336,j<3?paintBlue:frosted(),10).rotation.x=PI/2
 box(q,.431,.057,.102,0,.82,.302,gold(),.012)
 box(q,.374,.025,.104,0,.82,.31,iron)
 for(let i=0;i<6;i++)box(q,.323,.02,.043,0,.284+i*.049,.29,black())
 for(const side of [-1,1]){
  box(q,.016,.772,.39,.3*side,.564,0,black())
  box(q,.021,.741,.363,.3*side,.564,0,paintBlue)
  for(const h of [.237,.886])cyl(q,.012,.012,.022,.311*side,h,.126,gold(),9).rotation.z=PI/2
 }
}
function pendant(q,z){
 const goldMetal=gold(),green=paint()
 cyl(q,.174,.126,.087,0,4.859,z,goldMetal,16)
 cyl(q,.019,.019,.973,0,4.423,z,green,9)
 cyl(q,.051,.051,.114,0,4.023,z,goldMetal,12)
 cyl(q,.117,.319,.182,0,3.915,z,green,24)
 cyl(q,.324,.321,.026,0,3.818,z,goldMetal,24)
 ell(q,.252,.166,.252,0,3.793,z,frosted(),16).castShadow=false
 cyl(q,.054,.014,.072,0,3.614,z,goldMetal,10)
 for(let j=0;j<8;j++){
  const a=j*PI/4,c=cos(a),s=sin(a)
  cord(q,[[.269*c,3.81,z+.269*s],[.234*c,3.702,z+.234*s],[.133*c,3.642,z+.133*s],[0,3.611,z]],.008,goldMetal,8,5)
 }
 glow(q,0,3.764,z,1.724,1.618,'#ffd28d',.366)
}

function vaultedRoof(q){
 const metal=paint()
 // Wall to wall transverse ribs. The lower panel follows the rounded arch.
 for(const z of [-3.105,-1.461,0,1.461,3.105]){
  const ring=mesh(q,new T.TorusGeometry(1.989,.063,6,28,PI),metal,0,2.562,z)
  ring.scale.y=1.03
  const beading=mesh(q,new T.TorusGeometry(1.947,.02,5,28,PI),gold(),0,2.573,z)
  beading.scale.y=1.03
  for(const s of [-1,1]){
   box(q,.103,.277,.112,1.989*s,2.432,z,metal)
   box(q,.144,.063,.15,1.996*s,2.339,z,gold())
  }
 }
 for(let j=0;j<15;j++){
  const a=(j+.5)*PI/15
  box(q,.465,.094,6.488,2.112*cos(a),2.562+2.161*sin(a),0,finish('lining',j%2?'#e3d7b9':'#ecdfc5')).rotation.z=a-PI/2
 }
 for(const s of [-1,1]){
  box(q,.145,.111,6.541,1.974*s,2.617,0,gold())
  box(q,.178,.052,6.513,1.955*s,2.531,0,paint())
 }
}

function facade(q,fine,t){
 const ivory=finish('brushed','#f5dfba'),green=paint(),brass=gold()
 for(const side of [-1,1]){
  const x=side*5.779
  nameplate(q,side<0?'A S T E R   G A R I':'27G    •    AKTARMA',x,3.375,3.422,4.556,.641,{seal:side<0})
  for(const j of [-1,1]){
   const u=x+j*1.348
   signLight(fine,u,3.802,3.235,.162)
   if(t.world)fixedLamp(scene,u,3.714,-121.732,4.877,4.607,{cone:.77,width:1.701})
  }
  const bracket=group(fine,side*2.249,2.352,3.787)
  box(bracket,.144,.397,.091,0,-.061,0,brass,.011)
  cord(bracket,[[0,0,.043],[0,.073,.219],[0,.062,.334],[0,0,.393]],.023,green,14)
  cord(bracket,[[0,-.214,.05],[0,-.103,.124],[0,-.026,.246],[0,.036,.357]],.013,green,12)
  dropLantern(bracket,0,-.313,.396,1.143)
  if(t.world)fixedLamp(scene,side*2.246,2.102,-121.289,6.827,5.881,{cone:.571})
  for(let i=0;i<6;i++){
   const u=side*2.247,y=.552+i*.324
   box(fine,.596,.035,.086,u,y,3.714,ivory)
  }
  for(const u of [1.447,1.695,2.407]){
   box(fine,.037,1.503,.036,side*u,5.607,3.794,brass)
  }
  beam(fine,[side*2.755,6.551,3.976],[0,7.773,3.976],.033,brass)
  for(let j=1;j<8;j++){
   const a=j*PI/16
   beam(fine,[.307*side*sin(a),6.604+.306*cos(a),3.941],[1.389*side*sin(a),6.604+.74*cos(a),3.941],.019,green)
  }
 }
 const ornament=canvasMat(640,184,(g,w,h)=>{
  g.fillStyle=teal;g.fillRect(0,0,w,h);wheel(g,320,92,2.256,cream)
 },false)
 box(fine,1.497,.442,.097,0,6.973,3.964,brass,.017)
 poster(fine,1.45,.403,0,6.975,4.016,ornament)
 // Light the upper clock from the cornice.
 for(const x of [-.68,.68]){
  cyl(fine,.087,.071,.139,x,4.868,3.889,green)
  cyl(fine,.074,.067,.014,x,4.942,3.889,frosted())
  if(t.world)fixedLamp(scene,x,4.999,-121.398,2.365,3.641)
 }
}

export function concourse(t,q,shell,fine){
 const tick=stationClock(q)
 facade(shell,fine,t)
 vaultedRoof(fine)
 if(!t.world){
  for(const z of [-2.616,0,2.616])pendant(fine,z)
  nameplate(shell,'27G   •   PINE YOLU',0,3.054,1.754,2.531,.473,{arrow:-PI/2})
  return tick
 }
 const tile=stationTiles(),print=excursionPrints()
 const trim=paint(),brass=gold()
 for(const side of [-1,1]){
  const wall=group(fine,side*2.137,0,0)
  wall.rotation.y=-side*PI*.5
  poster(wall,6.343,.762,0,.533,.012,tile)
  box(wall,6.428,.127,.087,0,.082,.029,trim)
  for(const h of [.925,2.307])box(wall,6.521,.076,.095,0,h,.025,trim)
  box(wall,6.394,.021,.105,0,.979,.032,brass)
  for(const position of [-2.052,2.052]){
   bench(group(wall,position,0,0))
   print(wall,(side===1?2:0)+(position>0?1:0),position,1.646,.037,1.153)
  }
  const wing=group(fine,side*8.942,0,0)
  wing.rotation.y=side*PI/2
  const stone=finish('brushed','#eee0c7')
  for(const y of [.617,3.303])box(wing,6.219,.129,.207,0,y,.013,stone)
  for(const a of [-2.959,0,2.959]){
   box(wing,.228,2.706,.17,a,1.963,.038,stone)
   for(let j=0;j<6;j++)box(wing,.262,.046,.199,a,.804+.416*j,.042,stone)
  }
  for(const k of [-1,1]){
   const x=k*1.444
   box(wing,1.882,2.354,.132,x,1.941,.061,trim)
   box(wing,1.786,2.231,.095,x,1.944,.101,brass)
   print(wing,(k<0?2:0)+(side>0?1:0),x,1.936,.158,2.304)
   signLight(wing,x,3.297,.128)
   if(t.world)fixedLamp(scene,side*9.475,3.213,-125.5-side*x,5.38,5.7,{cone:.892})
  }
  for(const dir of [-1,1]){
   const a=group(fine,side*2.19,0,3.34*dir)
   box(a,.511,.211,.539,0,2.423,0,trim)
   box(a,.553,.036,.565,0,2.328,0,brass)
  }
 }
 for(const z of [-2.616,0,2.616]){
  pendant(fine,z)
  if(t.world)fixedLamp(scene,0,3.667,-125.5+z,6.547,5.171,{cone:.832,width:1.168})
 }
 validator(fine)
 const update=departures(fine,t)
 nameplate(shell,'27G   •   PINE YOLU',0,3.054,1.754,2.531,.473,{arrow:-PI/2,back:true})
 nameplate(shell,'PERON   1',0,3.054,-1.754,2.231,.473,{seal:true,back:'Ç I K I Ş'})
 for(const k of [-1,1])for(const s of [-1,1]){
  const u=.897*s,z=k*1.754-.057
  cyl(fine,.017,.017,1.12,u,3.783,z,black(),8)
  for(const y of [3.336,4.328])cyl(fine,.037,.044,.063,u,y,z,brass,10)
 }
 return date=>{tick(date);if(q.visible)update(date)}
}
