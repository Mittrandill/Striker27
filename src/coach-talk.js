import {clubs} from './data.js'
import {away,opponent,skip,starter} from './career.js'
import {approaches,clubApproach,clubSystem,positionName,roleSlot,selectedApproach,selectedSystem,systems} from './formations.js'
import {footballer} from './squad.js'
import {gathering,nextBlock} from './training.js'
import {wearing} from './wardrobe.js'

const scouting=[
 'İki pasla çıkıyorlar. Biri topa giderken öbürü pas yolunu kapatsın.',
 'Stoperlerimize basacaklar. İlk pası kenara çıkarın, ters kanat boş kalacak.',
 'Topu bize bırakıp arkaya koşarlar. İki bek birden çıkmasın.'
]
const plans=[
 'Topu kaybedince en yakın oyuncu karşılasın. Arkasındaki de kademeye girsin.',
 'Kalecilerine döndükleri an basın. İlk pası kapatırsak kaleyi karşımızda buluruz.',
 'Biraz geride karşılayın. Topu kapar kapmaz kanala koşanı arayın.'
]
const duty={
 st:['Stoperi sırtına al, pası bırakıp hemen dön.','Koşunu içten başlat, stoperi çizgiye zorla.','En gerideki stoperin omzunda kal. İlk top arkana gelecek.'],
 ss:['Santrforun gerisine yaklaş. İkinci toplar senin.','Santrfor baskıya çıkınca ön liberoyu sen kapat.','İlk pası ayağına iste, sonra ters direğe koş.'],
 am:['İki hat arasına gir. Yüzünü dönüp forveti gör.','Ön liberolarını gölgene al. Kaleciye dönerlerse çık.','Topu aldığın gibi dön. Kanadın önüne bırak.'],
 cm:['Top bizdeyken açı ver. Ceza sahasına diğer içten sonra gir.','Pas kendi tarafına atıldığında öne çık. Yanındaki iç seni kapatır.','İlk pası genişe oyna. Yayın üstüne ikinci dalgada gel.'],
 wing:['Önce çizgiyi tut. Bekin bindirirse içeri kır.','Beklerine top gelirken bas. Merkezi de arkanda bırakma.','Topu kazandığımız anda çizgiyle stoper arasına koş.'],
 wide:['Bekle aranı kısa tut. Çizgiye o inerse sen içeri gir.','Beklerini çizgiye sıkıştır. İç koridoru boş bırakma.','Çizgide topu al, bir dokunuşla önüne aç.'],
 wb:['Kanadın tamamı sende. Top uzak taraftaysa arka direği kapat.','Bekleri sırtı dönük aldığında bas. Dış stoper seni kollayacak.','Stoper topu kazandığında çizgiye açıl. İlk pası sen iste.']
}
const training={
 stretch:'Ayak bileğinden başlayın. Dört hareketi birlikte bitirip tempo koşusuna geçiyoruz.',
 run:'Üç seri koşacağız. Öndekine yetişmek için hızını bir anda artırma, takımın temposunu tut.',
 rondo:'Üçe birde top sana gelmeden omzuna bak. Beş temiz pasın ardından kaleye geçiyoruz.',
 drill:'Beş topun var. Pas gelirken kalecinin ilk adımını izle. Vuruşunu ona göre seç.'
}
const first=name=>name.trim().split(/\s+/)[0]

// Preview camp on a copy, as in the lineup screen. Watching, backing
// out and repeating a briefing cannot change time, XP or attendance.
export function briefingPlan(c,mode,approach=selectedApproach(c)){
 const match=mode==='match',team=mode==='team'
 const shape=systems[selectedSystem(c)],slot=roleSlot(c.role),position=positionName(shape,slot)
 const foe=opponent(c),venue=away(c)?clubs[foe][5]:'Azure Arena'
 const own=clubs[c.club][0],name=first(c.name),shirt=wearing(c)==='kit'
 const shots=[]
 const cut=(id,duration,label,line='',speaker='')=>shots.push({id,duration,label,line,speaker})
 const heading=match?own+'  /  '+clubs[foe][0]:team?'Takım idmanı':'Soyunma odası'
 const title=match?venue+'   ·   '+shape.name:team?'Kulüp tesisleri':'Dolap '+c.num
 cut('rack',shirt&&mode!=='change'?1.43:2.59,title)
 cut('change',1.95,mode==='change'&&shirt?'Günlük kıyafet':own+'   /   '+c.num)
 if(match){
  const starting=starter(skip(structuredClone(c)))
  const rival=systems[clubSystem(foe)].name
  const coach='Adrian Cole'
  const mate=first(footballer(c.club,slot===10?7:10,c).name)
  cut('room',4.7,clubs[foe][0]+'   ·   '+rival,scouting[clubApproach(foe)],coach)
  cut('board',5.1,shape.name+'   ·   '+approaches[approach].name,plans[approach],coach)
  const run=duty[shape.roles[slot]][approach]
  cut('reaction',5.5,position+'   ·   '+(starting?'İlk 11':'57. dakika'),
   name+', '+(starting?run[0].toLocaleLowerCase('tr')+run.slice(1):'57’de giriyorsun. '+run),coach)
  cut('coach',3.6,venue,(slot===10?mate+' sana yaklaştığında duvar ol.':mate+' hareketlendiğinde pası geciktirme.')+' Hadi çocuklar!',coach)
 }else if(team){
  const s=gathering(c)
  if(!s)return null
  cut('coach',5.23,s.key==='fitness'?'Kondisyon':'Top çalışması',training[nextBlock(c,s)],'Marco Serra')
 }
 if(match||team)cut('exit',2.63,match?(away(c)?'Takım otobüsü':'Oyuncu tüneli'):'Antrenman sahası')
 return {mode,shots,heading,approach,board:['support','press','counter'][approach],out:mode!=='change'||!shirt}
}
