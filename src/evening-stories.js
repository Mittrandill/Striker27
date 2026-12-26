import {contacts,clamp} from './data.js'
import {jot} from './diary.js'

// A conversation can open a favour. Each has one concrete completion
// event in an existing activity. Old saves and declined offers stay inert.
export const conversations=[
 {
  lead:'Bak, şuradaki iki direğin arası tam bizim okulun kalesi kadar. Sen kaçarken hep sana doğru oynardım. Hatırlıyor musun?',
  return:'Bugün idmanda bir ara göz göze geldik. Daha sen bağırmadan nereye gideceğini bildim.',
  choices:[
   {line:'Topu önüme bıraksan daha kolaydı.',answer:'Çünkü kafam hep yerdeydi. Bir üçe birde şu işi bir daha deneyelim mi?',
    id:'rondo',title:'Boşa çıkan adam',job:'Kulüpte üçe bir pas çalışmasını tamamla.',where:'rondo',
    done:'Son pas geldiğinde bakmana gerek kalmadı. Bir dahakine çapraza kaçıyorum.'},
   {line:'O direği rakip sanıp çalımladığım da oldu.',answer:'Bir de direğe özür dilemiştin! Kulüpteki slalom kapılarını dizsem gelir misin?',
    id:'slalom',title:'Dar sokaklar',job:'Kulüpte topla slalom çalışmasını tamamla.',where:'slalom',
    done:'Üçüncü kapıda omzunu düşürdün ya, ben hâlâ ters tarafa bakıyorum.'}
  ]
 },
 {
  lead:'Şu suya bak. En sevdiğim kareyi sayende kaçırdım. Küçükken bu korkuluğa çıkmış, vapura el sallıyordun.',
  return:'Geçen sefer buradan ayrılırken makineyi çantaya koydum. Eve kadar hiçbir şeyi çekmedim.',
  choices:[
   {line:'Vapur dönünce aynı kareyi kovalarız.',answer:'Bacası köprünün altına gelsin. Bana vapurun göründüğü yeni bir fotoğraf getirir misin?',
    id:'ship',title:'Bacadaki çizgi',job:'Vapuru kadraja alıp albüme kaydet.',where:'ferry',
    done:'Dalga yüzünden baca iki kere çıkmış. Biri gökte, biri suda. O baskıyı ben alıyorum.'},
   {line:'Suya bakıyordum. O gün balıklar zıplıyordu.',answer:'Şimdi de varlar. Saffet Reis’le bir dahaki sefere tuttuğun ilk balığı bırakalım mı?',
    id:'release',title:'Suya dönen',job:'Oltayla bir balık yakala ve suya bırak.',where:'rod',
    done:'Suyu yaran o küçücük çizgiyi yakaladım. Negatifini sana ayırdım.'}
  ]
 },
 {
  lead:'Kaptanlık bandını ilk taktığım gün annem bütün takımı eve çağırdı. Yemek altı kişilikti. Kapıda on sekiz krampon.',
  return:'Annem geçen hafta seni sordu. Artık misafir sayısını önceden haber veriyoruz.',
  choices:[
   {line:'O sofrada bana da yer var mı?',answer:'Mutfakta yerin hazır. Evde elinin alıştığı bir yemek yap da tadına bakalım mı?',
    id:'cook',title:'Bir tabak daha',job:'Evinin mutfağında bir yemek pişir.',where:'home',
    done:'Tarifi deftere geçirdik. Annem tuzu en son atacakmış, o kadarına karışamam.'},
   {line:'Kalanları Tarçın mı bitirdi?',answer:'O daha doğmamıştı. Bak, adını duyunca döndü. Bir ara ona mama verir misin?',
    id:'feed',title:'Takımın kedisi',job:'Tarçın’a mama ver.',where:'cat',
    done:'Tarçın yemekten sonra benim çantamın üstünde uyumuş. Antrenmana çantasız gittim.'}
  ]
 },
 {
  lead:'Maçı eve götürür müsün? Ben eskiden yastığa kafamı koyunca kaçan pozisyonları tekrar oynardım.',
  return:'Ben de dün maçı kapatıp sahile indim. İnsanın ayakkabısına kum dolunca dizilişi unutuyor.',
  choices:[
   {line:'Kaleciyle karşı karşıya kaldığım anı.',answer:'Hep vuruşu hatırlıyoruz. Bir de topu önüne alışına bakalım. Bitiricilikte sana beş top atayım mı?',
    id:'drill',title:'İlk dokunuş',job:'Kulüpte bitiricilik çalışmasını tamamla.',where:'court',
    done:'Son topta ilk adımı kısalttın. O adımı aklında tut, gerisini ayakların biliyor.'},
   {line:'Top bende yokken nerede durduğumu.',answer:'Limon’da bir dergi bıraktım. Kenarına birkaç ok çizdim. Oturup bakar mısın?',
    id:'study',title:'Kenar notu',job:'Limon Kitabevi’nde günün taktik dergisini oku.',where:'books',
    done:'Son sayfadaki boşluğu da görmüşsün. Oraya kimi koşturacağız, biliyorum.'}
  ]
 },
 {
  lead:'Telefonda “yerel değerler” diye bir dosya var. Bu sokakta kahvemi kimin yaptığını sorsan adını söyleyemem. Biraz ayıp.',
  return:'Bugün toplantıyı erkenden kestim. Şu yürüyüşün tadı bir daha aklıma düştü.',
  choices:[
   {line:'Tezgâhın arkasına bir geçsen unutmazsın.',answer:'Önlük sana daha çok yakışır. Kıyı Kahve’de bir siparişi sen hazırlasan, ben de müşteri olsam?',
    id:'serve',title:'İsme yazılan kahve',job:'Kıyı Kahve vardiyasında bir siparişi teslim et.',where:'cafe',
    done:'Bardaktaki yazıyı sakladım. Sözleşmeyi imzalarken de bu kadar özenli ol, olur mu?'},
   {line:'Plajdakileri tanıyorsun. Saffet Reis mesela.',answer:'Ona bir iyilik borcumuz var. Bir sonraki turda kanoyu plaja kadar geri getirir misin?',
    id:'dock',title:'Kıyıya kadar',job:'Yeni bir turda en az 12 m kürek çek ve plaja yanaş.',where:'kayak',
    done:'Reis kanoyu teslim almış. Bana da iki kürek ayırmış. Yarın kollarım ağrırsa sebebi sensin.'}
  ]
 },
 {
  lead:'İş bitince bile adım saydığımı fark ettim. Şu an durduk, saatim hâlâ titreşiyor. Denize mi atsam?',
  return:'Saat bugün evde kaldı. Şu karşıdaki fener bir dönsün, ikimiz de derin nefes alalım.',
  choices:[
   {line:'Suda da çalışıyorsa birlikte yüzelim.',answer:'Şamandıraların oraya kadar. Bir sonraki kulaç parkurunu birlikte sayalım mı?',
    id:'swim',title:'Dört dönüş',job:'Plajdaki yüzme parkurunu bitir.',where:'beach',
    done:'Son dönüşünde su sıçratmadın bile. Biri kıyıdan bizi sayıyordu, saat de boşa çıktı.'},
   {line:'Biraz omuzlarını gevşet. Hep böyle misin?',answer:'Bak, bunu ilk defa bana biri söyledi. Pulse’ta bir esneme serisi yapsak mı?',
    id:'stretch',title:'Omuz omuza',job:'Pulse’ta dinamik esneme serisini tamamla.',where:'gym',
    done:'Yarım saattir omuzlarım kulaklarımda değil. Sen söyleyene kadar fark etmemişim.'}
  ]
 }
]

export function promiseOf(c,i){
 const p=c.mavi?.friends?.[i]
 if(!p)return
 return conversations[i].choices.find(option=>option.id===p.active)
}
export function newReplies(c){
 return Object.values(c.mavi?.friends||{}).filter(p=>p.note?.unread).length
}
export function kept(c,event){
 const f=c.mavi?.friends
 if(!f)return
 for(let i=0;i<contacts.length;i++){
  const p=f[i]
  if(p?.active!==event)continue
  const offer=promiseOf(c,i)
  if(!offer)return
  p.active=''
  p.finished.push(event)
  c.bonds[i]=clamp(c.bonds[i]+5)
  p.note={id:event,date:Math.floor(c.date),unread:true}
  const evening=c.mavi.evenings?.find(e=>e.i===i&&e.choice>=0&&conversations[i].choices[e.choice]?.id===event)
  if(evening)evening.kept=p.note.date
  jot(c,'people',offer.title+' · '+contacts[i][0],offer.done)
  c.news.unshift(contacts[i][0]+' · '+offer.done)
  c.news.length=Math.min(c.news.length,16)
  return offer
 }
}
