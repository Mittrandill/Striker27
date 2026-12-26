// In town +X is east, -Z is north. A route ends at the interaction point
// itself, sometimes only a few cm from the last walkable grid cell.
export const bearing=(a,b)=>Math.atan2(b[0]-a[0],a[1]-b[1])
const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export const routeLength=line=>line.reduce((s,p,i)=>i?s+distance(line[i-1],p):0,0)
export function nextTurn(line){
 let metres=0,prev=line[0]
 for(let i=1;i<line.length-1;i++){
  const bend=line[i],next=line[i+1]
  const d=distance(prev,bend)
  if(d<.66)continue
  metres+=d
  const angle=bearing(bend,next)-bearing(prev,bend)
  const turn=Math.atan2(Math.sin(angle),Math.cos(angle))
  prev=bend
  if(distance(bend,next)<1.02||Math.abs(turn)<.42)continue
  return {metres:Math.max(1,Math.round(metres)),way:Math.abs(turn)>2.57?'geri dön':turn>0?'sağa dön':'sola dön'}
 }
}

const special={farm:'çiftlik köy aile traktör güneş kırsal ev',farmStand:'tezgah çiftlik yumurta sebze meyve çiftçi',
 lemonPress:'limonata pres sıkacak emine güneş şişe çiftlik kasa',teamBreak:'takım molası limonata kulübe fotoğraf söz idman',
 cows:'inek süt ot yemlik çiftlik',hens:'yumurta kümes tavuk çiftlik',
 barn:'çiftlik hayvan tavuk koyun inek ahır kümes yem',orchard:'meyve çiftlik hasat limon ağaç',vegetables:'sebze çiftlik hasat domates biber tarla',
 teamBus:'deplasman takım otobüsü maç',clubParking:'otopark araç',mall:'alışveriş merkezi giyim teknoloji ekipman spor mağaza',
 supermarket:'süper market alışveriş gıda',cemetery:'mezarlık kabristan',parking:'otopark park araç',
 rod:'olta balık saffet reis rıhtım iskele',supper:'yemek randevu sofra rıhtım arkadaş',
 evening:'mavi saat turkuaz camlı fener deniz ışık akşam arkadaşlar buluşma sahil',
 kiln:'çömlek vazo toprak atölye çark seramik fener deniz camı mavi saat gar',
 kayak:'kano kürek plaj yüzme deniz camı sepet fener deniz feneri mavisaat mavi saat',
 ferry:'vapur tekne boğaz gezi tur iskele martı gemi',
 cat:'kedi mama',grocer:'manav market sebze kedi maması',home:'evim dolap fesleğen uyku',
 books:'defne sergi kitap',sports:'kıyafet forma giyim',gym:'pulse fitness spor salon egzersiz',
 stadium:'maç arena',station:'tren',bus:'otobüs',workshop:'tamir garaj servis',petrol:'yakıt benzin pompa',
 car:'araba otomobil',club:'antrenman tesisleri',team:'antrenman kulüp hoca saha takım',freeKick:'serbest vuruş şut baraj',cafe:'kahve kafe içecek barista iş vardiya',store:'eşya dekorasyon'}
export const normal=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
export const keywords=(id,name)=>normal(name+' '+(special[id]||''))
export const matches=(text,search)=>normal(search).trim().split(/\s+/).every(word=>text.includes(word))
export function category(id){
 if(['mall','supermarket','farmStand','orchard','vegetables','barn','cows','hens','lemonPress'].includes(id))return 'life'
 if(['teamBus','clubParking','parking'].includes(id))return 'go'
 if(['rod','supper','grocer','cat','bakery','books','fruit','juice','roastery','home','sports','cafe','store','florist','pottery','kiln','evening'].includes(id))return 'life'
 if(['gym','club','stadium','court','team','teamBreak','freeKick','rondo','slalom','pool','sea','beach'].includes(id))return 'sport'
 if(['cycle','bus','station','ferry','kayak','petrol','workshop','car'].includes(id))return 'go'
 return 'town'
}
