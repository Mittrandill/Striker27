import {T,PI,tau,cos,sin,quality,group,mesh,box,beam,cyl,ell,flat,finish,poster,canvasMat,combineInterior,batch,random,lightString} from './engine.js'

const {max,abs,pow}=Math
const navy='#103441',cream='#f4ead5',rust='#ad4227',dark='#162a32'
const oak='#a76239',sand='#dfa252',metal='#d5ded9'
const width=t=>2.57*pow(max(0,1-max(0,-t)**3.7),.64)*pow(max(0,1-max(0,t)**8),.29)

function nameplate(){
 return canvasMat(1024,144,(g,w,h)=>{
  g.fillStyle=navy;g.fillRect(0,0,w,h)
  g.strokeStyle='#efbf72';g.lineWidth=5;g.strokeRect(7,7,w-14,h-14)
  g.textAlign='center';g.fillStyle=cream;g.font='bold 99px Georgia'
  g.fillText('K I Y I    2 7',512,106)
  for(const k of [-1,1]){
   const x=512+397*k
   g.beginPath();g.arc(x,72,27,0,tau);g.stroke()
   g.beginPath();g.moveTo(x-14,76);g.quadraticCurveTo(x,100,x+14,76)
   g.moveTo(x,83);g.lineTo(x,55);g.moveTo(x-10,66);g.lineTo(x+10,66);g.stroke()
  }
 },false)
}
function paint(){
 const m=canvasMat(2048,256,(g,w,h)=>{
  const gradient=g.createLinearGradient(0,0,0,h)
  for(const [p,c] of [[0,'#184a52'],[.41,'#0e323e'],[.62,'#102e34'],[1,'#164e55']])gradient.addColorStop(p,c)
  g.fillStyle=gradient;g.fillRect(0,0,w,h)
  function stripe(y,n,c){g.fillStyle=c;g.fillRect(0,y,w,n)}
  stripe(0,21,cream);stripe(24,4,'#dfa14c');stripe(105,5,'#edbc6e');stripe(110,42,rust)
  for(let x=0;x<w;x+=128){
   g.fillStyle='#161b2370';g.fillRect(x,0,3,h)
   g.fillStyle='#f4ead52f';g.fillRect(x+2,0,1,h)
   for(let y=9;y<142;y+=9){
    g.fillStyle='#030f17a1';g.fillRect(x+6,y,2,3)
    g.fillStyle='#e4ece485';g.fillRect(x+6,y,2,1)
   }
  }
  for(let i=0;i<4010;i++){
   const u=random(i+712),x=random(i+3719)*w
   const y=i%4?6+115*random(i+139):122
   g.fillStyle=i%4?'rgba(218,181,123,'+random(i+35)*.06+')':'#dae3c025'
   g.fillRect(x,y,1+3*random(i+7),i%4?4+22*u:u*7)
  }
  for(const k of [-1,1]){
   g.textAlign='center';g.fillStyle='#ffeacf';g.font='bold 31px Georgia'
   g.fillText('KIYI 27',1024+k*776,79)
  }
 },false)
 m.roughness=.51;m.metalness=.24
 return m
}
function hull(q){
 // Lofts from a narrow keel to a flared, sheer-sided gunwale. Neither
 // end is a box; the stern closes faster than the forward shoulders.
 const m=paint(),p=[],uv=[],idx=[],n=quality?72:36
 const rows=[[-1.04,.2],[-.72,.64],[-.39,.87],[0,.97],[.58,1],[.99,1],[1.134,1]]
 const rim=[]
 for(const side of [-1,1]){
  const strip=p.length/3
  for(const [j,[y,b]] of rows.entries())for(let i=0;i<=n;i++){
   const t=-cos(i*PI/n),z=width(t)*side*b
   const x=t*(9.448+.644*b),high=y+.194*t**4
   p.push(x,high,z)
   uv.push(.5+side*t*.5,(y+1.04)/2.174)
   const a=strip+j*(n+1)+i
   if(i&&j)idx.push(a-1-n-1,a-1,a,a-1-n-1,a,a-n-1)
   if(j===rows.length-1)rim.push([x,high,z])
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 mesh(q,g,m,0,0,0)
 const deck=new T.BufferGeometry(),a=[],tex=[],tri=[]
 for(let i=0;i<=n;i++){
  for(const offset of [0,n+1]){
   const [x,y,z]=rim[offset+i]
   a.push(x,y,z);tex.push((x+10)/20,.5+z/5.2)
  }
  if(i)tri.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)
 }
 deck.setAttribute('position',new T.Float32BufferAttribute(a,3))
 deck.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 deck.setIndex(tri);deck.computeVertexNormals()
 mesh(q,deck,finish('floor','#d4aa7d',4,1),0,0,0)
 for(const side of [-1,1]){
  let last
  for(let i=0;i<=36;i++){
   const t=-cos(PI*i/36),x=10.092*t,z=side*width(t),y=1.134+.194*t**4
   if(last){
    const [a,b,d]=last
    beam(q,last,[x,y,z],.057,dark,7)
    for(const h of [.51,.918])beam(q,[a,b+h,d],[x,y+h,z],h>.8?.037:.018,h>.8?oak:cream,6)
   }
   if(i%2===0)beam(q,[x,y,z],[x,y+.918,z],.024,cream,6)
   last=[x,y,z]
  }
 }
}

function salon(q,fine){
 const panel=nameplate()
 const glass=marineGlass()
 const wood=finish('walnut','#f5c186')
 const tyres=new T.TorusGeometry(.294,.087,8,21)
 const panes=group(q)
 box(q,13.49,.957,4.023,.197,1.619,0,cream,.076)
 box(q,6.9,.866,1.58,.386,2.451,0,navy)
 box(q,13.54,.203,4.08,.19,3.047,0,cream,.067)
 for(const k of [-1,1]){
  for(const y of [1.284,2.04,2.919])box(q,13.57,.088,4.063,.193,y,0,navy,.025)
  poster(q,3.605,.509,.19,1.652,k*2.018,panel,k>0?0:PI)
  for(let j=-6;j<=6;j++){
   const x=.196+j*1.013
   box(fine,.967,.051,.055,x,2.774,2.009*k,wood)
   box(q,.104,1.009,.113,x+.493,2.49,2.015*k,cream)
   box(fine,.119,.324,1.017,x,2.233,k*1.372,navy,.045)
   if(j===-6)box(q,.123,.88,.134,x-.513,2.498,2.019*k,cream)
   box(q,.047,1.927,.061,x+.497,2.111,2.345*k,cream)
   if(abs(j)>2)ell(fine,.102,.097,.022,x,1.649,k*2.027,navy,9)
   if(j%2===0&&abs(j)<6){
    mesh(fine,tyres,dark,x,.782,k*2.572)
    for(const s of [-1,1])beam(fine,[x+s*.183,.991,k*2.589],[x+s*.208,1.42,k*2.49],.014,'#d1b17c',5)
   }
  }
  for(let j=-2;j<=2;j++){
   box(q,.112,.878,.071,.192+6.706*k,2.491,j*.778+.393,cream)
  }
  poster(panes,13.181,.839,.193,2.49,k*2.008,glass,k>0?0:PI)
  poster(panes,3.982,.845,.191+6.713*k,2.49,0,glass,k*PI/2)
  for(const x of [-5.08,-2.044,1.98,5.1])ell(fine,.102,.067,.053,x,3.051,k*2.071,flat('#ffde98'),9)
 }
}
export function packetBoat(){
 const q=group(),body=group(q),fine=group(q)
 q.name='Kıyı 27'
 hull(body)
 salon(body,fine)
 upperDeck(body,fine)
 const flutter=pennant(q)
 batch(body);combineInterior(body)
 batch(fine)
 const halo=group(q)
 lightString(halo,[[-4.264,8.207,0],[7.842,5.924,0],[-4.306,5.634,-1.71]])
 q.traverse(o=>o.layers.enable(2))
 q.details=(time,wind,day,close)=>{
  fine.visible=close
  halo.visible=day<.51
  flutter(time,wind)
 }
 return q
}

function pennant(q){
 const cloth=canvasMat(384,256,(g,w,h)=>{
  g.fillStyle='#dc182d';g.fillRect(0,0,w,h)
  const disc=(x,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,128,r,0,tau);g.fill()}
  disc(128,64,'#fff8e7');disc(144,51,'#dc182d')
  g.fillStyle='#fff8e7';g.beginPath()
  for(let j=0;j<10;j++){
   const r=j%2?12:32
   g.lineTo(208-r*cos(j*PI/5),128+r*sin(j*PI/5))
  }
  g.closePath();g.fill()
 },false)
 const g=new T.PlaneGeometry(1,1,19,5)
 const flag=mesh(q,g,cloth,7.862,5.34,0,false)
 const p=g.attributes.position,uv=g.attributes.uv
 return (t,wind)=>{
  for(let j=0;j<p.count;j++){
   const u=uv.getX(j),v=uv.getY(j),a=t*(4+wind*4)-u*7.22+v
   p.setXYZ(j,1.31*u,(v-.5)*.867-.137*u+.06*sin(a)*u,.22*u*sin(a)+.063*sin(a*2.3)*u)
  }
  p.needsUpdate=true;g.computeVertexNormals()
  flag.visible=true
 }
}
function ring(p,x,y,z,sign){
 const g=new T.TorusGeometry(.317,.059,7,30)
 mesh(p,g,'#de5a2d',x,y,z)
 for(let i=0;i<4;i++){
  const a=i*PI*.5+PI/4
  box(p,.135,.119,.129,x+.317*cos(a),y+.317*sin(a),z,'#f6eed7',.012).rotation.z=a
 }
 mesh(p,new T.TorusGeometry(.411,.011,4,28),'#d6bd89',x,y,z+.017*sign)
}

function benches(p){
 const timber=finish('walnut','#ffca93',2,1)
 for(const k of [-1,1]){
  for(const x of [-1.357,4.43]){
   const z=.729*k
   for(let j=-2;j<=2;j++){
    box(p,2.47,.048,.086,x,3.807,z+j*.094,timber,.009)
    box(p,2.47,.076,.047,x,4.082+j*.088,z-(.27+j*.009)*k,timber,.009)
   }
   for(const a of [-1,1]){
    const u=x+1.041*a
    box(p,.059,.533,.062,u,3.587,z+.14*k,navy)
    beam(p,[u,3.35,z-.18*k],[u,4.312,z-.29*k],.04,navy)
    beam(p,[u,3.727,z-.213*k],[u,3.727,z+.209*k],.04,navy)
    box(p,.079,.046,.481,u,3.983,z,timber,.014)
    cyl(p,.023,.023,.179,u,3.898,z+.171*k,navy)
    for(const h of [3.937,4.178])ell(p,.012,.014,.008,u,h,z-.237*k,sand,6)
   }
  }
 }
}

function marineGlass(){
 return new T.MeshStandardMaterial({color:'#619190',roughness:.19,metalness:.52,envMapIntensity:2.14,
  opacity:.44,transparent:true,depthWrite:false,side:T.DoubleSide})
}
function teak(){
 const m=canvasMat(1536,512,(g,w,h)=>{
  g.fillStyle='#4c3428';g.fillRect(0,0,w,h)
  let n=965
  for(let row=0;row<32;row++){
   const y=row*16
   for(let x=-450*random(row+31);x<w;){
    const length=302+random(n++)*229
    g.fillStyle=['#b37b55','#bf865f','#b7805d','#aa754e','#b27e5a'][Math.floor(random(n++)*5)]
    g.fillRect(x,y,length-1.8,14.5)
    for(let j=0;j<8;j++){
     g.fillStyle=j%2?'#391b0d13':'#ffe3ae19'
     g.fillRect(x,y+random(n++)*14,length*.953,.7)
    }
    for(const a of [x+5,x+length-7]){
     g.fillStyle='#6f5138';g.fillRect(a,y+4,1.71,1.71);g.fillRect(a,y+10,1.71,1.71)
    }
    x+=length
   }
  }
 },false)
 m.bumpMap=m.map;m.bumpScale=.012;m.roughness=.73
 return m
}
function upperDeck(q,fine){
 const pont=teak()
 box(q,15.48,.199,4.896,.43,3.227,0,cream,.091)
 box(q,15.38,.086,4.945,.43,3.277,0,navy,.038)
 box(q,15.19,.086,4.791,.43,3.33,0,pont,.037)
 for(const k of [-1,1]){
  for(let i=0;i<24;i++)cyl(q,.019,.022,.969,-7.13+i*.656,3.84,k*2.327,metal,7)
  for(const y of [3.61,3.836,4.069,4.325]){
   const top=y>4.26
   box(q,15.2,top?.067:.024,top?.082:.023,.41,y,k*2.335,top?oak:metal,top?.024:0)
   box(q,top?.079:.021,top?.067:.023,4.67,.41+7.53*k,y,0,top?oak:metal,top?.017:0)
  }
  for(let i=-3;i<=3;i++)cyl(q,.021,.025,.964,.41+7.53*k,3.84,i*.66,metal,6)
  for(const x of [-1.66,5.941])ring(fine,x,3.917,k*2.398,k)
  box(q,15.5,.072,.07,.436,3.096,k*2.395,sand)
 }
 benches(fine)
 // Slatted cladding and wraparound windows on the wheelhouse.
 box(q,2.655,.899,3.52,-4.11,3.781,0,cream,.052)
 box(q,2.694,.273,3.58,-4.11,5.134,0,cream,.046)
 box(q,2.659,.811,3.537,-4.11,4.623,0,marineGlass(),.029)
 const panel=finish('timber','#ac673b')
 box(fine,.454,.08,3.33,-5.158,4.267,0,panel,.032)
 box(fine,.374,.169,1.512,-5.115,4.378,0,navy,.039).rotation.z=-.294
 const wheel=mesh(fine,new T.TorusGeometry(.26,.027,8,37),panel,-4.664,4.372,0)
 wheel.rotation.y=PI*.5
 for(let k=0;k<8;k++){
  const a=k*PI*.25
  beam(fine,[-4.664,4.372,0],[-4.664,4.372+.31*sin(a),.31*cos(a)],.012,sand)
 }
 beam(fine,[-4.664,4.372,0],[-5.153,4.372,0],.062,dark)
 for(const k of [-1,1]){
  for(let j=0;j<3;j++)cyl(fine,.056,.067,.048,-5.01,4.397,k*(.337+j*.264),cream)
  beam(fine,[-5.482,4.182,.642*k],[-5.482,4.938,.473*k],.016,navy)
 }
 box(q,2.845,.162,3.815,-4.11,5.305,0,navy,.076)
 box(q,2.88,.081,3.858,-4.11,5.376,0,cream,.036)
 for(const s of [-1,1]){
  for(let i=-2;i<=2;i++){
   box(q,.068,.904,.082,-4.106+i*.584,4.629,s*1.782,oak)
   box(q,.086,.898,.092,-4.11+s*1.343,4.629,i*.654,oak)
  }
  for(const y of [4.205,5.033]){
   box(q,2.667,.066,.093,-4.11,y,s*1.79,oak)
   box(q,.109,.066,3.547,-4.11+s*1.332,y,0,oak)
  }
  cyl(q,.079,.113,.116,-4.11,5.468,s*1.71,s>0?flat('#ea4f30'):flat('#4de29d'))
 }
 const pole=finish('enamel','#fff0c2')
 cyl(q,.043,.089,3.067,-4.272,6.77,0,pole)
 beam(q,[-4.272,7.332,-1.057],[-4.272,7.332,1.057],.039,pole)
 for(const k of [-1,1])beam(q,[-4.272,8.08,0],[-4.19,5.347,k*1.787],.012,dark,5)
 // Engines, exhaust stack with twin painted bands and inspection ladder.
 cyl(q,.623,.735,3.21,1.287,4.907,0,'#e6ad47',32)
 for(const [y,r,h,c] of [[3.627,.782,.512,navy],[6.202,.67,.138,rust],[6.473,.667,.375,dark],[6.684,.718,.09,navy]]){
  cyl(q,r,r,h,1.287,y,0,c,28)
 }
 for(const k of [-1,1])beam(fine,[2.084,3.361,.174*k],[2.084,6.731,.174*k],.023,metal)
 for(let i=0;i<11;i++)beam(fine,[2.084,3.565+.288*i,-.168],[2.084,3.565+.288*i,.168],.017,metal)
 cyl(q,.022,.048,2.578,7.862,4.581,0,cream)
 for(const k of [-1,1]){
  beam(q,[-4.292,8.18,0],[1.248,6.214,k*.66],.011,navy,5)
  beam(q,[1.248,6.214,k*.66],[7.867,5.88,0],.011,navy,5)
 }
}
