import {scene,group,ell,box,mesh,mat,canvasMat,random,batch,T,PI,sin,cos} from './engine.js'
import {simit} from './bakery.js'
import {basilLeaf,china,lathe,rim} from './meals.js'

const crust=new WeakMap()
function grilled(){
 if(crust.has(scene))return crust.get(scene)
 const m=canvasMat(384,196,(g,w,h)=>{
  g.fillStyle='#86421f';g.fillRect(0,0,w,h)
  for(let j=0;j<7400;j++){
   const x=w*random(2*j+1),y=h*random(2*j)
   g.fillStyle=['#e59c5a70','#521b0c8a','#1a0a0752','#ffdeb661','#6a451ad4'][j%5]
   g.beginPath();g.ellipse(x,y,.7+random(j+9)*4,.5+random(j+104)*2,j*.71,0,2*PI);g.fill()
  }
 },false)
 m.bumpMap=m.map;m.bumpScale=.0025;m.roughness=.39
 crust.set(scene,m)
 return m
}

function kebab(parent,x,z,a){
 const o=group(parent,x,.034,z)
 o.rotation.y=a
 ell(o,.023,.016,.044,0,0,0,grilled(),19)
 for(let j=-1;j<=1;j++){
  const y=.015-.002*j*j
  ell(o,.016,.0015,.002,0,y,j*.018,mat('#41190d',.4),7).rotation.y=-.22
 }
 batch(o)
}

export function cafePlate(parent,id){
 const dish=china(parent)
 if(id===5){
  simit(dish,-.022,.035,0)
  for(let j=0;j<3;j++)box(dish,.026,.022,.024,.055+.009*(j%2),.029,.028-j*.026,mat('#fff1da',.58),.003).rotation.y=.12*j
  for(let i=0;i<4;i++){
   ell(dish,.01,.01,.012,.032+.014*i,.029,.061+.009*cos(4*i),mat(i%3?'#281812':'#5e732a',.32)).rotation.y=i
  }
 }else{
  kebab(dish,-.056,-.018,.24)
  kebab(dish,-.014,-.03,.033)
  kebab(dish,.029,-.041,-.19)
  ell(dish,.038,.021,.037,.044,.025,.027,mat('#daa240',.55))
  for(let i=0;i<52;i++){
   const a=i*2.399,r=.00495*Math.sqrt(i)
   ell(dish,.0042,.0026,.0027,.044+r*cos(a),.047-r*r*9,.027+r*sin(a),mat(i%4?'#f5b448':'#df7325',.54),5)
  }
  const line=[[-.073,.029,.047],[-.032,.034,.067],[.024,.029,.08],[.059,.03,.077]]
  const curve=new T.CatmullRomCurve3(line.map(x=>new T.Vector3(...x)))
  mesh(dish,new T.TubeGeometry(curve,13,.009,7,false),mat('#417628',.3),0,0,0)
 }
 for(let i=0;i<3;i++){
  const a=i*.355,x=id===5?.08-.02*i:-.06+.017*i,z=id===5?-.047-.012*i:.051+.01*i
  ell(dish,.015,.013,.013,x,.035,z,mat('#d02c12',.29))
  basilLeaf(dish,x,.046,z,a+(id===5?.62:-.6),.023,.12)
 }
 batch(dish)
 return dish
}

export function ayran(parent){
 const q=group(parent)
 const enamel=mat('#d29058',.27,.56),milk=mat('#fff8e7',.33)
 lathe(q,[[.018,.011],[.026,.014],[.029,.086],[.034,.114],[.032,.116],[.029,.114],[.026,.041],[0,.04]],enamel,32)
 for(const y of [.017,.028,.1,.115])rim(q,y<.05?.026:.033,.0017,y,mat('#dda863',.26,.63))
 ell(q,.031,.007,.031,0,.111,0,milk,24)
 for(let i=0;i<35;i++){
  const angle=2.399*i,r=.0046*Math.sqrt(i)
  ell(q,.003,.0021,.003,r*sin(angle),.118-.002*r/.022,r*cos(angle),milk,6)
 }
 batch(q)
 return q
}
