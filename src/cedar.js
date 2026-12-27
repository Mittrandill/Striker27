import {bearingCompass} from './kayak-view.js'
import {glass} from './blue-hour.js'
import {glazes,contour} from './throwing.js'
import {T,V,mesh,group,box,ell,cyl,beam,label,mat,batch,canvasMat,PI,sin,cos,random} from './engine.js'

const {abs,sqrt,max,pow}=Math
export function clothPatch(p,m,n,point,ink,reverse=false){
 const verts=[],uv=[],ix=[]
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
  const u=i/m,v=j/n
  verts.push(...point(u,v));uv.push(u,v)
  if(i&&j){
   const k=i*(n+1)+j,d=k-n-2
   if(reverse)ix.push(d,d+1,k,d,k,k-1)
   else ix.push(d,k-1,k,d,k,d+1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
 g.computeVertexNormals()
 return mesh(p,g,ink,0,0,0)
}
export function cord(p,points,r,m,segments=24,sides=6,loop=false){
 const path=new T.CatmullRomCurve3(points.map(a=>V(...a)),loop)
 return mesh(p,new T.TubeGeometry(path,segments,r,sides,loop),m,0,0,0)
}
const strokes=(g,w,h,count)=>{
 for(let j=0;j<count;j++){
  const a=1.2+random(j+691)*1.692,y=h*random(j+178),x=w*random(j+19),d=w*(.01+random(j+32)**3*.175)
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+.34*d,y+a,x+.62*d,y-a,x+d,y+.55)
  g.lineWidth=.44+1.6*random(j+31)
  g.strokeStyle=j%3?'#56290727':'#ffebbd4f';g.stroke()
 }
}
// Both finishes repaint the same three atlases. The wood, fittings, hull
// geometry and skinned rowing rig stay in place when changing finishes.
function finishMap(w,h,draw){
 const m=canvasMat(w,h,(g,w,h)=>{g.save();draw(g,w,h);g.restore()},false)
 m.repaint=pieces=>{
  const g=m.map.image.getContext('2d')
  g.save();draw(g,w,h,pieces);g.restore()
  m.map.needsUpdate=true
 }
 return m
}
function bead(g,x,y,p,r,aspect=1){
 g.save()
 g.translate(x,y);g.scale(r,r*aspect)
 g.lineWidth=.068;g.strokeStyle='#ffd689'
 g.fillStyle=glazes[p.glaze].hex
 g.beginPath();g.moveTo(-1.18,0);g.lineTo(0,-1.09);g.lineTo(1.18,0);g.lineTo(0,1.09)
 g.closePath();g.fill();g.stroke()
 for(const [i,id] of p.beads.entries()){
  const size=[.515,.233,.233][i]
  const x=[0,-.774,.774][i]
  g.fillStyle=glass[id].hex
  g.beginPath()
  for(let j=0;j<=24;j++){
   const [a,b]=contour(p.motif,PI*j/12)
   g.lineTo(x+size*a,size*b)
  }
  g.closePath();g.fill();g.stroke()
 }
 g.restore()
}
function veneer(){
 const m=finishMap(1536,512,(g,w,h,pieces)=>{
  for(let i=0;i<14;i++){
   const y=i*h/14
   g.fillStyle=['#a24a25','#c36537','#d58551','#c24e27','#fcc982','#ca6533','#b9431b'][i%7]
   g.fillRect(0,y,w,h/14+1)
   g.fillStyle='#763316';g.fillRect(0,y,w,2)
   g.fillStyle='#ffe0ac';g.fillRect(0,y+2,w,1)
  }
  if(pieces){
   g.fillStyle='#071f3cea';g.fillRect(0,0,w,h)
   for(let i=0;i<14;i++){
    const y=i*h/14
    g.fillStyle=i%2?'#337a982e':'#041a3847'
    g.fillRect(0,y,w,h/14)
    g.fillStyle='#132d47';g.fillRect(0,y,w,2)
   }
   // The two halves of the deck share this atlas. Repeat the five
   // commissions in the order their windows appear in the notebook.
   for(const side of [-1,1]){
    g.save()
    if(side===1){g.translate(0,h);g.scale(1,-1)}
    g.fillStyle='#127073';g.fillRect(0,15,w,55)
    g.fillStyle='#d59848';g.fillRect(0,70,w,4)
    for(let i=0;i<25;i++)bead(g,(i+.5)*w/25,42,pieces[i%5],18,1.43)
    g.restore()
   }
   for(const side of [-1,1]){
    g.save()
    if(side===1){g.translate(w,0);g.scale(-1,1)}
    for(const sign of [-1,1]){
     g.beginPath();g.moveTo(0,256);g.lineTo(133,256+sign*128)
     g.lineTo(367,256+sign*138);g.lineTo(438,256);g.closePath()
     g.fillStyle='#0f6469';g.fill()
     g.lineWidth=6;g.strokeStyle='#ffc16b';g.stroke()
    }
    for(const [i,piece] of pieces.entries())bead(g,342+i*21,256,piece,10.9,8.72-abs(i-2)*2.32)
    g.restore()
   }
  }
  strokes(g,w,h,4200)
  for(const edge of [0,h-14]){
   g.fillStyle='#f5dea9';g.fillRect(0,edge,w,14)
   g.fillStyle='#293938';g.fillRect(0,edge+3,w,5)
  }
 })
 m.roughness=.33;m.bumpMap=m.map;m.bumpScale=.00042
 return m
}
function painted(){
 const m=finishMap(1024,384,(g,w,h,pieces)=>{
  g.fillStyle='#104249';g.fillRect(0,0,w,h)
  for(const s of [1,-1]){
   g.save()
   if(s<0){g.translate(0,h);g.scale(1,-1)}
   for(const [y,color] of [[95,'#297776'],[79,'#da9b4d'],[75,'#fbefce'],[39,'#146158'],[35,'#135553'],[11,'#f8d481']]){
    g.fillStyle=color;g.fillRect(0,0,w,y)
   }
   if(pieces){
    g.fillStyle='#163157';g.fillRect(0,14,w,61)
    for(let i=0;i<15;i++)bead(g,(i+.5)*w/15,44,pieces[i%5],19,1.27)
   }
   g.restore()
  }
  g.globalAlpha=.42;strokes(g,w,h,1500)
 })
 m.roughness=.42;m.side=T.DoubleSide
 return m
}
const reach=2.075
const width=z=>.426*pow(max(0,1-(z/reach)**2),1.354)*(.986-.053*z)+.009
const rim=z=>.196+.16*(z/reach)**4+.014*z
const opening=z=>.319*sqrt(max(0,1-((z-.093)/.826)**2))
const arch=(z,x)=>rim(z)+.044*(1-(x/width(z))**2)
export function craft(parent,detailed=true){
 const q=group(parent)
 q.userData.ownerId='player'
 q.name='Luna 07 · sedir deniz kanosu'
 const rubber=mat('#17292c',.76),gold=mat('#d8994f',.414,.56)
 const cordage=mat('#303638',.71),shell=painted()
 clothPatch(q,72,18,(u,v)=>{
  const z=(u*2-1)*reach,t=PI*(v-.5),w=width(z)
  return [sin(t)*w,rim(z)-(.21+w*.472)*cos(t),z]
 },shell,true)
 const wood=veneer()
 q.finish=pieces=>{wood.repaint(pieces);shell.repaint(pieces)}
 for(const side of [-1,1]){
  const deck=clothPatch(q,128,7,(u,v)=>{
   const z=(u*2-1)*reach,cut=opening(z),x=side*(cut+(width(z)-cut)*v)
   return [x,arch(z,x),z]
  },wood,side<0)
  const uv=deck.geometry.attributes.uv
  for(let j=0;j<uv.count;j++){
   const a=deck.geometry.attributes.position
   uv.setY(j,.5+.5*a.getX(j)/width(a.getZ(j)))
  }
  const points=Array.from({length:22},(_,i)=>{
   const z=(i/10.5-1)*reach
   return [width(z)*side,rim(z)+.006,z]
  })
  cord(q,points,.014,rubber,48)
 }
 const hole=Array.from({length:64},(_,i)=>{
  const t=i*PI/32,x=.319*sin(t),z=.093+.826*cos(t)
  return [x,arch(z,x),z]
 })
 cord(q,hole,.023,rubber,86,7,true)
 clothPatch(q,72,1,(u,v)=>{
  const x=.319*sin(2*PI*u),z=.093+.826*cos(2*PI*u)
  return [x,.083+v*(arch(z,x)-.083),z]
 },rubber,true)
 for(const s of [-1,1]){
  const rest=group(q,s*.141,.206,.62)
  rest.rotation.x=-.381
  box(rest,.16,.223,.055,0,0,0,rubber,.019)
  for(let j=-2;j<=2;j++)box(rest,.139,.013,.016,0,j*.038,-.028,cordage,.003)
 }
 const lining=ell(q,.333,.038,.852,0,.067,.096,mat('#423933',.819),24)
 lining.receiveShadow=true
 box(q,.488,.082,.415,0,.135,-.224,rubber,.034)
 box(q,.531,.293,.092,0,.302,-.475,rubber,.043).rotation.x=-.163
 for(const s of [-1,1])box(q,.014,.269,.009,.201*s,.302,-.419,gold).rotation.x=-.163
 for(const z of [-1.42,1.507]){
  const y=arch(z,0)
  cyl(q,.153,.159,.04,0,y+.004,z,rubber,32)
  cyl(q,.139,.142,.027,0,y+.017,z,mat('#254749',.44),32)
  mesh(q,new T.TorusGeometry(.124,.006,5,32),gold,0,y+.032,z).rotation.x=PI/2
  if(z>0&&detailed)q.bearing=bearingCompass(q,z,y)
  else box(q,.102,.019,.021,0,y+.042,z,rubber,.008)
 }
 for(const s of [-1,1]){
  for(const i of [-1,1]){
   const z=s*1.11+.126*i,w=width(z)*.82
   for(const j of [-1,1])cyl(q,.021,.023,.025,j*w,arch(z,w)+.006,z,gold,9)
  }
  for(const i of [-1,1]){
   const z1=s*1.11-.126,z2=z1+.252,a=i*width(z1)*.82,b=-i*width(z2)*.82
   cord(q,[[a,arch(z1,a)+.022,z1],[0,arch(s*1.11,0)+.018,s*1.11],[b,arch(z2,b)+.022,z2]],.008,cordage,12,5)
  }
  const y=arch(1.83*s,0)
  cord(q,[[-.048,y,1.83*s],[-.025,y+.062,1.879*s],[.025,y+.062,1.879*s],[.048,y,1.83*s]],.013,rubber,13)
 }
 if(detailed){
  const nameplate=label(q,'L U N A   •   07',.271,.062,0,.278,1.082,'#154747','#ffe4a5')
  nameplate.rotation.set(-PI/2,0,PI)
  for(const side of [-1,1]){
   const p=group(q,side*.361,.218,-.59)
   p.rotation.y=-side*.14
   box(p,.043,.074,.192,0,0,0,gold,.014)
   box(p,.05,.081,.052,0,0,0,rubber,.011)
  }
 }
 batch(q,true)
 return q
}

export function paddle(p){
 const q=group(p)
 const resin=mat('#212c2f',.443,.24),amber=mat('#e0b458',.48)
 cyl(q,.0169,.0169,1.65,0,0,0,resin,16).rotation.z=PI/2
 const ink=finishMap(512,256,(g,w,h,pieces)=>{
  g.fillStyle=pieces?'#123653':'#dd6823';g.fillRect(0,0,w,h)
  strokes(g,w,h,910)
  for(const [x,c] of [[16,'#f3ddac'],[64,'#134141'],[256,'#136060'],[302,'#ecc069']]){
   g.fillStyle=c;g.fillRect(x,0,19,h)
  }
  if(pieces){
   for(const [i,piece] of pieces.entries())bead(g,89+i*46,128,piece,19,2.31)
   bead(g,402,128,pieces[4],62,1.291)
   return
  }
  g.fillStyle='#143c3b';g.beginPath();g.arc(401,128,66,0,2*PI);g.fill()
  g.strokeStyle='#fbd3a3';g.lineWidth=6
  for(const y of [109,131,153]){
   g.beginPath();g.moveTo(366,y);g.quadraticCurveTo(378,y-13,397,y);g.quadraticCurveTo(415,y+13,436,y);g.stroke()
  }
 })
 q.finish=ink.repaint
 ink.roughness=.393;ink.side=T.DoubleSide
 for(const side of [-1,1]){
  for(const [x,r,h,m] of [[.306,.0178,.166,resin],[.412,.018,.007,amber],[.2,.018,.007,amber],[.689,.036,.012,resin],[.747,.019,.061,amber]]){
   cyl(q,r,r,h,x*side,0,0,m,18).rotation.z=PI/2
  }
  clothPatch(q,26,10,(u,v)=>{
   const width=.016+.087*sin(.5*PI*u**.68)*sqrt(max(0,1-u**16))
   const y=(v*2-1)*width+.017*u
   const z=.034*u*u-.013*(2*v-1)**2
   return [side*(.749+u*.461),y,z]
  },ink,side===-1)
  beam(q,[side*.713,0,0],[side*1.068,.011,.011],.012,resin)
 }
 batch(q)
 return q
}
