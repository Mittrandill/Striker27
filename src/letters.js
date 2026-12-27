import {promises} from './threads.js'
import {clamp,contacts} from './data.js'
import {jot} from './diary.js'

// Cards stay local to this career. A thread points into the album by ID.
// Once the recipient has seen a photo the promise outlives the print.
export const letters=[
 {
  subject:'boat',title:'İlk sefer',mark:'anchor',event:'breakfast',
  ask:'Bizim eski vapur hâlâ o iskeleden mi geçiyor? Bir gün denk gelirsen fotoğrafını yollasana.',
  answer:'Bak, yine aynı yerden geçiyor.',
  plan:'Şu bacayı görsem yeter. Eskiden aç aç binerdik, hatırlıyor musun? Bir sabah sen menemen yap, rıhtımdaki masada buluşalım.',
  task:'Menemen pişir ve Luca’yı rıhtımdaki masaya çağır.',link:'coast:recipes',go:'Tarifi aç',
  done:'Ekmek almaya bir daha ben gidiyorum. Tavayı sıyıracak son parçayı da bana bıraktın ya…',
 },
 {
  subject:'clock',title:'Akrep ile yelkovan',mark:'shutter',event:'exhibition',
  ask:'Meydandaki saatin dibinde buluşurduk ya, kadranını bir çekebilir misin? Çizim yapacağım.',
  answer:'Tepeye bakınca eskisi kadar büyük gelmiyor.',
  plan:'Üstündeki çizikler bile duruyor! Üç farklı kareyi tamamlayınca Orbit Books’a uğra. Vitrini sana ayırdık.',
  task:'Üç farklı konuyu çek ve Orbit Books’ta birini vitrinde sergile.',link:'coast:series',go:'Sergiye bak',
  done:'Bugün bir çocuk annesini vitrinin önüne çekti. “Bak, bizim orası!” dedi. Tam istediğim buydu.',
 },
 {
  subject:'station',title:'Cam kenarı',mark:'route',event:'bench',
  ask:'Babamı ilk deplasmana trenle uğurlamıştık. Garın eski saati hâlâ duruyor mu? Bir kare görsem yeter.',
  answer:'Gar burada. Saat de yerinde.',
  plan:'Bir koltuk numarasını bile unutmamışım. Birlikte sahildeki banka yürüyelim mi? Yol boyunca anlatacaklarım var.',
  task:'Malik’i bul. “Sahilde buluş” deyip birlikte banka yürü.',link:'find:2',go:'Malik’i bul',
  done:'O bankta anlattıklarımı takıma da anlatacağım. Bir sonraki deplasmanda cam kenarı senin.',
 },
 {
  subject:'fishmonger',title:'Carlo’nun sözü',mark:'cup',event:'release',
  ask:'İskeledeki balıkçı benim eski kalecim olabilir. Bir fotoğrafını göstersen hemen tanırım.',
  answer:'Carlo Marino’yu mu diyorsun hocam?',
  plan:'Ta kendisi! Balık ne kadar büyük olursa olsun ilkini suya bırakırdı. Bir dahaki avda sen de birini onun için bırak.',
  task:'İskelede balık tut. Yakaladığında denize geri bırak.',link:'coast:way:rod',go:'Oltaya git',
  done:'Carlo aradı. “Bizim çocuk da eldivensiz yakalıyor hocam,” dedi. O kadar güldüm ki.',
 },
 {
  subject:'bridge',title:'İki yaka',mark:'people',event:'cafe',
  ask:'Şu köprünün altından o kadar kez geçtim, hiç kıyıdan bakmamışım. Bana senin gördüğün hâlini gönderir misin?',
  answer:'Bu taraftan iki yakayı da görebiliyorsun.',
  plan:'Telefonuma arka plan oldu bile. Bugün işi bir kenara bırakalım. Yanıma uğra, Café Mira’ya birlikte geçelim.',
  task:'Eva’yı bul. “Kafede yemek ye” deyip birlikte kasaya yürü.',link:'find:4',go:'Eva’yı bul',
  done:'Yemeğin sonuna kadar tek bir teklif konuşmadık. Kahve bitince fark ettim. Arada yine yapalım.',
 },
 {
  subject:'cat',title:'Mahallenin forveti',mark:'mood',event:'feed',
  ask:'Sabah koşusunda turuncu bir kedi bütün tur peşimden geldi. Sizin Mochi mi? Bir fotoğrafı var mı sende?',
  answer:'Şu bıyıklıyı mı diyorsun?',
  plan:'Evet! Önce beni geçti, sonra dönüp bekledi. Bir dahaki mama saatinde ona benim için de bir kap koyar mısın?',
  task:'Mochi’nin yanına gidip mama kabını doldur.',link:'coast:cat',go:'Mochi’ye bak',
  done:'Sabah yine kapının önünde bekliyordu. Bu sefer karnı tok, ilk virajda beni solladı.',
 }
]
export const letterIndex=subject=>letters.findIndex(l=>l.subject===subject)
export const finished=(c,i)=>c.mail?.[i]?.done!=null
export const stamps=c=>letters.filter((_,i)=>finished(c,i)).length
export const printFor=(c,i)=>c.postcards?.photos.find(p=>p.subject===letters[i]?.subject)
export const nextQuestion=(c,i)=>c.dates['chat'+i]!==Math.floor(c.date/1440)&&contacts[i][4][c.talked[i]]
export const hasMessage=(c,i)=>!!(nextQuestion(c,i)||promises(c,i)[0]?.ready||!c.mail?.[i]&&printFor(c,i)||c.mail?.[i]?.unread)
export function remember(c,i,prompt,answer,reply,photo){
 c.chats[i].push([prompt,answer,reply,{at:Math.floor(c.date),photo}])
}
export function finishLetter(c,event){
 const i=letters.findIndex(l=>l.event===event)
 const m=c.mail?.[i]
 if(!m||m.done!=null)return ''
 m.done=Math.floor(c.date);m.unread=true
 const {done,title}=letters[i]
 const bond=Math.min(6,100-c.bonds[i])
 c.bonds[i]=clamp(c.bonds[i]+bond)
 remember(c,i,'','',done)
 const count=stamps(c)
 jot(c,'envelope',title,contacts[i][0]+' · '+count+' / '+letters.length+' pul')
 const text='Mahalle postası · '+title+' · '+contacts[i][0]+(bond?' +'+bond:'')+
  (count===3?' · Pul baskılı tişört askında.':count===letters.length?' · Altı pul tamamlandı.':' · '+count+'/6 pul')
 c.news.unshift(text);c.news.length=Math.min(16,c.news.length)
 return ' · '+text
}
export function sendPrint(c,i,id){
 const letter=letters[i],shot=c.postcards?.photos.find(p=>p.id===id)
 if(!letter||c.mail?.[i]||!shot||shot.subject!==letter.subject)return
 ;(c.mail??={})[i]={photo:id,sent:Math.floor(c.date)}
 remember(c,i,letter.ask,letter.answer,letter.plan,id)
 // An existing exhibition counts, even if its print is no longer in the window.
 if(letter.event==='exhibition'&&c.postcards.issued)finishLetter(c,'exhibition')
 return true
}
