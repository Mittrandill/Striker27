import {cash,contacts,time} from './data.js'
import {day,duration} from './career.js'
import {forecast,seasons} from './climate.js'
import {btn,icon} from './ui.js'
import {anglingMinutes,picnicMinutes,bagName,fishName,fishLimit,goods,bagLimit,count,recipes,recipeFor,missing,cookError,prepNames,plantState,growth,pickedToday,freshMood,inviteError,packedMeal,mealInHand} from './shore.js'
import {fishHabits,seaWarning} from './angling.js'
import {postcard,imprint,fishPrint} from './shore-art.js'
import {atHome,homeReady,fed,visitsNeeded} from './cat-care.js'
import {subjects,rollLimit,seriesSize,getRoll,caughtOnFilm,readyToPrint,printAt} from './postcards.js'
import {caption,printed,shotInfo} from './camera-ui.js'
import {letterIndex} from './letters.js'
import {blueLink,blueHelp,bluePage,promises,collection,lampCard,guide,duskPrint,orderBook,orderPage} from './blue-book.js'
import {dayButtons,dailyHint,dailyAgenda,journal} from './daybook.js'
import {farmLink,farmPrint,farmPage} from './farm-book.js'

const jump=(k,text,style='paperLink')=>btn('coast:'+k,text,style)
const way=(id,text)=>jump('way:'+id,icon('pin')+text,'inkLink')
const note=(title,body)=>'<h3>'+title+'</h3><p>'+body+'</p>'
const stamp=text=>'<small class="seaStamp">'+text+'</small>'
const tabs=[['journal','Bugün'],['pantry','Çanta'],['waters','Avlar'],['memories','Sofra'],['photos','Kareler']]
const countMemories=c=>Object.keys(c.shore.album).length
const pageHelp={
 ...blueHelp,
 farm:['Yamaç · 06.00 – 20.00','Güneş Çiftliği'],
 agenda:['İdman ve mahalle','Ajandam'],diary:['Son yedi gün','Günlüğüm'],
 photos:['Kıyı Kartpostalları','Fotoğraflarım'],series:['Defne’nin sergisi','Üç ayrı kare'],
 frame:['Fotoğraflarım','Baskı'],erase:['Fotoğraflarım','Silmek istiyor musun?'],
 cat:['Mahalle arkadaşım','Tarçın'],
 journal:['Mahalleden','Bugünkü planım'],pantry:['Mutfak','Malzemeler'],waters:['Rıhtım notları','Balık rehberi'],
 memories:['İki kişilik','Sofra albümü'],grocer:['Çınar Meydanı','Dalından'],recipes:['Ev mutfağı','Tariflerim'],
 bait:['Rıhtım','Saffet Reis'],supper:['Rıhtım','Kimi çağırayım?'],plant:['Pencere önü','Fesleğen'],
 meal:['Mutfak','Sefer tası'],print:['Sofra albümü','Hatıra']
}
function plantNote(c){
 const state=plantState(c)
 return state==='dry'?'Biraz su istiyor.':state==='ready'?'Yapraklar toplanabilir.':
  duration(c.shore.plant.watered+growth-c.date)+' sonra toplayabilirsin.'
}
function cover(c,blue,n,farm){
 const w=forecast(c)
 return '<section class="shoreCover">'+
  '<div class="shoreBrand">'+icon('pin')+' BEBEK　/　'+seasons[w.season].toLocaleUpperCase('tr-TR')+'</div>'+
  '<div class="shoreHeading">'+(farm?'Güneş <em>Ailesi</em>':blue?'Mavi <em>Saat</em>':'Kıyı <em>Defteri</em>')+'</div>'+
  '<div class="shoreVignette">'+(farm?farmPrint(c):blue?duskPrint(c,n):postcard(w))+'</div>'+
  '<div class="shoreStampRow"><b>Gün '+(day(c)+1)+'</b><span>'+time(c.date)+'　·　'+w.degrees+'°</span></div>'+
  '<div class="shoreName">'+w.label.split(' · ')[1]+'　 /　 '+cash(c.cash)+'</div>'+
  '</section>'
}
function today(c){
 const s=c.shore,meal=packedMeal(c)
 return dayButtons()+'<p class="inkNote">'+dailyHint(c)+'</p>'+
  farmLink(c)+blueLink(c)+
  (meal?jump('meal',imprint('tin')+'<span>'+bagName(meal)+'<small>Sefer tasını aç</small></span>'+icon('next')):'')+
  jump('recipes',imprint('pot')+'<span>Evde yemek pişir<small>'+s.recipes.filter(v=>v>=0).length+' / 3 tarif denendi</small></span>'+icon('next'))+
  jump('way:rod',fishPrint(0)+'<span>Saffet Reis’in oltası<small>'+(s.catches?s.catches+' balık tuttun':'Oltayı rıhtımdan ücretsiz al')+'</small></span>'+icon('pin'))+
  jump('plant',imprint('herb')+'<span>Pencere önü<small>'+plantNote(c)+'</small></span>'+icon('next'))+
  jump('cat',imprint('cat')+'<span>Tarçın<small>'+(atHome(c)?'Evinde':homeReady(c)&&!c.tabby.visiting?'Minderi hazırla':'Çınar Meydanı')+'</small></span>'+icon('next'))+
  jump('series',icon('shutter')+'<span>Kıyı Kartpostalları<small>'+(c.postcards.issued?'Limon Kitabevi · Sergi açıldı':'Defne için '+Math.min(seriesSize,caughtOnFilm(c).size)+' / '+seriesSize+' konu')+'</small></span>'+icon('next'))+
  (c.place==='home'?jump('closet',icon('shirt')+' Kıyafet değiştir','inkLink'):way('sports','Tribün Spor'))+
  way('grocer','Dalından’a git')
}
function catCard(c){
 const t=c.tabby,here=atHome(c)
 const line=t.visiting?'Akşam altıdan sabah yediye kadar minderde uyuyor. Gündüzleri Çınar Meydanı’nda.':
  homeReady(c)?'Artık yanına gelince seni tanıyor. Akşamları sana uğraması için evine bir minder koyabilirsin.':
  'Meydanda üç ayrı gün Tarçın’ı sev veya besle. Sana alışınca akşamları evine uğrayabilir.'
 return stamp(t.visits+' gün birlikte')+note(here?'Evde dinleniyor':'Çınar Meydanı’nda',line)+
  '<p>E ile sev, T ile mama ver. Çantanda '+count(c,'kibble')+' paket var. '+(fed(c)?'Bugün karnı tok.':'')+'</p>'+
  (!homeReady(c)?stamp(t.visits+' / '+visitsNeeded+' gün'):'')+
  (homeReady(c)&&!t.visiting?(c.place==='home'?jump('bed','Minderi yerleştir','inkButton'):way('home','Minder için eve git')):'')+
  (here&&c.place==='home'?jump('journal','Geri dön','inkLink'):way(here?'home':'cat','Tarçın’ı bul'))+
  way('grocer','Mama al')
}
function supplies(c,shopping){
 const s=c.shore
 return (shopping?'<p>07.00 – 20.00　·　'+cash(c.cash)+' bütçe</p>':
  packedMeal(c)?jump('meal',imprint('tin')+'<span>'+bagName(packedMeal(c))+'<small>Sefer tasını aç</small></span>'+icon('next')):'')+
 Object.entries(goods).map(([k,item])=>{
  if(shopping&&!item.price)return ''
  const pieces=count(c,k)
  const name=k==='fish'&&pieces?fishName[s.fish[0].kind]+' · '+s.fish[0].cm+' cm':item.name
  const link=shopping?'buy:'+k:k==='herb'?'plant':k==='fish'?'waters':'way:grocer'
  const limit=k==='fish'?fishLimit:bagLimit
  const icon=imprint(k),ready=shopping&&pieces<limit&&item.price<=c.cash
  return jump(link,icon+'<span>'+name+'<small>'+(shopping?'Çantada '+pieces+' / '+limit:
   pickedToday(c,k)?'Güneş Çiftliği · Bugün topladın':k==='fish'?'Saffet Reis’in oltası':k==='herb'?'Pencere önü':'Dalından · Çınar Meydanı')+'</small></span><b>'+
   (shopping?pieces>=limit?'Dolu':'+1　'+cash(item.price):pieces+' / '+limit)+'</b>',ready?'paperLink shopBuy':'paperLink')
 }).join('')+(shopping?jump('recipes','Tariflere bak','inkLink'):way('grocer','Manavı göster'))
}
function waters(c){
 const s=c.shore
 return '<p>'+s.catches+' balık　·　'+s.released+' tanesini bıraktın</p>'+
  fishName.map((n,i)=>'<div class="paperLink">'+fishPrint(i)+'<span>'+n+'<small>'+fishHabits[i]+'</small></span><b>'+(s.best[i]?s.best[i]+' cm':'—')+'</b></div>').join('')+
  way('rod','Oltaya git')
}
function cookBook(c,near){
 const {tin,stock}=c.shore
 return '<p>'+(tin?'Sefer tasın dolu. Önce yemeğini ye veya paylaş.':near.stove?'Tarif seç, ocağın başına geç.':'Evde ocağa yaklaş ve E ile mutfağı aç.')+'</p>'+
  (tin?jump('meal','Sefer tasını aç','inkLink'):'')+
  recipes.map((r,i)=>{
   const list=r.needs.map(k=>'<small class="'+(count(c,k)?'has':'lacks')+'">'+goods[k].name+'</small>').join('')
   const error=cookError(c,r)
   const why=missing(c,r)
   const state=near.stove&&!error?'Pişir':error?i===2&&c.shore.recipes[1]<1?'Kilitli':why.length?'Eksik':'Bak':'Tarif'
   return jump('recipe:'+i,imprint(i===0?'veg':i===1?'fish':'lemon')+'<span>'+r.name+' · '+r.minutes+' dk<span class="ingredients">'+list+'</span></span><b>'+state+'</b>')
  }).join('')+
  (stock.herb?'<p>'+stock.herb+' tutam fesleğenin var.</p>':'')+
  (near.stove?jump('quick','Hazır yiyecek ve içecekler','inkLink'):c.place==='home'?jump('pantry','Çantam','inkLink'):way('home','Eve git'))
}
function recipePage(c,i,near){
 const r=recipes[i],error=cookError(c,r),needs=missing(c,r)
 const best=c.shore.recipes[i]
 const fresh=r.needs.filter(k=>pickedToday(c,k))
 return stamp(r.minutes+' dk'+(best>=0?'　·　'+prepNames[best]:''))+
 '<p class="inkNote">'+r.note+'</p>'+
 (fresh.length?stamp('Bugünkü hasat · '+fresh.map(k=>goods[k].name).join(', ')+' · Moral +'+2*fresh.length):'')+
 r.needs.map(k=>'<div class="paperLink">'+imprint(k)+'<span>'+goods[k].name+'</span><b class="'+(count(c,k)?'has':'lacks')+'">'+(count(c,k)?count(c,k)+' var':'Eksik')+'</b></div>').join('')+
 (error?'<p>'+error+'</p>'+(c.shore.tin?jump('meal','Sefer tasını aç','inkLink'):needs.length?way(needs[0]==='fish'?'rod':'grocer',needs[0]==='fish'?'Olta yerini göster':'Manava git'):''):
 near.stove?jump('cook:'+i,'Ocağı yak　'+icon('arrow'),'inkButton')+
 (c.shore.stock.herb?jump('garnish:'+i,'Fesleğen ekleyip pişir','inkLink'):''):
 c.place==='home'?'<p>Ocağa yaklaş ve E ile mutfağı aç.</p>':way('home','Eve git'))+
 jump('recipes','Tüm tarifler','paperBack')
}
function fishingGuide(c,near){
 const s=c.shore
 const line=s.catches===0?'Kamış benim, ilk balık senin. Şamandıra bir oynar, iki oynar… Suyun altına girince asıl.':
  s.fish.length>=fishLimit?'Buzluğun dolmuş. Tuttuklarını bana satarsın ya da suya salarsın.':
   s.released>s.fish.length?'Açıkta bir sürü var, martılar oraya toplandı. Kısmetin bol olsun.':
    'Balığın derisini biraz kızart. Limonu en son sıkarsın. Hadi bakalım, rastgele!'
 const issue=seaWarning(c)
 return '<p class="inkNote">“'+line+'”</p>'+
  '<ol class="seaTips"><li>Basılı tut, renkli alanda bırak. Sürüye atarsan daha hızlı gelir.</li><li>Şamandıra batınca tekrar bas.</li><li>Basılı tutarak sar. Misina gerilince kısa süre bırak.</li></ol>'+
  (near.rod?(issue?'<p>'+issue+'</p>':jump('cast','Oltayı al　·　'+anglingMinutes+' dk','inkButton')):
   way('rod','Olta yerine geç'))+jump('waters','Balık rehberi','paperBack')
}
function plant(c,near){
 const state=plantState(c)
 return stamp('Pencere önü')+note('Bir tutam yeşillik',plantNote(c))+
  '<p class="inkNote">Pencerede biraz güneş, bir bardak su… Topladığın yaprakları ocakta istediğin tarife ekleyebilirsin.</p>'+
  '<div class="paperLink">'+imprint('herb')+'<span>Çantadaki fesleğen</span><b>'+count(c,'herb')+'</b></div>'+
  (near.plant&&state!=='growing'?jump('tend',(state==='dry'?'Sula':'Yaprak topla')+'　·　3 dk','inkButton'):
   c.place==='home'?'<p>Saksıyı kullanmak için pencereye yaklaş.</p>':way('home','Eve git'))
}
function supper(c){
 const meal=packedMeal(c)
 if(!meal)return note('Sofrayı hazırlayalım','Evde bir yemek pişir. Sefer tasını yanına alıp buraya dönünce bir arkadaşını davet edebilirsin.')+
  jump('recipes','Tarif seç','inkButton')+way('home','Eve git')
 return stamp(bagName(meal)+'　·　'+picnicMinutes+' dk')+
  contacts.map(([name,role],i)=>{
   const why=inviteError(c,i)
   return jump('invite:'+i,'<i class="face" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></i><span>'+name+'<small>'+(why||role)+'</small></span><b>'+c.bonds[i]+'</b>',why?'paperLink dim':'paperLink')
  }).join('')
}
function mealCard(c,near){
 const meal=packedMeal(c)
 if(!meal)return note('Sefer tası boş','Evde yemek yaptığında buraya koyabilirsin.')+jump('recipes','Tarifler','inkButton')
 const out=mealInHand(c)===meal
 return stamp(prepNames[meal.grade])+note(bagName(meal),meal.kind!=null?fishName[meal.kind]+' · '+recipeFor(meal).note:recipeFor(meal).note)+
 (freshMood(meal)?stamp(meal.fresh.map(k=>goods[k].name).join(', ')+' · Kendi hasadın · Moral +'+freshMood(meal)):'')+
 '<p>Yemeği rıhtımda bir arkadaşınla paylaşabilirsin. Kendin yemek için eline alıp F tuşuna bas.</p>'+
 (near.table?jump('supper','Sofrayı kur','inkButton'):way('supper','Rıhtımda paylaş'))+
 (out?(c.shore.tin?note('Sefer tasında',bagName(c.shore.tin)+' · Önce elindeki yemeği tüket veya paylaş.'):jump('pack','Sefer tasına geri koy','inkLink')):jump('take','Yemeği eline al','inkLink'))
}

function album(c,i){
 const s=c.shore
 if(i!=null&&s.album[i]){
  const entry=s.album[i],image=photo(entry.photo)
  return image+note(contacts[i][0]+' · Gün '+entry.day,'“'+entry.reply+'”')+
   jump('memories','Albüme dön','inkLink')
 }
 if(!countMemories(c))return note('İlk kareyi bekliyor','Rıhtım masasında bir arkadaşınla ilk kez yemek yediğinde fotoğrafınız burada ve evinin duvarında kalacak.')+
  (packedMeal(c)?jump('meal','Sefer tasını aç','inkButton'):jump('recipes','Yemek hazırla','inkButton'))+way('supper','Masayı göster')
 return '<p>'+countMemories(c)+' arkadaş　·　'+s.suppers+' sofra</p><div class="albumGrid">'+Object.entries(s.album).map(([j,m])=>jump('print:'+j,photo(m.photo)+'<span>'+contacts[j][0]+' · '+m.day+'. gün</span>','seaPhoto')).join('')+'</div>'
}
function photo(src){
 return /^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(src)?'<img class="shorePicture" alt="Rıhtımdaki soframız" src="'+src+'"/>':imprint('tin')
}

function gallery(c,near,series){
 const r=getRoll(c),caught=caughtOnFilm(c),enough=readyToPrint(c)
 const message=r.issued?'Sergi açıldı. İstersen kitabevine uğrayıp kapağı değiştirebilirsin.':
  enough?'Üç ayrı konuyu çektin. Limon Kitabevi’nde bir fotoğrafını kapak olarak seç.':
   '“Kasabayı senin gözünden görmek istiyorum. Listeden üç farklı konu çek. En sevdiğini vitrine asalım.”'
 const shots=series?r.photos.filter(p=>p.subject):r.photos
 const grid=shots.length?'<div class="albumGrid negatives">'+shots.map(p=>
  jump('frame:'+p.id,printed(p)+'<span>'+caption(p)+'</span>'+(p.id===r.cover?'<small>Vitrinde</small>':p.id===r.pin?'<small>Evinde</small>':''),'seaPhoto')).join('')+'</div>':''
 const camera=r.photos.length<rollLimit?jump('camera',icon('shutter')+'Kamerayı aç','inkButton'):
  '<p>Albüm dolu. Yeni bir kare için bir baskıyı seçip silebilirsin.</p>'
 if(!series)return stamp(r.photos.length+' / '+rollLimit+' baskı')+
  (shots.length?'':'<p>Kasabadan bir kare çek. Sevdiğin fotoğrafı evdeki ahşap çerçeveye asabilirsin.</p>')+
  camera+jump('series','Defne’nin sergisi　·　'+(r.issued?'Açıldı':Math.min(caught.size,seriesSize)+' / '+seriesSize),'inkLink')+grid
 const here=near.books&&near.open
 const action=near.books?(here?'':'<p>Kitabevi 08.00 – 22.00 arasında açık.</p>'):way('books','Limon Kitabevi’ne git')
 const list=Object.entries(subjects).map(([id,[title,hint,route]])=>{
  const done=caught.has(id),cat=id==='cat'&&atHome(c)
  const link=done?'frame:'+shots.find(p=>p.subject===id).id:cat&&c.place==='home'?'camera':'way:'+(cat?'home':route)
  return jump(link,'<span>'+title+'<small>'+(cat?'Evinde, minderine bak.':hint)+'</small></span>'+(done?'<b class="has">Çekildi</b>':icon('pin')))
 }).join('')
 return stamp(r.issued?'Sergi · '+r.issued+'. gün':Math.min(caught.size,seriesSize)+' / '+seriesSize+' farklı konu')+
  '<p class="inkNote">'+message+'</p>'+(enough?action+grid:camera)+list+
  (enough?camera:action)+jump('photos','Fotoğraflarım','paperBack')
}
function frame(c,near,n,erase){
 const r=getRoll(c),p=printAt(c,n)
 if(!p)return gallery(c,near,false)
 const photo=printed(p)+note(caption(p),shotInfo(p))
 if(erase)return photo+'<p>Bu baskı albümden'+(r.pin===p.id?' ve evindeki çerçeveden':'')+
  (r.cover===p.id?' ve vitrinden':'')+' kaldırılacak. Geri alınamaz.</p>'+
  jump('frame:'+n,'Vazgeç','inkButton')+jump('remove:'+n,'Fotoğrafı sil','inkLink')
 const show=r.cover===p.id?stamp('Limon Kitabevi’nin vitrininde'):
  p.subject&&readyToPrint(c)?near.books?near.open?jump('exhibit:'+n,'Vitrine as','inkButton'):
  '<p>Kitabevi 08.00 – 22.00 arasında açık.</p>':way('books','Sergi için kitabevine git'):''
 const i=letterIndex(p.subject)
 const send=i<0?'':btn('friend:'+i+':card',icon('envelope')+contacts[i][0]+(c.mail?.[i]?' · Kartpostalı gör':' · Kartpostal hazırla'),'inkLink')
 return photo+show+send+
  jump('pin:'+n,r.pin===p.id?'Çerçeveden çıkar':'Evime as',show?'inkLink':'inkButton')+
  jump('photos','Albüme dön','inkLink')+
  jump('erase:'+n,'Fotoğrafı sil','paperBack')
}

export function paper(c,near,k,n){
 const blue=Object.hasOwn(blueHelp,k)
 const routes={
  farm:()=>farmPage(c,n==='team'),
  shops:()=>orderBook(c),order:()=>orderPage(c,near,n),
  blue:()=>bluePage(c),promises:()=>promises(c),lamps:()=>collection(c,n),lamp:()=>lampCard(c,n),guide:()=>guide(c),
  agenda:()=>dailyAgenda(c),diary:()=>journal(c,+n),
  photos:()=>gallery(c,near,false),series:()=>gallery(c,near,true),
  frame:()=>frame(c,near,+n,false),erase:()=>frame(c,near,+n,true),
  journal:()=>today(c),cat:()=>catCard(c),pantry:()=>supplies(c,false),grocer:()=>supplies(c,true),
  plant:()=>plant(c,near),waters:()=>waters(c),bait:()=>fishingGuide(c,near),
  recipes:()=>cookBook(c,near),recipe:()=>recipePage(c,+n,near),
  memories:()=>album(c),print:()=>album(c,+n),supper:()=>supper(c),meal:()=>mealCard(c,near)
 }
 const [section,name]=k==='farm'&&n==='team'?['Yedek kulübesi · 07.00 – 21.00','Takım molası']:k==='recipe'?['Tariflerim',recipes[n].name]:pageHelp[k]
 const active=blue?'journal':({farm:'journal',agenda:'journal',diary:'journal',bait:'waters',grocer:'pantry',meal:'pantry',print:'memories',recipe:'pantry',recipes:'pantry',series:'photos',frame:'photos',erase:'photos'})[k]||k
 return '<article class="shoreBook" aria-label="Kıyı Defteri">'+cover(c,blue,n,k==='farm')+
 '<section class="shorePage"><nav>'+tabs.map(([id,name])=>jump(id,name,'paperTab'+(active===id?' marked':''))).join('')+btn('close',icon('close'),'shut','Kapat')+'</nav>'+
 '<div class="shoreBody"><div class="shoreKicker">'+section+'</div><h2>'+name+'</h2>'+routes[k]()+'</div></section></article>'
}
