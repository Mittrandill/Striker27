import {clamp} from './data.js'
import {remember} from './letters.js'

export const chapters=[
 ['Defne’yi bul','Çocukluk arkadaşın eski bir fotoğraf bulmuş. Sahilde onunla yüz yüze konuş.',1],
 ['Emir’in itirazı','Serginin son karesini Emir’le planla. Onu sahil yolunda bulabilirsin.',0],
 ['Aynı köşe','Kulüp sahasının güney kalesinde beş şuttan en az üçünü gole çevir.'],
 ['Tribündeki boşluk','Bir lig maçını tamamla. Defne saha kenarından son kareyi çekecek.'],
 ['Baskıyı al','Defne’ye dön ve birlikte bir isim seçin.',1],
 ['Yamuk Kale','Fotoğrafını evinin duvarında görebilirsin.']
]
export const stage=c=>c.story??0

export function dialogue(c,i){
 const s=stage(c)
 if(chapters[s][2]!==i)return
 if(s===0)return [
  'Şuna bak. Bir kale direği kaldırıma gömülmüş, öteki havada. Yine de her golün hesabını tutmuşsunuz. Sergim için bu hikâyeyi tamamlayalım mı?',
  'Aynı yere dönüp yine çekelim.',
  'Bu kez kareye bütün mahalle girsin.'
 ]
 if(s===1)return [
  'Ben o gün kaleye geçmiştim. Defne fotoğrafı çekerken top ağda sanıyorsun ama yan ağdaydı! Hâlâ o köşeye vurabiliyor musun?',
  'Beş şutta üç gol. Kazanırsam sen de sergiye gel.',
  'Gel. Kramponlarını da getir. Bu kez ikimiz de karede olalım.'
 ]
 if(s===4)return [
  (c.storyGoals?'Bu kez golünü yakaladım. ':'Son düdükte tribüne bakışını yakaladım. ')+(c.storyTeam?'Arkanda mahalle de var. ':'Çerçeveyi eski direklerden yaptık. ')+'Kapaktaki kare için bir sponsor teklif verdi. Karar sende.',
  'Kapağı mahalleye ayıralım. Herkese bir baskı.',
  'Sponsorla anlaş. Paranın yarısını sahaya ayıralım.'
 ]
}
function finishStep(c,msg){
 c.story=stage(c)+1
 c.news.unshift('Yamuk Kale · '+msg)
 c.news.length=Math.min(16,c.news.length)
 return msg
}
export function choose(c,i,choice){
 const lines=dialogue(c,i)
 if(!lines||![1,2].includes(choice))return
 const step=stage(c)
 const reply=step===0?'Emir’e söyle, topu getirsin.':step===1?'Çamlı Yol’dan batıya dön. Kulübün güney kalesinde kaleci seni bekliyor.':choice===1?'Mahalle yıllardır bu fotoğrafı bekliyordu.':'İlk iş yeni kale direklerini alıyorum.'
 remember(c,i,lines[0],lines[choice],reply)
 if(step===0){
  c.storyTeam=choice===2
  c.bonds[1]=clamp(c.bonds[1]+6)
  return finishStep(c,'Defne +6 · Şimdi Emir’i bul.')
 }
 if(step===1){
  c.bonds[0]=clamp(c.bonds[0]+(choice===1?5:10))
  if(choice===1)c.stats[1]=Math.min(99,c.stats[1]+1)
  return finishStep(c,choice===1?'Şut +1 · Kulüp sahasına git.':'Emir +10 · Kulüp sahasına git.')
 }
 c.storySponsor=choice===2
 if(c.storySponsor)c.cash+=2750
 else{c.fans+=500;c.bonds[1]=clamp(c.bonds[1]+15)}
 return finishStep(c,(c.storySponsor?'₺2.750':'+500 taraftar · Defne +15')+' · Fotoğraf evinde.')
}
export function challenge(c,goals){
 if(stage(c)===2&&goals>=3)return finishStep(c,'Sıradaki lig maçında Defne de tribünde.')
}
export function gamePhoto(c,result){
 if(stage(c)===3&&!result.forfeit){
  c.storyGoals=result.goals
  finishStep(c,'Baskıyı almak için Defne’yle konuş.')
 }
}
