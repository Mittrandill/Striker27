import {before,pay,record} from './career.js'

export const tank=40
export const price=42
export const stops=[
 ['petrol','Kıyı 27 · Benzinlik',82,.8],
 ['workshop','Sahil Oto · Servis',104,-6]
]
export const parts={front:'Kaput ve ön tampon',rear:'Bagaj ve arka tampon',left:'Sol kaporta',right:'Sağ kaporta',leftMirror:'Sol ayna',rightMirror:'Sağ ayna',engine:'Motor',cooling:'Radyatör',tyres:'Lastikler'}
const rates={front:3,rear:3,left:4,right:4,leftMirror:1,rightMirror:1,engine:10,cooling:5,tyres:4}
const {min,max,abs}=Math

export function initialise(p){
 p.fuel??=24
 p.mileage??=0
 p.heat??=0
 p.grime??=0
 p.health??={}
 for(const id in parts)p.health[id]??=100
 return p
}
export function failure(p){
 if(p.health.engine<=0)return 'Motor arızası'
 if(p.fuel<=0)return 'Benzin bitti'
 return ''
}
export function atPump(p){
 return abs(p.x-82)<6.8&&abs(p.z+2.25)<4.65
}
export function atShop(p){
 return abs(p.x-104)<6.5&&p.z<1.5&&p.z> -14
}
export const priceOfRepair=(p,id)=>Math.ceil((100-p.health[id])*rates[id])
export function bill(p){
 return Object.keys(parts).reduce((n,id)=>n+priceOfRepair(p,id),0)
}
export function fuelQuote(p,job){
 const space=max(0,tank-p.fuel)
 if(!space)return null
 if(job==='five'||job==='fill'){
  const litres=job==='five'?min(5,space):space
  return {litres,fee:Math.ceil(litres*price)}
 }
 if(!Number.isSafeInteger(job)||job<1||job>Math.ceil(space*price))return null
 return {litres:min(space,job/price),fee:job}
}
const isRefill=job=>job==='fill'||job==='five'||typeof job==='number'
// A stranded player still needs to reach the stadium when the clock stops.
export function serviceMinutes(c,job){
 return min(before(c),isRefill(job)?2:job==='repair'?30:10)
}
export function service(c,job){
 const p=c.car
 if(job==='rescue'&&failure(p)&&(atShop(p)||atPump(p))&&c.cash<1050){
  p.fuel=max(3,p.fuel);p.health.engine=max(25,p.health.engine);p.heat=0
  return record(c,'Yol yardımı · Geçici motor desteği ve yedek yakıt')
 }
 const refill=isRefill(job)
 if(refill?!atPump(p):!atShop(p))return 'Arabayı ilgili alana getir.'
 const quote=refill&&fuelQuote(p,job)
 if(refill&&!quote)return p.fuel>=tank?'Depo dolu.':'Geçerli bir tutar gir.'
 const litres=quote?.litres
 const all=job==='repair'
 if(!refill&&!all&&!Object.hasOwn(parts,job))return
 const fee=refill?quote.fee:all?bill(p):priceOfRepair(p,job)
 if(!fee)return refill?'Depo dolu.':'Onarım gerekmiyor.'
 const error=pay(c,fee,serviceMinutes(c,job))
 if(error)return error
 if(refill)p.fuel=min(tank,p.fuel+litres)
 else{
  for(const id in parts)if(all||job===id)p.health[id]=100
  if(all||job==='engine'||job==='cooling')p.heat=0
 }
 return record(c,(refill?'Kıyı 27 · '+litres.toFixed(1)+' L benzin':all?'Sahil Oto · Tam bakım':parts[job]+' onarıldı')+' · −₺'+fee)
}

// Distance and idle consumption are scaled for the short town circuit.
// A damaged radiator causes progressive overheating under load.
export function runEngine(p,dt,metres,load){
 const h=p.health
 p.mileage+=metres
 p.grime=min(1,p.grime+metres*.00012)
 if(failure(p)){p.heat=max(0,p.heat-dt*.017);return}
 p.fuel=max(0,p.fuel-dt*.005-metres*(.011+.005*load+.00008*(100-h.engine)))
 h.tyres=max(0,h.tyres-metres*.004)
 h.engine=max(0,h.engine-metres*.0015*load)
 const stress=max(0,(70-h.cooling)/70)
 p.heat=min(1,max(0,p.heat+dt*(stress*(.03+.06*load)-.021*(1-stress))))
 if(p.heat>.84)h.engine=max(0,h.engine-dt*5*(p.heat-.84)/.16)
}
export function damage(p,side,speed,travel=0,post=false){
 if(speed<1.8)return 0
 const h=p.health
 // Normal speed determines deformation. The bumper absorbs minor knocks,
 // with progressively less protection after repeated impacts.
 const loss=min(100,Math.round((speed-1.5)**2*(post?.27:.42)))
 if(!loss)return 0
 const crush=max(0,loss-h[side]*.25)
 h[side]=max(0,h[side]-loss)
 if(side==='front'){
  h.cooling=max(0,h.cooling-crush*(post?.84:1.27))
  const intrusion=max(0,crush-10)
  h.engine=max(0,h.engine-intrusion*(post?.72:1.55))
  if(!post&&loss>96)h.leftMirror=h.rightMirror=0
 }else if(side==='rear'){
  p.fuel=max(0,p.fuel-crush*.032)
 }else{
  // A glancing scrape can shear the protruding mirror while leaving
  // the door and wheel comparatively intact.
  const id=side+'Mirror'
  h[id]=max(0,h[id]-3*loss-Math.round(max(0,travel-5)*8))
  h.tyres=max(0,h.tyres-crush*.92)
 }
 return loss
}
