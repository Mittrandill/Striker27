import {contacts} from './data.js'
import {available,meetTypes,meet,before,day} from './career.js'

// The two answers lead to different follow-up conversations on a later day.
const stories=[
 [
  'İdman bitince herkes giderdi. Seninle kalıp çalıştığımız ilk şeyi hatırlıyor musun?',
  ['Duvara tek pas. Sıvasını dökmüştük.','Hâlâ o duvara her bakışımda ayağımı içe açıyorum.','Eski duvara kale çizmişler. Şu boya izi bizim vuruşlardan kalma.'],
  ['Karanlıkta top sektiriyorduk.','On ikiden sonra topu ben de göremiyordum. Saymayı bırakmadım.','Dün ışıklar kapanana kadar kırk üç yaptım. Senin rekor kaça çıktı?']
 ],
 [
  'Defterin son yaprağına ne çizeyim? Bir süre yeni defter almayacağım.',
  ['Yalnız bize ait bir sahil çiz.','Suyu taşırırım sayfanın öbür tarafına. Kimse gelmez.','Senin sahilin bitti. Kıyıda iki çift ayak izi var, başka kimse yok.'],
  ['İlk maçımızdaki kaleyi.','Eğri direği düz çizsem beni affetmezsin, biliyorum.','O eğri kale var ya, geçen gün bir çocuk aynı yere kurmuş.']
 ],
 [
  'İlk deplasmanımda sabaha kadar uyumadım. Trene binerken babamın son lafı neydi sence?',
  ['Cam kenarını kap, demiştir.','“Dönüşte de aynı camdan bak.” Kazanırsak her şeyin değişeceğini sanmışım.','Geçen yolculukta pencereyi sana ayırdım. Babam duysa gülerdi.'],
  ['Tabelaya bakma, oyuna bak.','Yaklaştın. “Sonuç ne olursa olsun inerken takım arkadaşını bekle.”','Son maçta otobüsten en son biz indik. O sözü hatırladın mı?']
 ],
 [
  'Maç sabahı önce tahtaya mı bakarsın, yanındaki adama mı?',
  ['Yanımdakinin yüzüne bakarım.','Güzeldir o. Kimin ilk topa ihtiyacı olduğunu anlarsın.','Geçen gün takımın yüzüne ben de baktım. İki kişinin yerini son anda değiştirdim.'],
  ['Önce kimin nereye koşacağına.','Öyleyse bir ara ilk oku sen çiz. Ben en arkaya geçip dinleyeyim.','Bak, ilk oku çizmedim. Bu defa seni bekledim.']
 ],
 [
  'Bir gün menajerliğe ara versem ilk iş telefonumu kapatacağım. Sonra?',
  ['İlk vapura bin. Dönüşü düşünme.','Bileti cebime koyup bütün turu güvertede geçirebilirim.','Dediğini yaptım. İlk kez telefon çekmiyor diye sevindim.'],
  ['Sade kahve. Terastaki köşe masa.','Sana da söylerim. Yalnız para konuşmak yasak.','Köşedeki masayı kaptım bu sabah. İki saat tek bir telefon bile açmadım.']
 ],
 [
  'Kaç tur koştuğumu artık saatten saymıyorum. Nasıl sayıyorum dersin?',
  ['Her dönüşte Tarçın bir kez miyavlıyor.','Üçüncü turda sıkılıyor. Kalanını da ben tahmin ediyorum.','Tarçın bu sabah dördüncü turu da bekledi. Formumuzu bulduk.'],
  ['Her tur başka bir vapura yetişiyorsun.','Öyle yavaş mıyım ben? Daha ilk düdükte köşeyi dönmüş oluyorum.','Sabah ilk düdükle çıktım. Sahili bir de o saatte görmelisin.']
 ]
]
export function teaLines(c,i,home){
 const seen=c.teas?.[i],first=stories[i]
 const again=seen?.times%3===1
 const repeat=seen?.times%3===2
 const previous=again&&first[seen.choice+1]
 const line=previous?previous[2]:repeat?(home?'Bir daha geldiğimde çayı ben demlesem?':'Güneş batarken burada bir maç hayal ediyorum. Sen?'):first[0]
 const options=previous?[
  ['Demek aklında kalmış.','Bazı laflar sahada da aklıma geliyor.'],
  ['Bir dahakine beraber gidelim.','Söz. Bu defa seni beklerim.']
 ]:repeat?(home?[
  ['Çay senden, kahvaltı benden.','Senin menemenin kokusu kapıdan duyuluyor zaten.'],
  ['Ben de erkenden simit alırım.','Köşedeki fırından olsun. Sıcak sıcak.']
 ]:[
  ['Ben en çok maçtan sonraki yürüyüşü seviyorum.','Öyleyse kazanırsak yolu biraz uzatalım.'],
  ['Bütün mahalle tribünde olsun.','Tamam, çayları da ben taşırım.']
 ]):first.slice(1)
 return {line,choices:options.map(([answer,reply],choice)=>({answer,reply,choice}))}
}
export function teaIssue(c,i,home){
 if(!Number.isInteger(i)||!contacts[i])return 'Arkadaşını seç.'
 if(c.hand!=null)return 'Önce elini boşalt.'
 if(home){
  if(c.place!=='home'||c.guest>=0||c.outing)return 'Eve davet şu an uygun değil.'
  if(c.bonds[i]<30)return 'Davet için 30 yakınlık gerekiyor.'
 }else if(c.outing?.i!==i||c.outing.k!==0)return 'Önce birlikte sahile yürü.'
 if(!available(c,'meet'+i))return 'Bugün buluştunuz. Yarın davet edebilirsin.'
 const [,price,minutes]=meetTypes[home?2:0]
 if(c.cash<price)return 'Bakiyen yetersiz.'
 if(before(c)<minutes)return 'Maç saati yaklaştı. Başka zaman buluşun.'
}
export function teaEnd(c,s){
 const {i,answer,home}=s
 if(s.phase!=='done'||s.settled||!answer||teaIssue(c,i,home))return
 const {line,choices}=teaLines(c,i,home),option=choices[answer.choice]
 if(!option)return
 const note=meet(c,i,home?2:0,false,{line,answer:option.answer,reply:option.reply})
 const data=c.teas??={}
 const times=(data[i]?.times||0)+1
 data[i]={at:day(c),choice:times%3===1?answer.choice:data[i]?.choice??0,times,home}
 s.settled=true
 return note
}
