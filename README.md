# STRIKER 27 · Futbol kariyeri

19 yaşında ilk sözleşmeni imzaladın. Bir yanda yedi haftalık lig, diğer yanda çocukluk arkadaşların ve Kiremit Sokak’taki ilk evin var. İstanbul’un Bebek semtinden esinlenen küçük, kurgusal bir sahil kasabasında oynuyorsun.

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
| Ultra | Gölge haritasını 2048’den 4096 piksele, yakındaki çim sayısını 17.500’den 47.000’e çıkarır. Ekran kartı destekliyorsa 4× MSAA kullanır. |

Yüksek ayarında kenarlar son görüntü üzerinde yumuşatılır. Güneş gölgesinin konumu, kamera hareketinde titreşimi azaltmak için gölge haritasının piksellerine hizalanır. Çim, taş, ahşap, asfalt ve metalin pürüzlülüğü, kabartısı ve ıslakken ışığa tepkisi oyun genelinde aynı yüzey sisteminden gelir.

**Yağmur yansımaları** Yüksek ve Ultra ayarlarında ıslak asfaltı ve kaldırımları etkiler. Yansımalar ekrandaki renk ve derinlikten hesaplanır. Görüş alanından çıkan nesneler kenarlarda kaybolur. Kuru zeminde bu ek işlem kapanır.

**Su yansımaları** Yüksek ve Ultra ayarlarında kıyıya ve havuzlara yaklaştığında devreye girer. Gökyüzü, köprü, vapur veya havuzun yanındaki ev ters açıdan çizilir. Tek bir yansıma kamerası, görünür ve en yakın su yüzeyi için kullanılır. Performans modunda dalgalar ve ışık parlaması sürer, ek kamera kapalıdır.

**Uyarlanabilir çözünürlük** varsayılan olarak açık. Kare hızı iki ölçüm aralığı boyunca 49 FPS’nin altında kalırsa oyun 3B görüntünün çözünürlüğünü bir kademe düşürür. Arka arkaya beş kare en az 55 milisaniye sürerse çözünürlük daha hızlı düşer. Altı aralık boyunca 57 FPS’nin üzerine çıkarsa ayrıntıyı geri getirir. Her aralık yaklaşık 0,85 saniye sürer. **F3** ile FPS ve seçilen grafik ayarının çözünürlük yüzdesini görebilirsin. Yazılar ve menüler bu ayardan etkilenmez.

**Yüksek** ve **Uyarlanabilir çözünürlük** birlikte önerilir. Ölçek %100, %90, %80, %75 ve %70 arasında değişir. %70’te ana 3B geçiş tam ölçekteki piksel sayısının yaklaşık %49’unu işler. Renk dokularının örnekleme seviyesi ölçeğe göre düzeltilir. Kenar yönünü hesaba katan büyütme ve sınırlı keskinleştirme son görüntüyü oluşturur. Kaynak dokular aynı kalır, ince kenarlar düşük ölçekte bir miktar yumuşayabilir. Bu WebGL yöntemi tek kareyle çalışır. NVIDIA DLSS, hareket vektörleri ve yapay kare üretimi kullanılmaz.

[Kasaba turu](comparison.html) Yüksek ayarda alınmış 79 sahne içerir. İlk sekmelerde yüzme parkurunu, kulüp girişini, kumda kalan izleri, köprü manzaralarını ve Bebek 27 bisikletini inceleyebilirsin. **Yüzme**, **İlk ev**, **Peron** ve **Saha** sekmelerinden yeni yerleri görebilirsin. **Hareketi izle** düğmesi 15 saniyelik oyun içi yürüyüş, koşu, sıçrama, kumsal, yüzme ve kartlı giriş kaydını açar. **Ölçek** sekmesi aynı fırın cephesini iki farklı iç çözünürlükte karşılaştırır. ↔ işaretli sekmelerde çizgiyi sürükleyerek aynı noktadan önceki ve güncel görünüşleri karşılaştırabilirsin. Kaldırım ve Gece sekmelerinde eski parlak zemin, diğer karşılaştırmalarda araçların, meydanın, parkın ve evin önceki hâli var. Yoldan geçen araçlar ve yayalar kareler arasında yer değiştirebilir.

## Hava ve mevsimler

Kasabada veya evde **H** tuşuna bas. Telefonda **Hava durumu** bölümü de aynı paneli açar. Mevsimi, hava durumunu ve gün ışığını ayrı ayrı ayarla. **Uygula** seçimini kariyer kaydına yazar. **Otomatik** seçildiğinde her mevsim yedi kariyer günü sürer ve hava dört oyun saatinde bir yeniden belirlenir. Bu döngü lig takviminden bağımsızdır. Şafak, öğle, gün batımı ve gece seçenekleri mağazaların açılış saatlerini veya maça kalan süreyi değiştirmez.

Gökyüzünde bulutlar, yıldızlar ve 28 günlük Ay döngüsü var. Yaprak renkleri, rüzgâr, yağış, sis ve aydınlatma kademeli değişir. Kaldırım ıslandıktan sonra kurur. Kar yollarda ve çatılarda birikir. Fırtınada ışık parlaması ve gök gürültüsü vardır. Evin penceresinden görülen kıyı, köprü ve tepeler 3B geometridir.

### Karda yürüyüş ve sürüş

**H → Kış → Kar** veya **Tipi** seçeneğini uygula. Açık alanda birikim başladığında sol üstteki hava satırında yerel kar kalınlığını görebilirsin. Kalınlık normal kar yağışında yaklaşık 13–18 cm, tipide 19–25 cm seviyesine yaklaşır. Kuru havada örtü yavaşça erir, yağmur erimeyi hızlandırır.

- Derin karda adımlar kısalır, ayaklar daha yükseğe kalkar ve hareket daha çok enerji harcar. Birinin izinden giderken daha az direnç hissedersin.
- Bisiklette **WASD** ile sür, **Shift** ile hızlan ve **Boşluk** ile fren yap. Derin karda pedal çevirmek zorlaşır. Sıkışmış izlerde daha kolay ilerlerken fren mesafesi uzar.
- **Sahilden kulübe** parkuru için bisiklette **T** tuşuna bas veya **Bisiklet parkuru** düğmesine dokun. **M** ile rotayı görebilirsin. Süre sahil yolundaki yeşil halkada başlar. Sarı halka bir sonraki hedefi gösterir. Kulüp girişinden önceki dar dönüşte fren yap. Günün ilk finişi 20 XP ve 3 moral kazandırır. Rekorun ve ara sürelerin kariyerine kaydedilir. **T** ile parkurdan ayrılabilir veya **E** ile bisikletten inebilirsin.
- Trafikteki araçlar daha yavaş hareket eder. Lastiklerin sıkıştırdığı kar ve ayak izleri yeni yağışla dolar. Kar örtüsü kariyer kaydına yazılır. Ayrıntılı zemin şekli oyuncunun çevresindeki 24 × 24 metrelik alanda hesaplanır. Tek tek izler kayıt dosyasına yazılmaz.

## İlk gün

1. **Yeni Kariyer** seç. Adını, mevkini, forma numaranı, görünüşünü ve ilk kulübünü belirle.
2. **Tab → Kıyı Defteri** ile ajandana bak. Evden **E** ile çık. Bahçe kapısının önünde bisikletin bekliyor. **M** ile Kıyı Kahve’yi işaretle. Açık kapıdan **W** ile gir. Tezgâhta **E** ile sipariş ver. **F** ile ye veya iç. Kafede kahve ya da yemek tutarken **C** ile masaya da oturabilirsin.
3. **Tab** ile telefonu aç. **Yamuk Kale** hikâyesini seçip Defne’nin konumunu işaretle. Sahile yürü, Defne’nin yanında **E** ile konuş. Fotoğrafın öyküsünü Emir’le devam ettir.
4. **Tab → Antrenman programı** ile kulübe rota çiz. Görevli yaklaşınca seni tanır ve kapıyı açar. Orta sahada Fuat Hoca’nın yanına git ve **E → Takım idmanına katıl** ile başla.
5. Mobilya almak için Form Ev’e girip teşhir alanının ortasına yürü. İlk evin Kiremit Sokak 3’te. Önceki sürümden gelen kariyerlerde evin Riva 27’de kalır. Kapıya yaklaşıp **E** ile içeri gir. Eşyalarını yerleştirmek için **B** tuşuna bas.
6. Fikstürden maçın yerini kontrol et. İç sahada Boğaz Arena turnikelerine, deplasmanda kulüp otoparkındaki takım otobüsüne git. **E** ile kadroyu aç. **Otobüsle deplasmana git** seçeneğiyle yola çık. Hareket sahnesini **Boşluk** ile geçebilirsin. Erken gelirsen kalan süreyi kampta geçirirsin.

## Kıyı Defteri

**Tab** ile telefonu aç. **Kıyı Defteri** içindeki ajanda antrenmana en geç ne zaman başlayabileceğini, vardiyayı, vapuru ve maç saatini gösterir. **Günlük** son yedi günün her biri için en fazla 24 anı saklar. Albümdeki fotoğraflar çekildikleri güne eklenir. **M** ile haritayı açıp yer veya etkinlik ara. Yakınlaştırmak için tekerleği kullan, sürükleyerek gezin. Defterdeki yol tarifi düğmeleri de rota çizer.

### Rıhtımdan eve

1. Saffet Reis’in yanında oltayı **E** ile al. Atış için **Boşluk** tuşunu basılı tutup yeşilde bırak. Şamandıra batınca tekrar bas. Misina fazla gerilirse tuşu bırakıp gevşet, sonra yeniden sar. Balığı satabilir, denize bırakabilir veya mutfak için ayırabilirsin.
2. Evdeki fesleğeni sula. Oyun içinde sekiz saat sonra hasat edebilirsin. Sebze, yumurta, limon ve kedi mamasını Dalından’da bulursun.
3. Mutfakta **E** ile tarif seç. Her aşamada **Boşluk** tuşunu basılı tutup yeşil aralıkta bırak. İlk gün menemen malzemen hazır. Limonlu tavayı en az ev usulü pişirdiğinde buğulama açılır.
4. Yemeği eline alıp **F** ile yiyebilir veya sefer tasına koyabilirsin. Rıhtımdaki iki kişilik masada **E** ile bir arkadaşını davet et. Sofra fotoğrafını eve döndüğünde görebilirsin.

### Güneş Çiftliği ve takım molası

**Tab → Kıyı Defteri → Güneş Çiftliği** sayfasında bir konuma dokunarak rotanı çiz. Çiftlik 06.00–20.00 arasında çalışır. Gün içinde dört ayrı iş var. Hepsini aynı gün bitirmen gerekmiyor.

1. **Ahır, kümes, bostan ve limonluk.** İşin başında **E** ile yaklaş. **A / D** ya da **1–3** ile hedef seç, **E** tuşunu basılı tut. Dokunmatik ekranda hedefin üzerine basılı tutabilir veya aşağı çekebilirsin. Yemliğe ya da sepete ulaşan her parça kaydolur. Limonları üç ayrı ağaçtan da alabilirsin. Bostan sepetine iki domates ve bir biber koy. Yarım bıraktığın işe akşama kadar dönebilirsin. Üçüncü parçada iş biter. **M** ile sıradaki işin rotasını çiz veya **E** ile serbest dolaşıma dön. **V** kamerayı değiştirir, **Boşluk** fotoğraf çeker.
2. **Günün hasadı.** Kümesten aldığın yumurtayı, bostan sebzesini ve limonu aynı gün mutfakta kullanırsan ilk porsiyonun her taze malzemesi 2 ek moral verir. Sefer tasını rıhtımdaki masada bir arkadaşınla da paylaşabilirsin. Ertesi gün kalan ürünler çantanda durur.
3. **Emine’nin limonatası.** Dört işin her birini bir kez tamamladığında aile tezgâhının yanındaki pres açılır. Bir limon getir. **1** ile klasik, evde yetiştirdiğin fesleğen varsa **2** ile fesleğenli tarifi seç. İki yarıyı ayrı ayrı **E** ile sık. Musluğu **E** ile aç, gösterge yeşile gelince bırak. Bıraktıktan sonra akacak damlalar da ölçüye dahildir. Şişe başına 228–270 ml tam ölçüdür. Az koyarsan ekleyebilirsin. Sıkılan limon ve kapağı kapanan şişeler kaydolur. Günde bir kasa hazırlayabilirsin. Süre 15 oyun dakikası.
4. **Yolculuk.** **M** ile kulüp sahasındaki yedek kulübesini işaretle. Yürürken **G** ile kasayı kaldırıp tekrar eline alabilirsin. Arabanın arkasında **E** ile bagajı aç, **G** menüsünden kasayı yerleştir. Kulüp otoparkında kasayı indir, kartınla içeri gir.
5. **Takım molası.** 07.00–21.00 arasında yedek kulübesine uğra. **1–3** ile arkadaşını seç, **E** ile limonatayı paylaş. Sohbette **E** ile idman sözü verebilir, **R** ile yalnızca mola verebilirsin. Mola 12 dakika sürer. Günde bir kez paylaşabilirsin. **M** antrenman konumunu işaretler.
6. **Sözünü tut.** Üçe bir pasta 3/5 pas kalitesi, bitiricilikte beş şutta iki gol ve slalomda 3/5 kontrol hedeflenir. Kulüpte bireysel de çalışabilirsin. Takım yoklaması için program saatinde Fuat Hoca’yla idmana çık. Üç sözü de tutunca yedek kulübesine dön, **1 / 2** ile poz seç, **Boşluk** ile takım fotoğrafı çek ve albüme kaydet. Bir baskı çiftlikte, diğeri defterde görünür. Fotoğrafı albümden silersen ikisi de kalkar. Transfer olduğunda sözlerin eski kulübünde saklanır. Geri dönersen kaldığın yerden devam edebilirsin.
7. **Kale arkasında üç kişilik yer.** İlk paylaşımdan sonra çiftlikte Emine, Hasan veya Elif’le konuş. Aileyi maça davet et ve pankart yazısını seç. Oynadığın ilk iç saha maçında forma numaranla tribünde olurlar. Maç seremonisi açıksa onları yakın planda da görürsün. Deplasmanlar ve simülasyonlar bileti tüketmez. Maçtan sonra çiftliğe uğra, üçü de maçı kendi gözünden anlatır. Yeni bir takım molasıyla tekrar davet edebilirsin.
8. **Elif’in maç kartları.** Ailenin önünde her pankartla son düdüğe kadar oynadığın ilk maçtan sonra Elif bir kart çizer. Üç ayrı çizim var. Ertesi sabah 07.00’de evinin girişindeki ipe asılır. Fener yapman gerekmez. Kapının yanında **T** ile postayı al. **A / D** ile kart seç, **E** ile çevirip notu oku ve **F** ile çerçeveye as. Asılı kart telefonun kapağında da görünür. **Kıyı Defteri → Güneş Çiftliği → Takım** yoluyla bu kartlara geri dönebilirsin. Transfer ve sonraki maçlar çizimdeki forma numaranı, takımları veya skoru değiştirmez.

### Mavi Saat

**Tab → Kıyı Defteri → Mavi Saat** yoluyla üç konumu işaretleyebilirsin. İlk tur için Bebek Plajı’nda bir parça deniz camı bulman yeterli. Fırtınada veya tipide kano ve kıyı buluşması ertelenir. Bu etkinlikler isteğe bağlıdır. Oyun içinde vakit alırlar ve antrenman programı devam eder.

1. **Bebek Plajı**’ndaki sedir kanoya yaklaş, **E** ile krokiyi aç ve tura çık. Ücretsiz tur 30 oyun dakikası sürer. **W** ile kürek çek, **A / D** ile yön ver, **S** ile fren yap veya geri git. **Q** rota yardımını açıp kapatır. **C** hedefi değiştirir. **1–6** ile doğrudan bir şamandıra seçebilirsin. Kamerayı sürükle, **V** ile göz hizasına geç, **R** ile kamerayı ortala. **Boşluk** fotoğraf çeker.
2. Şamandıraya yaklaşınca **E** ile sepetin ipini çek. Cam eline geçince çantana eklenir. Altı sepet her oyun gününde birer parça verir. Turkuaz, bal köpüğü ve kobalttan en fazla 12’şer parça taşıyabilirsin. En az 12 metre kürek çektikten sonra plajdaki başlangıç noktasına dönüp **E** ile yanaş. **Esc** ile erken dönersen topladığın camlar sende kalır. Karanlıkta kürek ve kulaçların denizde yakamoz izi bırakır.
3. **Toprak Atölye** garın yanındadır. 08.00–20.00 arasında çarkta **E**, satış tezgâhında **C** ile çalışmaya başla. Kili sürükle veya **W / S** ile elini yukarı aşağı taşı, **A / D** ile sık ya da genişlet. **Z** son değişikliği geri alır. **E** ile sır ve motife geç. **1 / 2 / 3** ile en fazla üç cam sırası yerleştir. Fenerine ad verip fırına bırak. İlk çalışma ücretsiz, sonrakiler ₺65. Çark 25 dakika sürer. Fener 45 dakika sonra soğur. Orada bekleyebilir veya başka gün alabilirsin. Fırına vermeden çıkarsan taslağın saklanır.
4. Evde girişin yanındaki askıda **E** ile feneri açıp kapat. Çantandaki feneri **Mavi Saat → Fenerlerim** üzerinden eline alabilirsin. **F** ışığı açıp kapatır, **G** feneri çantaya geri koyar. Araçta, yüzerken ve ellerin doluyken fener geçici olarak kaldırılır.
5. **Mavi Saat · Fener sırası**’nda 18.30–23.30 arasında buluşmaya başla veya erken gelerek bekle. Feneri seç, istersen yakınlığın en az 15 olan bir arkadaşını çağır. Fitil yanana kadar **E** tuşunu basılı tut. 15 dakika süren buluşmada **1 / 2** ile konuş, **E** ile söz ver ya da konuşmayı geç. Altı arkadaşın ikişer ayrı isteği var. Süre sınırı yok. **Verdiğim sözler** bölümünden rotayı ve gelen notları bulabilirsin. Sıraya altıncı feneri astığında en eskisi çantana döner.
6. **Vitrin ışıkları**’ndan bir siparişi takip et. Kano, ajanda ve çark o tasarıma göre yol gösterir. Tasarım hazırken dükkânın tezgâhında **T** ile çizimi göster, **E** ile anlaş. Damga kâğıda değince 10 dakika geçer ve ₺170–390 kazanırsın. Her çizim tek vitrinde kullanılır. Fenerin sende kalır. Üç vitrinden sonra askılıkta Mavi Saat tişörtüne kendi fenerini bastırabilirsin. Beş vitrinden sonra Saffet Reis’in kano kaplamasını aynı sayfadan değiştirebilirsin.
7. Her vitrinin resimli kartı ertesi sabah **07.00**’de evine gelir. Girişte fener askısının altındaki kartları **T** ile al. Kırmızı işaretli kartlar yeni. **A / D** ile kart değiştir, **E** ile arkasını çevir. Notu okuduktan sonra **F** ile resmi evdeki çerçeveye as. Aynı baskı telefon ekranında ve yüklemelerde de görünür. Fotoğraf albümünde yer kaplamaz. Eski fotoğrafların albümde kalır.

### Mahallede bir gün

- **H** ile hava tahminini ve sıradaki vapur seferini kontrol et. Şemsiyenin rengini seçebilir ya da evde bırakabilirsin. Yağmurda sol elin boşsa şemsiye otomatik açılır. Kahveni sağ elinde taşıyabilirsin. Üstü kapalı alanlarda şemsiye kapanır. Tribün Spor’daki mont ıslanmayı azaltır.
- **Kıyı Kahve** tezgâhında sipariş verebilir veya 07.00–20.45 arasında vardiya alabilirsin. **A / D** ile musluğu seç, **Boşluk** ile doldur, **E** ile sun. Her servis 15 oyun dakikası sürer. Günde üç müşteriye kadar ücret ve bahşiş alırsın. Kendine aldığın beş kahveden sonra altıncısı ikram.
- Çınar Meydanı’nda **E** ile Tarçın’ı sev, **T** ile mama ver. Üç farklı gün ilgilendikten sonra evde **Kıyı Defteri → Tarçın** üzerinden minderini yerleştir. Akşam 18.00 ile sabah 07.00 arasında evine uğrar.
- **Tab → Kamera** ile kareyi ayarla, **Boşluk** ile çek ve sakla. Albüm sekiz fotoğraf alır. Defne’nin listesindeki üç farklı konuyu çekince Limon Kitabevi’nde **C** ile sergiyi açabilirsin. **Mesajlar** üzerinden arkadaşlarına da kartpostal gönderebilirsin.
- **Bebek İskelesi** gişesinde **E** ile tek veya çift bilet al. Seferler 07.00–21.00 arasında saat başı kalkar. Bilet kişi başı ₺75, yolculuk 40 oyun dakikası. Bekleme ve tur süresi bilet alınca işlenir. Fırtınada sefer yapılmaz. **A / D** ile yer değiştir, sürükleyerek etrafına bak, **F** ile martılara simit at, **E** ile arkadaşınla konuş, **1 / 2** ile yanıtla. **Boşluk** fotoğraf çeker. **Esc** önizlemeyi kapatır veya iskeleye döndürür.
- Evde askının yanında **E** ile, Tribün Spor’da **C** ile kıyafet dene. Sağ ve sol oklarla seçim yap, **A / D** ile dön, **V** ile yakından bak. Balık bırakmak, ilk sofranı kurmak ve üç mahalle pulu toplamak yeni kıyafetler açar.
- Yatağın yanında **E** ile sekiz saat uyu veya **C** ile alarm kur. Oklar saati 15 dakika değiştirir. Uyanış tahminini kontrol edip **Enter** ile onayla. Antrenmanı kaçıracaksan oyun önce uyarır.

### Arkadaşlarla buluşma

- Arkadaşının yanına gidip **E** ile konuş. **Buluşma** sekmesinden sahili seçersen birlikte banka yürü. Arkadaşının yetişmesini bekle ve **E** ile otur. **1 / 2** ile yanıtla, ardından **E** ile çaydan bir yudum al. Yakınlığın 30’a ulaştığında evden **Tab → Mesajlar → Buluşma** ile çaya davet edebilirsin. Konuşmaların geçmişi telefonda kalır.
- **Forma hediye et** seçeneğinde **1 / 2** ile arkadaşının adını ya da kendi soyadını seç. **E** ile formayı uzat. Arkadaşın formayı açınca ₺650 ödersin ve 10 oyun dakikası geçer. **Boşluk** ile bu anın fotoğrafını çek. Teslim tamamlanmadan **Esc** ile vazgeçersen para ve zaman harcamazsın.
- Aynı arkadaşla her oyun gününde bir kez buluşabilirsin. Yemek, yürüyüş, birlikte antrenman, hediye ve vapur davetini planlarken bunu hesaba kat.

## Antrenman programı

Her maçtan önce iki takım idmanı var. **Tab → Antrenman programı** ile saatleri gör ve orta sahaya rota çiz. Antrenman saatinde Fuat Hoca ve on takım arkadaşın orta yuvarlakta toplanır. Hocanın yanında **E** ile menüyü aç ve takım idmanına katıl. İki çalışma sırayla başlar. Yarıda bırakırsan seans bitmeden hocaya dönerek eksik çalışmayı baştan yapabilirsin.

| Zaman | Yer | Yapılacak çalışma |
| --- | --- | --- |
| Maçtan iki gün önce, 08.00–19.00 | Kulüp sahası | Takımla esneme (10 dk) ve tempo koşusu (45 dk). |
| Maçtan bir gün önce, 09.00–18.00 | Kulüp sahası | Üçe bir pas (25 dk) ve arkadaşının gönderdiği beş topu kaleye vurma (35 dk). |

**Bireysel çalışma** için sahada **E** ile şut, frikik, slalom veya pas seç. Doğrudan ilgili topun yanında da başlayabilirsin. Bu çalışmalar ve Pulse’taki salon egzersizleri takım yoklamasına sayılmaz.

- **Tempo koşusunda** **Boşluk** ile hızlan, tuşu bırakınca yavaşla. Üç bölüm boyunca takım temposunu gösteren yeşil aralıkta kal.
- **Frikik** için güney kalesinin 23 metre önündeki topa git. **A / D** ile köşeyi seç ve **Boşluk** ile güç verip bırak. Falsolu vuruşta barajı hesaba kat.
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
| Gar ve Çamlı Yol arasında seyahat | Durakta E |
| Etrafa bak | Fareyle sürükle, sağ ve sol ok |
| Birinci veya üçüncü kişi | V |
| Zıpla | Boşluk |
| Etkileşime gir, elindekini tüket | E, F |
| Telefon, harita | Tab, M |
| Mevsim, hava ve gün ışığı | H |
| Kare hızı ve çözünürlük göstergesi | F3 |
| Duraklat, pencereyi kapat | Esc |
| Ev düzeni | B, zemine tıklama veya oklar, R ile döndürme |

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

**Spiker ve yorumcu** • Serhan pozisyonu anlatır, Orçun oyunu yorumlar. Topun yönü, baskı, şut türü, skor ve dakika 182 kayıtlı replik arasından hangilerinin çalınacağını belirler. Top el değiştirince bekleyen taktik yorum iptal edilir. Yeni bir şut veya gol anlatıma öncelik verir. Ayarlar’da **Spiker · Serhan** başlangıçta %62, **Yorumcu · Orçun** %58 düzeyindedir. İkisini ve tribünleri birbirinden bağımsız olarak kısıp açabilirsin.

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

## Plaj, ulaşım ve spor kulübü

- **Bebek Plajı** kordonun batı ucunda. Şezlongların arasından denize doğru yürü. Sığ suda adımların yavaşlar. Su göğsüne geldiğinde yüzmeye başlarsın. Kıyıya doğru yüzdüğünde yeniden yürürsün. Elinde yiyecek varsa **F** ile tüket, bisikletten in ve varsa arkadaşınla yürüyüşünü tamamla.
- **[Yüzme parkuru](comparison.html#seatrial)** • **M** ile Bebek Plajı’nı seç. Tahta yolun sonundaki tabelanın yanında veya kumsalda **E** tuşuyla parkuru aç. İlk yeşil halkaya yüzünce süre başlar. Ekrandaki oku izleyerek **2 → 3 → 1** sırasıyla şamandıralara yaklaş. **Shift** ile hızlan. Günün ilk tamamlanan turu 24 XP ve 4 moral kazandırır. En iyi süren kayıtta kalır. Bitiş noktasında **E** ile tekrar başlayabilir, tur sırasında aynı tuşla serbest yüzmeye dönebilirsin. Kıyıya çıkmak veya kaydı yeniden açmak süren turu sonlandırır.
- **Kumda hareket** • Kuru kumda koşmak ve pedal çevirmek daha çok enerji harcatır. Islak kıyıda ve sıkışmış izlerde daha rahat ilerlersin. Ayakların ve tekerleklerin kumda çukur açar. Dalgalar değdiği izleri siler. İzler rüzgâr ve yağmurla dolar, sahne değişince sıfırlanır.
- **Kum dokusu** • Rüzgârın bıraktığı sırtlar ve renk geçişleri kumsalın tamamı için bir kez hesaplanır. İnce taneler iki farklı ölçekte görünür. [Plajın genelinde](comparison.html#beachwide), [ayak izlerinde](comparison.html#sandprints) ve [su kenarında](comparison.html#sand) çizgiyi sürükleyerek eski ve yeni dokuyu karşılaştırabilirsin.
- **Yüzme** • Dururken kollarla suyu süpürür ve bacaklarınla dengede kalırsın. İleri giderken dönüşümlü kulaç atarsın. Shift ile hızlanınca kulaç ve ayak vuruşlarının temposu artar.
- **Deniz merdivenleri** rıhtımdaki can simitlerinin yanında. Yaklaşınca **E** ile denize gir. Şamandıralar yüzme alanını gösterir. Çıkmak için en yakın merdivene yüzüp **E**’ye bas veya plajdan kıyıya çık. **Sedir Evleri**’ndeki altı havuzun her birine bahçe yolundan **E** ile girip çıkabilirsin.
- **Islaklık** suya girince artar. Kıyafetler koyulaşır, çıkarken ayakların zeminde iz bırakır. Hava aydınlıkken daha çabuk kurursun. Deniz, rüzgâra bağlı dört dalga bileşeniyle hareket eder. Oyuncunun yüzerken yükselip alçalmasını aynı dalga hesabı yönetir. Havuzun dalga boyu ve genliği daha küçük. Su yüzeyi ve köpük için gerçek zamanlı gölgelendirici, yansımalar için tek ayna kamerası kullanılır. Donanımsal ışın izleme veya tam hacimsel akışkan simülasyonu uygulanmaz.
- **Bisikletim** haritada bisikletini en son park ettiğin yeri gösterir. İlk kez Kiremit Sokak 3’ün bahçe kapısı önünden al. Dükkâna veya eve girmeden önce **E** ile in.
- **Arabam** haritada seçili arabanın yerini gösterir. İlk park yeri Bebek Caddesi’nde Limon Kitabevi’nin önü. Direksiyonu topladığında sinyal kapanır. **J** ile yavaş, hızlı ve kapalı silecek ayarları arasında geçiş yap. Yağmur ve kar fren mesafesini uzatır. **V** ile ön camdan yolu görebilirsin.
- **Bagaj** altı eşya alır. Arka tampona yaklaş, **E** ile kapağı aç, **G** ile yükleme menüsünü aç. Elindekini veya depodaki bir eşyayı koyabilirsin. Yiyeceği geri almak için elin boş olmalı. Tekrar **E** ile kapağı kapat. Park konumu ve bagaj içeriği kariyer kaydında kalır.
- **Doğu Sahil Yolu** İğde Parkı’nın çevresinden dönüp Yamaç Caddesi üzerinden kasabaya bağlanır. Haritada **Kıyı 27**, **Sahil Oto** veya **İğde Parkı** seç. Kordon boyunca dinlenme noktaları ve limonata büfesi var.
- **Araç seçmek** için bagajı kapat ve park ettiğin arabanın yanında **Y → Araç seç** menüsünü aç. Model değiştirirken yakıt, kilometre, hasar ve bagaj korunur. Mini’de direksiyon sağda, hız göstergesi ortada. Fiat 500’de fildişi direksiyon, E Serisi’nde ahşap konsol ve analog saat var.
- **Direksiyona geçmek** için yan kapıya yaklaşıp **E** tuşuna bas. Kapı kapanınca hareket edebilirsin. **V** ile kokpite geç. M4’ün kadranlarında hız, motor devri ve otomatik vitesi, orta ekranda benzin, mesafe ve harareti görebilirsin. Virajdan önce yavaşla. Islak ve karlı yollarda tutuş azalır. Yağmurun ses düzeyini **Ayarlar → Yağmur sesi** ile değiştirebilirsin.
- **Yakıt almak** için pompanın yanında durup gazı bırak. Emre ne kadarlık benzin istediğini sorar. Lira cinsinden bir tam sayı gir, hazır tutarlardan birini seç veya depoyu doldur. Dolumdan sonra ücretsiz cam temizliği isteyebilir, dilersen bahşiş bırakabilirsin. Sipariş ekranını kapatırsan **Y** ile yeniden açabilirsin.
- **Kıyı 27** pompalarının arasında Emre’den benzin alabilirsin. Arkadaki marketin ortasındaki girişten geçip kasadaki Derya’dan maden suyu, limonata veya peynirli açma al. **F** ile tüket.
- **Çarpışmanın izlerini** arabanın üzerinde görürsün. Kaput gevşer, ön plaka eğilir ve sert darbelerde aynalar kopabilir. Radyatör hasarı dumana, hararete ve motor arızasına yol açabilir. **Y** ile parça durumunu incele. Sahil Oto’nun sarı çizgilerine park edip Cem Usta’ya **E** ile tek parça onarımı veya tam bakım yaptırabilirsin. Motor durursa arabayı itip çekebilir veya **Y → Çekici çağır** üzerinden ücretsiz olarak servise ya da benzinliğe gidebilirsin.
- Yiyecek ve içecekleri elinde taşırken **V** ile birinci kişiye geçebilir, **F** ile yiyip içebilirsin. Karakter kâseyi sol elinde tutup sağ eliyle kaşığı kullanır. Bardak ve şişede kalan sıvı yudumla azalır.
- **Çift espresso** için Kıyı Kahve’de kasaya yaklaş ve **E** ile sipariş ver. İki yudumun her biri kahvenin sağladığı enerjinin yarısını kazandırır. İçerideki veya terastaki masaya yaklaşıp **E** ile bardağı bırak, tekrar **E** ile al. **G** ile uygun bir yere de bırakabilirsin. Boş bardağı elinde tutarken **F** en yakın çöp kutusunu işaretler. Kutunun yanında **E** ile at.
- **Çamlı Yol durağı** ile **Bebek Garı** arasında 27G her iki yönde ücretsiz çalışır. Yolculuk oyun saatinde beş dakika sürer. Banliyö treni her yarım saatte perona gelir, on dakika bekler. Tren çevre animasyonudur.
- **Kulüp güvenliği** yürüyerek veya otomobille yaklaşınca sporcu kartını doğrular ve kapıyı otomatik açar. Bisikletten inmen ve arkadaşınla yürüyüşünü bitirmen gerekir. İçeriden çıkış serbesttir. Bina kapıları yaklaşınca açılır. Sporcu kartını **Tab** ekranında görebilirsin.
- **Yamaç AVM** ve **Bereket Süpermarket** benzinliğin ilerisinde 72 araçlık bir otoparkı paylaşır. İki bina arasındaki yol Ihlamur Parkı’na çıkar. AVM’de giriş katında giyim, ikinci katta teknoloji ve ev eşyaları, üçüncü katta spor ekipmanı satılır. Arka duvardaki asansörle kat değiştir. Alışveriş için ürünlerin veya kasanın yanında **E** tuşuna bas. Kıyafetler dolabında kalır. Eve teslim edilen eşyaları **B** ile yerleştir.
- **Servili Mezarlığı** için otoparkın doğu çıkışından iki şeritli kır yoluna gir. İlk sapaktan ziyaretçi otoparkına dönüp kapıya yürü. **M** ile haritada mezarlığı veya daha ilerideki çiftliği arayabilirsin.
- **Güneş Çiftliği** ikinci sapakta. Hasan, Emine ve Elif gündüz avluda, akşam çiftlik evinde. Saat 06.00–20.00 arasında **E** ile aile tezgâhından alışveriş yapabilir, inekleri ve tavukları besleyebilir, bostandan domates ve biber, bahçeden limon toplayabilirsin. Her işi günde bir kez yapabilirsin. Yumurtalar ve hasat eve döndüğünde yemeklerde kullanılabilir.
- **Bebek Spor Kulübü** batıda, Defne Sokak’ın ötesinde. 105 × 68 metrelik sahada güney penaltı noktasına git ve **E** ile şut çalış. Tribünün karşısında kulüp binası, soyunma odası, fizyoterapi alanı, kupa vitrini ve taktik odası var. Danışmadaki Aslı’dan programı veya kadroyu açabilirsin. Fizyoterapist Dilan günde bir kez 20 dakikada enerji ve su kazandırır. Soyunma odasında malzemeci Orhan’dan formanı alabilirsin. Lig maçları Boğaz Arena’da oynanır.

## Çarşıdan mahalleye yürüyüş

Kıyı Kahve’nin iki yanından Çınar Meydanı’na çıkabilirsin. Meydanın merkezindeki çeşmeden saat kulesine yürü. Taş kemerin altından geç, ağaçların arasından yaya geçidine çık. Yolun karşısı Çamlı Yol. Sahile paralel uzanan bu sokaktan batıda Defne Sokak’a, doğuda Yasemin Sokak’a dönebilirsin. Alternatif bir dönüş için Asma Parkı’na veya Çiçek Parkı’na uğra.

**M** ile adres seç. Açık dükkânın kapısından gir ve tezgâhın önünde **E** tuşuna bas. Kapalı dükkânların saatlerini haritadan ve kepenk üzerindeki tabeladan okuyabilirsin.

| Dükkân | Saat | İçeride yapabileceklerin |
| --- | --- | --- |
| Köşe Fırını | 06.00–19.00 | ₺45’e peynirli açma al. F ile yiyince tokluk, enerji ve moral kazanırsın. |
| Limon Kitabevi | 08.00–22.00 | Dergideki açık pas yolunu seç. Çözünce ₺80 öder, 18 XP ve 4 moral kazanırsın. Her gün yeni bir soru var. |
| Filiz Çiçek | 08.00–20.00 | ₺430’a deve tabanı al. |
| Tribün Spor | 08.00–21.00 | ₺900’e imzalı top al. |
| Peron Kahvecisi | 05.00–22.00 | ₺80’e çift espresso al. |
| Toprak Atölye | 08.00–20.00 | Çarkta fener yap veya ₺270’e saksılı kaktüs al. |

Fırının sol kemeri taş fırına, kitabevinin sağ kemeri okuma köşesine açılır. Kıyı Kahve’de ahşap bölmelerin arkasındaki localara, Form Ev’de kemerli yatak odasına girebilirsin. Pulse salonunda sağ arka bölümdeki bankta dinlenebilir, sol arkadaki minderlerin üzerinde **E** ile günde bir kez 10 dakika esneme yapabilirsin. Esneme 5 enerji ve 3 moral kazandırır.

Bitki ve top evdeki depoya teslim edilir. **B** ile düzenlemeyi açıp eşyayı depodan yerleştir. Zemin düğmesiyle iki parke tonu ve sırlı seramik arasında geçiş yapabilirsin. Duvar düğmesi kireç sıvanın rengini değiştirir.

## Mahalle ve saha

- **M** ile haritayı açıp bir hedef seç. Sağ üstteki ok, yürünebilen bir rotanın sıradaki dönüşünü gösterir. Haritadaki mesafeler kuş uçuşudur. Oyun ekranındaki mesafe yürüyüş rotasını izler.
- Sahildeki Riva 27, Kıyı Kahve ve Boğaz Arena'nın önünden geçen yol kasabayı dolaşır. Kafenin iki yanından Fırın Sokak ve Limonlu Sokak ile Çınar Meydanı'na ulaşabilirsin. Saat kulesine bakarken Pulse solda, Form Ev sağda kalır. Dükkânların yeri değiştiği için eski kayıtlar açıldığında oyuncu ve arkadaşların dükkân içindeki konumları yeni adrese taşınır.
- **Sedir Evleri ve Kiremit Sokak** için saat kulesinin altından geçip Çamlı Yol’u düz geç. Sol tarafta havuzlu altı villa, sağ tarafta on müstakil ev var. Haritadan Sedir Evleri, Kiremit Sokak veya Emek Avlusu’nu seçerek yolu takip edebilirsin. Emek ve Dutlu avlularında **E** ile su içebilir veya dinlenebilirsin.
- **Riva 27** beyaz çitleri ve yeşil panjurları olan bahçeli ev. Taş yoldan gir. Sağdaki salıncağa dönüp **E** ile dinlen. Diğer banklarda olduğu gibi 35 dakikalık molada enerji ve moral kazanırsın. Ev eşyaların ve arkadaşlıkların aynı kayıtta kalır.
- **Otomobiller** için **V** ile birinci kişiye geç. Kafenin solunda Mercedes E Serisi W212 taksi, sağında BMW M4 Competition var. Riva 27’nin önünde 1968 Austin Mini Cooper, Boğaz Arena’nın önünde klasik Fiat 500 duruyor. Trafikte tekerlekler hızla orantılı döner ve hava kararınca farlar yanar.
- **Pazar** her gün 07.00–20.00 arasında açık. Manava veya limonatacıya yürü. **E** ile bir ürün satın al ve **F** ile tüket. Çeşmeden su içmek ücretsiz. Park bankları enerjini ve moralini artırır. Meydanda Tarçın'ı sevdiğinde günde bir kez 6 moral puanı kazanırsın.
- Çiçek Parkı meydanın doğusunda, Asma Parkı batısında. Saat kulesi oyun saatini gösterir.
- Alt solda sırasıyla tokluk, su, enerji ve moral görünür. Bunlar maçtaki başlangıç kondisyonunu, sürati, şut isabetini, antrenman verimini ve ilk 11 şansını etkiler. Koşmak enerji harcatır. Uyumak dinlendirir, zaman ilerlerken acıkır ve susarsın. Evde musluk suyu ücretsizdir.
- Altı kişiyle mesajlaşabilir, yüz yüze program yapabilir, forma hediye edebilir ve yakınlığınız 30’u geçince evden davet gönderebilirsin. Birlikte yürürken arkadaşın seni takip eder. Kasada, sahil bankında veya spor aletinin yanında **E** ile planı tamamla. Planını telefondan iptal edebilirsin.
- Evdeki mutfak, yatak, kanepe ve spor aletleri kullanılabilir. Eşyayı düzenleme ekranından kaldırmak depoya yollar. Katalogda ilk evdeki somya ve küçük mutfak dahil 22 eşya çeşidi var. Duvar, zemin ve eşya renklerini değiştirebilirsin. Dolaba kazandığın kupalar gelir.
- Üç mevkiden birinde kendi oyuncunu yönetirsin. Takım arkadaşların ve rakipler yapay zekâyla oynar. Maç ilk hareketini veya pasını bekler. Kendi kameranda rakip kaleye doğru ilerlemek için W, yayın kamerasında D kullan. Yeşil işaret sensin.
- Bir sezon sekiz kurgusal kulüp ve yedi karşılaşmadan oluşur. Gelir, gol, asist, taraftar, tecrübe ve puan tablosu maç sonunda güncellenir. Yetenek puanlarını telefondaki Futbolcum bölümünde kullan. Sezon bittiğinde sözleşmeni yenileyebilir veya gelen tekliflerden birini kabul edebilirsin.

## Kapsam

Tek oyunculu, tarayıcı tabanlı bir prototip. Kasabada sahil, çarşı, meydan, parklar ve çevre yolu bulunur. 43 konut parselinin bahçe girişlerine yürüyebilirsin. Konutlar arasında yalnızca oyuncunun kayıtlı evinin içi oynanabilir. Evin içi ile stadyum ayrı 3B sahnelerdir. Kendi otomobilini ve bisikletini kullanabilirsin. Maçta süre sıkıştırılmıştır. Ofsayt, faul, serbest vuruş, penaltı, korner, kale vuruşu ve taç oyunda yer alır. Sarı ve kırmızı kart uygulanmaz. Oyuncu ve kasaba sakinleri 17 iskeletli modelden üretilir. Aynı model birden fazla kişide görülebilir. Futbolcular iki temel modelden türetilir. İsim, numara ve forma renkleri oyun içinde uygulanır. Boğaz Arena’daki kalabalık, tribün bölümleri halinde farklı renk ve hareketlerle çizilir. Güneş ailesinin davetli olduğu maçlarda kale arkasındaki yedi seyirci yakın planda iskeletli modellere geçer. Performans ayarında seyircilerin geometrisi sadeleşir. Kapak ve ara ekranlar daha gerçekçi bir görsel stile sahiptir. Ana kontroller klavye ve fare içindir. Dokunmatik kontrollerin kapsamı sınırlıdır.

## Geliştirme

- `npm install` geliştirme bağımlılıklarını kurar. `npm run build` oyun kodunu `striker.web.js` dosyasına, çevrimdışı JPEG dokularını `striker.textures-*.js` paketlerine yazar. `index.html` dosyasını doğrudan açtığında `striker.js` önce doku paketlerini, ardından oyun kodunu yükler. `npm start` ile çalıştırıldığında tarayıcı JPEG dosyalarını gerektiğinde `maps/` dizininden alır. GLB modelleri iki kullanımda da oyun koduna gömülüdür.
- `npm run check` oyun modüllerinde tanımsız değişken ve eksik içe aktarma arar. `node tests/blue-hour.mjs` kano rotalarını, dalga üzerindeki izleri, çarkı, siparişleri, buluşmaları ve kayıtları sınar. İkisi de `npm test` içinde çalışır.
- `npm test` 17 karakter iskeletinde yedi hızı, ayak basışını ve inişi, yüz hareketlerini, topun görüş alanını, salon hareketlerini, idman takvimini, simülasyonu, maçları, sezon sonunu, günlük hayatı ve hikâyenin iki sonunu kontrol eder.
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
- `npm run browser -- --routes --shore --gpu` eski ve yeni evleri, kıyafetleri, Tarçın’ı, kamerayı, mesajları, balıkçılığı, mutfağı, sofrayı, kahve vardiyasını, alarmı, bilet kontrolünü ve vapur turunu ayrı bir tarayıcı kaydında sınar.
- `npm run browser -- --routes --journey --high` bisikleti, gar aktarmasını, kart kontrolünü, yan çitleri, kumsaldaki hareketi, kulüp etkileşimlerini, altı havuzu, merdiveni, kumsaldan yüzmeyi, ayak izlerini, kurumayı, şamandıra turunu ve rekor kaydını dener.
- `npm run browser -- --routes --snow` kışın görüşü, adımları, bisiklet ve otomobil izlerini, freni ve erimeyi kontrol eder. `--fast` veya `--ultra` ekleyerek diğer kalite seviyelerinde de çalışır.
- `npm run browser -- --routes --bench --timing --gpu --high` 1920 × 1080 tarayıcı penceresinde beş sabit açıdan, kumda yürürken ve denizde yüzerken kare hızını ve gerçek çizim çözünürlüğünü ölçer. Uyarlanabilir çözünürlük bu ölçümde kapalıdır. Tipide yürürken ve bisiklet sürerken ölçüm almak için `--winter` ekle. Yağmurda beş sabit açıdan ve şemsiyeyle yürürken ölçüm almak için `--rain` ekle. Yağmur testi her konumda ısınmanın ardından yaklaşık altı saniye sürer. `p95` kare sürelerinin yüzde 95’inin altında kaldığı eşiği milisaniye cinsinden, `over80` ise 80 ms’yi aşan karelerin sayısını gösterir. Kurulu Chromium’un yolunu belirtmek için `CHROMIUM_PATH` kullanabilirsin.
- `npm run browser -- --routes --bench` Performans modunda altı sabit açıdan 800 × 500 pikselde çizim çağrılarını ve üçgenleri sayar. `--profile` sahne bölümlerini ayrı gösterir. `--high` ile Yüksek ayarındaki bütün render geçişleri sayılır. Bu ölçümler donanımdaki FPS değerini vermez.
- `npm run browser -- --interior` bitki ve top yerleşimini, eşya taşıma ve döndürmeyi, duvar ve zemin seçimini kontrol eder.
- `npm run browser -- --garden` internet kapalıyken yerel dosyayı açıp evin girişini ve bahçeye dönüşü kontrol eder.
- `npm run browser -- --tour --motion` sahilde 24 kare/saniye örnekleme ile 15 saniyelik yürüyüş, koşu, sıçrama, kumsal, yüzme ve kartlı giriş kaydı üretir. `node tests/motion.cjs` FFmpeg ile galeri videosunu ve `Hareket.mp4` dosyasını oluşturur.
- `npm run browser -- --tour` kasaba görüntülerini, `npm run browser -- --visual studio home kitchen match` ev ve maç görüntülerini, `npm run browser -- --routes --journey --high` ise bisiklet ve yüzme görüntülerini alır. Karlı sahneler için ayrıca `npm run browser -- --routes --snow` çalıştır. `node tests/comparison.cjs` bu karelerle `tests/reference/` altındaki önceki görüntülerden tur sayfasını oluşturur. `npm run browser -- --comparison` sayfayı hem yerel sunucuda hem de dosyadan sınar.
- Otomobillerin özgün sanatçıları, bağlantıları, CC BY 4.0 lisansı ve yapılan değişiklikler [araç künyelerinde](models/CREDITS.md) bulunur.
- İnsan modelleri ile animasyonlar [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) arşivinden [rocketbox-threejs](https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.2.1) aracılığıyla alındı. [Kaynak ve MIT lisansları](models/people/CREDITS.md) pakettedir.
- [Solar System Scope](https://www.solarsystemscope.com/textures/) Ay yüzeyi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) koşullarıyla kullanıldı. Doku boyutu ve renk işleme oyuna uyarlandı.
- Fiziksel malzemeler ve çevre ışığı için kullanılan Poly Haven varlıkları [kaynak listesinde](maps/pbr/SOURCES.md) bulunur.
- Kod `src/`, özgün görseller ve üretim istemleri `art/`, sahne dokuları `maps/`, yazı tipleri ve lisansları `fonts/` içindedir. WebGL çizimi Three.js kullanır. Lisansı `THREE-LICENSE` dosyasında bulunur. Müzik ve sesler Web Audio ile üretilir.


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
| Riva 27 | 450 | 457 | 294.756 | 290.228 | 646 |
| Sedir Evleri | 159 | 167 | 120.310 | 122.850 | 318 |
| Emek Avlusu | 169 | 172 | 133.938 | 134.806 | 313 |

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
