import {T,group,mesh,cyl,ell,beam,finish,batch,PI} from './engine.js'
import {coffeeCup} from './coffee.js'
import {liquid} from './liquid.js'
import {packedLunch,lemon as lemonSlice} from './meals.js'
import {pastry} from './bakery.js'
import {apple} from './market-goods.js'
import {cafePlate} from './cafe-food.js'

function ring(o,r,t,y,color){
 const q=mesh(o,new T.TorusGeometry(r,t,10,40),color,0,y,0)
 q.rotation.x=PI/2
 return q
}

function glass(o,id){
 const bottle=id===4,lemon=id===8
 const shell=new T.MeshStandardMaterial({color:bottle?'#258c56':'#e4fbff',roughness:.13,
  metalness:.08,transparent:true,opacity:bottle?.57:.22,depthWrite:false,side:T.DoubleSide})
 const profile=bottle?[[0,-76],[26,-76],[31,-71],[31,51],[29,64],[15,87],[13,114],[16,116],[16,122],[11,122]]:
  [[0,-62],[31,-62],[34,-58],[40,62],[38,62],[32,-53],[0,-53]]
 mesh(o,new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x/1000,y/1000)),32),shell,0,0,0)
 const rim=bottle?'#57b47b':'#c7e3e9'
 ring(o,bottle?.014:.039,.0017,bottle?.122:.062,rim)
 ring(o,.03,.0026,bottle?-.072:-.057,rim)
 if(bottle){
  cyl(o,.0315,.0315,.051,0,-.009,0,'#e7e3c6',32)
  for(const y of [-.031,.014])ring(o,.031,.0014,y,'#1f7759')
  for(const s of [-1,1])ell(o,.016,.018,.004,0,-.009,s*.031,'#237959')
  mesh(o,new T.CylinderGeometry(.0148,.015,.018,24,1,true),'#eda14d',0,.102,0)
 }
 batch(o)
 const clear=new T.MeshStandardMaterial({color:lemon?'#ffbf29':bottle?'#127656':'#7dd5ec',emissive:lemon?'#ad6902':'#001219',
  roughness:.17,transparent:!lemon,opacity:lemon?1:.67,depthWrite:lemon})
 const {surface,level}=bottle?liquid(o,-.071,.056,.029,.029,clear):liquid(o,-.052,.059,.031,.037,clear)
 if(lemon){
  lemonSlice(surface,-.004,.0002,0,.16).scale.setScalar(.82)
  for(let i=0;i<3;i++)ell(surface,.009,.002,.004,.022-.002*i,.005,.009*i-.01,'#5c973f').rotation.y=i*2
 }
 o.fill=(sips,amount,sway)=>{
  level((bottle?.95:.81)*(1-amount),sway)
 }
}

function lunch(o,id){
 const dish=group(o),spoon=group(o)
 cyl(dish,.09,.057,.053,0,0,0,'#e8efe8',32)
 ring(dish,.09,.003,.026,'#1c695e')
 ring(dish,.058,.003,-.026,'#e5ddc5')
 const base=id===2?'#f3b532':'#fff3db'
 ell(dish,.084,.021,.084,0,.021,0,base,24)
 const garnish={1:['#ffda71','#ffe694'],2:['#458942','#cf3717'],3:['#d19a60','#ebbc7c']}[id]
 for(let i=0;i<11;i++){
  const a=i*2.4,r=.019*Math.sqrt(i)
  const piece=ell(dish,id===2?.009:.015,.007,.013,
   Math.sin(a)*r,.043-r*.08,Math.cos(a)*r,garnish[i%2])
  piece.rotation.y=a
 }
 const steel=finish('polished','#bdc6c9')
 beam(spoon,[-.052,0,.026],[.122,0,-.061],.004,steel)
 ell(spoon,.029,.004,.018,.134,0,-.067,steel).rotation.y=.46
 const bite=ell(spoon,.019,.009,.014,.134,.008,-.067,base)
 batch(dish)
 return {dish,spoon,bite}
}

// Origin is the grasp, tip is the point that touches the lower lip.
export function refreshment(parent,id,herb=false){
 const o=id===7?coffeeCup(parent):group(parent)
 o.name='held-'+id
 if(id>=11)return {o,...packedLunch(o,id,herb)}
 if(id===6)return {o,...packedLunch(o,id,false,cafePlate)}
 if([1,2,3].includes(id))return {o,...lunch(o,id)}
 if(id===5||id===10)return {o,radius:id===5?.021:.029,tip:pastry(o,id===5)}
 if(id===7)o.scale.setScalar(.78)
 else if([0,4,8].includes(id))glass(o,id)
 else if(id===9)apple(o)
 const drink=[0,4,7,8].includes(id)
 const radius=({4:.031,7:.041,9:.04})[id]||.036
 const tip=drink?[0,id===4?.122:.062,id===4?-.012:-.038]:[0,.018,-.035]
 return {o,radius,tip,drink}
}
