import {T,PI,scene,group,box,cyl,ell,mesh,beam,poster,finish,canvasMat,batch,combineInterior,blob,mat,sin,random} from './engine.js'
import {food} from './data.js'
import {fruitGeometry,peel} from './market-goods.js'
import {basilLeaf,lemon} from './meals.js'
import {awningCloth} from './canvas-shades.js'
import {lemonadeSign} from './poyraz-sign.js'
import {festoon} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'

const lagoon='#1e655b',gold='#cc9353',canvas='#fff2cc'
function chalk(message){
 return canvasMat(512,168,(g,w,h)=>{
  g.fillStyle='#133738';g.fillRect(0,0,w,h)
  g.strokeStyle='#d7bc72';g.lineWidth=4;g.setLineDash([7,6]);g.strokeRect(15,15,w-30,h-30)
  g.textAlign='center';g.fillStyle=canvas;g.font='bold italic 79px Georgia'
  g.fillText(message,w/2,111,w-78)
 },false)
}
function jar(p,x,s){
 const q=group(p,x,.981,.506),oak=finish('timber','#b0743d'),metal=finish('bronze',gold)
 const glass=new T.MeshStandardMaterial({color:'#cefbfb',transparent:true,opacity:.213,roughness:.127,metalness:.053,depthWrite:false})
 const tonic=mat(s>0?'#eeac13':'#e6ce48',.279)
 const lid=finish('enamel',s>0?lagoon:'#db6b31')
 cyl(q,.143,.185,.093,0,.066,0,oak,20)
 cyl(q,.153,.168,.026,0,.024,0,metal,20)
 cyl(q,.156,.174,.461,0,.333,0,glass,28).castShadow=false
 cyl(q,.119,.156,.046,0,.588,0,glass,28).castShadow=false
 const fill=s>0?.374:.304
 cyl(q,.148,.161,fill,0,.103+fill*.5,0,tonic,28)
 cyl(q,.143,.143,.062,0,.619,0,lid,24)
 cyl(q,.143,.143,.013,0,.649,0,metal,24)
 ell(q,.029,.037,.029,0,.675,0,oak,9)
 for(let j=0;j<3;j++){
  const o=lemon(q,.03*sin(j*7+s),.177+j*.082,.159,1.427)
  o.scale.setScalar(1.267)
  basilLeaf(q,s*.093,.153+.1*j,.131,2.628+j*.31,.089,1.13)
 }
 beam(q,[0,.165,.144],[0,.165,.243],.019,metal,10)
 cyl(q,.022,.022,.112,0,.169,.213,metal,10)
 box(q,.025,.022,.092,0,.222,.227,lid,.006).rotation.x=.221
 cyl(q,.021,.02,.057,0,.144,.238,metal)
}

function harvest(parent){
 const q=group(parent,0,.981,.485)
 const wood=finish('timber','#a25c35'),brass=finish('bronze',gold)
 const lemons=new T.InstancedMesh(fruitGeometry('lemon'),peel(),27)
 const pose=new T.Object3D()
 const palette=['#e5a523','#f7b711','#ffcf29','#e5c631','#f2c92c','#f9ba25']
 let i=0
 for(let row=0;row<3;row++)for(let j=-4;j<=4;j++){
  const x=j*.137+random(i+9)*.029,y=.076+(row===2?.103:0),z=row===2?.039:row===1?-.074:.116
  pose.position.set(x,y,z)
  pose.rotation.set(.36+i*.948,i*1.44,.36+random(i))
  pose.scale.setScalar(.063+random(i*2)*.013)
  pose.updateMatrix()
  lemons.setMatrixAt(i,pose.matrix)
  lemons.setColorAt(i,new T.Color(palette[Math.floor(palette.length*random(i+61))]))
  if(!(i%2))basilLeaf(q,x,y+.036,z+.029,i*2.397,.14,.216+random(i+2)*.36)
  i++
 }
 lemons.receiveShadow=lemons.castShadow=true
 q.add(lemons)
 for(const s of [-1,1]){
  box(q,1.372,.073,.046,0,.039,s*.224,wood)
  box(q,.046,.112,.46,s*.662,.064,0,wood)
  for(const d of [-1,1]){
   box(q,.046,.176,.046,s*.662,.084,d*.217,wood)
   cyl(q,.008,.009,.014,s*.662,.043,d*.25,brass,7).rotation.x=PI/2
  }
 }
}

function surfboard(q,x,s){
 // A miniature longboard on each end of the awning, with a centre
 // stringer, rails in two colours and a matching brass pin.
 const board=group(q,x,1.681,.826)
 board.rotation.z=-.105*s
 const m=finish('enamel',s>0?'#4ca2a0':'#f0bb3e')
 const v=ell(board,.149,.633,.033,0,0,0,m,18)
 v.castShadow=false
 const stripe=finish('enamel',canvas)
 box(board,.018,1.178,.017,0,.017,.029,stripe)
 for(const i of [0,1,2]){
  const h=-.28+i*.077
  box(board,.248+i*.012,.023,.023,0,h,.027,i===1?finish('enamel','#bb5028'):stripe).rotation.z=.267
 }
 for(const h of [-.391,.445])
  cyl(board,.018,.019,.069,0,h,0,finish('bronze',gold)).rotation.x=PI/2
 batch(board)
}

export function lemonade(w){
 const t=w.town,x=99,z=17.23,p=group(t.root,x,0,z)
 p.rotation.y=PI
 const frame=finish('timber','#8c4e2e'),light=finish('timber','#bc7d49')
 const paint=finish('enamel',lagoon),brass=finish('bronze',gold)
 for(const s of [-1,1]){
  for(const a of [-1,1]){
   const u=1.223*s,v=.766*a
   box(p,.099,2.568,.103,u,1.271,v,frame)
   for(const h of [.219,.988,2.1,2.308])box(p,.12,.054,.122,u,h,v,brass)
   box(p,.124,.18,.126,u,.064,v,paint,.011)
   beam(p,[u,1.887,v],[u,2.407,v*.057],.033,frame)
  }
  surfboard(p,1.224*s,s)
  beam(p,[1.223*s,2.403,1.012],[1.223*s,2.624,-.957],.044,light)
  box(p,.086,.735,1.477,s*1.228,.442,.036,paint)
  for(const j of [-1,0,1])box(p,.092,.042,1.522,s*1.241,.43+.342*j,.043,light)
 }
 awningCloth(p,2.926,1.012,-1.012,2.463,.229,13,'#e5a42a')
 festoon(p,[-1.237,2.355,.703],[1.236,2.355,.703],7,.146,0)
 fixedLamp(scene,x,2.212,z-.849,2.981,5.956,{width:2.235,cone:.716})
 box(p,2.546,.949,.558,0,.471,.54,paint)
 for(let j=-8;j<=8;j++)box(p,.141,.768,.054,j*.144,.499,.835,finish('timber',j%2?'#175e4c':'#205f53'))
 box(p,2.702,.086,.72,0,.937,.542,frame,.014)
 box(p,2.696,.023,.724,0,.904,.544,brass)
 box(p,2.648,.112,.131,0,.115,.829,frame)
 box(p,2.016,.683,.065,0,.523,.881,brass,.023)
 poster(p,1.963,.644,0,.524,.918,lemonadeSign())
 for(const s of [-1,1])jar(p,s*.943,s)
 harvest(p)
 const ticket=group(p,-.457,1.151,.788)
 ticket.rotation.x=-.285
 box(ticket,.437,.158,.022,0,0,0,frame,.007)
 poster(ticket,.415,.137,0,0,.014,chalk('€'+food[8][1]))
 for(const s of [-1,1])box(ticket,.015,.142,.01,s*.163,-.109,0,frame)
 blob(p,0,.01,0,4.628,2.937,.78)
 batch(p,true)
 combineInterior(p)
 const shutter=group(p)
 box(shutter,2.39,1.332,.052,0,1.632,.946,paint)
 for(let j=0;j<13;j++)
  box(shutter,2.381,.094,.036,0,1.011+j*.099,.978,finish('timber',j%2?'#226558':'#205c4e'))
 box(shutter,1.33,.448,.051,0,1.674,1.019,light,.016)
 poster(shutter,1.279,.415,0,1.674,1.049,chalk('07.00 – 20.00'))
 for(const s of [-1,1])beam(shutter,[s*.461,1.868,1.013],[0,2.089,1.013],.009,brass,6)
 batch(shutter)
 w.wall(x,z,2.663,1.92)
 w.npc(x,z+.22,4,PI,'coastJuice')
 t.sellers.push({o:w.walkers.at(-1),shutter})
 w.hotSpot(x,z-1.051,'juice','Limonata al · €'+food[8][1],1.45)
 w.hot.at(-1).open=()=>t.open
 t.blocks.push({q:p,x,z,range:61})
}
