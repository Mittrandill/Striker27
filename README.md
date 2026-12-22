# STRIKER 27 · Futbol kariyeri

19 yaşında ilk sözleşmeni imzaladın. Bir yanda yedi haftalık lig, diğer yanda çocukluk arkadaşların ve Boğaz’a bakan ilk evin var. İstanbul’un Bebek semtinden esinlenen küçük, kurgusal bir sahil kasabasında oynuyorsun.

## Başlarken

Arşivi bir klasöre çıkar. **index.html** dosyasını güncel bir masaüstü tarayıcısında aç. Hazır sürüm için kurulum gerekmiyor. WebGL 2 ve grafik hızlandırmayı etkin tut. Kare hızı düşükse Ayarlar menüsünden **Performans** seç.

Aynı klasörde Node.js ile `npm start` komutunu çalıştırarak da [yerel oyunu](http://127.0.0.1:5277/) açabilirsin. Bu yöntemde hazır sürümün çalışması için paket kurmak gerekmiyor.

**Kayıt** aynı tarayıcıda, aynı adreste, cihazında tutulur. Dosyadan oynama ile yerel sunucudan oynama ayrı kayıtlar oluşturabilir. Düzenli oynarken aynı yöntemi kullan. Yeni bir futbolcuyu onaylarsan mevcut tek kayıt değişir. Maç içinde sayfayı yenilersen başlama anından önceki kayda dönersin. Hızlı Maç kariyerini etkilemez.

## Görüntü ayarları

**Ayarlar → Grafik kalitesi** menüsünden ekranına ve bilgisayarına uygun seçeneği belirle.

| Ayar | Görüntü |
| --- | --- |
| Performans | Renk dokularını korur. Dinamik gölgeleri ve ek görüntü efektlerini kapatır. |
| Yüksek | Varsayılan ayar. HDR çevre ışığı, yüzey kabartıları, temas gölgeleri, ışık parlaması ve yakın plan çim kullanır. Kuru kaldırım ve asfalt mat kalırken otomobil boyası, cam ve metal yüzeyler çevre ışığını yansıtır. |
| Ultra | Gölge haritasını 2048’den 4096 piksele, yakındaki çim sayısını 29 binden 61 bine çıkarır. Daha yüksek çözünürlükte çizime izin verir. |

**Su yansımaları** Yüksek ve Ultra ayarlarında kıyıya ve havuzlara yaklaştığında devreye girer. Gökyüzü, köprü, vapur veya havuzun yanındaki ev ters açıdan çizilir. Tek bir yansıma kamerası, görünür ve en yakın su yüzeyi için kullanılır. Performans modunda dalgalar ve ışık parlaması sürer, ek kamera kapalıdır.

**Uyarlanabilir çözünürlük** varsayılan olarak açık. Kare hızı iki ölçüm aralığı boyunca 49 FPS’nin altında kalırsa oyun 3B görüntünün çözünürlüğünü bir kademe düşürür. Altı aralık boyunca 57 FPS’nin üzerine çıkarsa ayrıntıyı geri getirir. Her aralık yaklaşık 0,85 saniye sürer. **F3** ile FPS ve seçilen grafik ayarının çözünürlük yüzdesini görebilirsin. Yazılar ve menüler bu ayardan etkilenmez.

**Yüksek** ve **Uyarlanabilir çözünürlük** birlikte önerilir. Ölçek %100, %90, %80, %75 ve %70 arasında değişir. %70’te ana 3B geçiş tam ölçekteki piksel sayısının yaklaşık %49’unu işler. Renk dokularının örnekleme seviyesi ölçeğe göre düzeltilir. Kenar yönünü hesaba katan büyütme ve sınırlı keskinleştirme son görüntüyü oluşturur. Kaynak dokular aynı kalır, ince kenarlar düşük ölçekte bir miktar yumuşayabilir. Bu WebGL yöntemi tek kareyle çalışır. NVIDIA DLSS, hareket vektörleri ve yapay kare üretimi kullanılmaz.

**comparison.html** dosyasında Yüksek ayarda alınmış 52 sahne var. **Hareketi izle** düğmesi beş saniyelik oyun içi yürüyüş, koşu ve sıçrama kaydını açar. **Ölçek** sekmesi aynı fırın cephesini iki farklı iç çözünürlükte karşılaştırır. ↔ işaretli sekmelerde çizgiyi sürükleyerek aynı noktadan önceki ve güncel görünüşleri karşılaştırabilirsin. Kaldırım ve Gece sekmelerinde eski parlak zemin, diğer karşılaştırmalarda araçların, meydanın, parkın ve evin önceki hâli var. Yoldan geçen araçlar ve yayalar kareler arasında yer değiştirebilir.

## Hava ve mevsimler

Kasabada veya evde **H** tuşuna bas. Telefonda **Hava durumu** bölümü de aynı paneli açar. Mevsimi, hava durumunu ve gün ışığını ayrı ayrı ayarla. **Uygula** seçimini kariyer kaydına yazar. **Otomatik** seçildiğinde her mevsim yedi kariyer günü sürer ve hava dört oyun saatinde bir yeniden belirlenir. Bu döngü lig takviminden bağımsızdır. Şafak, öğle, gün batımı ve gece seçenekleri mağazaların açılış saatlerini veya maça kalan süreyi değiştirmez.

Gökyüzünde bulutlar, yıldızlar ve 28 günlük Ay döngüsü var. Yaprak renkleri, rüzgâr, yağış, sis ve aydınlatma kademeli değişir. Kaldırım ıslandıktan sonra kurur. Kar yollarda ve çatılarda birikir. Fırtınada ışık parlaması ve gök gürültüsü vardır. Evin penceresinden görülen kıyı, köprü ve tepeler 3B geometridir.

## İlk gün

1. **Yeni Kariyer** seç. Adını, mevkini, forma numaranı, görünüşünü ve ilk kulübünü belirle.
2. Kıyı Kahve’nin açık kapısından **W** ile gir. Tezgâha yaklaşınca **E** ile sipariş ver. Ürün eline gelir. **F** ile ye veya iç. Harcama sipariş verirken, besin etkisi tüketirken gerçekleşir.
3. **Tab** ile telefonu aç. **Yamuk Kale** hikâyesini seçip Defne’nin konumunu işaretle. Sahile yürü, Defne’nin yanında **E** ile konuş. Fotoğrafın öyküsünü Emir’le devam ettir.
4. Salonda bisiklete veya haltere yaklaş. **E** ile başla. İbre yeşildeyken **Boşluk** ile beş tekrar yap. Sahil sahasında ise topa yaklaş, **E** ile çalışmaya başla. **A / D** ile nişan al, **Boşluk** ile güç ver ve bırak. En az üç isabet ilgili yeteneğe bir puan ekler.
5. Mobilya almak için Form Ev’e girip teşhir alanının ortasına yürü. Evin Riva 27’de. Kapıya yaklaşıp **E** ile içeri gir. Eşyalarını yerleştirmek için **B** tuşuna bas.
6. Boğaz Arena’nın girişinden içeri yürü. Turnikelerde **E** ile maç ekranını aç. Önceki günlerdeki hazırlığın, teknik direktörün güveni ve ilişkin ilk 11 kararını etkiler. Maç gününe erken gelirsen kalan süreyi kampta geçirirsin.

## Kontroller

| Eylem | Tuş |
| --- | --- |
| Yürü, koş | WASD, Shift |
| Etrafa bak | Fareyle sürükle, sağ ve sol ok |
| Birinci veya üçüncü kişi | V |
| Zıpla | Boşluk |
| Etkileşime gir, elindekini tüket | E, F |
| Telefon, harita | Tab, M |
| Mevsim, hava ve gün ışığı | H |
| Kare hızı ve çözünürlük göstergesi | F3 |
| Duraklat, pencereyi kapat | Esc |
| Ev düzeni | B, zemine tıklama veya oklar, R ile döndürme |
| Maçta pas ver veya iste | J |
| Şut çek | Boşluk veya K ile basılı tut, sonra bırak |
| Topu kap | Topsuzken Boşluk veya K |
| Çalım, sprint, yayın kamerası | L, Shift, C |

**Hareket** • Serbest dolaşımda normal yürüyüş hızı saniyede 1,68 metre, tam koşu hızı 5,16 metre. Koşarken adım uzunluğu, ayak basışı ve gövde eğimi değişir. Boşluk tuşu, durduğun yerde veya hızını koruyarak sıçramanı sağlar. Kalkış ve iniş dahil hareket yaklaşık 0,94 saniye sürer. Spor yapan mahalle sakinleri de koşar, parkta ısınan koşucu dönüşte sıçrar.

## Çarşıdan mahalleye yürüyüş

Kıyı Kahve’nin iki yanından Çınar Meydanı’na çıkabilirsin. Meydanın merkezindeki çeşmeden saat kulesine yürü. Taş kemerin altından geç, ağaçların arasından yaya geçidine çık. Yolun karşısı Çamlı Yol. Sahile paralel uzanan bu sokaktan batıda Defne Sokak’a, doğuda Yasemin Sokak’a dönebilirsin. Alternatif bir dönüş için Asma Parkı’na veya Çiçek Parkı’na uğra.

**M** ile adres seç. Açık dükkânın kapısından gir ve tezgâhın önünde **E** tuşuna bas. Kapalı dükkânların saatlerini haritadan ve kepenk üzerindeki tabeladan okuyabilirsin.

| Dükkân | Saat | İçeride yapabileceklerin |
| --- | --- | --- |
| Köşe Fırını | 06.00–19.00 | ₺45’e peynirli açma al. F ile yiyince tokluk, enerji ve moral kazanırsın. |
| Limon Kitabevi | 08.00–22.00 | ₺80’e günün taktik dergisini oku. Günde bir kez 18 XP ve 4 moral kazanırsın. |
| Filiz Çiçek | 08.00–20.00 | ₺430’a deve tabanı al. |
| Tribün Spor | 08.00–21.00 | ₺900’e imzalı top al. |

Fırının sol kemeri taş fırına, kitabevinin sağ kemeri okuma köşesine açılır. Kıyı Kahve’de ahşap bölmelerin arkasındaki localara, Form Ev’de kemerli yatak odasına girebilirsin. Pulse salonunda sağ arka bölümdeki bankta dinlenebilir, sol arkadaki minderlerin üzerinde **E** ile günde bir kez 10 dakika esneme yapabilirsin. Esneme 5 enerji ve 3 moral kazandırır.

Bitki ve top evdeki depoya teslim edilir. **B** ile düzenlemeyi açıp eşyayı depodan yerleştir. Zemin düğmesiyle iki parke tonu ve sırlı seramik arasında geçiş yapabilirsin. Duvar düğmesi kireç sıvanın rengini değiştirir.

## Mahalle ve saha

- **M** ile haritayı açıp bir hedef seç. Sağ üstteki ok, yürünebilen bir rotanın sıradaki dönüşünü gösterir. Haritadaki mesafeler kuş uçuşudur. Oyun ekranındaki mesafe yürüyüş rotasını izler.
- Sahildeki Riva 27, Kıyı Kahve ve Boğaz Arena'nın önünden geçen yol kasabayı dolaşır. Kafenin iki yanından Fırın Sokak ve Limonlu Sokak ile Çınar Meydanı'na ulaşabilirsin. Saat kulesine bakarken Pulse solda, Form Ev sağda kalır. Dükkânların yeri değiştiği için eski kayıtlar açıldığında oyuncu ve arkadaşların dükkân içindeki konumları yeni adrese taşınır.
- **Sedir Evleri ve Kiremit Sokak** için saat kulesinin altından geçip Çamlı Yol’u düz geç. Sol tarafta havuzlu altı villa, sağ tarafta on müstakil ev var. Haritadan Sedir Evleri, Kiremit Sokak veya Emek Avlusu’nu seçerek yolu takip edebilirsin. Emek ve Dutlu avlularında **E** ile su içebilir veya dinlenebilirsin. Havuzlar bahçe peyzajının bir parçası. Yüzme mekaniği yok.
- **Riva 27** beyaz çitleri ve yeşil panjurları olan bahçeli evin. Taş yoldan gir. Sağdaki salıncağa dönüp **E** ile dinlen. Diğer banklarda olduğu gibi 35 dakikalık molada enerji ve moral kazanırsın. Ev eşyaların ve arkadaşlıkların aynı kayıtta kalır.
- **Otomobiller** için **V** ile birinci kişiye geç. Kafenin solunda Mercedes E Serisi W212 taksi, sağında BMW M4 Competition var. Riva 27’nin önünde 1968 Austin Mini Cooper, Boğaz Arena’nın önünde klasik Fiat 500 duruyor. Trafikte tekerlekler hızla orantılı döner ve hava kararınca farlar yanar.
- **Pazar** her gün 07.00–20.00 arasında açık. Manava veya limonatacıya yürü. **E** ile bir ürün satın al ve **F** ile tüket. Çeşmeden su içmek ücretsiz. Park bankları enerjini ve moralini artırır. Meydanda Tarçın'ı sevdiğinde günde bir kez 6 moral puanı kazanırsın.
- Antrenman sahası kıyının batı ucunda. Çiçek Parkı meydanın doğusunda, Asma Parkı batısında. Saat kulesi oyun saatini gösterir.
- Alt solda sırasıyla tokluk, su, enerji ve moral görünür. Bunlar maçtaki başlangıç kondisyonunu, sürati, şut isabetini, antrenman verimini ve ilk 11 şansını etkiler. Koşmak enerji harcatır. Uyumak dinlendirir, zaman ilerlerken acıkır ve susarsın. Evde musluk suyu ücretsizdir.
- Altı kişiyle mesajlaşabilir, yüz yüze program yapabilir, forma hediye edebilir ve yakınlığınız 30’u geçince evden davet gönderebilirsin. Birlikte yürürken arkadaşın seni takip eder. Kasada, sahil bankında veya spor aletinin yanında **E** ile planı tamamla. Planını telefondan iptal edebilirsin.
- Evdeki mutfak, yatak, kanepe ve spor aletleri kullanılabilir. Eşyayı düzenleme ekranından kaldırmak depoya yollar. Mağazada 20 eşya çeşidi var. Duvar, zemin ve eşya renklerini değiştirebilirsin. Dolaba kazandığın kupalar gelir.
- Üç mevkiden birinde kendi oyuncunu yönetirsin. Takım arkadaşların ve rakipler yapay zekâyla oynar. Maç ilk hareketini veya pasını bekler. Kendi kameranda rakip kaleye doğru ilerlemek için W, yayın kamerasında D kullan. Yeşil işaret sensin.
- Bir sezon sekiz kurgusal kulüp ve yedi karşılaşmadan oluşur. Gelir, gol, asist, taraftar, tecrübe ve puan tablosu maç sonunda güncellenir. Yetenek puanlarını telefondaki Futbolcum bölümünde kullan. Sezon bittiğinde sözleşmeni yenileyebilir veya gelen tekliflerden birini kabul edebilirsin.

## Kapsam

Tek oyunculu, tarayıcı tabanlı bir prototip. Kasabada sahil, çarşı, meydan, parklar ve çevre yolu bulunur. 43 konut parselinin bahçe girişlerine yürüyebilirsin. Konutlar arasında yalnızca oyuncunun evi Riva 27’nin içi oynanabilir. Evin içi ile stadyum ayrı 3B sahnelerdir. Araçlar çevre trafiğidir ve sürülemez. Maçta süre sıkıştırılmıştır. Ofsayt, faul, kart, korner ve ayrıntılı taç kuralları modellenmemiştir. Oyuncu ve kasaba sakinleri 17 iskeletli modelden üretilir. Aynı model birden fazla kişide görülebilir. Futbolcular iki temel modelden türetilir. İsim, numara ve forma renkleri oyun içinde uygulanır. Tribünlerde uzaktaki seyirciler basit nokta geometrisiyle çizilir. Kapak ve ara ekranlar daha gerçekçi bir görsel stile sahiptir. Ana kontroller klavye ve fare içindir. Dokunmatik kontrollerin kapsamı sınırlıdır.

## Geliştirme

- `npm install` geliştirme bağımlılıklarını kurar. `npm run build` oyun kodunu `striker.web.js` dosyasına, çevrimdışı JPEG dokularını `striker.textures-*.js` paketlerine yazar. `index.html` dosyasını doğrudan açtığında `striker.js` önce doku paketlerini, ardından oyun kodunu yükler. `npm start` ile çalıştırıldığında tarayıcı JPEG dosyalarını gerektiğinde `maps/` dizininden alır. GLB modelleri iki kullanımda da oyun koduna gömülüdür.
- `npm test` 17 karakter iskeletinde beş hızı, ayak basışını ve inişi, simülasyonu, maçları, sezon sonunu, günlük hayatı ve hikâyenin iki sonunu kontrol eder.
- Playwright için Chromium kuruluysa sunucu çalışırken `npm run browser` ile tarayıcı akışlarını test edebilirsin. Test, konumlar arasında hızla geçmek için ayrı tarayıcı profilindeki kayıt koordinatlarını değiştirir. Kafeye giriş ve sipariş akışını gerçek tuş olaylarıyla oynar.
- `npm run browser -- --quality` oyun içi ayarlar menüsünden üç grafik seçeneği arasında geçiş yapar. Her geçişte kayıtlı ayarı ve WebGL durumunu kontrol eder.
- `npm run browser -- --routes` eski kayıtların taşınmasını, 20 hedefe rota bulmayı, yürüyüşleri, 43 bahçe girişini, Saat Geçidi’ni, araç modellerini, salıncağı, dükkân saatlerini, altı yeni iç bölümü, hava ayarlarının kaydını, alışverişi ve tüketimi denetler.
- `npm run browser -- --routes --bench` Performans modunda altı sabit açıdan 800 × 500 pikselde çizim çağrılarını ve üçgenleri sayar. `--profile` sahne bölümlerini ayrı gösterir. `--high` ile Yüksek ayarındaki bütün render geçişleri sayılır. Bu ölçümler donanımdaki FPS değerini vermez.
- `npm run browser -- --interior` bitki ve top yerleşimini, eşya taşıma ve döndürmeyi, duvar ve zemin seçimini kontrol eder.
- `npm run browser -- --garden` internet kapalıyken yerel dosyayı açıp evin girişini ve bahçeye dönüşü kontrol eder.
- `npm run browser -- --tour --motion` sahilde 24 kare/saniye örnekleme ile beş saniyelik yürüyüş ve koşu kareleri üretir. `node tests/motion.cjs` FFmpeg ile galeri videosunu ve `Hareket.mp4` dosyasını oluşturur.
- `npm run browser -- --tour` kasaba görüntülerini, `npm run browser -- --visual home kitchen match` iç mekân görüntülerini alır. `node tests/comparison.cjs` bu karelerle `tests/reference/` altındaki önceki görüntülerden tur sayfasını oluşturur. `npm run browser -- --comparison` sayfayı hem yerel sunucuda hem de dosyadan sınar.
- Otomobillerin özgün sanatçıları, bağlantıları, CC BY 4.0 lisansı ve yapılan değişiklikler [araç künyelerinde](models/CREDITS.md) bulunur.
- İnsan modelleri ile animasyonlar [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) arşivinden [rocketbox-threejs](https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.2.1) aracılığıyla alındı. [Kaynak ve MIT lisansları](models/people/CREDITS.md) pakettedir.
- [Solar System Scope](https://www.solarsystemscope.com/textures/) Ay yüzeyi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) koşullarıyla kullanıldı. Doku boyutu ve renk işleme oyuna uyarlandı.
- Fiziksel malzemeler ve çevre ışığı için kullanılan Poly Haven varlıkları [kaynak listesinde](maps/pbr/SOURCES.md) bulunur.
- Kod `src/`, özgün görseller ve üretim istemleri `art/`, sahne dokuları `maps/`, yazı tipleri ve lisansları `fonts/` içindedir. WebGL çizimi Three.js kullanır. Lisansı `THREE-LICENSE` dosyasında bulunur. Müzik ve sesler Web Audio ile üretilir.


## Çizim yükü

Ölçümler Chromium’da 800 × 500 pikselde ve Performans ayarında alındı. İlk dört satırda önceki sürümle aynı kamera açıları kullanıldı. Son iki konum mahalle genişletmesiyle eklendi. Her satır tek bir kareyi gösterir. Trafik ve yayaların konumuna göre küçük farklar olabilir. Bu sayaçlar FPS veya GPU süresini ölçmez.

| Konum | Önceki çizim çağrısı | Güncel çizim çağrısı | Önceki üçgen | Güncel üçgen |
| --- | ---: | ---: | ---: | ---: |
| Sokak | 561 | 542 | 340.984 | 327.616 |
| Meydan | 490 | 467 | 306.921 | 294.549 |
| Sahil | 699 | 678 | 623.340 | 607.858 |
| Riva 27 | 516 | 503 | 379.828 | 367.390 |
| Sedir Evleri | — | 132 | — | 125.336 |
| Emek Avlusu | — | 99 | — | 99.874 |

Yüksek ayarda, gölge ve yansıma geçişleri de sayıldığında aynı konumlardaki çizim çağrıları sırasıyla 861, 774, 975, 736, 284 ve 195 oldu. Ek aydınlatma ve su yansımaları bu ayarda daha fazla işlem gerektirir.

Sabit yapıların dünya koordinatları önceden hesaplanır. Duvarların tamamen arkasında kalan nesneler çizimden çıkarılır. Gölge oluşturan yakın nesneler korunur. Uzaktaki yaprakların silueti daha az üçgenle çizilir. Hareket güncellemeleri sürerken uzaktaki yayaların iskeletleri daha seyrek hesaplanır. Uzak otomobiller sade modeller kullanır. Düşük kare hızında ek gölge geçişinin sıklığı da sınırlandırılır. Gerçek kare hızını bilgisayarında **F3** ile görebilirsin.
