import {jumpDuration} from './stride.js'
import {T,group,box,ell,cyl,beam,blob,batch,finish,PI,hypot,cos,sin,random,min,max,arc} from './engine.js'

function tabby(t){
 const p=group(t.root,-5.64,0,-16.28)
 p.userData.moving=true
 const coat='#d78642',bib='#f7dfbd',stripe='#925027'
 const tail=group(p,0,.256,-.224)
 beam(tail,[0,0,0],[0,.259,-.086],.024,coat)
 beam(tail,[0,.255,-.085],[.075,.331,-.096],.021,bib)
 ell(p,.097,.122,.252,0,.212,0,coat)
 ell(p,.085,.114,.108,0,.236,.14,bib)
 for(let j=-2;j<=2;j++)ell(p,.091,.091,.021,0,.252,j*.061,stripe,7)
 const head=group(p,0,.352,.197)
 ell(head,.106,.095,.101,0,0,0,coat)
 ell(head,.065,.049,.043,0,-.026,.073,bib)
 ell(head,.015,.011,.013,0,-.004,.115,stripe)
 for(const s of [-1,1]){
  cyl(head,.003,.046,.106,.065*s,.082,-.017,coat,4).rotation.z=-s*.245
  ell(head,.012,.015,.01,.042*s,.018,.092,'#142211')
  for(const d of [-1,1]){
   cyl(p,.038,.028,.162,.051*s,.107,.142*d,coat,7)
   ell(p,.031,.028,.049,.051*s,.029,.149*d,bib,7)
  }
 }
 blob(p,0,.015,0,.59,.928,.77);batch(p,true)
 t.world.hotSpot(-5.64,-16.28,'cat','Tarçın’ı sev',1.83)
 return (time,c)=>{
  const dist=hypot(c.x+5.64,c.z+16.28)
  p.visible=dist<24
  const pet=time<t.greet
  head.rotation.y=dist<3?Math.atan2(c.x+5.64,c.z+16.28):sin(time*.82)*.5
  head.rotation.x=pet?-.35+.24*sin(7*time):dist<3?-.29:.04
  tail.rotation.z=(pet?.79:.44)*sin(time*(pet?6:1.94))
 }
}
function dove(t,j){
 const p=group(t.root),tone=['#857977','#565c60','#ede6d8','#6a7686'][j%4]
 p.userData.moving=true
 ell(p,.081,.081,.148,0,.111,0,tone,7)
 ell(p,.051,.066,.063,0,.192,.102,'#474e51',7)
 ell(p,.021,.013,.034,0,.196,.161,'#e6a157',6)
 box(p,.09,.021,.142,0,.111,-.139,tone).rotation.x=-.24
 const wings=[-1,1].map(s=>{
  const w=group(p,s*.044,.133,-.043)
  ell(w,.133,.018,.079,.115*s,0,0,tone,6)
  ell(w,.103,.016,.051,.268*s,0,-.043,'#404b50',6)
  return w
 })
 batch(p,true)
 const a=j*2.398,hx=4.45*cos(a),hz=-20.6+4.45*sin(a)
 let air=0
 return (clock,dt,c)=>{
  const x=hx+.446*sin(clock*.51+a),z=hz+.502*cos(clock*.74+j*13)
  if(hypot(c.x-x,c.z-z)<1.8)air=1
  else air=max(0,air-dt*.38)
  const lift=min(1,air*3)
  p.position.x+=(x+cos(a)*4*lift-p.position.x)*min(1,dt*3.2)
  p.position.z+=(z+sin(a)*4*lift-p.position.z)*min(1,dt*3.2)
  p.position.y+=(lift*2.226-p.position.y)*min(1,dt*4.2)
  p.rotation.y=air>0?Math.atan2(hx-p.position.x,hz-p.position.z)+(air>.713?PI:0):a+.52*sin(clock*.7)
  p.rotation.x=air>0?-.097:.46*max(0,sin(clock*3+j))
  for(let i=0;i<2;i++)wings[i].rotation.z=(i?1:-1)*(air>0?.92*sin(clock*22+j):0)
  for(const w of wings)w.scale.x=air>0?1:.117
  p.visible=hypot(c.x-x,c.z-z)<25
  if(clock===0)p.position.set(x,0,z)
 }
}
// The coordinates mark walkable bends. The third value is a pause for browsing or a conversation.
const daily=[
 [[-4,-24],[-8,-24],[-10,-20],[-10,-15],[-13.49,-15.9,4],[-9.6,-15],[-8.9,-24],[-4,-25.89]],
 [[4,-18],[9,-16],[14.45,-15.85,4],[16,-14],[17,-20],[13,-22],[6,-23],[4,-22]],
 [[-14,-31],[-14,-29],[-10,-29],[-8,-26],[-8,-15],[-10,-10],[-11.4,1.54],[-9.36,1.42],[-9.73,-11],[-6,-15],[-6,-28]],
 [[10,-9.94],[10.05,2.71],[8.82,3.4],[9.34,-2],[9.68,-12],[7,-16],[6,-24],[5,-15],[8,-12]],
 [[-19,-22.31],[-13,-22.31],[-5,-22.5],[-4,-23.9],[4,-24],[6,-22.41],[20,-22.37],[26,-22.37,1.25],[21,-22.34],[4,-23.43],[-4,-23.62],[-7,-22.48]],
 [[-4,-15.62],[-2,-16.74,2],[3,-16.4],[4.77,-21],[3,-25],[-3,-25],[-4,-22]],
 [[15.91,-23],[18,-21.91],[23,-21.79],[29.43,-22.69],[29,-26.8],[28,-23],[20,-22.59],[17,-23.01]],
 [[-22,-21.84],[-6,-22],[-4,-18],[-8,-14],[-17,-15],[-19,-21.88]],
 [[.46,-43.2],[.45,-28.4],[-4.93,-29],[-4.93,-33.98,5],[-4.93,-29],[-.46,-29.61],[-.46,-44.87,2]],
 [[-12.8,-4.87],[-15.6,-4.87,4],[-11,-4.9],[-10,-10.25],[-6,-15],[-9,-10],[-10,-4.87]],
 [[13,-4.88],[15.73,-4.88,5],[10.71,-4.88],[10,-10.23],[6,-14.6],[6,-26],[4.92,-30],[4.92,-33.93,3],[4.92,-29],[7,-24],[6,-15],[10,-10],[11,-4.88]],
 [[6,-56.04],[10.2,-56.34],[12.8,-56.8],[16.72,-56.7],[22.2,-55.62,2],[17,-55.12],[10.03,-55.329],[2,-55.963],[.54,-56.21,1]],
 [[-15,-94.31],[-31,-94.35,2],[-50,-94.31],[-52,-90.29,1],[-13,-90.49],[-10,-94.16]],
 [[17,-94.19],[26.39,-94.29],[26.39,-99.21,4],[26.39,-94.21],[46,-94.19],[46,-90.1],[17,-90.2]],
 [[-.74,-119.29],[-.74,-130.41,4],[.68,-130.53],[.68,-118.78],[22,-118.78],[22,-123.54,3],[22,-119.34],[-22,-119.28],[-22,-123.58,3],[-22,-119.25]],
 [[23.44,-59.28],[23.44,-69.88],[45.13,-69.79],[45.23,-77.49,3],[45.22,-69.59],[.794,-69.72],[.723,-55.92,2],[.792,-70.24],[23.44,-70.24]]
]
export function residents(t){
 const people=daily.map((path,i)=>{
  const [x,z]=path[0],q=t.world.npc(x,z,(i*5+1)%6,0,false,i===4?'trainer':i===7?'track':null),o=t.world.walkers.at(-1)
  o.warmup=i===4
  q.root.scale.multiplyScalar(.9+.145*random(i+61))
  if(!q.actor&&i%3!==0){
   const hat=group(q.head,0,.124,0),color=['#a74430','#ba8539','#fff4d7'][i%3]
   cyl(hat,.111,.118,.093,0,.01,0,color,12)
   ell(hat,i%2?.166:.094,.011,.144,0,-.035,i%2?0:.054,color)
   batch(hat)
  }
  return {q,o,path,j:1,rest:i*.28,rate:i===4?3.76:i===7?3.09:.89+.36*random(i)}
 })
 const cat=tabby(t),doves=Array.from({length:9},(_,i)=>dove(t,i))
 return (dt,time,c)=>{
  cat(time,c)
  for(const bird of doves)bird(time,dt,c)
  for(const [i,v] of people.entries()){
   const {q,o,path}=v
   const hour=c.date/60%24
   o.closed=(hour<6||hour>=22)&&i!==2&&i!==5
   if(o.closed)continue
   const [x,z,rest=0]=path[v.j],dx=x-o.x,dz=z-o.z,d=hypot(dx,dz)
   if(o.jump>0)o.jump=max(0,o.jump-dt)
   if(v.rest>0){o.pace=0;v.rest-=dt;continue}
   if(d<.097){
    // A single warm-up jump at the runner's turnaround in the park.
    if(o.warmup&&rest>jumpDuration)o.jump=jumpDuration
    v.j=(v.j+1)%path.length;v.rest=rest
    if(rest)o.pace=0
    continue
   }
   const depth=t.world.snow?.depth(o.x,o.z)||0
   const pace=hypot(o.x-c.x,o.z-c.z)<.73?0:v.rate*(1-1.68*depth)
   const step=min(d,pace*dt)
   o.pace=dt>0?step/dt:0
   o.x+=dx/d*step;o.z+=dz/d*step
   q.root.position.set(o.x,0,o.z)
   q.root.rotation.y+=arc(q.root.rotation.y,Math.atan2(dx,dz))*min(1,dt*6)
  }
 }
}
