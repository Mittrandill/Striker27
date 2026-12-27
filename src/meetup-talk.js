import {byId} from './cast-list.js'

// The host is the first voice. Each line works as an opening and as
// a reply. For a pair with a second appointment the host changes.
const scenes={
 '320/321':[
  'Şu siyah beyaz kareye baksana. İlk seçmemiz. Kramponlarımı gördüğün anı yakalamış, arkada gülmekten iki büklümsün.',
  'Luca bu kareyi yıllarca saklamamı istedi. İki sol kramponla sahaya çıkan birinin o kadar iyi çalım atmasına hâlâ şaşırıyorum.'],
 '209/214':[
  'İlk perdede denizi maviye boyadım. Celia’nın paltosu da aynı mavi olunca sahnede bir çift ayakkabı dolaşmaya başladı.',
  'Mina’nın denizine dokunmasınlar. Paltonun içi sarı. Oyuncu rüzgârı arkasına alınca bir yelken gibi açılacak.'],
 '664/667':[
  'Kai’ye nakaratın ortasında bir nefeslik boşluk bırak dedim. O an bütün kale arkası tek başına duyulsun istiyorum.',
  'Davulu kesince herkes bana bakıyor. Bu kez sesin kesileceğini ön sıradakilere söyledim. Gerisi onlarda.'],
 '233/213':[
  'Piyanonun en ince notasına basınca bir tıkırtı geliyordu. Abim kapağı açmadan içeride ne olduğunu bildi.',
  'Mei küçükken de kalemlerini notaların arasına sıkıştırırdı. Bu sefer kısa bir kurşun kalem tam iki telin arasına düşmüş.'],
 '322/320':[
  'Görüntüyü tam Luca pası vermeden durdurdum. Bek başını çevirdiği anda arkasında bir koridor açılıyor. Gördün mü?',
  'Malik’in gösterdiği boşluğu sahada görmedim. İki adım geriye gelince hem topu hem çizgiyi görebiliyormuşum.'],
 '221/219':[
  'Şu zarfta hâlâ “mavi panjurlu ev” yazıyor. Ines’e kaç tane olduğunu saydırdım. Sokağın yarısı çıktı.',
  'Paul bütün kapıları ezbere biliyor. Yeni numaraları asarken ilk tabelayı onunla okuduk. Akşam da görünüyor mu diye bakacak.'],
 '237/211':[
  'Bu hafta radyoda maçı hiç görmeden anlatmayı deniyorum. Dante çocukken evinden duyduğu sesleri tek tek kaydetmiş.',
  'Noa’ya ilk önce turnikeleri dinlettim. Takım gol atınca tribünün bir anlığına nasıl sustuğunu da bulduk.'],
 '212/325':[
  'Son yokuşta hep sol omzumu kaldırıyormuşum. Diego beni videoda gösterene kadar hiç fark etmemiştim.',
  'Nina son turu konuşa konuşa koştu. İkimiz de yokuşun bittiğini fark etmedik. Şimdi o omuzlara bir bak.'],
 '323/239':[
  'Eski sahamızın numaralı tabelası suya uçmuştu. Rafael haritada bir yer gösterdi. Taşların arasında hâlâ duruyor olabilir.',
  'Adrian’ın tabelasını arayacağımız yeri bulduk. Önce liman arşivindeki fotoğrafa bakacağız. O zamanlar iskele daha kısaymış.'],
 '665/666':[
  'Lena ilk formamızı fotoğraflıyor. Dikişini içeriden de çeksin istiyorum. İkimizin baş harfleri orada.',
  'Ablam ön yüzü yıllarca çerçevede tuttu. Formayı ters çevirince çocukken attığımız o yamuk imzaları bulduk.'],
 '209/235':[
  'Andre benden bir sokak çizmemi istedi. Boyumu çocukların göz hizasına indirince vitrindeki bütün yüzler kayboldu.',
  'Mina’nın çizdiği sokağa bir de kedi ekledik. Sayfayı çevirince dükkânların içini kedinin gözünden göreceksin.'],
 '234/232':[
  'Babamla yüzmeyi öğrendiğim ilk şamandırayı Oscar’ın eski haritasında bulduk. Kıyıdan sandığımdan çok daha yakınmış.',
  'Jade’in gösterdiği şamandıranın yerini işaretledim. Yanında küçücük bir koy vardı. Burada tekne çekerdik.'],
 '321/216':[
  'Jules eski makinemin sesinden sergiye bir giriş hazırlamış. Şu üç tıkı duyunca annemin atölyesi geldi aklıma.',
  'Ablam deklanşörün sesini tanıdı. Bir de araya film sarma sesini koydum. Daha onu yakalayamadı.'],
 '325/215':[
  'Omar’ın küçükler ısınma turuna çıkmak istemiyordu. Çizgiyi geçmeden birbirlerine pas vermelerini isteyince kimse durmadı.',
  'Diego’ya kronometreyi bıraktırdık. Son oyunu çocuklar kurdu. Beni de kaleye geçirdiler.'],
 '236/232':[
  'Oscar haritada eski kayıkhanenin yerini buldu. Kapısındaki yıldızı dedemin teknesine kabartma olarak işlemek istiyorum.',
  'Nico’ya kayıkhanenin fotoğrafını getirdim. Yıldızın bir kolu kısa. Onu bile aynen bırakacakmış.'],
 '667/211':[
  'Dante davulu dinlemek için beni merdivenlere çıkardı. İki basamak aşağıda ses sanki bir davuldan daha geliyor.',
  'Kai’nin ikinci davulu duyduğunu söylediği yer çatının tam altı. Mikrofonu oradan aldım, şimdi ritim daha net.'],
 '320/325':[
  'Diego bugün topu çantasında tuttu. Önce gölge çizgisinde durup tek adımda yön değiştirmemi istedi. Sandığımdan zor çıktı.',
  'Luca dönüşte hızlanmak için bir adım fazla atıyordu. Son tekrarda bıraktığı ayak izine baksana, tam çizgide.'],
 '237/667':[
  'Kai’yi yayına çağırdım. Önce konuşmak istemedi. Masaya iki kez vurunca bütün stüdyo ona eşlik etti.',
  'Noa benden ilk ritmimi istedi. Şimdi radyo masasında tribün merdivenlerinin sesini arıyoruz.'],
 '212/223':[
  'Elena’ya çocukken dolmuşla yarıştığım yolu çizdim. Son duraktan sonra bir tur daha koştuğumu hiç söylememiştim.',
  'Nina’nın koştuğu durak o zamanlar virajın hemen arkasındaydı. Eski sefer kâğıdını bulup üstüne tur süresini yazdık.'],
 '233/216':[
  'Jules’un konserde çalacağı ilk parça çok sessiz başlıyor. En arka sıraya oturup ilk notayı oradan dinledim.',
  'Mei arka sıradan elini kaldırınca içim rahatladı. İlk notadan sonra bir nefes beklemeye karar verdim.'],
 '324/321':[
  'Kapak için önümde iki kare var. Birinde herkes kameraya bakıyor. Ötekinde bütün takım birine yol açmış. Ben onu seçtim.',
  'Eva’nın seçtiği kareyi ısınmada çektim. Çocuklardan biri sahaya top getirdiğinde herkesin yüzü aynı anda değişti.'],
 '323/322':[
  'Malik antrenmanın son on dakikasını gençlere bırakalım diyor. Saha tahtasını ona verdim. Bakalım kimi kaptan seçecek.',
  'Adrian hocadan son bölümü istedim. İlk kez bizimle çıkan çocuk oyunu kuracak. Bugün ben onu dinleyeceğim.'],
 '235/218':[
  'Kızım kitabı iki sayfa aynı anda görünsün diye yere bastırıyor. Walter’a sırtı kırılmadan açılır mı diye sordum.',
  'Andre’nin çizdiği ejderhanın burnu kitabın ortasında kayboluyordu. Sayfaları elle diktik. Şimdi burnu da görünüyor.'],
 '208/221':[
  'Paul’a ilk teslimatımda yanlış eve götürdüğüm kemanı anlattım. Adresi söyler söylemez kapının rengini bile bildi.',
  'Remy’nin zarfında eski sokak adı yazıyormuş. İki ismi de defterine geçirdik. Eski adreslerle daha çok karşılaşacak.'],
 '320/322':[
  'Malik çayın yanına bir kutu çıkardı. İçinde ilk kaptanlık bandı var. Bizim formadan bile eskiymiş.',
  'Luca bandın dikişini sordu. Annemin mavi gömleğinden kaldığını anlattım. Şimdi hatıra fotoğrafını çekmek istiyor.'],
 '321/235':[
  'Andre aynı ağacı çizerken ben de fotoğrafını çektim. Onun dallarının arasında bir sürü kuş var. Ben çekene kadar uçmuşlar.',
  'Sofia’nın fotoğrafını çizimimin üstüne koyduk. Dallar tam oturdu. Bir tek kuşlar bana kaldı.'],
 '324/325':[
  'Diego bana ablasının kafesinde tek elle nasıl tepsi taşıdığını gösteriyor. Kahvemi önce masaya bırakmasını rica ettim.',
  'Eva tepsiden tek fincan alınca ağırlık birden değişti. Clara eskiden bir damla bile dökmezdi. Ben hâlâ iki elle taşıyorum.'],
 '211/237':[
  'Noa’yla bu haftanın sesini seçiyoruz. Balıkçıların kasaları indirirken çıkardığı o ritmi dinlettim. Bak, vapur da tam üstüne geldi.',
  'Dante’nin kaydını yayının başına koyacağım. Bu kez semtin adını söylemeden dinleyenlerin nerede olduğumuzu bulmasını istiyorum.']
}

export function exchange(actor){
 const plan=actor?.agenda?.plan,m=plan?.breakAt
 if(!actor?.atStop||plan?.key!=='break'||m?.other==null||m.cancelled)return
 const host=actor.id===m.lead
 const key=host?actor.id+'/'+m.other:m.other+'/'+actor.id
 const lines=scenes[key]
 if(!lines)return
 const known=actor.lastMeeting
 const met=actor.peer?.id===m.other||known?.id===m.other&&known.day===plan.day
 const name=byId.get(m.other).name.split(' ')[0]
 return {id:m.other,name,title:m.reason,met,line:lines[host?0:1],reply:lines[host?1:0]}
}
