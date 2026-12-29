import {dropLantern} from './lamp-fittings.js'
import {reflectingWall} from './facade-light.js'
import {fixedLamp} from './street-lights.js'
import {T,scene,PI,sin,cos,box,cyl,floor,label,mesh,group,glow,flat,batch,finish,quality} from './engine.js'
import {tree,shrub} from './foliage.js'
import {district} from './lots.js'

const stone='#ebd9b4',bronze='#334c46',ochre='#b98d52',charcoal='#354040'

// The load-bearing piers, barrel vault, stone surround and paving leave
// a continuous, level opening from the fountain to the north crossing.
export function passage(t,q,body){
 const radius=1.41,spring=2.36
 fixedLamp(scene,0,2.859,-35,4.28,5.3,{clip:[-1.68,1.68,-40.6,-29.4]})
 cyl(q,.021,.021,.49,0,3.515,0,bronze)
 dropLantern(q,0,2.927,0,1.24)
 const profile=new T.Shape()
 profile.moveTo(-radius,spring)
 profile.absarc(0,spring,radius,PI,0,true)
 profile.lineTo(radius,4.48);profile.lineTo(-radius,4.48);profile.closePath()
 const vault=new T.ExtrudeGeometry(profile,{depth:4.29,bevelEnabled:false,curveSegments:18})
 mesh(q,vault,body,0,0,-2.145)
 for(const s of [-1,1]){
  t.world.wall(s*2.027,-35,1.35,5.58)
  reflectingWall(scene,s*2.027,-35,1.35,5.58,7.58,'#c58257')
  box(q,.735,4.5,4.29,s*1.7775,2.24,0,body)
  for(const [y,w,h] of [[.14,5.58,.28],[.39,5.18,.3],[.81,4.79,.58],[2.315,4.68,.146]]){
   const width=w/2-1.357
   box(q,width,h,w,s*(1.357+width/2),y,0,stone)
  }
  for(let i=-8;i<=8;i++){
   const a=i*PI/17,r=1.56
   box(q,.287,i?.323:.445,.257,r*sin(a),spring+r*cos(a),s*2.196,i?stone:ochre).rotation.z=-a
  }
  for(const j of [-1,1]){
   box(q,.289,1.145,.191,j*1.562,1.668,s*2.187,stone)
   const x=j*1.937,z=s*2.38
   fixedLamp(scene,x,2.597,z-35+.184*s,3.35,4.49,{cone:.46})
   box(q,.238,.063,.498,x,2.86,z,bronze)
   cyl(q,.098,.157,.435,x,2.62,z+.113*s,flat('#ffe6a0',1.83),6)
   cyl(q,.173,.069,.099,x,2.384,z+.113*s,bronze,6)
   glow(q,x,2.531,z+.184*s,1.057,1.285,'#ffb75b',.54)
  }
 }
 floor(q,2.7,15.606,0,-.009,-4.29,finish('setts','#eeddbd',1,5.78))
 for(const side of [-1,1])for(const k of [1.25,1.15])
  box(q,.057,.008,15.6,k*side,-.003,-4.29,bronze)
}

// The outer streets have room for planting at the bends and in the spaces
// between front gates. Keep the narrow stretches free for pedestrians.
const islands=[
 [-46.818,-50.417,'olive'],[-32.28,-53.78,'plane'],[-23.39,-55.17,'olive'],
 [11.64,-55.37,'plane'],[23.43,-56.14,'olive'],[34.49,-54.24,'plane'],[44.84,-51.71,'lemon'],
 [-47.96,-48.56,'cypress'],[48,-49,'cypress'],[-49.06,-19.14,'olive'],[49.08,-19.14,'olive'],
 [-49.42,.312,'plane'],[49.82,-2.34,'plane'],[-38.44,1.84,'lemon'],[39.22,1.84,'lemon'],
 [-3.78,-41.507,'cypress'],[3.78,-41.507,'cypress'],[-3.78,-45.091,'plane'],[3.78,-45.091,'plane'],
 [-26.74,-12.386,'lemon'],[26.74,-12.386,'olive'],[-32.24,-12.386,'olive'],[32.24,-12.386,'plane']
]
function island(t,x,z,kind,i){
 const p=group(t.root,x,0,z)
 const r=kind==='cypress'?.614:.832
 const trunk=tree(p,0,0,.86+.047*(i%5),kind)
 trunk.rotation.y=i*2.39
 cyl(p,r,r+.05,.282,0,.11,0,stone,16)
 cyl(p,r-.077,r-.077,.036,0,.26,0,'#63422c',16)
 cyl(p,r+.052,r+.026,.068,0,.245,0,i%3===2?'#ba7248':'#f5dfba',16)
 const blooms=group(p)
 blooms.userData.near=22
 for(let k=0;k<6;k++){
  const a=k*PI/3
  shrub(blooms,.67*r*sin(a),.28,.67*r*cos(a),.39,.39,quality?35:19,i*38+k,true)
 }
 batch(p)
 t.world.wall(x,z,.61,.61)
 t.world.wall(x,z,r*1.76,r*1.76,false)
 t.blocks.push({q:p,x,z,range:quality?53:43})
}
function lamp(t,x,z,name,angle){
 const p=group(t.root,x,0,z)
 p.rotation.y=angle
 cyl(p,.066,.094,3.346,0,1.67,0,bronze,8)
 cyl(p,.116,.157,.416,0,.207,0,charcoal,8)
 cyl(p,.212,.128,.408,0,3.343,0,flat('#fff4ca',1.46),6)
 cyl(p,.038,.315,.218,0,3.65,0,bronze,6)
 for(const y of [.42,2.28,3.15])cyl(p,.128,.132,.04,0,y,0,ochre,8)
 glow(p,0,3.315,0,1.96,2.43,'#ffbf77',.4)
 if(name){
  box(p,1.941,.377,.102,0,2.608,0,ochre)
  for(const side of [1,-1]){
   const text=Array.isArray(name)?name[side>0?0:1]:name
   label(p,text,1.891,.333,0,2.61,.066*side,bronze,'#fff7d5',side>0?0:PI)
  }
 }
 batch(p)
 t.world.wall(x,z,.22,.22)
 t.blocks.push({q:p,x,z,range:45})
}
export function avenues(t){
 // Continuous ground cover extends through the space beside and behind each home.
 const grass=finish('lawn','#e5ecbf',3,3)
 for(const {x,z,depth,frontage,angle} of district){
  const verge=floor(t.root,frontage-.23,depth-.149,x,-.02,z,grass)
  verge.rotation.set(-PI/2,angle,0,'YXZ')
 }
 for(const [i,[x,z,kind]] of islands.entries())island(t,x,z,kind,i)
 for(const side of [-1,1]){
  lamp(t,side*2.06,-43.24,side>0?['↑  PINE YOLU','↑  ATLAS MEYDANI']:['↓  MEYDAN','↓  PINE YOLU'],0)
  lamp(t,side*47.92,-23.91,side>0?'JASMINE SOKAK':'LAUREL SOKAK',-side*PI/2)
  lamp(t,side*36.48,-12.14,'',0)
  lamp(t,side*14.11,-56.57,'',0)
  lamp(t,side*37.68,-52.67,'',0)
 }
}
