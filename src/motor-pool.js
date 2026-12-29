import {ringAt,ringDistance} from './road-plan.js'
import {cars} from './car-specs.js'
const {PI,sin,cos,abs}=Math

// A registration lives with its owner. 'paint' selects the physical model
// and livery. It is never used to choose the person sitting in the seat.
export const finishes=[
 ['mini','#285848'],['m4','#1255a2'],['w212','#ffc024'],['mini','#b82927'],
 ['fiat','#91cab6'],['w212','#657586'],['mini','#315b54'],['fiat','#f4e0b6'],
 ['m4','#a6b0b5'],['w212','#5a2730']
]
export function registration(id,paint,bay){
 const [model,color]=finishes[paint]
 const plate=id===802?'PA T 2742':'PA '+(id<300?'A':'B')+String(id).padStart(4,'0')
 return {id,paint,model,color,plate,bay}
}
export const motorists=finishes.map((_,i)=>registration(800+i,i))

// Kerbside lay-bys are level with the carriageway. A separate kerb wraps
// around the entire bay. The footway continues behind it.
export const bayDepth=2.64
export const bays=[
 ['Baker',22.75,200,3],
 ['Orbit',47.25,null],
 ['Lumen',61,201,7],
 ['Vector',156.25,203,5],
 ['Bloom',185.75,202,4]
].map(([name,d,id,paint])=>{
 const pt=ringAt(d,-3.59-bayDepth/2)
 return {...pt,yaw:pt.yaw+PI,d,id,paint,name,half:3.96,width:bayDepth,length:6.32}
})
export const playerBay=bays.find(b=>b.id==null)
export const inLayBy=(d,pad=0)=>bays.some(b=>ringDistance(b.d,d)<b.half+pad)
export const curbCars=bays.filter(b=>b.id!=null).map(b=>registration(b.id,b.paint,b))
export const allocated=[...curbCars]
function reserve(id,paint,area,number,x,z,yaw,length=5.4,width=3){
 const bay={name:area+' '+number,area,x,z,yaw,length,width}
 allocated.push(registration(id,paint,bay))
}
// Main campus. Leave the team coach's door and the path to the gate clear.
for(const [i,[id,paint]] of [[244,3],[245,4],[323,5],[322,9]].entries()){
 const j=[1,4,6,0][i]
 reserve(id,paint,'Kulüp',i===3?8:j+1,i===3?-76.14:-67.95,-26.6-3*j,i===3?PI:0,5.32)
}
// Four 18-space rows at Altis. D07, D08, D10 and D11 are the accessible
// pairs and transfer strips. No standard vehicle can book them.
export const mallSlots=[]
for(let row=0;row<4;row++)for(let i=0;i<18;i++){
 if(row===3&&[6,7,9,10].includes(i))continue
 const name='ABCD'[row]+String(i+1).padStart(2,'0')
 mallSlots.push({name,area:'Altis',x:(i<9?74:130)+i%9*3,z:[-43,-48.6,-59.4,-65][row],
   yaw:row%2?-PI/2:PI/2,length:5.5,width:3})
}
for(const [id,paint,name] of [
 [250,9,'D02'],[251,3,'B05'],[242,4,'C06'],[248,5,'A16'],
 [249,6,'D13'],[220,7,'B16'],[214,9,'C03'],[219,0,'C04'],
 [666,1,'D04'],[664,8,'D17'],[209,3,'C15'],[212,4,'A12']
])allocated.push(registration(id,paint,mallSlots.find(b=>b.name===name)))
for(const [id,paint,k] of [[238,9,-2],[217,8,1],[210,5,3]]){
 reserve(id,paint,'Cypress',k+5,280+Math.sign(k)*(5.385+2.77*abs(k)),-94.11,PI/2,5.68,2.77)
}
export const registrations=new Map([...allocated,...motorists].map(a=>[a.id,a]))
export const namedBays=[...bays,...allocated.map(v=>v.bay).filter(b=>b.area&&b.area!=='Altis'),...mallSlots]

// Check all corners of an oriented vehicle, not just its centre. The same
// test is used by the bay allocator and the traffic warden.
export function inBay(p,b,tolerance=.06){
 const spec=cars[p.model]||cars.m4,dx=p.x-b.x,dz=p.z-b.z
 const c=abs(cos(p.yaw-b.yaw)),s=abs(sin(p.yaw-b.yaw))
 const along=abs(dx*cos(b.yaw)-dz*sin(b.yaw)),side=abs(dx*sin(b.yaw)+dz*cos(b.yaw))
 return along*2+spec.length*c+spec.width*s<=b.length+2*tolerance&&
  side*2+spec.width*c+spec.length*s<=b.width+2*tolerance
}
export function occupiedBay(p){
 return namedBays.find(b=>abs(p.x-b.x)<4&&abs(p.z-b.z)<4&&inBay(p,b))
}
export function spotFree(b,people){
 return !people.some(a=>{
  if(!a)return false
  const x=a.x-b.x,z=a.z-b.z
  if(abs(x)+abs(z)>10)return false
  const reach=a.model||a.yaw!=null&&a.cargo?2.65:.55
  return abs(x*cos(b.yaw)-z*sin(b.yaw))<b.length/2+reach&&abs(x*sin(b.yaw)+z*cos(b.yaw))<b.width/2+reach
 })
}
