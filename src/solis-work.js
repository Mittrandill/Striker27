import {farmOnly} from './black-envelope.js'

export const wages={feedCows:180,feedHens:130,harvestVeg:240,harvestLemon:190}
const orders=[
  {id:'harvestLemon',note:'Café Mira’nın sabah limonları eksik. İnce kabukluları ayırabilir misin?'},
  {id:'feedHens',note:'Alba Bakery bugün iki tepsi daha çörek yapıyor. Kümese önce sen bakar mısın?'},
  {id:'harvestVeg',note:'Pazar arabası erken gelecek. Bostandan iki domatesle bir biber toplarsan kasa dolar.'},
  {id:'feedCows',note:'Mateo çiti onarıyor. Ahırdaki üç yemliği bugün sen doldurabilir misin?'}
]
export const orderFor=c=>orders[(Math.floor(c.date/1440)-c.envelope.work.since)%orders.length]
export const payRate=(c,id)=>wages[id]+(orderFor(c).id===id?60:0)
export const workGate={x:450.45,z:-81.4,yaw:-.085}
export const inFarm=(x,z)=>x>=389&&x<=499&&z>=-123&&z<=-72
export const workSpot=id=>Object.hasOwn(wages,id)||id==='farmStand'||id==='farmBed'||id.startsWith('family:')

// Before the farm opens at 06.00, the next shift is still this morning.
export const shiftStart=c=>(Math.floor((c.date-360)/1440)+1)*1440+390
export function newShift(c){
 if(!farmOnly(c))return false
 const ledger=c.envelope.work
 c.date=shiftStart(c)
 Object.assign(c,workGate,{energy:98,food:95,water:99,awake:15})
 ledger.today=0
 ledger.day=Math.floor(c.date/1440)
 return true
}
export function moveToFarm(c){
 c.envelope.work={since:Math.floor(shiftStart(c)/1440),jobs:0,total:0,days:0}
 for(const r of c.sandGames?.rounds||[])if(r.again&&!r.resolved)r.resolved='cancelled'
 Object.assign(c,{clubCard:null,salary:0,offers:null,training:null,place:'street',
  hand:null,guest:-1,outing:null,positions:{},driving:false,riding:false,swim:null,
  outfit:'brick',mallFloor:0,followGoal:null,waypoint:null})
 if(c.farm){
  delete c.farm.ticket
  delete c.farm.case
 }
 newShift(c)
}
export function payForTask(c,id){
 const ledger=c.envelope.work,day=Math.floor(c.date/1440)
 if(ledger.day!==day){ledger.day=day;ledger.today=0}
 if(!ledger.today)ledger.days++
 ledger.jobs++
 const wage=payRate(c,id)
 ledger.today+=wage
 ledger.total+=wage
 c.cash+=wage
 c.earned+=wage
}
