import {T,PI,group,mesh,mat,box,cyl,beam,poster,batch,canvasMat,sin,cos,random,finish} from './engine.js'
import {basilLeaf,lathe} from './meals.js'

const green='#124538',cream='#ffebc8',copper='#d39354'

// A copper-edged enamel roundel fired in the colours of the paper sleeves.
function roundel(p){
 const badge=canvasMat(768,768,(g,w,h)=>{
  const disk=(r,c)=>{g.beginPath();g.arc(0,0,r,0,PI*2);g.fillStyle=c;g.fill()}
  g.translate(w/2,h/2)
  disk(384,green);disk(365,copper);disk(359,green);disk(346,copper);disk(344,green)
  g.lineWidth=6;g.strokeStyle=cream
  g.beginPath();g.arc(0,-121,134,PI,2*PI);g.fillStyle=copper;g.fill()
  for(let j=0;j<3;j++){
   const y=-122+20*j
   g.beginPath();g.moveTo(-192,y)
   for(let x=-192;x<192;x+=48)g.bezierCurveTo(x+15,y-10,x+27,y+10,x+48,y)
   g.stroke()
  }
  g.textAlign='center';g.fillStyle=cream;g.font='bold 153px Georgia'
  g.fillText('KIYI',0,61)
  g.font='bold 45px Georgia';g.fillText('K A H V E',0,135)
  g.fillStyle=copper;g.fillRect(-98,170,196,4)
  g.font='600 29px Arial';g.fillText('1 9 8 7',0,232)
  for(let i=0;i<19000;i++){
   g.fillStyle=i%3?'#ebdfae18':'#2d120e26';g.fillRect(w*(random(i+7)-.5),h*(random(i)-.5),1.4,2)
  }
 },false)
 badge.roughness=.37;badge.metalness=.21
 badge.emissiveMap=badge.map;badge.emissive.setRGB(.35,.31,.25)
 cyl(p,.48,.48,.051,0,2.338,-7.265,finish('bronze',copper),56).rotation.x=PI/2
 mesh(p,new T.CircleGeometry(.467,80),badge,0,2.338,-7.238)
}

function labelInk(i){
 const base=[green,'#80372a','#323032'][i]
 const label=canvasMat(288,336,(g,w,h)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  g.strokeStyle='#edbf75';g.lineWidth=4;g.strokeRect(8,8,w-16,h-16)
  g.textAlign='center'
  g.fillStyle=cream;g.font='bold 52px Georgia';g.fillText('KIYI',144,81)
  g.fillStyle='#ffcd8e';g.beginPath();g.arc(144,170,51,PI,2*PI);g.fill()
  g.strokeStyle=cream
  for(let k=0;k<3;k++){
   g.beginPath()
   for(let x=64;x<225;x+=2)g.lineTo(x,170+k*11+3*sin(x*.097))
   g.stroke()
  }
  g.fillStyle=cream;g.font='bold 31px Georgia'
  g.fillText(['Gün Doğumu','Liman','Gece'][i],144,250)
  g.font='600 16px Arial';g.fillText('K A V U R M A    /    2 5 0  g',144,288)
 },false)
 label.roughness=.87
 return label
}

// Cross sections run from the folded bottom through the bulge of coffee
// to the pressed seam. The two recesses form the side gussets.
function pouchShape(){
 const xyz=[],uv=[],tri=[]
 const rows=[[0,.079,.045],[.018,.085,.052],[.145,.081,.057],[.213,.083,.043],[.266,.094,.009],[.29,.094,.006]]
 const section=[[.86,1],[1,.89],[.96,0],[1,-.88],[.86,-1],[-.86,-1],[-1,-.88],[-.96,0],[-1,.89],[-.86,1],[.86,1]]
 for(const [j,[y,r,d]] of rows.entries())for(const [k,[x,z]] of section.entries()){
  xyz.push(x*r,y,d*z);uv.push(k/10,y/.29)
  const v=j*11+k
  if(j&&k)tri.push(v-12,v-11,v,v-12,v,v-1)
 }
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));shape.setIndex(tri);shape.computeVertexNormals()
 return shape
}

function foliage(parent,x,y,z,seed){
 const pot=finish('enamel',seed%2?'#b96232':'#fff2c9')
 cyl(parent,.124,.083,.193,x,y+.097,z,pot,16)
 cyl(parent,.131,.13,.027,x,y+.186,z,pot,16)
 cyl(parent,.114,.114,.009,x,y+.2,z,mat('#412b1a',.99),16)
 for(let j=0;j<11;j++)basilLeaf(parent,x,y+.201,z,j*2.435+seed,.172+.067*random(j+seed),.18+random(j*11)*.88)
 for(let k=-1;k<=1;k++){
  const length=4+((k+seed)%4)
  let last=[x,y+.212,z]
  for(let i=0;i<length;i++){
   const a=.102*k+.047*sin(i*1.71+seed+k)
   const next=[x+a,y+.208-i*.102,z+.207+.025*sin(i+seed)]
   beam(parent,last,next,.004,'#54743a',5)
   for(const s of [-1,1]){
    const leaf=basilLeaf(parent,...next,PI+s*(.94+.32*sin(i+seed)),.113+.054*random(i+seed+k),-.48)
    leaf.rotation.z=s*.24
   }
   last=next
  }
 }
}

function roast(){
 const beans=canvasMat(512,320,(g,w,h)=>{
  g.fillStyle='#341a0e';g.fillRect(0,0,w,h)
  for(let j=0;j<1430;j++){
   g.save();g.translate(w*random(j),h*random(11*j+7));g.rotate(PI*random(j+85))
   const a=g.createRadialGradient(-1,-2,1,1,2,10)
   a.addColorStop(0,j%2?'#bb7041':'#a35632');a.addColorStop(.69,'#55250d');a.addColorStop(1,'#211208')
   g.fillStyle=a;g.beginPath();g.ellipse(0,0,9,6,0,0,PI*2);g.fill()
   g.strokeStyle='#311607';g.lineWidth=1.9
   g.beginPath();g.moveTo(-8,0);g.bezierCurveTo(-2,-3,3,3,8,0);g.stroke()
   g.restore()
  }
 },false)
 beans.roughness=.29;beans.bumpMap=beans.map;beans.bumpScale=.001
 return beans
}

export function coffeeShelf(p,far,base){
 const q=group(p),bags=pouchShape(),papers=[0,1,2].map(labelInk),beans=roast()
 const gold=finish('bronze',copper),glaze=finish('enamel',cream),dark=finish('enamel','#283b35')
 roundel(base)
 // Through the café window retain the colour and outline of each row.
 box(far,.303,.411,.245,-1.353,1.16,-6.706,mat('#26362e',.77))
 cyl(far,.165,.079,.281,-1.353,1.523,-6.706,mat('#704530',.77),9)
 const pouch=(x,y,j,seed)=>{
  const a=group(q,x,y,-7.046+.024*sin(seed))
  a.rotation.y=.174*sin(seed*3.7)
  const paper=mat(['#cb8e51','#e5c195','#ad7448'][j],.9)
  mesh(a,bags,paper,0,0,0)
  box(a,.196,.029,.022,0,.282,0,paper,.004)
  box(a,.168,.003,.004,0,.279,.012,green)
  poster(a,.118,.143,0,.127,.058,papers[j])
  cyl(a,.012,.012,.006,0,.224,.041,dark,12).rotation.x=PI/2-.51
 }
 const mugs=(x,y,count,shade)=>{
  for(let j=0;j<count;j++){
   const m=shade&&j%2===0?dark:glaze
   const a=group(q,x,y+j*.096,-7.021)
   a.rotation.y=.4*sin(x*29+j*5)+(x<0?PI:0)
   lathe(a,[[.049,0],[.05,.007],[.069,.076],[.068,.108],[.062,.108],[.056,.031],[0,.018]],m,16)
   mesh(a,new T.TorusGeometry(.034,.008,6,13),m,.068,.06,0)
   mesh(a,new T.TorusGeometry(.066,.002,4,16),gold,0,.106,0).rotation.x=PI*.5
  }
 }
 const tin=(x,y,h,j)=>{
  const a=group(q,x,y,-7.049)
  cyl(a,.103,.096,h,0,h/2,0,beans,20)
  for(const v of [.014,h])cyl(a,.108,.106,.029,0,v,0,gold,20)
  cyl(a,.025,.029,.028,0,h+.028,0,dark,16)
  mesh(a,new T.CylinderGeometry(.104,.101,.127,14,1,true,-.535,1.07),papers[j],0,h*.5,.001)
 }
 function row(s,j,x,layout){
  let seed=j+11*s
  const y=1.403+j*.59
  for(const k of layout){
   const u=s*x
   if(k!==' '){
    const mug=k==='m'||k==='M'
    const color=mug?cream:k==='*'?'#48683a':k==='a'||k==='b'?'#5e381f':['#cb8e51','#e5c195','#ad7448'][+k]
    const h=k==='m'?.207:k==='b'?.381:.289
    const shade=mat(color,.77)
    if(mug||k==='b'||k==='a')cyl(far,mug?.069:.103,mug?.054:.098,h,u,y+h*.5,-7.047,shade,8)
    else box(far,.183,h,.134,u,y+h*.5,-7.047,shade)
    if(k>='0'&&k<='2'){
     const ink=[green,'#80372a','#323032'][+k]
     box(far,.117,.142,.009,u,y+.127,-6.977,mat(ink,.77))
     box(far,.067,.031,.009,u,y+.135,-6.971,mat(cream,.77))
    }
   }
   if(k==='*')foliage(q,u,y,-7.064,seed+23)
   else if(k==='m'||k==='M')mugs(u,y,k==='m'?2:3,seed%2)
   else if(k==='a'||k==='b')tin(u,y,k==='a'?.299:.386,Math.abs(seed%3))
   else if(k!==' ')pouch(u,y,+k,seed)
   x+=k===' '? .127:k==='*'?.348:k==='a'||k==='b'?.255:.218
   seed++
  }
 }
 row(-1,0,.951,'Mmm bb 2210')
 row(-1,1,1.051,'aab * 00 2')
 row(-1,2,1.05,'012  Mm  *')
 row(1,0,1.026,'00  MMm aab')
 row(1,1,.997,'mMM 1122  *')
 row(1,2,1.106,'* abb  110')
 const grinder=group(q,-1.353,.961,-6.706)
 box(grinder,.563,.048,.247,0,-.024,.067,finish('walnut','#f4c293'))
 box(grinder,.298,.038,.281,0,.019,0,dark,.016)
 box(grinder,.221,.249,.209,0,.152,0,dark,.041)
 cyl(grinder,.16,.155,.128,0,.248,.104,dark,24).rotation.x=PI*.5
 cyl(grinder,.101,.096,.038,0,.248,.174,gold,24).rotation.x=PI*.5
 cyl(grinder,.043,.039,.031,0,.248,.204,dark,16).rotation.x=PI*.5
 cyl(grinder,.08,.121,.06,0,.423,0,gold,18)
 cyl(grinder,.16,.076,.259,0,.563,0,beans,22)
 cyl(grinder,.172,.169,.03,0,.705,0,dark,22)
 batch(q,true)
}

function petal(){
 const g=new T.PlaneGeometry(1,1,5,6)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const u=2*p.getX(i),t=p.getY(i)+.5
  const r=sin(PI*(.083+t*.79))**.81
  p.setXYZ(i,u*.022*r,t*.068-.013*t**4*Math.abs(u)**2,.007+.026*t+.012*sin(PI*t)-.013*u*u*r)
 }
 g.computeVertexNormals()
 return g
}

export function tulips(p,x,y,z,seed,far){
 // Keep all five heads in precisely the same spots from the pavement.
 // These pieces are merged into the shelf's single distant colour batch.
 cyl(far,.059,.045,.083,x,y+.042,z,mat('#174d66',.77),8)
 cyl(far,.032,.059,.067,x,y+.116,z,mat('#174d66',.77),8)
 const q=group(p,x,y,z),cobalt=finish('enamel','#174d66')
 lathe(q,[[.042,0],[.051,.014],[.063,.065],[.057,.081],[.033,.115],[.031,.139],[.033,.15],[.028,.15],[.023,.12]],cobalt,24)
 for(const h of [.011,.149,.055,.073]){
  const r=h<.02?.049:h>.14?.033:.061
  mesh(q,new T.TorusGeometry(r,.0022,4,26),mat('#e5bf79',.456,.29),0,h,0).rotation.x=PI/2
 }
 const silk=petal(),ivory=mat('#ffda8f',.59).clone(),rose=mat('#dc3523',.59).clone()
 rose.side=ivory.side=T.DoubleSide
 for(let i=0;i<5;i++){
  const a=i*2.413+seed,r=i===0?.018:.068+.022*random(i*3+seed)
  const dx=r*sin(a),dz=r*cos(a),h=.216+random(i+seed)*.064+(i===0?.041:0)
  beam(far,[x,y+.136,z],[x+dx,y+h+.018,z+dz],.006,mat('#486436',.77),4)
  cyl(far,.027,.018,.055,x+dx,y+h+.033,z+dz,mat(i%2?'#ffda8f':'#dc3523',.77),5)
  const base=[dx*.237,.112,dz*.237],joint=[dx*.31,.175,dz*.31]
  beam(q,base,joint,.0029,'#44602b',5)
  beam(q,joint,[dx,h+.01,dz],.0028,'#537b37',5)
  const leaf=basilLeaf(q,...joint,a+PI,.077+.048*random(i+6),.566)
  leaf.scale.x*=.39
  const head=group(q,dx,h,dz)
  head.rotation.set(.28*cos(a),0,-.33*sin(a))
  for(let k=0;k<6;k++){
   const o=mesh(head,silk,i%2?ivory:rose,0,0,0)
   o.rotation.set(k%2?-.249:.018,k*PI/3+a,0,'YXZ')
   if(k%2)o.scale.set(.853,1,.831)
  }
 }
 batch(q,true)
}
