import {farmOnly,closedCareer} from './black-envelope.js'
import {payForTask,payRate} from './solis-work.js'
import {cash} from './data.js'
import {day,advance,update,record} from './career.js'
import {jot} from './diary.js'
import {count,bagLimit,goods,minutesError} from './shore.js'

export const family=[
 {name:'Lucia Solis',look:'rose',out:[451.2,-86.07],home:[438.3,-111.9],line:'Sabah topladıklarımızı bu tezgâhta satıyoruz. Domatesle biber sağdaki bostanda, limonlar arka bahçede. Birer sepet de sen toplayabilirsin.'},
 {name:'Mateo Solis',look:'denim',out:[432,-83.7],home:[445,-107.5],line:'Kırmızı traktörü tarlayı sürerken kullanıyoruz. Mavi olanla kasaları taşıyorum. Ahırın avlusu şu toprak yolun sonunda.'},
 {name:'Isabel Solis',look:'rose',out:[462,-84.2],home:[440.6,-109],line:'Annemle bostana, babamla ağıllara bakıyoruz. Sabah tavukların yemini verirsen bir kutu yumurta da senin.'}
]
// Stable faces and wardrobe on the farm and at the match, independent
// of how many other pedestrians were spawned before the family.
export function familyCast(i){
 return {serial:71+i,identity:731+i,look:family[i].look,street:true,skin:[1,0,3][i],hair:[0,3,2][i],
  shirt:['#507758','#304d6f','#9b4658'][i],trim:'#dac5a0',longHair:i!==1}
}
export const nightAtFarm=c=>c.date%1440<360||c.date%1440>=1200
export const farmStock=['veg','eggs','lemon']
export const chores={
 feedCows:{name:'Ahır',aim:'Otluğu doldur',target:'cows',minutes:4,note:'İneklerin yemliğine ot koydun. Moral +3'},
 feedHens:{name:'Kümes',aim:'Yem serp',target:'hens',minutes:4,key:'eggs',note:'Tavuklara yem verdin. Köy yumurtası +1'},
 harvestVeg:{name:'Bostan',aim:'2 domates ve 1 biber topla',target:'vegetables',minutes:8,key:'veg',note:'Domates ve biber topladın. Sebze +1'},
 harvestLemon:{name:'Limonluk',aim:'Limon topla',target:'orchard',minutes:5,key:'lemon',note:'Bahçeden limon topladın. Limon +1'}
}
export const choreIds=Object.keys(chores)
export const harvested=(c,key)=>c.farm?.[key]===day(c)
// Completion dates predate the new basket. A day-zero stamp still counts.
export const helped=(c,id)=>Number.isInteger(c.farm?.[id])&&c.farm[id]>=0
export const familyProgress=c=>choreIds.filter(id=>helped(c,id)).length
export const knowsRecipe=c=>familyProgress(c)===choreIds.length
export const feeders=['feedCows','feedHens']
export const feeding=id=>id==='feedCows'||id==='feedHens'
// Three groups of reachable branches. The coordinates are shared by the
// world, the interaction camera and the independently saved fruit stems.
export const corners={
 harvestVeg:[464.81,479.76,490.96],
 harvestLemon:[465,477.18,489.36],
 feedCows:[403],feedHens:[419]
}
export function rowAt(id,x){
 const row=corners[id]
 return row.reduce((best,v,i)=>Math.abs(v-x)<Math.abs(row[best]-x)?i:best,0)
}
export function workIssue(c,id){
 if(closedCareer(c))return 'Bu kayıt sona erdi.'
 if(!Object.hasOwn(chores,id))return 'Böyle bir iş yok.'
 if(nightAtFarm(c))return 'Çiftlikte işler 06.00–20.00 arasında yapılır.'
 if(harvested(c,id))return 'Bugünkü iş tamam. Yarın yine uğra.'
 const {key,minutes}=chores[id]
 if(c.date%1440+minutes>1200)return 'Bugün yetişmez. Yarın sabah altıda açıyoruz.'
 if(c.driving||c.riding||c.swim)return 'Önce yaya olarak yaklaş.'
 if(c.hand!=null)return 'Önce elindekini bırak.'
 const error=minutesError(c,minutes)
 if(error)return error
 if(key&&!farmOnly(c)&&count(c,key)>=bagLimit)return goods[key].name+' için çantanda yer yok.'
}
const none=Object.freeze([])
export function harvestLog(c,id){
 const record=c.farm?.picking?.[id]
 if(record?.day===day(c))return record.slots
 return none
}
// A branch and a compartment are not the same thing. Another tree
// may still have a lemon on its middle branch after that slot is full.
// Old baskets always used the stem index as the compartment index.
export function pickedStem(c,id,row,i){
 const slots=harvestLog(c,id)
 if(!slots.length)return false
 const record=c.farm.picking[id]
 for(const slot of slots){
  if(record.rows[slot]===row&&(record.stems?.[slot]??slot)===i)return true
 }
 return false
}
export function basketSlot(c,id,row,i){
 if(!Number.isInteger(i)||i<0||i>2||pickedStem(c,id,row,i))return -1
 const slots=harvestLog(c,id)
 if(!slots.includes(i))return i
 // The market basket needs two tomatoes and one pepper. The three
 // lemons can go anywhere. Each animal still has its own feeder.
 if(id==='harvestLemon')return [1,0,2].find(k=>!slots.includes(k))??-1
 if(id==='harvestVeg'&&i!==1&&!slots.includes(2-i))return 2-i
 return -1
}
export function helpOnFarm(c,id){
 const error=workIssue(c,id)
 if(error)return error
 if(harvestLog(c,id).length!==3)return 'Daha işimiz var.'
 const {key,minutes,note}=chores[id]
 const first=!helped(c,id)
 c.farm[id]=day(c)
 advance(c,minutes)
 if(farmOnly(c)){
  payForTask(c,id)
  const earned=chores[id].name+' · +'+cash(payRate(c,id))
  jot(c,'food','Solis Çiftliği',earned)
  return record(c,earned+' · Yevmiyeni aldın.')
 }
 if(key){
  c.shore.stock[key]++
  ;(c.farm.fresh??={})[key]=day(c)
 }else update(c,{mood:3})
 jot(c,'food',chores[id].name,note)
 const learned=first&&knowsRecipe(c)
 if(learned)jot(c,'book','Lucia’nın limonatası','Aile tezgâhında takım için bir kasa hazırlayabilirim.')
 return record(c,'Solis Çiftliği · '+note+(learned?' Lucia seni tezgâha bekliyor.':''))
}
// Commit at physical contact, once. A stale animation is never allowed
// to pick a second fruit or spend another day's allowance after a reload.
export function putInBasket(c,turn,i){
 if(!turn||turn.day!==day(c)||!Number.isInteger(i)||i<0||i>=3)return
 const {id,row}=turn
 if(workIssue(c,id)||!Number.isInteger(row)||!Number.isFinite(corners[id][row]))return
 const slots=harvestLog(c,id)
 if(slots.length>=3||slots.length!==turn.before)return
 const slot=basketSlot(c,id,row,i)
 if(slot<0)return
 const picking=(c.farm??={}).picking??={}
 const previous=slots.length?picking[id]:null
 const rows=previous?.rows.slice()||[]
 const stems=previous?.stems?.slice()||[]
 rows[slot]=row
 stems[slot]=i
 picking[id]={day:day(c),rows,stems,slots:[...slots,slot]}
 return slots.length===2?helpOnFarm(c,id):true
}
