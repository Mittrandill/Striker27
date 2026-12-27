import {T,quality,group,box,beam,cyl,PI,blob,mesh,finish,canvasMat,poster,batch,combineInterior} from './engine.js'
import {cord} from './cedar.js'
import {outfit} from './wardrobe.js'
import {cash} from './data.js'
import {flattenShell} from './house-fabric.js'

const green='#215555',gold='#c5a066',ivory='#ffecd2',ink='#142730'
const metal=()=>finish('polished','#bdb9af')
// Each half of this bolt of fabric follows one side of the garment.
// Draft the front and the back once, then hang them over shaped shoulders.
function fabric(item){
 const suit=item.id==='suit',breeze=item.id==='breeze'
 const [base,contrast,edge]=item.colors
 const cloth=canvasMat(1024,768,(g,w,h)=>{
  const poly=(tint,...points)=>{
   g.fillStyle=tint;g.beginPath()
   for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
   g.closePath();g.fill()
  }
  const line=(tint,weight,...points)=>{
   g.strokeStyle=tint;g.lineWidth=weight;g.beginPath()
   for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
   g.stroke()
  }
  g.fillStyle=base;g.fillRect(0,0,w,h)
  for(const k of [0,1]){
   g.save();g.translate(512*k,0)
   if(breeze){
    poly(contrast,0,0,512,0,512,282,256,367,0,282)
    line('#bb3233',12,0,289,256,374,512,289)
    line(edge,7,0,302,256,387,512,302)
    g.fillStyle=base;g.font='bold italic '+(k?64:26)+'px Arial';g.textAlign='center'
    g.fillText('TORRES',k?256:379,k?211:259,k?318:107)
   }else if(suit){
    for(let i=0;i<512;i+=14)line('#9aacc532',2,i,0,i,768)
    if(!k){
     poly(contrast,131,0,381,0,258,381)
     poly('#823029',215,45,293,45,274,124,299,292,255,399,216,287,238,124)
     poly('#9a3143',218,57,288,57,267,113,244,113)
     for(const s of [-1,1]){
      g.save();g.translate(256,0);g.scale(s,1)
      poly('#132032',0,414,109,22,180,128,132,154,186,176)
      poly('#293953',0,380,89,22,166,118,114,151,162,175)
      poly('#dce5ec',24,59,74,29,87,46,67,162)
      g.restore()
     }
     poly('#efe9d7',348,285,403,254,419,271,443,248,444,283)
     line('#455069',11,341,284,461,268)
     line('#0b1629',6,256,379,239,686)
     for(let i=0;i<3;i++){
      g.fillStyle='#c59656';g.beginPath();g.arc(248,414+73*i,10,0,PI*2);g.fill()
     }
    }
   }else{
    for(let i=0;i<6;i++){
     const y=222+82*i
     line('#0d1421',6,0,y,256,y+31,512,y)
     line('#67707f',2,0,y+5,256,y+36,512,y+5)
    }
    line('#a29884',13,0,204,512,204)
    if(!k){
     poly('#9b6c41',119,252,161,278,149,327,89,312,84,267)
     line('#ffdf9e',5,103,304,123,272,138,308)
    }
   }
   if(!suit){
    g.fillStyle='#090f1c77';g.fillRect(0,707,512,61)
    for(let j=0;j<512;j+=6)line('#d4c0a13a',3,j,709,j,768)
   }
   if(!k){
    if(!suit){
     line('#132336',26,256,0,256,757)
     for(let y=3;y<758;y+=7)line('#d4d1c7',3,251,y,261,y+2)
     line(gold,9,262,43,262,96)
    }
    for(const s of [-1,1]){
     const x=256+140*s
     line('#0f1b25',18,x+s*43,suit?514:473,x-s*58,suit?521:611)
     line('#9fa8ae',3,x+s*43,suit?506:465,x-s*58,suit?513:603)
    }
   }
   g.restore()
  }
  for(let j=0;j<h;j+=2){
   g.fillStyle=j%4?'#ffffff09':'#02030718';g.fillRect(0,j,w,1)
  }
  for(let j=1;j<w;j+=3){g.fillStyle='#ffffff0c';g.fillRect(j,0,1,h)}
 },false)
 cloth.roughness=suit?.914:.671
 cloth.bumpMap=cloth.map;cloth.bumpScale=.0013
 return cloth
}

function body(p,m,suit,phase){
 const pos=[],uv=[],indices=[]
 const n=quality===2?26:quality?18:12,rows=quality===2?17:quality?13:7
 for(const side of [1,-1]){
  for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
   const k=pos.length/3,u=i/n,t=j/rows,a=(u-.5)*PI
   const across=Math.sin(a)*side
   const w=.215+(suit?.042:.031)*Math.cos(t*2*PI)+.027*(1-t)
   const flare=Math.max(0,.14-t)*.25
   const x=across*(w+flare)+t*.007*Math.sin(3*t+phase)
   const y=2.047-(suit?.92:.836)*t-.105*across**2*(1-t)**5+.018*Math.sin(3*across+phase)*t**4
   const amount=Math.sin(across*12+Math.sin(t*7+phase)*.265+phase)
   const ripples=.017*amount*(.32+t)+.007*Math.cos(t*24+across*9+phase)
   const z=(.087+.023*Math.sin(t*PI)+ripples)*Math.cos(a)*side
   pos.push(x,y,z);uv.push((side<0?.5:0)+.25+.246*Math.sin(a),1-.996*t)
   if(i&&j)indices.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
  }
 }
 const half=(rows+1)*(n+1)
 for(let j=0;j<n;j++){
  const a=j,b=half+n-j
  indices.push(a,a+1,b,b,a+1,b-1)
 }
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));shape.setIndex(indices)
 shape.computeVertexNormals()
 mesh(p,shape,m,0,0,0)
}
function sleeves(p,item,phase){
 const m=finish('canvas',item.colors[0]),facing=finish('canvas',item.colors[1])
 const dark=finish('canvas','#141f2a')
 for(const s of [-1,1]){
  const a=group(p,s*.225,1.976,0)
  a.rotation.z=s*.139
  const rows=[[0,.029],[-.032,.079],[-.137,.085],[-.178,.082],[-.23,.079],[-.384,.064],[-.411,.069],[-.467,.065],[-.629,.056],[-.669,.057],[-.687,.051]]
  const pos=[],uv=[],tri=[]
  const n=quality?10:7
  for(let j=0;j<rows.length;j++){
   const [y,r]=rows[j]
   for(let i=0;i<=n;i++){
    const v=i/n,alpha=v*2*PI,k=pos.length/3
    const rad=r*(1+.069*Math.sin(3*alpha+j+phase))
    pos.push(rad*Math.sin(alpha),y-.022*Math.cos(alpha)*j/11,rad*Math.cos(alpha)-.07*y*y+.016*Math.sin(y*7))
    uv.push(v,1+y)
    if(i&&j)tri.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
   }
  }
  const sleeve=new T.BufferGeometry()
  sleeve.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  sleeve.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  sleeve.setIndex(tri);sleeve.computeVertexNormals()
  mesh(a,sleeve,m,0,0,0)
  cyl(a,.056,.052,.069,0,-.691,-.02,dark)
  if(item.id==='breeze'){
   cyl(a,.087,.083,.098,0,-.192,-.014,facing,16)
   cyl(a,.062,.061,.018,0,-.668,-.017,facing,14)
  }
  if(item.id==='rain'){
   for(const y of [-.293,-.482,-.602])cyl(a,.077+y*.025,.08+y*.023,.018,0,y,-.021,dark)
  }
 }
 if(item.id==='rain'){
  const hood=new T.TorusGeometry(.126,.046,7,18)
  mesh(p,hood,m,0,2.012,-.042).rotation.x=-.849
  for(const s of [-1,1])cyl(p,.006,.006,.167,s*.067,1.94,.113,facing,6)
 }
 if(item.id==='suit'){
  for(const side of [-1,1])box(p,.068,.132,.072,.059*side,2.015,.069,facing,.008).rotation.z=.496*side
 }else{
  const neck=cyl(p,.104,.121,.088,0,2.063,0,m,16)
  neck.scale.z=.782
  cyl(p,.093,.096,.014,0,2.105,0,dark,16).scale.z=.734
 }
}
function card(item){
 return canvasMat(521,217,g=>{
  g.fillStyle=ivory;g.fillRect(0,0,521,217)
  g.fillStyle=green;g.textAlign='center';g.font='bold 61px Arial';g.fillText(item.name,260,86,494)
  g.fillStyle='#9c4833';g.font='bold 64px Arial';g.fillText(cash(item.price),260,171,490)
 },false)
}
export function hangOuterwear(p,store,x){
 const rack=group(p,x,0,0),garments=group(rack),wood=finish('timber','#e3a660'),steel=metal()
 const bodyInk={},tags={}
 for(const s of [-1,1]){
  const at=2.483*s
  box(rack,.163,.084,.803,at,.208,0,finish('enamel',ink),.029)
  cyl(rack,.032,.048,2.001,at,1.236,0,steel)
  for(const y of [.316,2.235])cyl(rack,.054,.055,.114,at,y,0,finish('bronze',gold))
 }
 beam(rack,[-2.48,2.23,0],[2.48,2.23,0],.033,steel,12)
 for(let i=0;i<6;i++){
  const a=-1.99+i*.796,key=store.stock[i%store.stock.length],item=outfit(key)
  const q=group(garments,a,0,0)
  q.rotation.y=Math.sin(i*16.23)*.227
  cord(q,[[0,2.033,.016],[0,2.133,.021],[.041,2.191,0],[.027,2.265,0],[-.019,2.271,0],[-.047,2.232,0]],.008,steel,13,6)
  for(const s of [-1,1])beam(q,[0,2.097,0],[s*.265,1.917,0],.018,wood)
  body(q,bodyInk[key]??=fabric(item),key==='suit',i*1.31)
  sleeves(q,item,i)
  blob(rack,a,.18,0,1.421,1.049,.441)
  // A metal foot, a low slanted card and the current price.
  box(rack,.219,.031,.131,a,.193,.547,steel)
  cyl(rack,.015,.016,.362,a,.381,.547,steel)
  box(rack,.451,.193,.032,a,.615,.561,finish('enamel',ink),.014).rotation.x=-.366
  poster(rack,.418,.174,a,.622,.579,tags[key]??=card(item)).rotation.x=-.366
 }
 flattenShell(garments);batch(garments)
 batch(rack);combineInterior(rack)
}
