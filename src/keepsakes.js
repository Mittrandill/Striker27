import {findOrder,orders} from './commissions.js'
import {lampById} from './throwing.js'
import {jot} from './diary.js'

// Delivery is derived from the stamped drawing. Jumping days, sleeping,
// or moving a save to another machine cannot deliver a second copy.
export const mailTime=sign=>(Math.floor(sign.at/1440)+1)*1440+420
export function cardAt(c,id){
 const order=findOrder(id)
 const sign=order&&c.mavi?.signs?.[id]
 if(!sign||c.date<mailTime(sign))return
 const piece=lampById(c,sign.id)
 if(piece)return {id,order,sign,piece,arrival:mailTime(sign)}
}
export function postbag(c){
 if(!c.mavi?.signs)return []
 return orders.map(o=>cardAt(c,o.id)).filter(Boolean).sort((a,b)=>a.sign.at-b.sign.at)
}
export function unreadCards(c){
 if(!c.mavi?.signs)return 0
 let count=0
 for(const o of orders){
  const sign=c.mavi.signs[o.id]
  if(sign&&!sign.read&&c.date>=mailTime(sign))count++
 }
 return count
}
export function readCard(c,id){
 const card=cardAt(c,id)
 if(!card||card.sign.read)return false
 card.sign.read=Math.floor(c.date)
 jot(c,'envelope',card.order.shop.name+' · '+card.piece.name,card.order.installed)
 return true
}
export function frameCard(c,id){
 if(!cardAt(c,id)?.sign.read)return false
 c.mavi.print=c.mavi.print===id?'':id
 if(c.postcards)c.postcards.pin=0
 return true
}
export const framed=c=>c.mavi?.print?cardAt(c,c.mavi.print):undefined
