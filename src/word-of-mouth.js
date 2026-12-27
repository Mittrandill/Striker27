import {byId} from './cast-list.js'
import {jot} from './diary.js'

// These are the other participant's words, heard only after the original
// speaker has had a day to act on the player's answer. The linked person
// remains free to tell their own story.
const memories={
 200:['İstasyondaki açma','Alba daha treni görmeden açmayı bölmüştü. İki yarıyı da peçeteye sarana kadar kahveyi iki kere ısıttım.','Perona tezgâh açmayı sen önermişsin. İki kız kardeşin kol kola çalışmasını görseydin! Bana kırıntıları kaldı.'],
 201:['Vapur bileti','Iris biletin arkasındaki ikinci notu gösterdi. Bundan sonra kayıp eşyaları kaldırmadan önce kitap aralarına bakacağım.','Sis o kadar yoğundu ki iskeleyi bile görmüyorduk. Iris’in annesi o sabah babasına benim kalemimle adresini yazmış.'],
 206:['Menüdeki tatlı','Rosa kaymağı fazla bulmuş. Annemden servis ölçüsü isteyince “Misafirin yüzüne bak” dedi. Bir dahakine öyle yapacağım.','Çocukken erikleri koyduğum avuç büyüdü, hoşafın adı öylece kaldı. İlk siparişi Rosa verdi.'],
 207:['Dersin ilk içeceği','Limonatayı içince tezgâhın boyumuzu geçtiği zamanı hatırladım. Milo’nun tarifi hiç değişmemiş.','Nane ve şeftalinin yan yana iyi gideceğini ben de bilmiyordum. Milo artık karışımı o öğrencinin adıyla çağırıyor.'],
 219:['Yeni banklar','İki eski arkadaş denizi seyrederken yanlarına oturmaya kıyamadım. Bankın ölçüsünü ertesi sabah aldım.','Tavla masasının ölçüsünü plana ekledim. O iki bank hâlâ birbirine bakıyor.'],
 220:['Kuzunun kalbi','Stetoskopu her çocuğa sırayla verdik. Kuzudan sonra kendi kalplerini de dinlediler.','Kâğıt martıyı yazı masasının üstüne koyduk. Kanadına kurşun kalemle Tessa yazmışlar.'],
 224:['Kırık sörf tahtası','Zoe’nin öğrencileri iki parçayı yan yana getirip üstüne bir kıyı çizdiler. Bir daha o tahtaya kırık diyemem.','Tezgâha takınca eski tahtayı tanıyanlar oldu. Zoe’ye ayırdığım yarım limonatayı aynı bardağa koydum.'],
 231:['Kulpsuz fincan','Fincanın altındaki çizik hâlâ duruyor. Otobüsü kaçırmamak için bir sabah oraya anahtarımla saat çizmiştim.','Clara ilk kahveyi içen çocuğun yanına oturmuş. Ben ilk deplasmanıma çıkarken de öyle yapmıştı.'],
 243:['Eksik isim','Fotoğrafta yakayı görünce annemin dikişini hemen tanıdım. Bianca o ismi artık yanlış yazmaz.','Bir tribünün eski bir yüzü bu kadar yıl sonra tanıyacağı aklıma gelmezdi. Üç kardeşe de kopyasını gönderdik.'],
 255:['Bir parça tahta','Aurora’yı haritaya da ekledim. Carlo’nun tabelasını görenler artık iskelenin adını soruyor.','O el yazısını suya çıkmadan önce ben de okudum. Bir tekneye isim vermenin başka bir anlamı varmış.'],
 320:['Çantaların arasındaki kale','Topu değil seni çekmişler. Çocuklar görüntüyü yavaşlatınca sıçrayışını bütün takım izledi.','İkinciyi bilerek bıraktığımı Luca mı söyledi? Bir daha kaleye geçmemi isterlerse video hakemini de çağırsınlar.'],
 321:['Sofia’nın vitrini','İlk düşüşlerini anlatanların notları bir sayfaya sığmadı. Camekânın yanına bir defter koydum.','Annen için ayırdığımız baskının altına küçük bir boşluk bıraktım. Tarihi sen yazacakmışsın.'],
 322:['Uçtaki sandalye','Yemeğin sonunda masada iki kâğıt top vardı. Malik de yeni arkadaşımız da birer tane yapmış.','Yeni gelenle ilk rövanşı ben aldım. Kazandım demedim, sadece ilk sırayı kaptım.'],
 323:['Eski takımın buluşması','Kalecinin kendini forvete yazdığı tahtayı Adrian silmeye kıyamadı. Fotoğrafını çekip sakladık.','Eski fotoğraftaki çınarın altında bir daha toplandılar. Bu sefer kadraja koç da girdi.'],
 325:['Denge oyunu','Diego boş bardakları geri getirdiğinde gülmekten anlatamadı. Tepsiyi en yavaş olana bir hafta daha ödünç verdim.','İkişer kişi top taşımak Diego’nun aklına nasıl gelmiş diye merak ediyordum. Beni de bir sonraki oyuna yazdı.'],
 566:['Seyir defteri','Babamın beklediği saati küçük bir kâğıda yazdım. Yanında bir de o günün rüzgâr yönü var.','Annemin imzasını görünce bir an kendi yazım sandım. Elias o sayfayı benim için açık bırakmış.'],
 731:['Çitin öbür yanı','Gelen armutlardan birini Lucia’yla paylaştık. Ben de yarın sepetin içine incir bırakacağım.','O ağacı keselim demiş olabilirim. Gölgesinde oturunca insan fikrini değiştiriyor.'],
 733:['Çiftlik dersi','Socks dersin sonuna kadar uyudu. Çocukların seslerini bu kadar kısabildiğini hiç görmemiştim.','Kutudan çanta yapan çocuk bana da bir tane getirdi. İçi pamuk dolu, kapağında bir kuzu resmi var.'],
 810:['Okul geçidi','Koşarken yanından geçtiğim panonun çocukların önünü kapatacağını hiç düşünmemiştim. Talia’nın fotoğrafı her şeyi anlattı.','Yeni çizgileri sabah koşusunda ilk ben gördüm. Talia’ya haber verdim, o da gidip bir daha yağmurda bakmış.'],
 814:['İskeleyi bulmak','Duvara dalgaları ekleyince çocuklar bir de tekne çizmek istedi. Felipe fenerin ışığı kapanmasın diye yer gösterdi.','Numaraları tekneden birlikte okuduk. Felipe kıyıda bekliyordu, ben üç parmağımı kaldırınca güldü.'],
 816:['Çatı bahçesi','Asha ilk lavantayı dikince ellerinde kalan kokuyu tarif etti. İkinci kasa için de birkaç fide ayırdım.','Renkler karışmasın diye her mevsime ayrı bir küçük işaret koyduk. Asha şimdi çiçekleri sayıyor.']
}
export function otherSide(c,stories,source){
 const note=c.encounters?.[source],lines=memories[source]
 if(!lines||!note?.heard||![0,1].includes(note.choice)||!(note.on<Math.floor(c.date/1440)))return
 const id=stories[source][4],person=byId.get(id)
 return {id,source,who:person.name,from:byId.get(source).name,title:lines[0],line:lines[note.choice+1],
  heard:note.shared!=null,action:'askAbout:'+source}
}
export function hear(c,stories,source){
 const result=otherSide(c,stories,source)
 if(result&&!result.heard){
  c.encounters[source].shared=Math.floor(c.date)
  jot(c,'people',result.who+' · '+result.title,result.line)
 }
 return result
}
