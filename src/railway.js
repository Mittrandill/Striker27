import {trainStop} from './match-day.js'
import {PI,group,box,beam,floor,finish,batch,sin,cos,quality,label} from './engine.js'
import {platformFixtures,permanentWay} from './rail-platform.js'
import {stationMemories} from './rail-memories.js'
import {concourse} from './rail-lobby.js'
import {railcars} from './train-cars.js'
export {trainPosition} from './train-clock.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'

const teal='#22534c',iron='#233437',ochre='#b48d4f',ivory='#f4e5d1'
const trackZ=-134

function arcade(t){
 const x=0,z=-125.5,q=group(t.root,x,0,z),shell=group(q),fine=group(q)
 const brick=finish('brick','#ebc699'),lime=finish('limewash','#f9e5c3')
 const wall=(u,v,w,d,high)=>t.world?.wall(x+u,z+v,w,d,high)
 // A two-sided clock hall, with an uninterrupted passage to the platform.
 const centre=group(shell);centre.rotation.y=PI/2
 pitchedRoof(centre,t.materials,7.21,5.31,6.512,0,lime,false)
 for(const s of [-1,1]){
  const wing=group(shell,5.807*s,0,0)
  pitchedRoof(wing,t.materials,6.31,6.239,3.91,1,lime,false)
  clad(wing,6.27,3.84,6.198,0,1.897,0,brick)
  wall(s*5.807,0,6.27,6.2)
  box(wing,6.373,.587,6.338,0,.284,0,'#ae7e5e')
  box(wing,6.423,.113,6.379,0,.597,0,ivory)
  for(const dir of [-1,1]){
   const facade=group(wing,0,0,dir*3.117)
   facade.rotation.y=dir>0?0:PI
   for(const u of [-1.843,0,1.843]){
    const warm=u*s<0
    box(facade,1.39,2.177,.084,u,1.837,0,ivory)
    box(facade,1.176,1.981,.079,u,1.857,.083,teal)
    t.materials.windows(facade,u,1.856,.155,1.031,1.854,warm,3)
    for(const y of [1.336,2.21])box(facade,1.079,.049,.061,u,y,.165,teal)
    box(facade,.043,1.876,.061,u,1.855,.165,teal)
    box(facade,1.534,.134,.262,u,.815,.119,ivory)
    box(facade,1.539,.113,.216,u,2.941,.078,ivory)
   }
   for(const j of [-1,1])box(facade,.299,3.264,.184,j*2.931,2.047,.046,ivory)
   box(facade,6.266,.193,.183,0,3.322,.073,ivory)
  }
  // Corner panels leave a clear width of four metres under the arch.
  clad(shell,.54,6.446,7.149,s*2.416,3.217,0,lime)
  wall(s*2.416,0,.542,7.15)
  clad(shell,5.14,2.206,.248,0,5.391,3.456*s,lime)
  for(const dir of [-1,1]){
   box(shell,.542,2.589,.512,s*2.241,1.299,dir*3.471,brick)
   box(shell,.668,.154,.647,s*2.241,2.527,dir*3.471,ivory)
   box(shell,.654,.387,.597,s*2.241,.193,dir*3.471,ivory)
   wall(s*2.241,dir*3.471,.56,.57)
   for(let j=0;j<8;j++){
    const a=(j+.5)*PI/16
    // Fill the spandrel above the arch, retaining the open silhouette.
    const u=(j+.5)*2.143/8,h=4.5-2.56-Math.sqrt(Math.max(0,1.948**2-u*u))
    if(h>.003)box(shell,.271,h,.242,u*s,4.5-h/2,dir*3.466,lime)
    box(shell,.459,.423,.484,s*2.079*sin(a),2.556+2.079*cos(a),dir*3.506,j%2?ivory:'#ebcca1').rotation.z=-s*a
   }
  }
  box(shell,.171,3.871,7.168,s*1.998,4.544,0,teal)
  for(const dx of [1.447,1.698]){
   box(shell,.046,1.525,.092,dx*s,5.611,3.719,teal)
  }
  beam(shell,[s*2.881,6.502,3.885],[0,7.79,3.885],.091,teal)
  for(const v of [-2.759,2.759]){
   wall(s*1.916,v*.744,.406,1.294,false)
  }
 }
 for(const y of [4.823,6.433])box(shell,5.434,.091,.227,0,y,3.617,teal)
 for(const u of [-2.159,2.159]){
  box(shell,.396,1.542,.185,u,5.607,3.63,teal)
  for(let j=0;j<8;j++)box(fine,.314,.058,.138,u,5.105+j*.144,3.743,ivory).rotation.x=.31
 }
 box(shell,2.72,.149,.412,0,4.78,3.745,ochre)
 box(shell,4.654,.067,6.701,0,4.934,0,teal)
 const clock=concourse(t,q,shell,fine)
 const memories=t.world&&stationMemories(q,t.world)
 wall(-1.821,.146,.747,.711,false)
 floor(q,4.29,7.361,0,.007,0,finish('ceramic','#f2d6af',2,3))
 for(const i of [-1,1])box(shell,.079,.012,7.36,i*1.624,.015,0,teal)
 t.world?.hotSpot(0,-125,'station','27G ile Pine Yolu’na git · 5 dk',1.727)
 if(t.world){
  t.world.hotSpot(trainStop[2],trainStop[3],'stadium','Azure Arena treni · 6 dk',1.7)
  for(const s of [-1,1])box(shell,.044,1.645,.064,s*1.403,4.017,-3.113,iron)
  box(shell,3.614,.526,.109,0,3.148,-3.113,iron)
  for(const side of [-1,1])label(shell,'AZURE ARENA    •    06 dk',3.545,.458,0,3.148,-3.113+side*.06,'#112942','#eafea4',side<0?PI:0)
 }
 fine.userData.near=quality?38:24
 flattenShell(shell);flattenShell(fine);batch(shell);batch(fine)
 t.blocks?.push({q,x,z,range:82})
 return date=>{clock(date);memories?.(date)}
}

function platform(t){
 const q=group(t.root,0,0,-130.422),shell=group(q),fine=group(q)
 floor(q,64,3.746,0,.006,0,finish('plaza','#ccc5ae',23,1.32))
 platformFixtures(t,shell,fine)
 const rails=group(t.root,0,0,trackZ)
 permanentWay(t,rails)
 if(t.world)for(const s of [-1,1]){
  const tunnel=group(rails,56*s,0,0)
  tunnel.rotation.y=-s*PI/2
  for(const dir of [-1,1]){
   box(tunnel,1.547,4.957,32,dir*3.021,2.46,-15.96,finish('stonework','#6f6251'))
   box(tunnel,1.791,4.68,.501,dir*3.047,2.34,.044,'#bfa888')
   box(tunnel,1.986,.241,.592,dir*3.047,4.594,.044,ivory)
  }
  for(let i=-8;i<=8;i++){
   const a=i*PI/17
   box(tunnel,.543,1.261,32,2.734*sin(a),4.617+2.734*cos(a),-15.96,finish('stonework','#6f6251')).rotation.z=-a
   box(tunnel,.487,.873,.531,2.53*sin(a),4.617+2.53*cos(a),.064,i%2?ivory:'#ccb696').rotation.z=-a
  }
  box(tunnel,6.2,7.15,.031,0,3.57,-31,iron)
  t.world?.wall(68*s,trackZ,25,7.7)
 }
 fine.userData.near=36
 flattenShell(rails);flattenShell(shell);flattenShell(fine);batch(rails);batch(shell);batch(fine)
 t.blocks?.push({q,x:0,z:-130,range:85},{q:rails,x:0,z:trackZ,range:88})
}

export function stationView(t){
 // This strip closes the original paving at z = -120.3.
 floor(t.root,128,21.8,0,-.028,-131.2,finish('stone','#ede4d6',29,5))
 const tick=arcade(t),cars=railcars(t,trackZ)
 platform(t)
 if(!t.world){
  // In the apartment this is a background view 16–28 m beyond the
  // glazing. Retain the roof/wings' silhouettes in the sun shadow.
  t.root.traverse(part=>{
   if(!part.isMesh||!part.castShadow)return
   const g=part.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   const {min:a,max:b}=g.boundingBox
   if(b.y-a.y<1.82||b.x-a.x<3||b.z-a.z<2)part.castShadow=false
  })
 }
 return (date,visible=true)=>{
  tick(date)
  cars(date,visible)
 }
}
export function railway(t){
 const update=stationView(t)
 return (c,light)=>{
  update(c.date,c.z< -77&&Math.abs(c.x)<78)
  if(c.z> -46)return
  if(c.z< -112&&Math.abs(c.x)<30){
   const stop=Math.abs(c.x)<13?0:Math.sign(c.x)*22
   const exposure=Math.max(0,1-Math.abs(c.x-stop)/11)
   t.lamp.position.set(stop,3.576,-123.873)
   t.lamp.intensity=exposure*(6+24*(1-light))*Math.min(1,Math.abs(c.z+112)/6)
  }
 }
}
