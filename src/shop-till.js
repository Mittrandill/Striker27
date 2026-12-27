import {group,box,cyl,poster,finish,flat,canvasMat,batch,combineInterior,blob} from './engine.js'
import {cord} from './cedar.js'
import {cash} from './data.js'
import {market,product} from './retail.js'
import {flattenShell} from './house-fabric.js'

const ink='#14262b',paper='#f7e6c3',accent='#eac176',green='#145040'
const upper=s=>s.toLocaleUpperCase('tr-TR')

function goodsList(c,store,keys){
 return canvasMat(712,396,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  g.fillStyle=green;g.fillRect(0,0,w,91)
  g.fillStyle=paper;g.font='bold 52px Georgia';g.fillText(upper(store.name),33,64,491)
  g.fillStyle=accent;g.font='bold 33px Arial'
  g.fillText('FİYAT',564,59,113)
  for(let j=0;j<keys.length;j++){
   const item=product(c,store,keys[j]),y=91+(j+.5)*(h-91)/keys.length+15
   g.fillStyle=paper;g.textAlign='left';g.font='bold 45px Arial'
   g.fillText(item.name,28,y,461)
   g.fillStyle=accent;g.textAlign='right'
   g.fillText(cash(item.price),679,y,160)
   if(j+1<keys.length){g.fillStyle='#566a64';g.fillRect(18,y-16+(h-91)/keys.length*.5,678,2)}
  }
 })
}
function carrier(name,shade){
 return canvasMat(324,364,(g,w,h)=>{
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  g.strokeStyle=accent;g.lineWidth=4;g.strokeRect(12,12,w-24,h-24)
  g.textAlign='center';g.fillStyle=paper
  g.font='bold 57px Georgia';g.fillText(upper(name),162,219,257)
  g.fillStyle=accent;g.fillRect(89,241,146,5)
  g.font='bold 26px Georgia';g.fillText(name===market.name?'T A Z E':'A L T I S',162,296)
  for(let i=0;i<3;i++)for(const s of [-1,1]){
   g.beginPath();g.ellipse(162+s*(15+i*3),88+22*i,20+i*4,7,.46*s,0,Math.PI*2);g.fill()
  }
 },false)
}
function bag(p,x,z,print,shade,size,angle){
 const q=group(p,x,1.117,z)
 q.rotation.y=angle;q.scale.setScalar(size)
 const wrap=finish('paper',shade),twine=finish('canvas','#d4b97f')
 box(q,.408,.009,.185,0,0,0,wrap)
 for(const side of [-1,1]){
  box(q,.009,.472,.188,.201*side,.236,0,wrap)
  box(q,.419,.471,.009,0,.236,.093*side,wrap)
  box(q,.409,.035,.008,0,.448,.084*side,finish('paper','#e4c89c'))
  const v=.103*side
  for(const d of [-1,1])cyl(q,.013,.013,.012,d*.091,.439,v,twine,9).rotation.x=Math.PI/2
  cord(q,[[-.09,.44,v],[-.083,.538,v*.86],[0,.603,v*.67],[.085,.544,v*.83],[.09,.439,v]],.0067,twine,13,5)
 }
 poster(q,.397,.449,0,.236,.098,print)
 blob(q,0,.004,0,.801,.446,.65)
}
function terminal(p,x,y,z){
 const housing=finish('enamel','#2c373c')
 const t=group(p,x,y,z)
 t.rotation.y=-.143
 box(t,.178,.063,.245,0,.031,0,housing,.015)
 const q=group(t,0,.077,0);q.rotation.x=.229
 box(q,.187,.058,.299,0,0,0,housing,.019)
 box(q,.159,.012,.048,0,.026,-.115,ink)
 box(q,.131,.002,.038,0,.031,-.115,paper)
 box(q,.154,.004,.069,0,.031,-.046,flat('#89e6cc',1.42))
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  box(q,.041,.012,.019,(j-1)*.051,.031,.009+i*.032,i===3?['#db4938','#ebb14a','#5dba7c'][j]:'#abae9f')
 }
 box(q,.105,.008,.006,0,.001,.15,'#080f10')
 cord(t,[[.071,.052,-.093],[.141,.015,-.155],[.116,.01,-.415],[-.147,.014,-.526]],.005,ink,11,5)
}
export function salesDesk(p,c,x,store,shade){
 const q=group(p,x,0,0),produce=store===market
 const keys=produce?x<0?['veg',9,'lemon']:['eggs',1,10]:store.stock
 const steel=finish('polished','#b5afa4'),dark=finish('enamel',ink),edge=finish('bronze','#cc9655')
 box(q,.79,.469,.076,-.708,1.492,-6.555,dark,.027)
 poster(q,.74,.412,-.708,1.492,-6.515,goodsList(c,store,keys))
 box(q,.107,.201,.06,-.708,1.225,-6.634,steel)
 box(q,.47,.031,.367,-.708,1.131,-6.565,dark,.014)
 box(q,.416,.004,.034,-.708,1.146,-6.411,edge)
 terminal(q,.381,1.117,-6.292)
 const print=carrier(store.name,shade)
 bag(q,1.376,-6.422,print,shade,1.189,-.136)
 bag(q,1.838,-6.542,print,shade,.85,-.371)
 box(q,4.746,.019,.021,0,.916,-6.084,flat('#ffc375',1.95))
 for(const side of [-1,1])for(let i=0;i<5;i++)
  box(q,.041,.719,.057,side*(1.685+i*.126),.539,-6.086,i===1?edge:dark)
 flattenShell(q);batch(q);combineInterior(q)
}
