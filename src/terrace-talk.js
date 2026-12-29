import {gateLabel,guestPass,gatesOpen} from './match-day.js'
import {byId} from './cast-list.js'

// The people who make the short trip from the station have a reason to
// be here even on a day when the stands are closed.
const voices={
 208:'Şu iki geçidi birbirine bağlayan yolu ezbere biliyorum. İlk kuryeliğimde yanlış kapıya sekiz kutu forma bırakmıştım.',
 209:'Harflerinde fırça izi kalan pankartları ben boyadım. Sonuncuyu Celia’yla gece üçte bitirdik.',
 210:'Arthur ikinci vagonda hâlâ benim pirinç düdüğümü taşır. Bu hatta ilk maça seyirciyi ben getirmiştim.',
 211:'Kai’ın davulunu şurada bile duyabilirsin. Geçen maç soyunma odasındaki kayıtta her vuruş çıkmış.',
 212:'Burası benim koşu rotamın sonu. Son geçide kadar hızlanıp armaya basınca saatimi durduruyorum.',
 213:'Dedemin maç kronometresini tamir ettim. İlk kez burada çalıştırmış, ben de ilk ölçümü burada yapayım dedim.',
 215:'Gençlere ödev verdim. Bir hücumu bitirirken topa hiç dokunmayan iki oyuncuyu izlesinler istiyorum.',
 216:'Sofia bu cephenin her saatini çekti. Ben de anonsların arasındaki uğultuyu kaydediyorum. Sergide ikisini yan yana koyacağız.',
 217:'Eskiden tren yolunun iki yanından gelenler ayrı kapılardan girerdi. O günlerden kalma iki maç defterini karşılaştırıyorum.',
 218:'Eski maç biletlerim için bir albüm diktim. Bugün Finn’e getirdim, ilk sayfada babasının kestiği bilet var.',
 219:'Geçitten gişeye kadar tek basamak çıkmadan geldim. Yarın Paul’le bir de bebek arabasıyla deneyeceğiz.',
 220:'Dün buradan çıkan yavru köpeğin sahibini bulduk. Boynundaki küçük atkıyı mağazadaki Celia tanıdı.',
 221:'Adres kısmında sadece “A1’in önünde davul çalan çocuğa” yazıyor. Kai’ı görürsen postacı seni arıyor der misin?',
 222:'Garın eski vagonundan iki koltuk çıktı. Maçları izlemeye gelenlerden o vagonun bir fotoğrafını arıyorum.',
 223:'Son maçtan sonra peronda kalanları saydık. Bir minibüs daha koyabilmek için buradaki çıkışı da ölçüyorum.',
 224:'Ders biter bitmez sahilden koşup geldim. Sörf grubunun ilk maçında hep beraber oturalım istiyorum.',
 232:'Denizden bakınca bu çatının ucuyla fener üst üste düşüyor. Haritama yeni bir işaret koyacağım.',
 233:'Şu saçakların altında bir kere alkışla. Ses iki kere dönüyor. Koroya burada prova yaptırmak istiyorum.',
 234:'Sahilde ilk yardım dersi verdiğimiz çocuklar tribün turuna gelecek. Karşılamaya erken geldim.',
 235:'Yeni kitabımda bir çocuk koca stadın içinde babasının atkısını arıyor. Şimdi ona bir geçit çizmem gerek.',
 236:'Eski teknemin boyasını armadaki renkle tutturmaya çalışıyorum. Gün ışığında bir ton açık duruyor, bak.',
 237:'Radyoda stadın sesini dinleteceğim. İnsanlar kapıdan geçerken ilk kimin adını söylüyor, onu merak ediyorum.',
 238:'Eski sinemanın gişesini hatırladım. İki kişilik bilet alınca camın altından üç tane verirdi Alba, birini saklayalım diye.',
 239:'Geçen dalışta kulübün eski bir rozetini buldum. Adrian Hoca tarihini biliyormuş. Ona götüreceğim.',
 321:'Sahanın ışığı batıdan güzel geliyor. Fotoğraf makinesini yanıma aldım.',
 324:'Seni tribünden seyretme fırsatım pek olmuyor. Bugün telefonumu kapattım.',
 568:'Gece nöbetinden sonra ilk kez buraya uğrayabildim. Servisten üç arkadaş bir sonraki izin günümüzü maça denk getirdik.',
 569:'Mutfakta herkesin bir maç uğuru var. Benimki şu perondan inip kulübün armasının solundan yürümek.',
 664:'Kai’la ilk kez maça gelenlere kısa bir nakarat yazdık. İki alkıştan sonra tribündeki herkes katılabilir.',
 665:'Eski formaların etiketini bile saklarım. Yeni serinin kolundaki çift çizgiyi gördün mü?',
 666:'Anya’yla forma sergisi için ilk formaların hikâyelerini topluyoruz. En çok da kardeşten kardeşe geçenler var.',
 667:'Bagetleri evde unutmuşum. Leo yedeklerini getirdi. Buradan bile duyarız diye beni geçide yolladı.',
 801:'Atölyede kapıyı kapatsam da tribünün sesi geliyor. Geçen maç bir kemanın gövdesini o ritimle zımparaladım.',
 802:'Son maçtan sonra takside çocuk boy bir forma kaldı. Kapı görevlisine bıraktım, belki sahibi dönmüştür.',
 803:'Yelken yarışındaki bayrakları anlatmak için çocukları buraya getireceğim. Önce yardımcı hakemi beraber izleyelim dedim.',
 806:'Şu çatıya bak. Önünde direk olmadığından üst tribünün en köşesinden bile çizgiyi görebilirsin.',
 807:'Maya’yla yeni sağlık ekibine yol gösteriyoruz. Ambulans girişinden ilk sıraya yürüyüşü bugün üç kere denedik.',
 809:'Geniş planda bütün stadı alabiliyoruz. Ben bu kez turnikeden ilk kez geçen birinin yüzünü çekmek istiyorum.'
}
export function greeting(c,o){
 const t=guestPass(c),open=gatesOpen(c)
 if(o.id===805){
  if(t)return byId.get(t.id).name+' adına ayırdığın koltuk hazır. '+gateLabel(t)+'.'
  return open?'A1’in ön sırasına hâlâ davetli alabiliyorum. Kimin adını yazayım?':
   'Baskı atölyesinden çıkınca gişeye yardım ediyorum. İstersen bir maç bileti basayım. Tribün turu için de buradan bilet alabilirsin.'
 }
 if(o.id===214)return c.outfit==='support'?'Forma tam olmuş. Armanın nakışı bozulmasın diye ters çevirip yıka.':
  'Armadaki ince çizgileri tek tek işledik. 27 numaralı formayı denemek ister misin?'
 const line=voices[o.id]||'Biraz soluklanıp arkadaşlarımı bekleyeceğim.'
 if(o.invited&&open&&t?.id===o.id)return 'Bilet geldi, sağ ol! '+gateLabel(t)+' benim. '+line
 return line
}
