import {byId} from './cast-list.js'

// Match an international shop sign, a Turkish trade, or the person behind
// the counter. Residents who frequent that location also appear in the book.
const trades=[
 [200,'fırın ekmek unlu mamuller'],[201,'liman kitabevi kitapçı kitap'],
 [202,'çiçekçi çiçek bitki'],[203,'spor mağazası forma krampon'],
 [204,'kahveci istasyon peron espresso'],[205,'atölye seramik çömlek cam'],
 [206,'manav meyve sebze'],[231,'kafe kahve barista yemek'],
 [240,'benzin market akaryakıt istasyon'],[241,'oto sanayi servis tamirci'],
 [250,'süpermarket market alışveriş'],[731,'çiftlik bostan tarla hayvan']
]
const tags=new Map(trades.map(([id,words])=>[byId.get(id).place,words]))
const hosts=new Map(trades.map(([id])=>{
 const {name,place}=byId.get(id)
 return [place,byId.get(id).job+' '+name]
}))
for(const id of [242,251,732,733]){
 const {name,place,job}=byId.get(id)
 hosts.set(place,hosts.get(place)+' '+name+' '+job)
}

export const normalizeWords=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
export const tradeAt=place=>tags.get(place)||''
export function searchVenue(name){
 const place=name.split(' · ')[0]
 return tradeAt(place)+' '+(hosts.get(place)||'')
}
