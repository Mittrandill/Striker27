import {pendingDeal,farmOnly} from './black-envelope.js'
import {verdicts,checks} from './video-referee.js'
import {minuteLabel,clockText} from './match-time.js'
import {outfit,streetwear,wearing} from './wardrobe.js'
import {people,byId} from './cast-list.js'
import {headshot} from './portraits.js'
import {newsFor} from './encounters.js'
import {authorized} from './club-access.js'
import {afterGame} from './farm-tickets.js'
import {away} from './career.js'
import {postcard} from './shore-art.js'
import {groundPrint} from './ground-print.js'
import {venueName,guestPass,kickoff} from './match-day.js'
import {canopies,canopy} from './rain-kit.js'
import {sailTimes} from './voyage.js'
import {getRoll,rollLimit,photoData} from './postcards.js'
import {shotTotals} from './shots.js'
import {systems,selectedSystem,clubSystem,roleSlot,positionName,approaches,selectedApproach} from './formations.js'
import {beachPlan,beachState,firstName,latestRound} from './beach-plans.js'
import {keyNames,passTimes} from './match-input.js'
import {seasons,skies,forecast} from './climate.js'
import {clubs,roles,needs,skills,food,cash,time,colors,catalog,contacts} from './data.js'
import {chapters,stage} from './story.js'
import {hasMessage} from './letters.js'
import {newReplies} from './evening-stories.js'
import {unreadCards,framed} from './keepsakes.js'
import {drawPrint} from './street-print.js'
import {blocks,venues,nextSession,nextBlock,sessions,status as sessionStatus,gathering,meeting,strain,fine,trustCost,lastStart,joinUntil,remainingMinutes} from './training.js'
import {sorted,opponent,day,delta,starter,rating,ready,before,duration,meetTypes,skip} from './career.js'
const paths={
 envelope:'M2.5 5h19v14h-19z M3 6l9 7 9-7',
 gallery:'M4 17H2V3h16v2M6 8h16v13H6zM6 18l5-5 3 3 2-2 6 6M17.5 11h.1',
 route:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
 wallet:'M20 9V7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h15v-4M14 11h8v5h-8a2.5 2.5 0 0 1 0-5M15 13.5h.1',
 road:'M4 10l2-6h12l2 6M3 10h18v8H3zM5 19v2M19 19v2M7 14h1M16 14h1',
 skies:'M8 3v1M3 5l1 1M2 10h1m10-5-1 1M5 12a4 4 0 1 1 7-3M7 20a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 11 0 3.5 3.5 0 0 1 0 7Z',
 check:'M4 12l5 5L20 6',
 calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15l3 3 5-5',
 anchor:'M12 7a2.5 2.5 0 1 1-.01-5A2.5 2.5 0 0 1 12 7ZM12 7v14M7 10h10M2 14l3-2v5M22 14l-3-2v5M3 14q1 6 9 7 8-1 9-7',
 book:'M12 6C8 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-6-1-10 2v15',
 shirt:'M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0Z',
 bolt:'M13 2 3.5 14H11l-1 8 10-12h-8z',
 pad:'M8 6h8c4 0 5 4 6 11a2 2 0 0 1-3 2l-4-4H9l-4 4a2 2 0 0 1-3-2C3 10 4 6 8 6ZM6 11h4M8 9v4m7-1h.3m2-2h.3',
 gear:'M10 2h4l.6 2.4 2.3 1.3 2.4-.6 2 3.4-1.8 1.8v3.4l1.8 1.8-2 3.4-2.4-.6-2.3 1.3L14 22h-4l-.6-2.4-2.3-1.3-2.4.6-2-3.4 1.8-1.8v-3.4L2.7 8.5l2-3.4 2.4.6 2.3-1.3ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 next:'M8 4l8 8-8 8',play:'M6 3v18l15-9z',close:'M5 5l14 14M5 19 19 5',
 photo:'M3 6h4l2-3h6l2 3h4v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 camera:'M3 6h12v12H3zM15 10l6-4v12l-6-4',
 shutter:'M3 7h4l2-3h6l2 3h4v13H3z M8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M18 10h.25',
 prevClip:'M5 5v14M19 5 8 12l11 7z',nextClip:'M19 5v14M5 5l11 7-11 7z',
 again:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 sound:'M2 9v6h4l6 5V4L6 9ZM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M2 9v6h4l6 5V4L6 9ZM16 9l6 6M22 9l-6 6',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 cup:'M6 3h12v5a6 6 0 1 1-12 0zM12 14v7m-5 0h10M6 5H2q0 7 5 7M18 5h4q0 7-5 7',
 food:'M3 10c0-9 18-9 18 0zM3 17h18v1a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM2 13.5h20',
 water:'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z',
 mood:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 10v.5M16 10v.5M8 15q4 4 8 0',
 pin:'M12 22c-2-2-8-8-8-13a8 8 0 1 1 16 0c0 5-6 11-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 phone:'M8 2h8a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM11 18h2',
 people:'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 20a7 6 0 0 1 14 0M16 4a4 4 0 0 1 0 8m2 3q4 1 4 5',
 pause:'M8 4v16m8-16v16',up:'M4 16l8-8 8 8',down:'M4 8l8 8 8-8',
 home:'M2 11 12 2l10 9m-3-2v12h-5v-7h-4v7H5V9',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 12h.1'
}
export const icon=k=>'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
export const btn=(id,text,css='',title='')=>'<button class="'+css+'" data-act="'+id+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+text+'</button>'
export const back=(id='close')=>btn(id,icon('back')+'Geri','link')
export const title=(hint,name)=>'<div class="cap">'+hint+'</div><h2>'+name+'</h2>'
export const badge=id=>'<b class="badge" style="--club:'+clubs[id][2]+';--trim:'+clubs[id][3]+'">'+clubs[id][1]+'</b>'
const logo='<h1>STRIKER<span>27</span></h1>'
export const meter=(v,color='var(--lime)')=>'<div class="meter"><i style="width:'+v+'%;background:'+color+'"></i></div>'
export const row=(a,b)=>'<div class="line"><span>'+a+'</span><strong>'+b+'</strong></div>'
export const box=(id,a,b,extra='')=>btn(id,'<span>'+a+'<small>'+b+'</small></span>'+(extra||icon('next')),'row')
export const page=(content,prev='close',style='')=>'<article class="panel '+style+'">'+(prev?btn(prev,icon('close'),'x','Kapat'):'')+content+'</article>'
export const fixture=c=>'<div class="fixture"><div>'+badge(c.club)+clubs[c.club][0]+'</div><b>–</b><div>'+badge(opponent(c))+clubs[opponent(c)][0]+'</div></div>'
// Reuse the wall edition on the lock screen and on the way home.
// This thumbnail stays out of the photo roll and the save.
const thumbnails=new WeakMap()
function cover(c,w){
 const pinned=c.postcards?.photos?.find(p=>p?.id===c.postcards.pin)
 if(photoData(pinned?.src))return '<img src="'+pinned.src+'" alt="">'
 const card=framed(c)
 if(!card||typeof document==='undefined')return postcard(w)
 if(!thumbnails.has(card.sign)){
  const el=document.createElement('canvas')
  el.width=720;el.height=450
  const g=el.getContext('2d')
  g.scale(.75,.75)
  drawPrint(g,c,card)
  thumbnails.set(card.sign,el.toDataURL('image/jpeg',.9))
 }
 return '<img src="'+thumbnails.get(card.sign)+'" alt="'+card.sender+'">'
}
// Loading does not create a roll, mutate a legacy save or advance the clock.
export function arrival(c,coach=false){
 const home=c.place==='home',ground=c.place==='arena',w=forecast(c)
 const host=coach&&away(c)?opponent(c):c.club
 const stadium=coach?venueName(c):'Azure Arena'
 const art=ground?groundPrint(clubs[host],clubs[c.club],stadium,w.daylight<.34):cover(c,w)
 const game=home||farmOnly(c)?null:beachPlan(c)
 const beachSoon=game?.open&&game.start-c.date<121&&game.end>c.date
 const beachTip=beachSoon&&(game.repeat?firstName(game.ids[2*game.repeat.side])+' ile rövanşın var. ':
   firstName(game.ids[0])+' ve '+firstName(game.ids[2])+' bugün Aster Plajı’nda kaptan. ')+
   (c.date<game.start?'Başlama saati '+time(game.start)+'. ':'Son katılım saati '+time(game.end)+'. ')+
   'Tab ile maç panosuna bakabilirsin.'
 const s=c.training?.fixture===c.next?nextSession(c):null
 const match=before(c)<=90
 const imminent=s&&gathering(c)&&lastStart(c,s)-c.date<=100
 const title=ground?stadium:farmOnly(c)?'Solis Çiftliği':home?(c.starter?'Terra Sokak':'Evim'):'Aster'
 const tips=home?
  ['Tab ile Kıyı Defteri’ni aç. Ajandada idman ve maç saatlerini bulabilirsin.',
   'Yatmadan önce C ile alarm kur. Saatini sabah idmanına göre ayarlayabilirsin.',
   'Evdeki fesleğeni sula. Sekiz saat sonra yapraklarını toplayıp yemeğine katabilirsin.',
   'Askılığın önünde E ile üstünü değiştir. Kombinini yakından görmek için V’ye bas.',
   'Sahilde topladığın deniz camıyla garın yanındaki Terra Studio’da kendi fenerini yapabilirsin.']:
  ['M ile haritayı aç. Gitmek istediğin yeri seçtiğinde yol tarifi seni oraya götürür.',
   'Café Mira’da tezgâha geç. Siparişi doğru hazırlarsan müşterin bahşiş bırakabilir.',
   'Rıhtımda Carlo Marino’nun yanındaki oltayı al. Tuttuğun balığı akşam yemeği için ayırabilirsin.',
   'Telefonun kamerasıyla üç farklı konuyu fotoğrafla. Sofia’nın sergisi için Orbit Books’a uğra.',
   'Aster Plajı’nda kanoyla açıl. Gece küreklerin suya değerken yakamozu görebilirsin.']
 const tip=coach?clubs[host][0]+' – '+clubs[host===c.club?opponent(c):c.club][0]+' · Başlama saati '+time(c.next)+'. Takım otobüsü oyuncu girişine gidiyor.':ground?'Gişe solunda, forma mağazası sağında. M ile stat rehberini açabilir, Aster Garı’na dönüş peronunu bulabilirsin.':farmOnly(c)?'Tab ile mesai defterini aç. Ahırda, kümeste veya bahçede bir iş seç. Her sabah yeni bir sipariş gelir.':match?'Maç için kulüpte hazırlan ve otoparktaki takım otobüsüne bin.':
  imminent?venues[s.venue]+' · '+trainingTime(c,s):
  home&&unreadCards(c)?'Evine kart geldi. Girişte T ile alıp E ile arkasındaki notu okuyabilirsin.':
  !home&&w.rain?'H ile hava durumunu aç. Şemsiyenin rengini seçebilir, bir sonraki vapuru kontrol edebilirsin.':
  beachTip||tips[(day(c)+Math.floor(c.date/240)+(home?2:1))%tips.length]
 return '<section class="arrival" role="status"><div class="travelPrint">'+art+
   '<div>'+(coach?clubs[host][5]+'　/　'+(c.round+1)+'. hafta':'Port Azure　/　Gün '+(day(c)+1))+'<i>'+icon(ground?'cup':'anchor')+'</i></div></div>'+
   '<div class="arrivalNote"><div class="arrivalTime">'+weatherSeal(w)+'<span>'+time(c.date)+'　·　'+skies[w.index]+'　'+w.degrees+'°</span></div>'+
   '<strong>'+title+'</strong><p>'+tip+'</p><div class="progressWave"><i></i></div>'+
   '<small>'+(ground?'Stadyum':farmOnly(c)?'Çiftlik':home?'Evin':'Kasaba')+' yükleniyor…</small></div></section>'
}
export function menu(has,sound,epic=false,ending){
 const item=(key,ico,text)=>btn(key,icon(ico)+text+icon('next'),'menuItem')
 return '<div class="start">'+logo+'<div class="strap">Futbol Kariyeri</div><nav>'+(ending==='death'?item('lastPage','book','Son Sayfa'):has?item('resume','play',ending==='farm'?'Çiftliğe Dön':'Devam Et'):'')+item('new','shirt','Yeni Kariyer')+item('quick','bolt','Hızlı Maç')+item('controls','pad','Kontroller')+item('options','gear','Ayarlar')+'</nav></div>'+
 (epic?'':btn('edition','Klasik　·　Ana oyuna dön '+icon('next'),'classicBadge'))+
 '<div class="foot"><div><kbd>'+icon('up')+'</kbd><kbd>'+icon('down')+'</kbd> Gezin <kbd>Enter</kbd> Seç</div><div>'+btn('sound',icon(sound?'sound':'mute'),'circle','Ses')+btn('full',icon('full'),'circle','Tam ekran')+'</div></div>'
}
export function status(c){
 return Object.keys(needs).map(k=>'<div class="vital '+k+(c[k]<24?' low':'')+'" title="'+needs[k]+'">'+icon(k==='energy'?'bolt':k)+
  '<div><strong>'+Math.round(c[k])+'</strong>'+meter(Math.round(c[k]),'var(--level,var(--lime))')+'</div></div>').join('')
}
export function weatherSeal(w){
 const night=w.daylight<.28,sky=night?'#183648':w.rain||w.snow?'#477478':w.dusk>.38?'#dd9a70':'#81b6ad'
 const sun=night?'<path d="M25 7a12 12 0 0 0 12 15A13 13 0 1 1 25 7" fill="#ffecb2"/>':
  '<circle cx="29" cy="16" r="9" fill="'+(w.rain||w.snow?'#becac5':'#ffe5a2')+'"/>'
 const clouds=w.index?'<path d="M7 24q-2-7 5-7c-1-11 14-13 16-3q9-2 9 6t-7 6H9Z" fill="#fff6d8" opacity=".92"/>':''
 const shower=w.thunder?'<path fill="#ffda7a" d="M21 19h10l-6 9h5L16 41l4-10h-5z"/>':w.rain?'<path d="M12 28l-2 4m9-4-2 5m9-5-2 4m9-4-2 5" stroke="#bde8fc" stroke-width="2"/>':
  w.snow?'<g fill="white"><circle cx="11" cy="30" r="1.5"/><circle cx="18" cy="33" r="1.4"/><circle cx="25" cy="29" r="1.6"/><circle cx="31" cy="32" r="1.3"/></g>':
  w.index===2?'<path d="M8 29h29m-19 3h11" stroke="#fff2cb" stroke-width="1.4"/>':''
 return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="'+sky+'"/>'+sun+clouds+
  '<path fill="#1b4848" d="M0 32l6-6 3 4 2-10 2 11 10 3 15-6 5 2 6-7v25H0Z"/>'+
  '<path fill="#42928d" d="M0 35h48v13H0Z"/><path stroke="#f9d99c" stroke-width="1.4" stroke-linecap="round" d="M8 38h16m7 0h9m-24 4h15"/>'+shower+'</svg>'
}
export function hud(c){
 return '<header><div class="place glass">'+btn('map','','weatherSeal','Haritayı aç · M')+'<div><b id="where"></b><small id="date"></small><button id="conditions" data-act="weather" title="Hava durumu · H"></button></div></div><div class="right glass"><strong id="cash"></strong>'+btn('phone',icon('phone'),'','Telefon · Tab')+btn('pause',icon('pause'),'','Duraklat · Esc')+'</div></header>'+
 '<aside class="mission glass"></aside><div class="needs glass"></div><div id="prompt"></div><div id="bag"></div><div id="help" class="glass"></div>'+touch(false)
}
export function touch(match){
 const key=(k,n,label='')=>'<button data-key="'+k+'" aria-label="'+(label||k)+'">'+n+'</button>'
 return '<div id="touch"><div class="stick"><i></i></div><div class="actions">'+(match?key('KeyC','C','Kamera')+key('KeyE','Koru')+key('KeyV','Aşırt')+key('KeyZ','Alçak')+key('KeyL','Çalım')+key('KeyQ','Plase')+key('KeyO','Orta')+key('KeyU','Ara')+key('KeyJ','Pas')+key('Space','Şut'):key('KeyF','F')+key('Space','Fren','Fren')+key('KeyE','E'))+key('ShiftLeft',icon('bolt'),'Sprint')+'</div></div>'
}
export function directoryLink(c){
 const unread=people.filter(p=>newsFor(c,p.id)).length
 return btn('directory',icon('people')+'<strong>Rehber</strong><small>'+
  (unread?unread+' kişiden haber var':people.length+' kişi')+'</small><span>'+
  [201,320,255].map(headshot).join('')+'</span>'+icon('next'),'directoryLink')
}
function sandInvite(c){
 const event=beachPlan(c),state=beachState(c,event),last=latestRound(c)
 const title=event.repeat?'Kumda rövanş':'Kumda 2’ye 2'
 const info=state==='done'?(last.again?'Rövanş planlandı':'Maç sonucu · '+last.score.join(' – ')):
  state==='soon'||state==='now'?firstName(event.ids[0])+' · '+(state==='now'?'Sahaya gel':time(event.start)):
  state==='over'?'Günün maçları bitti':'Ertelendi'
 return btn('sand:board',icon('shirt')+'<span>'+title+'</span><small>'+info+'</small>'+icon('next'),'todayEvent sandInvite')
}
export function phone(c){
 const replies=newReplies(c)+unreadCards(c)
 const unread=contacts.filter((p,i)=>hasMessage(c,i)).length
 const roll=getRoll(c),w=forecast(c)
 const art=cover(c,w)
 const tile=(id,ico,name,help,count=0)=>btn(id,'<i>'+icon(ico)+(count?'<em>'+count+'</em>':'')+'</i><span>'+name+'</span>','launch',name+' · '+help)
 const app=[
  tile('coast:journal','book','Kıyı Defteri',replies?'Mavi Saat · '+replies+' yeni not':c.shore?.tin?'Sefer tası hazır':'Mavi Saat, mutfak, olta ve anılar',replies),
  tile('coast:camera','shutter','Kamera','Kasabayı fotoğrafla'),
  tile('map','route','Harita','Güzergâh belirle'),
  tile('social','envelope','Mesajlar',unread+' yeni konuşma',unread),
  tile('profile','shirt','Futbolcum',c.sp+' gelişim puanı',c.sp),
  tile('league','cup','Fikstür',c.season+'. sezon · '+(c.round+1)+'. hafta'),
  tile('story','book','Görevler',stage(c)===5?'Hikâye tamamlandı':chapters[stage(c)][0]),
  tile('log','wallet','Hesabım','Günlük ve finans'),
  tile('coast:photos','gallery','Fotoğraflar',roll.photos.length+' / '+rollLimit+' baskı'),
  tile('weather','skies','Hava',w.label),
  c.place==='street'?tile('vehicleMenu','road','Arabam','Bakım ve yol yardımı'):tile('decorate','home','Evim','Renkler, eşyalar ve depo'),
  tile('pov','target','Bakış','Birinci veya üçüncü kişi · V')
 ].join('')
 const statusLine=authorized(c)?'#'+c.num+' · Aktif':'Geçersiz'
 const coming=(away(c)?'Deplasman · ':'')+(before(c)?duration(before(c)):'Maç vakti')
 const open=c.training&&nextSession(c)
 const training=c.training?btn('trainingPlan',icon('calendar')+'<span><small>Antrenman programı</small>'+sessionLine(c)+'</span>'+icon('next'),
  'todayEvent'+(open&&open.close-c.date<120?' urgent':'')):''
 const outing=c.outing?btn('cancelwalk',icon('people')+'<span><small>'+contacts[c.outing.i][0]+' · '+meetTypes[c.outing.k][0]+'</small>Planı iptal et</span>'+icon('close'),'todayEvent'):''
 return '<article class="device" aria-label="Telefon">'+
  '<div class="phoneScreen"><div class="phonePhoto">'+art+'<div class="island"></div>'+
  '<b>'+time(c.date)+'</b><span>Gün '+(day(c)+1)+'　·　'+seasons[w.season]+'</span>'+
  '<div class="phoneWeather">'+w.degrees+'°　'+skies[w.index]+'</div>'+btn('close',icon('close'),'hangUp','Kapat · Tab')+'</div>'+
  '<div class="phoneBody"><div class="playerID">'+badge(c.club)+'<div><b>'+c.name+'</b>'+
  '<small>'+clubs[c.club][0]+' · '+roles[c.role][1]+' · '+rating(c)+' GEN</small></div><b>'+cash(c.cash)+'</b></div>'+
  '<div class="cardLine">AAC · Sporcu kartı <span>'+statusLine+'</span></div>'+
  '<div class="needs inline">'+status(c)+'</div>'+training+outing+sandInvite(c)+directoryLink(c)+
  '<div class="phoneApps">'+app+'</div>'+
  '<div class="nextRival">'+icon('cup')+clubs[opponent(c)][0]+'<span>'+coming+'</span></div>'+
  '</div></div></article>'
}
function trainingTime(c,s){
 const deadline=joinUntil(c,s)
 if(c.training.arrival?.session===s.key)return 'Kaydın alındı · '+time(deadline)+' öncesi devam et.'
 if(c.date>lastStart(c,s))return 'Saat '+time(deadline)+' olmadan katıl. Tahmini bitiş '+time(c.date+remainingMinutes(c,s))+'.'
 return 'Zamanında bitirmek için '+time(lastStart(c,s))+' itibarıyla hazır ol. Katılım '+time(s.close)+' saatine kadar açık.'
}
const when=(c,s)=>s.open<=c.date?(c.training.arrival?.session===s.key?'Devam · ':'Katılım · ')+time(joinUntil(c,s)):(Math.floor(s.open/1440)===day(c)?'Bugün':'Gün '+(Math.floor(s.open/1440)+1))+' · '+time(s.open)
export function sessionLine(c){
 const s=nextSession(c)
 if(!s)return c.training.deduction?'Devamsızlık · −'+cash(c.training.deduction):'Maça kadar serbest'
 return 'Takım · '+blocks[nextBlock(c,s)].name+' · '+when(c,s)
}
export function restWarning(c,minutes){
 const s=nextSession(c)
 const miss=c.date+minutes>=joinUntil(c,s)
 return title(venues[s.venue],miss?'İdmanı kaçıracaksın':'İdman geç bitebilir')+
  '<p>Etkinlik '+time(c.date+minutes)+' saatinde bitecek. Önerilen başlangıç '+time(lastStart(c,s))+'. Katılım '+time(joinUntil(c,s))+' saatine kadar açık.</p>'+
  (miss?'<p class="penalty">Hoca güveni −'+trustCost+'　·　Maç ücretinden −'+cash(fine(c))+'</p>':'')+
  btn('trainingPlan','Antrenman programını aç','primary')+btn('restAnyway','Yine de devam et','sub')
}
export function trainingPlan(c){
 const t=c.training,next=nextSession(c)
 let v=title(clubs[c.club][0]+'　/　Hafta '+(c.round+1),'Antrenman programı')
 v+='<div class="seasonAttendance"><span>Katılım <b>'+t.attended+'</b></span><span>Devamsızlık <b>'+t.absences+'</b></span><span>Kesinti <b>'+cash(t.deduction)+'</b></span></div>'
 v+=fitnessNote(c)
 for(const s of sessions(c)){
  const type=sessionStatus(c,s),live=type==='active'||type==='upcoming'
  const label={active:'Şimdi',upcoming:'Planlandı',missed:'Kaçırıldı',excused:'Muaf',complete:'Tamamlandı'}[type]
  v+='<section class="session '+type+'"><div><strong>'+venues[s.venue]+(s.key==='fitness'?' · Kondisyon':' · Top çalışması')+'</strong><b>'+label+'</b></div>'+
   '<small>Gün '+(1+Math.floor(s.open/1440))+'　'+time(s.open)+' – '+time(s.close)+'</small>'
  if(live)v+='<small>'+trainingTime(c,s)+'</small>'
  for(const id of s.ids){
   const {minutes,name,task}=blocks[id],done=t.done.includes(id)
   const r=t.report?.[id]
   const result=r?'✓ '+time(r.at)+' · '+(id==='stretch'?'4 hareket':id==='drill'?r.score+' gol':r.score+'/5'):'✓ Tamamlandı'
   v+=live&&!done?box('routeTraining:'+id,name+' · '+minutes+' dk',task+(wearing(c)==='kit'?' · Orta saha':' · Soyunma odası'),icon('pin')):
    '<div class="sessionItem"><span>'+name+'</span><b>'+(done?result:type==='excused'?'Muaf':'Eksik')+'</b></div>'
  }
  v+='</section>'
 }
 if(next&&next.open>c.date)v+=btn('camp','İdmana kadar dinlen · '+duration(next.open-c.date),'primary')
 v+='<p>Kulüp binasının arka odasında kendi dolabını E ile aç. Formanı giyip takımla çıkabilir ya da orta sahada Marco Hoca’ya katılabilirsin. İki çalışma peş peşe yapılır. Bireysel çalışma yoklamaya sayılmaz. Katılım hoca güvenini 2 puan artırır. Her eksik seans için güvenin '+trustCost+' puan düşer ve maç ücretinden %5 ('+cash(fine(c))+') kesilir.</p>'
 return v+back('phone')
}
export function riskBadge(c){
 const {reason,warning}=strain(c)
 return warning?'<div class="strain">'+reason+' · '+warning+'</div>':''
}
export function fitnessNote(c){
 const {reduced,incident,awake}=strain(c)
 const level=awake>=22?'Tükenmiş':awake>=16?'Uykusuz':awake>=12?'Uykun geliyor':'Dinlenmiş'
 const effect=incident?'İdman yarıda kalabilir.':reduced?'Daha az XP kazanırsın. Özelliklerin gelişmez.':''
 return '<div class="fitnessNote"><span>Enerji '+Math.floor(c.energy)+'　Tokluk '+Math.floor(c.food)+'　Su '+Math.floor(c.water)+'</span>'+
  '<span>Uyku · '+level+'</span>'+riskBadge(c)+(effect?'<small>'+effect+'</small>':'')+'</div>'
}
export function fieldMenu(c){
 const s=gathering(c),here=Math.hypot(c.x-meeting.x,c.z-meeting.z)<=5
 let v=title(clubs[c.club][0]+' · Kulüp sahası','Antrenman')+fitnessNote(c)
 if(s){
  const todo=s.ids.filter(k=>!c.training.done.includes(k))
  v+='<section class="session active"><div><strong>Marco Hoca</strong><b>Tahmini bitiş '+time(c.date+remainingMinutes(c,s))+'</b></div>'+
   '<small>'+todo.map(k=>blocks[k].name).join(' → ')+'</small>'+
   (here&&todo.length===1?btn('joinTeam',icon('people')+'Takımla devam et','primary'):
    btn('prepareTeam',icon('shirt')+(wearing(c)==='kit'?'Soyunma odasında toplan':'Formanı giy ve takıma katıl'),'primary')+
    (here?btn('joinTeam','Hızlı katıl','sub'):box('target:team','Orta sahaya git','Marco Hoca ve takım',icon('pin'))))+'</section>'
 }else v+=box('trainingPlan','Takım programı',sessionLine(c),icon('calendar'))
 return v+'<h3>Bireysel çalışma</h3><small>Takım yoklamasına sayılmaz.</small>'+
  ['drill','freeKick','slalom','rondo'].map(k=>box('individual:'+k,blocks[k].name+' · '+blocks[k].minutes+' dk',blocks[k].task)).join('')
}
export function teamRoom(c){
 const session=gathering(c),changed=wearing(c)==='kit',clothing=outfit(streetwear(c))
 return title(clubs[c.club][0]+'   /   '+c.num,'Soyunma odası')+
  '<p>'+(changed?'Formanı giydin. Dolabında '+clothing.name+' var.':'Forman ve kramponların hazır. Günlük kıyafetini burada bırakabilirsin.')+'</p>'+
  (session?'<section class="session active"><div><strong>Marco Serra</strong><b>'+time(c.date+remainingMinutes(c,session))+' bitiş</b></div>'+
   '<small>'+session.ids.filter(id=>!c.training.done.includes(id)).map(id=>blocks[id].name).join(' → ')+'</small>'+
   btn('prepareTeam',icon('people')+(changed?'Takımla sahaya çık':'Giyin ve idmana çık'),'primary')+'</section>':box('trainingPlan','Antrenman programı',sessionLine(c)))+
  box('clubLineup','Maç hazırlığı · '+clubs[opponent(c)][0],(away(c)?'Deplasman':'Azure Arena')+' · '+time(c.next)+' · Kadro ve taktik')+
  btn('changeKit',icon('shirt')+(changed?'Günlük kıyafetini giy':'Formanı giy'),'sub')+
  box('target:team','Orta sahaya git','Bireysel çalışma ve takım idmanı',icon('pin'))
}
export function staffDesk(c,id){
 if(id==='reception')return title('Kulüp danışması','Bianca')+
  '<p>'+(gathering(c)?'Marco Hoca ve takım orta sahada.':'Takımın bir sonraki buluşmasına programdan bakabilirsin.')+' Fizyoterapi yan odada, forma için en arkadaki soyunma odasına geç.</p>'+
  box('target:teamRoom','Soyunma odasına git','Kişisel dolabın · '+c.num,icon('shirt'))+
  box('trainingPlan','Antrenman programı',sessionLine(c))+box('clubLineup','Maç kadrosu',(away(c)?'Deplasman · ':'Azure Arena · ')+time(c.next))
 if(id==='kitman')return title('Malzemeci','Frank')+
  '<p>Forman hazır. İdmanda herkes takım renklerini giyiyor. İstersen şimdiden üstünü değiştirebilirsin.</p>'+
  box('teamRoom','Dolabımı aç','Kıyafet değişimi · İdman · Maç',icon('shirt'))+
  btn('clubKit',icon('shirt')+'Formayı giy','sub')+box('target:team','Sahaya git','Orta saha',icon('pin'))
 return title('Fizyoterapist','Maya')+fitnessNote(c)+
  '<p>Burada biraz dinlenip su içebilirsin. Açsan bir şeyler ye. Uykusuzsan evde uyuyup öyle gel.</p>'+
  (c.dates.physio===day(c)?'<p>Bugünkü toparlanma seansın bitti.</p>':btn('clubRest','Toparlan · 20 dk · Enerji +15 · Su +25','primary'))+
  box('target:home','Evine dön','Yol tarifi',icon('pin'))
}
export function workout(w,c){
 const bike=w.kind==='bike',touch=w.kind==='touch',definition=blocks[w.kind]
 const club=w.team
 if(w.kind==='study')return btn('close',icon('close'),'glass pause','Çalışmayı bırak')+
  '<section class="readPlay glass"><div class="cap">'+(w.issue?'Günün sorusu · €80':'Taktik çalışması')+'　<b id="setCount"></b></div>'+
  '<div class="setCue"><b></b><span></span></div><small>Turuncular savunmada. Açık pas yolunu seç.</small>'+
  '<div class="laneChoice">'+[1,2,3].map(i=>btn('passLane:'+(i-1),i+' · '+['Sol','Orta','Sağ'][i-1])).join('')+'</div></section>'
 const instruction=touch?'Topu kaldır. Top düşerken her defasında bir kez dokun.':bike?'Basılı tutarak hızlan, bırakarak yavaşla. Yeşil aralıkta kal.':
  w.stretch?'Esnemek için basılı tut. “Bırak” uyarısında başlangıç pozuna dön.':'Çömelmek için basılı tut. “Bırak” uyarısında doğrul.'
 return btn('close',icon('close'),'glass pause','Antrenmanı bırak')+
  '<section class="setGuide glass"><div class="cap">'+(club?'Takım idmanı':'Bireysel çalışma')+' · '+definition.minutes+' dk</div>'+
  riskBadge(c)+'<div class="setTitle"><strong>'+definition.name+'</strong><b id="setCount"></b></div>'+
  '<div class="setSteps">'+('<i></i>').repeat(w.goal)+'</div><small>'+instruction+'</small>'+
  '<div class="setCue"><b></b><span></span></div><div class="effort"><i></i><b></b></div>'+
  '<button data-key="Space"><kbd>Boşluk</kbd><span>'+(touch?'Dokun':w.button)+'</span></button></section>'
}
export function profile(c){
 return title(roles[c.role][0]+' · '+rating(c)+' GEN',c.name)+row('Seviye '+c.level,c.xp+' / 100 XP')+meter(c.xp)+row('Gelişim puanı',c.sp)+
 skills.map((k,i)=>'<div class="stat"><span>'+k+'</span>'+meter(c.stats[i])+'<b>'+c.stats[i]+'</b>'+btn('skill:'+i,'+','plus',k+' geliştir')+'</div>').join('')+
 row('Maç　/　Gol　/　Asist',c.apps+'　/　'+c.goals+'　/　'+c.assists)+row('Taraftar',c.fans.toLocaleString('tr-TR'))+
 row('Hoca güveni',Math.round(c.trust)+' / 100')+row('Hazırlık',ready(c)+'%')+row('Tahmini rol',starter(c)?'İlk 11':'Yedek')+
 btn('editPlayer',icon('shirt')+'Görünümü düzenle','primary')+back('phone')
}
export function standTicket(t){
 if(!t||!clubs[t.club]||!clubs[t.foe]||!byId.has(t.id))return ''
 return '<section class="standTicket">'+
 '<div><small>AZURE ARENA　 ·　 '+t.season+'. SEZON</small><b>'+clubs[t.club][1]+'　–　'+clubs[t.foe][1]+'</b>'+
 '<strong>'+byId.get(t.id).name+'</strong><small>'+kickoff(t.at)+'</small></div>'+
 '<div><small>BATI TRİBÜNÜ</small><b>'+t.gate+'</b><strong>'+t.row+'. sıra · '+t.seat+'. koltuk</strong><small>'+(t.score?'MAÇ SONUCU　'+t.score.join(' – '):'TEK GİRİŞ')+'</small></div></section>'
}
export function league(c){
 const pass=guestPass(c)
 return title('Meridian Ligi  /  '+c.season+'. sezon','Puan durumu')+'<table><thead><tr><th>Kulüp</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>P</th></tr></thead><tbody>'+
 sorted(c).map(r=>'<tr class="'+(r.id===c.club?'self':'')+'"><td>'+clubs[r.id][0]+'</td><td>'+[r.played,r.w,r.d,r.l,r.gf-r.ga,r.pts].join('</td><td>')+'</td></tr>').join('')+'</tbody></table>'+
 box('target:teamBus','Takım otobüsü','Maça git · Kulüp otoparkı')+box('target:stadium','Azure Arena','Gişe, tribün turu ve forma mağazası · Aster Garı')+
 (pass?standTicket(pass):c.arena?.last?.season===c.season?standTicket(c.arena.last):'')+
 '<h3>Fikstür</h3>'+Array.from({length:7},(_,i)=>{
 const prev=c.results.find(r=>r.round===i),match={club:c.club,round:i}
 const name=(i+1)+'. '+clubs[prev?.foe??opponent(match)][0]+' · '+(away(match)?'Deplasman':'İç saha')
 if(prev?.shots?.length)return btn('shots:'+i,'<span>'+name+
  '<small>Şut haritası</small></span><b>'+prev.score.join(' – ')+'</b>'+icon('next'),'row fixtureShots')
 return row(name,prev?prev.score.join(' – '):i===c.round?'Sıradaki':'–')
 }).join('')+back('phone')
}
export function menuFood(){
 const header=title('Ev','Mutfak')+box('coast:recipes','Ocakta pişir','Kendi malzemelerinle iki kişilik yemek hazırla',icon('book'))+
  '<p>Hazır yiyecek ve içecekleri F ile tüket.</p>'
 return header+food.slice(0,5).map(([n,p,m,d],i)=>box('buy:'+i,n+' · '+cash(p),delta(d)+' · '+m+' dk')).join('')
}
export function shop(featured){
 const items=Object.entries(catalog)
 const i=items.findIndex(([id])=>id===featured)
 if(i>0)items.unshift(...items.splice(i,1))
 return title('Form Home','Mobilyalar')+'<p>Satın aldığın eşya evdeki düzenleme ekranına teslim edilir.</p>'+items.map(([key,[n,w,d,p]])=>box('furn:'+key,n,w+' × '+d+' m',cash(p))).join('')
}
export function editor(c,sel){
 const row=c.home[sel]
 const types=Object.entries(catalog).filter(([k])=>c.bag.includes(k))
 return '<div class="edit glass">'+title('Renk ve yerleşim','Evim')+
 '<select id="item">'+c.home.map(([id],i)=>'<option value="'+i+'" '+(i===sel?'selected':'')+'>'+catalog[id][0]+'</option>').join('')+'</select>'+
 (row?'<div class="colors">'+colors.map((co,i)=>btn('paint:'+i,'<i style="background:'+co+'"></i>',i===row[4]?'chosen':'','Renk '+(i+1))).join('')+'</div><div class="arrows">'+btn('nudge:0',icon('back'))+btn('nudge:1',icon('up'))+btn('nudge:2',icon('down'))+btn('nudge:3',icon('arrow'))+'</div>'+
 '<div class="pair">'+btn('turn','Döndür','sub')+btn('remove','Kaldır','sub')+'</div>':'')+
 '<div class="pair">'+btn('wall','Duvar','sub')+btn('floor','Zemin','sub')+'</div>'+
 '<p>'+['Açık meşe parke','Koyu meşe parke','Sırlı seramik'][c.floor]+' · Kireç sıva</p>'+
 '<h3>Depo · '+c.bag.length+'</h3>'+(types.map(([k,[n]])=>btn('place:'+k,'+ '+n,'link')).join('')||'<p>Form Home, Flora Bloom ve Vector Sport’tan aldıkların burada görünür.</p>')+
 '<p>Eşyayı seç, zemine tıkla veya ok tuşlarıyla taşı. R ile döndür.</p>'+btn('done','Düzenlemeyi bitir','primary')+'</div>'
}
export function gamePlan(c){
 const index=selectedSystem(c),own=systems[index],away=systems[clubSystem(opponent(c))]
 const tabs=systems.map((s,i)=>'<button type="button" data-act="formation:'+i+'" aria-pressed="'+(index===i)+'">'+s.name+'</button>').join('')
 const dots=(system,side)=>system.spots.map(([x,z],i)=>{
  const you=!side&&i===roleSlot(c.role)
  const px=50+(side?1:-1)*(5.3+.82*z)
  return '<circle cx="'+px+'" cy="'+(23+(side?-1:1)*x*.75)+'" r="'+(you?1.86:1.39)+'" fill="'+(you?'var(--lime)':side?'#ff876f':'#67d8ff')+'"/>'
 }).join('')
 return '<div class="planHead"><b>Diziliş</b><span>'+clubs[opponent(c)][1]+'  ·  '+away.name+'</span></div>'+
  '<div class="planTabs" role="group" aria-label="Takım dizilişi">'+tabs+'</div>'+
  '<svg class="planField" viewBox="0 0 100 46" aria-label="Takımımız '+own.name+', rakip '+away.name+'" role="img">'+
  '<g stroke="#a9dcce75" stroke-width=".32" fill="none"><rect x="1" y="1" width="98" height="44"/>'+
  '<path d="M50 1v44M1 10h14v26H1M1 17h5v12H1M99 10H85v26h14M99 17h-5v12h5"/><circle cx="50" cy="23" r="7"/></g>'+
  '<g stroke="#06232b" stroke-width=".48">'+dots(own,0)+dots(away,1)+'</g></svg>'+
  '<div class="planHead"><b>'+own.title+'</b><span class="yourSlot">● '+positionName(own,roleSlot(c.role))+'</span></div><small>'+own.hint+'</small>'
}
export function approach(c){
 const index=selectedApproach(c)
 return '<div class="planHead"><b>Oyun planı</b></div><div class="planTabs" role="group" aria-label="Oyun planı">'+
  approaches.map((a,i)=>'<button data-act="approach:'+i+'" aria-pressed="'+(index===i)+'">'+a.name+'</button>').join('')+
  '</div><small>'+approaches[index].hint+'</small>'
}
export function pitchKeys(layout=0,k=keyNames(layout),compact=false){
 const tabs=['WASD','Ok tuşları'].map((name,i)=>'<button data-act="layout:'+i+'" aria-pressed="'+(layout===i)+'">'+name+'</button>').join('')
 const table=rows=>rows.map(v=>row(...v)).join('')
 const basics=table([['Pas / Pres',k.pass],['Şut / Top kap',k.shoot],['Orta / Kay',k.loft],['Ara pas / Kaleciyi çıkar',k.through],['Sprint',k.run]])+
  '<p>Hafif pas için dokun, güç vermek için basılı tutup bırak. Mavi ok seçilen takım arkadaşına, beyaz ok boşluğa yönelir. Top sana gelirken pas verirsen tekte oynarsın.</p>'
 const extras=table([['Frikikte yönü ayarla','← / →'],['Topu koru / Rakibi karşıla',k.shield],['Yakın kontrol',k.slow],['Koşu başlat / Yakına çağır',k.chip+' / '+k.finesse],
  ['İkinci oyuncuyla pres',k.finesse],['Sert pas',k.finesse+' + '+k.pass],['Plase',k.finesse+' + '+k.shoot],['Aşırtma',k.chip+' + '+k.shoot],
  ['Güçlü şut',k.power+' + '+k.shoot],['Yerden sert şut',k.shoot+' → '+k.shoot],['Şut iptali',k.shoot+' → '+k.pass],
  ['Kafa veya vole','Top gelirken '+k.shoot],['Topu öne aç','Ctrl + ok'],['Topu kaldır',k.flick],['Kamera',k.camera]])+
  '<p>'+k.camera+' ile takip, tribün ve kafa kamerası arasında geçiş yap. Kafa kamerasında bakmak için sahayı sürükle. Topu kaybedersen mesafe okuna dokun.</p>'+
  '<h3>Çalımlar</h3><p>'+k.skill+' tuşuna bir kez dokunursan oyuncu pozisyona göre çalım seçer. Hareketi seçmek için tuşu basılı tutup oyuncunun baktığı yöne göre oklara dokun.</p>'+
  table([['Vücut çalımı','Yana dokun'],['Tabanla kaydır','Yana basılı tut'],['Makas','İleri → yan'],['Topuktan topuğa','İleri → geri'],['Geri çek','Geri'],['Rulet','Geri → yan'],['Elastiko','Yan → ileri'],['Çift iç','Yan → ters yan'],['V dönüşü','Geri → ileri']])
 return '<div class="planHead"><b>Maç klavyesi</b></div><div class="planTabs" role="group" aria-label="Maç klavyesi">'+tabs+'</div>'+
  (compact?'<details class="matchKeys"><summary>Pas '+k.pass+'　 Şut '+k.shoot+'　 Sprint '+k.run+'</summary>'+basics+extras+'</details>':basics+extras)
}
export function lineup(c,quick,layout,keys,live=false){
 const atKickoff=quick||live?c:skip(structuredClone(c))
 const trip=!quick&&!live&&away(c)
 const missed=(atKickoff.training?.missed.length||0)-(c.training?.missed.length||0)
 return title(live?'Maç duraklatıldı':quick?'Gösteri karşılaşması':c.season+'. sezon  /  '+(c.round+1)+'. hafta',live?'Taktikler':'Maç günü')+
 '<div class="lineupGrid"><div>'+fixture(c)+
 (!quick&&pendingDeal(c)?'<p class="dealNote"><b>Siyah zarf</b> · '+clubs[opponent(c)][0]+' 2. dakikada öne '+(live?'geçti':'geçecek')+'. '+cash(pendingDeal(c).price)+' tutarındaki ödeme maç sonunda soruşturmanın sonucuna bağlı.</p>':'')+(live?'':quick?btn('switch','Rakibi değiştir '+icon('next'),'sub'):row('Forma şansı',starter(atKickoff)?'İlk 11':'57. dakikada girersin')+row('Maça hazırlık',ready(atKickoff)+' / 100')+meter(ready(atKickoff)))+
 btn('squad',icon('shirt')+'Kadrolar ve özellikler '+icon('next'),'sub openSquad')+
 '<section id="approach">'+approach(c)+'</section><section id="pitchKeys">'+pitchKeys(layout,keys,true)+'</section>'+
 (!quick&&!live?row('Kulüpten takım otobüsüyle',trip?'Deplasman · '+clubs[opponent(c)][5]:'Azure Arena'):'')+
 (!quick&&!live&&c.farm?.ticket?row('Solis ailesi',trip?'İç saha maçını bekliyor':'Kale arkası · Ön sıra · 3 bilet'):'')+
 (!live&&!quick&&before(c)?'<p>Başlama vuruşuna '+duration(before(c))+' var. Kalan süreyi takım kampında geçirirsin.</p>':'')+
 (!quick&&!live&&atKickoff.training?.deduction?'<p class="penalty">'+(missed?'Şimdi maça geçersen '+missed+' seansı kaçırırsın. Güven −'+missed*trustCost+'. ':'')+'Toplam ücret kesintisi '+cash(atKickoff.training.deduction)+'.</p>'+(missed?btn('trainingPlan','Antrenman programını aç','sub'):''):'')+
 '</div><section id="gamePlan">'+gamePlan(c)+'</section></div>'+
 (live?btn('close','Maça dön '+icon('arrow'),'primary'):quick?btn('startmatch','Sahaya çık '+icon('arrow'),'primary'):
  btn('prepareMatch',icon('shirt')+'Soyunma odasına git · Taktik konuşması','primary')+
  btn('startmatch',(trip?'Otobüsle deplasmana git':'Otobüsle stada git')+' · Hazırlığı atla','sub')+btn('simulate','Maçı simüle et','link'))
}
export function matchHUD(m){
 const home=clubs[m.isAway?m.foe:m.c.club],away=clubs[m.isAway?m.c.club:m.foe]
 const team=c=>'<span style="border-color:'+c[2]+'">'+c[0]+'</span>'
 return '<div id="sequence" hidden><strong></strong><div id="varPanel" role="status" hidden><small></small><b></b><i></i></div><div id="fixtureBar">'+team(home)+'<b>VS</b>'+team(away)+'</div>'+btn('skipFilm','Geç <kbd>Boşluk</kbd>','glass')+'</div>'+
 '<div id="score"></div><div id="addedTime" hidden><canvas width="288" height="224"></canvas><small>Dördüncü hakem</small><b></b></div><div id="goalBanner" role="status" hidden></div><div id="kickoff" class="glass">Hareket et veya pas ver · Güç için basılı tut</div>'+btn('pause',icon('pause'),'glass pause')+
 '<div id="player" class="glass"></div><canvas id="radar" width="400" height="280"></canvas><div id="keys" class="glass"></div>'+
 '<div id="headHUD" hidden>'+btn('faceBall','<i></i><span></span>','findBall','Topa dön')+
 '<i class="farBall"></i><span class="passNumber"></span><i class="headPower"><i></i></i></div>'+touch(true)
}
export function matchTips(k,phase){
 if(phase==='freeKick')return '<strong>Frikik</strong>'+[['← / →','Yön'],[k.shoot,'Şut'],[k.finesse,'Plase'],[k.pass,'Pas'],[k.loft,'Orta']].map(([key,label])=>'<div><kbd>'+key+'</kbd>'+label+'</div>').join('')+'<small>Basılı tutup bırak</small>'
 const defending=phase==='defend',ask=phase==='off',incoming=phase==='receive'
 const pairs=defending?[[k.pass,'Pres'],[k.shoot,'Top kap'],[k.loft,'Kay'],[k.through,'Kaleciyi çıkar']]:
  [[k.pass,ask?'Pas iste':incoming?'Tek pas':'Pas'],[k.shoot,ask||incoming?'Tek vuruş':'Şut'],[k.loft,ask?'Orta iste':'Orta'],[k.through,'Ara pas']]
 return '<strong>'+k.move+'　·　'+k.run+' Sprint</strong>'+pairs.map(([key,hint])=>'<div><kbd>'+key+'</kbd>'+hint+'</div>').join('')+'<small>Esc　Taktikler ve tuşlar</small>'
}
function scorer(g){
 return '#'+g.number+(g.you?' · Sen':'')+(g.own?' · Kendi kalesine':'')
}
export function goalBanner(m){
 const g=m.result.scoring.at(-1),club=clubs[g.side?m.foe:m.c.club]
 const diff=g.score[g.side]-g.score[1-g.side]
 const message=diff===0?'Beraberlik golü':diff===1?'Öne geçti':'Gol'
 return '<div style="--shirt:'+club[2]+';--trim:'+club[3]+'"><b>'+minuteLabel(g.minute,g.half)+'′</b><div><small>'+
  message+'　·　'+scorer(g)+'</small><strong>'+club[0]+'</strong></div></div>'
}
function goalList(c,r){
 if(!r.scoring?.length)return ''
 return '<section class="goalList" aria-label="Goller">'+r.scoring.map(g=>{
  const club=clubs[g.side?r.foe:c.club]
  return '<div><b>'+minuteLabel(g.minute,g.half)+'′</b><strong>'+club[1]+'</strong><span>'+scorer(g)+'</span><b>'+g.score.join(' – ')+'</b></div>'
 }).join('')+'</section>'
}
function reviewList(r){
 if(!r.reviews?.length)return ''
 return '<section class="videoList" aria-label="VAR kararları">'+r.reviews.map(a=>
  '<div><b>'+minuteLabel(a.minute,a.half)+'′</b><span>VAR · '+checks[a.type]+'</span><strong>'+verdicts[a.decision]+'</strong></div>'
 ).join('')+'</section>'
}
function matchStats(r){
 if(!r.teams)return ''
 const [a,b]=r.teams
 const total=a.possession+b.possession
 const share=total?Math.round(a.possession/total*100):50
 const shots=(team,side)=>team.shots+' / '+shotTotals(r.shots.filter(s=>s.side===side)).onTarget
 const pair=(label,left,right)=>'<div><b>'+left+'</b><span>'+label+'</span><b>'+right+'</b></div>'
 return '<section class="matchStats" aria-label="Takım istatistikleri">'+
  pair('Topla oynama','%'+share,'%'+(100-share))+
  (r.shots?pair('Şut / İsabet',shots(a,0),shots(b,1)):pair('Şut',a.shots,b.shots))+
  pair('İsabetli pas',a.passes+' / '+a.attempts,b.passes+' / '+b.attempts)+
  pair('Kurtarış',a.saves,b.saves)+
  pair('Müdahale ile kazanılan top',a.tackles,b.tackles)+
  pair('Faul',a.fouls,b.fouls)+'</section>'
}
export function clipName(clip){
 return clip.kind==='goal'?'Gol':clip.kind==='post'?'Direkten döndü':clip.caught?'Kaleci tuttu':'Kaleci çeldi'
}
function highlights(c,r,clips){
 return '<section class="highlights"><div class="line"><h3>Maç özeti</h3>'+
 btn('watch:all',icon('play')+'Tümünü izle','watchAll')+'</div>'+
 clips.map((clip,i)=>{
  const club=clubs[clip.side?r.foe:c.club]
  return btn('watch:'+i,'<b>'+minuteLabel(clip.minute,clip.half)+'′</b><span><strong>'+clipName(clip)+'</strong><small>'+
   club[0]+(clip.scorer?' · '+scorer(clip.scorer):'')+'</small></span>'+
   (clip.scorer?'<b>'+clip.score.join(' – ')+'</b>':'')+icon('play'),'moment')
 }).join('')+'</section>'
}
export function shotButton(r,css){
 return r.shots?.length?btn('shots',icon('target')+'Şut haritası',css):''
}
export function results(c,r,quick,clips=[],retry=false){
 const allGoals=clips.filter(k=>k.kind==='goal').length===r.scoring?.length
 return '<div class="resultTitle">'+title(r.added&&r.duration?clockText(r.duration/60)+(r.addedFirst?' · 45+'+r.addedFirst:'')+' · 90+'+r.added:quick?'Hızlı Maç':'90 dakika','Maç sonu')+shotButton(r,'openShots')+'</div>'+
 '<div class="finalScore fixture"><div>'+badge(c.club)+clubs[c.club][0]+'</div><b>'+r.score.join(' – ')+'</b><div>'+badge(r.foe)+clubs[r.foe][0]+'</div></div>'+
 (r.deal?'<div class="dealNote'+(r.deal.caught?' caught':'')+'" role="status">'+(r.deal.caught?
  '<b>Ömür boyu men</b> · Silas Voss ile anlaşman ortaya çıktı. '+cash(r.deal.price)+' tutarındaki ödemeye el kondu. Lucia Solis sana çiftlikte iş teklif etti.':
  '<b>Silas Voss　+'+cash(r.deal.price)+'</b> · Soruşturma kapandı. '+(r.deal.repeat?'“İkinci zarfı da aldın. Artık birbirimizi tanımıyoruz.”':'“Sözümü tuttum. O anahtarı sakla.”'))+'</div>':'')+
 '<div class="resultBody">'+(clips.length?highlights(c,r,clips):'')+'<div>'+
 (r.visitors?'<p class="familyMessage"><b>Isabel Solis</b> · '+afterGame(r.visitors,2)+(r.visitors.posted?' Sana bir şey çizdim. Yarın sabah kapının yanındaki ipe bak.':'')+'</p>':'')+
 (allGoals?'':goalList(c,r))+reviewList(r)+matchStats(r)+row('Maç puanın',r.note.toFixed(1))+
 row('Gol　/　Asist　/　Pas',r.goals+'　/　'+r.assists+'　/　'+r.passes)+
 (quick?'':(r.deduction?row('Devamsızlık kesintisi','−'+cash(r.deduction)):'')+row('Net maç ücreti',cash(r.income))+(r.deal&&!r.deal.caught?row('Toplam gelir',cash(r.income+r.deal.price)):'')+row('Taraftar','+'+r.fans)+row('Gelişim','+'+r.xp+' XP'))+
 '</div></div>'+(retry?'<p class="penalty">Sonuç kaydedilemedi. Tarayıcıda yer açıp tekrar dene.</p>':'')+
 btn('finish',retry?'Kaydetmeyi tekrar dene':quick?'Ana menü':r.deal?.caught?'Solis Çiftliği’ne git':c.offers?'Sözleşmeleri incele':'Stadyumdan çık','primary')
}
export function contracts(c){
 return title('Sezonu '+c.rank+'. bitirdin','Sözleşmeler')+
 (c.rank===1?'<p>Şampiyonsun! €11.000 prim hesabına yattı. Kupanı evindeki vitrinde sergileyebilirsin.</p>':'')+
 c.offers.map(({id,wage,bonus},i)=>box('sign:'+i,clubs[id][0]+(!i?' · Yenile':''),cash(wage)+' / maç　+'+cash(bonus)+' imza primi',badge(id))).join('')
}
export function controls(layout,keys,match=false){
 const pitch='<section id="pitchKeys">'+pitchKeys(layout,keys)+'</section>'
 if(match)return title('Maç','Kontroller')+pitch+back()
 return title('Striker 27','Kontroller')+pitch+'<h3>Mahalle</h3>'+
 [['Yürü / Koş','WASD / Shift'],['Kamera','Sürükle veya ← →'],['Bakış açısı / Zıpla','V / Boşluk'],['Etkileşim / Tüket','E / F'],['Telefon / Harita','Tab / M'],['Hava / FPS','H / F3'],['Evi düzenle','B'],['Bisiklete bin / in','E · WASD · Shift'],['Bisiklet freni','Boşluk'],['Bisiklet parkuru','T'],['Plajdan yüz','Denize doğru yürü'],['Havuz / merdiven','E ile gir veya çık'],['Gar / Pine Yolu','Durakta E'],['Duraklat','Esc']].map(v=>row(...v)).join('')+
 '<h3>Araba ve eşyalar</h3>'+[['Bin / in · Arkadan bagajı aç / kapat','E'],['Gaz / geri · Direksiyon','W S · A D'],['Fren · Sürücü kamerası','Boşluk · V'],['Yakıt, bakım ve yol yardımı','Y'],['İt / çek · Bırak','P, W / S · E'],['Sol / sağ sinyal · Dörtlü','Q R · X'],['Silecek · Far · Korna','J · L · C'],['Bagajdaki eşyalar · Bardak bırak','G'],['Yudumla · Bardağı al veya çöpe at','F · E']].map(v=>row(...v)).join('')+
 back()
}
import {defaultSiren} from './passing-alert.js'
function volume(id,label,value){
 return '<div class="volume"><label for="'+id+'">'+label+'</label>'+
  '<input type="range" id="'+id+'" min="0" max="100" value="'+value+'">'+
  '<output for="'+id+'">%'+value+'</output></div>'
}
export function settings(o,menu=false,epic=false){
 return title('Oyun tercihleri','Ayarlar')+
 (menu?btn('edition','<span><strong>'+(epic?'Klasik sürümü aç':'MetaHuman ile devam et')+'</strong><small>'+(epic?'MetaHuman etkin. Klasik sürümün kaydı ayrıdır.':'Ana oyun önce MetaHuman kaydını, yoksa klasik kariyerinin bir kopyasını açar.')+'</small></span>'+icon('next'),'castSwitch'):'')+
 '<label>Grafik kalitesi<select id="quality">'+['Performans','Yüksek','Ultra'].map((s,i)=>'<option value="'+i+'" '+(o.quality===i?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'+
 '<label title="Kare hızı düştüğünde 3B görüntüyü ölçekler ve ayrıntıları keskinleştirir. Dokular ve arayüz aynı çözünürlükte kalır.">Uyarlanabilir çözünürlük<input type="checkbox" id="adaptive" '+(o.adaptive===false?'':'checked')+'></label>'+
 '<label>Maç süresi<select id="seconds">'+[90,150,240,360].map(t=>'<option value="'+t+'" '+(t===o.seconds?'selected':'')+'>'+duration(t).replace('sa','dk').replace(/(\d+) dk$/,'$1 sn')+'</option>').join('')+'</select></label>'+
 '<label>Maç kamerası<select id="matchCamera">'+['Oyuncu takibi','Tribün','Kafa kamerası'].map((name,i)=>'<option value="'+i+'" '+(i===o.matchCamera?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
 '<label>Pas gücü dolum süresi<select id="passSeconds">'+passTimes.map((t,i)=>'<option value="'+t+'" '+(t===(o.passSeconds??.6)?'selected':'')+'>'+['Hızlı','Normal','Yavaş'][i]+' · '+String(t).replace('.',',')+' sn</option>').join('')+'</select></label>'+
 '<label>Maç öncesi seremoni<input type="checkbox" id="ceremony" '+(o.ceremony===false?'':'checked')+'></label>'+
 '<label>Otomatik gol tekrarı<input type="checkbox" id="replays" '+(o.replays===false?'':'checked')+'></label>'+
 '<label>Maç sonu özeti<input type="checkbox" id="highlights" '+(o.highlights===false?'':'checked')+'></label>'+
 '<label>Ses<input type="checkbox" id="sound" '+(o.sound?'checked':'')+'></label>'+
 volume('music','Müzik',o.music)+volume('rainVolume','Yağmur sesi',o.rain??60)+
 volume('sirenVolume','Acil araç sireni',o.sirenVolume??defaultSiren)+
 volume('pitchVolume','Saha efektleri',o.pitchVolume??78)+volume('stadiumVolume','Tribün ortamı',o.ambience??50)+
 volume('crowdVolume','Gol ve pozisyon tepkileri',o.crowd??30)+
 volume('commentary','Spiker · Ian',o.commentary??62)+
 volume('analyst','Yorumcu · Nate',o.analyst??58)+
 '<label>Maç anlatımı altyazıları<input type="checkbox" id="captions" '+(o.captions?'checked':'')+'></label>'+
 btn('saveopts','Kaydet','primary')+
 '<details class="vehicleCredits"><summary>Modeller, dokular ve lisanslar</summary>'+
 (epic?'<p>Yüzler · Epic Games <a href="https://www.metahuman.com/license" target="_blank" rel="noopener noreferrer">MetaHuman Creator</a> ile STRIKER 27 için hazırlandı. Yüz mimikleri ve kaplamalar oyuna uyarlandı.</p>':'')+
 '<p>Karakterler · <a href="https://github.com/microsoft/Microsoft-Rocketbox" target="_blank" rel="noopener noreferrer">Microsoft Rocketbox</a> ve <a href="https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.2.1" target="_blank" rel="noopener noreferrer">Three.js dönüşümü</a> · MIT</p>'+
 '<p>Gökyüzü ve yüzeyler · <a href="https://polyhaven.com/" target="_blank" rel="noopener noreferrer">Poly Haven</a> · CC0</p>'+
 '<p>Ay haritası · <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener noreferrer">Solar System Scope</a> · CC BY 4.0. Boyut ve renk değerleri oyuna uyarlandı.</p>'+

 '<p><a href="https://sketchfab.com/3d-models/fiat-500-4606659ff31142e3b8080f995514452f" target="_blank" rel="noopener noreferrer">Fiat 500</a> · Francesco Coldesina</p>'+
 '<p><a href="https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b" target="_blank" rel="noopener noreferrer">BMW M4 Competition M Package</a> · 𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™</p>'+
 '<p><a href="https://sketchfab.com/3d-models/austin-mini-mini-cooper-1968-34651008e7074c03ab3aa7e1795dbd00" target="_blank" rel="noopener noreferrer">Austin Mini - Mini Cooper - 1968</a> · Márcio Meireles</p>'+
 '<p><a href="https://sketchfab.com/3d-models/mercedes-e-class-w212-119c5e10733142b197aa53b86f6aeb04" target="_blank" rel="noopener noreferrer">Mercedes E Class W212</a> · Peter_D</p>'+
 '<p>Modeller <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> kapsamında kullanıldı. Geometri, ölçek ve malzemeler oyuna uyarlandı. Tekerlek hareketi, aydınlatma ve taksi ayrıntıları eklendi.</p></details>'
}

export function outlook(c){
 const f=forecast(c),s=sailTimes(c)
 const canceled=s.sky.thunder||s.sky.index===6
 const hint=f.snow?'Kar biriktikçe adımlar ağırlaşır. Bisiklette fren için daha fazla pay bırak.':
  f.rain?canopy(c)?'Dışarıda sol elin boşsa şemsiyen açılır. Sağ elinde kahve taşıyabilirsin.':'Şemsiyeni evde bıraktın. Mont ıslanmayı azaltır. İçeride kıyafetlerin kurur.':
  s.sky.rain?'İskelede yağmur bekleniyor. Şemsiyeni yanına al.':
  f.wind>.7?'Rüzgâr kuvvetli. Sahilde oltanın ucuna dikkat et.':
   'Mevsimler yedi günde bir değişir. Yazın günler uzar, kışın akşam daha erken iner.'
 const bands=Array.from({length:5},(_,i)=>{
  const stamp=i?(Math.floor(c.date/240)+i)*240:c.date
  const sky=i?forecast({date:stamp,climate:c.climate}):f
  const title=skies[sky.index]+' · '+Math.round(sky.wind*54)+' km/sa'
  return '<li title="'+title+'" aria-label="'+time(stamp)+' · '+sky.degrees+'° · '+title+'"><span>'+(i?time(stamp):'Şimdi')+'</span>'+weatherSeal(sky)+'<b>'+sky.degrees+'°</b></li>'
 }).join('')
 return '<div class="weatherArt">'+postcard(f)+'<div><span>ASTER　/　'+seasons[f.season].toLocaleUpperCase('tr')+'</span>'+
  '<strong>'+f.degrees+'°</strong><b>'+skies[f.index]+'</b><small>Rüzgâr '+Math.round(f.wind*54)+' km/sa</small></div></div>'+
  '<div class="dayArc"><b>'+f.light+'</b><span>Gün doğumu <time>'+time(f.sunrise)+'</time></span><span>Gün batımı <time>'+time(f.sunset)+'</time></span></div>'+
  '<ol aria-label="Dört saatlik hava tahminleri">'+bands+'</ol>'+
  '<div class="sailing'+(canceled?' blocked':'')+'">'+icon('anchor')+'<span>İskele　'+(Math.floor(s.at/1440)>day(c)?'Yarın ':'')+time(s.at)+'</span>'+
  '<b>'+(canceled?'Sefer iptal':'Dönüş　'+time(s.arrive))+'</b></div>'+
  '<p>'+hint+'</p>'
}
export function weather(c){
 const pref=c.climate||{}
 function choose(id,label,values,current,auto=true){
  const list=values.map((s,j)=>'<option value="'+j+'" '+(current===j?'selected':'')+'>'+s+'</option>').join('')
  return '<label>'+label+'<select id="'+id+'">'+(auto?'<option value="-1">Otomatik</option>':'')+list+'</select></label>'
 }
 return '<article class="almanac" aria-label="Hava durumu"><header>'+btn('phone',icon('back'),'','Telefona dön')+
  '<span>Kıyı havası</span><time>Gün '+(day(c)+1)+'　'+time(c.date)+'</time>'+btn('close',icon('close'),'','Kapat')+'</header>'+
  '<div class="forecastGrid"><section id="outlook" aria-live="polite">'+outlook(c)+'</section>'+
  '<div class="climateControls"><h3>Hava ayarları</h3>'+
  choose('season','Mevsim',seasons,pref.season)+choose('sky','Hava',skies,pref.sky)+
  choose('umbrella','Şemsiye',canopies,canopy(c),false)+
  btn('forecast','Uygula'+icon('arrow'))+'</div></div></article>'
}
