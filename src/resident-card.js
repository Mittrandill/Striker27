import {personPosition} from './pedestrians.js'
import {timetable,addressOf} from './households.js'
import {lineStops} from './municipal-routes.js'
import {byId} from './cast-list.js'
import {servicePlates,parkingAddress,fleetDirectory} from './transport.js'
import {icon,btn,title,row} from './ui.js'

export function residentLocation(w,id){
 const o=w.walkers.find(o=>o.id===id)
 if(o&&!o.aboard&&!o.closed)return personPosition(o)
 if(o?.vehicle?.point){
  if(o.vehicle.id===814&&o.id!==814&&o.id!==813&&w.streets.medical?.data?.phase==='rest')return o
  return o.vehicle.point
 }
 return w.streets?.moving.find(v=>v.id===id&&v.point&&!v.hidden)?.point
}
export function porch(id){
 const home=addressOf(id)
 if(home)return {id:'address'+id,name:byId.get(id).name+' · '+home.name,x:home.x,z:home.z}
}

export function agendaCard(c,w,id){
 const a=timetable(c,id)
 if(!a)return ''
 const o=w.walkers.find(o=>o.id===id)
 const {home,activity,next}=a
 const ride=o?.vehicle
 const shift=w.streets?.line
 const med=w.streets?.medical
 const plate=servicePlates[id]
 const car=w.streets?.fleet?.registry.get(id),location=parkingAddress(car)
 const linked=fleetDirectory.get(id)
 let current=o?.activity||a.label,mode=a.game?'Yürüyüş':a.mode
 if(id===815&&shift&&!shift.v.hidden)current='27A · '+lineStops[shift.state.next].name+' yönünde'
 if(id===811&&w.streets?.patrol?.point)current='Şehir devriyesinde'
 if(ride===med?.v&&med?.data){
  const {phase}=med.data
  current=phase==='rest'?'Meridian · Müşahede':id===813||id===814?'Acil görevde':'Meridian · Acil vaka'
  mode='Ambulans · '+servicePlates[814]
 }else if(ride&&ride===shift?.v){
  const dest=shift.riders.find(r=>r.o===o)?.to
  if(dest!=null)current='27A · '+lineStops[dest].name+' yönünde'
  mode='Dolmuş · '+servicePlates[815]
 }else if(ride?.id===802){
  mode='Taksi · '+ride.model.userData.plateText
 }else if(plate)mode=linked.name+' · '+plate
 else if(ride?.model?.userData.plateText)mode='Otomobil · '+ride.model.userData.plateText
 if(o&&o===w.companion)current='Seninle geziyor'
 return '<section class="residentToday"><span>Şu an</span><b>'+current+'</b><span>Ulaşım</span><b>'+mode+
  '</b><span>'+next.when+'</span><b>'+activity+'</b>'+
  btn('porch:'+id,icon('pin')+home.name,'storyLink','Evine giden yolu göster')+
  (location?btn('findCar:'+id,icon('pin')+(car.parked?'Park · '+location.name:'Araç · '+linked.plate),'storyLink','Aracı göster'):
    linked&&!plate?'<span>Tekne</span><b>'+linked.name+' · '+linked.plate+'</b>':'')+'</section>'
}

export function vehicleCard(w,id){
 const f=w.streets?.fleet
 const v=f?.registry.get(id)||f?.services.find(o=>o.id===id)
 const r=fleetDirectory.get(id)
 const here=parkingAddress(v)
 const seat=v?.driver||w.walkers.find(o=>o.id===id)
 const status=v?.parked?'Parkta · '+here.name:
   seat?.vehicle===v&&v?(v.speed>.2?'Seyir halinde':'Duruyor'):id===814?'Acil girişinde':'Parkta'
 const contact=person=>btn('contact:'+person,byId.get(person).name+' · Sohbet','sub')
 let members=''
 if(id===815)members=w.streets.line.riders.map(({o})=>contact(o.id)).join('')
 if(id===814)members=contact(813)
 if(id===802&&v?.fare)members=contact(v.fare.id)
 return title(r.plate,r.name)+row('Durum',status)+
  row(id>=811?'Görevli':'Araç sahibi',byId.get(id).name)+
  row('Meslek',byId.get(id).job)+contact(id)+
  (members?'<p>'+(id===814?'Sağlık ekibi':'Yolcular')+'</p>'+members:'')
}
