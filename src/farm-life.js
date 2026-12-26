import {day,advance,update,record} from './career.js'
import {count,bagLimit,goods,minutesError} from './shore.js'

export const family=[
 {name:'Emine Güneş',look:'sage',out:[451.2,-86.07],home:[438.3,-111.9],line:'Sabah topladıklarımızı bu tezgâhta satıyoruz. Domatesle biber sağdaki bostanda, limonlar arka bahçede. Birer sepet de sen toplayabilirsin.'},
 {name:'Hasan Güneş',look:'denim',out:[432,-83.7],home:[445,-107.5],line:'Kırmızı traktörü tarlayı sürerken kullanıyoruz. Mavi olanla kasaları taşıyorum. Ahırın avlusu şu toprak yolun sonunda.'},
 {name:'Elif Güneş',look:'rose',out:[462,-84.2],home:[440.6,-109],line:'Annemle bostana, babamla ağıllara bakıyoruz. Sabah tavukların yemini verirsen bir kutu yumurta da senin.'}
]
export const nightAtFarm=c=>c.date%1440<360||c.date%1440>=1200
export const farmStock=['veg','eggs','lemon']
const chores={
 feedCows:[null,4,'İneklerin yemliğine ot koydun. Moral +3'],
 feedHens:['eggs',4,'Tavuklara yem verdin. Köy yumurtası +1'],
 harvestVeg:['veg',8,'Domates ve biber topladın. Sebze +1'],
 harvestLemon:['lemon',5,'Bahçeden limon topladın. Limon +1']
}
export const harvested=(c,key)=>c.farm?.[key]===day(c)
export function helpOnFarm(c,id){
 const task=chores[id]
 if(!task)return
 if(nightAtFarm(c))return 'Çiftlikte işler 06.00–20.00 arasında yapılır.'
 if(harvested(c,id))return 'Bugünkü iş tamam. Yarın yine uğra.'
 const [key,minutes,note]=task
 const error=minutesError(c,minutes)
 if(error)return error
 if(key&&count(c,key)>=bagLimit)return goods[key].name+' için çantanda yer yok.'
 ;(c.farm??={})[id]=day(c)
 advance(c,minutes)
 if(key)c.shore.stock[key]++
 else update(c,{mood:3})
 return record(c,'Güneş Çiftliği · '+note)
}
