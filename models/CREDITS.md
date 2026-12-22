# STRIKER 27 araç modelleri

Bu oyundaki araçlar bağımsız sanatçıların [Creative Commons Atıf 4.0 Uluslararası](https://creativecommons.org/licenses/by/4.0/) lisansıyla yayımladığı 3B modellerden uyarlanmıştır. Modelin adı özgün çalışmaya, sanatçının adı ise profiline bağlanır. Markalar sahiplerine aittir. Araçların oyunda görünmesi üreticilerin onayı veya sponsorluğu anlamına gelmez.

| Dosya | Özgün eser | Sanatçı |
| --- | --- | --- |
| fiat.glb | [Fiat 500](https://sketchfab.com/3d-models/fiat-500-4606659ff31142e3b8080f995514452f) | [Francesco Coldesina](https://sketchfab.com/topfrank2013) |
| m4.glb | [BMW M4 Competition M Package](https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b) | [𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™](https://sketchfab.com/TheRealSRT) |
| mini.glb | [Austin Mini - Mini Cooper - 1968](https://sketchfab.com/3d-models/austin-mini-mini-cooper-1968-34651008e7074c03ab3aa7e1795dbd00) | [Márcio Meireles](https://sketchfab.com/marciomeireles) |
| w212.glb | [Mercedes E Class W212](https://sketchfab.com/3d-models/mercedes-e-class-w212-119c5e10733142b197aa53b86f6aeb04) | [Peter_D](https://sketchfab.com/better_peter) |

BMW modeline [car-mod-saas arşivinden](https://github.com/lukaizj/car-mod-saas/blob/main/public/models/ATTRIBUTION.md), diğer üç modele [Objaverse](https://huggingface.co/datasets/allenai/objaverse) üzerinden erişildi. Kaynak, eser adı, lisans ve sanatçı bilgileri her GLB dosyasının içinde de bulunur.

## Oyuna uyarlama

Araçlar metre ölçeğine getirildi ve önleri +X yönüne çevrildi. Ağlar birleştirildi, tekerlekler kendi merkezleriyle ayrıldı ve yüzeyler sadeleştirildi. Dokular WebP biçimine dönüştürüldü. Gövde, kaplama, cam ve aydınlatma malzemeleri oyun için değiştirildi. Bazı kapalı iç parçalar çıkarıldı. Gövde rengi, plaka, tekerlek hareketi, taksi işareti ve damalı şerit gibi ayrıntılar oyun içinde uygulanır.

Sıkıştırılan modeller Three.js ile gelen [meshoptimizer](https://github.com/zeux/meshoptimizer) çözücüsünü kullanır. Lisans metni [MESHOPT-LICENSE](MESHOPT-LICENSE) dosyasındadır.

`lod/` altındaki dört GLB, yukarıdaki modellerin uzak mesafede çizim için ayrıca sadeleştirilmiş sürümleridir. Gövde ve tekerlekler tek bir statik modele alındı, üçgen ve malzeme sayısı azaltıldı. Özgün sanatçı bilgileri ve aynı CC BY 4.0 lisansı bu sürümler için de geçerlidir.
