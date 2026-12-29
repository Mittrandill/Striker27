import {byId} from './cast-list.js'
import {clubs} from './data.js'
import {timetable} from './households.js'
import {forecast} from './climate.js'
import {exchange} from './meetup-talk.js'

// A short invitation, something the person actually knows about and
// where the player can follow up. A numeric destination is a person.
const town={
 192:['Maçtan sonra biri bana düdüğün sesini sordu. Yıllardır çalıyorum, tarif edemedim.','Soyunma odasına girmeden saatine bak. Programı kaçırırsan hakem bir şey yapamıyor.','trainingPlan','İdman saatlerine bak'],
 193:['Gözümü çizgiden bir an ayırınca bütün tribün yer değiştiriyor sanki.','Theo’yla aynı pozisyona iki uçtan bakıp sonra çizimlerimizi karşılaştırırız.',194],
 194:['Ofsaytı tartışmadan iki dakika konuşabilirsek çayı ben ısmarlıyorum.','Marc’ın hakemliğe nasıl başladığını dinledin mi? Bir düdük hikâyesi var.',192],
 200:['Susam kokusu buraya kadar geliyor, değil mi? Ben Alba.','Kahvenin yanına açma götürürsen Clara sana cam kenarında bir yer bulur.','target:cafe','Café Mira’yı göster'],
 201:['Ben Iris. Senin için ayırdığım bir spor dergisi var. İstersen önce biraz sohbet edelim.','Fotoğraflarını vitrinde sergileyebilirsin. Üç farklı konuyu çek, sonra birini beraber seçelim.','coast:series','Vitrin için albümü aç'],
 202:['Hediye mi bakıyorsun, yoksa renkler mi çekti seni?','Asha, Vine’ın çatısında çiçek bakıyor. İki kasaya ne sığdırdığını görmelisin.',816],
 203:['Ayakkabının en çok neresi aşınıyor? Yürüyüşünü oradan okurum.','Frank eski bir formanın dikişinden hangi sezonda giyildiğini anlıyor. Ben bile o kadarını yapamam.',245],
 204:['Ben Yuna. İlk tren gelmeden çekirdeklerin kokusu perona ulaşsın isterim.','Kahveyi kendin hazırlamayı seviyorsan Clara’nın tezgâhına geç. Siparişleri sırayla alırsın.','target:cafe','Café Mira’ya git'],
 205:['Ellerimdeki kil bir türlü çıkmıyor. Alma ben. Çarkı denemek ister misin?','Kendi fenerini biçimlendirebilirsin. Kile şekil verdikten sonra fırından almayı unutma.','target:kiln','Terra’daki çarkı göster'],
 206:['Rosa ben. Şu kasalardan hangisi eve gidecek, hangisi tencereye?','Verde’den yumurtayla sebze al. Evde tek tavayla güzel bir kahvaltı çıkıyor.','coast:recipes','Tariflere bakalım'],
 207:['Nane mi limon mu diye sorunca herkes ikisi de diyor. Sen söyleme, tahmin edeyim.','Kardeşim Zoe denizi benden iyi tanır. Kıyıdayken ondan bir hikâye iste.',224],
 208:['Remy ben. Bu sabah aynı sokağın iki ucuna ayrı paketler geldi.','Bisikletini nerede bıraktığını unutursan haritadan bulursun. Benimki hep gözümün önünde.','target:cycle','Bisikletimi bul'],
 209:['Gölgenin rengi sence ne? Bugün sahne için onu karıştırıyorum.','Fotoğraf çektiğinde bir de arkadaki gölgelere bak. Bazen asıl sahne orada.','coast:camera','Bir kare deneyeyim'],
 210:['Eskiden trenin sesinden kimin sürdüğünü anlardım. Artık makinistten soruyorum.','Eski gar saatini çekeceksen peronun biraz uzağında dur. Malik o fotoğrafı çok sever.','target:station','Gara gidelim'],
 211:['Bir vapur düdüğü, iki martı, bir de fincan sesi. Şu koca şehrin sabahı bu.','Kıyıyı bir de güverteden dinle. İskelede Bay 27 için bilet sor.','target:ferry','İskeleyi göster'],
 212:['Ben Nina. Kronometremi evde bıraktım, bugün acelem yok.','Sahildeki yüzme parkurunu denedin mi? Ben bazen koşuyu orada bitiriyorum.','target:beach','Parkuru bul'],
 213:['Saatin geri kalıyorsa bırak bir bakayım. Şehirdekilerin yarısını ben ayarladım.','Sofia saat kulesinin bir karesini istiyor. Kadranı kadraja alıp ona kartpostal yollayabilirsin.','target:clock','Kuleye git'],
 214:['Bazen yalnızca birinin kolunu kaldırışından kumaşın dar geldiğini anlıyorum.','Lila’yla kumaş üzerine bir tartışmamız var. Ona kalsa her formanın bir de sokak hâli olmalı.',249],
 215:['Çocukların idmanı bitti. Şimdi hepsi aynı anda kaleci olmak istiyor.','Gençlerin en sevdiği çalışma slalom. Topla altı kapıyı sırayla geçiyorsun.','target:slalom','Slalom alanını bul'],
 216:['Jules ben. Prova arasında şehrin seslerini notalara dökmeye çalışıyorum.','Mei’nin bir piyanoyu dinlerken yüzüne bak. Yanlış sesi ben duymadan o bulur.',233],
 217:['Sokağın eski adını merak edenler hâlâ kapımı çalıyor. Öğretmenlik hiç bitmiyor.','Her günün notlarına bir hafta boyunca dönüp bakabilirsin. Bu şehrin tarihini de öyle tuttum.','coast:journal','Defterimi aç'],
 218:['Ciltlediğim her kitabın arasından bir hatıra çıkıyor. Geçen gün bir bilet bulduk.','Orbit’te Iris’e sor. Bir tanesinin kime ait olduğunu en sonunda öğrendi.',201],
 219:['Bankların yönüne bakıyordum. İnsanlar yan yana mı oturuyor, karşılıklı mı?','Bloom’da bir tur at. Oturacağı yere ilk kim karar veriyor, onu merak ediyorum.','target:park','Bloom Parkı’nı göster'],
 220:['Ben Tessa. Burada turuncu bir kedi gördün mü? Yine en rahat köşeyi bulmuştur.','Mochi’ye farklı günlerde uğra. Sana alışınca eve kadar gelebiliyor.','coast:cat','Mochi’ye bak'],
 221:['İyi ki karşılaştık. Bu ara kimse birbirine kart yollamıyor diye üzülüyordum.','Arkadaşlarına çektiğin fotoğraflardan kartpostal gönderebilirsin. Hangi kareyi bekliyorlar bir bak.','letters','Mahalle postasını aç'],
 222:['Eski vagonun boyasının altından üçüncü bir renk çıktı. Kenji ben.','Garın saatini de fotoğrafına alırsan peronun boyu daha iyi belli oluyor.','target:station','Garın yerini göster'],
 223:['Dolmuşla kim nereye gidiyor, çoğunu ezbere biliyorum. Ben Elena.','Pine Yolu’ndaki duraktan gara giden aracı kaçırma. Ella o yolu benden iyi biliyor.','target:bus','Durağa git'],
 224:['Kıyıya ilk gelişin mi? Ben Zoe. Bir gün dalgaları birlikte sayalım.','Kano için Aster Plajı’na git. Hava bozulduğunda iskeleden ayrılmadan önce seferlere bak.','target:kayak','Kanoları göster'],
 231:['Ben Clara. Sıranı beklerken bir kahve hikâyesi dinlemek ister misin?','Café Mira’da tezgâha yaklaşıp bir vardiya alabilirsin. İlk fincanda önce siparişe bak.','target:cafe','Café Mira’yı göster'],
 232:['Haritamda küçücük kalan bir iskele gerçekte bütün mahalleyi doyuruyor.','İskeleden kıyıyı tek kareye sığdırmak zor. Bir de kanodan bakmayı dene.','target:kayak','Kanoyu bul'],
 233:['Sesi bir türlü yerine oturmayan bir tuş var. Piyanonun en çok ona basılan tuşuymuş.','Jules’le aynı sesleri dinliyoruz ama duyduklarımız ayrı. Ona da sor.',216],
 234:['Denizde önce kolları sayarım. Sonra insanlar tanıdık gelmeye başlar.','Kıyıda denize girmek istersen Aster Plajı’ndaki kulvardan başla.','target:beach','Yüzme kulvarını bul'],
 235:['Bir çocuğa kahramanın pelerinini sordum. Önce cepleri olsun dedi.','Köprünün altından bakınca iki yaka da çizdiğim kitaplardaki gibi görünüyor. Vapura binersen aklında olsun.','target:ferry','İskeleyi göster'],
 236:['Ellerimden belli değil mi? Bugün de bir tekneye mavi seçiyorum.','Carlo ahşabın yaşını renginden anlıyor. Sandalının adını sormayı unutma.',255],
 237:['Noa ben. Mikrofonu kenara bıraktım, bugün biraz da kendimden söz edeyim.','İnsanların adreslerini ve nerede olduklarını rehberden görebilirsin. Tanıştıklarına bak.','directory:known','Tanıştıklarım'],
 238:['Bir zamanlar bu kıyıda film çekmiştim. Şimdi aynı ışığı bekliyorum.','Gün batımının saatini telefondan kontrol et. Yazın kamera hazırken güneş hâlâ tepede oluyor.','weather','Bugünkü gün batımına bak'],
 239:['Bazen bütün dalışın en güzel ânı yeniden yüzeye çıktığım an oluyor.','Sahile dönmek için en çok şu merdiveni kullanıyorum.','target:sea','Deniz merdivenini göster'],
 240:['Noah ben. Göstergenin son çizgisine bakıp duranlardan mısın sen de?','Tam dolu depoyla yola çıkacaksan Bay 27’de araçla pompaya yanaş.','target:petrol','Benzinliği bul'],
 241:['Bruno. Şu sesi bir daha duysam hangi parçadan geldiğini söyleyebilirim.','Aracına bir bakmam gerekirse atölyeye getir. Kaporta ile motoru ayrı ayrı kontrol ederiz.','target:workshop','Atölyeyi göster'],
 242:['Ben Nadia. Akşam vardiyasında en çok ne satılıyor dersin?','Bir gün de sebzeyi Rosa’dan al. Hangisi bu akşam pişer, hangisi yarına kalır, sana söyler.','target:grocer','Verde’yi göster'],
 243:['Takım fotoğrafında herkesin adını bilmek benim işim. Seninle de tanışalım. Bianca.','Maçtan önce üstünü değiştirecek yer ararsan kulübün soyunma odasına gel.','target:teamRoom','Soyunma odasına git'],
 244:['Ben Maya. Saha kenarından yürümeni görmüştüm. Bugün nasılsın?','Diego’ya uğrarsan salonda birlikte çalışmayı teklif et. Bire bir ilgilenmeyi sever.','friend:5:plan','Diego’ya yaz'],
 245:['Frank ben. Yedek formandan sorumluyum, adını bir de senden duyayım.','Dolabına gitmeden önce hangi numarayla kaydedildiğine bir bakalım.','profile','Oyuncu kartımı aç'],
 246:['Hector. Girişte bir yüzü iki kere görürsem kolay kolay unutmam.','Takım toplanıyorsa sahaya çıkmadan önce odana uğrayıp üstünü değiştir.','target:teamRoom','Soyunma odasını işaretle'],
 247:['Çimle uğraşmaktan bazen kendi bahçeme vakit kalmıyor. Victor ben.','Güney kalesini bitiricilik için ayırdık. Beş şutu orada dene.','target:court','Kaleyi göster'],
 248:['Vitrin için bir ışık arıyordum. Günün bu saatinde camlarda neler görüyorsun?','Sergide en zor karar ilk kareyi seçmek. Sen hangisini asacaksın?','coast:series','Vitrine bak'],
 249:['Merhaba, Lila ben. Bir forma tasarlasan ilk hangi rengi seçerdin?','Celia kumaşı kestiği anda omuzda nasıl duracağını biliyor. Onun da fikrini al.',214],
 250:['Kasadan yüzler geçiyor. Ben en çok kimlerin birlikte geldiğini hatırlıyorum.','Clara’nın tezgâhındaki vardiyayı dene. Hem müşteriyi görürsün hem de biraz para kazanırsın.','target:cafe','Café Mira’ya git'],
 251:['Alina ben. Markette en sevdiğim saat taze ürünler gelince başlıyor.','Çantanda neler var bir bak. Alışverişten önce akşam yemeğinin malzemelerini sayabilirsin.','coast:pantry','Malzemeleri kontrol et'],
 255:['Carlo ben. Balıkçılıkta ilk öğrendiğim şey beklerken sohbet etmekti.','İskeleye gelince oltayı at. Misina fazla gerilirse biraz boşluk ver.','target:rod','Olta yerini göster'],
 320:['Tam seni düşünüyordum. Bizim sokağın maçlarını hâlâ anlatıyor musun?','Yan yana oynayınca pasını ne zaman vereceğini bilmem gerek. Bir seri çalışalım.','target:rondo','Üçe bir pası göster'],
 321:['Şu ışığı görüyor musun? Bir dakika sonra bambaşka olacak.','Eski fotoğrafların yanına bir yenisini koymak istiyorum. Side Net için ne eksiğimiz kaldı?','story','Side Net’e bak'],
 322:['Kaptan olunca herkes senden ilk konuşmayı bekliyor. Bu sefer seni dinleyeyim.','Aklında soru kaldıysa takımın programını beraber açalım.','trainingPlan','İdmanları göster'],
 323:['Sahanın dışında da biraz konuşalım. Seni en çok hangi pozisyon düşündürüyor?','Serbest vuruşta topun başına geç. Yön tuşlarıyla köşeni belirle, şutu sen başlat.','target:freeKick','Frikik alanını işaretle'],
 324:['Bugün ajandayı kapattım. Nasılsın, gerçekten?','Dosyan için sana en çok benzeyen fotoğrafı seç. Formalı olman şart değil.','coast:photos','Fotoğraflarıma bak'],
 325:['Turu tamamladın mı, yoksa benimle gelmek için mi durdun?','Pulse’a uğrarsan ısınma için esnemeyle başla. İstersen beraber gidelim.','friend:5:plan','Birlikte plan yapalım'],
 427:['Marco ben. Burada ilk gününü hatırlayan tek ben miyim?','Topu kontrol ederek dönüş çalışacaksan altı kapıyı da sırayla geç.','target:slalom','Slalom alanını göster'],
 566:['Elias. Kıyıda görünce herkes vapurumu nereye bıraktığımı soruyor.','Bay 27’de yanına bir arkadaş alabilirsin. Gişede adını seç, iki bilet keseriz.','target:ferry','İskeleyi göster'],
 567:['Suyun üstündeki ışıklara aldanma. Sahildekilerle karışıyorlar.','Vapur geçerken martılara simit atmayı dene. En önden gidenin peşine yarısı takılır.','target:ferry','Gişeyi göster'],
 568:['Olivia ben. Bir aileyi yıllar sonra yeniden görünce önce seslerinden tanırım.','Ada’yı Meridian’da bulursun. Şehirde en çok insanı tanıyan odur.',812],
 569:['Bir gün menüye kendi adımla bir çorba koyacağım. Şimdilik soğanlar bende.','Kıyıda iki kişilik bir masa var. Pişirdiğin yemeği sefer tasına alıp bir arkadaşını çağırabilirsin.','target:supper','Rıhtımdaki masayı göster'],
 664:['Leo ben. Stadın dışından dinleyince tribün nasıl geliyor kulağına?','Kai ritmi kurar, ben girerim. İlk kez nasıl yaptığımızı ondan dinle.',667],
 665:['Eski formaları topluyorum. Küçükken kaç numara giyerdin?','Frank dikişlerine bakıp bir formanın orijinal olup olmadığını söyleyebiliyor.',245],
 666:['Lena ben. Merak etme, mikrofon kapalı. İki dakika soluklanalım mı?','Röportajdan önce hep sıralamaya bakarım. Son maçın tabloyu nasıl değiştirdiğini gördün mü?','league','Puan durumunu aç'],
 667:['Davulu yanımda taşımadığım günlerde bile parmaklarım ritim tutuyor.','Leo son maçı tribünden nasıl duyduğunu merak ediyordur. Bir uğra.',664],
 731:['Lucia ben. Bahçeyle aran nasıl? Avucunda bir çekirdek görüyorum sanki.','Fesleğenin varsa yemeğin sonunda kullan. Evde nelerin kaldığına birlikte bakalım.','coast:pantry','Çantayı aç'],
 732:['Mateo ben. Şu elle bir tane de top tutmayı öğrenseydim iyi olurdu.','Lucia’nın her ağacın altında anlattığı ayrı bir anı var.',731],
 733:['Socks’u arıyorsan haberin olsun, misafirlere benden önce alışıyor.','Tessa şehre gittiğinde bir de Mochi’ye bakıyor. Bir kap mama götürsen iyi olur.','coast:cat','Mochi hangi tarafta?'],
 800:['Henrik ben. Kutuları ayırırken hiç beklemediğim şeyler buluyorum.','Kasanın başında Nadia varsa neyin ne zaman geleceğini sor. Depodan bile önce öğrenir.',242],
 801:['Ben Anton. Bir kemanın kapağını kapattıktan sonra ilk sesi duymak için hâlâ heyecanlanıyorum.','Mei’ye sor, o da benim gibi arızayı önce kulağıyla arar.',233],
 802:['Raul. Arka koltukta unutulanların listesi bugün de uzadı.','Garın önünde bazen bir sonraki yolcuyu beklerken kahve alırım. Yuna’nın kavurduklarını dene.','target:roastery','Kavurma dükkânını göster'],
 803:['Yelken yarışında başlangıç bayrağını görmeyen birini tanıyor musun? Ben tanıyorum.','Rüzgâr dönmeden denize çıkmak istiyorsan önce gökyüzüne bak.','weather','Hava durumunu göster'],
 804:['Taşınırken en sona kalan eşya hep en ağır olanı. Tomas ben.','Evin için bir şey arıyorsan mobilyacıya uğra. Teslim ettiklerini evde yerleştirebilirsin.','target:store','Mobilyacıya git'],
 805:['Finn ben. Ekranda gördüğün bir fotoğrafı ilk defa kâğıtta tutmak bambaşka.','Iris’in vitrini için üç farklı konu çekmen yeterli. Hangisini bastıracağını sonra seçersin.','coast:series','Sergiye bak'],
 806:['Martin ben. Bu sokakta kaç kişinin aynı pencereye baktığını sayıyordum.','Ines’e yeni bankların yerini sor. Benim çizdiğimden daha iyi bir yer buldu.',219],
 807:['Simon. Forma görünce maç saatini sorasım geliyor, alışkanlık işte.','Kulüpte Maya’yla tanıştın mı? Takımın geçmişini tek tek biliyor.',244],
 808:['Pedro ben. Evde yaptığın bir yemeği herkesin önüne koysaydın ne seçerdin?','Rosa yıllardır benim için en güzel meyveyi ayırır. Pazar tezgâhını sana göstereyim.','target:fruit','Pazara git'],
 809:['Jin ben. Kameranın arkasında o kadar çok durdum ki artık fotoğraf çektirmeyi unuttum.','Kareyi biraz geniş tut, yürüyen kişiye önünde boşluk bırak. İstersen şimdi bir dene.','coast:camera','Kamerayı aç'],
 810:['Talia Brooks. Şu geçitte çocuklar bazen benden önce el kaldırıyor.','Aracınla Altis tarafına geçeceksen Vine’da yer ara. Geçitlerin ve kaldırımların önü açık kalsın.','target:tower','Otoparkı göster'],
 811:['Ethan. Devriyeye çıkınca ilk iş dükkânların kepenk seslerini dinlerim.','Naomi mahalle toplantılarını karakolda yapıyor. Yerini bilmiyorsan işaretleyeyim.','target:police','Karakolu göster'],
 812:['Ada ben. Nöbet çıkışında en çok sıradan bir gün dinlemeyi seviyorum.','Meridian’a gelirsen danışmada Neil’i bul. Hangi kapıdan gireceğini söyler.',819],
 813:['Robin. Ambulansın içinde en çok yolun ne kadar kaldığını soruyorlar.','Felipe şehrin her sokağını ezbere bilir. İskeleye en iyi yolu o buldu.',814],
 814:['Felipe. Bu yollardan gece de gündüz de geçtim. İlkbaharda en çok kokuları değişiyor.','Meridian’ın acil girişi ayrı. Ambulans için o kapının önünü her zaman açık bırak.','target:emergency','Acil girişini göster'],
 815:['Colm ben. Dolmuşun ilk yolcularını çoğu gün çantalarından tanıyorum.','Elena hattı düzenlerken durakları yürüyerek tek tek ölçtü. Bir de ondan dinle.',223],
 816:['Asha ben. Benim çalıştığım asansöre arabayla biniliyor.','Vine artık Olive Parkı’nın doğusunda, Altis yolunda. Girişteki alana yaklaşınca asansörü çağırabilirsin.','target:tower','Vine’a git'],
 817:['Ronan ben. Deplasmanda en önce kimin uyuyacağını tahmin edebiliyorum.','İç saha maçlarında da birlikte gidiyoruz. Soyunma odasından çıkınca otoparkta buluşalım.','target:teamBus','Takım otobüsünü göster'],
 818:['Naomi Foster. Bir mahalleyi tanımak istiyorsan önce insanlarını dinleyeceksin.','Kavşakların yeni düzenini en iyi Talia anlatır. Trafik onun işi.',810],
 819:['Neil ben. Yön tarif ede ede binanın krokisini ezberledim.','Meridian’da normal girişle acil girişi farklı. Danışmaya gelmek için ana kapıyı kullan.','target:hospital','Ana girişi göster'],
 820:['Ella. Bazen direksiyondan inince de durakları saymaya devam ediyorum.','Pine Yolu’ndan gara servis var. Yürümek istemezsen durağı işaretleyeyim.','target:bus','Pine Yolu’na git'],
 821:['Ben Arthur. İstasyondan ayrılan son yolcu çoğu zaman benim.','Garda vagonlarla uğraşan Kenji’yi ara. Bir trenin kaç defa yenilendiğini anlatır.',222]
}
const football={
 'Çizgi kalecisi':['İlk adımımı hep şutu çekecek oyuncunun ayağına göre atarım.','Şut anında kalecinin hangi ayağına yüklendiğine bak. Öbür yana uzanması daha uzun sürer.','court'],
 'Libero kaleci':['Kaleden bu kadar uzaklaşınca tribünün sesini bile farklı duyuyorum.','Kaleci üzerine çıkıyorsa son vuruştan önce başını kaldır. Kalenin boşta kalan tarafını gör.','court'],
 'Çapa':['Orta sahada sessiz kalan birinin çok işi var demektir.','Baskı gelirken ilk pası yakındaki oyuncuya ver. Üçe birde bana ne kadar zaman kazandırdığını görebilirsin.','rondo'],
 'Oyun kurucu':['Topu almadan önce omzumun üzerinden iki kere bakarım. Bazen maçtan sonra da yapıyorum.','Pas atmadan önce diğer arkadaşının koşusuna bak. Üçe birde boştaki oyuncu sürekli değişir.','rondo'],
 'İki yönlü':['İki ceza sahası arasında kaç kez gidip geldim, sonunda saymayı bıraktım.','Tempoyu korumak için Pulse’ta bisikleti seçiyorum. Üç aralık boyunca gücünü bölüştür.','gym'],
 'Bindiren bek':['Ben koşuya başladığımda pas daha orta sahadan çıkmamış oluyor.','Yön değiştirirken top çok açılıyorsa slalomda son iki kapıyı biraz daha yavaş geç.','slalom'],
 'Çizgi oyuncusu':['Saha kenarında azıcık boşluk görsem yetiyor.','Çizgiden içeri dönerken top ayağından ayrılmasın. Slalomun son iki kapısı tam bunun için.','slalom'],
 'İçe kat eden':['Topu çizgide alıp içeri kat ettiğim anı seviyorum. Kalecinin gözü önümdeki savunmacıda kalıyor.','Frikikte ilk topu köşeye, ikincisini biraz içeri vur. Kalecinin ne zaman hareketlendiğine bak.','freeKick'],
 'Pasör stoper':['Topu oyuna sokarken tribün bazen herkesten önce boş adamı görüyor.','Geriden çıkışta kısa pası aceleye getirme. Üçe birde baskıyı biraz üzerine çek, sonra oyna.','rondo'],
 'Kesici':['Herkes kayarak aldığım topu hatırlıyor. Ben ayakta kazandıklarımı daha çok seviyorum.','Üçe birde savunmacının önce hangi pas yolunu kapattığını izle. İkinci oyuncu sana boşluğu gösterir.','rondo'],
 'Çalımcı':['Biri hangi yöne döneceğimi sorunca söyleyemiyorum. Çoğu zaman ben de son anda karar veriyorum.','Slalomda bütün kapıları aynı hızla geçmeyi deneme. Dönüşe kısa adımlarla gir.','slalom'],
 'Hedef santrfor':['Sırtım kaleye dönükken arkadaşımın sesini duymak bütün işimi kolaylaştırıyor.','Bitiricilikte ilk beş şutun birinde kaleciyi bekle. Üzerine çıkınca köşede açılan yere bak.','court'],
 'Fırsatçı':['Kaleciden dönen topun nereye gideceğini tahmin etmek en sevdiğim oyun.','Bitiricilik çalışmasında beş şutun beşini de aynı köşeye göndermek zorunda değilsin.','court']
}
const drillLabel={gym:'Pulse Spor Salonu',court:'Bitiricilik',rondo:'Üçe bir pas',slalom:'Topla slalom',freeKick:'Frikik'}
const atWork={
 touch:'Çantamı kale yaptığım günlerden kaldı bu alışkanlık. Birkaç dokunuş yetiyor artık.',
 draw:'Bir saniye, şu çizgiyi bitireyim. Tamam. Ne diyordun?',
 paper:'Gazetenin en arkasından başlarım. Önce maç sonuçları, sonra haberler.',
 tactics:'Tahtada herkes istediğim yere koşuyor. Bir de sahada öyle olsa!',
 call:'Tam kapatıyordum. Birazdan geri ararım dedim.',
 drink:'İyi denk geldin. Bir su molası vermiştim.',
 stretch:'Şimdi çok daha iyi. Bütün sabah omuzlarım kasılmış.',
 notes:'Şunu bir yere yazmasam akşama kalmadan unutacağım.',
 watch:'Saate bakıp duruyorum, kusura bakma. Bir yere yetişmem gerekiyor.',
 message:'Telefonu cebime koyayım. Anlat, seni dinliyorum.',
 chat:'Biz de tam biraz laflıyorduk. Gel, sen de katıl.',
 rest:'Şöyle bir durup nefes alayım dedim. Senin günün nasıl geçiyor?'
}
export function localVoice(c,id){
 const p=byId.get(id)
 if(!p)return
 let row=town[id]
 if(p.club!=null){
  const [start,line,stop]=football[p.job]
  const intro='Ben '+p.name.split(' ')[0]+'. '+start
  row=[intro,line,'target:'+stop,drillLabel[stop]+' · Yol tarifi']
 }
 const [intro,tip,to,label]=row
 const person=byId.get(to)
 return {intro,tip,action:person?'contact:'+to:to,label:person?person.name+' ile konuş':label}
}
export function greeting(c,id,actor,visit){
 const p=byId.get(id),voice=localVoice(c,id)
 const agenda=actor?.agenda?.plan
 const visitPlan=agenda?.meeting
 if(visitPlan?.cancelled&&agenda.minute>=visitPlan.at&&agenda.minute<visitPlan.end){
  const name=byId.get(visitPlan.other).name.split(' ')[0]
  return c.civic?.rescue?.id===visitPlan.other?
   name+' için ambulans çağırmışlar. Bugün buluşacaktık, şimdi hastaneden haber bekliyorum.':
   name+' hastaneden çıkmış. Bugünkü planı erteledik, biraz dinlensin. Akşam arayıp nasıl olduğunu soracağım.'
 }
 if(actor?.atStop&&agenda?.breakAt.other!=null){
  const scene=exchange(actor)
  if(scene?.met)return scene.line
  const who=byId.get(agenda.breakAt.other).name.split(' ')[0]
  return who+' ile burada buluşmak için sözleştik. Biraz vaktim var, seni dinliyorum.'
 }
 if(!visit)return voice.intro
 const sky=forecast(c),plan=timetable(c,id,sky),now=actor?.interlude?.kind
 const picks=[]
 const soon=plan.next.at-c.date<20
 if(actor?.atStop&&plan.key==='break')picks.push('Biraz ara verdim. Saat '+plan.next.when+' gibi dönmem lazım. Birlikte biraz vakit geçirebiliriz.')
 if(actor?.commuting&&!actor.atStop)picks.push(plan.key==='back'?'Eve gidiyordum. Epey bir yolum var, kısa bir mola iyi geldi.':
  'Yolda karşılaşmamız iyi oldu. Birkaç dakikam var.')
 if(atWork[now])picks.push(atWork[now])
 if(sky.thunder)picks.push('Gök gürültüsünü duydun mu? Bugün işlerimi erkenden bitireceğim.')
 else if(sky.snow>.2)picks.push('Karda yürüyünce sesler ne kadar değişiyor. Az önce kendi ayak sesimi bile tanıyamadım.')
 else if(sky.rain>.36)picks.push('Yağmur biraz hafiflesin diye bekliyordum. Sen de ıslandın mı?')
 else if(sky.degrees>=28)picks.push('Bugün '+sky.degrees+' derece. Sahile gitsem mi diye düşünüyorum.')
 else if(sky.light==='Gece')picks.push('Bu saatte şehrin sesini daha çok seviyorum. Daha uyumadın mı?')
 else if(soon&&plan.key==='work')picks.push('Saat '+plan.next.when+' olmadan toparlanmam lazım. İyi ki uğradın.')
 if(p.club!=null){
  const r=c.results?.[0]
  if(r&&!r.forfeit&&r.foe===p.club)picks.push('Bizimle oynadığınız '+r.score.join(' – ')+' biten maçı hâlâ konuşuyoruz. Sen neler hatırlıyorsun?')
  else if(p.club===c.club)picks.push('Aynı formayı giydikçe insan birbirini konuşmadan da anlamaya başlıyor.')
  else picks.push(clubs[p.club][0]+' ile bugün de maç konuşmaktan başka bir şey yapamadık.')
 }
 picks.push(voice.tip)
 const known=byId.get(actor?.peer?.id)
 if(known)picks.unshift(known.name.split(' ')[0]+' ile konuşuyorduk. Seni de görmüş olduk.')
 return picks[(visit-1+sky.day)%picks.length]
}
