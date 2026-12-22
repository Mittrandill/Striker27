const fs=require('node:fs')
const path=require('node:path')
const root=path.join(__dirname,'..')
function embed(relativePath,mime){
 const content=fs.readFileSync(path.join(root,relativePath))
 return 'data:'+mime+';base64,'+content.toString('base64')
}
const points=[
 ['native','Ölçek','Köşe Fırını’nın aynı açıdan iki karesi. Solda %70 iç çözünürlükten büyütülen görüntü, sağda %100. İkisinde de aynı dokular kullanılıyor.'],
 ['villa','Sedir Evleri','Meydanın saat kulesinden geç. Çamlı Yol’u aşınca soldaki geniş bahçelerde iki katlı evler var.'],
 ['pool','Havuz','Bahçeye girip havuzun çevresinde yürü. Yüksek ve Ultra ayarlarında sudaki yansıma görüş açına göre değişir.'],
 ['boulevard','Sedir Geçidi','Yukarı mahalleleri birbirine bağlayan yaya yolu. Lambalar, alçak bahçe duvarları ve dar taş yollar boyunca dolaşabilirsin.'],
 ['kiremit','Kiremit','Ahşap kepenkler, dar bostanlar ve çamaşır ipleri Kiremit Sokak’taki tek katlı evlerin bahçelerinde.'],
 ['lamplit','Havuz gecesi','Havuz çevresinde akşam. Pencerelerden ve bahçeden gelen ışığın suya nasıl düştüğünü görmek için V ile birinci kişiye geç.'],
 ['runner','Park koşusu','Çınar Meydanı ile Çiçek Parkı arasındaki koşucunun parka varışını izle. Dönmeden önce kısa bir sıçrama yapıyor.'],
 ['coastline','Kıyı','Sahil yoluna inip köprüye bak. Vapurun ve karşı kıyının yansıması rüzgârla birlikte hareket ediyor.'],
 ['courtyard','Emek Avlusu','Kiremit Sokak’taki avluda çeşmeden su içebilir ve ağaçların gölgesinde dinlenebilirsin.'],
 ['ridge','Yamaçlar','Sedir Geçidi’nden kuzey sırtına bakış. Kaya ve çim dokuları araziyle birlikte yükseliyor.'],
 ['walk','Yürüyüş','W ile yürü. Adım aralığı, vücut ölçülerine ve ilerleme hızına göre değişir.'],
 ['run','Koşu','Hareket ederken Shift’i basılı tut. Koştuğunda kol salınımı, gövde eğimi ve adım uzunluğu değişir.'],
 ['jump','Sıçrama','Kasabada Boşluk tuşuyla zıpla. Futbolcun hızına göre dizlerini toplar ve yere inerken bacaklarını büker.'],
 ['moon','Ay ışığı','H ile yazı, açık havayı ve geceyi seç. Sahil yolunda karşı kıyıdaki evlerin ışıklarını görebilirsin.'],
 ['storm','Fırtına','Köprünün üstünde bir şimşek. Gök gürültüsü, ışık parlamasından kısa süre sonra duyulur.'],
 ['rain','Yağmur','Çınar Meydanı’nda yağmur. Islak taşlar hava açtıktan sonra yavaşça kurur.'],
 ['autumn','Sonbahar','Asma Parkı’nda sonbahar. Rüzgâr ağaç dallarındaki yaprakları hareket ettirir.'],
 ['winter','Kar','Riva 27’nin bahçesinde kar. Çatı ve yol beyazlaşırken iç mekânlar kuru kalır.'],
 ['blizzard','Tipi','Kuzey yolunda kar ve kuvvetli rüzgâr görüş mesafesini kısaltıyor.'],
 ['twilight','Gün batımı','Sahil yolundan Boğaz’a bakış. Gökyüzü, sis ve suyun rengi gün ışığına göre değişir.'],
 ['portrait','Futbolcu','Oyuncunun yakın planı. Kariyer başında seçtiğin ten rengi ve saç tonu futbolcuna uygulanır.'],
 ['jersey','Forma','Formanın sırtındaki isim ve numara kariyerin başında yaptığın seçimlerden geliyor.'],
 ['match','Arena','Boğaz Arena’da ilk düdük. Tribünlerde kademeli oturma sıraları ve seyirciler var.'],
 ['gymroom','Pulse','Halterleri geçip sol arkaya yürü. Parke üstündeki minderlerin arkasında duvar barları var.'],
 ['lockers','Soyunma','Kardiyo bisikletlerini geçip sağdaki kemerden soyunma odasına girebilirsin.'],
 ['cafeinside','Kıyı Kahve','Kasanın sağından veya solundan ilerle. Ahşap bölmelerin arkasında cam kenarındaki masalardan ayrı iki loca var.'],
 ['bedroom','Form Ev','Ahşap çerçeveli kemerden yatak odasına geçebilirsin. Mağaza girişinde E ile kataloğu aç.'],
 ['oven','Taş fırın','Vitrinin yanından sola dön. Taş fırın, tezgâhın yanındaki kemerli küçük odada.'],
 ['square','Meydan','Çınar Meydanı’nda saati kontrol et. Kulenin altındaki kemerden geçince ağaçların arasından Çamlı Yol’a çıkarsın.',true],
 ['arcade','Çarşı','Saat Geçidi’nin batısında Filiz Çiçek, doğusunda Tribün Spor var. Evin için bir bitki veya imzalı top satın alabilirsin.'],
 ['bakery','Fırın','Kırmızı tentenin altından içeri gir. E ile peynirli açma al, F ile ye. Köşe Fırını her gün 06.00–19.00 arasında açık.'],
 ['garden','Kitabevi','Limonlu Sokak’taki evin yerinde artık bir kitabevi var. İçeride günde bir kez taktik dergisi okuyabilirsin.',true],
 ['market','Pazar','Manav ile limonatacı sabah yediden akşam sekize kadar açık. E ile al, F ile tüket.'],
 ['town','Sokak','Kıyı Kahve’nin sağındaki Limonlu Sokak’tan meydana çıkabilirsin.',true],
 ['promenade','Geçit','Saat kulesinin altından kuzeye yürüyünce yaya geçidine ulaşırsın. Karşıda Çamlı Yol’un bahçeleri var.'],
 ['lane','Çamlı Yol','Çamlı Yol’da kiremitli çatılar yolun kıvrımını izliyor. Boğaz’a doğru yürümek için Yasemin ya da Defne Sokak’a dön.'],
 ['home','Salon','Riva 27’de Boğaz’a bakan salon. B ile düzenleme ekranını aç, eşya ve kaplamaları değiştir.',true],
 ['kitchen','Mutfak','Mutfağın seramik duvarı, ahşap dolapları ve taş tezgâhı. Evdeki musluktan su içmek ücretsiz.'],
 ['riva','Riva 27','Sahilden eve dönerken yeşil panjurları ve beyaz çitleri takip et.',true],
 ['cottage','Veranda','Taş yolu takip et. 27 numaralı kapının önünde E ile eve gir.',true],
 ['swing','Salıncak','Bahçede sağa dön. Salıncağın önünde E ile mola vererek enerji ve moral kazanabilirsin.'],
 ['cedar','Panjurlar','Çiçek Parkı’nın arkasında Zeytin Yokuşu var. Evlerin çiçekliklerine ve panjurlarına V ile yakından bak.'],
 ['green','Doğu','Meydanın doğusundaki Çiçek Parkı’nın kemerli yürüyüş yolu ve gölgeli bankları.',true],
 ['west','Batı','Asma Parkı’nın limon ağaçları ile sarmaşıklı çardağı arasından İncir Sokağı’na geçebilirsin.'],
 ['taxi','Taksi','Kıyı Kahve’nin batısında, Fırın Sokak girişinde sarı Mercedes E Serisi W212’yi bulabilirsin.',true],
 ['coupe','BMW M4','Metalik mavi M4 Competition, Limonlu Sokak’ın sahile açıldığı köşede. V ile birinci kişi kamerasına geçebilirsin.'],
 ['mini','Mini','Beyaz tavanlı 1968 Austin Mini Cooper, Riva 27’nin önünde.'],
 ['fiat','Fiat 500','Boğaz Arena’nın önünde klasik Fiat 500 var.'],
 ['drive','Sahil yolu','Gün batımında otomobillerin farları yanıyor.'],
 ['street','Kaldırım','Kıyı Kahve önünde sabah ışığı. Eski parlak zemini mat dokulu kaldırımla karşılaştır.',true],
 ['evening','Akşam','Meydanda Tarçın’ı bul. Yanına gidip E ile sevdiğinde günün ilk karşılaşmasında moralin yükselir.',true],
 ['night','Gece','Gün batımından sonra sıcak vitrin ışığı mat kaldırıma yayılıyor.',true]
].map(([id,label,caption,compare])=>({
 id,label,caption,
 before:id==='native'?embed('tests/captures/render-scaled.jpg','image/jpeg'):compare?embed('tests/reference/'+id+'.jpg','image/jpeg'):null,
 after:embed('tests/captures/render-'+id+'.jpg','image/jpeg')
}))
const html=fs.readFileSync(path.join(__dirname,'comparison.template.html'),'utf8')
 .replace(/__FONT\(([\w-]+)\)__/g,(_,name)=>embed('fonts/'+name+'.woff2','font/woff2'))
 .replace('__MOTION__',()=>embed('tests/captures/motion.webm','video/webm'))
 .replace('__SCENES__',()=>JSON.stringify(points))
fs.writeFileSync(path.join(root,'comparison.html'),html)
console.log('comparison.html',points.length,'scenes',Buffer.byteLength(html),'bytes')
