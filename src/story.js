import {clamp,clubs} from './data.js'
import {opponent,away} from './career.js'
import {remember} from './letters.js'
import {jot} from './diary.js'

export const chapters=[
 ['Sofia’nın bulduğu fotoğraf','Sofia, sokakta oynadığınız bir maçı yıllar önce fotoğraflamış. Serginin ikinci karesi için fikrini soruyor.',1],
 ['Luca’nın hatırladığı gol','Eski maçta kalede Luca vardı. Ona fotoğrafı göster ve o günkü şutu konuş.',0],
 ['Beş şutta üç gol','Kulübün güney kalesinde Bitiricilik çalışmasını seç. Aynı seride beş şuttan en az üçünü gole çevir.'],
 ['Lig maçı','Sofia ikinci kareyi lig maçında çekecek. Maçı sonuna kadar tamamla. Kazanman ya da gol atman gerekmiyor.'],
 ['Baskının kime gideceği','Sofia’yla buluş. Baskıyı mahallede dağıtmakla sponsorun teklifini kabul etmek arasında seçim yap.',1],
 ['Side Net','Sofia’nın imzaladığı baskı evinde.']
]
export const stage=c=>Number.isInteger(c.story)&&chapters[c.story]?c.story:0
export const chapterFriend=c=>chapters[stage(c)][2]
export const chapterPlace=c=>['','','court',away(c)?'teamBus':'stadium','','home'][stage(c)]
export function printTitle(c){
 const m=c.storyMatch
 return m&&clubs[m.team]&&clubs[m.foe]?clubs[m.team][0]+'  '+m.score[0]+' – '+m.score[1]+'  '+clubs[m.foe][0]:'Side Net'
}

export function dialogue(c,i){
 const s=stage(c)
 if(chapterFriend(c)!==i)return
 if(s===0)return [
  'Karanlık odayı toplarken şu negatifi buldum. İki çantadan kale yapmışsınız, Luca yerde, sen sevinçten havadasın. İlk sergimde bu fotoğrafın yanına bugünden bir kare koymak istiyorum. Nasıl çekelim?',
  'Beni yine o açıdan çek. Bu kez lig maçında.',
  'Biraz geriden çek. Takım da tribün de görünsün.'
 ]
 if(s===1)return [
  'Sofia nihayet o fotoğrafı bulmuş! Yıllardır gol attığını söylüyorsun ama top çantanın dışından geçmişti. Hadi, bu kez gerçek kalede deneyelim. Beş toptan üçü girer mi?',
  'Girer. Kaleci çıkarsa uzak köşeyi deneyeceğim.',
  'İlk vuruştan önce bana o gün nereye baktığımı söyle.'
 ]
 if(s===4)return [
  (c.storyGoals?'O golü izlerken eski fotoğraftaki sevincin geldi aklıma. ':'Son düdükte aklıma bizim sokak geldi. ')+
  (c.storyTeam?'Geniş çekim iyi fikirdi. ':'İki kareyi yan yana koyunca kaç yıl geçtiği anlaşılıyor. ')+
  'Mahalleye ücretsiz baskı dağıtabiliriz. Bir de sponsor kapağı istiyor. Payın 2.750 avro. Ne dersin?',
  'Baskıları mahalleye verelim. İlkini Luca’ya götür.',
  'Kapak için anlaşalım. Ben de bir baskı isterim.'
 ]
}
function finishStep(c,msg){
 c.story=stage(c)+1
 const title='Side Net · '+chapters[c.story-1][0]
 jot(c,'shutter',title,msg)
 c.news.unshift('Side Net · '+msg)
 c.news.length=Math.min(16,c.news.length)
 return msg
}
export function choose(c,i,choice){
 const lines=dialogue(c,i)
 if(!lines||![1,2].includes(choice))return
 const step=stage(c)
 const reply=step===0?
  (choice===1?'Bu kez seni kadraja biraz daha yakından alırım. ':'Tamam, tribünü de alacağım. ')+
  'Luca’ya bir sorar mısın? Hâlâ o topun gol olmadığını söylüyor.':
  step===1?(choice===1?'Kalecinin ayaklarına bak. Ağırlığını verdiği tarafa hemen dönemiyor. ':'Önce bana, sonra boş köşeye baktın. Bu sefer son ana kadar başını kaldır. ')+
   'Kulübün güney kalesinde beş top hazır. Üçünü sok, o günü bir daha tartışmayalım.':
  choice===1?'Luca’nınkini ayırdım. Bu imzaladığım da senin. Yan yana koyunca iki fotoğrafta da aynı gülüş var.':
   'Tamam, telif payını hesabına aktarıyorum. Kapaktan önce ilk baskıyı sen al.'
 remember(c,i,lines[0],lines[choice],reply)
 if(step===0){
  c.storyTeam=choice===2
  c.bonds[1]=clamp(c.bonds[1]+6)
  return finishStep(c,'Sofia +6 · Sırada Luca var.')
 }
 if(step===1){
  c.storyAdvice=choice
  c.bonds[0]=clamp(c.bonds[0]+(choice===1?5:10))
  if(choice===1)c.stats[1]=Math.min(99,c.stats[1]+1)
  return finishStep(c,choice===1?'Luca +5 · Şut +1':'Luca +10')
 }
 c.storySponsor=choice===2
 if(c.storySponsor)c.cash+=2750
 else{c.fans+=500;c.bonds[1]=clamp(c.bonds[1]+15)}
 return finishStep(c,(c.storySponsor?'€2.750':'+500 taraftar · Sofia +15')+' · Baskı evinde.')
}
export function challenge(c,goals){
 if(stage(c)!==2||!Number.isInteger(goals)||goals<0||goals>5)return
 c.storyBest=Math.max(c.storyBest||0,goals)
 c.storyTries=(c.storyTries||0)+1
 if(goals<3)return 'Side Net · '+goals+'/5 gol · Bir seride 3 gol gerekiyor. Tekrar deneyebilirsin.'
 remember(c,0,'Kaç tane girdi?',goals+' gol.','Peki, o günkü de goldü! Sofia’ya haber veriyorum.')
 return finishStep(c,goals+'/5 gol · Sıradaki lig maçını tamamla.')
}
export function gamePhoto(c,result){
 if(stage(c)!==3||result.forfeit)return false
 c.storyGoals=result.goals||0
 if(result.score?.length===2)c.storyMatch={
  team:c.club,foe:opponent(c),round:c.round+1,season:c.season,day:Math.floor(c.next/1440)+1,
  score:result.score.map(n=>clamp(Math.floor(n),0,99))
 }
 finishStep(c,'Baskı hazır. Sofia’yla buluş.')
 return true
}
