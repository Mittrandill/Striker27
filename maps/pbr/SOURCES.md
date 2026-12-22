# Yüzeyler ve çevre ışığı

Bu dizindeki dokular ve HDR çevre görüntüsü [Poly Haven](https://polyhaven.com/) tarafından [CC0](https://polyhaven.com/license) ile sunulmuştur. Oyun bu dosyaları yerel olarak yükler.

| Varlık | Çözünürlük | Kullanım |
| --- | --- | --- |
| [Concrete Pavement](https://polyhaven.com/a/concrete_pavement) | 2K | Kaldırım, su birikintileri |
| [Asphalt 02](https://polyhaven.com/a/asphalt_02) | 1K | Asfalt |
| [Wood Table 001](https://polyhaven.com/a/wood_table_001) | 1K | Ahşap mobilya |
| [Herringbone Parquet](https://polyhaven.com/a/herringbone_parquet) | 1K | Balıksırtı parke |
| [Aerial Grass Rock](https://polyhaven.com/a/aerial_grass_rock) | 2K | Kıyı yamaçları, kayalar ve çayırlar |
| [Concrete Wall 007](https://polyhaven.com/a/concrete_wall_007) | 1K | Beton basamaklar, yapı elemanları |
| [Metal Plate](https://polyhaven.com/a/metal_plate) | 1K | Metal, emaye ve cilalı yüzeyler |
| [Fabric Pattern 07](https://polyhaven.com/a/fabric_pattern_07) | 1K | Kumaş örgüsü |
| [Leather White](https://polyhaven.com/a/leather_white) | 1K | Deri ve yüzey kabartıları |
| [Bark Willow 02](https://polyhaven.com/a/bark_willow_02) | 1K | Ağaç kabuğu |
| [Venice Sunset](https://polyhaven.com/a/venice_sunset) | 1K | HDR çevre ışığı ve malzeme yansımaları |
| [Roof Tiles](https://polyhaven.com/a/roof_tiles) | 1K | Pişmiş toprak çatı kiremidi |
| [White Plaster 02](https://polyhaven.com/a/white_plaster_02) | 1K | İç ve dış cephe kireç sıvası |
| [Rock Wall 06](https://polyhaven.com/a/rock_wall_06) | 1K | Taş duvar ve bahçe sınırları |
| [White Planks Clean](https://polyhaven.com/a/white_planks_clean) | 1K | Boyalı ahşap kaplama |
| [Rounded Square Tiled Wall](https://polyhaven.com/a/rounded_square_tiled_wall) | 1K | Sırlı seramik ve mozaik |
| [Leafy Grass](https://polyhaven.com/a/leafy_grass) | 1K | Çim ve doğal bahçe zemini |
| [Sandstone Brick Wall 01](https://polyhaven.com/a/sandstone_brick_wall_01) | 1K | Tuğla dükkân cepheleri |
| [Painted Brick](https://polyhaven.com/a/painted_brick) | 1K | Boyalı tuğla ve iç bölmeler |
| [Exterior Wall Cladding](https://polyhaven.com/a/exterior_wall_cladding) | 1K | Dış kaplama ve tabela panoları |

`diff` renk, `nor_gl` OpenGL normal haritasıdır. `arm` dosyalarının kırmızı kanalında ortam gölgesi, yeşil kanalında pürüzlülük bulunur. `src/surfaces.js` bu haritaları ilgili yüzeylere uygular.

`detail_color.jpg` ve `detail_relief.jpg` sekiz yüzeyi 4096 × 2048 piksel boyutlu ortak doku sayfalarında saklar. Beyaz sıva, ahşap, beton, metal, deri, örgü, boyalı metal ve taş taramalarının renkleri ve yüzey ayrıntıları oyun için düzenlendi. İkinci sayfanın kırmızı ve yeşil kanalları normal vektörünün X ve Y bileşenlerini, mavi kanalı pürüzlülüğü taşır.

## Gökyüzü ve Ay

Gündüz, gün batımı ve kapalı hava için [Kloofendal 38d Partly Cloudy Pure Sky](https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky), [Qwantani Dusk 2 Pure Sky](https://polyhaven.com/a/qwantani_dusk_2_puresky) ve [Kloofendal Overcast Pure Sky](https://polyhaven.com/a/kloofendal_overcast_puresky) kullanıldı. Poly Haven’ın CC0 gökyüzü dokuları oyunun renk aralığına ve çözünürlüğüne dönüştürüldü. Kıyı, binalar, köprü ve tepeler oyun içi geometridir.

`maps/sky-moon.jpg` için [Solar System Scope · Moon](https://www.solarsystemscope.com/textures/) yüzey haritası kullanıldı. © Solar System Scope, [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Doku 1024 piksel genişliğe küçültüldü, yeniden sıkıştırıldı ve gökyüzü programında renklendirildi. Ayın aydınlık bölümü oyun içinde hesaplanır.
