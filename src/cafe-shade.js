import {T,PI,canvasMat,mesh,cos,sin,box,cyl,beam,ell,group,flat,finish,batch,glow,random} from './engine.js'
import {overhang} from './cafe-layout.js'

const brass=()=>finish('bronze','#dba75b')
const pine=()=>finish('enamel','#21473d')
function stripe(){
 const cloth=canvasMat(1536,832,(g,w,h)=>{
  const step=w/8
  for(let x=0;x<w;x+=step){
   g.fillStyle='#f5e4bc';g.fillRect(x,0,step,h)
   g.fillStyle='#225142';g.fillRect(x,0,step/2,h)
   g.fillStyle='#214036';g.fillRect(x+step*.53,0,4,h);g.fillRect(x+step*.96,0,4,h)
   g.fillStyle='#c69953';g.fillRect(x+step*.49,0,3,h)
   // Lap stitches at the joins between bolts of canvas.
   g.fillStyle='#cfad7555'
   for(let i=0;i<h;i+=7)g.fillRect(x+4,i,2,4)
  }
  for(let j=0;j<h;j+=2){
   g.fillStyle=j%4?'#fff3aa1c':'#371f061a';g.fillRect(0,j,w,1)
  }
  for(let j=0;j<w;j+=3){
   g.fillStyle=random(j)>.536?'#53351023':'#ffe7bd17';g.fillRect(j,0,1,h)
  }
 },false)
 cloth.roughness=.849;cloth.bumpMap=cloth.map;cloth.bumpScale=.0016
 return cloth
}
// The top bows gently between the two end arms and the centre rib.
// Each rounded scallop is cut from the striped fabric above it.
function sail(){
 const {width,depth,slope}=overhang
 const g=new T.BufferGeometry(),pos=[],uv=[],index=[]
 const across=8*18,along=12
 for(let j=0;j<=along+2;j++)for(let i=0;i<=across;i++){
  const u=i/across,t=Math.min(1,j/along),x=(u-.5)*width
  const seam=sin(u*PI*2)**2,fold=1-cos(PI*16*u)
  let y=-slope*t-(.021+.028*seam+.006*fold)*sin(t*PI)
  let z=t*(depth-.084)
  if(j>along){
   const arch=.127*Math.pow(.5*fold,.474)
   y-=j===along+1?.044:.132+arch
   z+=j===along+1?.017:.04+.013*fold
  }
  pos.push(x,y,z);uv.push(u,1-(j>along?1-y*.014:t)*.983)
  if(!j||!i)continue
  const k=j*(across+1)+i
  index.push(k-across-2,k-1,k,k-across-2,k,k-across-1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 return g
}
function framework(q){
 const {depth,slope,width}=overhang
 const gilt=brass(),metal=pine()
 for(const [r,h,d,m] of [[.083,.014,.004,metal],[.052,-slope,depth-.087,gilt],[.024,-slope-.049,depth-.107,metal]]){
  cyl(q,r,r,width+.046,0,h,d,m,18).rotation.z=PI/2
 }
 for(let i=-1;i<=1;i++){
  const x=(width*.5-.095)*i
  beam(q,[x,-.073,0],[x,-slope-.054,depth-.078],.031,metal)
  if(!i)continue
  box(q,.135,.929,.137,x,-.376,.033,metal,.026)
  beam(q,[x,-.894,.072],[x,-slope-.042,depth-.107],.026,gilt)
  beam(q,[x,-.078,.016],[x,-.694,1.348],.024,gilt)
  for(const [h,d] of [[-.879,.092],[-.107,.091],[-.698,1.344],[-.495,depth-.106]]){
   cyl(q,.059,.059,.125,x,h,d,metal).rotation.z=PI/2
   cyl(q,.032,.032,.142,x,h,d,gilt,6).rotation.z=PI/2
  }
 }
 // A slack festoon string behind the hem, with a bulb at each low point.
 const bulb=flat('#ffdc97',3.774)
 for(let i=0;i<8;i++){
  const d=depth-.285
  const x=(i-3.5)*width/8
  for(const side of [-1,1])beam(q,[x,-.744,d],[x+side*width/16,-.611,d],.008,metal,5)
  cyl(q,.025,.031,.078,x,-.779,d,gilt,8)
  ell(q,.039,.057,.039,x,-.856,d,bulb,10).castShadow=false
  glow(q,x,-.858,d+.044,.502,.531,'#ffba70',.332)
 }
}
export function stripedAwning(parent){
 const cloth=stripe(),shape=sail()
 for(const s of [-1,1]){
  const q=group(parent,overhang.centre*s,overhang.top,.084)
  mesh(q,shape,cloth,0,0,0)
  framework(q)
  batch(q)
 }
}
