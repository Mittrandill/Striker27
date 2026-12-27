# Maç sesleri

`spiker.mp3` içinde oyuna özel 382 Türkçe replik var. 316 repliği spiker Ian, 66 repliği yorumcu Nate söylüyor. Bu karakterler için ElevenLabs'teki Serhan ve Orçun Togan sesleri kullanıldı. Oyuncunun özel adı ses hizmetine gönderilmez. Futbolcunun adı için kayıt yoksa uygun olduğunda forma numarası kullanılır. Kayıtlar 24 kHz mono ve çevrimdışı çalışıyor. Aşağıdaki CC0 saha kayıtlarından ayrı tutuluyorlar.

`voices.json` metinleri, kaynak sesleri, üretim kimliklerini ve saniye cinsinden başlangıç ile bitiş zamanlarını içerir. Oyun `src/broadcast-cues.js` dosyasındaki zamanları okur. `src/broadcast-text.js` aynı kayıtların isteğe bağlı altyazılarını taşır. Beş kısa söyleyiş için var olan kayıtların doğal duraklarından yararlanılır. Bu bölümlerin zamanları `src/broadcast-play.js` içinde bulunur.

[Anlatımın ritmi ve maç incelemesi](../../tools/commentary.md) teknik kararları açıklar. `src/commentary.js` pozisyonu takip eder. `src/audio.js` konuşma, tribün ve saha seslerini dengeler. `tools/pack-commentary.mjs` yerel ham kayıt arşivinden yeni bir ses paketi hazırlamak içindir. Oynamak veya projeyi derlemek için ham kayıtlar gerekmez.

Tribün ve saha sesleri [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) kapsamındaki Freesound kayıtlarından kesildi. Kayıtların ses seviyesi ve frekans dengesi ayarlandı. Tribün sesleri stereo, sahadaki temaslar ise kameraya göre konumlandırılmak üzere mono olarak saklanıyor.

| Oyundaki dosya | Kaynak |
| --- | --- |
| `terrace.mp3` | [itmightgetloud · Millerntor tribünleri](https://freesound.org/people/itmightgetloud/sounds/829454/) ve [D.jones · Maç atmosferi](https://freesound.org/people/D.jones/sounds/528799/) |
| `supporters.mp3` | [Sandermotions · Seyirci konuşmaları](https://freesound.org/people/Sandermotions/sounds/494360/) |
| `pressure.mp3`, `away.mp3` | [itmightgetloud · Tribün heyecanı](https://freesound.org/people/itmightgetloud/sounds/829453/) |
| `roar.mp3` | [D.jones · Gol sevinci](https://freesound.org/people/D.jones/sounds/528799/) |
| `save.mp3`, `gasp.mp3`, `close.mp3` | [itmightgetloud · Kaçan pozisyonlar](https://freesound.org/people/itmightgetloud/sounds/829452/) |

`field.mp3` içinde her kayıt 720 ms yer kaplar. Sıralama `src/audio.js` içindeki `pitchMix` tablosuyla eşleşir.

| Sıra | Kaynak |
| --- | --- |
| 0–5, 10–12 | [YannSauvin · Vuruşlar ve sekmeler](https://freesound.org/people/YannSauvin/sounds/779095/) ve [musita182 · Topa vuruş](https://freesound.org/people/musita182/sounds/261267/) |
| 6–9, 15 | [amsaenz03 · Çimde top sürme](https://freesound.org/people/amsaenz03/sounds/788268/) |
| 13–14 | [trevornau22fv · Avuç içi teması](https://freesound.org/people/trevornau22fv/sounds/94647/) |
| 16 | [Luisa_Sanchez · Ağ](https://freesound.org/people/Luisa_Sanchez/sounds/813410/) |
| 17 | [dersinnsspace · Metal boru](https://freesound.org/people/dersinnsspace/sounds/426434/) ve [YannSauvin · Topa vuruş](https://freesound.org/people/YannSauvin/sounds/779095/) |
| 18 | [Musik-Fan · Düdük](https://freesound.org/people/Musik-Fan/sounds/631849/) |
