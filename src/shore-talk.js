// The first supper fixes a memory. The next one picks up the thread from
// that actual choice. Keep dialogue IDs independent of the scene and HUD.
const tr={
 luca:[
  'Hatırlıyor musun, maçtan sonra hep son vapura kalırdık. Birimiz daha o gemideyken öteki profesyonel olursa ne yapacaktık?',
  ['İlk primle mahalleye top alacaktık.','İyi ki söyledin. Çocuklar hâlâ bizim yamalı topla oynuyor.','Çocuklar yeni topu çatıya kaçırdı bile. Yine merdiven arıyoruz.','fans'],
  ['Kim önce çıkarsa öbürünü de yanına çekecekti.','O zaman borcumuz kalmadı. İkimiz de buradayız.','Bu sabah formaları yan yana görünce o vapur geldi aklıma.','bond']
 ],
 sofia:[
  'Şu vapurun arkasındaki izi görüyor musun? Annem her sabah bu masada onu çizerdi. Sence bu akşam ne çizelim?',
  ['Martıları. Hepsi ekmeğinin peşinde.','Tamam. Ama sahilde seni kovalayanı en öne çizeceğim.','Geçen seferki martı bugün de camımdaydı. Simit getirdin mi?','bond'],
  ['Kıyıdaki evleri. Manavın ışıkları da yansısın.','Atlas Meydanı’na asalım mı? Herkes kendi penceresini bulur.','Resimdeki evine bir saksı daha ekledim. Fark ettin mi?','fans']
 ],
 malik:[
  'Kaptan olduğum yıl ilk deplasmanda masanın başına oturttular. İnan, lokmalar boğazıma dizildi. Bizim yeniler yarın nereye otursun?',
  ['Yanıma. Hepsine ilk maçımı anlatırım.','Hani yanlış otobüse bindiğin mi? Güzel. Gerilecek vakitleri kalmaz.','Otobüsü bile bile karıştıran oldu. Meşhur etmişsin beni.','trust'],
  ['Kura çekelim. Senin yerin de dahil.','İşte şimdi rahat ettim. Beni cam kenarına yaz.','Kuradan bana kalecinin yanı çıktı. Adam bütün yolu uyudu.','bond']
 ],
 adrian:[
  'Herkes benden maçtan sonra neyi yanlış yaptığını duymak istiyor. Sen olsan soyunma odasının kapısına ilk ne yazarsın?',
  ['Bugün kimin işini kolaylaştırdın?','Yarın o soruyu sana soracağım. Cevabı sahada görmek isterim.','Bugün çocuklar birbirlerinin yeleğini topladı. İşe yaradı galiba.','trust'],
  ['Önce bir çay. Sonra konuşuruz.','Bak buna itirazım yok. Ama bardağımı ince belli isterim.','Malzemeci kapının yanına çay koydu. Hepimiz biraz daha sakin giriyoruz.','bond']
 ],
 eva:[
  'Bir röportaj istediler. Saha, stat, kupalar… Ben onlara başka bir yer söylemek istiyorum. Bizi nereye götürürdün?',
  ['Şu masaya. Carlo Marino da otursun.','Tek şartım var, balığı sen pişiriyorsun.','Carlo Marino sabah bana üç sayfa anı getirdi. Röportaj ona kaldı.','fans'],
  ['Terra Sokak’a. Ama kamerayı evde bıraksınlar.','Peki, bugün kimseye yerimizi söylemiyorum. Telefonumu da kapattım.','Bu sefer de telefonumu kapattım. Ne kadar sessizmiş burası.','bond']
 ],
 diego:[
  'İdmandan sonra herkes saatine bakıyor. Kaç kilometre, kaç adım… Sen bu hafta kendin için ne yaptın?',
  ['İlk kez acele etmeden yemek yaptım.','Belli. Şu tabağın dibini sıyırmama bak.','Bugün de yemek kokusunu sokağın başından aldım.','bond'],
  ['Sabah rıhtıma çıktım. İyi geldi.','Takımı da bir sabah getirelim. Kramponlar tesiste kalsın.','Rıhtımdaki yürüyüşten sonra hoca bile kahvaltıya kaldı.','trust']
 ],
 again:[
  'Bir bardak daha içer miyiz?','Bugün kaçırmayalım şu gün batımını.',
  'Biri yine çay kaşıklarını karıştırmış. Seninki hangisiydi?','Şu kaşığın sesi vapur düdüğünden daha tanıdık geliyor artık.'
 ],
 chats:[
  ['Az kalsın daveti duymayacaktım, vapur öyle bir öttü ki.','Bir dahaki sefere erken gelelim.','Anlaştık. Masayı ben tutarım.'],
  ['Bu masaya bir isim versek ne olurdu?','Deplasman dönüşü.','Peki, ilk maç dönüşü seni burada bekliyorum.'],
  ['Biraz daha oturalım mı? Çarşıyı toplamaya başladılar.','Aceleye ne gerek var, çay daha sıcak.','İşte bunu duymak istedim.']
 ]
}
const names=['luca','sofia','malik','adrian','eva','diego']
// The first bite can acknowledge the exact ingredients without
// replacing the guest's previous conversation or changing its choices.
export function freshBite(i,meal){
 const items=meal?.fresh
 if(!items?.length)return ''
 const tomato=items.includes('veg'),egg=items.includes('eggs')
 if(egg&&tomato)return [
  'Menemenin dibini bana bırak. Bugün o kadar koştuk, bir ekmek daha yerim.',
  'Annem de biberi dalından koparır, doğru tavaya atardı. Aynı koku.',
  'Şu sarıya bak. Yumurtayı da mı sen aldın kümesten?',
  'Bir dahaki kahvaltıda bunu takım için yapalım.',
  'Isabel’in yumurtalarını tanıdım. Biber de sizin bostandan galiba.',
  'Şuraya ekmek doğrasak kızmazsın, değil mi?'
 ][i]
 if(egg)return 'Sarısını dağıtmamışsın. Şöyle bir parça ekmek alayım.'
 if(tomato&&items.includes('lemon'))return 'Domatesin suyuna limonu da sıkmışsın. Ekmeği uzatsana.'
 if(tomato)return 'Biberin kokusu hâlâ üstünde. Sabah mı topladın?'
 return 'Şu limonun kabuğu bile kokuyor. Solislerin bahçesinden mi?'
}
export function dinnerLines(c,i){
 const first=tr[names[i]],memory=c.shore.album[i]
 if(!memory)return {
  line:first[0],
  choices:first.slice(1).map(([answer,reply,,effect],choice)=>({answer,reply,effect,choice}))
 }
 const [line,answer,reply]=tr.chats[(c.shore.suppers+i)%tr.chats.length]
 const at=(i+c.shore.suppers)%2*2
 return {
  line:memory.again?line:first[memory.choice+1][2],
  choices:[
   {answer:memory.again?answer:'Bunu unutmayacağım. Bir çay daha?',reply:memory.again?reply:'Olur. Bu defa benden.',choice:0},
   {answer:tr.again[at],reply:tr.again[at+1],choice:1}
  ]
 }
}
export function answerAtTable(c,i,n){
 const {line,choices}=dinnerLines(c,i)
 if(choices[n])return {line,...choices[n]}
}
