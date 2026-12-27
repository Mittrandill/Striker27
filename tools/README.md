# Karakter paketini yeniden üretme

Oyunu açmak ya da JavaScript kodunu derlemek için hazır `models/people/heads.gz` dosyası yeterli. Karakterin yaşı, yüzü veya saç kalıbı değiştiğinde aşağıdaki işlemle paketi yeniden oluşturabilirsin. Bir kurgu metni değiştiğinde yalnızca oyun derlemesi gerekir.

## Kaynak veriler

[Model künyesinde](../models/people/CREDITS.md) lisanslar ve model bağlantıları bulunuyor. Hazırlama betiği indirme yapmaz. Arşivler klasöre çıkarılmadan kullanılır.

| Dosya | İçerik |
| --- | --- |
| `archive.zip` | [MakeHuman kaynak arşivi](https://codeload.github.com/makehumancommunity/makehuman/zip/a8bc2d54ff0ac92e78ff71431b1023eda42bf482), sürüm `a8bc2d54ff0ac92e78ff71431b1023eda42bf482`. Araç içinden yalnızca `base.obj` ile anatomik şekil ve ifade verilerini okur. |
| `system.zip` | [MakeHuman System Assets CC0](https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip) |
| `hair01_cc0.zip` | [MakeHuman Hair 01 CC0](https://static.makehumancommunity.org/assets/assetpacks/hair01.html) |
| `cast` | [Grab3D](https://grab3d.com/models/characters/) kaynaklı, sıkıştırılmamış iskeletli GLB dosyaları. Her dosyayı `locks.py` içindeki `styles` anahtarı ve `.glb` uzantısıyla adlandır. Örnek olarak `business-woman.glb` kullanılır. |

Proje kökünden çalıştır. Python 3.11 veya üzeri, NumPy, SciPy, OpenCV, Node.js ve WebP kodlayıcılı FFmpeg gerekir. Bu projede kullanılan yerel kaynaklarla PowerShell komutu aşağıdaki gibidir.

```powershell
$cast = '..\Oyun\art\cast'
python -B tools/pack_heads.py tests/captures/cast/archive.zip tests/captures/cast/system.zip tests/captures/heads/hair01_cc0.zip $cast
node tests/encounters.mjs
```

Seçime göre ayrı bir çıktı üretmek için komutun sonuna `--out dosya.gz` ekle. Kaynak arşivleri ve ara çıktılar dağıtıma girmez. Oyuncu seçimi için 20 görünüm ve diğer kişiler için 166 yüz saklanır. Ortak örgü, UV, göz, kaş ve ifade verileri bir kere yazılır. Saç ve sakalın bazı parçalarını oyun kişinin saç derisine ve hareketli çene noktalarına göre çizer.

## Kontrol ve portreler

Yerel oyun sunucusu `http://127.0.0.1:5277/` adresinde çalışırken ayrı bir PowerShell oturumunda aşağıdaki komutları kullan. Tarayıcı testleri kendi Playwright profillerinde çalışır. Sistemdeki Chromium kurulumunu kullanmak için `CHROMIUM_PATH` ayarlanabilir.

```powershell
npm.cmd run browser -- --routes --faces --gpu --all
node tools/cast-book.mjs
npm.cmd run browser -- --routes --faces --gpu --book
Copy-Item -LiteralPath tests/captures/mahalle.png -Destination art/mahalle.png
Copy-Item -LiteralPath tests/captures/rehber.png -Destination art/rehber.png
npm.cmd run build
npm.cmd test
npm.cmd run browser -- --routes --residents --gpu
```

`--all` her portre tablosunun yanına aynı sıradaki kimlikleri içeren bir JSON dosyası da yazar. `node tools/cast-book.mjs` ön ve yan görüntülerin sırasını denetler. Ardından `tests/captures/Striker27-Karakterler.html` dosyasını hazırlar. Çevrimdışı galeride ad, yer, meslek veya takım arayabilir, oyuncuları kulübe göre süzebilir ve kişilerin hikâyelerini okuyabilirsin. `#201` gibi bir kimlik eki o kişinin sayfasını açar. Galeri kayıt dosyalarına erişmez.

`src/cast-list.js` içindeki kimlikler kayıt anahtarı olarak kullanılır. Bir yeni kişi için bu liste, oyuncu modelinin oluştuğu sahne, `tools/pack_heads.py`, `src/backgrounds.js` ve ilgili kasaba ya da lig hikâye dosyası birlikte güncellenir. Önceden kullanılan bir numarayı başka bir kişiye verirsen eski kayıtlardaki seçimler de ona taşınır.
