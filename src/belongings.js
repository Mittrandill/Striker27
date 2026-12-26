import {crateName} from './lemonade.js'
import {catalog,food} from './data.js'
import {update} from './career.js'
import {recipeFor,bagName} from './shore.js'

import {coffees,espresso} from './drinks.js'
export {espresso}
export const capacity=6
export function held(c){
 if(c.hand==null)return null
 if(c.portion?.id===c.hand)return c.portion
 return c.hand===espresso?{id:espresso,sips:c.sips??2,...(c.brew?{brew:c.brew}:{})}:{id:c.hand}
}
export function hold(c,item){
 c.hand=item?.id??null
 if(item?.grade!=null)c.portion=item
 else delete c.portion
 if(c.hand===espresso)c.sips=item.sips??2
 else delete c.sips
 if(c.hand===espresso&&item.brew&&coffees[item.brew])c.brew=item.brew
 else delete c.brew
}
export function itemName(item){
 if(item.crate)return crateName(item.crate)+' · 3 şişe'
 if(item.goods)return catalog[item.goods][0]
 if(item.id===espresso)return item.sips&&item.brew?(item.sips===1?'Yarım ':'')+coffees[item.brew].name:
  ['Boş bardak','Yarım espresso','Çift espresso'][item.sips]
 if(recipeFor(item))return bagName(item)
 return food[item.id][0]
}
export function sip(c){
 if(c.hand!==espresso||!held(c).sips)return false
 c.sips=held(c).sips-1
 const effect=coffees[c.brew||0].effect
 update(c,Object.fromEntries(Object.entries(effect).map(([key,value])=>[key,value/2])))
 return true
}
export function transfer(c,action,index){
 const trunk=c.car.cargo
 if(action==='take'){
  const item=trunk[index]
  if(!item)return
  if(item.crate){
   if(c.farm?.case)return 'Önce şu anki kasanı paylaş.'
   ;(c.farm??={}).case=item.crate
   delete c.farm.stowed
  }else if(item.goods)c.bag.push(item.goods)
  else{
   if(c.hand!=null)return 'Önce elini boşalt.'
   hold(c,item)
  }
  trunk.splice(index,1)
  return itemName(item)+' bagajdan alındı.'
 }
 if(trunk.length>=capacity)return 'Bagaj dolu.'
 if(action==='crate'&&c.farm?.case){
  trunk.push({crate:c.farm.case})
  delete c.farm.case
  delete c.farm.stowed
 }else if(action==='store'&&c.hand!=null){
  trunk.push(held(c));hold(c,null)
 }else if(action==='pack'&&c.bag[index]){
  trunk.push({goods:c.bag.splice(index,1)[0]})
 }else return
 return itemName(trunk.at(-1))+' bagaja kondu.'
}
