import {btn,icon,row,title} from './ui.js'
import {printed,caption,shotInfo} from './camera-ui.js'
import {getRoll} from './postcards.js'
import {cash,clubs} from './data.js'
import {day} from './career.js'
import {forecast} from './climate.js'
import {chores,choreIds,workIssue,harvested,harvestLog,family,nightAtFarm} from './farm-life.js'
import {payRate,orderFor} from './solis-work.js'

const countDone=c=>choreIds.filter(id=>harvested(c,id)).length
const today=c=>c.envelope.work.day===day(c)?c.envelope.work.today:0
const line=c=>countDone(c)+' / 4 iş　·　+'+cash(today(c))
export function shiftControls(){
 return title('Solis Çiftliği','Kontroller')+
  [['Mesai defteri','Tab'],['Yürü / Koş','WASD / Shift'],['Kamera','← → / Sürükle'],['Bakış açısı','V'],
   ['Konuş / İşe başla','E'],['Hedef değiştir','A / D'],['Topla / Yem ver','E basılı tut'],
   ['İş sırasında fotoğraf','Boşluk'],['Duraklat / Geri','Esc']].map(pair=>row(...pair)).join('')+
  '<p>Odandaki yatağa yaklaş ve E’ye bas. Defterden de paydos edip sabaha kadar uyuyabilirsin.</p>'+
  btn('close','Geri','primary')
}
export function shiftStatus(c){
 const order=orderFor(c)
 const next=nightAtFarm(c)?'İşler sabah altıda başlar':countDone(c)===4?'Paydos · Yarın yeni işler var':
  harvested(c,order.id)?'Öncelikli iş tamam':chores[order.id].name+' · +€60 ek ücret'
 return btn('shift:book',icon('book')+'Mesai defteri　<kbd>Tab</kbd>','openObjectives')+
  '<div class="shiftStatus">'+line(c)+'<small>'+next+'</small></div>'
}
export function farmPrompt(c,spot){
 if(!spot)return ''
 const job=chores[spot.id]
 const label=job?job.name+' · '+(harvested(c,spot.id)?'Tamamlandı':job.aim):
  spot.id==='farmStand'?'Mesai defterini aç':spot.name
 return btn('interact','<kbd>E</kbd>'+label)
}
function welcomeLine(c,who){
 const w=c.envelope.work
 if(nightAtFarm(c))return [
  'Bugünlük bu kadar. Odanda dinlen, kahvaltıda yine buluşuruz.',
  'Ağılın kapısını kapattım. Yarın altı buçukta kahvaltıda görüşürüz.',
  'Kasaları sabah alacaklar. Ben de yatıyorum. İyi geceler.'
 ][who]
 if(countDone(c)===4)return [
  'Kasan dolu, hayvanlar tok. Bugünlük payın '+cash(today(c))+'. Git biraz dinlen.',
  'Tavuklar tünekte, inekler geviş getiriyor. İkimizin işini tek başına bitirdin bugün.',
  'Son kasaya da adını yazdım. Sabah kamyonu gelince bunları ilk ben yükleyeceğim.'
 ][who]
 const order=orderFor(c)
 if(!who){
  if(!w.jobs&&day(c)===w.since)return 'Haberleri duydum. Evin arka odası boş. Kalmak istersen her sabah altı buçukta burada buluşuruz. Yevmiyeni iş bitince alırsın.'
  return harvested(c,order.id)?'Sipariş yola çıktı. Yevmiyene €60 ekledim. Listede kalanlara bakabilirsin.':order.note
 }
 const {rain,snow}=forecast(c)
 const priority=order.id
 if(who===1){
  if(harvested(c,'feedCows'))return harvested(c,'feedHens')?
   'Yem işi bitti, traktöre bakacağım. Isabel’e bir el verirsen pazara erken çıkarız.':
   'Ot kokusu üstüne sinmiş. Kümese de bakabilir misin? Üç yemliğe de bir avuç yeter.'
  if(!harvested(c,'feedHens')&&priority==='feedHens')return 'Alba’nın siparişini yetiştirelim. Önce kümese git, inekleri sonra da besleriz.'
  if(snow)return 'Kar bastırınca samanı içeri aldım. Ahıra uğrarsan üç yemliğe de ot bırak.'
  if(rain)return 'Tarladan erken döndüm. Saman yağmurdan önce ahıra girdi. Otluğu doldurabilir misin?'
  return w.days?'Kırmızı traktörün oradaki çiti onaracağım. İnekleri sen doyurabilir misin?':
   'Burada kimse formanın numarasını sormaz. Kırmızı traktörün ilerisinde ahır var. Üç yemliği de doldur.'
 }
 if(harvested(c,'harvestVeg'))return harvested(c,'harvestLemon')?
  'Sebzeleri ve limonları tarttım. Babam tek başına kaldı, ağıllara da uğrar mısın?':
  'Domatesleri kasaya dizdim. Şimdi üç limon bulursak pazar arabası hazır.'
 if(!harvested(c,'harvestLemon')&&priority==='harvestLemon')return 'Mira’ya limon sözü verdik. Bahçe evin sağında. Üç tane toplarsan kasayı ben taşırım.'
 if(snow)return 'Soğuk iyice bastırdı. Bostandan iki domatesle bir biber getirsen bugünlük yeter.'
 if(rain)return 'Bostan çamur olmuş. Topladıklarını kasaya yatır, ben burada kurularım.'
 return harvested(c,'harvestLemon')?'Limonları aldım, teşekkürler. Bir kasa da domatesle biber hazırlayalım mı?':
  'Tezgâhtan sağa dönünce ilk sıra bizim. İki domatesle bir biber toplayabilir misin?'
}
export function shiftBoard(c,who=0){
 const w=c.envelope.work,priority=orderFor(c).id
 const jobs=[priority,...choreIds.filter(id=>id!==priority)].map(id=>{
  const job=chores[id],done=harvested(c,id),closed=workIssue(c,id),slots=harvestLog(c,id)
  const pay=cash(payRate(c,id))
  return '<button class="shiftJob" '+(closed?'disabled':'data-act="shift:go:'+id+'"')+'>'+
   '<span><b>'+job.name+(priority===id?'　<em>+€60</em>':'')+'</b><small>'+
   (done?'Teslim edildi':closed||job.aim+(slots.length?' · '+slots.length+'/3':''))+
   '</small></span><strong>'+pay+'</strong>'+(done?icon('check'):icon('next'))+'</button>'
 }).join('')
 return title('Solis Çiftliği　/　'+(day(c)-w.since+1)+'. gün','Mesai defteri')+
  '<div class="solisLetter"><b>'+family[who].name+'</b><p>'+welcomeLine(c,who)+'</p></div>'+
  '<div class="shiftHeader"><b>'+line(c)+'</b><span>06.00 – 20.00</span></div>'+
  '<div class="shiftList">'+jobs+'</div>'+row('Çiftlikte toplam',w.days+' gün · '+w.jobs+' iş · '+cash(w.total))+
  btn('shift:rest','Odana dön ve sabaha kadar uyu','primary')+
  (getRoll(c).photos.length?btn('shift:album:0',icon('photo')+'Fotoğraf albümü · '+getRoll(c).photos.length,'sub'):'')+
  btn('shift:record','Disiplin kararı ve kariyerin','link')
}
export function shiftAlbum(c,i,remove=false){
 const {photos}=getRoll(c)
 const p=photos[i]
 if(!p)return shiftBoard(c)
 const n=photos.length
 return title('Solis Çiftliği　/　'+(i+1)+' / '+n,remove?'Fotoğrafı sil?':'Fotoğraf albümü')+
  '<figure class="farmMemory">'+printed(p)+'<figcaption>'+caption(p)+'<small>'+shotInfo(p)+'</small></figcaption></figure>'+
  (remove?btn('shift:erase:'+p.id,'Bu fotoğrafı kalıcı olarak sil','sub')+btn('shift:album:'+i,'Vazgeç','primary'):
   (n>1?'<div class="shiftHeader">'+btn('shift:album:'+((i+n-1)%n),icon('back')+'Önceki','sub')+
    btn('shift:album:'+((i+1)%n),'Sonraki'+icon('arrow'),'sub')+'</div>':'')+
   btn('shift:book','Deftere dön','primary')+btn('shift:discard:'+i,'Fotoğrafı sil','link'))
}
export function decisionLetter(c){
 const last=c.envelope.history.at(-1)
 return title('Port Azure　/　Disiplin Kurulu','Ömür boyu men')+
  '<p>'+last.season+'. sezonun '+(last.round+1)+'. haftasında '+clubs[last.club][0]+
  ' formasıyla çıktığın maçta Silas Voss ile yaptığın anlaşma ortaya çıktı. '+cash(last.price)+
  ' tutarındaki ödemeye el kondu. Lisansın kalıcı olarak iptal edildi.</p>'+
  row('Son kulüp',clubs[c.club][0])+row('Maç / Gol / Asist',c.apps+' / '+c.goals+' / '+c.assists)+
  '<p>Lucia Solis sana çiftlikte kalacak bir oda ve iş verdi. Bu kayıtta artık yalnızca çiftlikte çalışabilirsin.</p>'+
  btn('shift:book','Mesai defterini aç','primary')
}
export function restCard(c){
 const remaining=4-countDone(c)
 const note=nightAtFarm(c)?'Şu anda çiftlikte mesai yok. ':remaining?
  remaining+' iş daha var. Uyursan bugünkü işler kapanır. ':'Bugünkü tüm işleri teslim ettin. '
 return title('Solis Çiftliği　/　'+cash(today(c))+' kazandın','Paydos')+
  '<p>'+note+'Sabah 06.30’da kahvaltıdan sonra avluya çıkacaksın.</p>'+
  btn('shift:tomorrow','Sabaha kadar uyu','primary')+btn('shift:book','Deftere dön','sub')
}
// Pick a free spot on the working side of a fence or a row. Work still
// needs three real contacts with the feeders, fruit or vegetables.
export function arriveForWork(w,id){
 if(!Object.hasOwn(chores,id)||workIssue(w.c,id))return false
 for(const spot of w.hot){
  if(spot.id!==id)continue
  for(const dz of [1.02,.54,.18,-.32,-.7,1.4])for(const dx of [0,.45,-.45,.81,-.81]){
   const x=spot.x+dx,z=spot.z+dz
   if(!w.can(x,z)||Math.hypot(dx,dz)>spot.r)continue
   Object.assign(w.c,{x,z,yaw:Math.atan2(-dx,dz)})
   return spot
  }
 }
 return false
}
