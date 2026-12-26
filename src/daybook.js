import {btn,icon} from './ui.js'
import {clubs,contacts,time,cash,clamp} from './data.js'
import {before,day,duration,opponent} from './career.js'
import {blocks,venues,lastStart,nextSession,nextBlock,sessions,status} from './training.js'
import {week,notesFor} from './diary.js'
import {shiftSize,cupTime} from './barista.js'
import {photoData,printAt} from './postcards.js'
import {letters,stamps} from './letters.js'
import {plantState,growth,packedMeal,bagName,count,recipes,missing,fishName,bagLimit} from './shore.js'
import {atHome,homeReady} from './cat-care.js'
import {sailTimes,fare} from './voyage.js'

const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const dateLabel=(c,n)=>day(c)===n?'Bugün':day(c)+1===n?'Yarın':'Gün '+(n+1)
const dateAt=(c,at)=>dateLabel(c,Math.floor(at/1440))+' '+time(at)
const nowAt=c=>Math.floor(c.date/1440)*1440
const sameDay=(c,at)=>day(c)===Math.floor(at/1440)
const hot=(c,s)=>s&&c.date<=lastStart(c,s)&&lastStart(c,s)-c.date<=90

export function dailyHint(c){
 const s=nextSession(c),meal=packedMeal(c)
 if(c.outing)return contacts[c.outing.i][0]+' ile planın var. Yolu görmek için defteri kapat.'
 if(before(c)<90)return 'Boğaz Arena’da '+clubs[opponent(c)][0]+' maçı var. Oyuncu girişine geçme zamanı.'
 if(hot(c,s))return venues[s.venue]+' için yola çık. '+blocks[nextBlock(c,s)].name+' en geç '+time(lastStart(c,s))+' saatinde başlamalı.'
 if(s&&c.date>lastStart(c,s))return 'Bugünkü idmanın kalan hareketlerine süre yetmiyor. Programı ajandadan kontrol et.'
 if(c.water<22)return 'Önce su iç. '+(c.place==='home'?'Mutfakta bir bardak su var.':'Çınar Meydanı’nda çeşme var.')
 if(meal)return bagName(meal)+' hazır. Rıhtımdaki masada bir arkadaşınla paylaşabilirsin.'
 if(c.tabby&&homeReady(c)&&!c.tabby.visiting)return 'Tarçın artık seni tanıyor. Akşamları uğraması için evine bir minder koyabilirsin.'
 if(plantState(c)==='ready'&&count(c,'herb')<bagLimit)return 'Fesleğen büyümüş. Pencere önünden bir tutam toplayıp yemeğe katabilirsin.'
 if(count(c,'fish'))return 'Bugünkü menüde '+fishName[c.shore.fish[0].kind].toLocaleLowerCase('tr-TR')+' var. '+
  (count(c,'lemon')?'Limon hazır. Ocağın başına geçebilirsin.':'Dalından’a uğrayıp bir limon al.')
 if(!missing(c,recipes[0]).length)return 'Evde menemenlik malzeme var. İki kişilik yapıp rıhtıma bir arkadaşını çağırabilirsin.'
 if(c.shore.best.some(n=>n))return 'Buzluk boşalmış. Oltanı alıp Saffet Reis’e uğramaya ne dersin?'
 return 'Menemen için '+(count(c,'eggs')?'domates ve biber':count(c,'veg')?'yumurta':'yumurta, domates ve biber')+' lazım. Dalından’ı haritada işaretleyebilirsin.'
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
  if(!sameDay(c,s.open)&&s.venue!==practice?.venue)continue
  const state=status(c,s)
  const done=['excused','complete','missed'].includes(state)
  const tag=({excused:'Muaf',complete:'Yoklama tamam',missed:'Devamsızlık'})[state]
  const title=venues[s.venue]
  const id=nextBlock(c,s),start=lastStart(c,s)
  const date=sameDay(c,s.open)?time(s.open):dateLabel(c,Math.floor(s.open/1440))
  const sub=done?tag:blocks[id].name+' · '+(c.date>start?'Süre yetmiyor':'Son başlangıç '+time(start))
  const marker=done?date:date+'<br><i>'+time(sameDay(c,s.open)?s.close:s.open)+'</i>'
  notes.push([s.open,item(done?'trainingPlan':'routeTraining:'+id,marker,title,sub,done&&state==='complete'?'checked':state==='missed'||hot(c,s)?'hot':'')])
 }
 const match=clubs[opponent(c)][0]
 notes.push([c.next,item('coast:way:stadium',sameDay(c,c.next)?time(c.next):dateLabel(c,Math.floor(c.next/1440)),
  'Boğaz Arena · '+match,'Maç '+time(c.next)+' · '+(before(c)?duration(before(c))+' kaldı':'Oyuncu girişine git'),before(c)<90?'hot':'')])
 const close=nowAt(c)+1260,shift=c.kahve?.shift?.day===n?c.kahve.shift:null
 const count=shift?.served||0
 const done=count===shiftSize,closed=c.date+cupTime>close
 const info=done?'Tamamlandı · '+cash(shift.earned):closed?'Vardiya kapandı · Yarın 07:00':
  'Son sipariş '+time(close-cupTime)+(count?' · '+cash(shift.earned):' · İsteğe bağlı')
 notes.push([nowAt(c)+420,item('coast:way:cafe','07:00<br><i>21:00</i>','Kıyı Kahve · '+count+' / '+shiftSize,info,done?'checked':'')])
 const boat=sailTimes(c)
 const from=sameDay(c,boat.at)?time(boat.at):'Yarın'
 const infoBoat=boat.sky.thunder||boat.sky.index===6?'Fırtına nedeniyle sefer iptal':
  time(boat.at)+' – '+time(boat.arrive)+' · Kişi başı '+cash(fare)
 notes.push([boat.at,item('coast:way:ferry',from,'Kıyı 27 · Vapur turu',infoBoat)])
 const basil=plantState(c)
 if(basil==='growing'){
  const at=c.shore.plant.watered+growth
  notes.push([at,item('coast:plant',time(at),'Fesleğeni topla',dateAt(c,at)+' · Pencere önü')])
 }
 if(c.tabby.visiting)notes.push([nowAt(c)+1080,item('coast:cat','18:00<br><i>07:00</i>',
  'Tarçın’ın ziyareti',atHome(c)?'Şu anda evinde':'Akşam eve uğrayacak')])
 const unfinished=letters.filter((_,i)=>c.mail?.[i]&&c.mail[i].done==null).length
 return dayButtons('agenda')+notes.sort(([a],[b])=>a-b).map(n=>n[1]).join('')+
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
