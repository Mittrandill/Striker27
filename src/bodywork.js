import {T,group,scene,canvasMat} from './engine.js'
import {cars} from './car-specs.js'

const {min,max,abs,sin,cos}=Math

// Identify connected skins in the indexed model. This keeps the two
// frameless windows, handles and inner door cards on their own hinges.
function movingVertices(body,geo,paint){
 const a=geo.attributes.position,idx=geo.index.array,s=body.scale.x
 const parent=Uint32Array.from({length:a.count},(_,i)=>i)
 function root(i){
  while(parent[i]!==i)i=parent[i]=parent[parent[i]]
  return i
 }
 for(let i=0;i<idx.length;i+=3){
  const u=root(idx[i])
  parent[root(idx[i+1])]=u
  parent[root(idx[i+2])]=u
 }
 const panel=new Uint8Array(a.count),fixed=new Uint8Array(a.count),wheel=new Uint8Array(a.count)
 for(let i=0;i<a.count;i++){
  const x=a.getX(i)*s,y=a.getY(i)*s+body.position.y,z=a.getZ(i)*s,r=root(i)
  if(x<.241||x>.465||y<.721||y>1.099||z<-.572||z>-.155)wheel[r]=2
  else if(!wheel[r])wheel[r]=1
  if(paint&&x>1.25&&x<1.72&&y>.93&&abs(z)<.29)panel[r]=1
  if(x<-.56||x>.94||y<.26||y>1.335||abs(z)<.58)fixed[r]=1
  if(!panel[r]&&abs(z)>.695&&y<1.07)panel[r]=z<0?4:5
 }
 for(let i=0;i<a.count;i++){
  const r=root(i)
  panel[i]=wheel[r]===1?6:panel[r]===1?1:fixed[r]?0:panel[r]
 }
 return panel
}

// Only the index lists change. Keep vertex attributes shared with parked
// cars and traffic without modifying their original geometry or materials.
function subset(geo,indices){
 const g=new T.BufferGeometry()
 for(const [name,a] of Object.entries(geo.attributes))g.setAttribute(name,a)
 g.setIndex(indices)
 return g
}
export function splitPanels(local,body,car){
 const coupe=car===cars.m4,compact=car.length<4
 const [hinge,edge,span]=car.door,[mx,my,mz]=car.mirror
 const [cx,cy,cz,tilt,radius]=car.wheel
 const horizontal=cos(tilt),vertical=sin(tilt)
 const pivot=group(local,compact?-1.03:-1.79,compact?.86:1.04,0)
 const hood=group(local,compact?.74:.9,compact?.85:1,0)
 const mirrors=[-1,1].map(s=>group(local,mx,my,s*mz))
 const doors=[-1,1].map(s=>group(local,hinge,.71,s*edge))
 doors[0].name='leftDoor';doors[1].name='rightDoor'
 hood.name='hood'
 mirrors[0].name='leftMirror';mirrors[1].name='rightMirror'
 const mounts=[pivot,hood,...mirrors,...doors].map(q=>group(q,-q.position.x,-q.position.y,-q.position.z))
 const column=group(local,cx,cy,cz)
 column.rotation.z=-tilt
 const steering=group(column),reset=group(steering)
 steering.name='steeringWheel'
 reset.rotation.z=tilt
 mounts.push(group(reset,-cx,-cy,-cz))
 mirrors.forEach((mirror,i)=>mounts[i+4].add(mirror))
 const panels=mounts.map(q=>{
  const g=group(q)
  g.position.copy(body.position);g.scale.copy(body.scale)
  return g
 })
 for(const part of body.children){
  if(!part.isMesh)continue
  const geo=part.geometry,idx=geo.index.array,a=geo.attributes.position
  const moving=coupe?movingVertices(body,geo,part.userData.paintwork):null
  // Keep the coupe's hub and spokes. Replace the polygonal grip only,
  // measuring perpendicular to the tilted column in local metres.
  const outer=i=>{
   const dy=(a.getY(i)*body.scale.x+body.position.y-cy)*horizontal+(a.getX(i)*body.scale.x-cx)*vertical
   const dz=a.getZ(i)*body.scale.x-cz
   return dy*dy+dz*dz>(radius-.024)**2
  }
  const fixed=[],groups=panels.map(()=>[])
  for(let i=0;i<idx.length;i+=3){
   const u=idx[i],v=idx[i+1],w=idx[i+2],s=body.scale.x/3
   const x=(a.getX(u)+a.getX(v)+a.getX(w))*s
   const y=body.position.y+(a.getY(u)+a.getY(v)+a.getY(w))*s
   const side=(a.getZ(u)+a.getZ(v)+a.getZ(w))*s,z=abs(side)
   if(!coupe){
    // Replace the baked low-poly ring, leaving the fixed stalk and fascia.
    const m=part.material.name
    if(m.startsWith('Wiper_'))continue
    if(car===cars.mini&&(m.startsWith('WoodFine')||m==='Alu_int'&&x<.515&&side>.13&&y>.647))continue
    if(car===cars.fiat&&m==='Volante')continue
    if(car===cars.w212&&m.startsWith('mat_')&&x>.3&&x<.552&&Math.abs(side-cz)<.205&&y>.65&&y<.985)continue
    const mirror=abs(x-mx)<.143&&abs(y-my)<.09&&z>mz-.065&&m!=='glass'
    const door=x>hinge-span&&x<hinge&&z>edge-.115&&y>.26&&y<(compact?1.23:1.34)
    const bonnet=x>hood.position.x&&z<edge*.73&&y>(compact?.7:.865)&&m==='paint'
    const boot=x<pivot.position.x&&z<edge*.71&&y>(compact?.4:.65)&&m!=='glass'
    const dest=mirror?groups[side<0?2:3]:door?groups[side<0?4:5]:bonnet?groups[1]:boot?groups[0]:fixed
    dest.push(u,v,w)
    continue
   }
   if(moving[u]===6&&outer(u)&&outer(v)&&outer(w))continue
   const wing=x< -1.89&&y>1.069&&z<.74
   const hatch=x< -1.78&&z<.607&&y>.655&&(x< -2.16||y>1.015)&&part.material.name!=='glass'
   const mirror=x>.35&&x<.75&&z>.805&&y>.935&&y<1.11
   const dest=wing||hatch?groups[0]:mirror?groups[side<0?2:3]:moving[u]?groups[moving[u]]:fixed
   dest.push(u,v,w)
  }
  if(fixed.length===idx.length)continue
  groups.forEach((indices,i)=>{
   if(!indices.length)return
   const piece=new T.Mesh(subset(geo,indices),part.material)
   piece.castShadow=part.castShadow;piece.receiveShadow=true
   panels[i].add(piece)
  })
  if(fixed.length)part.geometry=subset(geo,fixed)
  else part.visible=false
 }
 return {pivot,lid:mounts[0],hood,mirrors,doors,steering}
}

function breakaway(local,q,s){
 const mount=q.parent,home=q.position.clone(),velocity=new T.Vector3()
 let broken=null,time=0
 return (h,dt)=>{
  const hp=s<0?h.leftMirror:h.rightMirror
  const off=hp<=0
  if(!off){
   if(broken){
    mount.add(q);q.position.copy(home);q.visible=true
    q.rotation.set(0,0,0)
   }
   q.rotation.x=s*(100-hp)*.007
  }else if(broken===false){
   // Inherit the car's orientation only at separation. A detached mirror
   // should stay on the ground when the car is pushed away or towed.
   scene.attach(q)
   velocity.set(.64,1.06,s*1.23).applyQuaternion(local.getWorldQuaternion(new T.Quaternion()))
   time=0
  }else if(broken===null)q.visible=false
  broken=off
  if(!off||!q.visible)return
  time+=dt
  if(time>9){q.visible=false;return}
  if(time>2)return
  velocity.y-=9.81*dt
  q.position.addScaledVector(velocity,dt)
  if(q.position.y<.078){
   q.position.y=.078
   velocity.y=abs(velocity.y)>.55?-velocity.y*.32:0
   velocity.x*=.65;velocity.z*=.65
  }
  if(velocity.y){
   q.rotateX(s*dt*7);q.rotateZ(dt*4)
  }
 }
}

function smoke(local,length){
 const fog=canvasMat(128,128,q=>{
  for(let i=0;i<46;i++){
   const r=19+9*cos(i*2.7),x=64+32*sin(i*3.4)*cos(i),y=64+33*cos(i*.77)
   const g=q.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#ffffff80');g.addColorStop(1,'#ffffff00')
   q.fillStyle=g;q.fillRect(x-r,y-r,r*2,r*2)
  }
 },true,true)
 const plumes=Array.from({length:12},(_,i)=>{
  const o=new T.Sprite(new T.SpriteMaterial({map:fog.map,transparent:true,depthWrite:false}))
  o.name='engineSmoke'
  o.material.color.set(i%3?'#aeb4ba':'#414448')
  local.add(o);return o
 })
 let parked=0
 return (h,heat,speed,age,dt,driving,inside)=>{
  parked=driving?0:parked+dt
  const strength=min(1,max((heat-.45)*1.9,(58-h.cooling)/60,(52-h.engine)/52,0))*max(0,1-parked/55)
  for(let i=0;i<plumes.length;i++){
   const o=plumes[i]
   o.visible=strength>.01
   if(!o.visible)continue
   const t=(age*.54+i/plumes.length)%1
   o.position.set(length*.405-t*(.49+speed*.14)+.11*sin(i+4*t),.93+t*(2.03+.24*sin(i)),.19*sin(i*4)+.39*t*cos(i+3*t))
   o.scale.setScalar(.49+1.72*t)
   o.material.rotation=2*i+t*(i%2?1:-1)
   o.material.opacity=strength*min(1,t*9)*(1-t*t)*(inside?.27:.72)
  }
 }
}

export function damageEffects(model,panels){
 const {local,plate}=model.userData
 const {hood,mirrors}=panels
 const detach=mirrors.map((q,i)=>breakaway(local,q,i?1:-1))
 const emit=smoke(local,model.userData.length)
 let age=0,previous=0,velocity=0,angle=0
 return (p,d,dt,driving,inside)=>{
  const h=p.health,crush=1-h.front/100,speed=abs(d.speed)
  const loose=max(0,(crush-.18)/.82)
  age+=dt
  if(age>dt&&crush>previous)velocity+=5*(crush-previous)
  previous=crush
  const flutter=min(1,speed*.08)+(driving&&h.engine>0?.13:0)
  const rest=loose*(.145+flutter*(.048+.063*sin(age*19)+.026*sin(age*33)))
  // Damped hinge, with a hard stop at the latch and limited upward travel.
  if(!loose)angle=velocity=0
  else for(let t=min(.1,dt);t>0;t-=1/120){
   const step=min(t,1/120)
   velocity+=((rest-angle)*280-velocity*6.2)*step
   angle=max(0,min(.43,angle+velocity*step))
  }
  hood.rotation.z=angle
  hood.rotation.x=loose*.028
  if(plate){
   plate.rotation.x=loose*.28
   plate.rotation.z=-loose*.33
   plate.position.y=(model.name==='m4'?.439:.455)-loose*.09
   plate.position.x=(model.name==='m4'?2.415:2.424)-.105*crush
  }
  for(const step of detach)step(h,dt)
  emit(h,p.heat,speed,age,dt,driving,inside)
 }
}
