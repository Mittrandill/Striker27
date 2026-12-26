export const clubs=[
 ['Boğaziçi FK','BOĞ','#132c52','#bcfb3d',58,'İstanbul'],
 ['İzmir Yıldız','İZM','#cf223e','#ffffff',59,'İzmir'],
 ['Ankara Atlas','ATL','#f4f5fa','#23305c',60,'Ankara'],
 ['Akdeniz SK','AKD','#29adce','#fcffff',59,'Antalya'],
 ['Sarıova','SAR','#fec531','#132633',61,'Adana'],
 ['Kuzeyspor','KZY','#863798','#f6cce5',60,'Trabzon'],
 ['Bursa Çınar','BUR','#078958','#ffffff',62,'Bursa'],
 ['Galata 1907','GLT','#ec5225','#181728',63,'İstanbul']
]
export const roles=[
 ['Santrfor','ST',[65,69,54,62,60],'Ceza sahasında son dokunuşu sen yap.'],
 ['Sol kanat','SLK',[73,56,60,66,55],'Çizgide hızlan, içe kat et ve fırsat yarat.'],
 ['Oyun kurucu','MOO',[58,56,70,68,58],'İki hat arasına sız, kilit pası sen ver.']
]
export const skills=['Hız','Şut','Pas','Teknik','Dayanıklılık']
export const needs={food:'Tokluk',water:'Su',energy:'Enerji',mood:'Moral'}
export const food=[
 ['Musluk suyu',0,3,{water:38},'Evde, ücretsiz'],
 ['Muz ve yoğurt',55,10,{food:24,energy:7},'Hızlı ara öğün'],
 ['Sebzeli omlet',95,25,{food:46,energy:12,mood:3},'Taze kahvaltı'],
 ['Tavuklu pilav',165,35,{food:68,energy:18},'Doyurucu ana öğün'],
 ['Maden suyu',25,5,{water:52,energy:3},'Serin bir mola'],
 ['Simit ve çay',85,25,{food:32,water:20,mood:6},'Sahilde kahvaltı'],
 ['Köfte ve ayran',280,50,{food:76,water:35,mood:11},'Kafenin özel menüsü'],
 ['Çift espresso',80,15,{energy:22,water:-8,mood:4},'Kısa süreli enerji'],
 ['Limonata',65,15,{water:46,mood:7},'Ev yapımı'],
 ['Dalından elma',35,5,{food:16,water:8,energy:4},'Çınar Meydanı'],
 ['Peynirli açma',45,8,{food:25,energy:6,mood:3},'Köşe Fırını']
]
// Footprint in metres, price, interaction
export const catalog={
 sofa:['Modüler koltuk',2.6,1.04,2900,'rest'],
 tv:['Sinema ünitesi',2.05,.44,3200,'watch'],
 bed:['Çift kişilik yatak',2.14,2.52,4100,'sleep'],
 desk:['Çalışma masası',1.57,.9,1750,'study'],
 island:['Mutfak adası',2.12,.85,2700,'food'],
 fridge:['Buzdolabı',.84,.83,2200,'food'],
 kitchen:['Mutfak tezgâhı',2.62,.78,3200,'food'],
 plant:['Deve tabanı',.64,.66,430,'rest'],
 light:['Lambader',.44,.44,650,'light'],
 carpet:['Dokuma halı',3.68,2.42,870,''],
 table:['Orta sehpa',1.2,.6,790,'rest'],
 chair:['Berjer',.94,.94,1220,'rest'],
 weights:['Halter seti',1.59,.95,1850,'lift'],
 bike:['Kondisyon bisikleti',.82,1.62,2400,'bike'],
 book:['Kitaplık',1.44,.44,1660,'study'],
 console:['Oyun konsolu',.95,.48,2750,'games'],
 coffee:['Kahve köşesi',1.12,.53,1340,'brew'],
 case:['Kupa dolabı',1.34,.58,3200,'trophy'],
 ball:['İmzalı top',.5,.5,900,'touch'],
 cactus:['Kaktüs',.46,.46,270,'rest'],
 cot:['Demir somya',1.1,2.16,580,'sleep'],
 pantry:['Ocaklı eviye',2.22,.72,1150,'food']
}
export const colors=['#e5dfcc','#1a292b','#c77942','#78917d','#385271','#842e37','#c4ef4a']
export const furniture=[
 ['kitchen',-5.5,-4.35,0,1],['fridge',-3.68,-4.34,0,1],['island',-5.34,-2.45,0,0],
 ['sofa',-.6,.66,2,0],['tv',-.6,-2.54,0,1],['table',-.6,-.93,0,2],
 ['carpet',-.56,-.6,0,4],['plant',-2.05,-3.47,0,0],['light',1.18,.69,0,2],
 ['bed',5.28,-3.25,0,4],['desk',5.8,1.9,3,2],['chair',2.11,-1.15,3,2],['plant',6.52,-.89,0,1]
]
export const contacts=[
 ['Emir','Takım arkadaşı','Daha iyi pas uyumu','court',[
 ['Hocanın planı tamam da bir de bizim eski duvar pasını deneyelim mi?',['Sahilde çalışalım.',14,'pas','O zaman ben topu getiririm. Seken pasları denize kaçırmak yok.'],['Önce hocayla konuşalım.',5,'coach','Hocaya sen söyle. Ben anlatınca hemen tahtaya üç ok daha çiziyor.']],
 ['Dünkü idmanda herkesin önünde bana çıkıştın. Haberim olmadan koşu değiştirdin.',['Haklısın, konuşmalıydım.',16,'pas','Bir dahakine elimle işaret vereceğim. Görmezsen seslenirsin.'],['O boşluğu sen de görmeliydin.',-9,'star','O tarafta iki kişi vardı. Bir daha aynı koşuyu yan yana izleyelim.']],
 ['Kaptanlık oylamasında adını yazdım. Benden duyduğunu söyleme.',['Ben de seninkini yazdım.',12,'mood','Ciddi misin? İki oy da boşa gitti galiba!'],['İkimize birden iş düşüyor.',9,'coach','Sen sahada konuş, ben soyunma odasında. İş bölümü tamam.']]]],
 ['Defne','Çocukluk arkadaşın','Tribünde daha çok destek','cafe',[
 ['İlk kramponlarınla o yamuk kalenin önünde çektiğim fotoğrafı buldum. Paylaşayım mı?',['Paylaş, mahalleyi etiketle.',12,'star','Mahalle dedin de arka sıradaki çocukları tek tek bulmam lazım.'],['Bizde kalsın, bir baskı isterim.',17,'mood','Fotoğrafçının sokağındayım zaten. Sana bir tane de çerçeve seçerim.']],
 ['Sergimin açılışı yaklaşıyor. Afişte senin fotoğrafını kullanabilir miyim?',['Birlikte yeni bir kare çekelim.',15,'star','Bu kez ben de karedeyim. Zamanlayıcıyı kurmayı öğrendim.'],['Afiş senin hikâyen olsun.',7,'mood','O zaman şu duvarın üstünde oturduğumuz kareyi büyüteceğim.']],
 ['Bütün tribün seni izlerken sen kime bakıyorsun?',['Eskiden oturduğumuz sıraya.',14,'mood','Hâlâ oraya mı bakıyorsun? İlk maçta yine aynı koltuğu alacağım.'],['Bir sonraki boşluğa.',6,'star','Bir gün ben de senin gördüğün boşluğu yakalayacağım. Makine hep yarım saniye geç kalıyor.']]]],
 ['Malik','Takım kaptanı','Daha dayanıklı takım','locker',[
 ['İlk deplasmanda çantaları çaylaklar taşırmış. Ben bu geleneği bırakalım diyorum.',['Beraber taşıyalım.',15,'coach','Tamamdır. İlk çantayı ben aldım. Bakalım kim peşimizden gelecek.'],['Ben hallederim kaptan.',7,'fit','Tek başına olmaz. Ortadaki büyük çanta benim.']],
 ['Gençler duran top çalışmak istiyor. Bir saatimizi verir miyiz?',['Topları ben getiririm.',16,'pas','Ben de kalecileri ayarlarım. Barajın arkasında ilk kimin saklanacağı belli.'],['Bugün biraz dinlenmeliyim.',3,'rest','O zaman sen bize tribünden bak. Nereler boş kalıyor sonra anlatırsın.']],
 ['Sezon sonu gidip gitmeyeceğini soruyorlar.',['İmza atarsam ilk sen bilirsin.',12,'mood','Sözünü aldım. Gazeteden öğrenmek istemem.'],['Menajerim konuşsun.',-5,'star','Ben sana sordum. Neyse, hazır olduğunda kapım açık.']]]],
 ['Selim Hoca','Teknik direktör','İlk 11 için güven','locker',[
 ['Skor eşit. Kaleciyi karşına aldın. Emir sağında bomboş. Ne yaparsın?',['Topu Emir’e bırakırım.',14,'pas','Top ayağına gelmeden kararını verdiysen yetişemezler. Bir sonraki idmanda göster.'],['Kalecinin ayaklarına bakıp vururum.',7,'shot','Ağırlığını hangi ayağına vermiş, ona da bak. Vurduğun köşeyi sonra konuşuruz.']],
 ['Gazeteler oyundan alınmana kızdığını yazmış.',['Sahada kalmak istedim hocam.',12,'coach','İyi. Çıkınca suratını asmak yerine yanımda dur. Sahada ne gördüğünü anlat.'],['Basınla ben konuşurum.',-6,'star','Başlığı çoktan atmışlar. Yarın sabah önce seninle konuşacağız.']],
 ['İlk antrenmanın sonunda sahanın çizgilerini topladığını hatırlıyorum.',['Burayı evim gibi görüyorum.',14,'mood','O zaman anahtar sende. En son çıkan ışıkları kapatır.'],['Başarmak için ne gerekirse.',9,'fit','Öyleyse yarın ilk çizgiyi ben tozlayayım, sen ipi tut.']]]],
 ['Ece','Menajerin','Sözleşme primi','cafe',[
 ['Yerel bir marka ilk reklam teklifini gönderdi. Ücreti az ama seni çocuklarla buluşturacaklar.',['Çocuklarla maça varım.',15,'star','Markaya yazıyorum. Krampon getiremeyen çocuklara da ayakkabı ayırsınlar.'],['Biraz daha ücret isteyelim.',5,'money','İlk rakamı kabul etmedim. Dönüş yapınca sana haber veririm.']],
 ['Transfer döneminde telefonunu kapat. Seni bulmak isteyen bana gelsin.',['Sana güveniyorum.',15,'mood','Telefonu kapattıktan on dakika sonra beni arama yeter.'],['Her teklifi kendim duymalıyım.',3,'money','Sana ayrı bir dosya açıyorum. Ama rakamları gece yatarken okuma.']],
 ['İlk sponsor hâlâ formalarını saklıyormuş.',['Birini imzalayıp yollayayım.',14,'star','Arkasına bir de tarih at. İlk sahaya çıktığın günü yazalım.'],['Yeniden anlaşalım.',7,'money','Bu kez küçük yazıları da okuyoruz. İlk sözleşmeni hâlâ saklıyorum.']]]],
 ['Can','Kondisyoner','Salonda daha verimli antrenman','gym',[
 ['Sprintin iyi. Ama son on metrede omuzların düşüyor. Bugün neye bakalım?',['Koşu formumu düzeltelim.',12,'fit','Yarın ilk turu yandan izleyeceğim. Çeneni kaldırınca farkı sen de hissedersin.'],['Topla bitiriş yapalım.',8,'shot','Ben kaleye geçerim. Beni de biraz koştur bakalım.']],
 ['Bugün dinlenmek en az idman kadar değerli.',['Esneme ve toparlanma yapalım.',14,'rest','Minderi pencerenin yanına bıraktım. Orada biraz daha serin.'],['Bir set daha çıkartırım.',3,'fit','Peki. Sayıları ben tutacağım, yarım tekrarları saymam.']],
 ['Altyapıdaki çocuklara kendi programını anlatır mısın?',['İlk koşumu da anlatayım.',15,'star','Ayakkabının tekini kaybettiğin kısmı atlama. Çocuklar en çok oraya gülecek.'],['Birlikte örnek çalışma yapalım.',12,'fit','Sana bir düdük buldum. Bu kez ısınmayı sen yönet.']]]]
]
export function smooth(t,start,end){
 const x=Math.min(1,Math.max(0,(t-start)/(end-start)))
 return x*x*(3-2*x)
}
export const clamp=(v,a=0,b=100)=>Math.min(b,Math.max(a,v))
export const cash=n=>'₺'+Math.round(n).toLocaleString('tr-TR')
export const time=n=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(Math.floor(n)%60).padStart(2,'0')
