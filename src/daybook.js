import {btn,icon} from './ui.js'
import {farmHint} from './farm-book.js'
import {clubs,contacts,time,cash,clamp} from './data.js'
import {before,day,duration,opponent,away} from './career.js'
import {blocks,venues,lastStart,joinUntil,nextSession,nextBlock,sessions,status} from './training.js'
import {week,notesFor} from './diary.js'
import {shiftSize,cupTime} from './barista.js'
import {photoData,printAt} from './postcards.js'
import {letters,stamps} from './letters.js'
import {plantState,growth,packedMeal,bagName,count,recipes,missing,fishName,bagLimit} from './shore.js'
import {atHome,homeReady} from './cat-care.js'
import {sailTimes,fare} from './voyage.js'
import {kilnLine,studioAt} from './blue-book.js'
import {newReplies,promiseOf} from './evening-stories.js'
import {unreadCards} from './keepsakes.js'
import {pinnedOrder,samples,materials,displayMinutes} from './commissions.js'
import {lightingHours,meetingMinutes} from './evening.js'

const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const dateLabel=(c,n)=>day(c)===n?'Bugün':day(c)+1===n?'Yarın':'Gün '+(n+1)
const dateAt=(c,at)=>dateLabel(c,Math.floor(at/1440))+' '+time(at)
const nowAt=c=>Math.floor(c.date/1440)*1440
const sameDay=(c,at)=>day(c)===Math.floor(at/1440)
const hot=(c,s)=>s&&c.date<=lastStart(c,s)&&lastStart(c,s)-c.date<=90

export function dailyHint(c){
 const s=nextSession(c),meal=packedMeal(c)
 if(c.outing)return contacts[c.outing.i][0]+' ile planın var. Yolu görmek için defteri kapat.'
 if(before(c)<90)return away(c)?clubs[opponent(c)][0]+' deplasmanı için kulüp otoparkındaki takım otobüsüne bin.':'Azure Arena’da '+clubs[opponent(c)][0]+' maçı var. Oyuncu girişine geçme zamanı.'
 if(hot(c,s))return venues[s.venue]+' için yola çık. '+blocks[nextBlock(c,s)].name+' için önerilen saat '+time(lastStart(c,s))+'.'
 if(s&&c.date>lastStart(c,s))return 'Takım sahada. Saat '+time(joinUntil(c,s))+' olmadan idmana katılabilirsin.'
 if(c.water<22)return 'Önce su iç. '+(c.place==='home'?'Mutfakta bir bardak su var.':'Atlas Meydanı’nda çeşme var.')
 if(c.mavi?.studio&&studioAt(c)<=c.date)return 'Terra Studio’da fenerin soğudu. 20.00’den önce teslim alabilirsin.'
 if(unreadCards(c))return 'Evine kart geldi. Girişteki ipe asılı, kırmızı işaretli. T ile alıp E ile çevirebilirsin.'
 if(newReplies(c))return 'Mavi Saat’ten haber var. Arkadaşlarının bıraktığı notlara “Verdiğim sözler”den bakabilirsin.'
 const farm=farmHint(c)
 if(farm)return farm
 if(meal)return bagName(meal)+' hazır. Rıhtımdaki masada bir arkadaşınla paylaşabilirsin.'
 if(c.tabby&&homeReady(c)&&!c.tabby.visiting)return 'Mochi artık seni tanıyor. Akşamları uğraması için evine bir minder koyabilirsin.'
 if(plantState(c)==='ready'&&count(c,'herb')<bagLimit)return 'Fesleğen büyümüş. Pencere önünden bir tutam toplayıp yemeğe katabilirsin.'
 if(count(c,'fish'))return 'Bugünkü menüde '+fishName[c.shore.fish[0].kind].toLocaleLowerCase('tr-TR')+' var. '+
  (count(c,'lemon')?'Limon hazır. Ocağın başına geçebilirsin.':'Verde’ye uğrayıp bir limon al.')
 if(!missing(c,recipes[0]).length)return 'Evde menemenlik malzeme var. İki kişilik yapıp rıhtıma bir arkadaşını çağırabilirsin.'
 if(c.shore.best.some(n=>n))return 'Buzluk boşalmış. Oltanı alıp Carlo Marino’ya uğramaya ne dersin?'
 return 'Menemen için '+(count(c,'eggs')?'domates ve biber':count(c,'veg')?'yumurta':'yumurta, domates ve biber')+' lazım. Verde’yi haritada işaretleyebilirsin.'
}

export function dayButtons(active='journal'){
 return '<div class="dayButtons">'+[
  ['journal','home','Bugün'],['agenda','calendar','Ajanda'],['diary','book','Günlük']
 ].map(([k,mark,label])=>btn('coast:'+k,icon(mark)+label,k===active?'on':'')).join('')+'</div>'
}
function item(link,when,title,sub,style=''){
 const body='<time>'+when+'</time><span><b>'+title+'</b><small>'+sub+'</small></span>'
 return link?btn(link,body+icon('next'),'planRow '+style):'<div class="planRow '+style+'">'+body+'</div>'
}
export function dailyAgenda(c){
 const n=day(c),notes=[],practice=nextSession(c)
 if(c.training)for(const s of sessions(c)){
  if(!sameDay(c,s.open)&&s.key!==practice?.key)continue
  const state=status(c,s)
  const done=['excused','complete','missed'].includes(state)
  const tag=({excused:'Muaf',complete:'Yoklama tamam',missed:'Devamsızlık'})[state]
  const title=venues[s.venue]
  const id=nextBlock(c,s),start=lastStart(c,s)
  const date=sameDay(c,s.open)?time(s.open):dateLabel(c,Math.floor(s.open/1440))
  const sub=done?tag:blocks[id].name+' · '+(c.date>start?'Katılım '+time(joinUntil(c,s))+' öncesi':'Önerilen başlangıç '+time(start))
  const marker=done?date:date+'<br><i>'+time(sameDay(c,s.open)?s.close:s.open)+'</i>'
  notes.push([s.open,item(done?'trainingPlan':'routeTraining:'+id,marker,title,sub,done&&state==='complete'?'checked':state==='missed'||hot(c,s)?'hot':'')])
 }
 const match=clubs[opponent(c)][0]
 notes.push([c.next,item('coast:way:'+(away(c)?'teamBus':'stadium'),sameDay(c,c.next)?time(c.next):dateLabel(c,Math.floor(c.next/1440)),
  (away(c)?'Deplasman · ':'Azure Arena · ')+match,'Maç '+time(c.next)+' · '+(away(c)?'Kulüp otoparkı · Takım otobüsü':before(c)?duration(before(c))+' kaldı':'Oyuncu girişine git'),before(c)<90?'hot':'')])
 const close=nowAt(c)+1260,shift=c.kahve?.shift?.day===n?c.kahve.shift:null
 const count=shift?.served||0
 const done=count===shiftSize,closed=c.date+cupTime>close
 const info=done?'Tamamlandı · '+cash(shift.earned):closed?'Vardiya kapandı · Yarın 07:00':
  'Son sipariş '+time(close-cupTime)+(count?' · '+cash(shift.earned):' · İsteğe bağlı')
 notes.push([nowAt(c)+420,item('coast:way:cafe','07:00<br><i>21:00</i>','Café Mira · '+count+' / '+shiftSize,info,done?'checked':'')])
 const boat=sailTimes(c)
 const from=sameDay(c,boat.at)?time(boat.at):'Yarın'
 const infoBoat=boat.sky.thunder||boat.sky.index===6?'Fırtına nedeniyle sefer iptal':
  time(boat.at)+' – '+time(boat.arrive)+' · Kişi başı '+cash(fare)
 notes.push([boat.at,item('coast:way:ferry',from,'Bay 27 · Vapur turu',infoBoat)])
 const basil=plantState(c)
 if(basil==='growing'){
  const at=c.shore.plant.watered+growth
  notes.push([at,item('coast:plant',time(at),'Fesleğeni topla',dateAt(c,at)+' · Pencere önü')])
 }
 if(c.tabby.visiting)notes.push([nowAt(c)+1080,item('coast:cat','18:00<br><i>07:00</i>',
  'Mochi’nin ziyareti',atHome(c)?'Şu anda evinde':'Akşam eve uğrayacak')])
 if(c.mavi?.studio){
  const at=studioAt(c)
  notes.push([at,item('coast:way:kiln',at===c.date?'Şimdi':sameDay(c,at)?time(at):'Yarın','Terra Studio · Teslim',kilnLine(c))])
 }
 const order=pinnedOrder(c)
 if(order){
  const [start,end]=order.shop.hours
  const ready=samples(c,order).length>0
  const dayStart=nowAt(c)+(c.date%1440+displayMinutes>=end*60?1440:0)
  const at=dayStart+start*60
  const next=ready?'Çizimi teslim et · '+cash(order.price):
   c.mavi.studio?'Fenerini atölyeden al':materials(c,order).complete?'Fenerine çarkta biçim ver':'Kanoyla cam topla'
  notes.push([at,item('coast:order:'+order.id,(dayStart===nowAt(c)?time(at):'Yarın')+'<br><i>'+time(dayStart+end*60)+'</i>',
   order.shop.name+' · '+order.title,next)])
 }
 if(c.mavi?.lamps.length){
  const done=c.dates.illuminated===n,late=c.date%1440+meetingMinutes>lightingHours[1]
  const at=nowAt(c)+lightingHours[0]+(late&&!done?1440:0)
  notes.push([at,item('coast:blue',late&&!done?'Yarın':time(at),'Mavi Saat',done?'Fenerini yaktın':'Sahilde buluşma · '+time(at)+' – '+time(lightingHours[1]),done?'checked':'')])
 }
 const replies=newReplies(c),pending=contacts.filter((_,i)=>promiseOf(c,i)).length
 const cards=unreadCards(c)
 if(cards)notes.push([c.date,item('coast:post',icon('envelope'),'Gelen posta · '+cards+' yeni kart',c.place==='home'?'Girişteki kartlara bak':'Evini işaretle')])
 const unfinished=letters.filter((_,i)=>c.mail?.[i]&&c.mail[i].done==null).length
 return dayButtons('agenda')+notes.sort(([a],[b])=>a-b).map(n=>n[1]).join('')+
  (pending||replies?item('coast:promises',icon('envelope'),'Verdiğim sözler',pending+' söz · '+replies+' yeni not'):'')+
  item('letters',icon('envelope'),'Mahalle postası · '+stamps(c)+' / '+letters.length,
   unfinished?unfinished+' arkadaşın senden haber bekliyor.':'Kartpostal isteklerini gör.')+
  btn('trainingPlan',icon('calendar')+'Antrenman programı','inkLink')
}
export function journal(c,n){
 const now=day(c)
 const d=Number.isInteger(n)?clamp(n,Math.max(0,now-week+1),now):now
 const entries=notesFor(c,d)
 const tabs=Array.from({length:Math.min(now+1,week)},(_,i)=>{
  const at=now-Math.min(now,week-1)+i
  return btn('coast:diary:'+at,'<b>'+(at+1)+'</b>',at===d?'chosen':'','Gün '+(at+1))
 }).join('')
 return dayButtons('diary')+'<div class="weekdays"><strong>Gün</strong>'+tabs+'</div>'+
  (entries.length?entries.map(e=>{
   const print=e.photo?printAt(c,e.photo):null
   const label=print&&photoData(print.src)?'<img alt="" src="'+print.src+'">':icon(e.mark)
   const body='<time>'+time(e.at)+'</time>'+label+'<span><b>'+text(e.title)+'</b><small>'+text(e.detail)+'</small></span>'
   return print?btn('coast:frame:'+e.photo,body+icon('next'),'planRow entry'):'<div class="planRow entry">'+body+'</div>'
  }).join(''):'<p class="inkNote">Bu sayfa boş. Günün fotoğrafları, buluşmaları, işleri ve maçları burada birikir.</p>')+
  '<small class="weekHint">Son yedi gün · En yeni not en üstte</small>'
}
