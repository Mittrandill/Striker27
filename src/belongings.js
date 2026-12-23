import {catalog,food} from './data.js'
import {update} from './career.js'

export const espresso=7
export const capacity=6
export function held(c){
 if(c.hand==null)return null
 return c.hand===espresso?{id:espresso,sips:c.sips??2}:{id:c.hand}
}
export function hold(c,item){
 c.hand=item?.id??null
 if(c.hand===espresso)c.sips=item.sips??2
 else delete c.sips
}
export function itemName(item){
 if(item.goods)return catalog[item.goods][0]
 if(item.id===espresso)return ['Boş bardak','Yarım espresso','Çift espresso'][item.sips]
 return food[item.id][0]
}
export function sip(c){
 if(c.hand!==espresso||!held(c).sips)return false
 c.sips=held(c).sips-1
 const effect=food[espresso][3]
 update(c,Object.fromEntries(Object.entries(effect).map(([key,value])=>[key,value/2])))
 return true
}
export function transfer(c,action,index){
 const trunk=c.car.cargo
 if(action==='take'){
  const item=trunk[index]
  if(!item)return
  if(item.goods)c.bag.push(item.goods)
  else{
   if(c.hand!=null)return 'Önce elini boşalt.'
   hold(c,item)
  }
  trunk.splice(index,1)
  return itemName(item)+' bagajdan alındı.'
 }
 if(trunk.length>=capacity)return 'Bagaj dolu.'
 if(action==='store'&&c.hand!=null){
  trunk.push(held(c));hold(c,null)
 }else if(action==='pack'&&c.bag[index]){
  trunk.push({goods:c.bag.splice(index,1)[0]})
 }else return
 return itemName(trunk.at(-1))+' bagaja kondu.'
}
