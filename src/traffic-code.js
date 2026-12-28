import {spec} from './car-specs.js'
import {ringAt,ringLength,coastPoint,ringCrossings,coastCrossings,projectLane} from './road-plan.js'
import {record,day} from './career.js'
import {cash} from './data.js'

const {PI,cos,abs,floor,min,max,hypot}=Math
const cycle=32
export const stopLine=2.79
// Offset each road separately so adding a crossing to one street does
// not change when traffic stops at every light on the other street.
const signals=(road,at,distances,offset)=>distances.map((d,i)=>({road,d,at,delay:(i*11+offset)%cycle}))
export const signs=[...signals('ring',ringAt,ringCrossings,9),...signals('coast',coastPoint,coastCrossings,21)]
 .map((s,id)=>({...s,id}))
export const speedLimit=road=>road==='coast'?40:30
export const rules={
 light:['Kırmızı ışık',85],
 crossing:['Yayaya yol vermeme',80],
 speed:['Hız sınırı',45],
 direction:['Ters yön',70],
 priority:['Ambulansa yol vermeme',65],
 parking:['Geçişi kapatan park',30]
}
export const penalties=c=>c.civic?.tickets||[]
export const totalDue=c=>penalties(c).reduce((a,b)=>a+(b.paid?0:b.amount),0)
export function settleFines(c){
 const due=totalDue(c)
 if(!due)return 'Ödenmemiş cezan yok.'
 if(c.cash<due)return 'Bakiyen yetersiz.'
 c.cash-=due
 for(const t of penalties(c))t.paid=true
 return record(c,'Trafik bürosu · Cezalar ödendi · −'+cash(due))
}
export function notice(c,kind,officer=810){
 const [reason,fee]=rules[kind]||[]
 if(!fee)return
 const civ=c.civic??={}
 const log=civ.tickets??=[]
 const last=log[0]
 if(last&&(c.date-last.at<8||log.some(t=>t.kind===kind&&c.date-t.at<42)))return
 const first=!log.some(t=>t.day===day(c))
 const amount=first?0:fee
 const item={day:day(c),at:c.date,kind,officer,amount,paid:!amount,x:Math.round(c.x),z:Math.round(c.z)}
 log.unshift(item)
 // Keep all outstanding tickets. Resolved history only needs the last two weeks.
 civ.tickets=log.filter(t=>!t.paid||item.day-t.day<=14)
 return record(c,'Trafik polisi · '+reason+(amount?' · '+cash(amount)+' ceza':' · Sözlü uyarı'))
}
export function signal(sign,date){
 const t=((date+sign.delay)%cycle+cycle)%cycle
 if(t<18)return 'green'
 if(t<21)return 'amber'
 return 'red'
}
export function canCross(sign,date){
 const t=((date+sign.delay)%cycle+cycle)%cycle
 return t>=22.34&&t<28.12
}
export function gapTo(lane,sign,dir){
 const raw=(sign.d-lane.d)*dir
 return lane.id==='ring'?raw-ringLength*Math.round(raw/ringLength):raw
}
export function nextLight(lane,dir){
 let at=Infinity,a
 for(const sign of signs){
  if(sign.road!==lane.id)continue
  const d=gapTo(lane,sign,dir)
  if(d>0&&d<at){at=d;a=sign}
 }
 if(a)return {sign:a,gap:at-stopLine}
}
// Keep the nose behind the actual lane marking. A vehicle already beyond
// it can clear the crossing when the signal changes. Don't force a stop
// for amber if there isn't enough braking distance.
export function stopForSignal(lane,dir,front,speed,date){
 const light=nextLight(lane,dir)
 if(!light)return Infinity
 const d=light.gap-front
 if(d<-.07)return Infinity
 const colour=signal(light.sign,date)
 return colour==='red'||colour==='amber'&&d>speed*speed/8+.37?max(0,d-.19):Infinity
}

export class Warden{
 constructor(){
  this.sustained={}
  this.armed=new Set()
 }
 watch(c,seconds,observe={}){
  const {car:p}=c
  const lane=p&&!p.store&&projectLane(p.x,p.z)
  const speed=abs(observe.speed||0),direction=speed&&observe.speed<0?-1:1
  const forward=lane?direction*cos(p.yaw-lane.yaw):0
  const dir=forward<0?-1:1
  const front=spec(p).length*.5
  const previous=this.last
  this.limit=lane?.on?speedLimit(lane.id):null
  this.nearest=lane?.on?nextLight(lane,dir):null
  const seen=observe.officer||810
  const issue=type=>notice(c,type,seen)
  const sustained=(key,on,delay)=>{
   if(!on){
    this.sustained[key]=0;this.armed.delete(key)
    return
   }
   this.sustained[key]=(this.sustained[key]||0)+seconds
   if(this.sustained[key]>=delay&&!this.armed.has(key)){
    this.armed.add(key)
    return issue(key)
   }
  }
  const mobile=c.driving&&lane?.on&&abs(forward)>.68
  let message
  if(mobile&&previous&&previous.id===lane.id&&previous.dir===dir&&speed>.25&&hypot(p.x-previous.x,p.z-previous.z)<2.1){
   for(const sign of signs)if(sign.road===lane.id){
    const a=gapTo(previous,sign,dir)-front,b=gapTo(lane,sign,dir)-front
    if(a>=stopLine&&b<stopLine&&a-b<2.1&&signal(sign,c.date)==='red')message=issue('light')
    if(a>=1.93&&b<1.93&&a-b<2.1&&observe.walking?.has(sign.id))message||=issue('crossing')
   }
  }
  this.last=mobile?{...lane,dir,x:p.x,z:p.z}:null
  const regulated=mobile&&observe.patrol
  const near=lane?.on&&this.nearest?.gap<6.5
  const park=observe.patrol&&!c.driving&&!observe.manual&&lane?.on&&(near||abs(lane.side)<2.83)
  const speedWarning=sustained('speed',regulated&&speed*3.6>this.limit+3,1.61)
  const wrong=sustained('direction',regulated&&dir*lane.side<-.794&&speed>3.75,2.519)
  const blocks=sustained('parking',park,11)
  const priority=sustained('priority',mobile&&observe.emergency&&speed>2&&abs(lane.side)<2.21,3.2)
  return message||priority||wrong||speedWarning||blocks
 }
}
