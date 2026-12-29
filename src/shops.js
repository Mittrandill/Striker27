import {checkOff} from './threads.js'
import {catalog,food} from './data.js'
import {kept} from './evening-stories.js'
import {day,update,pay,gain,record,before} from './career.js'

// Frontage centres, facing the pedestrian streets or the clock plaza.
// Local -Z leads from the open doorway to the counter.
export const merchants=[
 {id:'bakery',name:'Alba Bakery',sign:'ALBA BAKERY',x:-14.59,z:-4.88,angle:Math.PI/2,width:8.34,depth:5.86,style:0,color:'#953e2c',hours:[6,19],prompt:'Peynirli açma al · €45',item:10},
 {id:'books',name:'Orbit Books',sign:'ORBIT BOOKS',x:14.59,z:-4.88,angle:-Math.PI/2,width:8.34,depth:5.86,style:1,color:'#205759',hours:[8,22],prompt:'Taktik dergisi oku · €80'},
 {id:'florist',name:'Flora Bloom',sign:'FLORA BLOOM',x:-4.925,z:-32.85,angle:0,width:3.77,depth:5.67,style:1,color:'#335945',hours:[8,20],prompt:'Deve tabanı al · €430',goods:'plant'},
 {id:'sports',name:'Vector Sport',sign:'VECTOR SPORT',x:4.925,z:-32.85,angle:0,width:3.77,depth:5.67,style:2,color:'#253850',hours:[8,21],prompt:'İmzalı top al · €900',goods:'ball'},
 {id:'roastery',name:'Platform Roasters',sign:'PLATFORM ROASTERS',x:-22,z:-122,angle:0,width:4.84,depth:5.68,style:3,color:'#6c3927',hours:[5,22],prompt:'Çift espresso al · €80',item:7},
 {id:'pottery',name:'Terra Studio',sign:'TERRA STUDIO',x:22,z:-122,angle:0,width:4.68,depth:5.48,style:1,color:'#31626a',hours:[8,20],prompt:'Saksıda kaktüs al · €270',goods:'cactus'}
]
export const counterWidth=s=>s.width>5?4.26:s.width-1.034
export const opening=shop=>shop.hours.map(h=>String(h).padStart(2,'0')+'.00').join('–')
export function trading(shop,date){
 const hour=date%1440/60
 return hour>=shop.hours[0]&&hour<shop.hours[1]
}
export function localPoint(shop,x,z){
 const a=Math.sin(shop.angle),b=Math.cos(shop.angle)
 return [shop.x+x*b+z*a,shop.z+z*b-x*a]
}
export const shopStops=merchants.map(s=>[s.id,s.name,...localPoint(s,0,-1.64)])
const topics=[
 ['Ön alan baskısı',['Rakip seni kapatırken','arkasında boşluk bırakır.','Önce omzunun üzerinden','bak, sonra pası çıkar.']],
 ['Verkaç ve koşu yolları',['Pası verdikten sonra','savunmacının kör tarafına','koş. İlk dokunuşu dönüş','pasının yönüne yap.']],
 ['Dar alanda ilk kontrol',['Top gelirken vücudunu','boş alana doğru çevir.','İlk dokunuşun sana pas','verecek açı kazandırsın.']],
 ['Ters kanada oyun kurma',['Savunma bir tarafa doğru','kaydığında uzak kanada','bak. Arkadaşının önüne','oyna, hızını kesmesin.']]
]
export function dailyIssue(c){
 const n=day(c),[title,lines]=topics[n%topics.length]
 return {n,title,lines}
}
export function readingError(c,shop){
 if(!trading(shop,c.date))return shop.name+' kapalı · '+opening(shop)
 if(c.hand!=null)return 'Dergiyi almak için önce elini boşalt.'
 if(c.readIssue===day(c))return 'Bugünkü sayıyı okudun. Yarın yeni sayı gelecek.'
 if(c.cash<80)return 'Bakiyen yetersiz.'
 if(before(c)<20)return 'Maç saati yaklaştı. Kulüpteki takım otobüsüne git.'
}
export function indoors(x,z){
 return merchants.find(o=>{
  const dx=x-o.x,dz=z-o.z,a=Math.sin(o.angle),b=Math.cos(o.angle)
  const d=-(dx*a+dz*b)
  return d>0&&d<o.depth&&Math.abs(dx*b-dz*a)<o.width/2
 })
}

export function visitShop(c,s){
 if(!trading(s,c.date))return s.name+' kapalı · '+opening(s)
 if(s.item!=null){
  if(c.hand!=null)return 'Alışveriş için önce elini boşalt.'
  const [name,price,minutes]=food[s.item]
  const error=pay(c,price,minutes)
  if(error)return error
  c.hand=s.item
  if(s.item===7)c.sips=2
  return name+' aldın. F ile '+(s.item===7?'iç.':'ye.')
 }
 if(s.goods){
  const [name,,,price]=catalog[s.goods]
  const error=pay(c,price,0)
  if(error)return error
  c.bag.push(s.goods)
  record(c,s.name+' · '+name+' · −€'+price)
  return name+' eve teslim edildi. B ile yerleştir.'
 }
 const error=readingError(c,s)
 if(error)return error
 pay(c,80,20)
 c.readIssue=day(c)
 gain(c,18);update(c,{mood:4})
 const {title}=dailyIssue(c)
 record(c,'Orbit Books · '+title+' · −€80')
 kept(c,'study')
 checkOff(c,'study')
 return title+' · +18 XP · Moral +4'
}
