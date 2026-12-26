import {cash} from './data.js'
import {before,advance,gain,update,record,day} from './career.js'
import {crafts,glass,bagSize,availablePot} from './blue-hour.js'
import {distance,pots} from './kayak.js'
import {lampById,motifs,glazes,cleanName} from './throwing.js'
import {merchants,opening,trading,indoors} from './shops.js'
import {jot} from './diary.js'

// The shop buys a drawing for a single reproduction. The signed original
// keeps its location, and each design can appear on only one storefront.
export const orders=[
 {
  id:'bakery',price:170,colors:[1],title:'İlk ekmek',
  line:'Gün doğmadan işe gelenler kapıyı seçemiyor. Şu açmanın üstündeki kızıllığı camda yakalayabilir misin?',
  offer:'Sabaha karşı kepengi açtığımda önce bu yanacak. Hatta ekmeği bekleyenler için önüne bir tabure koyarım.',
  installed:'Daha hava aydınlanmadan biri ışığı görüp kapıyı çaldı. “Bu saatte sıcak ekmek olur mu?” İlk somunu ona verdim.'
 },
 {
  id:'florist',price:215,colors:[0],motif:0,title:'İğde yaprağı',
  line:'İğdenin ilk yapraklarını hatırlıyor musun? Rüzgârda dönünce bir yüzü maviye çalar. Çiçeklerin üstüne öyle bir ışık istiyorum.',
  offer:'Akşam demetleri toplarken son yapraklar da kaldırıma düşer şimdi. Sen bırak bu çizimi bana.',
  installed:'Dün kaldırıma bir avuç turkuaz yaprak düştü. Komşu süpürgeyle geldi. İkimiz de anca rüzgâr esince anladık.'
 },
 {
  id:'books',price:260,colors:[2],motif:1,rows:2,title:'Satır arası',
  line:'Kapağın arasında unutulmuş bir ayraç buldum. Lacivert baklavalarla dolu. İki sıra camla şu köşeyi bir okuma yerine çevirsek?',
  offer:'Çizgileri tam sayfa arasındaki gibi. Nermin Usta’ya gidecek ilk iş bu çizim. Adını da pirince kazıtırım.',
  installed:'Kapanıştan sonra bile biri gelip o ışığın altında kitabının son sayfasını okuyor.'
 },
 {
  id:'sports',price:325,colors:[1,0],glaze:4,neck:true,title:'Gece maçı',
  line:'Bizim ilk kupanın ağzı dardı. Gece maçından dönünce üstüne sokağın ışıkları düşerdi. Vitrine bir benzerini yapalım mı?',
  offer:'Bak, iki takımın rengi de var. Formayı almaya gelen çocuklar artık kapıyı kaçırmaz.',
  installed:'Çocuklar fenerin gölgesini kale direği yaptı. Sen gelene kadar kimse havadan oynamayacak, söz aldım.'
 },
 {
  id:'roastery',price:390,colors:[0,1,2],motif:2,broad:true,title:'Son tren',
  line:'Son seferden inenler vapura yetişemiyor. Karşıda kahvemiz var diye üç renkle işaret verelim. Denizdeki yuvarlak pencereler gibi olsun.',
  offer:'Kışın camlar buğulanınca bile karşı raydan görünür bu. Çizim sende kalsın, kalıbı ustaya götürürüm.',
  installed:'Son trenden el salladılar dün. Camdaki üç rengi bizimkiler artık ezbere biliyor.'
 }
].map(o=>({...o,shop:merchants.find(m=>m.id===o.id)}))
export const displayMinutes=10,artisanGoal=3
export const findOrder=id=>orders.find(o=>o.id===id)
export const ordersDone=c=>orders.filter(o=>c.mavi?.signs?.[o.id]).length
export const completeCollection=c=>orders.every(o=>c.mavi?.signs?.[o.id])
export function boatInlay(c){
 if(!completeCollection(c)||c.mavi.plain)return null
 const designs=orders.map(o=>lampById(c,c.mavi.signs[o.id].id))
 return designs.every(Boolean)?designs:null
}
export const pinnedOrder=c=>findOrder(c.mavi?.tracking)
export const usedBy=(c,id)=>orders.find(o=>c.mavi?.signs?.[o.id]?.id===id)
export function follow(c,id){
 const m=crafts(c)
 if(!id){m.tracking='';return true}
 if(!findOrder(id)||m.signs?.[id])return false
 m.tracking=id
 return true
}

export function spec(order,piece){
 const tests=order.colors.map(i=>[glass[i].name,!!piece?.beads.includes(i)])
 if(order.rows)tests.push(['En az '+order.rows+' sıra',piece?.beads.length>=order.rows])
 if(order.glaze!=null)tests.push([glazes[order.glaze].name+' sır',piece?.glaze===order.glaze])
 if(order.motif!=null)tests.push([motifs[order.motif]+' motifi',piece?.motif===order.motif])
 if(order.neck)tests.push(['Ağız en çok 19 cm',Math.round(piece?.r.at(-1))<=95])
 if(order.broad)tests.push(['Gövde en az 26 cm',!!piece?.r.some(v=>Math.round(v)>=130)])
 return tests
}
export const fits=(order,piece)=>!!piece&&spec(order,piece).every(([,ok])=>ok)
export function samples(c,order){
 if(!order)return []
 return crafts(c).lamps.filter(p=>!usedBy(c,p.id)&&fits(order,p))
}
// Some drawings require more rows than distinct colours. Once each
// requested colour is present, any leftover glass can fill those rows.
export function materials(c,order){
 const stash=crafts(c).glass
 const colors=order.colors.filter(i=>!stash[i])
 const extra=Math.max(0,(order.rows||0)-bagSize(c)-colors.length)
 return {colors,extra,complete:!colors.length&&!extra}
}
export function nextBasket(c,order,from){
 const {colors,extra,complete}=materials(c,order)
 if(complete)return -1
 let found=-1,nearest=Infinity,required=false
 for(const [i,p] of pots.entries()){
  if(!availablePot(c,i)||!extra&&!colors.includes(p.glass))continue
  // Prefer a required colour even if an optional row is still empty.
  const d=distance(p,from),needed=colors.includes(p.glass)
  if(needed&&!required||needed===required&&d<nearest){
   found=i;nearest=d;required=needed
  }
 }
 return found
}
export function saleIssue(c,order,piece){
 if(!order||!piece||lampById(c,piece.id)!==piece)return 'Önce atölyeden kendi fenerini al.'
 if(c.mavi?.signs?.[order.id])return 'Bu vitrinde tasarımın var.'
 if(usedBy(c,piece.id))return 'Bu çizimi başka dükkâna verdin.'
 if(!fits(order,piece))return 'Cam veya biçim siparişe uymuyor.'
 const shop=order.shop
 if(c.place!=='street'||indoors(c.x,c.z)!==shop)return shop.name+' tezgâhına git.'
 if(!trading(shop,c.date))return shop.name+' kapalı · '+opening(shop)
 if(c.date%1440+displayMinutes>=shop.hours[1]*60)return 'Birazdan kapatıyoruz. Yarın bekleriz.'
 if(c.riding||c.driving||c.swim||c.outing||c.hand!=null)return 'Çizimini sunmak için yaya, yalnız ve ellerin boş olmalı.'
 if(before(c)<displayMinutes)return 'Maç vakti yaklaştı.'
}
export function signOff(c,order,piece){
 if(!orders.includes(order)||saleIssue(c,order,piece))return
 const m=crafts(c),price=order.price
 m.signs??={}
 advance(c,displayMinutes)
 m.signs[order.id]={id:piece.id,at:Math.floor(c.date)}
 if(m.tracking===order.id)m.tracking=''
 update(c,{cash:price,mood:4})
 m.royalties=(m.royalties||0)+price
 const unlocked=ordersDone(c)===artisanGoal
 if(unlocked)m.stencil=piece.id
 if(c.dates.studioSale!==day(c)){
  c.dates.studioSale=day(c)
  gain(c,10)
 }
 const completed=completeCollection(c)
 const gift=unlocked?' · Mavi Saat tişörtü dolabında.':completed?' · Saffet Reis kanona beş desen işledi.':''
 const text=order.shop.name+' · '+cleanName(piece.name)+' · +'+cash(price)+gift
 jot(c,'wallet',order.title,text)
 return record(c,text)
}
