import {checkOff} from './threads.js'
import {clamp} from './data.js'
import {squadPhotoOpen} from './sun-crew.js'
import {kept,promiseOf} from './evening-stories.js'
import {day,record,update} from './career.js'
import {remember,finishLetter} from './letters.js'

// The frames point into this roll. Deleting a print removes it from the
// world as well. There is never a second hidden copy in the save.
export const rollLimit=8,seriesSize=3
export const subjects={
 cat:['Mochi','Atlas Meydanı’nda yere yaklaş.','cat'],
 clock:['Saat kulesi','Meydandan kadrana doğru bak.','clock'],
 fishmonger:['Carlo Marino','Tezgâhın arkasındaki balıkçı.','rod'],
 boat:['Vapur','İskeleden veya turda dış kameradan çek.','ferry'],
 lighthouse:['Cape Sol Feneri','Plajdan kırmızı beyaz feneri bul.','beach'],
 aqueduct:['Cypress Su Kemeri','Seyir yerinde lavantaların üzerinden kemerlere bak.','aqueduct'],
 windmill:['Cypress Yel Değirmeni','Cypress yolundaki patikadan kanatlara bak.','windmill'],
 fortress:['Luna Hisarı','Plajdan köprünün ardındaki surları bul.','beach'],
 bridge:['Azure Köprüsü','Kıyıdan iki kuleden birini bul.','supper'],
 station:['Aster Garı','Karşıdan, saati de alarak çek.','station']
}
export const films=[
 ['Doğal','none'],
 ['Kehribar','sepia(.27) saturate(1.21) contrast(1.045) brightness(1.025)'],
 ['Gümüş','grayscale(1) contrast(1.13) brightness(1.065)']
]
export const photoData=src=>typeof src==='string'&&src.length<254000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(src)
export const getRoll=c=>c.postcards??={next:1,photos:[],pin:0,cover:0,issued:false}
export const printAt=(c,id)=>getRoll(c).photos.find(p=>p.id===+id)
export const caughtOnFilm=c=>new Set(getRoll(c).photos.map(p=>p.subject).filter(k=>Object.hasOwn(subjects,k)))
export const readyToPrint=c=>getRoll(c).issued||caughtOnFilm(c).size>=seriesSize
export function keepShot(c,shot,at=c.date,store=()=>true){
 const r=getRoll(c)
 if(!photoData(shot?.src)||r.photos.length>=rollLimit)return
 const subject=Object.hasOwn(subjects,shot.subject)?shot.subject:''
 const entry={id:r.next++,src:shot.src,subject,film:films[shot.film]?shot.film:0,
  date:Math.floor(Number.isFinite(at)&&at>=0&&at<=c.date?at:c.date),name:subject?subjects[subject][0]:shot.name}
 r.photos.unshift(entry)
 // The print and Sofia's response must fit in the same save. A failed
 // write should leave both the album and the original promise intact.
 const answer=subject==='boat'&&promiseOf(c,1)?.id==='ship'
 const previous=(answer||subject==='boat'&&c.followUps)&&structuredClone({
  diary:c.diary,mavi:c.mavi,bonds:c.bonds,news:c.news,followUps:c.followUps
 })
 if(answer)kept(c,'ship')
 if(subject==='boat')checkOff(c,'boat',null,entry.id)
 const squad=shot.team&&squadPhotoOpen(c)
 const old=c.farm?.portrait
 if(squad){entry.teamClub=c.club;c.farm.portrait=entry.id}
 if(!store()){
  r.photos.shift();r.next--
  if(previous)Object.assign(c,previous)
  if(squad){
   if(old)c.farm.portrait=old
   else delete c.farm.portrait
  }
  return
 }
 return entry
}
export function removeShot(c,id){
 const r=getRoll(c),i=r.photos.findIndex(p=>p.id===+id)
 if(i<0)return
 if(r.cover===+id)r.cover=0
 if(r.pin===+id)r.pin=0
 if(c.farm?.portrait===+id)delete c.farm.portrait
 r.photos.splice(i,1)
 return 'Fotoğraf albümden çıkarıldı.'
}
export function pinShot(c,id){
 const r=getRoll(c)
 if(!printAt(c,id))return
 if(c.mavi?.print)c.mavi.print=''
 r.pin=r.pin===+id?0:+id
 return r.pin?'Yeni fotoğrafın evindeki çerçevede.':'Fotoğrafı çerçeveden çıkardın.'
}
const captions={
 cat:'Mochi de sanatçı oldu. Ona bir paket mama borçluyum.',
 fishmonger:'Carlo amca iki kere uğradı. Her geçene kendi fotoğrafını gösteriyor.',
 lighthouse:'Babamla gece ağ çekerken ışığı güverteye her düştüğünde bir dilek tutardım.',
 aqueduct:'Kitapların arasına hâlâ buranın lavantalarından koyuyorum. Bazen okurlar ayraçları geri getiriyor.',
 windmill:'Değirmenin her dönüşünde bir sayfa okurdum. Rüzgâr çıkınca son cümleleri hep atlardım.',
 fortress:'Annem hisarın kapısını hep mavi çizerdi. Kahverengi olduğunu bu fotoğrafta fark ettim.',
 bridge:'O köprünün ışıklarını tek tek sayardık, hatırladın mı?',
 station:'İlk deplasmanına gittiğin gün de aynı saatin altındaydık.',
 boat:'Annem vapurun ardındaki izleri çizerdi. Bunu görünce onu düşündüm.',
 clock:'Küçükken hep bu saatin altında buluşurduk. Yine orada buluşalım.'
}
export function exhibit(c,id){
 const r=getRoll(c),photo=printAt(c,id)
 if(!photo?.subject||!readyToPrint(c)||r.cover===+id)return
 r.cover=+id
 if(r.issued)return 'Orbit Books’un vitrinini değiştirdin.'
 r.issued=day(c)+1
 c.bonds[1]=clamp(c.bonds[1]+9)
 update(c,{mood:7,fans:12})
 remember(c,1,'Serginin kapağını seçtin mi?',photo.name+' olsun.',captions[photo.subject],photo.id)
 return record(c,'Kıyı Kartpostalları · “'+photo.name+'” Orbit Books’un vitrininde. Sofia ile yakınlık +9')+finishLetter(c,'exhibition')
}
