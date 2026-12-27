# STRIKER 27 için yerel MetaHuman atölyesi

[Ana sürüm](http://127.0.0.1:5277/) MetaHuman ile açılır. [Klasik sürüm](http://127.0.0.1:5277/index.html?classic) kendi kaydını kullanır. Dosyadan oynamak için `index.html` veya `metahuman.html` yeterli. Normal oyunda Unreal Editor, Epic hesabı veya uzak bir karakter servisi çalışmaz.

## Oyundaki karakterler

Unreal Engine 5.9.0, CL 61469031 ile yapılan yerel üretimde 198 sabit profil ve 16 düzenleyici yüzü için ayrı çözümler alındı. 178 kişinin adı ve öyküsü var. Eski kayıtlar için kullanılabilen ek modeller de paket içinde. Bir karakterin kimliği anahtar görevi görür. Kıyafet, kamera ve sahne değişimlerinde aynı anahtar kullanılır.

| Katman | Uygulama |
| --- | --- |
| Kafa | MetaHuman Character Editor ile 79 işaret noktası ve 1.397 katsayı üzerinden biçimlendirme. Üst, yan ve arka yüzey sınırları birbirine dikilir. |
| Görüş mesafesi | Yüz için LOD 0, 2, 4, 5 sırasıyla 22.523, 5.698, 1.245 ve 529 köşe. Kamera açısı da seçime katılır. |
| Göz ve mimikler | Göz, diş ve kirpikler için yerel geometri ve malzeme girdileri. Göz kırpma, gülümseme, ağız açma, şaşkınlık ve efor oyun içi denetimlere bağlanır. |
| Boyun ve vücut | 14 vücut ölçüsü örneği, Rocketbox’tan uyarlanmış 16 iskelet ve kıyafet. Formanın yaka halkası ile kafanın alt sınırı hareket sırasında izlenir. |
| Saç ve sakal | Ortak yerel saç geometrisi, tel katmanları, büyüme yönleri, saç boyası ve sakal kökleri. Uzun tutamlarda baş hareketinden hesaplanan salınım ve gölge. |

Oyun WebGL 2 ile çalışır. Epic Groom, RigLogic ve yüksek çözünürlüklü Texture Synthesis yüz kaplamaları bu sürümde yok. Ten renginde ana oyunun haritaları, ince yüzeyde MetaHuman malzeme girdileri, ifadelerde oyunun beş kanallı sistemi kullanılır. Bulut üzerinden Auto-Rig veya doku sentezi çağrısı yapılmaz.

## Üretim için kaynak seçimi

Yıldız sayıları 27 Aralık 2026 tarihli inceleme sırasında GitHub’da görünen yaklaşık değerlerdir. Yüzlerin kayda göre tekrar üretilebilmesi, farklı çözünürlüklerin aynı kişiyi koruması, yüz ifadeleri ve varlıkların kullanım koşulları seçimde belirleyici oldu.

| Kaynak | Yıldız | Değerlendirme |
| --- | ---: | --- |
| [MakeHuman](https://github.com/makehumancommunity/makehuman) | 1.700 | Ana oyunun yüz, mimik ve düzenleyici tabanı. [Sistem varlıkları](https://static.makehumancommunity.org/makehuman/faq/are_makehuman_files_free.html) ve [topluluk paketleri](https://static.makehumancommunity.org/assets/assetpacks.html) ayrı incelendi. |
| [MPFB](https://github.com/makehumancommunity/mpfb2) | 974 | Blender içinde MakeHuman tabanlı karakter üretimi için uygun. Mevcut paket doğrudan sistem varlıklarından oluşturuluyor. |
| [CharMorph](https://github.com/Upliner/CharMorph) | 611 | Blender’da elle düzenleme için ek bir seçenek. Oyuna eklenmedi. |
| [MB-Lab](https://github.com/animate1978/MB-Lab) | 2.000 | Depo arşivlenmiş. Yeni üretim zincirine bağlanmadı. |
| [MetaHuman DNA Calibration](https://github.com/EpicGames/MetaHuman-DNA-Calibration) | 641 | Depo 5.6 ile oluşturulan karakterlerde uyumluluk uyarısı veriyor. Bu proje [Creator Python arayüzünü](https://dev.epicgames.com/documentation/metahuman/metahuman-creator-python-scripting-in-unreal-engine?lang=en-US) kullanıyor. |

[Kaynak künyelerinde](../../models/people/CREDITS.md) her varlığın kaynağı ayrı belirtildi. Epic verileri [MetaHuman lisansına](https://www.metahuman.com/license?lang=en-US) ve [Unreal Engine sözleşmesine](https://www.unrealengine.com/eula/unrealengine) tabidir. Dağıtım öncesinde kullanılan sürümün koşullarını gözden geçir.

## Paketi yerel olarak yeniden üretme

Hazır `models/people/metahuman.bin` ile çalışmak için yalnızca `npm install` ve `npm run build` yeterlidir. Aşağıdaki işlemler, yüzlerin Unreal’dan yeniden alınacağı durumda gerekir.

1. [MetaHuman Creator kurulumunu](https://dev.epicgames.com/documentation/metahuman/getting-started-with-metahuman-creator-in-unreal-engine?lang=en-US) kontrol et. Aynı motor sürümünü, Python komut dosyası desteğini ve glTF dışa aktarıcısını kullan. Sistem Python’unda NumPy, SciPy ve Numba, ayrıca Node.js ve PATH üzerinde FFmpeg gerekir. Üretim komutlarını depo kökünde çalıştır.
2. `$editor` değişkenine kurulu motorun `Engine\Binaries\Win64\UnrealEditor-Cmd.exe` dosyasının tam yolunu ver. Atölye yalnızca `tests/captures/epic-lab/S27Workshop.uproject` dosyasında çalışır. `prepare` mevcut ayarların üzerine yazmaz.
3. Tüm yüzleri, ölçüleri ve malzeme girdilerini ayrı komut süreçlerinde üret. Ara dosyalar `tests/captures/epic-lab/export/` altına gider. `sculpt`, `frames` veya `materials` ile tek aşamayı tekrar çalıştırabilirsin.

```powershell
python -B tools/metahuman/workshop.py prepare
python -B tools/metahuman/recipes.py
python -B tools/metahuman/workshop.py all --editor $editor
python -B tools/metahuman/workshop.py verify
```

4. Gözenek, göz, diş ve kirpik dokularını işle. Işık hesabı önceki eşleşen sonuçları kullanır. Paketleme için örnek sayısını iki komutta da aynı tut. Son komutlar düzenleyici küçük resimlerini, oyun paketini ve yakından uzağa geçişleri denetler. Küçük resim üretiminde Chromium ve çalışan yerel sunucu kullanılır.

```powershell
node tools/metahuman/maps.cjs
python -B tools/metahuman/lighting.py --samples 192 --threads 4
python -B tools/metahuman/pack.py --samples 192
npm.cmd run build
node tools/studio-cards.mjs --metahuman
npm.cmd run test:faces
npm.cmd run test:faces:browser
```

Kısmi deneme için `python -B tools/metahuman/pack.py --preview p0 203` ayrı bir önizleme dosyasına yazar. Tam oyun için tüm kimlikler gerekir. Editörün ham GLB ve ölçüm dosyaları oyun arşivine eklenmez. `index.html` ve önceki bağlantı `metahuman.html` yüz paketini ana koddan önce yükler. `?classic` ile açılan sürüm bu paketi indirmez.

### Yakın plan saç telleri

`src/hair-fibres.js` her tutamın eğrisini, genişliğini ve yönünü başa göre bir dokuya kaydeder. Ekran kartı bu eğriyi izleyen telleri farklı renk tonu, kıvrım ve uç genişliğiyle çizer. Her tel aynı şerit geometrisini paylaşır. Ekranda kaplanan alan küçüldükçe tel sayısı azalır. Konuşmadan uzaklaşınca yüksek ayrıntılı veriler serbest bırakılır. Uzun saçta teller, tutam ve gölge aynı hareketi izler. Sakal ayrı olarak çene ve gülümseme hareketlerini takip eder.

### Ortak saç dokusu

[LivePBR saç atlası](https://livepbr.com/textures/natural-black-straight-hair-cards/) için [1K paket](https://cdn.livepbr.com/recipes/natural-black-straight-hair-cards/natural-black-straight-hair-cards_1k_pbr.zip) kullanıldı. Kaynak arşivin SHA-256 değeri `30a5d56d41edcd038f00c084db162b3f66287b812d4ba8fe9673dc30a28026b2`. `LICENSE-CC0.txt` arşivin içindedir. Bu adım Unreal’dan bağımsızdır.

```powershell
node tools/pack-hair.cjs tests/captures/epic-lab/haircards.zip --check
```

`--check` ile oyun dosyasına dokunmadan sonuç birebir karşılaştırılır. Farklı FFmpeg sürümleri PNG’yi farklı biçimde sıkıştırabilir. Dokuyu yazmak için aynı komutu bu seçenek olmadan kullan. Saç biçimlerini değiştirdiğinde iki önizleme için `node tools/studio-cards.mjs` ve `node tools/studio-cards.mjs --metahuman` çalıştır. Rehber portreleri için `node tools/portrait-cards.mjs` ve `node tools/portrait-cards.mjs --metahuman` komutlarını kullan.
