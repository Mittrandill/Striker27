import {btn,icon} from './ui.js'
import {family,nightAtFarm,helped,knowsRecipe} from './farm-life.js'
import {familyLine} from './farm-book.js'
import {farmStop,fullCase,stash} from './lemonade.js'
import {sunSeal} from './farm-touch.js'
import {afterGame,canInvite,banners,signIds} from './farm-tickets.js'

const reply=(question,label,action='family')=>btn('farm:'+action+':'+question,label+icon('next'),'reply')
const greetings=[
 'Üçümüz mü? Mateo’yu da ikna ederim. Isabel de evdeki eski çarşafı keser, sana bir pankart yapar.',
 'O gün ahırı erkenden kapatırım. Ön sıraya geçelim de Isabel’in boyadığı pankartı gör.',
 'Annemle babamı ben getiririm! Evde koca bir bez var. Söyle bakalım, üstüne ne yazayım?'
]
function backstory(c,i){
 switch(i){
  case 0:return knowsRecipe(c)?
   'İlk maça Mateo’yla bir sürahi götürdük. Dönüşte bir damlası kalmamıştı. Şimdi her oyuncuya bir şişe veriyorum. Pay ederken haksızlık olmasın.':
   'Babam maç çıkışı beni eski sahanın kapısında bekletirdi. Ben limonata satar, o boş şişeleri toplardı. Şu pres ondan kaldı.'
  case 1:return helped(c,'feedCows')?
   'Şu alnı beyaz olanı görüyor musun? Isabel ona Penaltı adını koydu. Otu ortaya koyunca hemen sağa sola bakar da ondan.':
   'Çocukken şu iki traktörün arasını kale yapardık. Top çamura saplanınca maç biterdi. Bugün de yağmurda oynamayı ondan severim.'
  default:return helped(c,'feedHens')?
   'Kaleci olmak isterdim. Yumurtaları iki elimle birden tutuyorum diye babam bana “Kaptan” diyor.':
   'Ödevden sonra bostanın yanında tek başıma duvara pas atarım. Duvarın güzel tarafı var. Topu ne kadar sert vurursan o kadar sert geri veriyor.'
 }
}

export function farmTalk(c,i,page){
 const night=nightAtFarm(c),ticket=c.farm?.ticket,visit=c.farm?.visit,stop=farmStop(c)
 const invite=canInvite(c),photo=c.farm?.portrait
 let text=familyLine(c,i),options=''
 if(page==='ask'&&invite){
  text=greetings[i]
  options=banners.map((v,j)=>reply(j,'“'+v+'”'+(c.farm?.letters?.[signIds[j]]?' · Çizildi':''),'invite')).join('')+reply('start','Önce takvime bakayım.')
 }else if(page==='story'||page==='game'&&visit||page==='work'){
  text=page==='story'?backstory(c,i):page==='game'?afterGame(visit,i):text
  options=reply('start','Bir şey daha soracağım.')
 }else{
  if(ticket)text=[
   '“'+banners[ticket.sign]+'” yazdık. Boyası kuruyunca katlayıp ütüleyeceğim. Kendi sahanda oynadığında bizi kale arkasında ara.',
   'Biletler cebimde. Biraz erken çıkıp otoparkta beklerim. İç sahadaki maçına üçümüz de geliyoruz.',
   '“'+banners[ticket.sign]+'” yazısının yanına bir de güneş çizdim. Numarana da yer ayırdım. İlk iç saha maçında ön sıradayız!'
  ][i]
  else if(visit&&!invite)text=afterGame(visit,i)
  if(invite)options+=reply('ask','Sizi maça davet etsem gelir misiniz?')
  if(visit&&text!==afterGame(visit,i))options+=reply('game','Geçen maçı nereden izlediniz?')
  if(ticket||visit)options+=reply('work',photo&&i===0?'Takım fotoğrafını gördünüz mü?':'Çiftlikte işler nasıl?')
  options+=reply('story',[knowsRecipe(c)?'Niye üç ayrı şişe?':'Bu pres nereden kaldı?',helped(c,'feedCows')?'İneklerin adı var mı?':'Sizin zamanınızda saha var mıydı?','Sen de futbol oynuyor musun?'][i])
 }
 const pin=fullCase(c)?stash(c)?{target:'car',name:'Araba'}:{target:'teamBreak',name:'Kulübe'}:stop
 const way=pin?btn('target:'+pin.target,icon('pin')+pin.name):''
 return '<section class="familyTalk"><header>'+sunSeal+'<div><small>Solis Çiftliği · '+(night?'Ev':'Avlu')+'</small>'+
  '<h2>'+family[i].name+'</h2></div>'+btn('close',icon('close'),'','Ayrıl')+'</header>'+
  '<p aria-live="polite">'+text+'</p><section>'+options+'</section><footer>'+
  btn('coast:farm',icon('book')+'Çiftlik defteri')+way+'</footer></section>'
}
