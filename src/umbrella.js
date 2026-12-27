import {T,V,PI,sin,cos,max,min,scene,group,mat,cyl,ell,beam,mesh,batch,canvasMat} from './engine.js'
import {lightNewPart} from './street-lights.js'
import {canopy,sheltered} from './rain-kit.js'

const palettes=[null,['#142f49','#244b66','#f4bb70'],['#982f2f','#c44836','#ffe3a1'],['#2c675d','#528878','#f6efcb']]
const up=V(0,1,0),axis=V(),grip=V()
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}

// Each rib has a taut high point. The waterproof cloth dips between ribs,
// with a piping seam, a double running stitch and a woven wave at the hem.
function fabric(id){
 const [a,b,piping]=palettes[id]
 const paint=canvasMat(512,512,g=>{
  const h=g.createLinearGradient(0,0,512,0)
  for(const [t,col] of [[0,a],[.15,b],[.45,a],[.82,b],[1,a]])h.addColorStop(t,col)
  g.fillStyle=h;g.fillRect(0,0,512,512)
  for(let j=0;j<512;j+=3){
   g.fillStyle='rgba(255,230,200,.042)';g.fillRect(0,j,512,1)
   g.fillStyle='rgba(0,0,0,.077)';g.fillRect(j,0,1,512)
  }
  g.fillStyle=piping;g.fillRect(0,504,512,8);g.fillRect(0,449,512,2)
  g.lineWidth=2;g.strokeStyle=piping;g.globalAlpha=.6
  g.setLineDash([5,4])
  for(const x of [8,504]){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke()}
  g.setLineDash([])
  for(let x=-32;x<=544;x+=64)for(let r=10;r<33;r+=7){
   g.beginPath();g.arc(x,493,r,PI,PI*2);g.stroke()
  }
 },false)
 paint.roughness=.38
 const p=[],uv=[],indices=[],steps=8
 for(let k=0;k<8;k++){
  for(let j=0;j<=steps;j++)for(let i=0;i<=steps;i++){
   const v=j/steps,u=i/steps,angle=(k+u)*PI*.25
   const sag=4*u*(1-u),r=.607*v*(1-.067*v*sag)
   const n=p.length/3
   p.push(r*sin(angle),-.261*v**2-.022*v*sag,r*cos(angle))
   uv.push(u,1-v)
   if(j&&i)indices.push(n-steps-2,n-1,n,n-steps-2,n,n-steps-1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indices);geo.computeVertexNormals()
 return {geo,paint}
}

function build(parent,id,hero){
 const shaft=group(parent),top=group(shaft,0,.978,0)
 const metal=mat('#868983',.33,.67),gold=mat('#b38c4a',.33,.67),wood=mat('#663318',.37)
 const {geo,paint}=fabric(id)
 mesh(top,geo,paint,0,0,0,false)
 cyl(shaft,.006,.007,1.007,0,.508,0,metal)
 cyl(shaft,.009,.022,.045,0,.996,0,gold)
 cyl(shaft,.0185,.0185,.201,0,-.016,0,wood,16)
 for(const y of [-.103,.078])cyl(shaft,.019,.019,.007,0,y,0,gold,16)
 const path=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>V(0,-.11-.047*sin(PI*i/12),.047*(1-cos(PI*i/12)))))
 mesh(shaft,new T.TubeGeometry(path,16,.017,10,false),wood,0,0,0)
 ell(shaft,.017,.017,.017,0,-.109,.094,wood)
 if(hero){
  for(let k=0;k<8;k++){
   const a=k*PI*.25
   const at=v=>[sin(a)*.607*v,-.013-.261*v*v,cos(a)*.607*v]
   for(let j=0;j<5;j++)beam(top,at(j/5),at((j+1)/5),.0038,metal,6)
   beam(top,[0,-.283,0],at(.525),.004,metal,6)
   const [x,y,z]=at(1)
   ell(top,.007,.011,.007,x,y,z,gold,8)
  }
  cyl(top,.023,.016,.063,0,-.303,0,metal)
  batch(top)
 }
 batch(shaft)
 shaft.traverse(o=>{o.castShadow=false})
 return {shaft,top}
}

// Fit the thumb and the four pads to the handle's 37 mm diameter.
// Solve in character space, then attach to the actual wrist so the
// wooden handle cannot float during a sprint or the opening gesture.
const left=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,0,1),V(-1,0,0),V(0,-1,0)))
const orientation=new T.Quaternion(),parent=new T.Quaternion(),offset=V()
const curls=[[1.186,.625,.49],[.917,.989,.627],[.908,1.149,.748],[.818,1.116,.664],[.695,.92,.814]]
const pads=curls.flatMap((a,n)=>a.map((bend,j)=>['LFinger'+n+(j||''),bend]))
function carry(o,shaft,x,y,z,weight){
 const {root,bones:b}=o
 orientation.copy(shaft.quaternion).multiply(left)
 offset.set(.07259,.04269,.006).applyQuaternion(orientation)
 grip.set(x,y,z).sub(offset)
 o.reach(b.LUpperArm,b.LForearm,b.LHand,1,root.localToWorld(grip),weight,0,0,.492)
 b.LForearm.getWorldQuaternion(parent).invert()
 b.LHand.quaternion.slerp(parent.multiply(root.quaternion).multiply(orientation),weight)
 for(let i=0;i<pads.length;i++){
  const [name,bend]=pads[i],finger=b[name]
  if(!finger)continue
  const x=i?0:1.653,y=i===0?-.077:i===1?.14:i===2?.23:0
  finger.rotation.set(x,y,bend,i?'XYZ':'ZYX')
 }
 b.LHand.getWorldPosition(shaft.position)
 root.worldToLocal(shaft.position).add(offset)
}

// Templates live only as long as this town. Walkers in the same colour
// share fabric and handles, but the hinge and wrist move independently.
function move(kit,o,id,dt,age,weather,speed,hero){
 const active=!!id
 const s=kit
 s.progress=min(1,max(0,s.progress+(active?1.38:-2.03)*dt))
 const showing=s.progress>0
 s.visible=showing
 s.cover=ease((s.progress-.35)/.55)
 if(s.current)s.current.shaft.visible=false
 if(!showing)return
 if(active)s.id=id
 if(!s.models[s.id]){
  const prototype=s.library[s.id]
  if(!hero&&prototype){
   const shaft=prototype.clone()
   o.root.add(shaft)
   s.models[s.id]={shaft,top:shaft.children[0]}
  }else{
   const model=s.models[s.id]=build(o.root,s.id,hero)
   lightNewPart(model.shaft)
   if(!hero)s.library[s.id]=model.shaft
  }
 }
 const {shaft,top}=s.current=s.models[s.id]
 shaft.visible=true
 const rise=ease((s.progress-.03)/.82),stretch=ease((s.progress-.34)/.62)
 const wind=weather.gust||0
 const gait=min(1,speed*.24)
 s.phase+=(1.87+speed*2.37)*dt
 const rock=.019*gait*sin(s.phase)+.012*sin(age*1.89)
 const bend=wind*(.041+.055*sin(age*3.29))
 const x=.291+.109*(1-rise)+rock
 const z=.329+.068*(1-rise)+.034*gait
 const y=.818+.459*rise+.013*gait*cos(s.phase*2)+.008*sin(age*2.57)
 // Tilt away from the face while the ferrule and ribs unfold.
 shaft.quaternion.setFromUnitVectors(up,axis.set(.38-.565*rise+rock+bend,1,.31-.489*rise+.051*wind).normalize())
 top.scale.set(.082+.918*stretch,2.53-1.53*stretch,.082+.918*stretch)
 shaft.scale.setScalar(ease(s.progress/.196))
 carry(o,shaft,x,y,z,ease(s.progress/.276))
}

function holder(library=[]){return {library,models:[],cover:0,visible:false,progress:0,phase:0}}

import {inHospital,inPolice} from './civic-sites.js'
export function rainGear(w,weather,dt){
 const {c,home,auto,swimming,pose,grasp}=w
 const roof=scene.userData.roof?.image
 const deck=w.pastime?.type==='voyage'&&!w.pastime.boarding
 w.exposure=weather.rain>.015&&!inPolice(c.x,c.z)&&!inHospital(c.x,c.z)&&!w.lounge&&!home&&!c.driving&&(deck||!sheltered(roof,c.x,c.z))?weather.rain:0
 const using=pose==='drink'||pose==='eat'
 const hand=using?w.ate:c.hand
 const free=!swimming.active&&!c.riding&&!c.driving&&!auto?.busy&&!auto?.manual&&
   !w.pastime&&!w.station&&!w.recovery&&!w.access?.scan&&!grasp.pick&&!w.fitting&&
   (!pose||using||pose==='discard'||pose==='talk'&&w.conversation)&&(hand==null||hand===0||hand===4||hand===5||hand===7||hand===8||hand===9||hand===10)
 const id=free&&w.player.bones&&w.exposure>.16?canopy(c):0
 if(!id&&!w.umbrella?.visible)return false
 const s=w.umbrella??=holder()
 if(!free||!canopy(c))s.progress=0
 s.id=id||s.id
 s.opening=!!id
 return !!id||s.progress>dt*2.03
}

export function carryUmbrella(w,weather,dt,speed){
 const s=w.umbrella
 if(!s.visible&&!s.opening)return
 move(s,w.player,s.opening?s.id:0,dt,w.weather.climate.age,weather,speed,true)
 const mask=scene.userData.umbrella
 if(!s.visible){mask.w=0;return}
 s.current.top.getWorldPosition(axis)
 mask.set(axis.x,axis.y,axis.z,.59*s.cover)
}

export function pedestrianGear(w,o,weather,dt,speed){
 const talking=o.friend&&w.conversation?.i===o.i
 const free=o.q.bones&&(!o.pose||talking)&&o.jump==null&&!o.aboard&&
  (o.dir||o.commuting||o===w.companion||talking||o.friend&&o.i<3&&!o.task?.root.visible)&&
  !(o.friend&&w.pastime?.i===o.i)&&!(o===w.companion&&w.station)
 const id=free&&weather.rain>.41&&!sheltered(scene.userData.roof?.image,o.x,o.z)?1+o.i%3:0
 if(!id&&!o.umbrella?.visible)return
 const s=o.umbrella??=holder(w.canopies??=[])
 if(!free)s.progress=0
 move(s,o.q,id,dt,w.weather.climate.age+o.i,weather,speed,false)
}
