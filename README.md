# STRIKER 27 · Futbol kariyeri

Port Azure’da ilk sözleşmeni imzaladın. Terra Sokak’taki evinden çıkıp Aster sahiline in, insanlarla tanış ve yedi haftalık ligde ilk 11’e girmeye çalış.

## Başlarken

Arşivi bir klasöre çıkar. **index.html** dosyasını güncel bir masaüstü tarayıcısında aç. Hazır sürüm için kurulum gerekmiyor. WebGL 2 ve grafik hızlandırmayı etkin tut. Kare hızı düşükse Ayarlar menüsünden **Performans** seç.

**MetaHuman artık ana sürüm.** [Oyunu aç](http://127.0.0.1:5277/) veya dosyadan oynuyorsan `index.html` dosyasını kullan. Eski `metahuman.html` bağlantısı da çalışır. Sunucu kapalıysa oyun klasöründe `npm start` çalıştır. Node.js yeterli. Eski sekmeyi **Ctrl + F5** ile yenilemeden önce devam eden maçı bitir.

**Kayıt** aynı cihaz, tarayıcı profili ve adreste tutulur. Ana oyun mevcut MetaHuman kariyerini bulursa doğrudan onu açar. Sadece klasik kaydın varsa **Devam Et** onun bir kopyasıyla başlar. MetaHuman `s27.epic.career` alanına, [klasik sürüm](http://127.0.0.1:5277/index.html?classic) `s27.career` alanına yazar. İkisi bağımsız ilerler. Ana menüde **Ayarlar → Klasik sürümü aç** ile önceki görünüme geçebilirsin. `localhost`, `127.0.0.1` ve dosyadan açılan sayfaların kayıtları farklı olabilir. **Yeni Kariyer** ile oluşturduğun futbolcuyu kaydettiğinde etkin sürümün kaydı değişir. Hızlı Maç kariyerini etkilemez.

### Karakterini oluştur

**Yeni Kariyer** ile bir yüz seç. Mevcut kayıtta **Tab → Futbolcum → Görünümü düzenle** yoluyla aynayı yeniden açabilirsin. Başın iki yanını ve enseyi görmek için modeli döndür. Çene, burun, dudak, kulak ve gözleri ayrı ayrı ayarlayabilir, kaşları ve iris rengini değiştirebilirsin. 36 saç ve 16 sakal seçimi kazınmış ve sinekkaydı seçeneklerini de kapsıyor. Saçın hacmi, tarama yönü, sakalın uzunluğu ve renkleri ayrı ayarlanabilir.

**MetaHuman yüzleri** normal oyun, diyalog, karakter düzenleme ve maçlarda çalışır. 198 kayıtlı yüz profili ve 16 düzenleyici yüzü için MetaHuman Creator’dan alınan biçimler dört ayrıntı düzeyinde hazırlanmıştır. Bu sayı, rehberdeki 178 kişinin yanı sıra uyumluluk modellerini de içerir. Gözlerle yüzün hareketlerini oyun yönetir. 35 saçlı modelde yakın plan telleri tutamın eğimini izler. Saçını çevirerek alın çizgisine ve uçlarına bakabilirsin. Kazınmış modelde bu katman kapalıdır. Vücut ve yürüyüşte Rocketbox iskeleti, saç ve sakalda oyuna özel tel ve tutamlar kullanılır. Ayrıntılar için [üretim notlarına](tools/metahuman/README.md) bak.

## Görüntü ayarları

**Ayarlar → Grafik kalitesi** menüsünden ekranına ve bilgisayarına uygun seçeneği belirle. İlk açılışta oyun, araç kaplamalarını ve kıyıdaki ışık efektlerini hazırlarken biraz bekletebilir. Yeni bir bölgeye ilk gelişinde de kısa bir duraklama yaşayabilirsin.

| Ayar | Görüntü |
| --- | --- |
| Performans | Renk dokularını korur. Dinamik gölgeleri ve ek görüntü efektlerini kapatır. |
| Yüksek | Varsayılan ayar. HDR çevre ışığı, yüzey kabartıları, temas gölgeleri, ışık parlaması ve yakın plan çim kullanır. Kuru kaldırım ve asfalt mat kalırken otomobil boyası, cam ve metal yüzeyler çevre ışığını yansıtır. |
| Ultra | Gölge haritasını 2048’den 4096 piksele, sahada yakından görülen çim tutamlarının sayısını 30.100’den 64.000’e çıkarır. Her tutamda iki çim yaprağı vardır. Ekran kartı destekliyorsa 4× MSAA kullanır. |

Yüksek ayarında kenarlar son görüntü üzerinde yumuşatılır. Güneş gölgesinin konumu, kamera hareketinde titreşimi azaltmak için gölge haritasının piksellerine hizalanır. Çim, taş, ahşap, asfalt ve metalin pürüzlülüğü, kabartısı ve ıslakken ışığa tepkisi oyun genelinde aynı yüzey sisteminden gelir.

**Sokak aydınlatması** Yüksek ve Ultra ayarlarında yakındaki cephelerin rengi ve gökyüzünü ne kadar kapattığı kaldırıma yansır. Gün ışığına göre değişen bu etki, bina konumlarından hesaplanan yerel bir ışık haritası kullanır. Yürüyenlerin ayakları, araçların lastikleri ve yol kenarındaki eşyalar zemine temas gölgesi düşürür. Kaldırım bordürlerinin taşları ve çiçeklikler üç boyutludur. Deniz ve kıyı suyunda mevcut malzemeler korunur.

**Yağmur yansımaları** Yüksek ve Ultra ayarlarında ıslak asfaltı ve kaldırımları etkiler. Yansımalar ekrandaki renk ve derinlikten hesaplanır. Görüş alanından çıkan nesneler kenarlarda kaybolur. Kuru zeminde bu ek işlem kapanır.

**Su yansımaları** Yüksek ve Ultra ayarlarında kıyıya ve havuzlara yaklaştığında devreye girer. Gökyüzü, köprü, vapur veya havuzun yanındaki ev ters açıdan çizilir. Tek bir yansıma kamerası, görünür ve en yakın su yüzeyi için kullanılır. Performans modunda dalgalar ve ışık parlaması sürer, ek kamera kapalıdır.

**Uyarlanabilir çözünürlük** varsayılan olarak açık. Kare hızı iki ölçüm aralığı boyunca 49 FPS’nin altında kalırsa oyun 3B görüntünün çözünürlüğünü bir kademe düşürür. Arka arkaya beş kare en az 55 milisaniye sürerse çözünürlük daha hızlı düşer. Altı aralık boyunca 57 FPS’nin üzerine çıkarsa ayrıntıyı geri getirir. Her aralık yaklaşık 0,85 saniye sürer. **F3** ile FPS ve seçilen grafik ayarının çözünürlük yüzdesini görebilirsin. Yazılar ve menüler bu ayardan etkilenmez.

**Yüksek** ve **Uyarlanabilir çözünürlük** birlikte önerilir. Ölçek %100, %90, %80, %75 ve %70 arasında değişir. %70’te ana 3B geçiş tam ölçekteki piksel sayısının yaklaşık %49’unu işler. Renk dokularının örnekleme seviyesi ölçeğe göre düzeltilir. Kenar yönünü hesaba katan büyütme ve sınırlı keskinleştirme son görüntüyü oluşturur. Kaynak dokular aynı kalır, ince kenarlar düşük ölçekte bir miktar yumuşayabilir. Bu WebGL yöntemi tek kareyle çalışır. NVIDIA DLSS, hareket vektörleri ve yapay kare üretimi kullanılmaz.

[Görsel arşiv](comparison.html) önceki sürümlerdeki sahil, ev, kulüp, çim ve ışık denemelerini içerir. Arşivdeki tabelalar ve kişiler eski görünümleriyle yer alabilir.

## Aster’da ışığı takip et

**M** ile haritayı açıp bir durak seç. **V** ile göz hizasından incele. **H** ekranında güneşin doğacağı ve batacağı saatleri görebilirsin. Yüksek ve Ultra ayarlarında güneşin konumu değiştikçe ağaçların ve saçakların gölgeleri de yön değiştirir.

1. **Atlas Meydanı**’ndaki çeşmeye yaklaş, on iki su kolunun çinilerin üzerinde bıraktığı halkaları izle. Akşam Orbit Books’un ışıklı vitrininden Café Mira’ya yürü. Yağmurda kaldırıma yansıyan tabelaları görmek için Yüksek veya Ultra’yı seç.
2. **Aster Plajı**’ndan iskeleye doğru yürürken deniz merdivenleriyle can simitlerini görebilirsin. Kayalıklardan Cape Sol Feneri’ni, karşı kıyıda Luna Hisarı’nı görebilirsin. Güneş batarken köprünün askı halatlarındaki ışıklar ve yalıların pencereleri suya yansır.
3. **Cedar Evleri**’ndeki ahşap terasları ve havuz kenarını dolaş. Plajdaki sekiz ve havuzların çevresindeki on iki şezlongdan birine yaklaşıp **E** ile uzan. 35 oyun dakikasında 14 enerji ve 7 moral kazanırsın. Muse Avlusu ve Linden Avlu’daki çeşmelerden su içebilirsin.
4. **Aster Garı**’ndaki büyük saat kariyer saatini gösterir. Tren tam ve buçuk saatlerde perona girer, on dakika sonra ayrılır. Perondan trenin kapılarının açılıp kapanışını izleyebilirsin.
5. **Willow Parkı**’nda balıkları izlemek için göletin çinili kenarına yaklaş. Kameriyede veya ağaç altındaki banklarda dinlen. Cypress yoluna devam edip değirmende kanatların taş duvardaki gölgesini, Kemer Seyir Yeri’nde lavantaların ardındaki su kemerini gör.
6. Kulüpte forma askılarını ve kariyerine göre değişen kupa vitrinini incele. **Azure Arena**’da yere yakın kamerada kramponlardan kalan izleri, gece projektörlerinin yönlerine göre ayrılan oyuncu gölgelerini ve tribünleri görebilirsin.

**Tab → Kamera** ile değirmeni, su kemerini, hisarı ve köprüyü albümüne ekleyebilirsin. Görüntüyü **Boşluk** ile çek. Fotoğraf konusunun tanınması için yapıyı kadraja al.

### Konuşmaların kasabada bıraktığı izler

**Tab → Rehber** bölümünde bir ad ara veya karşılaştığın kişiyle **N** tuşuyla konuş. “Aklında bir şey mi var?” seçeneğiyle sözü ona bırak. **1** ya da **2** ile yanıt ver. Ertesi oyun gününde aynı yerden geçerken değişen ayrıntıya bak. Haberi okuduktan sonra da seçiminin izi kalır.

| Kiminle konuşabilirsin? | Ertesi gün nereye bakabilirsin? |
| --- | --- |
| Iris Vega ve Alba Moretti | Orbit Books ve Alba Bakery’deki resimli tezgâh notları |
| Flora Bell ve Axel Ramos | Saat kulesinin iki yanındaki çiçekçi ve spor mağazasının tezgâhları |
| Yuna Sato ve Alma Rossi | Platform Roasters ve Terra Studio’da kasanın yanındaki kartlar |
| Jules Laurent ve Vera Novak | Muse ve Linden avlularındaki sergi kutuları |
| Edgar Weiss ve Kenji Ito | Aster Garı’nın hatıra vitrini |
| Clara Santos ve Dante Cruz | Café Mira’nın duvarları ve kayıt köşesi |
| Bruno Vidal ve Nadia Karim | Apex Auto’nun çalışma alanı ve Bay Market’in tezgâhı |
| Bianca Morel, Maya Reed ve Frank Olsen | Kulüp danışması, sağlık odası ve soyunma odası |

## Hava ve mevsimler

Kasabada veya evde **H** tuşuna bas. Telefonda **Hava durumu** bölümü de aynı paneli açar. **Otomatik** seçildiğinde her mevsim yedi kariyer günü sürer ve hava dört oyun saatinde bir yeniden belirlenir. Bu döngü lig takviminden bağımsızdır. Mevsimi ve hava durumunu kendin de seçebilirsin. **Uygula** seçimini kariyer kaydına yazar.

Gün ışığı her zaman kariyer saatini izler. Yazın günler daha uzun, kışın daha kısadır. Hava açıkken de 23.00’te geceyi görürsün. Eski bir kayıtta sabitlenmiş gün ışığı seçeneği varsa oyun onu kaldırır. Uyuduğunda ve seyahat ettiğinde gökyüzü varış saatine geçer.

Gökyüzünde bulutlar, yıldızlar ve 28 günlük Ay döngüsü var. Yaprak renkleri, rüzgâr, yağış, sis ve aydınlatma kademeli değişir. Kaldırım ıslandıktan sonra kurur. Kar yollarda ve çatılarda birikir. Fırtınada ışık parlaması ve gök gürültüsü vardır. Evin penceresinden görülen kıyı, köprü ve tepeler 3B geometridir.

### Karda yürüyüş ve sürüş

**H → Kış → Kar** veya **Tipi** seçeneğini uygula. Açık alanda birikim başladığında sol üstteki hava satırında yerel kar kalınlığını görebilirsin. Kalınlık normal kar yağışında yaklaşık 13–18 cm, tipide 19–25 cm seviyesine yaklaşır. Kuru havada örtü yavaşça erir, yağmur erimeyi hızlandırır.

- Derin karda adımlar kısalır, ayaklar daha yükseğe kalkar ve hareket daha çok enerji harcar. Birinin izinden giderken daha az direnç hissedersin.
- Bisiklette **WASD** ile sür, **Shift** ile hızlan ve **Boşluk** ile fren yap. Derin karda pedal çevirmek zorlaşır. Sıkışmış izlerde daha kolay ilerlerken fren mesafesi uzar.
- **Sahilden kulübe** parkuru için bisiklette **T** tuşuna bas veya **Bisiklet parkuru** düğmesine dokun. **M** ile rotayı görebilirsin. Süre sahil yolundaki yeşil halkada başlar. Sarı halka bir sonraki hedefi gösterir. Kulüp girişinden önceki dar dönüşte fren yap. Günün ilk finişi 20 XP ve 3 moral kazandırır. Rekorun ve ara sürelerin kariyerine kaydedilir. **T** ile parkurdan ayrılabilir veya **E** ile bisikletten inebilirsin.
- Trafikteki araçlar daha yavaş hareket eder. Lastiklerin sıkıştırdığı kar ve ayak izleri yeni yağışla dolar. Kar örtüsü kariyer kaydına yazılır. Ayrıntılı zemin şekli oyuncunun çevresindeki 24 × 24 metrelik alanda hesaplanır. Tek tek izler kayıt dosyasına yazılmaz.

## İnsanlarla tanışma

**N** ile yakındaki kişiyle sohbet et. Başka bir işaret yoksa **E** de sohbeti açar. Örneğin Orbit Books’ta **E** ile taktik dergisini okuyabilir, **N** ile Iris Vega’ya hayatını sorabilirsin. Konuşurken yaya durur. **Esc** ile vedalaştığında yoluna devam eder.

**Tab → Rehber** üzerinden 90 kasaba sakinine ve 8 kulüpteki 88 futbolcuya ulaşabilirsin. Yakında kimse yokken **N** de rehberi açar. Adı, işi veya mekânıyla arama yap. Örneğin “Orbit Books” yazarak sahaf Iris Vega’yı bulabilirsin. Rehberde, mesajlarda ve davetlerde aynı kişinin portresi gösterilir. Her sürüm bu fotoğrafları kendi 3B modellerinden alır. Sokaktaki kişilerin kartında **Konumunu göster** ile yaya rotası açılır. Direksiyondaki bir şoföre veya maçtaki bir hakeme telefonla ulaşabilirsin.

İlk görüşmede **Aklında bir şey mi var?** ile bir hikâyeye katıl veya **Buralarda ne önerirsin?** ile kişinin bildiği bir yere ya da tanıdığı birine ulaş. İlk yanıtın kaydolur. Ertesi oyun gününde **Rehber → Tanıştıklarım** bölümünde **Haber var** yazan kişiye dön. 21 hikâyede konuyu bir de diğer kişiden dinleyebilirsin. Örneğin Iris’in bulduğu vapur biletini konuştuysan ertesi gün kaptan Elias’a da sor.

### Görevler ve sözler

**Tab → Görevler** ekranında Side Net hikâyesinin beş adımı, antrenman programın, arkadaşlarına verdiğin sözler ve dönüş bekleyen konuşmalar yer alır. **Görevi takip et** ile Sofia’yı bul. Fotoğrafın açısını seç, Luca’yla konuş, kulübün güney kalesinde tek seride beş şuttan en az üçünü gole çevir. Lig maçını tamamlayıp Sofia’ya dön. Son kararı verdiğinde imzalı baskı evinin duvarına asılır. Oynanan karşılaşmada son düdükte alınan kare kullanılır. Simülasyonda, eski kayıtta veya fotoğraf sığmadığında maç bilgileriyle hazırlanmış bir baskı görürsün.

Altı arkadaşın **Mesajlar** bölümündeki 36 yanıtı 18 etkinlikle bağlantılı. Yanıt verdiğinde arkadaşlığın gelişir. Sözünü tuttuktan sonra adına dokunup **Haber ver** ile sonucunu öğren. Örneğin Eva’nın maç primi, karşılaşmayı tamamlayıp ona döndüğünde ödenir. Buluşmalar için ayrıca **Buluşma** sekmesini aç.

### Yüzler ve yürüyüş

Birini sahilde, evinde, takım kadrosunda veya tribünde gördüğünde yüzü aynı kalır. Her karakter için ayrı yüz geometrisi kullanılır. Gözler, saç kesimi, sakal, çiller, gözlükler ve kıyafet renkleri kişiye göre değişir. Rehberdeki portreler aynı 3B modellerden çizilir.

Sahilde yanından geçen yayalar kısa bir bakışla sana dönebilir. Her birinin adım uzunluğu ve kol salınımı farklıdır. Sokak yürüyüşünde oyun ayakkabının tabanını izleyerek adımları zemine oturtur. Sahadaki adımlar topa dokunuşa göre zamanlanır.

## İlk gün

1. **Yeni Kariyer** seç. Adını, mevkini, forma numaranı, görünüşünü ve ilk kulübünü belirle.
2. **Tab → Kıyı Defteri** ile ajandana bak. Evden **E** ile çık. Bahçe kapısının önünde bisikletin bekliyor. **M** ile Café Mira’yı işaretle. Açık kapıdan **W** ile gir. Tezgâhta **E** ile sipariş ver. **F** ile ye veya iç. Kafede kahve ya da yemek tutarken **C** ile masaya da oturabilirsin.
3. **Tab → Görevler → Görevi takip et** ile Sofia’nın konumunu işaretle. Sahile yürü, Sofia’nın yanında **E** veya **N** ile konuş. Fotoğrafın öyküsüne Luca’yla devam et.
4. **Tab → Antrenman programı** ile kulübe rota çiz. Girişte sporcu kartın doğrulanır. **Kulüp · Soyunma odası** durağına git. Dolabında formanı giy ve takım konuşmasından sonra sahaya çık.
5. Mobilya almak için Form Home’a girip teşhir alanının ortasına yürü. İlk evin Terra Sokak 3’te. Önceki sürümden gelen kariyerlerde evin Riviera 27’de kalır. Kapıya yaklaşıp **E** ile içeri gir. Eşyalarını yerleştirmek için **B** tuşuna bas.
6. Maç gününde kadroyu aç. **Soyunma odasına git · Taktik konuşması** ile dolabının başına geç. Teknik direktör Adrian Cole rakibe ve görevine göre taktik verir. **1 / 2 / 3** ile oyun planını seç. İç sahada da deplasmanda da kulüpten takım otobüsüyle ayrılırsın. Kadro ekranından hazırlığı atlayıp doğrudan otobüse binebilirsin.

## Maç günü ve Azure Arena

**Futbolcu olarak maça gitmek için** telefonda **Tab → Fikstür → Takım otobüsü** yolunu izle. Kulüpte sporcu kartını okut. Otoparktaki otobüsün yanında **E** ile kadroyu aç. Danışmadan veya soyunma odasından da hazırlanabilirsin. Sahaya çıkmak için bilet gerekmez. Ronan takımı iç saha maçında Azure Arena’ya, deplasmanda rakibin stadına götürür. İnişi ve oyuncu girişini izleyebilir veya **Boşluk** ile geçebilirsin.

**Stadı ziyaret etmek için** **Tab → Fikstür → Azure Arena** ile Aster Garı’na rota çiz. Pine Yolu’ndan **27G** hattını da kullanabilirsin. Garın içinden geçip Azure Arena tabelasının altındaki peronda **E** ile ücretsiz trene bin. Yolculuk 6 oyun dakikası sürer. Stat çevresi ayrı bir bölgedir. **M** veya **Tab** ile rehberi aç ve gitmek istediğin yeri seç. **N** ile yakınındaki taraftarı veya çalışanı tanıyabilirsin.

- **Gişede** €85 karşılığında bir yakınını sıradaki iç saha maçına davet et. A1’in ilk sırasında onun adına bir koltuk ayrılır. Bileti telefonda **Fikstür** ekranında görebilirsin. Deplasman bileti tüketmez. Maçtan vazgeçersen o maçın bilet bedeli iade edilir.
- **A1 ve B1 kapıları** iç saha maçına 150 oyun dakikası kala açılır. Taraftarlar trenden ve yaya geçitlerinden gelir, turnikelerde biletlerini okutur. Tribünler maç saati yaklaştıkça dolar. Maç önü görüntüleri açıksa davetlinin takım atkısını kaldırdığı anı da izleyebilirsin.
- **Tribün turu** €25. Aynı gün iki kapıda da geçerlidir. Kapıda **E** ile biletini okut. **← →** ile alt tribün, kale arkası, üst tribün ve dış cephe arasında geçiş yap. Dış görünümde **A D** ile veya sürükleyerek stadı her açıdan inceleyebilirsin. **E** veya **Esc** ile dışarı çık.
- **Mağazada** kulübün 27 numaralı taraftar formasını €165 karşılığında alıp giyebilirsin. Forma dolabında kalır.
- **Dönüş peronundan** Aster Garı’na dönünce rota kulüp otoparkına geçer. Başlama saatine 12 dakikadan az kaldıysa gar yeni bir gidiş başlatmaz. Stattan dönüş her zaman açıktır.

Atlas Meydanı’ndaki eski maç girişinin yerinde **Lumen Fotoğraf Galerisi** var. Orbit Books’a götürdüğün fotoğraf serisinin seçtiğin kapağı galeride de sergilenir.

## Aster Plajı’nda Kumda 2’ye 2

**Tab → Kumda 2’ye 2** üzerinden saati ve oyuncuları görüp panoyu haritada işaretleyebilirsin. İlk gün, normal hava ayarlarında Jade ve Omar’ın maçı 10.15’te başlar. 27A ile geliyorsan Riviera’da in ve ışıklı geçitten sahile geç. Tahta yoldan denize bakarken sağdaki maç panosuna yaklaş ve **E** tuşuna bas. Solda yüzme parkuru var.

**Jade ile oyna** veya **Omar ile oyna** seçenekleriyle kaptanın yanına geçersin. O gün yerini sana bırakan kişi de saha kenarında kalır. Erken geldiysen başlama saatine kadar beklersin. İstersen **Kenardan izle** ile oyunu takip et. **C** ile kamera açısını değiştir, **Ayrıl** ile kaldırımda dolaşmaya dön. Sahadaki bir oyuncunun yanına yürüyüp **N** ile de seslenebilirsin.

| Hareket | WASD düzeni | Ok düzeni |
| --- | --- | --- |
| Hareket | W A S D | Yön tuşları |
| Pas ver veya pas iste | L | S |
| Ara pas | O | W |
| Şut veya müdahale | Ş (İngilizce klavyede `;`) | D |
| Sprint | P | E |
| Mola | Esc | Esc |

Hücum yönün sağa. Güç için şutu basılı tut, yukarı veya aşağıyla köşeyi seçip bırak. **Boşluk** da şut tuşu olarak çalışır. Rakipteyken aynı tuşla topu almaya çalış. Üç golü ilk bulan kazanır. Gol ve taç duraklamaları dışında 75 saniye oynarsınız. Süre biterken çektiğin şutun sonucunu beklersin. Tamamlanan maç kariyer saatinden 22 dakika alır. Erken ayrılırsan sonuç ve ödül yazılmaz. Başlama saatini beklerken geçen zaman takvimde kalır.

Aynı gün tek karşılaşmayı tamamlayabilirsin. Maç sonundaki **Birlikte fotoğraf çek** ile beş kişilik kadrajı aç. Oklarla üç pozu değiştir, **F** ile film seç ve **E** ile çek. Fotoğrafı kaydedip evine asabilirsin. **Plaj karnem** son sekiz karşılaşmanın gollerini, asistleri ve albümde kalan fotoğrafları gösterir. Plajın skorları lig istatistiklerinden ayrı tutulur. Oynarsan XP kazanırsın.

Maçtan sonra Rehber’den bir oyuncuya o golü sorabilir veya aynı gün rövanş için sözleşebilirsin. Panoda ve **Görevler → Planlarım** bölümünde bir sonraki uygun tarihi görürsün. Erteleme haberini Kıyı Defteri’ne kaydedersin. Hava bozarsa veya bir oyuncu hastaneye giderse rövanş bir hafta içinde uygun bir sabaha kayar. Açık havada söz verdiğin maça yetişemezsen arkadaşların bunu hatırlar. Her dörtlü üç farklı eşleşmeyle oynar. Sonraki karşılaşmalarda kaptanlar değişir. Oyuncular evlerinden veya işlerinden yola çıkar, sahada ısınır ve ardından günlük programlarına döner. Sahaya yaklaştığında dört kişilik oyun canlanır.

## Siyah zarf

Silas Voss maç hazırlığına girerken özel hattan arayabilir. Her uygun sezonda **%6** ihtimalle tek bir lig maçını seçer. İlk sezonun ilk iki maçı, antrenman, plaj futbolu ve hızlı maç bu hikâyenin dışında kalır. **Esc** ile yanıtı erteleyebilirsin. Aynı maçın hazırlığına döndüğünde aynı teklif seni bekler.

- **Kabul edersen** rakip 2. dakikada 1–0 öne geçer. İlk 11’deysen santrayla devam edersin. Yedeksen 57. dakikada girersin. Maçın kalanında istediğin sonucu almaya çalışabilirsin.
- **Yakalanma ihtimalin %25**. Soruşturma maç sonunda biter. Yakalanmazsan normal maç ücretine ek olarak maç maaşının 25 katını, en az €90.000 alırsın. Maçı simüle etsen veya maçtan çekilsen de soruşturma yapılır.
- İlk anlaşmadan yakalanmadan çıkarsan Silas **2–4 sezon sonra** geri gelir. Yeni kulübünü de bulur. O günkü ücret hesabının iki katını önerir. Herhangi bir 10 sezon içinde en fazla iki teklif alabilirsin.
- **Reddedersen** çoğu zaman hayatına devam edersin. %5 ihtimalle Silas seni öldürür ve bu kayıt kalıcı olarak sona erer. Ana menüdeki **Son Sayfa** ile karakterinin son istatistiklerini okuyabilirsin. Yeni kariyere başlamak için **Yeni Kariyer**’i seç.

İki seçenekte de kararını ayrıca onaylarsın. Karar hemen kaydedilir. Oyunu yeniden açmak teklifi veya riskin sonucunu değiştirmez.

### Futboldan men edilirsen

Kurul şikeyi tespit ederse ödemeye el koyar ve lisansını kalıcı olarak iptal eder. **Çiftliğe Dön** ile yalnızca Solis Çiftliği’nde yaşayabilir ve çalışabilirsin. **Tab** ile mesai defterinden bir iş seç veya avluda yürüyüp **E** ile başla. Ahırda ve kümeste yem dağıt, bostanda sebze ve limonlukta meyve topla. Hedef değiştirmek için **A / D**, çalışmak için **E** tuşunu basılı tut. Üçüncü hedefte ücretini alırsın. İşler her sabah yenilenir. Günün öncelikli işinde €60 ek ücret var. Paydos etmek için evdeki yatağa yaklaşıp **E**’ye bas veya defterden odana dön. Sabah 06.30’da yeni bir siparişle güne başlarsın.

Lucia teslimatları düzenler, Mateo ağıllarla, Isabel bahçeyle ilgilenir. Ailenin yanına gidip **E** ile konuşabilirsin. Siparişi teslim ettiğinde nerede çalıştıkları ve sana ne söyledikleri değişir. Öğle molasında evin çevresinde buluşurlar. Yağmurda, karda ve akşam sekizden sonra eve dönerler.

## Kıyı Defteri

**Tab** ile telefonu aç. **Kıyı Defteri** içindeki ajanda antrenmana en geç ne zaman başlayabileceğini, vardiyayı, vapuru ve maç saatini gösterir. **Günlük** son yedi günün her biri için en fazla 24 anı saklar. Albümdeki fotoğraflar çekildikleri güne eklenir. **M** ile haritayı açıp yer veya etkinlik ara. Yakınlaştırmak için tekerleği kullan, sürükleyerek gezin. Defterdeki yol tarifi düğmeleri de rota çizer.

### Rıhtımdan eve

1. Carlo Marino’nun yanında oltayı **E** ile al. Atış için **Boşluk** tuşunu basılı tutup yeşilde bırak. Şamandıra batınca tekrar bas. Misina fazla gerilirse tuşu bırakıp gevşet, sonra yeniden sar. Balığı satabilir, denize bırakabilir veya mutfak için ayırabilirsin.
2. Evdeki fesleğeni sula. Oyun içinde sekiz saat sonra hasat edebilirsin. Sebze, yumurta, limon ve kedi mamasını Verde’da bulursun.
3. Mutfakta **E** ile tarif seç. Her aşamada **Boşluk** tuşunu basılı tutup yeşil aralıkta bırak. İlk gün menemen malzemen hazır. Limonlu tavayı en az ev usulü pişirdiğinde buğulama açılır.
4. Yemeği eline alıp **F** ile yiyebilir veya sefer tasına koyabilirsin. Rıhtımdaki iki kişilik masada **E** ile bir arkadaşını davet et. Sofra fotoğrafını eve döndüğünde görebilirsin.

### Solis Çiftliği ve takım molası

**Tab → Kıyı Defteri → Solis Çiftliği** sayfasında bir konuma dokunarak rotanı çiz. Çiftlik 06.00–20.00 arasında çalışır. Gün içinde dört ayrı iş var. Hepsini aynı gün bitirmen gerekmiyor.

1. **Ahır, kümes, bostan ve limonluk.** İşin başında **E** ile yaklaş. **A / D** ya da **1–3** ile hedef seç, **E** tuşunu basılı tut. Dokunmatik ekranda hedefin üzerine basılı tutabilir veya aşağı çekebilirsin. Yemliğe ya da sepete ulaşan her parça kaydolur. Limonları üç ayrı ağaçtan da alabilirsin. Bostan sepetine iki domates ve bir biber koy. Yarım bıraktığın işe akşama kadar dönebilirsin. Üçüncü parçada iş biter. **M** ile sıradaki işin rotasını çiz veya **E** ile serbest dolaşıma dön. **V** kamerayı değiştirir, **Boşluk** fotoğraf çeker.
2. **Günün hasadı.** Kümesten aldığın yumurtayı, bostan sebzesini ve limonu aynı gün mutfakta kullanırsan ilk porsiyonun her taze malzemesi 2 ek moral verir. Sefer tasını rıhtımdaki masada bir arkadaşınla da paylaşabilirsin. Ertesi gün kalan ürünler çantanda durur.
3. **Lucia’nın limonatası.** Dört işin her birini bir kez tamamladığında aile tezgâhının yanındaki pres açılır. Bir limon getir. **1** ile klasik, evde yetiştirdiğin fesleğen varsa **2** ile fesleğenli tarifi seç. İki yarıyı ayrı ayrı **E** ile sık. Musluğu **E** ile aç, gösterge yeşile gelince bırak. Bıraktıktan sonra akacak damlalar da ölçüye dahildir. Şişe başına 228–270 ml tam ölçüdür. Az koyarsan ekleyebilirsin. Sıkılan limon ve kapağı kapanan şişeler kaydolur. Günde bir kasa hazırlayabilirsin. Süre 15 oyun dakikası.
4. **Yolculuk.** **M** ile kulüp sahasındaki yedek kulübesini işaretle. Yürürken **G** ile kasayı kaldırıp tekrar eline alabilirsin. Arabanın arkasında **E** ile bagajı aç, **G** menüsünden kasayı yerleştir. Kulüp otoparkında kasayı indir, kartınla içeri gir.
5. **Takım molası.** 07.00–21.00 arasında yedek kulübesine uğra. **1–3** ile arkadaşını seç, **E** ile limonatayı paylaş. Sohbette **E** ile idman sözü verebilir, **R** ile yalnızca mola verebilirsin. Mola 12 dakika sürer. Günde bir kez paylaşabilirsin. **M** antrenman konumunu işaretler.
6. **Sözünü tut.** Üçe bir pasta 3/5 pas kalitesi, bitiricilikte beş şutta iki gol ve slalomda 3/5 kontrol hedeflenir. Kulüpte bireysel de çalışabilirsin. Takım yoklaması için program saatinde Marco Hoca’yla idmana çık. Üç sözü de tutunca yedek kulübesine dön, **1 / 2** ile poz seç, **Boşluk** ile takım fotoğrafı çek ve albüme kaydet. Bir baskı çiftlikte, diğeri defterde görünür. Fotoğrafı albümden silersen ikisi de kalkar. Transfer olduğunda sözlerin eski kulübünde saklanır. Geri dönersen kaldığın yerden devam edebilirsin.
7. **Kale arkasında üç kişilik yer.** İlk paylaşımdan sonra çiftlikte Lucia, Mateo veya Isabel’le konuş. Aileyi maça davet et ve pankart yazısını seç. Oynadığın ilk iç saha maçında forma numaranla tribünde olurlar. Maç seremonisi açıksa onları yakın planda da görürsün. Deplasmanlar ve simülasyonlar bileti tüketmez. Maçtan sonra çiftliğe uğra, üçü de maçı kendi gözünden anlatır. Yeni bir takım molasıyla tekrar davet edebilirsin.
8. **Isabel’in maç kartları.** Ailenin önünde her pankartla son düdüğe kadar oynadığın ilk maçtan sonra Isabel bir kart çizer. Üç ayrı çizim var. Ertesi sabah 07.00’de evinin girişindeki ipe asılır. Fener yapman gerekmez. Kapının yanında **T** ile postayı al. **A / D** ile kart seç, **E** ile çevirip notu oku ve **F** ile çerçeveye as. Asılı kart telefonun kapağında da görünür. **Kıyı Defteri → Solis Çiftliği → Takım** yoluyla bu kartlara geri dönebilirsin. Transfer ve sonraki maçlar çizimdeki forma numaranı, takımları veya skoru değiştirmez.

### Mavi Saat sürümündeki ölçümler

**Tab → Kıyı Defteri → Mavi Saat** yoluyla üç konumu işaretleyebilirsin. İlk tur için Aster Plajı’nda bir parça deniz camı bulman yeterli. Fırtınada veya tipide kano ve kıyı buluşması ertelenir. Bu etkinlikler isteğe bağlıdır. Oyun içinde vakit alırlar ve antrenman programı devam eder.

1. **Aster Plajı**’ndaki sedir kanoya yaklaş, **E** ile krokiyi aç ve tura çık. Ücretsiz tur 30 oyun dakikası sürer. **W** ile kürek çek, **A / D** ile yön ver, **S** ile fren yap veya geri git. **Q** rota yardımını açıp kapatır. **C** hedefi değiştirir. **1–6** ile doğrudan bir şamandıra seçebilirsin. Kamerayı sürükle, **V** ile göz hizasına geç, **R** ile kamerayı ortala. **Boşluk** fotoğraf çeker.
2. Şamandıraya yaklaşınca **E** ile sepetin ipini çek. Cam eline geçince çantana eklenir. Altı sepet her oyun gününde birer parça verir. Turkuaz, bal köpüğü ve kobalttan en fazla 12’şer parça taşıyabilirsin. En az 12 metre kürek çektikten sonra plajdaki başlangıç noktasına dönüp **E** ile yanaş. **Esc** ile erken dönersen topladığın camlar sende kalır. Karanlıkta kürek ve kulaçların denizde yakamoz izi bırakır.
3. **Terra Studio** garın yanındadır. 08.00–20.00 arasında çarkta **E**, satış tezgâhında **C** ile çalışmaya başla. Kili sürükle veya **W / S** ile elini yukarı aşağı taşı, **A / D** ile sık ya da genişlet. **Z** son değişikliği geri alır. **E** ile sır ve motife geç. **1 / 2 / 3** ile en fazla üç cam sırası yerleştir. Fenerine ad verip fırına bırak. İlk çalışma ücretsiz, sonrakiler €65. Çark 25 dakika sürer. Fener 45 dakika sonra soğur. Orada bekleyebilir veya başka gün alabilirsin. Fırına vermeden çıkarsan taslağın saklanır.
4. Evde girişin yanındaki askıda **E** ile feneri açıp kapat. Çantandaki feneri **Mavi Saat → Fenerlerim** üzerinden eline alabilirsin. **F** ışığı açıp kapatır, **G** feneri çantaya geri koyar. Araçta, yüzerken ve ellerin doluyken fener geçici olarak kaldırılır.
5. **Mavi Saat · Fener sırası**’nda 18.30–23.30 arasında buluşmaya başla veya erken gelerek bekle. Feneri seç, istersen yakınlığın en az 15 olan bir arkadaşını çağır. Fitil yanana kadar **E** tuşunu basılı tut. 15 dakika süren buluşmada **1 / 2** ile konuş, **E** ile söz ver ya da konuşmayı geç. Altı arkadaşın ikişer ayrı isteği var. Süre sınırı yok. **Verdiğim sözler** bölümünden rotayı ve gelen notları bulabilirsin. Sıraya altıncı feneri astığında en eskisi çantana döner.
6. **Vitrin ışıkları**’ndan bir siparişi takip et. Kano, ajanda ve çark o tasarıma göre yol gösterir. Tasarım hazırken dükkânın tezgâhında **T** ile çizimi göster, **E** ile anlaş. Damga kâğıda değince 10 dakika geçer ve €170–390 kazanırsın. Her çizim tek vitrinde kullanılır. Fenerin sende kalır. Üç vitrinden sonra askılıkta Mavi Saat tişörtüne kendi fenerini bastırabilirsin. Beş vitrinden sonra Carlo Marino’nun kano kaplamasını aynı sayfadan değiştirebilirsin.
7. Her vitrinin resimli kartı ertesi sabah **07.00**’de evine gelir. Girişte fener askısının altındaki kartları **T** ile al. Kırmızı işaretli kartlar yeni. **A / D** ile kart değiştir, **E** ile arkasını çevir. Notu okuduktan sonra **F** ile resmi evdeki çerçeveye as. Aynı baskı telefon ekranında ve yüklemelerde de görünür. Fotoğraf albümünde yer kaplamaz. Eski fotoğrafların albümde kalır.

### Mahallede bir gün

- **H** ile hava tahminini ve sıradaki vapur seferini kontrol et. Şemsiyenin rengini seçebilir ya da evde bırakabilirsin. Yağmurda sol elin boşsa şemsiye otomatik açılır. Kahveni sağ elinde taşıyabilirsin. Üstü kapalı alanlarda şemsiye kapanır. Vector Sport’daki mont ıslanmayı azaltır.
- **Café Mira** tezgâhında sipariş verebilir veya 07.00–20.45 arasında vardiya alabilirsin. **A / D** ile musluğu seç, **Boşluk** ile doldur, **E** ile sun. Her servis 15 oyun dakikası sürer. Günde üç müşteriye kadar ücret ve bahşiş alırsın. Kendine aldığın beş kahveden sonra altıncısı ikram.
- Atlas Meydanı’nda **E** ile Mochi’yi sev, **T** ile mama ver. Üç farklı gün ilgilendikten sonra evde **Kıyı Defteri → Mochi** üzerinden minderini yerleştir. Akşam 18.00 ile sabah 07.00 arasında evine uğrar.
- **Tab → Kamera** ile kareyi ayarla, **Boşluk** ile çek ve sakla. Albüm sekiz fotoğraf alır. Sofia’nın listesindeki üç farklı konuyu çekince Orbit Books’ta **C** ile sergiyi açabilirsin. **Mesajlar** üzerinden arkadaşlarına da kartpostal gönderebilirsin.
- **Aster İskelesi** gişesinde **E** ile tek veya çift bilet al. Seferler 07.00–21.00 arasında saat başı kalkar. Bilet kişi başı €75, yolculuk 40 oyun dakikası. Bekleme ve tur süresi bilet alınca işlenir. Fırtınada sefer yapılmaz. **A / D** ile yer değiştir, sürükleyerek etrafına bak, **F** ile martılara simit at, **E** ile arkadaşınla konuş, **1 / 2** ile yanıtla. Konuşma sırasında yolculuk yavaşlar ve devam eder. **E** ile manzaraya dönebilirsin. **R** ile tur hızını 1× ve 3× arasında değiştir. **Boşluk** fotoğraf çeker. **Esc** önizlemeyi kapatır veya iskeleye döndürür.
- Evde askının yanında **E** ile, Vector Sport’da **C** ile kıyafet dene. Sağ ve sol oklarla seçim yap, **A / D** ile dön, **V** ile yakından bak. Balık bırakmak, ilk sofranı kurmak ve üç mahalle pulu toplamak yeni kıyafetler açar.
- Yatağın yanında **E** ile sekiz saat uyu veya **C** ile alarm kur. Oklar saati 15 dakika değiştirir. Uyanış tahminini kontrol edip **Enter** ile onayla. Antrenmanı kaçıracaksan oyun önce uyarır. Kapıdan giriş ve çıkışta karakterin kolu tutar ve eşikten geçer. Uyurken yatağa uzanıp kalktığını görürsün. Kapı animasyonunu **Boşluk** ile geçebilirsin.

### Arkadaşlarla buluşma

- Arkadaşının yanına gidip **E** ile konuş. **Buluşma** sekmesinden sahili seçersen birlikte banka yürü. Arkadaşının yetişmesini bekle ve **E** ile otur. **1 / 2** ile yanıtla, ardından **E** ile çaydan bir yudum al. Yakınlığın 30’a ulaştığında evden **Tab → Mesajlar → Buluşma** ile çaya davet edebilirsin. Konuşmaların geçmişi telefonda kalır.
- **Forma hediye et** seçeneğinde **1 / 2** ile arkadaşının adını ya da kendi soyadını seç. **E** ile formayı uzat. Arkadaşın formayı açınca €650 ödersin ve 10 oyun dakikası geçer. **Boşluk** ile bu anın fotoğrafını çek. Teslim tamamlanmadan **Esc** ile vazgeçersen para ve zaman harcamazsın.
- Aynı arkadaşla her oyun gününde bir kez buluşabilirsin. Yemek, yürüyüş, birlikte antrenman, hediye ve vapur davetini planlarken bunu hesaba kat.

## Antrenman programı

Her maçtan önce iki takım idmanı var. **Tab → Antrenman programı** ile saatleri gör. Günlük kıyafetle kulübün soyunma odasına, formayla orta sahaya rota çizilir. Antrenör Marco Serra’nın yanında **E** ile menüyü açıp hazırlığa katılabilirsin. Seansın kapanmasına az kaldığında da girebilirsin. Aşağıdaki saatler giriş aralığını gösterir. İlk programa en geç 18.59’da, ikinciye 17.59’da katıl. Antrenman sürerken kapanış saatini geçebilirsin.

| Zaman | Yer | Yapılacak çalışma |
| --- | --- | --- |
| Maçtan iki gün önce, 08.00–19.00 | Kulüp sahası | Takımla esneme (10 dk) ve tempo koşusu (45 dk). |
| Maçtan bir gün önce, 09.00–18.00 | Kulüp sahası | Üçe bir pas (25 dk) ve arkadaşının gönderdiği beş topu kaleye vurma (35 dk). |

**Bireysel çalışma** için sahada **E** ile şut, frikik, slalom veya pas seç. Doğrudan ilgili topun yanında da başlayabilirsin. Bu çalışmalar ve Pulse’taki salon egzersizleri takım yoklamasına sayılmaz.

- **Tempo koşusunda** **Boşluk** ile hızlan, tuşu bırakınca yavaşla. Üç bölüm boyunca takım temposunu gösteren yeşil aralıkta kal.
- **Frikik** için güney kalesinin 23 metre önündeki topa git. **← / →** ile yön ver. Güç için maçtaki şut tuşunu basılı tut ve bırak. **Boşluk** da bu çalışmada kullanılabilir. **F** ile vuruş türünü değiştir. Falsolu vuruşta barajı hesaba kat.
- **Esneme ve squat** sırasında **Boşluk** tuşunu basılı tut. Gösterge yeşil bölgeye girince tuşu bırak. Erken bırakırsan tekrar sayılmaz, geç bırakırsan form puanı düşer. Hareket başlangıç pozuna dönünce tamamlanır.
- **Bisiklette** hızlanmak için **Boşluk** tuşuna basılı tut, yavaşlamak için bırak. Üç aralıkta devir göstergesini yeşilde tut ve aralarda nefeslen.
- **Slalomda** **W** veya **Boşluk** ile topu sür, **A / D** ile yön ver. Kapıyı kaçırırsan yana kayarak toparlayabilirsin.
- **Üçe bir pasta** turunculu savunmacıyı izle. **A / D** veya forma numarasıyla boş arkadaşını seç. **Boşluk** veya **J** ile güç verip bırak. Sert pası kontrol etmek daha uzun sürer. Top geri gelirken pas tuşuna basıp bırakırsan tek pas yaparsın. Beş başarılı pasla set biter. Top kayıpları puanını düşürür.
- **Bitiricilikte** **A / D** ile nişan al. **F** ile normal vuruş, plase veya yerden şut seç. **Boşluk** veya **K** ile güç verip bırak. Takım arkadaşının pası ayağına ulaşmadan tuşu bırakırsan gelişine vurursun. Topu kontrol edersen isabetin artar. Katılım için beş şutu tamamlaman yeterli. Beş üzerinden en az üç puan aldığın beceri çalışmalarında ilgili özelliğin günde bir kez gelişebilir.
- **Ek çalışmalar** için evde top sektirirken top alçalınca **Boşluk** tuşuna dokun. Altı dokunuşu tamamla. Evde veya kulübün taktik odasında tabletteki açık pas yolunu **1 / 2 / 3** ile seçip üç pası yerine ulaştır. Bu çalışmalar ve evde yaptığın spor bireysel gelişime katkı sağlar.

**Yorgunluk ve açlık** antrenmana başlamanı engellemez. Enerji, su veya tokluk 25’in altına indiğinde ya da uyku yükü 16 saate ulaştığında verimin düşer. Daha az XP kazanırsın ve becerin artmaz. Açlık ağırlaştığında kusabilir, çok yorgun, susuz veya uykusuz olduğunda bayılabilirsin. Yarıda kalan çalışma XP ve yoklama kazandırmaz. Uyumak biriken uykusuzluğu azaltır. Kahve ve kısa dinlenme yalnızca enerjini toparlar. Riskleri antrenman programından görebilirsin.

Her tam seans hoca güvenini 2 puan artırır. Kaçırdığın her seans için güvenin 5 puan düşer ve sıradaki maç ücretinden %5 kesilir. Uyku veya doğrudan maça geçiş de takvimi ilerletir. Programdaki **İdmana kadar dinlen** seçeneği sıradaki seansın açılışına kadar zaman geçirir. Tesise kendin gidersin. Önceki sürümden taşınan kayıtlarda süresi geçmiş veya kapanmasına iki saatten az kalmış seanslar için ilk açılışta muafiyet verilir.

## Kontroller

Araba, kahve ve bagaj akışlarını sınamak için yerel sunucu açıkken `npm run browser -- --routes --drive --gpu` komutunu çalıştırabilirsin. Dört kokpiti, el hareketlerini ve tüketme animasyonlarını sınamak için `npm run browser -- --routes --cabins --gpu` komutunu kullan.

| Eylem | Tuş |
| --- | --- |
| Yürü, koş | WASD, Shift |
| Bisiklete bin veya in | E, sürmek için WASD ve Shift, fren için Boşluk |
| Arabaya bin veya durunca in | Kapının yanında E |
| Gaz, geri vites, direksiyon, fren | W, S, A / D, Boşluk |
| Yakıt, parça durumu, onarım, çekici | Y veya telefondan Arabam |
| Pompa görevlisi, kasiyer veya ustayla konuş | Yaya olarak yaklaş, çalışana dön ve E tuşuna bas |
| Arabayı elle hareket ettir | Araçtan in, P ile tut, W ile it, S ile çek, A / D ile yön ver, E ile bırak |
| Sol ve sağ sinyal, dörtlü | Q, R, X |
| Silecek, far, korna, sürücü kamerası | J, L, C, V |
| Bagajı aç veya kapat, eşyaları yönet | Arka tamponda E, ardından G |
| Kahveyi yudumla, bardağı bırak | F, G |
| Bardağı al, masaya bırak veya çöpe at | Yanında E |
| Yüz | WASD, hızlanmak için Shift |
| Havuz ve rıhtım merdiveni | E |
| Gar ve Pine Yolu arasında seyahat | Durakta E |
| Etrafa bak | Fareyle sürükle, sağ ve sol ok |
| Birinci veya üçüncü kişi | V |
| Zıpla | Boşluk |
| Etkileşime gir, elindekini tüket | E, F |
| Telefon, harita | Tab, M |
| Yakındaki kişiyle konuş, kimse yoksa Rehber’i aç | N |
| Sohbette yanıt seç, konuşmadan çık | 1 veya 2, Esc |
| Mevsim, hava ve gün doğumu / batımı saatleri | H |
| Kare hızı ve çözünürlük göstergesi | F3 |
| Duraklat, pencereyi kapat | Esc |
| Ev düzeni | B, zemine tıklama veya oklar, R ile döndürme |

### Maçta frikik, ilave süre ve VAR

- **Frikik** sırasında iki klavye düzeninde de **← / →** ile şut yönünü kalenin soluna veya sağına çevir. Kamera yönü seni bağlamaz. Nişangâh yok. Güç için normal şut tuşunu basılı tutup bırak. WASD düzeninde **Ş**, ok düzeninde **D**. Aynı yön ve şut tuşları bireysel frikik çalışmasında da kullanılabilir.
- **İlave süre** iki devre için ayrı hesaplanır. Dördüncü hakem son dakikada tabelayı kaldırır. Oyun duraklamalara göre 1–8 dakika ekler. İlk devre olayları **45+**, ikinci devre olayları **90+** olarak kaydolur. İkinci yarı saati 45.00’dan devam eder.
- **Son atak** sırasında hakem şutun, ceza sahasına giden pasın veya yakın seken topun sonucunu bekler. Tehlikeli duran top kullanılır. Kalecinin kontrolü, uzaklaştırma ya da atağın durması devreyi bitirebilir.
- **VAR** çizgiye yakın ofsaytları, tartışmalı golleri ve ceza sahası sınırındaki temasları inceler. Görüntü maçta kaydedilen harekettir. Hakemin monitöre gelişini, pozisyon tekrarını ve kararı izle. **Boşluk**, **Enter** veya **Geç** ile görüntüyü atlayabilirsin. İnceleme boyunca maç saati durur.

### Maç klavyesi

Maç günü ya da maç içinde **Esc → Taktikler** ile WASD ve Ok tuşları arasında geçiş yapabilirsin. Hareket için okları seçersen önce S ile pas vermeyi, D ile şut çekmeyi dene. Savunmada S ile pres yapabilir, D ile topu kapabilirsin. Klavye düzeni iki maç modunda da hatırlanır. Mahalle ve araç tuşları değişmez.

| Hareket | WASD · Türkçe Q | Ok tuşları |
| --- | --- | --- |
| Hareket | W A S D | ↑ ← ↓ → |
| Pas ver veya iste / Pres yap | L | S |
| Şut, kafa, vole / Ayakta müdahale | Ş | D |
| Orta veya havadan pas / Kayarak müdahale | K | A |
| Ara pas / Kaleciyi çıkar | O | W |
| Sprint | P | E |
| Topu koru / Rakibi karşıla | . | C |
| Yakın kontrol | Ç | X |
| Koşu başlat / Yakına çağır | I / Ö | Q / Z |
| İkinci oyuncuyla baskı | Ö basılı | Z basılı |
| Plase / Sert pas | Ö + Ş / Ö + L | Z + D / Z + S |
| Aşırtma / Güçlü şut | I + Ş / J + Ş | Q + D / F + D |
| Topu kaldır | - | " işaretinin olduğu tuş |
| Çalım | Sağ Shift + oklar | Sol Shift + oklar |
| Kamera | U | R |

Türkçe Q klavyede Ş, Ö, Ç ve nokta, İngilizce klavyedeki noktalı virgül, virgül, nokta ve eğik çizgi tuşlarının yerindedir. Oyun, tarayıcı destekliyorsa tuşların üzerindeki simgeleri okur.

**Pas gücü** • Hafif bir pas için kısa pas, ara pas veya orta tuşuna dokun. Daha sert oynamak için basılı tut ve bırak. Ayaklarının çevresinde dolan mavi halka gücü gösterir. **Ayarlar → Pas gücü dolum süresi** menüsünden 0,4, 0,6 veya 0,9 saniyeyi seçebilirsin. Başlangıç ayarı 0,6 saniyedir.

**Pas yönü** • Mavi ok takım arkadaşına, beyaz ok boşluğa atacağın pası gösterir. Hedef oyuncunun altında ve radarda bir halka belirir. Yön vermeden kısa pası basılı tutarsan ilk seçilen oyuncu pas alabilecek durumda kaldığı sürece hedef değişmez. Yön verdiğinde aynı taraftaki iki oyuncudan uzaktakini seçmek için tuşu daha uzun tutabilirsin.

**Tek pas ve verkaç** • Top sana gelirken yön verip pas tuşuna basarsan ilk dokunuşta oynarsın. Verkaç için pası verdikten sonra boşluğa koşup top arkadaşına ulaşmadan pas iste. Önün kapanırsa takım arkadaşın topu kontrol edebilir. Kendi kalene yakınken kaleciyi hedefleyerek kısa pas verirsen kaleci topu ayağıyla karşılar.

**İkili mücadele** • Topu korurken rakiple topun arasına gir. Açık taraftan ayakta müdahale edersen topu ayağına çekebilirsin. Topa ayağının ucuyla yetişirsen top sekeceği için ikinci hamleye hazırlan. Kayarken yönünü son anda değiştiremezsin. Rakibin ayağına geç girersen faul yapabilirsin.

**Şut** • Güç için şut tuşunu basılı tutup bırak. Vuruş adımı sırasında tekrar şuta dokunursan top yerden sert gider. Aynı sırada pasa dokunursan şutu iptal edip rakibi yanıltırsın. Top sana gelirken şutla kafa ya da vole vurabilirsin.

**Orta** • Kanatta orta tuşunu kullan. Yakın mesafede son çizgiden yapılan ortalar daha alçak gelir. Uzaktan yapılan ortalar ve kornerler havalanıp falso alır. Koşunu topun ineceği yere doğru yap. Kaleci yetişebileceği ortalara çıkıp topu tutar veya rakiplerle sıkışırsa yumruklar.

**Dönen top** • Kaleciden, savunmadan veya direkten seken top yaklaşırken şut tuşuna dokun. Hücumda gelişine vurur, savunmada tehlikeyi uzaklaştırırsın. Pas tuşuyla tek pas da verebilirsin. Yön vermezsen oyuncun yakındaki topa doğru kısa bir adım atar. İlk şut sırasında ofsayttaysan dönen topa müdahale ettiğinde hakem oyunu durdurur.

**Çalım** • Top sendeyken WASD düzeninde **Sağ Shift**, ok düzeninde **Sol Shift** tuşuna bir kez dokun. Oyuncun rakibin konumuna, boş alana ve hızına göre hareket seçer. Telefonda **Çalım** düğmesi aynı işi yapar. Hareketi kendin seçmek için Shift’i basılı tutup yön oklarını sırayla kullan. Yönler oyuncunun baktığı tarafa göredir. **Ctrl + ok** topu boşluğa açar.

| Hareket | Yön sırası |
| --- | --- |
| Vücut çalımı | Yana dokun |
| Tabanla kaydırma | Yana basılı tut |
| Makas | İleri → yan |
| Topuktan topuğa | İleri → geri |
| Geri çekme | Geri |
| Rulet | Geri → yan |
| Elastiko | Yan → ileri |
| Çift iç | Yan → ters yan |
| V dönüşü | Geri → ileri |
| Şut aldatması | Şut hazırlığında kısa pas tuşuna dokun |

**Kafa kamerası** • WASD düzeninde **U**, ok düzeninde **R**, telefonda **C** ile oyuncu takibi, tribün ve kafa kamerası arasında geçiş yap. Bakmak için sahayı sürükle. Tuşlar baktığın yöne göre çalışır. Top görüş alanından çıktığında mesafe okuna dokunarak topa dön. Pas veya şut gücünü topun üzerindeki çubuktan okuyabilirsin. Pas vereceğin oyuncu görüş alanının dışındaysa ekran kenarındaki forma numarası ve ok yönünü gösterir. Başlangıç açısını **Ayarlar → Maç kamerası** üzerinden seçebilirsin.

**Kadrolar ve özellikler** • Maçtan önce diziliş ekranından veya oyun duraklatıldığında **Taktikler** üzerinden aç. İki takımdan birini seçip oyuncuya dokun. Kartta güçlü ayak, boy, kilo, oyun tarzı ve özellikler yer alır. Bu ligde genel reyting 99 üzerinden 55–65 aralığındadır. Futbolcunun uzman olduğu özellikler 65’i aşabilir. Kariyerindeki gelişim puanları korunur. Koşu hızı, pas, şut, top kontrolü, savunma ve kaleci kararları bu özelliklere göre değişir.

**Taktikler** • Diziliş ve oyun planı maç içinde değiştirilebilir. Dengeli, Önde pres veya Kontra seç. 4-3-3, 4-2-3-1, 4-4-2, 3-5-2, 3-4-3, 4-1-4-1, 4-3-1-2 ve 5-3-2 arasından bir diziliş seçebilirsin. Yeşil nokta senin görevini, turuncu noktalar rakipleri gösterir. Diziliş değişse de aynı futbolcuyu yönetirsin. Hızlı maç ve kariyer taktikleri ayrı kaydedilir.

**Maç sesleri** • Seyircileri başlama vuruşundan itibaren duyarsın. Hücum kaleye yaklaştıkça tribünün sesi yükselir. Golde, kurtarışta ve az farkla kaçan şutlarda farklı tepkiler duyulur. Ayarlar’da **Tribün ortamı** (%50), **Gol ve pozisyon tepkileri** (%30) ve **Saha efektleri** (%78) ayrı ayrı ayarlanır. Önceki tribün ayarın gol ve pozisyon tepkileri için korunur. Tribünü tamamen kapatmak için ilk iki ayarı da sıfıra getir.

Pas, şut, sekme ve kaleci temaslarının sesi topun hızına, mesafeye ve kameranın yönüne göre değişir. [Maç kayıtları](art/stadium/README.md) oyuna gömülüdür ve çevrimdışı çalışır.

**Maç yayını** • İlk 11’de başladığında takımlar hakemlerle birlikte tünelden çıkar ve orta sahada dizilir. Seremoniyi ve gol tekrarını **Boşluk**, **Enter** veya ekrandaki **Geç** düğmesiyle atlayabilirsin. Ayarlar’da **Maç öncesi seremoni**, **Otomatik gol tekrarı** ve **Maç sonu özeti** ayrı ayrı kapatılabilir.

**Spiker ve yorumcu** • Ian pozisyonu anlatır, Nate oyunu yorumlar. Topun yönü, baskı, şut türü, skor ve dakika 382 kayıtlı replik arasından hangilerinin çalınacağını belirler. Top el değiştirince bekleyen taktik yorum iptal edilir. Yeni bir şut veya gol anlatıma öncelik verir. Ayarlar’da **Spiker · Ian** başlangıçta %62, **Yorumcu · Nate** %58 düzeyindedir. İkisini ve tribünleri birbirinden bağımsız olarak kısıp açabilirsin.

**Gol sevinci ve tekrar** • Golcüye yaklaşan arkadaşları sevinç hareketlerine katılır. İki oyuncu birbirine yetişirse çak yapabilirler. Golün hemen öncesi ve topun ağlara girişi iki açıdan 0,55 hızda gösterilir. Görüntü gerçek pozisyondaki oyuncu ve top hareketlerinden alınır. Tekrar sırasında maç saati ve oyun durur.

**Maç özeti** • Oynadığın maçın sonunda golleri, direkten dönen şutları ve kaleci kurtarışlarını tek tek seçebilir veya **Tümünü izle** ile sırayla izleyebilirsin. Sol üstte vuruş anındaki top hızı ve kale merkezine mesafe görünür. **Boşluk** oynatır ve duraklatır. **← / →** birer kare hareket ettirir. **C** yayın, kale arkası ve kenar çizgisi kameraları arasında geçer. **V** ile 0,55×, 0,25× veya 1× hızı seçebilirsin. Zaman çubuğundaki beyaz çizgi pozisyonun sonucunu işaretler. **Esc** sonuç ekranına döner.

Gollere öncelik veren özet son düdüğe kadar en fazla sekiz pozisyon biriktirir. Klipler yalnızca sonuç ekranından ayrılana kadar bellekte kalır. Maç sırasında özet seçeneğini kapatırsan o ana kadar biriken klipler silinir.

**Şut haritası** • İlk şuttan sonra duraklatma menüsünden veya maç sonundan açılır. İki takım da haritada yukarı doğru hücum eder. Takım adlarıyla şutları süzebilir, **Sen** ile kendi vuruşlarını görebilirsin. Bir noktaya ya da listedeki satıra dokun. Ok tuşlarıyla da şutlar arasında geçebilirsin. Goller ve kalecinin kurtardığı şutlar isabetli sayılır.

**Yükseklik** görünümü topun yerden yüksekliğini, en yüksek noktasını ve yatayda aldığı yolu gösterir. Alttaki mesafe vuruş yerinden kale merkezine ölçülür. Maç sonunda klibi bulunan şutları **İzle** ile açabilirsin. **Esc** aynı şuta döner. Kariyerde bu sezon oynadığın maçların haritalarına **Telefon → Lig ve fikstür** üzerinden tekrar ulaşabilirsin. Simüle edilen maçlarda ve önceki sürümlerde oynanmış maçlarda şut kaydı yoktur.

**Tribünler ve gol anı** • Kornerde ve kaleye yakın serbest vuruşlarda taraftarın sesi yükselir. Penaltı atıcısı topa koşarken tribünler sessizleşir. Yayın kamerasında deplasman taraftarını sağdaki kale arkasından duyarsın. Maçın sonlarına doğru skoru eşitleyen veya takımı öne geçiren gollerde taraftarlar daha uzun süre sevinir. Son düdükten sonra tribün sesi yavaşça azalır.

Golde saha kenarı panoları golü atan takımın renklerine geçer. Ekrandaki bantta kulüp, dakika ve forma numarası görünür. Oynadığın maçların sonuç ekranında golleri ve her golden sonraki skoru sırayla görebilirsin. Kendi kalene attığın goller ayrıca belirtilir.

**Pas ve ilk kontrol** • Yerden pas gelirken yön tuşunu basılı tutabilirsin. Oyuncun topun yoluna doğru adımını ayarlar. Sert paslarda yakın kontrolü basılı tut. Topu aldıktan sonra top koruma tuşuyla yavaşlayıp topu rakipten uzak ayağında tut. Rakip açık taraftan yaklaşırsa yine topu alabilir. Yağış topun sekmesini ve çimdeki hızını değiştirir.

**Kaleciyle karşı karşıya** • Önünde savunmacı kalmadığında kaleci açıyı kapatmak için öne çıkar. Topu fazla açarsan üzerine hamle yapar. Kaleci açıldığında aşırtma dene veya topu yana kaydır. Maç sonunda takım istatistiklerini iki sütunda karşılaştırabilirsin.

**Kalecinin topu tutması** • Ceza yayı çevresinden sağa veya sola yön vermeden hafif bir şut çek. Kaleci gövdesine gelen topu kontrol edebilirse iki koluyla sarıp öne kapanır. Takımı öndeyken, özellikle son dakikalarda, kalkmadan önce biraz daha bekler. Sert, köşeye giden veya önünde seken topları çelebilir. Pas yollarına ve takım arkadaşlarının boşluğuna göre topu yerden yuvarlar, elle uzağa atar ya da degaj yapar. Bunlar için ek tuş gerekmez.

**Tekrarlanabilir maç testi** • `node tests/match-lab.mjs 6 0 --compare` aynı altı karşılaşmayı 30, 60 ve 120 FPS’de oynatır. Her saniye 22 oyuncunun ve topun konumunu, hızını ve oyuncuların hareketlerini karşılaştırır. Maç sonunda skoru, oyuncu puanını ve iki takımın istatistiklerini denetler. İkinci sayı ilk maçın numarasıdır. Belirli bir maçı tek başına denemek için ilk sayıyı 1 yap.

`node tests/match-lab.mjs 6 0 --compare --power` aynı denemeyi iki klavye düzeni ve üç dolum süresine dağıtır. Farklı sürelerde basılı tutulan pas tuşu bırakıldığında topun gösterilen hedefe gönderildiğini denetler. Savunma araya girebilir.

**Hareket** • Serbest dolaşımda normal yürüyüş hızı saniyede 1,68 metre, tam koşu hızı 5,16 metre. Yürürken ağırlık topuktan parmak ucuna aktarılır. Koşarken adım uzunluğu, kol salınımı ve gövde eğimi değişir. Boşluk tuşu, durduğun yerde veya hızını koruyarak sıçramanı sağlar. Kalkış ve iniş dahil hareket yaklaşık 0,94 saniye sürer. Spor yapan mahalle sakinleri de koşar, parkta ısınan koşucu dönüşte sıçrar.

## Şehirde günlük yaşam

Şehirde 178 kişinin evi, işi, ulaşım biçimi ve günlük planı var. Yağmur, kar, vardiya ve buluşmalar rotaları etkiler. Yakındaki yayalar ve araçlar sahnede hareket eder. Uzaktaki programlar saat ve rota üzerinden ilerler. Herkes aynı anda sokakta görünmez.

Yayalar kısa konuşmalar ve molalar için durur. Arkadaşların farklı saatlerde yemeğe, alışverişe, parka ya da kıyıya gider. Örneğin Luca ara sıra top sektirir, kısa bir yürüyüşe çıkar veya biriyle sohbet eder. Top çalışmasına yağmurda ve sen yaklaştığında ara verir. Rehberde **Şu an** bölümüne bakabilir, haritada arkadaşının değişen konumunu takip edebilirsin.

Her gün dört ikili farklı saatlerde buluşmaya çalışır. Haftalık 28 buluşmanın günü sonraki haftalarda değişir. Yağmurda planlarını kapalı yerlere taşırlar. Kimi yolda gecikir, kimi hastalandığı için evde dinlenir. Öğle molasında boş yer bulanlar bankta denizi izler. **E** ile yanına oturabilirsin.

İlk gün hava açıksa 15.45 civarı Café Mira’nın karşısındaki rıhtımda Luca ile Sofia’ya bak. İkisinin de yanına yaklaş, Luca’ya dön ve **N** tuşuna bas. **Sen ne diyorsun, Sofia?** seçeneğiyle aynı anıyı Sofia’dan da dinleyebilirsin. Arkadaş sohbeti açıksa **Ne konuşuyordunuz?** seçeneği görünür. Birinin hastaneye gitmesi gerekirse buluşma ertelenir, arkadaşından haber alabilirsin.

- **27A** merkez ve sahilde 11 durak arasında çalışır. Haritadan bir durağa git, **E** ile varış yerini seç. Beklerken veya giderken **Boşluk** ile zamanı hızlandır, **V** ile bakışı değiştir. 27G ayrı bir gar servisidir.
- **Vine Katlı Otoparkı** Olive Parkı’nın doğusunda, Altis yolundadır. Eski girişte kaldırım ve taş bordür devam eder. Önceden burada park etmiş aracın yeni otoparkta aynı bölmede bulunur. Kavşaklarda ışıkları ve yol hakkını izle. Trafik polisi Talia Brooks ile Atlas Geçidi’nde karşılaşabilirsin.
- **Doğu Karakolu** ve **Meridian Hastanesi** haritada yer alır. Acil çağrıda ambulansın olay yerine gidişini, sedyeyi ve acil girişine dönüşü takip edebilirsin. Görevdeki araçlara yol ver. Polis rutin devriyede sessizdir. Yakına gelen ambulans bir vakada en fazla bir kısa uyarı verir. **Ayarlar → Acil araç sireni** ile sesini ayarla veya sıfıra indir.

## Plaj, ulaşım ve spor kulübü

- **Aster Plajı** kordonun batı ucunda. Şezlongların arasından denize doğru yürü. Sığ suda adımların yavaşlar. Su göğsüne geldiğinde yüzmeye başlarsın. Kıyıya doğru yüzdüğünde yeniden yürürsün. Elinde yiyecek varsa **F** ile tüket, bisikletten in ve varsa arkadaşınla yürüyüşünü tamamla.
- **[Yüzme parkuru](comparison.html#seatrial)** • **M** ile Aster Plajı’nı seç. Tahta yolun sonundaki tabelanın yanında veya kumsalda **E** tuşuyla parkuru aç. İlk yeşil halkaya yüzünce süre başlar. Ekrandaki oku izleyerek **2 → 3 → 1** sırasıyla şamandıralara yaklaş. **Shift** ile hızlan. Günün ilk tamamlanan turu 24 XP ve 4 moral kazandırır. En iyi süren kayıtta kalır. Bitiş noktasında **E** ile tekrar başlayabilir, tur sırasında aynı tuşla serbest yüzmeye dönebilirsin. Kıyıya çıkmak veya kaydı yeniden açmak süren turu sonlandırır.
- **Kumda hareket** • Kuru kumda koşmak ve pedal çevirmek daha çok enerji harcatır. Islak kıyıda ve sıkışmış izlerde daha rahat ilerlersin. Ayakların ve tekerleklerin kumda çukur açar. Dalgalar değdiği izleri siler. İzler rüzgâr ve yağmurla dolar, sahne değişince sıfırlanır.
- **Kum dokusu** • Rüzgârın bıraktığı sırtlar ve renk geçişleri kumsalın tamamı için bir kez hesaplanır. İnce taneler iki farklı ölçekte görünür. [Plajın genelinde](comparison.html#beachwide), [ayak izlerinde](comparison.html#sandprints) ve [su kenarında](comparison.html#sand) çizgiyi sürükleyerek eski ve yeni dokuyu karşılaştırabilirsin.
- **Yüzme** • Dururken kollarla suyu süpürür ve bacaklarınla dengede kalırsın. İleri giderken dönüşümlü kulaç atarsın. Shift ile hızlanınca kulaç ve ayak vuruşlarının temposu artar.
- **Deniz merdivenleri** rıhtımdaki can simitlerinin yanında. Yaklaşınca **E** ile denize gir. Şamandıralar yüzme alanını gösterir. Çıkmak için en yakın merdivene yüzüp **E**’ye bas veya plajdan kıyıya çık. **Cedar Evleri**’ndeki altı havuzun her birine bahçe yolundan **E** ile girip çıkabilirsin.
- **Islaklık** suya girince artar. Kıyafetler koyulaşır, çıkarken ayakların zeminde iz bırakır. Hava aydınlıkken daha çabuk kurursun. Deniz, rüzgâra bağlı dört dalga bileşeniyle hareket eder. Oyuncunun yüzerken yükselip alçalmasını aynı dalga hesabı yönetir. Havuzun dalga boyu ve genliği daha küçük. Su yüzeyi ve köpük için gerçek zamanlı gölgelendirici, yansımalar için tek ayna kamerası kullanılır. Donanımsal ışın izleme veya tam hacimsel akışkan simülasyonu uygulanmaz.
- **Bisikletim** haritada bisikletini en son park ettiğin yeri gösterir. İlk kez Terra Sokak 3’ün bahçe kapısı önünden al. Dükkâna veya eve girmeden önce **E** ile in.
- **Arabam** haritada seçili arabanın güncel yerini gösterir. Direksiyonu topladığında sinyal kapanır. **J** ile silecek hızını değiştir. Yağmur ve kar fren mesafesini uzatır. **V** ile ön camdan yolu görebilirsin.
- **Bagaj** altı eşya alır. Arka tampona yaklaş, **E** ile kapağı aç, **G** ile yükleme menüsünü aç. Elindekini veya depodaki bir eşyayı koyabilirsin. Yiyeceği geri almak için elin boş olmalı. Tekrar **E** ile kapağı kapat. Park konumu ve bagaj içeriği kariyer kaydında kalır.
- **Doğu Sahil Yolu** Olive Parkı’nın çevresinden dönüp Altis Caddesi üzerinden kasabaya bağlanır. Haritada **Bay 27**, **Apex Auto** veya **Olive Parkı** seç. Kordon boyunca dinlenme noktaları ve limonata büfesi var.
- **Araç seçmek** için bagajı kapat ve park ettiğin arabanın yanında **Y → Araç seç** menüsünü aç. Model değiştirirken yakıt, kilometre, hasar ve bagaj korunur. Mini’de direksiyon sağda, hız göstergesi ortada. Fiat 500’de fildişi direksiyon, E Serisi’nde ahşap konsol ve analog saat var.
- **Direksiyona geçmek** için yan kapıya yaklaşıp **E** tuşuna bas. Kapı kapanınca hareket edebilirsin. **V** ile kokpite geç. M4’ün kadranlarında hız, motor devri ve otomatik vitesi, orta ekranda benzin, mesafe ve harareti görebilirsin. Virajdan önce yavaşla. Islak ve karlı yollarda tutuş azalır. Yağmurun ses düzeyini **Ayarlar → Yağmur sesi** ile değiştirebilirsin.
- **Yakıt almak** için pompanın yanında durup gazı bırak. Noah ne kadarlık benzin istediğini sorar. Avro cinsinden bir tam sayı gir, hazır tutarlardan birini seç veya depoyu doldur. Dolumdan sonra ücretsiz cam temizliği isteyebilir, dilersen bahşiş bırakabilirsin. Sipariş ekranını kapatırsan **Y** ile yeniden açabilirsin.
- **Bay 27** pompalarının arasında Noah’tan benzin alabilirsin. Arkadaki marketin ortasındaki girişten geçip kasadaki Nadia’dan maden suyu, limonata veya peynirli açma al. **F** ile tüket.
- **Çarpışmanın izlerini** arabanın üzerinde görürsün. Kaput gevşer, ön plaka eğilir ve sert darbelerde aynalar kopabilir. Radyatör hasarı dumana, hararete ve motor arızasına yol açabilir. **Y** ile parça durumunu incele. Apex Auto’nun sarı çizgilerine park edip Bruno Usta’ya **E** ile tek parça onarımı veya tam bakım yaptırabilirsin. Motor durursa arabayı itip çekebilir veya **Y → Çekici çağır** üzerinden ücretsiz olarak servise ya da benzinliğe gidebilirsin.
- Yiyecek ve içecekleri elinde taşırken **V** ile birinci kişiye geçebilir, **F** ile yiyip içebilirsin. Karakter kâseyi sol elinde tutup sağ eliyle kaşığı kullanır. Bardak ve şişede kalan sıvı yudumla azalır.
- **Çift espresso** için Café Mira’da kasaya yaklaş ve **E** ile sipariş ver. İki yudumun her biri kahvenin sağladığı enerjinin yarısını kazandırır. İçerideki veya terastaki masaya yaklaşıp **E** ile bardağı bırak, tekrar **E** ile al. **G** ile uygun bir yere de bırakabilirsin. Boş bardağı elinde tutarken **F** en yakın çöp kutusunu işaretler. Kutunun yanında **E** ile at.
- **Pine Yolu durağı** ile **Aster Garı** arasında 27G her iki yönde ücretsiz çalışır. Yolculuk oyun saatinde beş dakika sürer. Banliyö treni her yarım saatte perona gelir, on dakika bekler. Tren çevre animasyonudur.
- **Kulüp güvenliği** yürüyerek veya otomobille yaklaşınca sporcu kartını doğrular ve kapıyı otomatik açar. Bisikletten inmen ve arkadaşınla yürüyüşünü bitirmen gerekir. İçeriden çıkış serbesttir. Bina kapıları yaklaşınca açılır. Sporcu kartını **Tab** ekranında görebilirsin.
- **Altis AVM** ve **Panora Süpermarket** benzinliğin ilerisinde 72 araçlık bir otoparkı paylaşır. İki bina arasındaki yol Willow Parkı’na çıkar. AVM’de giriş katında giyim, ikinci katta teknoloji ve ev eşyaları, üçüncü katta spor ekipmanı satılır. Arka duvardaki asansörle kat değiştir. Alışveriş için ürünlerin veya kasanın yanında **E** tuşuna bas. Kıyafetler dolabında kalır. Eve teslim edilen eşyaları **B** ile yerleştir.
- **Cypress Mezarlığı** için otoparkın doğu çıkışından iki şeritli kır yoluna gir. İlk sapaktan ziyaretçi otoparkına dönüp kapıya yürü. **M** ile haritada mezarlığı veya daha ilerideki çiftliği arayabilirsin.
- **Solis Çiftliği** ikinci sapakta. Mateo, Lucia ve Isabel gündüz avluda, akşam çiftlik evinde. Saat 06.00–20.00 arasında **E** ile aile tezgâhından alışveriş yapabilir, inekleri ve tavukları besleyebilir, bostandan domates ve biber, bahçeden limon toplayabilirsin. Her işi günde bir kez yapabilirsin. Yumurtalar ve hasat eve döndüğünde yemeklerde kullanılabilir.
- **Aster Athletic** batıda, Laurel Sokak’ın ötesinde. 105 × 68 metrelik sahada güney penaltı noktasına git ve **E** ile şut çalış. Tribünün karşısında kulüp binası, soyunma odası, fizyoterapi alanı, kupa vitrini ve taktik odası var. Danışmadaki Bianca’dan programı veya kadroyu açabilirsin. Fizyoterapist Maya günde bir kez 20 dakikada enerji ve su kazandırır. Soyunma odasında malzemeci Frank’ten formanı alabilirsin. İç saha maçları Azure Arena’da oynanır.

## Çarşıdan mahalleye yürüyüş

Café Mira’nın iki yanından Atlas Meydanı’na çıkabilirsin. Meydanın merkezindeki çeşmeden saat kulesine yürü. Taş kemerin altından geç, ağaçların arasından yaya geçidine çık. Yolun karşısı Pine Yolu. Sahile paralel uzanan bu sokaktan batıda Laurel Sokak’a, doğuda Jasmine Sokak’a dönebilirsin. Alternatif bir dönüş için Vine Parkı’na veya Bloom Parkı’na uğra.

**M** ile adres seç. Açık dükkânın kapısından gir ve tezgâhın önünde **E** tuşuna bas. Kapalı dükkânların saatlerini haritadan ve kepenk üzerindeki tabeladan okuyabilirsin.

| Dükkân | Saat | İçeride yapabileceklerin |
| --- | --- | --- |
| Alba Bakery | 06.00–19.00 | €45’e peynirli açma al. F ile yiyince tokluk, enerji ve moral kazanırsın. |
| Orbit Books | 08.00–22.00 | Dergideki açık pas yolunu seç. Çözünce €80 öder, 18 XP ve 4 moral kazanırsın. Her gün yeni bir soru var. |
| Flora Bloom | 08.00–20.00 | €430’a deve tabanı al. |
| Vector Sport | 08.00–21.00 | €900’e imzalı top al. |
| Platform Roasters | 05.00–22.00 | €80’e çift espresso al. |
| Terra Studio | 08.00–20.00 | Çarkta fener yap veya €270’e saksılı kaktüs al. |

Alba Bakery’de soldaki kemerden odun ateşini görebilirsin. Orbit Books’ta sağdaki kemerden okuma köşesine geç. Tezgâhta ve okuma köşesinde aynı günün taktik dergisi var. İki noktada da **E** ile pas sorusunu açabilirsin. Flora Bloom’ten aldığın deve tabanı ve Terra Studio’dan aldığın kaktüs eve gelir. **B** ile yerleştirebilirsin.

Café Mira’da ahşap bölmelerin arkasındaki localara, Form Home’da kemerli yatak odasına girebilirsin. Pulse salonunda sağ arka bölümdeki bankta dinlenebilir, sol arkadaki minderlerin üzerinde **E** ile günde bir kez 10 dakika esneme yapabilirsin. Esneme 5 enerji ve 3 moral kazandırır.

Bitki ve top evdeki depoya teslim edilir. **B** ile düzenlemeyi açıp eşyayı depodan yerleştir. Zemin düğmesiyle iki parke tonu ve sırlı seramik arasında geçiş yapabilirsin. Duvar düğmesi kireç sıvanın rengini değiştirir.

## Mahalle ve saha

- **M** ile haritayı açıp bir hedef seç. Sağ üstteki ok, yürünebilen bir rotanın sıradaki dönüşünü gösterir. Haritadaki mesafeler kuş uçuşudur. Oyun ekranındaki mesafe yürüyüş rotasını izler.
- Sahildeki Riviera 27, Café Mira ve Lumen Fotoğraf Galerisi’nin önünden geçen yol kasabayı dolaşır. Kafenin iki yanından Baker Sokak ve Citrus Sokak ile Atlas Meydanı'na ulaşabilirsin. Saat kulesine bakarken Pulse solda, Form Home sağda kalır. Dükkânların yeri değiştiği için eski kayıtlar açıldığında oyuncu ve arkadaşların dükkân içindeki konumları yeni adrese taşınır.
- **Cedar Evleri ve Terra Sokak** için saat kulesinin altından geçip Pine Yolu’nu düz geç. Sol tarafta havuzlu altı villa, sağ tarafta on müstakil ev var. Haritadan Cedar Evleri, Terra Sokak, Muse Avlusu veya Linden Avlu’yu seçerek yolu takip edebilirsin. Muse ve Linden avlularında **E** ile su içebilir veya dinlenebilirsin.
- **Riviera 27** beyaz çitleri ve yeşil panjurları olan bahçeli ev. Taş yoldan gir. Sağdaki salıncağa dönüp **E** ile dinlen. Diğer banklarda olduğu gibi 35 dakikalık molada enerji ve moral kazanırsın. Ev eşyaların ve arkadaşlıkların aynı kayıtta kalır.
- **Otomobiller** için **V** ile birinci kişiye geç. Mercedes E Serisi W212 taksi, BMW M4 Competition, Austin Mini Cooper ve Fiat 500 gibi modelleri görebilirsin. Araçlar sahiplerinin programına göre yer değiştirir. Trafikte tekerlekler hıza göre döner, hava kararınca farlar yanar.
- **Pazar** her gün 07.00–20.00 arasında açık. Manava veya limonatacıya yürü. **E** ile bir ürün satın al ve **F** ile tüket. Çeşmeden su içmek ücretsiz. Park bankları enerjini ve moralini artırır. Meydanda Mochi’yi sevdiğinde günde bir kez 6 moral puanı kazanırsın.
- Bloom Parkı meydanın doğusunda, Vine Parkı batısında. Saat kulesi oyun saatini gösterir.
- Alt solda sırasıyla tokluk, su, enerji ve moral görünür. Bunlar maçtaki başlangıç kondisyonunu, sürati, şut isabetini, antrenman verimini ve ilk 11 şansını etkiler. Koşmak enerji harcatır. Uyumak dinlendirir, zaman ilerlerken acıkır ve susarsın. Evde musluk suyu ücretsizdir.
- Altı kişiyle mesajlaşabilir, yüz yüze program yapabilir, forma hediye edebilir ve yakınlığınız 30’u geçince evden davet gönderebilirsin. Birlikte yürürken arkadaşın seni takip eder. Kasada, sahil bankında veya spor aletinin yanında **E** ile planı tamamla. Planını telefondan iptal edebilirsin.
- Evdeki mutfak, yatak, kanepe ve spor aletleri kullanılabilir. Eşyayı düzenleme ekranından kaldırmak depoya yollar. Katalogda ilk evdeki somya ve küçük mutfak dahil 22 eşya çeşidi var. Duvar, zemin ve eşya renklerini değiştirebilirsin. Dolaba kazandığın kupalar gelir.
- Üç mevkiden birinde kendi oyuncunu yönetirsin. Takım arkadaşların ve rakipler yapay zekâyla oynar. Maç ilk hareketini veya pasını bekler. Kendi kameranda rakip kaleye doğru ilerlemek için W, yayın kamerasında D kullan. Yeşil işaret sensin.
- Bir sezon sekiz kurgusal kulüp ve yedi karşılaşmadan oluşur. Gelir, gol, asist, taraftar, tecrübe ve puan tablosu maç sonunda güncellenir. Yetenek puanlarını telefondaki Futbolcum bölümünde kullan. Sezon bittiğinde sözleşmeni yenileyebilir veya gelen tekliflerden birini kabul edebilirsin.

## Kapsam

Tek oyunculu, tarayıcı tabanlı bir prototip. Kasabada sahil, çarşı, meydan, parklar ve çevre yolu bulunur. 43 konut parselinin bahçe girişlerine yürüyebilirsin. Konutlar arasında yalnızca oyuncunun kayıtlı evinin içi oynanabilir. Evin içi ile stadyum ayrı 3B sahnelerdir. Kendi otomobilini ve bisikletini kullanabilirsin. Maçta süre sıkıştırılmıştır. Ofsayt, faul, serbest vuruş, penaltı, korner, kale vuruşu ve taç oyunda yer alır. Sarı ve kırmızı kart uygulanmaz. Karakterlerin gövdeleri ve hareketleri 16 iskeletli modeli paylaşır. Futbolcular aynı forma kalıbını ve kişiye özel yüzleri kullanır. Rehber 178 kişiyi içerir. Uzak tribün kalabalığı dekor olarak çizilir. İsim, numara ve forma renkleri oyun içinde uygulanır. Azure Arena’daki kalabalık, tribün bölümleri halinde farklı renk ve hareketlerle çizilir. Solis ailesinin davetli olduğu maçlarda kale arkasındaki yedi seyirci yakın planda iskeletli modellere geçer. Performans ayarında seyircilerin geometrisi sadeleşir. Kapak ve ara ekranlar daha gerçekçi bir görsel stile sahiptir. Ana kontroller klavye ve fare içindir. Dokunmatik kontrollerin kapsamı sınırlıdır.

## Geliştirme

Siyah zarfın teklif sıklığını, ikinci görüşmeyi, riskleri, kalıcı sonuçları ve çiftlik ücretlerini `node tests/black-envelope.mjs` ile sınayabilirsin. Bu test `npm test` içinde de çalışır. Sunucu açıkken `node tests/black-envelope-release.mjs --path=paid` derlenmiş oyunda teklif, erteleme, telefon ekranı ve kayıt yenilemeyi geçici bir tarayıcı profilinde dener. Diğer yollar için `repeat`, `refuse`, `death`, `farm`, `pitch`, `play` veya `transfer` seç. Klasik görünüm için `--classic` ekle. `node tests/browser.mjs --gpu --trace --routes --solis-life` ile Solis ailesinin dört günlük rotalarını ve kayıt sonrası konumlarını sınayabilirsin.

Plajdaki maçlar için `npm run test:beach` hareketi, fikstürü, konuşmaları ve 504 deneme maçını kontrol eder. Plaj maçını `npm run browser -- --gpu --routes --sand-ball` ile tek başına sınayabilirsin. Bu test sahaya yürüyüşü, yakın konuşmayı, haritayı, oyun ve seyirci kontrollerini, dar ekranı, takım fotoğrafını, kaydı açmayı ve rövanşı kapsar. Aynı komuta `--week` eklemek kadroların ulaşımını, kıyafetlerini ve hava açılınca ısınmaya başlamalarını, `--walk-week` eklemek bir haftanın maç öncesi ve sonrası şehir hareketlerini denetler. `--walk-week --no-calls` yalnızca bu denemedeki yeni sağlık çağrılarını kapatıp tüm rotaları kontrol eder.

Sunucu çalışırken `node tests/beach-release.mjs` derlenmiş oyunu ayrı bir tarayıcı profilinde açar. Test yeni bir kariyerde sahile yürür, kaptan seçer, klavyeyle oynar ve maç sonunda fotoğraf ile rövanşın kaydedildiğini doğrular. `--classic` diğer karakter sürümünü açar. `--film` denemenin videosunu `tests/captures` klasörüne kaydeder.

Günlük yaşamı denetlemek için `npm test` ardından `npm run browser -- --gpu --routes --daylife` çalıştır. `--daylife --meetups` iki hava durumunda bir haftalık buluşmaları, ortak sohbeti ve hastane çıkışını sınar. `--daylife --stops` öğle molası yerlerini ve boş bank seçimini kontrol eder. Aynı tarayıcı komutunda son seçenek olarak `--story`, `--residents`, `--cycle`, `--tower`, `--doors --rest` veya `--shore` ilgili senaryoyu açar. `--story --close-frame` diğer fotoğraf açısını ve sponsor kararını sınar.

- `npm run test:faces` tüm yüzleri, dört ayrıntı düzeyini, yaka bağlantılarını, saç ve sakalları iki sürümde denetler. Unreal Editor yalnızca yeni bir yüz paketi üretmek için gerekir.
- `npm run test:faces:browser` yerel sunucuda iki sürümü aynı kayıt, kamera ve zaman adımlarıyla ölçer. `npm run test:officials` tabela, devre ve VAR sahnelerini sınar.
- `npm run test:creator -- --gpu` ve `npm run test:creator -- --gpu --classic` ayna, önizlemeler ve kayıt geçişlerini sınar. Yerel dosya testi için `--offline` ekle. Önizlemeleri yenilemek için `node tools/studio-cards.mjs` ve ardından aynı komutu `--metahuman` ile çalıştır.
- `node tools/portrait-cards.mjs` ile rehber, mesaj ve davet portrelerini üret. MetaHuman için komutu `--metahuman` ile tekrarla. `--proof` eklersen sonuç `tests/captures/portraits/` klasörüne yazılır. `node tests/portrait-grid.mjs` yüzleri, kadro sırasını ve iki tablonun ölçülerini kontrol eder.
- `python -B tools/package_game.py` son derlemeden yerel oyun arşivini oluşturur. `--check` ile arşivdeki her dosya çalışma dizinindeki sürümüyle karşılaştırılır. Çıktı `tests/captures/Striker27-Port-Azure.zip` dosyasıdır. `S27_GAME_DIR` değişkenini çıkarılmış oyun klasörüne ayarlayarak `npm run test:creator -- --gpu --offline` ile o kopyayı test edebilirsin.
- `npm install` geliştirme bağımlılıklarını kurar. `npm run build` oyun kodunu `striker.web.js` dosyasına, çevrimdışı JPEG dokularını `striker.textures-*.js` paketlerine yazar. `index.html` dosyasını doğrudan açtığında `striker.js` önce doku paketlerini, ardından oyun kodunu yükler. `npm start` ile çalıştırıldığında tarayıcı JPEG dosyalarını gerektiğinde `maps/` dizininden alır. GLB modelleri iki kullanımda da oyun koduna gömülüdür.
- `npm run check` oyun modüllerinde tanımsız değişken ve eksik içe aktarma arar. `node tests/blue-hour.mjs` kano rotalarını, dalga üzerindeki izleri, çarkı, siparişleri, buluşmaları ve kayıtları sınar. İkisi de `npm test` içinde çalışır.
- `npm test` 16 karakter iskeletinde yedi hızı, ayak basışını ve inişi, yüz hareketlerini, topun görüş alanını, salon hareketlerini, idman takvimini, simülasyonu, maçları, sezon sonunu, günlük hayatı ve hikâyenin iki sonunu kontrol eder.
- `npm run browser -- --gpu --routes --lighting` kasaba ve ev için 16 sabit açıdan ekran görüntüsü, kamera konumu ve çizim yükünü `tests/captures/lighting/after/` dizinine yazar. Belirli sahneleri seçmek için sonuna `set=kiyi basin rain quayNight lampNight` ekle. `--low`, `--ultra`, `--mini` ve `--hd` seçenekleri kaliteyi ve çıktı boyutunu değiştirir. `--all` bütün kamera listesini işler ve çok sayıda dosya oluşturur.
- Altı tezgâhı karşılaştırmak için `npm run browser -- --gpu --routes --lighting set=dukkanlar idilDesk idilRoom firinDesk firinRoom tribunSale filizSale peronSale toprakSale` komutunu çalıştır. `idilMemoOld idilMemoA idilMemoB` aynı kartın konuşmadan önceki ve iki yanıttan sonraki hâlini gösterir.
- `npm run browser -- --gpu --routes --arena-light` aynı işlemi 14 stat açısında uygular. `set=gece walkNight1 lampShoes spotShadows` ile oyuncu tünelini, çim ve gölge ayrıntılarını tek başına kaydedebilirsin. Her iki incelemede de `--measure` sabit adımlı çizim sürelerini ayrıca ölçer.
- `npm run browser -- --gpu --routes --stadium-visit` ile gişe, mağaza, turnikeler ve dönüş peronu arasını yürüyerek dene. Aynı açıdan boş, yarı dolu ve dolu tribünleri karşılaştırır. Yağmurlu geceyi Performans ayarında sınamak için `--night --low` ekle.
- `npm run browser -- --gpu --routes --stadium-trip` ile galeriyi, garı, gişeyi, formayı, kayıt yüklemeyi, tribün turunu ve takım otobüsünden maç sonuna kadar olan akışı dene. Deplasman için `--away`, grafik kademeleri için `--low` veya `--ultra` ekle.
- `npm run browser -- --gpu --routes --waterfront-walk` meydandan sahile kadar yaya rotasını izler. Yürüyüş boyunca yalnızca hareket ve dönüş girdilerini kullanır. Her etabın mesafesini, kare sürelerini ve 80 ms üzerindeki beklemelerin konumlarını `tests/captures/walk-1-day.json` dosyasına yazar. Aynı güzergâhı yağmurda denemek için `--rain`, grafik ayarını değiştirmek için `--low` veya `--ultra` ekle.
- `npm run browser -- --gpu --routes --visual --revisit` gerçek kare sürelerini 1280 × 720 çözünürlükte ölçer. Meydan, sahil yolu ve yağmur görüntülerini iki tur kaydeder. Her konuma girince ilk 14 karenin toplam süresini (`entry14`) ve en uzun beklemeyi (`entryPeak`) milisaniye cinsinden kaydeder. Takip eden bölüm için en uzun kare süresini, ortancayı, 95. yüzdeliği ve 80 ms üzerindeki kare sayısını ayrıca raporlar. Bu ölçüm açılış süresini kapsamaz. `--adaptive` ile uyarlanabilir çözünürlüğü açabilirsin.
- `npm run browser -- --routes --faces --gpu` kasaba, vapur, tribün, trafik ve hakemlerden 90 karakterin yüzlerini aynı ışıkta karşılaştırır. `--league` ile 88 futbolcuyu, `--profile` ile yan görünümü, `--collars` ile yaka açıklıklarını kontrol edebilirsin. `--all` seçeneği 178 karakteri iki açıdan birlikte sınar. Görüntüler `tests/captures/` altına yazılır.
- `node tests/encounters.mjs` 178 karakterin adlarını, yüz verilerini, özgeçmişlerini, 1.780 konuşma satırını ve 356 seçim yolunu kayıt yükleyerek kontrol eder.
- `npm run browser -- --routes --residents --gpu` sokaktaki kişilerin sohbetlerini ve tüm rehberi tek tek açar. Iris’in tezgâhında seçim yapar, ertesi güne geçer ve sohbeti kayıttan sürdürür. Telefon genişliğinde futbolcu kartını ve arkadaş mesajlarını da sınar.
- `npm run browser -- --routes --faces --book --gpu` altı arkadaşın portrelerini `tests/captures/mahalle.png`, 178 kişinin portrelerini `tests/captures/rehber.png` dosyasına çizer. Bu iki dosya görsel kontrol içindir. Oyunda kullanılan portreleri `tools/portrait-cards.mjs` ile güncelle.
- `npm run browser -- --routes --faces --motion --gpu` iki yayanın sahil yürüyüşünü, bakışlarını ve Carlo Marino’nun selamını saniyede 30 kareyle kaydeder. Kısa kontrol için `--sample` ekle.
- Playwright için Chromium kuruluysa sunucu çalışırken `npm run browser` ile tarayıcı akışlarını test edebilirsin. Test, konumlar arasında hızla geçmek için ayrı tarayıcı profilindeki kayıt koordinatlarını değiştirir. Kafeye giriş ve sipariş akışını gerçek tuş olaylarıyla oynar.
- `npm run browser -- --match-play` maç ekranını, kamera değişimini, tribün sesinin sürekliliğini ve yönünü, penaltı öncesini, gol tepkilerini, son düdüğü, duraklatmayı ve ayrı ses ayarlarını sınar.
- `npm run browser -- --match-timing --gpu` normal takip ve kafa kamerasıyla aynı santra koşusunu yapar. Dört saniyelik durağan ve hareketli kesitlerde gerçek çizim çözünürlüğünü, ortalama FPS ve kare sürelerini gösterir. Ses ve uyarlanabilir çözünürlük kapalıdır. Varsayılan 1080p pencere ve Yüksek ayarını `--720p`, `--fast` veya `--ultra` ile değiştirebilirsin.
- `npm run browser -- --quality` oyun içi ayarlar menüsünden üç grafik seçeneği arasında geçiş yapar. Her geçişte kayıtlı ayarı ve WebGL durumunu kontrol eder.
- `npm run browser -- --badge` sporcu kartı olmayan eski bir kariyeri açar. Telefonda kartı, görevlinin otomatik onayını, **W** ile geçişi ve kartın kayda yazılmasını kontrol eder.
- `npm run browser -- --routes --yamac --gpu` otopark girişlerini, katları, satın alınan eşyaların kaydını ve takım otobüsüyle deplasmana geçişi sınar.
- `npm run browser -- --routes --visual --gpu` 1280 × 720 çözünürlükte sabit açılardan görüntü alır ve kare hızını ölçer.
- `npm run browser -- --routes` eski kayıtların taşınmasını, şehir içi rotaları, yürüyüşleri, 43 bahçe girişini, Saat Geçidi’ni, araç modellerini, salıncağı, dükkân saatlerini, altı yeni iç bölümü, hava ayarlarının kaydını, alışverişi ve tüketimi denetler.
- `npm run browser -- --routes --training` programı, erken bırakmayı, dokunmatik kontrolleri, kayıt yüklemeyi, kulüp girişini, çalışanları, takım idmanını, frikikleri, yorgunluğu, salonu, slalomu, taktik çalışmasını, devamsızlık uyarısını ve maç sonu kesintilerini sınar.
- `node tests/farm.mjs` 786 farklı toplama ve yemleme sırasını, değişken kare süreleriyle 500 kasa dolumunu, bagajı, takım değişikliğini ve üç maç kartını sınar. Bu kontroller `npm test` içinde de çalışır.
- `npm run browser -- --routes --farm --gpu` üç günlük bir kariyerde çiftlik işlerini, yarım kalan hasadı, şişeleri, bagajı, kulüp girişini, üç idmanı, fotoğrafı, daveti, tribünleri, son düdüğü ve eve gelen maç kartını denetler.
- `npm run browser -- --farm-release --gpu` çevrimdışı paketi doğrudan açar. Paylaşım, maç daveti, simülasyon, tribün ve maç sonucunu görünen kontrollerle sınar. Yerel sunucu için `--http` ekle.
- `npm run browser -- --routes --farm --timing --gpu` uyarlanabilir çözünürlüğü kapatır ve 1920 × 1080 pencerede sekiz sahne ölçer. `--fast` veya `--ultra` seçebilirsin. Her sahne 48 kare ısınmanın ardından en az 3,5 saniye ölçülür. Kısa tribün çekimini ölçüm boyunca tekrarlar. `--trace` ile 42 ms’den uzun süren ilk sekiz karede etkinlik aşamasını, JavaScript’teki güncelleme ve çizim sürelerini, yeni doku ve gölgelendirici sayılarını görürsün.
- `npm run browser -- --routes --blue --gpu` yeni etkinlikleri tek kariyerde oynar. Gerçek klavye ve fare girdileriyle sepet çekmeyi, taslağı yeniden açmayı, fırını, ev askısını, fener taşımayı, arkadaş davetini ve ödeme sırasında yarıda kesilen teslimi dener. Beş tasarımı sattıktan sonra tişörtü, kanoyu ve ertesi sabahki postayı da kontrol eder.
- `npm run browser -- --blue-release --gpu` dağıtım paketinde bir sipariş seçer, deniz camı toplar, kaydı yeniden yükler ve fırına bir fener bırakır. İlk deneme ağ kapalıyken dosyadan yapılır. Sonuna `--http` eklersen yerel sunucuyu kullanır.
- `npm run browser -- --routes --blue --timing --gpu` 1920 × 1080 pencerede gündüz ve gece kürek çekerken, çarkta kili şekillendirirken ve beş fenerli iskelede performans ölçer.
- `npm run browser -- --routes --shore --gpu` eski ve yeni evleri, kıyafetleri, Mochi’yi, kamerayı, mesajları, balıkçılığı, mutfağı, sofrayı, kahve vardiyasını, alarmı, bilet kontrolünü ve vapur turunu ayrı bir tarayıcı kaydında sınar.
- `npm run browser -- --routes --journey --high` bisikleti, gar aktarmasını, kart kontrolünü, yan çitleri, kumsaldaki hareketi, kulüp etkileşimlerini, altı havuzu, merdiveni, kumsaldan yüzmeyi, ayak izlerini, kurumayı, şamandıra turunu ve rekor kaydını dener.
- `npm run browser -- --routes --snow` kışın görüşü, adımları, bisiklet ve otomobil izlerini, freni ve erimeyi kontrol eder. `--fast` veya `--ultra` ekleyerek diğer kalite seviyelerinde de çalışır.
- `npm run browser -- --routes --bench --timing --gpu --high` 1920 × 1080 tarayıcı penceresinde beş sabit açıdan, kumda yürürken ve denizde yüzerken kare hızını ve gerçek çizim çözünürlüğünü ölçer. Uyarlanabilir çözünürlük bu ölçümde kapalıdır. Tipide yürürken ve bisiklet sürerken ölçüm almak için `--winter` ekle. Yağmurda beş sabit açıdan ve şemsiyeyle yürürken ölçüm almak için `--rain` ekle. Yağmur testi her konumda ısınmanın ardından yaklaşık altı saniye sürer. `p95` kare sürelerinin yüzde 95’inin altında kaldığı eşiği milisaniye cinsinden, `over80` ise 80 ms’yi aşan karelerin sayısını gösterir. Kurulu Chromium’un yolunu belirtmek için `CHROMIUM_PATH` kullanabilirsin.
- `npm run browser -- --routes --bench` Performans modunda altı sabit açıdan 800 × 500 pikselde çizim çağrılarını ve üçgenleri sayar. `--profile` sahne bölümlerini ayrı gösterir. `--high` ile Yüksek ayarındaki bütün render geçişleri sayılır. Bu ölçümler donanımdaki FPS değerini vermez.
- `npm run browser -- --interior` bitki ve top yerleşimini, eşya taşıma ve döndürmeyi, duvar ve zemin seçimini kontrol eder.
- `npm run browser -- --garden` internet kapalıyken yerel dosyayı açıp evin girişini ve bahçeye dönüşü kontrol eder.
- `npm run browser -- --tour --motion` sahilde 24 kare/saniye örnekleme ile 15 saniyelik yürüyüş, koşu, sıçrama, kumsal, yüzme ve kartlı giriş kaydı üretir. `node tests/motion.cjs` FFmpeg ile galeri videosunu ve `Hareket.mp4` dosyasını oluşturur.
- `npm run browser -- --tour` kasaba görüntülerini, `npm run browser -- --visual studio home kitchen match` ev ve maç görüntülerini, `npm run browser -- --routes --journey --high` ise bisiklet ve yüzme görüntülerini alır. Karlı sahneler için ayrıca `npm run browser -- --routes --snow` çalıştır. `node tests/comparison.cjs` bu karelerle `tests/reference/` altındaki önceki görüntülerden tur sayfasını oluşturur. `npm run browser -- --comparison` sayfayı hem yerel sunucuda hem de dosyadan sınar.
- Otomobillerin özgün sanatçıları, bağlantıları, CC BY 4.0 lisansı ve yapılan değişiklikler [araç künyelerinde](models/CREDITS.md) bulunur.
- Gövdeler ve hareketler [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) arşivinden [rocketbox-threejs](https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.2.1) ile hazırlandı. Ana sürümde Epic MetaHuman Creator ile biçimlendirilen yüzler, klasik sürümde MakeHuman tabanlı yüzler kullanılır. Saç tellerinde LivePBR, bazı eski modellerde MakeHuman ve Grab3D kaynakları kullanıldı. Ayrıntılar [model künyelerinde](models/people/CREDITS.md) bulunur.
- [Solar System Scope](https://www.solarsystemscope.com/textures/) Ay yüzeyi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) koşullarıyla kullanıldı. Doku boyutu ve renk işleme oyuna uyarlandı.
- Fiziksel malzemeler ve çevre ışığı için kullanılan Poly Haven varlıkları [kaynak listesinde](maps/pbr/SOURCES.md) bulunur.
- Kod `src/`, özgün görseller ve üretim istemleri `art/`, sahne dokuları `maps/`, yazı tipleri ve lisansları `fonts/` içindedir. WebGL çizimi Three.js kullanır. Lisansı `THREE-LICENSE` dosyasında bulunur. Sıkıştırılmış verileri açan fflate kütüphanesinin lisansı `FFLATE-LICENSE` dosyasındadır. Web Audio, spiker ve saha kayıtlarıyla oyun içi sesleri karıştırır.


## Çizim yükü

### Mavi Saat

`npm run browser -- --routes --blue --timing --gpu` ile GeForce RTX 3050 üzerinde Chromium ve Direct3D 11 kullanıldı. Grafik ayarı Yüksek, pencere 1920 × 1080 ve çizim çözünürlüğü 1800 × 1012 idi. Uyarlanabilir çözünürlük kapalıydı. Her sahne 62 karelik ısınmadan sonra yaklaşık 3,4 saniye ölçüldü. Farklı zamanlarda alınan iki örnek aşağıda. Her ikisinde de bu sahnelerde 80 ms’yi aşan kare görülmedi.

| Sahne | İlk ortalama FPS | İlk kare süresi, 95. yüzdelik | Son ortalama FPS | Son kare süresi, 95. yüzdelik |
| --- | ---: | ---: | ---: | ---: |
| Gündüz kano turu | 104,8 | 14,0 ms | 143,7 | 7,0 ms |
| Gece kano turu ve yakamoz | 106,5 | 14,0 ms | 144,0 | 7,0 ms |
| Çarkta iki yönde şekillendirme | 124,9 | 13,9 ms | 143,4 | 7,0 ms |
| Beş fenerli iskele | 98,5 | 14,0 ms | 143,7 | 7,0 ms |

İki örnek arasında bilgisayarın yükü sabit tutulmadığı için aradaki farkı tek başına kod değişikliğine bağlayamayız. İlk yükleme ve geçişler ölçüm dışında. Aynı bilgisayarda açık havada alınan iki saniyelik ayrı örneklerde ana caddede ortalama 46,3 FPS ve meydanda 52 FPS ölçüldü. Donanım, bakış açısı ve anlık yük sonuçları değiştirir.

Meydandaki bayrakların arasındaki 124 ışık, 12 ip halinde çiziliyor. Yere düşen düz gölgeler ve lambaların kaldırımdaki yansımaları tek geçişte çiziliyor. Aynı kamerayla yapılan ayrı bir karşılaştırmada gündüz caddede toplam çizim çağrısı 910’dan 744’e, yağmurlu sahnede 904’ten 765’e indi.

### Kıyı Defteri sürümünde sahne karşılaştırması

Chromium’da 800 × 500 piksellik pencereyle altı sabit açıdan birer kare alındı. Önceki sürüm (`c7a9cf0`) ve Kıyı Defteri için aynı kamera konumları ve yolda aynı aralıklarla yerleştirilmiş araçlar kullanıldı. İlk dört sayı Performans ayarına aittir. Son sütun Yüksek ayarında gölge ve yansıma geçişlerini de içerir. Yayaların hareketleri küçük farklılıklar yaratabilir. Bu sayaçlar doğrudan kare hızını ölçmez.

| Konum | Önceki çağrı | Güncel çağrı | Önceki üçgen | Güncel üçgen | Yüksek, güncel çağrı |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sokak | 567 | 592 | 403.683 | 408.567 | 959 |
| Meydan | 462 | 493 | 314.970 | 347.676 | 883 |
| Sahil | 658 | 669 | 444.564 | 448.152 | 1.067 |
| Riviera 27 | 450 | 457 | 294.756 | 290.228 | 646 |
| Cedar Evleri | 159 | 167 | 120.310 | 122.850 | 318 |
| Muse Avlusu | 169 | 172 | 133.938 | 134.806 | 313 |

Yeni dükkânlar, sahil ve meydan ayrıntıları altı açıda da çizim çağrılarını artırıyor. Sahil ve sokakta çizilen üçgen sayısındaki artış yüzde 2’nin altında. Meydanda bu fark yaklaşık yüzde 10.

Kafe vitrini ve fırın tepsileri, kameranın uzaklığına ve yakınlaştırmaya göre ayrıntı değiştirir. Vitrinin içi uzaktan da görünür. Kumda uzak bölümler daha az üçgenle çizilir. Duvarların tamamen arkasında kalan nesneler elenir. Yakındaki gölgeler korunur. Uzaktaki yayaların iskeletleri daha seyrek hesaplanır. Yüksek ayarında trafikteki araçların gölgeleri için sade modeller kullanılır. Kare hızı düştüğünde gölgeler daha seyrek güncellenir. Kendi bilgisayarındaki kare hızını **F3** ile görebilirsin.

### Kıyı Defteri sürümünde yağmurda kare süreleri

Chromium’da GeForce RTX 3050 ile Yüksek ayarında, uyarlanabilir çözünürlük kapalıyken ölçüldü. 1920 × 1080 pencerede çizim çözünürlüğü 1800 × 1012 idi. Her açı için 45 kare ısınmadan sonra yaklaşık 6,1 saniyelik bir kesit alındı.

| Sahne | Ortalama FPS | Kare süresi, 95. yüzdelik | 80 ms’yi aşan kare |
| --- | ---: | ---: | ---: |
| Kafe | 68,8 | 20,9 ms | 1 |
| Cadde | 62,9 | 20,9 ms | 0 |
| Manav | 89,8 | 14,0 ms | 0 |
| Meydan | 73,1 | 20,9 ms | 0 |
| İskele | 129,8 | 13,9 ms | 0 |
| Şemsiyeyle yürüyüş | 81,6 | 20,8 ms | 0 |

Bu ölçüm 3.088 kareyi kapsıyor. Açılış ve sahneye ilk geçiş bu sürelere dahil değil. Grafik programları ilk kez derlenirken kısa takılmalar olabilir. Sonuçlar donanıma, sürücüye ve anlık yüke göre değişir.
