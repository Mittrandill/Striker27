import {lookout,scenicStop} from './valley-layout.js'
import {arcade,grocery,withinShop} from './retail-layout.js'
import {pressAt} from './lemonade.js'
import {breakAt} from './sun-crew.js'
import {catalog,food} from './data.js'
import {outfit,owns,wear} from './wardrobe.js'
import {goods,buyProduce} from './shore.js'
import {pay,record} from './career.js'

export const eastStops=[
 ['mall','Altis AVM · Ana giriş',134,-76],
 ['supermarket','Panora Süpermarket',89,-77],
 ['parking','Altis · Büyük otopark',112,-54],
 ['cemetery','Cypress Mezarlığı',280,-104],
 ['clubParking','Kulüp otoparkı',-72,-47.3],
 ['farm','Solis Çiftliği',443,-82],
 ['farmStand','Solis · Ürün tezgâhı',450,-83],
 ['lemonPress','Solis · Limonata presi',pressAt.x,pressAt.z],
 ['teamBreak','Kulüp · Yedek kulübesi',breakAt.x,breakAt.z],
 ['barn','Solis · Hayvan ağılları',410,-85],
 ['cows','Solis · İnek ahırı',403,-88.5],
 ['hens','Solis · Tavuk kümesi',419,-88.5],
 ['orchard','Solis · Limon bahçesi',477,-101],
 ['vegetables','Solis · Sebze tarlası',465,-82],
 ['ihlamur','Willow Parkı',112,-107],
 ['windmill','Cypress · Yel değirmeni',lookout.x,lookout.z],
 ['aqueduct','Cypress · Vista Seyir Yeri',scenicStop.x,scenicStop.z]
]
export const floors=['Giyim ve aksesuar','Teknoloji ve ev','Spor ekipmanları']
export {floorHeight} from './retail-layout.js'
export const inMall=(x,z)=>withinShop(arcade,x,z)
export const inSupermarket=(x,z)=>withinShop(grocery,x,z)
export const levelAt=c=>inMall(c.x,c.z)&&[1,2].includes(c.mallFloor)?c.mallFloor:0
export const stores=[
 [{name:'Breeze',type:'outfit',stock:['breeze','rain']},{name:'Thread',type:'outfit',stock:['suit','rain','breeze']}],
 [{name:'Pixel',type:'gear',stock:['console','tv','light']},{name:'Casa Studio',type:'gear',stock:['coffee','desk','fridge']}],
 [{name:'Kit 27',type:'gear',stock:['ball','case']},{name:'Tempo',type:'gear',stock:['bike','weights']}]
]
export const market={name:'Panora',type:'market',stock:['veg','eggs','lemon','kibble',1,4,9,10]}
export function department(c,id){
 if(id==='supermarket'&&inSupermarket(c.x,c.z))return market
 if(!inMall(c.x,c.z))return
 if(id==='shopWest'||id==='shopEast')return stores[levelAt(c)][+(id==='shopEast')]
}
export function product(c,shop,key){
 if(!shop.stock.includes(key))return
 if(shop.type==='outfit'){
  const item=outfit(key)
  return {...item,owned:owns(c,item)}
 }
 if(shop.type==='market'){
  if(typeof key==='number')return {name:food[key][0],price:food[key][1],description:'Yanına al · F ile tüket'}
  return {...goods[key],description:'Mutfak çantasına ekle'}
 }
 return {name:catalog[key][0],price:catalog[key][3],description:'Evine teslim · B ile yerleştir'}
}
export function purchase(c,id,key){
 const shop=department(c,id)
 if(!shop||!shop.stock.includes(key))return
 if(shop.type==='outfit')return wear(c,key,shop)
 if(shop.type==='market')return typeof key==='string'?buyProduce(c,key,1,shop.name):undefined
 const [name,,,price]=catalog[key]
 const error=pay(c,price,0)
 if(error)return error
 c.bag.push(key)
 return record(c,shop.name+' · '+name+' evine teslim edildi. Evde B ile yerleştir.')
}
