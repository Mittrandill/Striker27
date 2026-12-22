import {T,group,box,ell,cyl,beam,blob,flat,mat,label,poster,tex,glow,batch,PI,tau,sin,cos,random} from './engine.js'
import {catalog,colors} from './data.js'
import {rug,worktop,breakfastBar,ironCot,compactKitchen} from './interior-details.js'
const metal='#26292b',wood='#95603d',white='#efe7d7',gold='#b48d4f'
export {palm as plant} from './foliage.js'
import {palm as plant} from './foliage.js'
import {finish} from './engine.js'
// Truncate an icosahedron into twelve dark pentagons and twenty light panels.
// Each ring is projected back to the sphere with a recessed seam at the rim.
export function ball(p,x,y,z,r=.121){
 const q=group(p,x,y,z)
 const ico=new T.IcosahedronGeometry(1,0),vertices=[],links=[],faces=[]
 const coords=ico.attributes.position
 for(let j=0;j<coords.count;j++){
  const v=new T.Vector3().fromBufferAttribute(coords,j)
  let id=vertices.findIndex(o=>o.distanceToSquared(v)<.00001)
  if(id<0){id=vertices.push(v)-1;links.push(new Set())}
  if(j%3===0)faces.push([])
  faces.at(-1).push(id)
 }
 ico.dispose()
 const pos=[],color=[],indices=[],uv=[]
 function panel(rim,c){
  const center=rim.reduce((v,u)=>v.add(u),new T.Vector3()).normalize()
  const first=pos.length/3,count=rim.length
  for(const [j,t] of [0,.54,.91,.976,1].entries()){
   for(let k=0;k<count;k++){
    const v=center.clone().lerp(rim[k],t).normalize()
    v.multiplyScalar(r*(j===4?.976:j===3?.993:1))
    pos.push(v.x,v.y,v.z)
    uv.push(.5+.5*t*cos(k*tau/count),.5+.5*t*sin(k*tau/count))
    const shade=j===4?.093:j===3?.66:1
    color.push(c.r*shade,c.g*shade,c.b*shade)
    if(j){
     const a=first+j*count+k,b=first+j*count+(k+1)%count
     indices.push(a-count,a,b,b,b-count,a-count)
    }
   }
  }
 }
 function point(a,b){return vertices[a].clone().lerp(vertices[b],1/3).normalize()}
 for(const tri of faces){
  const rim=[]
  tri.forEach((a,i)=>{
    const b=tri[(i+1)%3];links[a].add(b);links[b].add(a)
    rim.push(point(a,b),point(b,a))
  })
  panel(rim,new T.Color('#f9f6ed'))
 }
 links.forEach((edges,a)=>{
   const normal=vertices[a],u=normal.clone().cross(new T.Vector3(0,1,0)).normalize(),v=normal.clone().cross(u)
   const angle=b=>Math.atan2(v.dot(b),u.dot(b))
   panel([...edges].map(b=>point(a,b)).sort((a,b)=>angle(a)-angle(b)),new T.Color('#14233a'))
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(color,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const skin=finish('leather','#ffffff',.34,.34).clone()
 skin.vertexColors=true;skin.roughness=.49
 const ball=new T.Mesh(geo,skin)
 ball.castShadow=true;ball.receiveShadow=true;q.add(ball)
 return q
}
export function furniture(p,row,c,editing=false){
 const [id,x,z,rot,col]=row,[,w,d]=catalog[id],cc=colors[col],q=group(p,x,0,z)
 q.rotation.y=rot*PI*.5
 if(id!=='carpet')blob(q,0,.025,0,w*1.76,d*1.72,.65)
 function B(w,h,d,x,y,z,color,r=.02){
  let material=color
  if(color===metal)material=finish('bronze','#554f48')
  else if(color===gold)material=finish('bronze','#e6b872')
  else if(color===wood)material=finish('walnut')
  else if(id==='sofa'||id==='bed'||id==='carpet')material=finish('canvas',color,id==='carpet'?6:3,id==='carpet'?4:2)
  else if(id==='chair')material=finish('leather',color,2,2)
  else if(id==='desk'||id==='table'||id==='book'||id==='case')material=finish('walnut',color)
  else if(id==='fridge'||id==='island'||id==='kitchen'||id==='coffee')material=finish('enamel',color)
  return box(q,w,h,d,x,y,z,material,r)
 }
 function legs(a,b,h){for(const i of [-1,1])for(const j of [-1,1])cyl(q,.029,.021,h,i*a,h/2,j*b,metal)}
 switch(id){
 case 'cot':ironCot(q,cc);break
 case 'pantry':compactKitchen(q,cc);break
 case 'carpet':rug(q,w,d,cc);break
 case 'chair':case 'sofa':{
  const n=id==='sofa'?3:1
  legs(w*.41,.36,.18)
  B(w,.23,.99,0,.26,0,cc,.07)
  for(let i of [-1,1]){
    B(.19,.44,1,i*(w*.5-.095),.46,0,cc,.066)
    B(.37,.36,.17,i*(w*.5-.35),.62,-.12,i===1?'#c6804a':white,.074).rotation.z=-i*.3
  }
  for(let i=0;i<n;i++){
    const k=(w-.39)/n,b=(i-(n-1)*.5)*k
    B(k,.21,.81,b,.416,.088,cc,.069)
    B(k,.58,.29,b,.639,-.344,cc,.11).rotation.x=-.18
    B(k-.036,.014,.028,b,.846,-.504,cc,.007)
    for(const side of [-1,1])B(.012,.39,.014,b+side*(k*.5-.094),.627,-.496,cc,.004).rotation.x=-.18
  }
  if(n===3){
   // Contrasting weave on the throw folded over the back of the sofa.
   const cloth=finish('canvas','#9f5942',2,2)
   box(q,.512,.441,.026,.69,.695,-.501,cloth,.012).rotation.x=-.18
   box(q,.512,.039,.244,.69,.929,-.387,cloth,.014)
   for(let i=-2;i<=2;i++)box(q,.488,.01,.013,.69,.533+i*.025,-.49+i*.0045,'#efc989')
   for(let j=0;j<19;j++)box(q,.011,.043,.016,.69+(j-9)*.026,.456,-.475,'#ddc4a1')
  }
  break}
 case 'table':case 'desk':{
  const h=id==='table'?.4:.76
  legs(w*.44,d*.39,h);B(w,.082,d,0,h,0,cc)
  if(id==='desk'){
   B(.63,.035,.43,0,h+.057,0,metal)
   B(.63,.42,.027,0,h+.255,-.2,metal).rotation.x=-.18
   B(.57,.353,.03,0,h+.26,-.19,'#689ca9').rotation.x=-.18
  }else{B(.32,.043,.22,.17,h+.065,0,white);B(.31,.03,.21,.16,h+.1,0,'#283841').rotation.y=.2}
  cyl(q,.051,.047,.123,-.34,h+.102,.12,white)
  break}
 case 'kitchen':case 'island':case 'tv':case 'coffee':case 'console':{
  const height=id==='tv'||id==='console'?.47:.93
  B(w-.05,height-.1,d-.08,0,height/2,0,cc)
  if(id==='kitchen'||id==='island'){
   box(q,w,.072,d,0,height,0,finish('limewash','#f6ebda',1.42,.452),.016)
   box(q,w-.123,.077,d-.127,0,.038,0,finish('walnut','#a88368'))
  }else B(w,.072,d,0,height,0,id==='tv'?cc:'#e4d6c4')
  const count=Math.round(w/.54)
  for(let j=0;j<count;j++){
   const x=(j-(count-1)*.5)*(w-.06)/count
   B((w-.09)/count-.012,height-.15,.027,x,height*.5,d*.5-.032,cc,.004)
   B(.118,.013,.026,x,height-.18,d*.5,gold,0)
  }
  if(id==='tv'){
   B(1.89,1.08,.064,0,1.158,0,'#0e1017')
   poster(q,1.84,1.014,0,1.16,.034,c.place==='home'?tex('court',1,1,true,0xb4b4b4):finish('polished','#152127'))
   for(const i of [-1,1])B(.034,.17,.1,i*.51,.56,0,metal)
  }
  if(id==='console')B(.46,.085,.3,0,.55,0,'#f6f6fa')
  if(id==='kitchen')worktop(q,w,d,cc,c.lamps)
  if(id==='coffee'){B(.32,.36,.3,0,1.14,0,metal);B(.33,.08,.35,0,1.25,.04,'#857864')}
  if(id==='island')breakfastBar(q,c.lamps,editing)
  break}
 case 'fridge':B(.82,1.96,.73,0,.98,0,cc,.06)
  B(.8,1.26,.079,0,1.296,.371,cc);B(.8,.56,.077,0,.35,.37,cc)
  B(.039,.68,.06,-.29,1.32,.421,gold);break
 case 'plant':case 'cactus':plant(q,0,0,id==='plant'?1:.61);break
 case 'bed':
  B(2.07,.32,2.39,0,.22,0,wood,.06);B(2.12,1.1,.162,0,.56,-1.16,cc,.06)
  B(2.04,.29,2.24,0,.5,.05,white,.086);B(2.12,.19,1.71,0,.623,.39,cc,.08)
  B(2.12,.075,.46,0,.72,.85,'#bfa082')
  for(let j=-10;j<=10;j++)B(.055,.024,.472,j*.095,.75,.85,'#c3a78b',.011)
  for(const s of [-1,1])B(.66,.19,.46,s*.43,.83,-.46,'#e4c294',.097).rotation.x=.44
  for(const s of [-1,1])B(.87,.204,.54,s*.49,.72,-.773,white,.1).rotation.x=.13
  break
 case 'book':case 'case':
  B(w,2,.05,0,1,-d/2,cc,0)
  for(const s of [-1,1])B(.063,2,d,s*(w/2-.03),1,0,cc,0)
  for(let j=0;j<=4;j++){
   B(w,.054,d,0,.05+j*.48,0,cc,0)
   if(j===4)continue
   if(id==='book')for(let k=0;k<12;k++){
    const h=.235+random(k*8+j)*.16
    B(.084,h,.28,-.55+k*.097,.08+j*.48+h*.5,0,colors[(k+j)%6],0)
   }else if(j<c.trophies){
    cyl(q,.17,.049,.243,0,.34+j*.48,0,gold)
    cyl(q,.04,.086,.16,0,.155+j*.48,0,gold)
   }
  }break
 case 'light':
  cyl(q,.2,.22,.05,0,.03,0,metal);cyl(q,.017,.017,1.59,0,.813,0,gold)
  cyl(q,.16,.25,.32,0,1.49,0,c.lamps?flat('#ffdda2'):cc)
  if(c.lamps)glow(q,0,1.47,0,1.6,1.54,'#ffb760')
  break
 case 'ball':B(.39,.51,.39,0,.255,0,cc);ball(q,0,.68,0,.168);break
 case 'weights':
  legs(.34,.196,.43);B(1,.14,.47,0,.48,0,cc,.06)
  for(const s of [-1,1]){
   B(.04,1.1,.05,s*.47,.55,-.32,metal)
   for(let j=0;j<3;j++)cyl(q,.205,.205,.064,s*(.565+.068*j),1.112,-.32,metal,20).rotation.z=PI/2
  }
  cyl(q,.021,.021,1.58,0,1.113,-.32,'#9fa1a2').rotation.z=PI/2;break
 case 'bike':
  for(const s of [-1,1])B(.75,.077,.124,0,.055,s*.52,metal)
  beam(q,[0,.08,.52],[0,1.21,-.44],.057,cc)
  beam(q,[0,.1,-.52],[0,.91,.27],.048,metal)
  B(.28,.1,.34,0,.925,.26,metal);B(.57,.047,.08,0,1.23,-.44,metal)
  cyl(q,.277,.277,.093,0,.353,-.22,metal,24).rotation.z=PI/2;break
 }
 batch(q);return q
}
