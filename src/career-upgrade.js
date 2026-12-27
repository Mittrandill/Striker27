import {clubs} from './data.js'
import {playerStyle} from './player-style.js'

// Only generated captions are translated. Numeric people, match, item and
// branch IDs are unchanged. Don't rewrite the manager's name, pixels, shirt,
// drafts, or an object a player has given a name.
export const worldEdition=2
const oldClubs=['Boğaziçi FK','İzmir Yıldız','Ankara Atlas','Akdeniz SK','Sarıova','Kuzeyspor','Bursa Çınar','Galata 1907']
const oldCodes=['BOĞ','İZM','ATL','AKD','SAR','KZY','BUR','GLT']
const captions={
 'Bebek Spor Kulübü':'Aster Athletic','Bebek SK':'Aster AC','BSK':'AAC','Bebek':'Aster','İstanbul':'Port Azure','Boğaz':'Azure',
 'İzmir':'Nova','Ankara':'Arden','Antalya':'Maris','Trabzon':'Northhaven','Adana':'Solara','Bursa':'Verdon',
 'Kiremit Sokak':'Terra Sokak','Kiremit Sk':'Terra Sk','Riva 27':'Riviera 27','Yamaç':'Altis','Servili':'Cypress',
 'Çınar Meydanı':'Atlas Meydanı','Çınar Çeşmesi':'Atlas Çeşmesi','Poyraz':'Breeze','Sedir':'Cedar','Çamlı Yol':'Pine Yolu',
 'Karaburun':'Cape Sol','İncirli Hisarı':'Luna Hisarı','Emek Avlusu':'Muse Avlusu','Dutlu Avlu':'Linden Avlu',
 'İğde Parkı':'Olive Parkı','Ihlamur':'Willow','Asma Parkı':'Vine Parkı','Çiçek Parkı':'Bloom Parkı',
 'İstasyon Çarşısı':'Union Çarşısı','Kıyı Kahve’ye':'Café Mira’ya','Kıyı Kahve’de':'Café Mira’da','Kıyı Kahve':'Café Mira',
 'Kıyı 27':'Bay 27','Kıyı Market':'Bay Market','Sahil Oto':'Apex Auto','Form Ev':'Form Home','Bereket':'Panora',
 'Köşe Fırını':'Alba Bakery','Limon Kitabevi’ne':'Orbit Books’a','Limon Kitabevi’nde':'Orbit Books’ta',
 'Limon Kitabevi’nin':'Orbit Books’un','Limon Kitabevi':'Orbit Books','Limon’da':'Orbit’te','Filiz Çiçek':'Flora Bloom',
 'Tribün Spor':'Vector Sport','Peron Kahvecisi':'Platform Roasters','Toprak Atölye':'Terra Studio','Dalından elma':'Taze elma',
 'Dalından':'Verde','Yamuk Kale':'Side Net','Güneş Çiftliği':'Solis Çiftliği','Güneş ailesi':'Solis ailesi',
 'Elif Güneş':'Isabel Solis','Emine Güneş':'Lucia Solis','Hasan Güneş':'Mateo Solis','Güneş limonatası':'Solis limonatası',
 'Emine’nin':'Lucia’nın','Emine':'Lucia','Hasan':'Mateo','Elif':'Isabel','Saffet Reis’ten':'Carlo Marino’dan',
 'Saffet Reis’in':'Carlo Marino’nun','Saffet Reis’i mi':'Carlo Marino’yu mu','Saffet Reis':'Carlo Marino','Saffet':'Carlo','Reis':'Carlo',
 'İdil Erguvan':'Iris Vega','İdil':'Iris','Cem':'Bruno','Emre':'Noah','Dilan':'Maya','Orhan':'Frank','Fuat':'Marco',
 'Emir’i':'Luca’yı','Emir’e':'Luca’ya','Emir':'Luca','Defne’yi':'Sofia’yı','Defne de':'Sofia da','Defne':'Sofia',
 'Selim':'Adrian','Ece’yi':'Eva’yı','Ece':'Eva','Can':'Diego','Tarçın mı':'Mochi mi','Tarçın da':'Mochi de',
 'Tarçın’ın':'Mochi’nin','Tarçın’ı':'Mochi’yi','Tarçın’a':'Mochi’ye','Tarçın':'Mochi'
}
function refreshCaptions(c){
 const words=new Map(Object.entries(captions))
 for(const [i,team] of clubs.entries()){
  words.set(oldClubs[i],team[0])
  words.set(oldCodes[i],team[1])
 }
 const pattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+[...words.keys()].sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\p{N}])','gu')
 const pieces=new Set([...(c.mavi?.lamps||[]),c.mavi?.draft,c.mavi?.firing].map(p=>p?.name).filter(Boolean))
 function refresh(s){
  if(typeof s!=='string')return s
  return s.split(' · ').map(part=>pieces.has(part)||pieces.has(part.replace(/ fırında$/,''))?part:
   part.replace(pattern,name=>words.get(name)).replaceAll('₺','€')).join(' · ')
 }
 if(Array.isArray(c.news))c.news=c.news.map(refresh)
 for(const thread of c.chats||[])for(const row of thread)if(Array.isArray(row)){
  for(let i=0;i<Math.min(3,row.length);i++)row[i]=refresh(row[i])
 }
 for(const notes of Object.values(c.diary||{}))for(const note of notes){
  note.title=refresh(note.title)
  note.detail=refresh(note.detail)
 }
 for(const card of c.postcards?.photos||[])card.name=refresh(card.name)
 for(const memory of Object.values(c.shore?.album||{}))if(memory?.reply)memory.reply=refresh(memory.reply)
}
export function upgradeCareer(c){
 if(!c||!c.name||typeof c.name!=='string'||!clubs[c.club]||!Array.isArray(c.stats))return null
 // Retire the saved lighting preview. It could leave the sun at noon overnight.
 if(c.climate?.time!=null)delete c.climate.time
 if(c.appearance)c.appearance=playerStyle(c.appearance)
 if((c.worldEdition??1)<worldEdition){
  refreshCaptions(c)
  c.worldEdition=worldEdition
 }
 return c
}
