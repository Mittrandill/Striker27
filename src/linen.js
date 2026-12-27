import {T,PI,mesh,group,quality,canvasMat,finish} from './engine.js'

const {abs,max,min,sin,cos,exp}=Math
const bell=x=>exp(-x*x)

// Woven ticking, a band of small split diamonds and the twin ivory borders
// are printed once in fabric coordinates, so the pattern bends with the hem.
function woven(colour,wide){
 const w=wide?1536:1024,h=1024
 const cloth=canvasMat(w,h,g=>{
  g.fillStyle=colour;g.fillRect(0,0,w,h)
  const band=(v,d,c)=>{g.fillStyle=c;g.fillRect(0,v,w,d)}
  const flax='#efdbb1',ochre='#c58950',ink='#253d52'
  band(0,61,flax)
  for(const y of [48,70,772,879,994,1001])band(y,4,flax)
  band(781,13,flax);band(859,13,flax)
  for(const y of [15,28,788,863])band(y,2,ochre)
  g.strokeStyle=flax;g.lineWidth=3
  for(let x=0;x<=w;x+=64){
   g.save();g.translate(x,826)
   g.rotate(PI*.25)
   g.strokeRect(-16,-16,32,32)
   g.fillStyle=ochre;g.fillRect(-9,-9,18,18)
   g.restore();g.fillStyle=flax;g.fillRect(x+30,823,5,6)
  }
  // Irregularities in yarn thickness break up the broad blue panel.
  for(let x=0;x<w;x+=3){
   g.fillStyle=(x%21===0?'#fffdf127':'#fffdf113')
   g.fillRect(x,0,1,h)
   if(x%144===0){g.fillStyle='#11170313';g.fillRect(x,0,29,h)}
  }
  for(let y=0;y<h;y+=3)band(y,1,y%12===0?ink+'2b':ink+'17')
  g.setLineDash([4,3]);g.strokeStyle=ink+'85';g.lineWidth=2
  g.strokeRect(8,8,w-16,h-16)
 },false)
 cloth.roughness=.98
 return cloth
}

export function pillow(parent,x,y,z,wide){
 const g=new T.SphereGeometry(1,quality?52:30,quality?22:14)
 const v=g.attributes.position
 const loft=(n,a)=>Math.sign(n)*abs(n)**a
 for(let i=0;i<v.count;i++){
  const u=loft(v.getX(i),.49),k=loft(v.getZ(i),.49),d=loft(v.getY(i),.65)
  const curl=bell(d*19)*.019
  const folds=.012*(sin(u*22+k*k*5)*k**4+sin(k*17+u*4)*u**6)
  const dent=bell(u*2.2)*bell(k*2)*.031
  v.setXYZ(i,u*((wide?.446:.399)+curl),
   d*((wide?.118:.091)+folds-dent)-k*.014,k*((wide?.271:.234)+curl*.59))
 }
 g.computeVertexNormals()
 const m=finish('canvas','#ecddc1',3,1.4)
 const cushion=mesh(group(parent),g,m,x,y,z)
 cushion.rotation.y=x>0?-.059:.049
 ;(parent.pillows??=[]).push({cushion,x,y})
}

// One deformable cover per movable bed. In an idle house this costs one
// static draw. Only the active bed rewrites its vertices while sleeping.
export function quilt(parent,colour,wide=false){
 const g=new T.PlaneGeometry(1,1,quality?(wide?74:52):32,quality?58:36)
 const pos=g.attributes.position,uv=g.attributes.uv
 const half=wide?1.026:.486,foot=wide?1.12:.99,bed=wide?.647:.517
 const cloth=mesh(parent,g,woven(colour,wide),0,0,0)
 cloth.frustumCulled=false
 let last=false
 function drape(centre=0,pull=-1,breath=0,turn=1,fold=1,head=1,rolled=0){
  const occupied=pull>=0
  if(last===null&&!occupied)return
  last=occupied||null
  for(const {cushion,x,y} of parent.pillows||[]){
   const load=occupied&&abs(x-centre)<.37?head:0
   cushion.position.y=y-.01*load
   cushion.scale.set(1+.026*load,1-.147*load,1+.034*load)
  }
  const top=occupied?-.487+fold*(.509+rolled*.903-.514*pull):-.487
  for(let i=0;i<pos.count;i++){
   const v=1-uv.getY(i),u=2*uv.getX(i)-1
   const tail=max(0,(abs(u)-.786)/.214)
   const x=tail?Math.sign(u)*(half+.034*(1-(tail-1)**2)):u*half/.786
   const dx=x-centre,body=dx/.326
   const z=top+(foot-top)*v+.014*sin(u*5+v*2)+.023*sin(u*3-v)*v
   const ripple=.008*sin(x*26+z*4.2)+.007*cos(z*15+x*2)+.004*sin(x*51-z*7)
   let y=bed+(wide?.061:.033)+ripple-(wide?.249:.208)*tail*tail
   const edge=bell(v*37-1.5)
   y+=edge*(wide?.035:.019)
   if(occupied){
    // Smooth overlapping folds across the ribcage, each leg and the toes.
    const shape=bell(body**2)
    const leg=bell(((abs(dx)-.147)/.184)**2)
    const torso=shape*(.288+.046*bell((z+.264)*5)+breath)
    const low=.057*shape+leg*(.196+.109*bell((z-.812)*10))
    const join=min(1,max(0,(z-.08)*4.1))
    const length=min(1,max(0,(foot-z)*13))
    const gather=.012*sin(x*26+z*11)+.011*cos(z*14-abs(x)*10)
    const knees=.194*bell((z-.394)*5)*sin(PI*turn)+.051*bell((z-.78)*9)
    y+=(torso+(low-torso)*join+gather+knees)*length*turn
    y+=shape*edge*(.049*(1-pull)*turn+.076*sin(PI*fold))+.09*rolled*bell(v*3)
   }
   pos.setXYZ(i,x,y,z)
  }
  pos.needsUpdate=true
  g.computeVertexNormals()
 }
 drape()
 parent.drape=drape
}
