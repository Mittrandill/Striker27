export const clubs=[
 ['Azure FC','AZR','#132c52','#bcfb3d',58,'Port Azure'],
 ['Nova Stars','NVS','#cf223e','#ffffff',59,'Nova'],
 ['Arden Atlas','ATL','#f4f5fa','#23305c',60,'Arden'],
 ['Maris SC','MAR','#29adce','#fcffff',59,'Maris'],
 ['Solara United','SOL','#fec531','#132633',61,'Solara'],
 ['Northhaven','NHV','#863798','#f6cce5',60,'Northhaven'],
 ['Verdon Rovers','VER','#078958','#ffffff',62,'Verdon'],
 ['Arclight 1912','ARC','#ec5225','#181728',63,'Port Azure']
]
export const roles=[
 ['Santrfor','ST',[65,69,54,62,60],'Ceza sahasında son dokunuşu sen yap.'],
 ['Sol kanat','SLK',[73,56,60,66,55],'Çizgide hızlan, içe kat et ve fırsat yarat.'],
 ['Oyun kurucu','MOO',[58,56,70,68,58],'İki hat arasına sız, kilit pası sen ver.']
]
export const skills=['Hız','Şut','Pas','Teknik','Dayanıklılık']
export const needs={food:'Tokluk',water:'Su',energy:'Enerji',mood:'Moral'}
export const food=[
 ['Musluk suyu',0,3,{water:38},'Evde, ücretsiz'],
 ['Muz ve yoğurt',55,10,{food:24,energy:7},'Hızlı ara öğün'],
 ['Sebzeli omlet',95,25,{food:46,energy:12,mood:3},'Taze kahvaltı'],
 ['Tavuklu pilav',165,35,{food:68,energy:18},'Doyurucu ana öğün'],
 ['Maden suyu',25,5,{water:52,energy:3},'Serin bir mola'],
 ['Simit ve çay',85,25,{food:32,water:20,mood:6},'Sahilde kahvaltı'],
 ['Köfte ve ayran',280,50,{food:76,water:35,mood:11},'Kafenin özel menüsü'],
 ['Çift espresso',80,15,{energy:22,water:-8,mood:4},'Kısa süreli enerji'],
 ['Limonata',65,15,{water:46,mood:7},'Ev yapımı'],
 ['Taze elma',35,5,{food:16,water:8,energy:4},'Atlas Meydanı'],
 ['Peynirli açma',45,8,{food:25,energy:6,mood:3},'Alba Bakery']
]
// Footprint in metres, price, interaction
export const catalog={
 sofa:['Modüler koltuk',2.6,1.04,2900,'rest'],
 tv:['Sinema ünitesi',2.05,.44,3200,'watch'],
 bed:['Çift kişilik yatak',2.14,2.52,4100,'sleep'],
 desk:['Çalışma masası',1.57,.9,1750,'study'],
 island:['Mutfak adası',2.12,.85,2700,'food'],
 fridge:['Buzdolabı',.84,.83,2200,'food'],
 kitchen:['Mutfak tezgâhı',2.62,.78,3200,'food'],
 plant:['Deve tabanı',.64,.66,430,'rest'],
 light:['Lambader',.44,.44,650,'light'],
 carpet:['Dokuma halı',3.68,2.42,870,''],
 table:['Orta sehpa',1.2,.6,790,'rest'],
 chair:['Berjer',.94,.94,1220,'rest'],
 weights:['Halter seti',1.59,.95,1850,'lift'],
 bike:['Kondisyon bisikleti',.82,1.62,2400,'bike'],
 book:['Kitaplık',1.44,.44,1660,'study'],
 console:['Oyun konsolu',.95,.48,2750,'games'],
 coffee:['Kahve köşesi',1.12,.53,1340,'brew'],
 case:['Kupa dolabı',1.34,.58,3200,'trophy'],
 ball:['İmzalı top',.5,.5,900,'touch'],
 cactus:['Kaktüs',.46,.46,270,'rest'],
 cot:['Demir somya',1.1,2.16,580,'sleep'],
 pantry:['Ocaklı eviye',2.22,.72,1150,'food']
}
export const colors=['#e5dfcc','#1a292b','#c77942','#78917d','#385271','#842e37','#c4ef4a']
export const furniture=[
 ['kitchen',-5.5,-4.35,0,1],['fridge',-3.68,-4.34,0,1],['island',-5.34,-2.45,0,0],
 ['sofa',-.6,.66,2,0],['tv',-.6,-2.54,0,1],['table',-.6,-.93,0,2],
 ['carpet',-.56,-.6,0,4],['plant',-2.05,-3.47,0,0],['light',1.18,.69,0,2],
 ['bed',5.28,-3.25,0,4],['desk',5.8,1.9,3,2],['chair',2.11,-1.15,3,2],['plant',6.52,-.89,0,1]
]
export const contacts=[
 ['Luca','Takım arkadaşı','Daha iyi pas uyumu','court',[
  ['Dar alanda topu sana verince nereye koşacağımı kestiremiyorum. Sen nasıl oynamayı seviyorsun?',
   ['Tek dokunuş. Üçe birde deneyelim.',14,'pas','Ben sol tarafı boşaltırım. Ortadaki oyuncu üstüne geldiğinde pası bekletme.','rondo','Şimdi anladım. Sen topu kontrol ederken koşmaya başlarsam geç kalıyorum. Bir sonraki maçta daha erken çıkacağım.'],
   ['Önce adamımı geçeyim. Slalom çalışacağım.',8,'fit','O zaman koşuya başlamadan son çalımını beklerim. Özellikle çıkıştaki iki kapıya dikkat et.','slalom','Kapılar arasındaki dönüşünü gördüm. Pası son çalımdan sonra bekleyeceğim.']],
  ['Bizim sokakta frikik olunca herkes baraja benden önce girerdi. Hiç topun başına geçemedim. Sen bana hangisini gösterirsin?',
   ['Barajın üstünden aşırtmayı deneyeyim.',13,'shot','Kulübün frikik noktasından beş tane vur. Kaçının barajı geçtiğinden çok, nereye düştüğüne bak.','freeKick','Top düşmeye başladığında kaleci hâlâ havadaysa iş bitiyor. Bu kez ben de topun başına geçeceğim.'],
   ['Önce kaleciyle karşı karşıya çalışalım.',12,'pas','Güney kalesine geç. Beş top boyunca kalecinin ilk adımına bak, sonra konuşuruz.','drill','O ilk adımı izlemek işe yarıyor. Ben hep vuracağım köşeye bakıp kendimi ele veriyordum.']],
  ['Saha dışında da görüşsek iyi olacak. İkimizin de boş olduğu bir gün ne yapalım?',
   ['Sahilde yürüyelim, birer çay içeriz.',12,'mood','Yanıma gelince sahilde buluşmayı seç. Banka beraber yürürüz.','bench','Bugün eve giderken fark ettim, yolun yarısında futboldan hiç söz etmedik. İyi geldi.'],
   ['Pulse’a beraber gidelim.',9,'fit','Tamam, beni al. Isınmayı beraber yapınca son setten kaçamıyorum.','together','Son tekrarda sen bırakmayınca ben de bırakamadım. Beni böyle çalıştıran biri lazımmış.']]]],
 ['Sofia','Çocukluk arkadaşın','Tribünde daha çok destek','cafe',[
  ['Kıyının sabah seslerini tek bir fotoğrafla anlatmak istesem ilk neyi çekerdin?',
   ['İskeleden ayrılan vapuru. Bir kare getiririm.',12,'star','Martılar peşine takıldığında deklanşöre bas. Vapur adıyla albüme girince bana haber ver.','boat','Fotoğrafa bakınca halatların iskeleye düştüğü anı duydum. Serginin girişine bu kareyi koyuyorum.'],
   ['Günün ilk kahvesini. Tezgâha geçeyim.',11,'mood','Café Mira’da bir sipariş hazırla. Ben fincanı alanın yüzüne bakacağım.','serve','Fincanı iki eliyle tuttuğu anı yakaladım. Sabah dediğin tam da böyle bir şey.']],
  ['Makineyi bir gün evde bırakmaya niyetlendim. Birlikte kıyıya insek mi?',
   ['Sahilde oturup gelip geçenleri izleyelim.',14,'mood','Olur. Beni al, banka birlikte yürüyelim.','bench','Makine olmadan da yüzler aklımda kalıyormuş. En çok bunu merak ediyordum.'],
   ['Bir vapur turuna ne dersin?',15,'star','Gişede yolcu olarak beni seç. İki kişilik bilet alırsan üst güverteye çıkarız.','guest','Köprünün altına girerken ikimiz de aynı anda yukarı baktık. İnsan bazı anları çekmediğine seviniyor.']],
  ['Bazen bütün günü bir görüntünün peşinde geçiriyorum. Sen maç düşünmekten yorulunca ne yapıyorsun?',
   ['Yemek yapıyorum. Bu akşam da yapayım.',12,'mood','Hazır olunca bana yaz. Tezgâhtaki dağınıklığı da anlat, işin en sevdiğim kısmı o.','cook','Senden haberi alınca ben de tencereyi ocağa koydum. İlk kez akşam yemeğine vakit ayırdım.'],
   ['Mochi’ye mama götüreceğim.',11,'star','Mama kabını doldururken ön patilerine bak. Her seferinde aceleden kabın içine basıyor.','feed','Şu ufaklığın mama saatini ikimizden iyi bildiğine eminim. Yarın nöbet bende.']]]],
 ['Malik','Takım kaptanı','Takım dayanışması','locker',[
  ['Gençler maçtan önce yanıma gelip ilk on dakikayı soruyor. Sence önce neyi anlatayım?',
   ['İlk pası basit tutmayı. Üçe bir çalışacağım.',15,'pas','Sen bir seri oyna, kaç kere güvenli pası seçebildiğini konuşalım.','rondo','İlk pası kısa tutunca ikincisi için düşünmeye zaman kaldı. Gençlere bunu göstereceğim.'],
   ['Panik yapmadan ilk maçı bitirmeyi.',9,'coach','O zaman sıradaki lig maçını tamamla. Son düdükten sonra ilk dakikaları anlatırsın.','match','Maçı bitirince ilk top kaybının gözünde ne kadar küçüldüğünü hatırla. Gençlere de böyle anlatacağım.']],
  ['Kornerde ceza sahasını göremeyenlere taktik çizmek istiyorum. Bana yardım eder misin?',
   ['Orbit’teki taktik dergisine bakacağım.',14,'coach','Duran toplarla ilgili sayıyı bulursan özellikle arka direk koşularını incele.','study','Notunu tahtaya çizdim. Arka direkteki adamın neden beklediğini şimdi herkes anladı.'],
   ['Frikik noktasından beş top vurayım.',12,'shot','Vuruşları tamamla. Ben dönen topun düştüğü alanı işaretlerim.','freeKick','Bütün baraj ileri çıkınca oluşan boşluğu gördün mü? Birini oraya bırakacağım.']],
  ['Kaptan olunca herkes bana bir şey soruyor. Bugün de ben sana sorayım, biraz mola verelim mi?',
   ['Café Mira’da birlikte yemek yiyelim.',13,'mood','Gel, şu masaları senden önce kapmasınlar. Hesabı bu kez sen mi alıyorsun?','lunch','Yemekte çalan telefona bakmadığımı fark ettin mi? İhtiyacım varmış.'],
   ['Birlikte spor salonuna gidelim.',11,'fit','Yanıma uğra, beraber çıkalım. Bugün tekrarları ben sayarım.','together','Son sette nefesimizi aynı anda verdiğimizi duydum. Kaptanlık biraz da bu galiba.']]]],
 ['Adrian Hoca','Teknik direktör','İlk 11 için güven','locker',[
  ['Skor eşit. Kaleci üzerine çıkıyor, sağında bir arkadaşın var. Kararını nasıl verirsin?',
   ['Savunma üstüme gelsin, pası çıkarırım.',14,'pas','Üçe birde aynı baskıyı bulacaksın. Bir seri bitirip seçimini anlat.','rondo','Savunmacıyı kendine çektiğinde arkadaşına fazladan bir saniye veriyorsun. Aradığım düşünce buydu.'],
   ['Kalecinin ağırlığını verdiği ayağa bakarım.',10,'shot','Güney kalesinde bir seri bitiricilik yap. Her vuruşta kaleciyi izle.','drill','Köşeyi erken seçmekle kaleciyi okumak arasındaki farkı artık biliyorsun.']],
  ['Topu kaybedince ilk işin ne olacak?',
   ['Hemen en yakın pas yolunu kapatırım.',12,'coach','Orbit’teki taktik dergisinden pres örneklerine bak. İkinci adamın konumuna dikkat et.','study','İşte bu yüzden ilk hamlenin yönü önemli. İkinci oyuncu da ne yapacağını biliyor.'],
   ['Dönüşümü hızlandırmam gerek. Slalom çalışırım.',10,'fit','Son iki kapıya girerken adımlarını kısalt. Bitirince sonucu getir.','slalom','Ayağını yere sağlam basıp yön değiştirmen, düz koşu hızın kadar değerli.']],
  ['Bir sonraki lig maçı için kendine nasıl bir hedef koyuyorsun?',
   ['Son düdüğe kadar oyunun içinde kalacağım.',13,'coach','Sonucu ne olursa olsun maçı tamamla. Maçtan sonra birlikte değerlendirelim.','match','Bazen her şeyi bir kenara bırakıp maçın tamamına bakmak gerekiyor. Şimdi nerede zorlandığını konuşabiliriz.'],
   ['Bir golün hazırlığında ben de olacağım.',11,'star','O zaman bir lig maçında gol ya da asist yap. Acele etme, fırsat gelene kadar bu hedef açık.','contribute','Skora katkını gördüm. O pozisyonun öncesindeki koşunu da unutma.']]]],
 ['Eva','Menajerin','Sözleşme primi','cafe',[
  ['Yerel bir marka iki iş önerdi. Maç primi mi istersin, mahallede bir etkinlik mi?',
   ['Maç primi. Şartı ne?',10,'money','Sıradaki lig maçını tamamlayınca 1.200 avro. Maçtan sonra bana dön, ödemeyi onaylayayım.','match','Maç raporunu aldım. Şart yerine geldi, 1.200 avroyu hesabına aktardım.'],
   ['Etkinlik olsun. Nerede yapılıyor?',14,'star','Café Mira’da bir siparişin başına sen geç. İnsanlar seni saha dışında da tanısın.','serve','Kahveyi senin yaptığını öğrenince ilk müşterinin yüzünü görmeliydin. Fotoğraf kulübün sayfasına çıktı.']],
  ['Markalardan gelen her teklifi kabul etmiyorum. Senin için hangisini takip edeyim?',
   ['Hayvanlara destek veren kampanyayı.',15,'star','Mochi’nin mama kabını doldur. Başladığımızı duyurmak için bana haber vermen yeter.','feed','Haberi verdim. Mama desteğine mahalleden de katılanlar oldu.'],
   ['Spor malzemesi anlaşmasını.',9,'money','Deneme için Pulse’ta bir bisiklet seti gerekiyor. Tamamlayınca bana dön. Ücret 1.200 avro.','bike','Testin onaylandı. Deneme ücretini hesabına yatırdım.']],
  ['Sezon dosyanda hep istatistikler var. Biraz da saha dışını eklesek?',
   ['Bir gün birlikte oturup konuşalım.',14,'mood','Beni al, Café Mira’ya geçelim. İlk yarım saat telefonu çantamdan çıkarmayacağım.','lunch','Yemekte anlattıklarını dosyanın en başına koydum. Bu kez sayılardan önce sen varsın.'],
   ['Kıyıdan bir vapur fotoğrafı yollayayım.',11,'star','Albümüne vapuru ekle, sonra bana haber ver. Şehre neden bağlandığını o kareyle anlatırız.','boat','Dosyaya fotoğrafını ekledim. Yanına da “Evine dönerken gördüğü ilk şey” yazdım.']]]],
 ['Diego','Kondisyoner','Salonda daha verimli antrenman','gym',[
  ['Bugünkü çalışmayı neye ayıralım?',
   ['Pulse’ta bisikletle tempo çalışacağım.',12,'fit','Üç tempo aralığını da bitir. En hızlı olduğun anla en rahat olduğun anı karşılaştır.','bike','Son aralıkta temponu ölçmeyi öğrendin. Bir sonraki çalışmayı bunun üzerine kurarız.'],
   ['Esneyip toparlanmak istiyorum.',11,'rest','Pulse’ta dört hareketi tamamla. Bittiğinde omuzlarının nasıl hissettiğini soracağım.','stretch','Şimdi kollarını iki yana bırak. Omzunun ne kadar rahat hareket ettiğini hissettin mi?']],
  ['Birlikte çalışırsak sana saymak dışında nasıl yardım edebilirim?',
   ['Salonda formuma göz kulak olur musun?',14,'fit','Yanıma uğra, birlikte idmanı seç. Son tekrarı da ilkini de göreceğim.','together','Son tekrarda nefesini tutmadın. Bunu kendi başına çalışırken de sürdür.'],
   ['Bugünlük uyku düzenimi toparlasam yeter.',10,'rest','Alarmı kur. En az altı saatlik bir uykuya zaman ayırdıktan sonra bana yaz.','sleep','Dinlenmeye de idman kadar yer ayırman hoşuma gitti. Bugün acele etmeden başlarız.']],
  ['Topla çalışırken dengeni de ölçelim. Hangisini tercih edersin?',
   ['Topu ayağıma yakın tutarak slalom yapayım.',14,'fit','Kulüpte bütün kapıları geç. Çıkışlarda hızlanmadan önce topun nerede olduğuna bak.','slalom','Dönüşleri bitirdin. Şimdi aynı hareketi yaparken başını biraz daha uzun süre yukarıda tutabilirsin.'],
   ['Bitiricilikte kaleciyi deneyeceğim.',12,'shot','Beş vuruşta da destek ayağının yerini hatırla. Bitirince raporu getir.','drill','Şut çalışmasını bitirdiğine göre şimdi en dengeli hissettiğin vuruşu tekrar edebiliriz.']]]]
]
export function smooth(t,start,end){
 const x=Math.min(1,Math.max(0,(t-start)/(end-start)))
 return x*x*(3-2*x)
}
export const clamp=(v,a=0,b=100)=>Math.min(b,Math.max(a,v))
export const cash=n=>'€'+Math.round(n).toLocaleString('tr-TR')
export const time=n=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(Math.floor(n)%60).padStart(2,'0')
