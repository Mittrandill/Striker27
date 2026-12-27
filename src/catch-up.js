import {clubs,time} from './data.js'
import {forecast} from './climate.js'
import {away,opponent} from './career.js'
import {nextSession} from './training.js'

// A fresh topic for an ordinary visit even after the personal story ends.
// Inspecting a topic is free. The button takes the player to the actual plan.
const ideas=[
 [
  ['Buraya gelirken iki çocuk okul çantalarını kale yapmıştı. Bizim maçları hatırladım. Deniz kenarında bir tur atsak mı?','Sahile çıkalım','plan'],
  ['Son zamanlarda ilk pasım hep biraz sert kaçıyor. Üçe birde topu nasıl yumuşattığını bir daha görebilsem.','Üçe bir pas noktasını göster','target:rondo'],
  ['Tribünden alınan bir fotoğrafı küçüklüğümden beri cüzdanımda tutuyorum. Senin albümde neler var?','Albümüme bakalım','coast:photos'],
  ['Garın orada yeni bir kahve kokusu var. Ben yine de Mira’nın cam kenarını seviyorum. Sen de gelir misin?','Birlikte yemek yiyelim','plan']
 ],[
  ['Bu sabah iskelede bir martı bile kımıldamıyordu. Vapuru beklerken bir kare çekmek ister misin?','Kamerayı açayım','coast:camera'],
  ['İyi fotoğrafın yerini ilk kimin fark ettiğini hep merak ederim. Vitrinde senin gözünden de bir şeyler görmek güzel olur.','Sergime bakalım','coast:series'],
  ['Mochi’yi çizmeye çalışıyorum. Ben tekir desenlerine gelene kadar o çoktan gidiyor. Nerede şimdi?','Mochi’ye bakalım','coast:cat'],
  ['Kartpostala kısa bir şey yazmak, sayfalarca yazmaktan zor geliyor. Bana gönderebileceğin bir kare var mı?','Mahalle postasına bak','letters']
 ],[
  ['Küçükken bütün maç sonuçlarını elle yazardım. Hâlâ sıralamayı gazetenin arka sayfasında arıyorum.','Puan durumunu açalım','league'],
  ['Bir sonraki deplasmanda cam kenarını sana bırakacağım. Önce gidip şöyle bir sahile karşı otursak?','Birlikte yürüyelim','plan'],
  ['İdmanlarda bazen en sessizimiz en iyi fikri buluyor. Takımdakilerin hangi çalışmaya ihtiyacı kaldı?','Takım planına bakalım','trainingPlan'],
  ['Kaptanlık pazubandımı unutunca Diego turuncu bir çoraptan yenisini kesmişti. Hâlâ dolabımda. Bugün salona geçelim mi?','Birlikte idman yapalım','plan']
 ],[
  ['Arka direğe bir kişi daha koşunca ön tarafta ne kadar yer açıldığını fark ettin mi? Orbit’te güzel bir dergi buldum.','Kitabevini göster','target:books'],
  ['Bugün şuta giderken kalecinin üstüne kaç adımda vardığını say. Sonuncuyu kısaltınca daha erken vurabilirsin.','Güney kalesini göster','target:court'],
  ['Bir gün sana ilk takımımı anlatayım. O zamanki kalecim şimdi bambaşka bir işle uğraşıyor.','Carlo’yu mu diyorsun?','friendBio:3'],
  ['Duran topları sevmem, onları çalıştırmayı severim. Beş top hakkın olsa kaçını aynı köşeye vururdun?','Frikik noktasını göster','target:freeKick']
 ],[
  ['Forma numaranı dosyanın kapağına yazdım. En sevdiğin fotoğrafın da yanına yakışacağını düşünüyorum.','Bir fotoğraf seçelim','coast:photos'],
  ['Hiç futboldan konuşmadığım bir öğle molasına ihtiyacım var. Café Mira’da iki kişilik yer bulur muyuz?','Masaya birlikte geçelim','plan'],
  ['Kiminle tanıştığını bazen sen bile unutuyorsun. Geçen gün rehberime bir kaleci yerine balıkçıyı kaydetmişim.','Rehbere bakalım','directory'],
  ['Her maçtan sonra gelen parayı ayrı yazıyorum. Sen hiç hesap hareketlerine bakıyor musun?','Gelirlere bakalım','log']
 ],[
  ['Bisiklette en zor kısım ilk aralıkta kendini tutmak. Bacakların sonuncuda teşekkür eder.','Pulse’a gidelim','target:gym'],
  ['Sahile doğru bir yürüyüş de toparlanmanın parçası. Bugün kronometreyi geride bırakmaya ne dersin?','Sahilde buluşalım','plan'],
  ['Vücudunu dinlemenin bir yolu da günlüğünü okumak. En son ne kadar uyuduğunu hatırlıyor musun?','Günlüğü açayım','coast:journal'],
  ['Seninle salonda son antrenmanımızın üzerinden biraz zaman geçti mi? Hareketlerini bir kontrol edelim.','Birlikte idman yapalım','plan']
 ]
]
const pre=[
 'İlk düdükte bana bak, nereye koşacağımı işaret ederim.',
 'Makinenin pilini şarja taktım. Beni tribünde ararsan elimde makine olacak.',
 'Soyunma odasında kimse acele etmesin diye saati on dakika ileri aldım. Aramızda kalsın.',
 'İlk topu kazandığımızda acele etmek yok. Önce takımın boyunu kısalt.',
 'Telefonumu maç bitene kadar sessize alıyorum. Geri kalan her şey bekleyebilir.',
 'Maça az kaldı. Isınmadan önce bacaklarında ağırlık varsa bana söyle.'
]
const post=[
 ['Bu galibiyete sahilde bir kutlama yakışır.','Birer çay söylesek de şu beraberliği konuşsak?','Skoru akşam boyunca düşünmeyeceğine söz ver. Yarın birlikte çalışırız.'],
 ['Son düdükte tribündekileri görmeliydin.','Son düdüğü bekleyen yüzleri çekmek istedim. Kimse oturamıyordu.','Bugün çektiğim en sevdiğim kare birbirinize omuz verdiğiniz an.'],
 ['Galibiyetin en iyi tarafı soyunma odasının o uğultusu.','Bir puan aldık. Şimdi kaçıncı sıradayız?','Bu sonuç hepimizin. Birbirimizi suçlamak yok.'],
 ['Üç puan güzel. Şimdi hangi paslarla oraya gittiğimizi hatırla.','Beraberliği bozmak için neler deneyebileceğimize bakacağım.','İlk idmanda golleri tekrar konuşuruz. Bu akşam dinlen.'],
 ['Maç sonu primini de kontrol edelim.','Bu akşamki kazancını hesap dökümüne ekledim.','Skora rağmen oynadığın dakikalar önemli. Ödemene bak.'],
 ['Kutlamadan sonra uykunu almayı unutma.','Böyle maçların yorgunluğu bazen ertesi sabah çıkar.','Dinlen, yarın vücudunun nasıl hissettiğini bana söylersin.']
]
export function topic(c,i){
 const w=forecast(c),m=c.results?.[0]
 if(c.next>=c.date&&c.next-c.date<=170){
  const name=clubs[opponent(c)][0]
  return [pre[i],name+' · '+time(c.next),away(c)?'target:teamBus':'target:stadium']
 }
 if(m?.score&&!m.forfeit&&c.date-c.next+4*1440<590){
  const [a,b]=m.score
  const [label,link]=[['Buluşalım','plan'],['Fotoğraflarıma bak','coast:photos'],['Puan durumu','league'],
   ['Programı kontrol et','trainingPlan'],['Hesap hareketleri','log'],['Eve dön','target:home']][i]
  return [clubs[m.foe][0]+' maçı '+a+' – '+b+' bitti. '+post[i][1+Math.sign(b-a)],label,link]
 }
 if(i===5&&c.energy<31)return ['Biraz yorulmuşsun. Bu akşam bir set daha yapmak yerine erkenden yatsan nasıl olur?','Eve dön','target:home']
 if(i===4&&c.food<31)return ['Ben de bazen bütün günü tek kahveyle geçiriyorum, sonra akşamı zor ediyorum. Birlikte bir şeyler yiyelim mi?','Kafeye geçelim','plan']
 const session=nextSession(c)
 if(session&&[0,2,3].includes(i)&&session.open-c.date<70&&session.open-c.date>-36){
  return [['Ben de hazırlanıyorum. Bugünkü çalışmayı kaçırmayalım.','','Takımı birazdan orta sahaya topluyorum. Sen de geliyor musun?',
   'Bugünkü çalışmada senin de olmanı istiyorum. Giriş saatine bir bak.'][i],'Programı aç','trainingPlan']
 }
 if(w.rain>.32||w.snow>.24){
  if(i===1)return [w.snow?'Çatılardaki kar erimeden bir kare istiyorum.':'Kaldırımda biriken suya bakınca şehrin bir de tersini görüyorsun. Bir fotoğraf çeksene.','Kamerayı aç','coast:camera']
  if(i===0)return ['Bu havada sahile inersem ayakkabıların içi su dolar. Salona geçelim mi?','Birlikte idman yapalım','plan']
 }
 return ideas[i][(w.day+i+Math.floor(w.hour/6))%4]
}
export function catchUp(c,i,item,bubble,near){
 const [line,label,link]=topic(c,i)
 const plan=link==='plan'
 const go=plan?near?'friend:'+i+':plan':'find:'+i:link
 return bubble(line)+item(go,plan?'people':'arrow',plan&&!near?'Konumunu göster':label,plan&&!near?label:'')
}
