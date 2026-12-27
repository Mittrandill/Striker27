# Meridian Ligi maç anlatımı

## Gerçek maçın ritmi

2 Mart 2016'da Liverpool'un Manchester City'yi 3–0 yendiği karşılaşmayı inceledik. Pozisyon sırasını [Liverpool'un maç raporundan](https://www.liverpoolfc.com/news/first-team/209705-report-reds-bounce-back-with-emphatic-man-city-victory), üçüncü golü [kulübün pozisyon anlatımından](https://www.liverpoolfc.com/news/first-team/217204-no-7-manchester-city-march-2-2016) kontrol ettik. Süre ölçümü için [SoccerNet-Echoes](https://github.com/SoccerNet/sn-echoes) projesinin Whisper v3 ile İngilizce yayından çıkardığı zaman kodlarını kullandık.

| Döküm | Süre | Parça | Ortanca süre | En çok 3 kelime | En az 3 sn ara | En az 6 sn ara |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| [İlk yarı](https://github.com/SoccerNet/sn-echoes/blob/main/Dataset/whisper_v3/england_epl/2015-2016/2016-03-02%20-%2023-00%20Liverpool%203%20-%200%20Manchester%20City/1_asr.json) | 45 dk | 846 | 2,00 sn | 182 | 61 | 23 |
| [İkinci yarı](https://github.com/SoccerNet/sn-echoes/blob/main/Dataset/whisper_v3/england_epl/2015-2016/2016-03-02%20-%2023-00%20Liverpool%203%20-%200%20Manchester%20City/2_asr.json) | 45 dk | 893 | 2,00 sn | 181 | 58 | 22 |

Her dosyada zaman sıfırdan başlıyor ve 2.700 saniyede bitiyor. Ortanca süre otomatik bölümlerin süresidir. Bir cümle birkaç parçaya ayrılabilir. İki parça arasında yazı bulunmaması, o an tribün sesinin veya konuşmanın kesildiğini kanıtlamaz. Rakamlara bu yüzden tek bir yayın için ritim ipucu olarak bakıyoruz. Kaynak sesi ve metni oyuna eklemedik. Tüm Türkçe oyun replikleri özgün.

İki JSON dosyası elindeyse ölçümü `node tools/measure-commentary.mjs 1_asr.json 2_asr.json` komutuyla tekrarlayabilirsin.

## Sahada nasıl duyuluyor?

Oyunun doksan dakikası gerçek zamanlı maçtan çok daha kısa sürüyor. Replik süresini gerçek saniyelerle ölçüyoruz. Dakika ve skor ise simülasyondan geliyor. Bir dakikayı kaçırınca geriden gelen anonsu oynatmıyoruz.

- Pas trafiğinde kısa oyuncu isimleri kullanıyoruz. Kontrolü alan futbolcu belli olduktan sonra adı duyuluyor. Aynı soyadı paylaşan isimleri ilk adlarıyla ayırdık.
- Bir takım öne geçtiğinde önce golün heyecanı duyuluyor. Sonraki cümlede skor, geri dönüş veya vuruşun nasıl yapıldığı öne çıkabiliyor. Ev sahibi ve konuk takım maçın oynandığı sahaya göre belirleniyor.
- Top el değiştirdiğinde önceki hücuma ait tavsiye geçerliliğini kaybediyor. Şut ve kurtarışlar bu konuşmadan önce geliyor. Golde yorum sırası temizleniyor.
- Kalecinin topu tutması ile çelmesi, kaleye gitmeyen bir penaltı ile kurtarılan penaltı ayrı durumlardır. Kurallar, henüz gerçekleşmemiş bir vuruşa sonuç atfetmez.

## Kontrol

- `node tests/broadcast.mjs` futbolcu kimliklerini, skoru, duran topları, yönleri ve anons önceliğini sınar.
- `node tests/commentary-lab.mjs 12 150 --compare --report` sabit girişlerle on iki tam maçı oynatır. İkinci geçişte anlatım kapalıyken aynı şut, istatistik ve maç sonucunu arar. Sondan 250 milisaniyeden fazla kesilen kayıtları ayrıca sayar. Tablodaki konuşma yüzdesi ses zamanlaması üzerinden hesaplanır. Gerçek bir ses kaydındaki kelimelerin yüzdesi değildir.
- `node tests/browser.mjs --gpu --match-play` gerçek dosyaları tarayıcıda çözer. Tribünün ses düzeyini, bağımsız konuşma kanallarını ve duraklama davranışını ölçer.
- `node tests/creator-browser.mjs --gpu` kariyerden hızlı maça kadar görünümü ve isteğe bağlı altyazıyı kontrol eder.

Tarayıcı testleri için önce `npm run build` ve `npm start` ile yerel sürümü hazırla. `--gpu` seçeneğini kaldırarak yazılımla çizimi de kullanabilirsin.
