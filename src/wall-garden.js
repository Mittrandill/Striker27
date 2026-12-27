import {T,group,finish,box,cyl,beam,sin,cos,PI,V,quality,random,batch} from './engine.js'
import {Leaves,GroundFlowers} from './foliage.js'
import {trailingVines} from './trailing-vines.js'

const greens=['#46803f','#396333','#76a344','#869445','#4d752a'].map(s=>new T.Color(s))
const pink=['#f05c56','#d72840','#ffd7c7','#e04057','#f2a34f','#ffe7d1']

export function pelargonium(p,leaves,flowers,x,y,z,id){
 const green=finish('enamel','#4c6c35')
 for(let k=0;k<6;k++){
  const a=k*2.4+id,s=sin(a),c=cos(a),h=.103+.116*random(471*id+k)
  const tip=V(x+c*.112,y+h,z+s*.108)
  beam(p,[x,y,z],tip.toArray(),.0034,green,5)
  for(let b=0;b<7;b++){
   const o=V(x+c*.079,y+.59*h,z+s*.077),r=b*PI*2/7+id
   leaves.blade(o,V(cos(r)*.068,.014+.051*random(b+117*id),sin(r)*.073),.035,.025,greens[(k+b)%5],(b-3)*.196)
  }
  for(let j=0;j<7;j++){
   const t=j*2.4,a=t+k*.6,r=.041*Math.sqrt(j/7)
   flowers.add(tip.x+r*cos(a),tip.y+.011-.0035*j,tip.z+r*sin(a),.021+.012*random(j+24*k),pink[(id+(k===0?1:0))%6],.698)
  }
 }
}

export function wallGarden(parent,depth,bays=9){
 const p=group(parent,0,0,depth)
 const leaves=new Leaves(),flowers=new GroundFlowers()
 const soil=finish('loam','#75563e'),clay=finish('plaster','#bc653e'),edge=finish('plaster','#dc8d5f')
 const bronze=finish('bronze','#895b33'),wood=finish('driftwood','#dbaf8b')
 for(let j=-bays;j<=bays;j++){
  const x=j*.646
  box(p,.641,.084,.287,x,.682,0,finish('stone','#fff1db'),.007)
  const count=quality?15:8
  for(let b=0;b<count;b++){
   const u=x+.679*(random(j*13+b)-.5),v=.238+.46*random(j*127-b)
   leaves.bush(u,-.038,v,.194,.473+.148*random(b),8,j*121+b)
   const top=.288+.193*random(b+27*j)
   flowers.add(u,top,v,.027+.016*random(b+461),b%3?'#fdbb4e':'#fff1c1',.516)
  }
 }
 for(const [j,x] of [-2.514,-1.918,1.91,2.488].entries()){
  cyl(p,.143,.09,.206,x,.827,0,clay,20)
  cyl(p,.15,.15,.051,x,.914,0,edge,20)
  cyl(p,.125,.126,.024,x,.935,0,soil,20)
  for(const h of [.786,.824])cyl(p,.099+.222*(h-.74),.098+.222*(h-.74),.012,x,h,0,edge,20)
  pelargonium(p,leaves,flowers,x,.932,0,j*2)
 }
 for(const s of [-1,1]){
  const x=s*1.024
  for(const a of [-1,1]){
   box(p,.883,.159,.026,x,.827,.118*a,wood)
   box(p,.025,.154,.225,x+a*.431,.827,0,wood)
   box(p,.903,.024,.033,x,.904,.123*a,edge)
   box(p,.049,.211,.028,x+.344*a,.806,.135,bronze)
   for(const y of [.752,.882]){
    cyl(p,.012,.012,.008,x+.344*a,y,.152,bronze,8).rotation.x=PI/2
   }
  }
  box(p,.863,.032,.252,x,.739,0,wood)
  box(p,.821,.116,.197,x,.804,0,soil)
  for(let j=-2;j<=2;j++)pelargonium(p,leaves,flowers,x+j*.155,.854,.012*sin(j),4+j+s)
 }
 leaves.finish(p)
 const blooms=group(p)
 flowers.draw(blooms)
 trailingVines(p,-1.459,.823,.149,1.087,.233,632,'#f07d66',blooms)
 trailingVines(p,1.431,.82,.151,-.945,.27,442,'#cb3244',blooms)
 batch(p)
 return blooms
}
