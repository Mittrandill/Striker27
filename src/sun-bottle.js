import {T,PI,scene,group,mesh,ell,box,cyl,beam,random,mat,finish,canvasMat,batch,cos,sin,poster} from './engine.js'
import {rim} from './meals.js'
import {liquid} from './liquid.js'

const cache=new WeakMap()
const cream='#fff1ca',leaf='#1b5043',red='#b74429'
export function fruitSeal(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r,r)
 g.fillStyle='#efaa2b'
 g.beginPath();g.arc(0,0,1,0,2*PI);g.fill()
 g.fillStyle='#b63617'
 g.beginPath();g.arc(0,0,.56,PI,2*PI);g.fill()
 g.lineWidth=.082;g.strokeStyle=red
 for(let j=0;j<=8;j++){
  g.save();g.rotate(-PI/2+j*PI/8)
  g.beginPath();g.moveTo(0,-.676);g.lineTo(0,-.87);g.stroke()
  g.restore()
 }
 g.lineWidth=.092;g.strokeStyle=leaf
 for(let j=0;j<4;j++){
  const w=.91-j*.139,h=.08+j*.213
  g.beginPath();g.moveTo(-w,h)
  g.bezierCurveTo(-w*.48,h-.23,w*.5,h+.23,w,h);g.stroke()
 }
 g.restore()
}
function print(herb,small){
 const m=canvasMat(512,small?288:144,(g,w,h)=>{
  const ink=herb?leaf:red
  g.fillStyle=cream;g.fillRect(0,0,w,h)
  g.fillStyle=ink;g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10)
  if(small){
   g.fillStyle='#e9a12b';g.fillRect(0,0,78,h);g.fillRect(w-78,0,78,h)
   g.fillStyle=ink;g.fillRect(0,12,w,4);g.fillRect(0,h-16,w,4)
   for(let j=0;j<9;j++)for(const s of [-1,1]){
    g.save();g.translate(256+s*209,18+j*32);g.rotate(.7854)
    g.fillStyle=ink;g.fillRect(-8,-8,16,16);g.restore()
   }
   fruitSeal(g,256,73,51)
  }else fruitSeal(g,80,72,52)
  const x=small?256:301
  g.textAlign='center'
  g.fillStyle=leaf;g.font='bold italic '+(small?89:79)+'px Georgia'
  g.fillText('Güneş',x,small?195:86)
  g.fillStyle=ink;g.font='bold '+(small?26:25)+'px Arial'
  g.fillText(small?herb?'F E S L E Ğ E N L İ':'L İ M O N A T A':'Y A M A Ç   •   B E B E K',x,small?239:117)
  for(let j=0;j<8500;j++){
   g.fillStyle=j%3?'#db904916':'#61301417'
   g.fillRect(random(j)*w,random(j+4)*h,2,2)
  }
 },false)
 m.side=T.FrontSide
 return m
}
function materials(){
 if(cache.has(scene))return cache.get(scene)
 const clear=new T.MeshStandardMaterial({color:0xddf6ed,roughness:.107,metalness:.115,
  transparent:true,opacity:.178,depthWrite:false,envMapIntensity:1.4})
 const metal=mat('#bb6443',.337,.48)
 const glass=new T.LatheGeometry([[0,.002],[.026,.002],[.031,.004],[.033,.008],[.033,.133],[.032,.142],
  [.026,.154],[.018,.163],[.0144,.178],[.014,.212],[.016,.216],[.016,.221],[.012,.222],[.012,.214],[.012,.185]].map(([x,y])=>new T.Vector2(x,y)),40)
 const band=new T.CylinderGeometry(.0335,.0335,.055,32,1,true,PI-1.49,2.98)
 const kit={glass,clear,band,metal,labels:[print(false,true),print(true,true)],panel:print(false,false)}
 cache.set(scene,kit)
 return kit
}
export const juiceColor=herb=>mat(herb?'#d3cc49':'#ffd342',.283)
export function soda(parent,live=false,moving=false){
 const root=group(parent),{glass,clear,band,labels,metal}=materials()
 const shell=mesh(root,glass,clear,0,0,0,false)
 shell.renderOrder=2
 const sticker=mesh(root,band,labels[0],0,.084,0,false)
 const fill=live||moving?liquid(root,.007,.145,.0306,.0304,juiceColor(false)):null
 const simple=fill?null:cyl(root,.0304,.0306,.138,0,.076,0,juiceColor(false),16)
 const cap=group(root,0,.22,0)
 cyl(cap,.017,.017,.009,0,.001,0,metal,24)
 cyl(cap,.014,.014,.001,0,.006,0,cream,20)
 cyl(cap,.009,.009,.001,0,.0066,0,red,12)
 if(live){
  for(let j=0;j<19;j++){
   const a=j*PI*2/19
   cyl(cap,.0012,.0016,.009,.0169*sin(a),.001,.0169*cos(a),metal,5)
  }
  rim(root,.0315,.0015,.012,clear)
  rim(root,.014,.0012,.205,clear)
  const drops=group(root)
  for(let i=0;i<43;i++){
   const a=PI*2*random(i+107),r=.00056+.00109*random(i*3)
   const y=i%3?.112+random(i)*.024:.017+random(i)*.035
   ell(drops,r,r*1.21,.75*r,.033*sin(a),y,.033*cos(a),mat('#faeea1',.18,.21),5)
  }
  batch(drops)
 }
 batch(cap)
 let flavor=false
 return {root,cap,sticker,level(amount,herb=false,tilt=0,vertical){
  if(flavor!==herb){
   flavor=herb
   sticker.material=labels[+!!herb]
   const material=juiceColor(herb)
   if(simple)simple.material=material
   else fill.body.material=material
  }
  if(fill)fill.level(amount,tilt,vertical)
  else{simple.scale.y=amount;simple.position.y=.007+.069*amount}
 }}
}

export function carrier(parent,moving=false){
 const root=group(parent),frame=group(root),handle=group(root,0,.113,0)
 const timber=finish('timber','#d29753'),green=finish('painted',leaf),wash=finish('painted',cream),brass=mat('#d99a56',.4,.55)
 box(frame,.265,.018,.104,0,.009,0,timber,.003)
 for(const s of [-1,1]){
  for(const k of [-1,1])box(frame,.018,.138,.017,.121*s,.072,.047*k,green,.002)
  for(let j=0;j<3;j++){
   const y=.029+.042*j
   box(frame,.271,.036,.009,0,y,s*.054,j===1?timber:wash,.002)
   box(frame,.011,.036,.109,s*.129,y,0,green,.001)
   for(const k of [-1,1])ell(frame,.003,.003,.002,.119*k,y,s*.059,brass,6)
  }
  poster(root,.202,.059,0,.067,s*.0596,materials().panel,s<0?PI:0)
  box(frame,.007,.079,.087,s*.04,.057,0,timber)
  beam(handle,[s*.137,0,0],[s*.13,.161,0],.004,brass,8)
  beam(handle,[s*.13,.161,0],[s*.07,.172,0],.004,brass,8)
  cyl(frame,.009,.009,.007,s*.136,.112,0,brass,9).rotation.z=PI/2
 }
 beam(handle,[-.081,.172,0],[.081,.172,0],.014,timber,14)
 batch(handle);batch(frame)
 const bottles=[-1,0,1].map(i=>{
  const b=soda(root,false,moving)
  b.root.position.set(i*.081,.018,0)
  b.root.rotation.y=.24*i
  return b
 })
 function show(b,n=3,vertical,sway=0){
  const levels=b?.levels||b?.filled
  for(let j=0;j<bottles.length;j++){
   const f=bottles[j]
   f.root.visible=j<n
   if(j<n&&b)f.level(levels?.[j]??.82,!!b.herb,sway,vertical)
  }
 }
 return {root,bottles,handle,show}
}
