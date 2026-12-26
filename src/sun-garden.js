import {T,V,PI,group,box,ell,beam,cyl,mesh,mat,canvasMat,finish,random,sin,cos,batch} from './engine.js'
import {peel,fruitGeometry} from './market-goods.js'
import {corners,pickedStem} from './farm-life.js'

// Every leaf has a folded centre, a different lean and a shared vein map.
// We build the whole spray in one buffer rather than draw every vein.
function vein(citrus){
 const skin=canvasMat(256,384,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,w,h)
  const shades=citrus?['#4d7b22','#1c551e','#62933c']:['#86ab3a','#336a21','#729928']
  for(let j=0;j<3;j++)grad.addColorStop(.5*j,shades[j])
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let j=0;j<13000;j++){
   g.fillStyle=j%2?'#d9dc7e24':'#172e0f35'
   g.fillRect(random(j)*w,random(j+18)*h,1+j%3,1+j%4)
  }
  g.strokeStyle='#c6d48688'
  g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke()
  for(let i=0;i<10;i++)for(const s of [-1,1]){
   const y=(i+.46)*h/10
   g.beginPath();g.moveTo(128,y)
   g.quadraticCurveTo(128+s*81,y-16,128+s*150,y-94)
   g.lineWidth=1.5;g.stroke()
   for(let k=0;k<5;k++){
    g.beginPath();g.moveTo(128+s*20*k,y-4*k*k)
    g.lineTo(128+s*(20*k+4),y-31-4*k*k)
    g.lineWidth=.85;g.stroke()
   }
  }
 },false)
 skin.roughness=citrus?.47:.67
 return skin
}
function leaves(root,citrus){
 const pos=[],uv=[],indices=[]
 function add(from,dir,width,rotation){
  const up=V(sin(rotation),1,cos(rotation)).normalize()
  const right=V().crossVectors(dir,up).normalize()
  const normal=V().crossVectors(right,dir).normalize(),origin=pos.length/3
  for(let j=0;j<=12;j++){
   const f=j/12
   const d=sin(PI*f)**.79*width*(citrus?1:j%2?.9:1.07)
   for(let h=-1;h<=1;h++){
    const a=from.clone().addScaledVector(dir,f)
    a.y+=width*(.69*sin(PI*f)-.5*f*f)
    a.addScaledVector(right,h*d).addScaledVector(normal,d*.32*Math.abs(h))
    pos.push(...a.toArray());uv.push((h+1)*.5,f)
    const n=origin+j*3+h+1
    if(j&&h>-1)indices.push(n-4,n-1,n,n-4,n,n-3)
   }
  }
 }
 function seal(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  mesh(root,g,vein(citrus),0,0,0,false)
 }
 return {add,seal}
}

export function produce(parent,kind){
 const p=group(parent),tomato=kind==='tomato',pepper=kind==='pepper'
 const skin=peel()
 skin.color.set(pepper?'#87b62c':tomato?'#e43810':'#ffcc18')
 if(pepper)skin.roughness=.32
 if(!pepper&&!tomato)skin.bumpScale=.0029
 const fruit=fruitGeometry(kind,false,true)
 if(pepper){
  const a=fruit.attributes.position
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i),t=(1-y)/2
   const lobe=Math.cos(4*Math.atan2(x,z)+t*.56)
   const r=(.64+.48*y+.29*y*y)*(1+.124*lobe)
   a.setXYZ(i,x*r+.62*t*t,y-.12*Math.max(0,y)**10,z*r+.36*t*t)
  }
  fruit.computeVertexNormals()
 }
 const body=mesh(p,fruit,skin,0,0,0)
 body.scale.set(...(tomato?[.056,.055,.056]:pepper?[.042,.091,.043]:[.043,.05,.041]))
 const top=tomato?.035:pepper?.079:.064
 const stalk=mat(tomato?'#557623':'#497027',.72)
 cyl(p,.0029,.0049,.019,0,top+.008,0,stalk,8)
 if(tomato||pepper)for(let j=0;j<6;j++){
  const a=j*PI/3,x=sin(a),z=cos(a)
  const seg=ell(p,.005,.0021,.018,.013*x,top+.005,.013*z,stalk,7)
  seg.rotation.set(pepper?.123:-.09,a,.04,'YXZ')
  beam(p,[.019*x,top+.004,.019*z],[.033*x,top+.008,.033*z],.0019,stalk,5)
 }
 batch(p)
 return p
}
const points=[
 [[.221,1.312,.538],[.002,1.186,.539],[-.212,1.353,.507]],
 [[.214,1.44,.534],[.016,1.299,.548],[-.2,1.397,.546]]
]
// Local +Z is the player's reach, +X the left hand.
function branch(parent,citrus){
 const root=group(parent),spray=group(root),trunk=group(spray)
 const bark=finish(citrus?'walnut':'canvas',citrus?'#62462e':'#61812f')
 const vein=leaves(spray,citrus)
 const limb=(a,b,r)=>beam(trunk,a,b,r,bark,7)
 if(citrus){
  limb([0,.91,1.24],[-.18,1.58,.82],.034)
  limb([-.18,1.58,.82],[.32,1.67,.68],.016)
  limb([-.18,1.58,.82],[-.44,1.53,.662],.016)
 }else{
  box(trunk,.035,1.52,.034,-.06,.925,.987,finish('timber','#9c6c41'))
  limb([.07,.153,1.09],[0,1.221,.918],.018)
  for(const s of [-1,1])limb([0,1.221,.918],[s*.267,1.48,.74],.009)
  for(let i=0;i<3;i++){
   const h=1.102+i*.012
   beam(trunk,[.012,h,.917],[-.06,h,.987],.019,'#d1a375',8)
  }
 }
 const fruit=[]
 for(const [i,[x,y,z]] of points[+citrus].entries()){
  const k=citrus?'lemon':i===1?'pepper':'tomato'
  const tip=citrus?.081:i===1?.096:.052
  const junction=[x,y+tip+.064,z+.053]
  limb([x,citrus?1.625+x*.2:1.22+Math.abs(x)*.9,citrus?.747:.918-Math.abs(x)*.658],junction,.0067)
  limb(junction,[x,y+tip,z],.0033)
  for(let j=0;j<13;j++){
   const a=j*2.4+i
   const base=V(...junction).add(V(0,j<4?0:random(11*j)*.112,j<4?0:.103+random(j)*.063))
   const len=(.116+random(j*5+i)*.086)*(citrus?.92:1)
   vein.add(base,V(cos(a)*len,(j%3-.75)*.092,len*sin(a)),.028+.021*random(i*17+j),a)
  }
  const f=produce(root,k)
  f.position.set(x,y,z)
  fruit.push({kind:k,p:f,rest:f.position.clone()})
 }
 for(let i=0;i<48;i++){
  const x=(random(i+221)-.5)*1.29,y=(citrus?1.26:.826)+.81*random(i*13)
  const s=x>0?1:-1,z=(citrus?.84:.91)+.16*random(i+10)
  if(i%4===0)limb([0,1.15,z+.267],[x,y,z],.005)
  for(let j=0;j<3;j++)vein.add(V(x,y,z),V(s*.175*cos(i+j*2),.12*sin(i+j*2),-.19*random(i)),.041+random(j+i)*.02,i+j)
 }
 vein.seal()
 batch(trunk)
 return {root,spray,fruit}
}

export function placeRow(id,j){
 const citrus=id==='harvestLemon'
 return citrus?[corners[id][j],-104.54,PI]:
  [466.4+[0,4,7][j]*3.74-1.38,-82.12,PI/2]
}
export function makeVines(parent){
 const beds=[]
 function row(id,j){
  const [x,z,yaw]=placeRow(id,j)
  const plant=branch(parent,id==='harvestLemon')
  plant.root.position.set(x,.018,z)
  plant.root.rotation.y=yaw
  beds.push({...plant,id,j,x,z})
  return beds.at(-1)
 }
 const get=(id,j)=>beds.find(b=>b.id===id&&b.j===j)||row(id,j)
 function update(c,game){
  for(const id of ['harvestLemon','harvestVeg'])for(let j=0;j<3;j++){
   const [x,z]=placeRow(id,j)
   const near=(c.x-x)**2+(c.z-z)**2<19**2
   const b=near?get(id,j):beds.find(o=>o.id===id&&o.j===j)
   if(!b)continue
   b.root.visible=near
   if(!near||game?.plant===b)continue
   for(let i=0;i<3;i++)b.fruit[i].p.visible=!pickedStem(c,id,j,i)
  }
 }
 return {get,update}
}
