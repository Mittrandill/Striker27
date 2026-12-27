import {checkOff} from './threads.js'
import {kept} from './evening-stories.js'
import {cash,clamp,contacts} from './data.js'
import {advance,before,day,gain,pay,record,update} from './career.js'
import {meetTabby,squareCat} from './cat-care.js'
import {getRoll} from './postcards.js'
import {remember,finishLetter} from './letters.js'
import {jot} from './diary.js'

// All stores travel with the career. No time advances while a journal page is
// open, or from the wall clock while the game is closed.
export const quay={x:23.75,z:25.09}
export const table={x:17.65,z:24.22}
export const produce={x:-15.47,z:-16.13}
export const shoreStops=[
 ['rod','Carlo Marino · Olta yeri',quay.x,quay.z-.5],
 ['grocer','Verde · Mutfak alışverişi',produce.x,produce.z],
 ['supper','Rıhtım · İki kişilik masa',table.x,table.z-1.1],
 ['cat','Mochi · Atlas Meydanı',squareCat.x,squareCat.z]
]
export const anglingMinutes=15, picnicMinutes=40, bagLimit=8, fishLimit=4
export const goods={
 veg:{name:'Domates ve biber',price:32},
 eggs:{name:'Köy yumurtası',price:26},
 lemon:{name:'Limon',price:12},
 kibble:{name:'Kedi maması',price:25},
 herb:{name:'Taze fesleğen'},
 fish:{name:'Balık'}
}
export const recipes=[
 {name:'Menemen',id:11,minutes:20,needs:['veg','eggs'],steps:['Biberi çevir','Domatesi ekle','Yumurtayı ekle'],note:'Domates suyunu salınca yumurtayı kır. Ekmeği de hazır tut.'},
 {name:'Limonlu tava',id:12,minutes:25,needs:['fish','lemon'],steps:['Yağı kızdır','Balığı çevir','Limonu ekle'],note:'Derisi kızarana kadar dokunma. Limonu en son sık.'},
 {name:'Balık buğulama',id:13,minutes:30,needs:['fish','veg','lemon'],steps:['Sebzeyi çevir','Balığı yerleştir','Kapağı kaldır'],note:'Domatesi alta diz. Tavayı kendi buharında pişmeye bırak.'}
]
export const prepNames=['Biraz fazla pişmiş','Ev usulü','Tam kıvamında']

export function settleIn(c){
 getRoll(c)
 meetTabby(c)
 if(c.shore?.version===1){
  c.shore.stock.kibble??=1
  return c.shore
 }
 // Pre-journal careers also have breakfast in the cupboard. Never recreate
 // these supplies just because an existing cupboard has become empty.
 return c.shore={
  version:1,stock:{veg:1,eggs:1,lemon:1,herb:0,kibble:1},fish:[],best:[0,0,0,0],
  catches:0,released:0,casts:0,recipes:[-1,-1,-1],cooked:0,
  tin:null,album:{},suppers:0,plant:{watered:null,picked:0}
 }
}
export const count=(c,key)=>key==='fish'?c.shore.fish.length:c.shore.stock[key]
// A fresh mark belongs to the day's single picked portion. Use it
// first. The rest of the stack keeps its usual value across days.
export const pickedToday=(c,k)=>c.farm?.fresh?.[k]===day(c)&&count(c,k)>0
export function usePortion(c,k){
 const picked=pickedToday(c,k)
 if(!Object.hasOwn(c.shore.stock,k)||!count(c,k))return false
 c.shore.stock[k]--
 if(picked)delete c.farm.fresh[k]
 return picked
}
export const freshMood=item=>2*(item.fresh?.length||0)
export const fishName=['İstavrit','Çipura','Lüfer','Levrek']
export const recipeFor=item=>recipes.find(r=>r.id===item?.id)
export const bagName=meal=>recipeFor(meal)?.name+(meal.herb?' · Fesleğenli':'')+(freshMood(meal)?' · Çiftlikten':'')
export const missing=(c,r)=>r.needs.filter(key=>!count(c,key))
export const minutesError=(c,m)=>before(c)<m?'Maça '+Math.ceil(before(c))+' dk kaldı. Bu iş '+m+' dk sürüyor.':''
export function buyProduce(c,key,qty=1,store='Verde'){
 const item=goods[key],cost=item?.price*qty
 if(!item?.price||!Number.isInteger(qty)||qty<1)return
 if(count(c,key)+qty>bagLimit)return 'Çantada '+bagLimit+' porsiyonluk yer var.'
 if(store==='Verde'&&(c.date%1440<420||c.date%1440>=1200))return 'Manav kapalı. Sabah 07.00’de açılır.'
 const error=pay(c,cost,0)
 if(error)return error
 c.shore.stock[key]+=qty
 return record(c,store+' · '+item.name+' × '+qty+' · −'+cash(cost))
}

export const growth=480
export function plantState(c){
 const {watered}=c.shore.plant
 if(watered==null)return 'dry'
 return c.date-watered<growth?'growing':'ready'
}
export function tendPlant(c,stage){
 const s=c.shore
 if(stage!==plantState(c)||!['dry','ready'].includes(stage))return
 if(stage==='ready'&&s.stock.herb>=bagLimit)return 'Fesleğen için çantada yer yok.'
 const error=pay(c,0,3)
 if(error)return error
 if(stage==='dry'){
  s.plant.watered=c.date
  return 'Fesleğeni suladın. 8 saat sonra ilk yapraklarını alabilirsin.'
 }
 s.plant.watered=null;s.plant.picked++;s.stock.herb++
 jot(c,'home','Pencere önü','Bir tutam fesleğen topladım.')
 return record(c,'Pencere önü · Bir tutam fesleğen topladın.')
}
export function catchError(c){
 if(c.hand!=null)return 'Kamışı tutmak için iki elin de boş olmalı.'
 if(c.outing)return 'Arkadaşınla yürüyüşü bitirince oltayı alabilirsin.'
 return minutesError(c,anglingMinutes)
}
// A decision and the catch that led to it form a single transaction. A full
// cooler must never cost a player their other options at the rail.
export function land(c,cast,choice){
 const s=c.shore,f=cast.fish
 if(cast.settled||!['lost','landed'].includes(cast.phase))return
 if(cast.phase==='landed'){
  if(!['keep','sell','free'].includes(choice)||choice==='keep'&&s.fish.length>=fishLimit)return
 }else if(choice!=='miss')return
 if(catchError(c))return
 advance(c,anglingMinutes)
 cast.settled=true;s.casts++
 if(choice==='miss')return 'Bir sonrakinde şamandırayı izle.'
 const fish=fishName[f.kind]+' · '+f.cm+' cm'
 jot(c,'anchor',fish,choice==='free'?'Denize bıraktım.':choice==='sell'?'Carlo Marino · +'+cash(f.price):'Eve ayırdım.')
 s.catches++
 s.best[f.kind]=Math.max(f.cm,s.best[f.kind])
 if(choice==='keep'){
  s.fish.push({...f})
  return record(c,fish+' · Buzlukta. Evde pişirebilirsin.')
 }
 if(choice==='free'){
  s.released++
  kept(c,'release')
  update(c,{mood:4})
  return record(c,fish+' · Denize döndü. Moral +4'+(s.released===1?' · Carlo Marino’dan çizgili tişört askında.':''))+finishLetter(c,'release')
 }
 c.cash+=f.price
 return record(c,fish+' · Carlo Marino aldı. +'+cash(f.price))
}

export function cookError(c,r){
 if(!r)return 'Tarif bulunamadı.'
 if(c.hand!=null)return 'Önce elindekini tüket veya bırak.'
 if(c.shore.tin)return 'Önce sefer tasındaki yemeği ye veya paylaş.'
 if(r===recipes[2]&&c.shore.recipes[1]<1)return 'Önce limonlu tavayı ev usulü veya daha iyi pişir.'
 const list=missing(c,r)
 if(list.length)return 'Eksik malzeme · '+list.map(k=>goods[k].name).join(', ')
 return minutesError(c,r.minutes)
}
export function plateUp(c,stove){
 const s=c.shore,r=stove.recipe
 if(stove.settled||stove.phase!=='done'||cookError(c,r))return
 const herb=!!s.stock.herb&&stove.herb
 const grade=stove.grade,i=recipes.indexOf(r)
 if(i<0||![0,1,2].includes(grade))return
 const fish=r.needs.includes('fish')?s.fish.shift():null
 const fresh=[]
 for(const key of r.needs)if(key!=='fish'&&usePortion(c,key))fresh.push(key)
 if(herb)s.stock.herb--
 s.tin={id:r.id,grade,herb,kind:fish?.kind??null,at:c.date+r.minutes}
 if(fresh.length)s.tin.fresh=fresh
 s.recipes[i]=Math.max(grade,s.recipes[i]);s.cooked++
 stove.settled=true
 advance(c,r.minutes)
 kept(c,'cook')
 checkOff(c,'cook')
 jot(c,'food',bagName(s.tin),prepNames[grade])
 return record(c,bagName(s.tin)+' · '+prepNames[grade]+' · Sefer tasında.')
}
export function nourish(c,meal,shared=false){
 const bonus=meal.grade*3+(meal.herb?4:0)
 const fish=meal.kind!=null
 const effect={food:(fish?58:47)+bonus,energy:(fish?12:8)+meal.grade*2,mood:bonus+(shared?7:1)+freshMood(meal)}
 update(c,effect)
 return effect
}
export function mealInHand(c){return c.portion?.id===c.hand&&recipeFor(c.portion)?c.portion:null}
// A second meal can be retrieved from the car while the lunch box is full.
export const packedMeal=c=>mealInHand(c)||c.shore.tin
export function inviteError(c,i){
 if(!contacts[i])return 'Kimi davet edeceksin?'
 if(!packedMeal(c))return 'Evde iki kişilik bir yemek hazırla.'
 if(c.hand!=null&&!mealInHand(c))return 'Sofraya oturmadan önce elini boşalt.'
 if(c.outing)return 'Önce yürüyüşü tamamla.'
 if(c.dates['meet'+i]===day(c))return 'Bugün buluştunuz. Yarın yeniden davet edebilirsin.'
 if(c.bonds[i]<20)return 'Önce biraz tanışın. Gerekli yakınlık 20.'
 return minutesError(c,picnicMinutes)
}
export function serve(c,meal,i,dialogue,photo){
 const s=c.shore
 if(packedMeal(c)!==meal||inviteError(c,i)||!dialogue?.reply)return
 if(s.tin===meal)s.tin=null
 else{c.hand=null;delete c.portion}
 const guest=contacts[i][0]
 advance(c,picnicMinutes)
 const liked=meal.id===[11,12,13,11,13,12][i]
 const bond=7+meal.grade*2+(liked?4:0)+(meal.herb?2:0)+(dialogue.effect==='bond'?5:0)
 c.dates['meet'+i]=day(c)
 c.bonds[i]=clamp(c.bonds[i]+bond)
 nourish(c,meal,true)
 remember(c,i,dialogue.line,dialogue.answer,dialogue.reply)
 if(s.album[i])s.album[i].again=true
 else{
  s.album[i]={day:day(c)+1,choice:dialogue.choice,meal:meal.id,photo,reply:dialogue.reply}
  if(dialogue.effect==='fans')update(c,{fans:45})
  if(dialogue.effect==='trust')update(c,{trust:3})
  gain(c,12)
 }
 s.suppers++
 jot(c,'people','Rıhtımda iki kişilik sofra',guest+' · '+bagName(meal))
 const note=dialogue.effect==='fans'?' · Taraftar +45':dialogue.effect==='trust'?' · Güven +3':''
 return record(c,guest+' · '+bagName(meal)+(liked?' · En sevdiği yemek':'')+' · Yakınlık +'+bond+note+
  (s.suppers===1?' · Kıyı sofrası gömleği askında.':''))+(i===0&&meal.id===11?finishLetter(c,'breakfast'):'')
}
