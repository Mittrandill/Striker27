import {registrations} from './motor-pool.js'
import {cars} from './car-specs.js'
import {centreGate} from './civic-sites.js'
import {byId} from './cast-list.js'
const {abs,hypot,cos,sin}=Math
export const servicePlates={
 811:'PA P 0281',814:'PA M 1127',815:'PA D 2701',817:'PA K 2727',820:'PA D 2707',
 821:'AZ 02',566:'PA V 0056',731:'PA F 0731',732:'PA F 0732'
}
const auxiliaries=[
 [811,'Doğu Karakolu · Devriye'],[814,'Meridian · Ambulans'],[815,'27A · Merkez ve sahil'],
 [817,'Takım otobüsü'],[820,'27G · Pine Yolu ve gar'],[821,'Aster Ekspresi'],[566,'Vapur'],
 [731,'Çiftlik · Mavi traktör'],[732,'Çiftlik · Kırmızı traktör']
]
export const fleetDirectory=new Map()
for(const [id,{model,plate}] of registrations)fleetDirectory.set(id,{id,name:id===802?'Taksi':cars[model].name,plate})
for(const [id,name] of auxiliaries)fleetDirectory.set(id,{id,name,plate:servicePlates[id]})
export const boatOwners=[232,234,236,239,255,321,567]
export const moorings=boatOwners.map((id,i)=>{
 const entry={id,plate:'PA S 0'+(401+i),name:'Rıhtım · Sandal '+(i+1)}
 fleetDirectory.set(id,entry)
 return entry
})
export function assignVehicle(model,id,passengers=[]){
 const r=fleetDirectory.get(id)
 if(!model||!r)return
 Object.assign(model.userData,{ownerId:id,plateText:r.plate,passengerIds:passengers})
 return r
}
export function parkingAddress(v){
 if(!v)return
 const b=v.parked
 if(b)return b.area==='Vine'?{...centreGate,name:'Vine · '+b.name}:
  {...b,name:(b.area==='Altis'?'Altis · ':'')+b.name}
 if(v.point)return {...v.point,name:byId.get(v.id).name+' · '+fleetDirectory.get(v.id).plate}
}
export function vehicleAt(w){
 const fleet=w.streets?.fleet
 if(!fleet)return
 const {c}=w
 let score=2.82,near
 const consider=(id,p,model)=>{
  if(!p)return
  const dx=p.x-c.x,dz=p.z-c.z
  if(abs(dx)>5||abs(dz)>5)return
  const u=abs(dx*cos(p.yaw)-dz*sin(p.yaw)),t=abs(dx*sin(p.yaw)+dz*cos(p.yaw))
  const nose=Math.max(0,u-model.length/2),door=Math.max(0,t-model.width/2)
  const gap=hypot(nose,door)
  if(gap>1.43)return
  const facing=(dx*sin(w.yaw)-dz*cos(w.yaw))/(hypot(dx,dz)+.01)
  const value=gap+.45*(1-facing)
  if(facing<-.123||value>=score)return
  const car=fleetDirectory.get(id)
  if(!car)return
  near={x:p.x,z:p.z,id:'vehicle:'+id,name:car.plate+' · '+byId.get(id).name}
  score=value
 }
 for(const v of fleet.registry.values()){
  if(v.parked?.height!=null||v.hidden)continue
  consider(v.id,v.parked||v.point,v.model.userData)
 }
 for(const v of fleet.services)if(!v.hidden)consider(v.id,v.point,v.model.userData)
 for(const tractor of w.tractors||[])consider(tractor.id,tractor,tractor)
 return near
}
