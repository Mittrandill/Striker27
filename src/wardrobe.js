import {cash} from './data.js'
import {record} from './career.js'
import {stamps} from './letters.js'
import {ordersDone,artisanGoal} from './commissions.js'
import {merchants,trading,opening} from './shops.js'

export const sports=merchants.find(s=>s.id==='sports')
export const clothes=[
 {id:'ferry',model:'tee',name:'İlk vapur',description:'Vapur baskılı pamuklu tişört, açık kot ve bez ayakkabı.',colors:['#203538','#b1c6d8','#d78b48']},
 {id:'brick',model:'red',name:'Terra Sokak',description:'İnce kapüşonlu, koyu kot ve bağcıklı ayakkabı.',colors:['#a83826','#2d3843','#4c6293']},
 {id:'kit',name:'Kulüp forması',description:'İsmin, numaran ve takım renklerin. Kulüpteki dolabından da giyebilirsin.',colors:['#1a2640','#b6ee43','#eceada']},
 {id:'sail',model:'tee',name:'Carlo’nun hediyesi',description:'Çift çizgili denizci tişörtü. Eteğinde küçük bir çapa var.',colors:['#f8e6bd','#244e66','#bf542e'],unlock:c=>c.shore?.released>0,hint:'Tuttuğun bir balığı denize geri bırak.'},
 {id:'breeze',model:'track',name:'Breeze',description:'Mavi beyaz rüzgârlık, düz kesim kot ve beyaz spor ayakkabı.',colors:['#16489b','#edecea','#1b2226'],price:740},
 {id:'rain',model:'denim',name:'Yağmur sonrası',description:'Kapüşonlu koyu mont, kanvas pantolon ve bilekli spor ayakkabı.',colors:['#232832','#b7b8b6','#604645'],price:1190},
 {id:'linen',model:'grey',name:'Kıyı sofrası',description:'Düğmeli gömlek, deri kemer ve kum rengi pantolon.',colors:['#888882','#ddc597','#693722'],unlock:c=>c.shore?.suppers>0,hint:'Rıhtımda ilk sofranı kur.'},
 {id:'suit',model:'suit',name:'Deplasman',description:'Lacivert takım elbise, beyaz gömlek ve kravat.',colors:['#20263c','#faf5ea','#594857'],price:1970},
 {id:'post',model:'tee',name:'Son Sefer',description:'Köprünün ardında gün batımı. Pamuklu tişörtün üzerinde bir hatıra pulu.',colors:['#8b382d','#edbb76','#132d38'],unlock:c=>stamps(c)>=3,hint:'Mesajlar’da üç mahalle pulu topla.'},
 {id:'craft',model:'tee',name:'Mavi Saat',description:'Gece mavisi pamuk. Önünde cam fener, sırtında koyun yıldızları.',colors:['#122c4a','#7acfb7','#f0b250'],unlock:c=>ordersDone(c)>=artisanGoal,hint:'Kıyı Defteri’nde üç vitrin siparişini tamamla.'},
 {id:'support',model:'tee',name:'Tribün forması 27',description:'Kulüp arması, kontrast çizgiler ve 27 numara. Jean ve bez ayakkabıyla.',colors:['#122942','#bdf852','#f3e6bd'],price:165,venue:true}
]
export const outfit=id=>clothes.find(o=>o.id===id)
export const owns=(c,o)=>!!o&&(o.unlock?o.unlock(c):!o.price||!!c.closet?.includes(o.id))
// Older careers keep their club colours until the first trip to the rack.
export const wearing=c=>owns(c,outfit(c.outfit))?c.outfit:'kit'
export const streetwear=c=>c.streetwear!=='kit'&&owns(c,outfit(c.streetwear))?c.streetwear:'ferry'
export function wear(c,id,store=false,stencil){
 const o=outfit(id)
 if(!o)return
 if(c.hand!=null)return 'Önce elini boşalt.'
 let note=o.name+' giydin.'
 if(!owns(c,o)){
  if(o.unlock)return o.hint
  if(o.venue&&(!store?.arena||c.place!=='arena'))return 'Bu formayı Azure Arena mağazasında bulabilirsin.'
  if(!store)return 'Bu kombini Vector Sport’ta bulabilirsin.'
  if(store===true&&!trading(sports,c.date))return sports.name+' kapalı · '+opening(sports)
  if(c.cash<o.price)return 'Bakiyen yetersiz.'
  if(o.venue)c.supportClub=c.club
  c.cash-=o.price
  ;(c.closet??=[]).push(id)
  note=record(c,(store.name||sports.name)+' · '+o.name+' · −'+cash(o.price))
 }
 if(id==='craft'&&(stencil===0||c.mavi.lamps.some(p=>p.id===stencil)))c.mavi.stencil=stencil
 if(o.id==='kit'&&wearing(c)!=='kit')c.streetwear=wearing(c)
 c.outfit=o.id
 return note
}
