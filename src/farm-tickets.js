import {jot} from './diary.js'
import {clubs} from './data.js'

export const banners=['Bizim çocuk','Solis seninle','Burası senin evin']
export const signIds=banners.map((_,i)=>'stand'+i)
const validSign=i=>Number.isInteger(i)&&i>=0&&i<banners.length
export const canInvite=c=>Number.isInteger(c.farm?.shared)&&c.farm.shared>=0&&!c.farm.ticket&&
 (!c.farm.visit||c.farm.shared>c.farm.visit.shared)

export function inviteFarm(c,sign){
 if(!canInvite(c)||!validSign(sign))return false
 c.farm.ticket={issued:c.date,sign}
 jot(c,'cup','Kale arkasında üç kişilik yer','Solis ailesi oynayacağım ilk iç saha maçına geliyor. Pankartı Isabel boyayacak.')
 return true
}
export const onList=(c,away,quick)=>!quick&&!away&&validSign(c.farm?.ticket?.sign)

export function rememberVisit(c,r){
 const ticket=c.farm?.ticket
 if(!validSign(ticket?.sign))return
 const v=c.farm.visit={
  sign:ticket.sign,shared:c.farm.shared,club:c.club,number:c.num,season:c.season,
  at:c.date,foe:r.foe,score:r.score.slice(),goals:r.goals,assists:r.assists,forfeit:!!r.forfeit
 }
 // The three prints commemorate the first full match for each banner.
 // Preserve match-day details across transfers and subsequent visits.
 const id=signIds[v.sign]
 if(!v.forfeit&&!c.farm.letters?.[id]){
  ;(c.farm.letters??={})[id]={...v,round:c.round,name:c.name}
  v.posted=true
 }
 delete c.farm.ticket
 jot(c,'cup','Kale arkasında Solis ailesi',clubs[v.club][1]+'  '+v.score.join(' – ')+'  '+clubs[v.foe][1]+' · '+afterGame(v,2))
 return v
}

export function matchLetter(v){
 if(v.goals)return 'Golünden sonra üçümüz birden ayağa fırladık. Babamın çayını saymazsak her şey yerli yerinde. Bu da o anın çizimi.'
 if(v.assists)return 'Sen pası atınca babam gol diye ayağa kalktı. Hepimizden önce gördü. O pası unutmamak için bu kartı sakla.'
 if(v.score[0]>v.score[1])return 'Stadın ışıkları söndü, biz hâlâ marş söylüyorduk. Pankartı annem katladı, ben de bu kartı çizdim.'
 if(v.score[0]===v.score[1])return 'Son düdükten sonra da bir süre kaldık. Boş sahayı çizecektim. Sonra tribünü yeniden doldurdum.'
 return 'Pankartı dönüşte de indirmedik. Arkasına skoru yazalım dedi babam. Beraber orada olduğumuzu da hatırla.'
}

export function afterGame(v,i){
 const [ours,theirs]=v.score
 if(v.forfeit)return ['Canını sıktığını yüzünden okudum. Bir dahaki sefere son düdüğe kadar kalalım.','Pankartı topladık. Isabel “Seneye de getiririz” diyor.','Seni sahada biraz daha görmek isterdim. Biz yine geliriz.'][i]
 if(v.goals)return ['Gol atınca Mateo elindeki çayı döktü. Üstüm başım çay oldu, hâlâ gülüyorum.',
  'Sen ağları havalandırınca Lucia bir sıçradı, elimdeki çay uçtu gitti.',
  'Golünü görünce öyle bağırmışım ki sabah kümeste sesim çıkmadı.'][i]
 if(v.assists)return ['Golü atan arkadaşınla bir ara buraya gelin. Öyle pası veren de atan da limonatayı hak etti.',
  'Top daha ayağından çıkar çıkmaz gol dedim. Adamını nasıl gördün oradan?',
  'Senin pası herkes konuştu dönüşte. Bizim sırada bir çocuk aynısını deneyecekmiş.'][i]
 if(ours>theirs)return ['Eve kadar formalarla yürüdük. Geçen arabalar korna çaldı.','Dönüşte maçı radyodan bir daha dinledik. Böyle galibiyet unutulmaz.','Maçı aldınız ya, babam pankartı traktörün önüne asacaktı.'][i]
 if(ours===theirs)return ['Hakem bir dakika daha oynatsa sanki o gol gelecekti.','Son düdüğe kadar oturmadım. Bir top daha gelse alırdınız maçı.','Yanımızdaki amca bir gol için bütün maç aynı yerde dikildi. Benim de ayaklarım ağrıdı.'][i]
 return ['Skora bakıp da başını eğme. Ön sırada senin için üç kişi vardı.',
  'Pankartı maç bitince de indirmedik. Bir dahaki maç yine çağır bizi.',
  'Tribün boşalana kadar kaldık. Bizi gördün mü? Baktığında pankartı yukarı kaldırdım.'][i]
}
