import {findOrder,orders} from './commissions.js'
import {lampById} from './throwing.js'
import {crafts} from './blue-hour.js'
import {signIds,banners,matchLetter} from './farm-tickets.js'
import {jot} from './diary.js'

// Morning delivery depends on the signed sketch or the final whistle.
// Jumping days or moving a save cannot redeliver mail.
export const mailTime=sign=>(Math.floor(sign.at/1440)+1)*1440+420
export function cardAt(c,id){
 if(signIds.includes(id)){
  const v=c.farm?.letters?.[id]
  if(!v||signIds[v.sign]!==id||c.date<mailTime(v))return
  return {id,visit:v,sign:v,arrival:mailTime(v),title:banners[v.sign],
   sender:'Isabel Solis',message:matchLetter(v),subject:'Azure Arena · '+banners[v.sign]}
 }
 const order=findOrder(id)
 const sign=order&&c.mavi?.signs?.[id]
 if(!sign||c.date<mailTime(sign))return
 const piece=lampById(c,sign.id)
 if(piece)return {id,order,sign,piece,arrival:mailTime(sign),title:order.title,
  sender:order.shop.name,message:order.installed,subject:piece.name}
}
export function matchPost(c){
 if(!c.farm?.letters)return []
 return signIds.map(id=>cardAt(c,id)).filter(Boolean)
}
export function postbag(c){
 const list=matchPost(c)
 if(c.mavi?.signs)for(const o of orders){
  const card=cardAt(c,o.id)
  if(card)list.push(card)
 }
 return list.sort((a,b)=>a.sign.at-b.sign.at)
}
export function unreadShopCards(c){
 if(!c.mavi?.signs)return 0
 let count=0
 for(const o of orders){
  const sign=c.mavi.signs[o.id]
  if(sign&&!sign.read&&c.date>=mailTime(sign))count++
 }
 return count
}
export function unreadCards(c){
 let count=unreadShopCards(c)
 if(c.farm?.letters)for(const id of signIds){
  const v=c.farm.letters[id]
  if(v&&!v.read&&c.date>=mailTime(v))count++
 }
 return count
}
export function readCard(c,id){
 const card=cardAt(c,id)
 if(!card||card.sign.read)return false
 card.sign.read=Math.floor(c.date)
 jot(c,'envelope',card.sender+' · '+card.subject,card.message)
 return true
}
export function frameCard(c,id){
 if(!cardAt(c,id)?.sign.read)return false
 const m=crafts(c)
 m.print=m.print===id?'':id
 if(c.postcards)c.postcards.pin=0
 return true
}
export const framed=c=>c.mavi?.print?cardAt(c,c.mavi.print):undefined
