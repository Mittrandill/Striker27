import {authorized} from './club-access.js'
import {shotTotals} from './shots.js'
import {systems,selectedSystem,clubSystem,roleSlot,positionName,approaches,selectedApproach} from './formations.js'
import {keyNames,passTimes} from './match-input.js'
import {seasons,skies,times,forecast} from './climate.js'
import {clubs,roles,needs,skills,food,cash,time,colors,catalog,contacts} from './data.js'
import {chapters,stage,dialogue} from './story.js'
import {blocks,venues,nextSession,nextBlock,sessions,status as sessionStatus,takesAttendance,fine,trustCost,lastStart} from './training.js'
import {sorted,opponent,day,available,delta,starter,rating,ready,before,duration,meetTypes,skip} from './career.js'
const paths={
 shirt:'M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0Z',
 bolt:'M13 2 3.5 14H11l-1 8 10-12h-8z',
 pad:'M8 6h8c4 0 5 4 6 11a2 2 0 0 1-3 2l-4-4H9l-4 4a2 2 0 0 1-3-2C3 10 4 6 8 6ZM6 11h4M8 9v4m7-1h.3m2-2h.3',
 gear:'M10 2h4l.6 2.4 2.3 1.3 2.4-.6 2 3.4-1.8 1.8v3.4l1.8 1.8-2 3.4-2.4-.6-2.3 1.3L14 22h-4l-.6-2.4-2.3-1.3-2.4.6-2-3.4 1.8-1.8v-3.4L2.7 8.5l2-3.4 2.4.6 2.3-1.3ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 next:'M8 4l8 8-8 8',play:'M6 3v18l15-9z',close:'M5 5l14 14M5 19 19 5',
 camera:'M3 6h12v12H3zM15 10l6-4v12l-6-4',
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
const face=i=>'<i class="face" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></i>'
export const meter=(v,color='var(--lime)')=>'<div class="meter"><i style="width:'+v+'%;background:'+color+'"></i></div>'
const row=(a,b)=>'<div class="line"><span>'+a+'</span><strong>'+b+'</strong></div>'
export const box=(id,a,b,extra='')=>btn(id,'<span>'+a+'<small>'+b+'</small></span>'+(extra||icon('next')),'row')
export const page=(content,prev='close',style='')=>'<article class="panel '+style+'">'+(prev?btn(prev,icon('close'),'x','Kapat'):'')+content+'</article>'
export const fixture=c=>'<div class="fixture"><div>'+badge(c.club)+clubs[c.club][0]+'</div><b>–</b><div>'+badge(opponent(c))+clubs[opponent(c)][0]+'</div></div>'
export function menu(has,sound){
 const item=(key,ico,text)=>btn(key,icon(ico)+text+icon('next'),'menuItem')
 return '<div class="start">'+logo+'<div class="strap">Futbol Kariyeri</div><nav>'+(has?item('resume','play','Devam Et'):'')+item('new','shirt','Yeni Kariyer')+item('quick','bolt','Hızlı Maç')+item('controls','pad','Kontroller')+item('options','gear','Ayarlar')+'</nav></div>'+
 '<div class="foot"><div><kbd>'+icon('up')+'</kbd><kbd>'+icon('down')+'</kbd> Gezin <kbd>Enter</kbd> Seç</div><div>'+btn('sound',icon(sound?'sound':'mute'),'circle','Ses')+btn('full',icon('full'),'circle','Tam ekran')+'</div></div>'
}
export function createForm(){
 return '<form id="make">'+btn('home',icon('back')+'Ana menü','link')+title('01　/　Oyuncu profili','Futbolcunu oluştur')+
 '<label>Ad soyad<input id="name" value="Deniz Kaya" maxlength="23" required autocomplete="off"></label><div class="pair"><label>Mevki<select id="role">'+roles.map((r,i)=>'<option value="'+i+'">'+r[0]+'</option>').join('')+'</select></label><label>Forma numarası<input id="num" type="number" min="1" max="99" value="10" required></label></div>'+
 '<div class="pair"><label>Ten<select id="skin"><option value="0">Açık</option><option value="1" selected>Buğday</option><option value="2">Esmer</option><option value="3">Koyu</option></select></label><label>Saç<select id="hair"><option>Siyah</option><option>Kestane</option><option>Kısa</option><option>Kumral</option><option>Kıvırcık</option></select></label></div>'+
 '<label>İlk kulübün<select id="club">'+clubs.slice(0,3).map((t,i)=>'<option value="'+i+'">'+t[0]+'</option>').join('')+'</select></label><p id="bio">'+roles[0][3]+'</p>'+
 '<button type="submit" class="primary">Kariyere Başla '+icon('arrow')+'</button></form>'
}
export function status(c){
 return Object.keys(needs).map(k=>'<div class="vital" title="'+needs[k]+'">'+icon(k==='energy'?'bolt':k)+'<div><strong>'+Math.round(c[k])+'</strong>'+meter(Math.round(c[k]),c[k]<24?'#ff8859':k==='water'?'#62d4f3':'var(--lime)')+'</div></div>').join('')
}
export function hud(c){
 return '<header><div class="place glass">'+icon('pin')+'<div><b id="where"></b><small id="date"></small><button id="conditions" data-act="weather" title="Hava durumu · H"></button></div></div><div class="right glass"><strong id="cash"></strong>'+btn('phone',icon('phone'),'','Telefon · Tab')+btn('pause',icon('pause'),'','Duraklat · Esc')+'</div></header>'+
 '<aside class="mission glass"></aside><div class="needs glass"></div><div id="prompt"></div><div id="bag"></div><div id="help" class="glass"></div>'+touch(false)
}
export function touch(match){
 const key=(k,n,label='')=>'<button data-key="'+k+'" aria-label="'+(label||k)+'">'+n+'</button>'
 return '<div id="touch"><div class="stick"><i></i></div><div class="actions">'+(match?key('KeyC','C','Kamera')+key('KeyE','Koru')+key('KeyV','Aşırt')+key('KeyZ','Alçak')+key('KeyL','Çalım')+key('KeyQ','Plase')+key('KeyO','Orta')+key('KeyU','Ara')+key('KeyJ','Pas')+key('Space','Şut'):key('KeyF','F')+key('Space','Fren','Fren')+key('KeyE','E'))+key('ShiftLeft',icon('bolt'),'Sprint')+'</div></div>'
}
export function phone(c){
 const unread=contacts.filter((p,i)=>c.talked[i]<3&&available(c,'chat'+i)).length
 return title(c.age+' yaş　/　'+roles[c.role][1],c.name)+row(clubs[c.club][0],rating(c)+' GEN')+
 row('BSK · Sporcu kartı',authorized(c)?'#'+c.num+' · Aktif':'Geçersiz')+
 '<div class="needs inline">'+status(c)+'</div>'+
 (c.training?box('trainingPlan','Antrenman programı',sessionLine(c),icon('bolt')):'')+
 (c.outing?box('cancelwalk',contacts[c.outing.i][0]+' · '+meetTypes[c.outing.k][0],'Planı iptal et',icon('close')):'')+
 (c.place==='home'?box('decorate','Evi düzenle','Renkler, eşyalar ve depo',icon('home')):'')+
 box('story','Yamuk Kale',stage(c)===5?'Hikâye tamamlandı':chapters[stage(c)][0]+' · '+stage(c)+' / 5',icon('play'))+
 box('weather','Hava durumu',forecast(c).label,icon('target'))+
 box('map','Semt haritası','Güzergâh belirle',icon('pin'))+
 (c.place==='street'?box('vehicleMenu','Arabam · Yol yardımı','Yakıt, hasar, bakım ve çekici',icon('target')):'')+
 box('social','Mesajlar',unread+' yeni konuşma',icon('people'))+box('profile','Futbolcum',c.sp+' gelişim puanı',icon('shirt'))+
 box('league','Lig ve fikstür',c.season+'. sezon  ·  '+(c.round+1)+'. hafta',icon('cup'))+
 box('log','Günlük ve finans',cash(c.cash),icon('phone'))+
 box('pov','Kamerayı değiştir','Birinci / üçüncü kişi · V',icon('target'))+
 '<p>Sonraki maç　'+clubs[opponent(c)][0]+' · '+duration(before(c))+'</p>'
}
const when=(c,s)=>s.open<=c.date?'Son saat '+time(s.close):(Math.floor(s.open/1440)===day(c)?'Bugün':'Gün '+(Math.floor(s.open/1440)+1))+' · '+time(s.open)
export function sessionLine(c){
 const s=nextSession(c)
 if(!s)return c.training.deduction?'Devamsızlık · −'+cash(c.training.deduction):'Maça kadar serbest'
 if(c.date>lastStart(c,s))return venues[s.venue]+' · Süre yetmiyor'
 return blocks[nextBlock(c,s)].name+' · '+when(c,s)
}
export function restWarning(c,minutes){
 const s=nextSession(c)
 return title(venues[s.venue],'İdmanı kaçıracaksın')+
  '<p>Etkinlik bittiğinde saat '+time(c.date+minutes)+' olacak. Kalan çalışmaları yetiştirmek için en geç '+time(lastStart(c,s))+' saatinde başlaman gerekiyor.</p>'+
  '<p class="penalty">Hoca güveni −'+trustCost+'　·　Maç ücretinden −'+cash(fine(c))+'</p>'+
  btn('trainingPlan','Antrenman programını aç','primary')+btn('restAnyway','Yine de devam et','sub')
}
export function trainingPlan(c){
 const t=c.training,next=nextSession(c)
 let v=title(clubs[c.club][0]+'　/　Hafta '+(c.round+1),'Antrenman programı')
 v+='<div class="seasonAttendance"><span>Katılım <b>'+t.attended+'</b></span><span>Devamsızlık <b>'+t.absences+'</b></span><span>Kesinti <b>'+cash(t.deduction)+'</b></span></div>'
 for(const s of sessions(c)){
  const type=sessionStatus(c,s),live=type==='active'||type==='upcoming'
  const label={active:'Şimdi',upcoming:'Planlandı',missed:'Kaçırıldı',excused:'Muaf',complete:'Tamamlandı'}[type]
  v+='<section class="session '+type+'"><div><strong>'+venues[s.venue]+'</strong><b>'+label+'</b></div>'+
   '<small>Gün '+(1+Math.floor(s.open/1440))+'　'+time(s.open)+' – '+time(s.close)+'</small>'
  if(live)v+='<small>'+(c.date>lastStart(c,s)?'Seansı tamamlamak için yeterli süre kalmadı.':'Son başlama saati '+time(lastStart(c,s)))+'</small>'
  for(const id of s.ids){
   const {minutes,name,task}=blocks[id],done=t.done.includes(id)
   const r=t.report?.[id]
   const result=r?'✓ '+time(r.at)+' · '+(id==='stretch'?'4 hareket':id==='drill'?r.score+' gol':r.score+'/5'):'✓ Tamamlandı'
   v+=live&&!done?box('routeTraining:'+id,name+' · '+minutes+' dk',task+' · Yol tarifi',icon('pin')):
    '<div class="sessionItem"><span>'+name+'</span><b>'+(done?result:type==='excused'?'Muaf':'Eksik')+'</b></div>'
  }
  v+='</section>'
 }
 if(next&&next.open>c.date)v+=btn('camp','İdmana kadar dinlen · '+duration(next.open-c.date),'primary')
 v+='<p>İki çalışmayı da belirtilen tesiste, seans bitmeden tamamla. Katılım hoca güvenini 2 puan artırır. Her eksik seans için güvenin '+trustCost+' puan düşer ve maç ücretinden %5 ('+cash(fine(c))+') kesilir.</p>'
 return v+back('phone')
}
export function workout(w,c,venue){
 const bike=w.kind==='bike',touch=w.kind==='touch',definition=blocks[w.kind]
 const club=takesAttendance(c,w.kind,venue)
 if(w.kind==='study')return btn('close',icon('close'),'glass pause','Çalışmayı bırak')+
  '<section class="readPlay glass"><div class="cap">'+(w.issue?'Günün sorusu · ₺80':'Taktik çalışması')+'　<b id="setCount"></b></div>'+
  '<div class="setCue"><b></b><span></span></div><small>Turuncular savunmada. Açık pas yolunu seç.</small>'+
  '<div class="laneChoice">'+[1,2,3].map(i=>btn('passLane:'+(i-1),i+' · '+['Sol','Orta','Sağ'][i-1])).join('')+'</div></section>'
 const instruction=touch?'Topu kaldır. Top düşerken her defasında bir kez dokun.':bike?'Basılı tutarak hızlan, bırakarak yavaşla. Yeşil aralıkta kal.':
  w.stretch?'Esnemek için basılı tut. “Bırak” uyarısında başlangıç pozuna dön.':'Çömelmek için basılı tut. “Bırak” uyarısında doğrul.'
 return btn('close',icon('close'),'glass pause','Antrenmanı bırak')+
  '<section class="setGuide glass"><div class="cap">'+(club?'Takım idmanı':'Bireysel çalışma')+' · '+definition.minutes+' dk</div>'+
  '<div class="setTitle"><strong>'+definition.name+'</strong><b id="setCount"></b></div>'+
  '<div class="setSteps">'+('<i></i>').repeat(w.goal)+'</div><small>'+instruction+'</small>'+
  '<div class="setCue"><b></b><span></span></div><div class="effort"><i></i><b></b></div>'+
  '<button data-key="Space"><kbd>Boşluk</kbd><span>'+(touch?'Dokun':w.button)+'</span></button></section>'
}
export function profile(c){
 return title(roles[c.role][0]+' · '+rating(c)+' GEN',c.name)+row('Seviye '+c.level,c.xp+' / 100 XP')+meter(c.xp)+row('Gelişim puanı',c.sp)+
 skills.map((k,i)=>'<div class="stat"><span>'+k+'</span>'+meter(c.stats[i])+'<b>'+c.stats[i]+'</b>'+btn('skill:'+i,'+','plus',k+' geliştir')+'</div>').join('')+
 row('Maç　/　Gol　/　Asist',c.apps+'　/　'+c.goals+'　/　'+c.assists)+row('Taraftar',c.fans.toLocaleString('tr-TR'))+
 row('Hoca güveni',Math.round(c.trust)+' / 100')+row('Hazırlık',ready(c)+'%')+row('Tahmini rol',starter(c)?'İlk 11':'Yedek')+back('phone')
}
export function league(c){
 return title(c.season+'. sezon  /  7 hafta','Puan durumu')+'<table><thead><tr><th>Kulüp</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>P</th></tr></thead><tbody>'+
 sorted(c).map(r=>'<tr class="'+(r.id===c.club?'self':'')+'"><td>'+clubs[r.id][0]+'</td><td>'+[r.played,r.w,r.d,r.l,r.gf-r.ga,r.pts].join('</td><td>')+'</td></tr>').join('')+'</tbody></table>'+
 '<h3>Fikstür</h3>'+Array.from({length:7},(_,i)=>{
 const prev=c.results.find(r=>r.round===i)
 if(prev?.shots?.length)return btn('shots:'+i,'<span>'+(i+1)+'. '+clubs[prev.foe][0]+
  '<small>Şut haritası</small></span><b>'+prev.score.join(' – ')+'</b>'+icon('next'),'row fixtureShots')
 return row((i+1)+'. '+clubs[opponent({...c,round:i})][0],prev?prev.score.join(' – '):i===c.round?'Sıradaki':'–')
 }).join('')+back('phone')
}
export function social(c){
 return title('Telefon','Mesajlar')+contacts.map(([n,r],i)=>btn('friend:'+i,face(i)+'<span>'+n+'<small>'+r+'</small></span><b>'+c.bonds[i]+'</b>'+((available(c,'chat'+i)&&c.talked[i]<3)?'<i class="dot"></i>':''),'row friend')).join('')+back('phone')
}
export function talk(c,i,near){
 const scene=near&&dialogue(c,i)
 const [name,role,benefit,list,story]=contacts[i],step=c.talked[i]
 const questions=story[step]
 const blocked=!available(c,'chat'+i)
 return '<div class="contact">'+face(i)+title(role,name)+'</div>'+row(benefit,c.bonds[i]+' / 100')+meter(c.bonds[i])+
 (scene?'<h3>Yamuk Kale</h3><p class="chat">'+scene[0]+'</p>'+scene.slice(1).map((text,j)=>btn('chapter:'+i+':'+(j+1),text,'answer')).join(''):'')+
 c.chats[i].slice(-2).map(([q,a,r])=>'<p class="answer">'+a+'</p><p class="chat">'+r+'</p>').join('')+
 (questions&&!blocked?'<p class="chat">'+questions[0]+'</p>'+questions.slice(1).map(([q],n)=>btn('reply:'+i+':'+(n+1),q,'answer')).join(''):'<p>'+(blocked?'Yarın yine konuşuruz.':'Yüz yüze görüşelim mi?')+'</p>')+
 (near&&!c.outing&&available(c,'meet'+i)?meetTypes.map((v,j)=>j===2||c.place==='home'&&j!==4?'':box('meet:'+i+':'+j,v[0],(j!==4?'Birlikte yürü · ':'')+duration(v[2])+' · '+cash(v[1]))).join(''):'')+
 (c.place==='home'&&c.bonds[i]>=30&&available(c,'meet'+i)?box('invite:'+i,'Eve davet et','₺155 · 40 dk'):!near&&!c.outing?box('find:'+i,'Konumunu göster','Haritada işaretle'):'')+back('social')
}
export function menuFood(home){
 return title(home?'Ev':'Kıyı Kafe',home?'Mutfak':'Menü')+'<p>'+(home?'Seçimini aldıktan sonra F ile tüket.':'Espressoyu F ile yudumla. Masaya bırakmak veya boş bardağı çöpe atmak için yaklaş ve E tuşuna bas.')+'</p>'+food.map(([n,p,m,d],i)=>(home?i<5:i>=4&&i<9)?box('buy:'+i,n+' · '+cash(p),delta(d)+' · '+m+' dk'):'').join('')
}
export function shop(){
 return title('Form Ev','Mobilyalar')+'<p>Satın aldığın eşya evdeki düzenleme ekranına teslim edilir.</p>'+Object.entries(catalog).map(([key,[n,w,d,p]])=>box('furn:'+key,n,w+' × '+d+' m',cash(p))).join('')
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
 '<h3>Depo · '+c.bag.length+'</h3>'+(types.map(([k,[n]])=>btn('place:'+k,'+ '+n,'link')).join('')||'<p>Form Ev, Filiz Çiçek ve Tribün Spor’dan aldıkların burada görünür.</p>')+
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
 const extras=table([['Topu koru / Rakibi karşıla',k.shield],['Yakın kontrol',k.slow],['Koşu başlat / Yakına çağır',k.chip+' / '+k.finesse],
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
 const missed=(atKickoff.training?.missed.length||0)-(c.training?.missed.length||0)
 return title(live?'Maç duraklatıldı':quick?'Gösteri karşılaşması':c.season+'. sezon  /  '+(c.round+1)+'. hafta',live?'Taktikler':'Maç günü')+
 '<div class="lineupGrid"><div>'+fixture(c)+(live?'':quick?btn('switch','Rakibi değiştir '+icon('next'),'sub'):row('Forma şansı',starter(atKickoff)?'İlk 11':'57. dakikada girersin')+row('Maça hazırlık',ready(atKickoff)+' / 100')+meter(ready(atKickoff)))+
 btn('squad',icon('shirt')+'Kadrolar ve özellikler '+icon('next'),'sub openSquad')+
 '<section id="approach">'+approach(c)+'</section><section id="pitchKeys">'+pitchKeys(layout,keys,true)+'</section>'+
 (!live&&!quick&&before(c)?'<p>Başlama vuruşuna '+duration(before(c))+' var. Kalan süreyi takım kampında geçirirsin.</p>':'')+
 (!quick&&!live&&atKickoff.training?.deduction?'<p class="penalty">'+(missed?'Şimdi maça geçersen '+missed+' seansı kaçırırsın. Güven −'+missed*trustCost+'. ':'')+'Toplam ücret kesintisi '+cash(atKickoff.training.deduction)+'.</p>'+(missed?btn('trainingPlan','Antrenman programını aç','sub'):''):'')+
 '</div><section id="gamePlan">'+gamePlan(c)+'</section></div>'+
 (live?btn('close','Maça dön '+icon('arrow'),'primary'):btn('startmatch','Sahaya çık '+icon('arrow'),'primary')+(quick?'':btn('simulate','Maçı simüle et','link')))
}
export function matchHUD(m){
 const home=clubs[m.c.club],away=clubs[m.foe]
 const team=c=>'<span style="border-color:'+c[2]+'">'+c[0]+'</span>'
 return '<div id="sequence" hidden><strong></strong><div id="fixtureBar">'+team(home)+'<b>VS</b>'+team(away)+'</div>'+btn('skipFilm','Geç <kbd>Boşluk</kbd>','glass')+'</div>'+
 '<div id="score"></div><div id="goalBanner" role="status" hidden></div><div id="kickoff" class="glass">Hareket et veya pas ver · Güç için basılı tut</div>'+btn('pause',icon('pause'),'glass pause')+
 '<div id="player" class="glass"></div><canvas id="radar" width="400" height="280"></canvas><div id="keys" class="glass"></div>'+
 '<div id="headHUD" hidden>'+btn('faceBall','<i></i><span></span>','findBall','Topa dön')+
 '<i class="farBall"></i><span class="passNumber"></span><i class="headPower"><i></i></i></div>'+touch(true)
}
export function matchTips(k,phase){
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
 return '<div style="--shirt:'+club[2]+';--trim:'+club[3]+'"><b>'+g.minute+'′</b><div><small>'+
  message+'　·　'+scorer(g)+'</small><strong>'+club[0]+'</strong></div></div>'
}
function goalList(c,r){
 if(!r.scoring?.length)return ''
 return '<section class="goalList" aria-label="Goller">'+r.scoring.map(g=>{
  const club=clubs[g.side?r.foe:c.club]
  return '<div><b>'+g.minute+'′</b><strong>'+club[1]+'</strong><span>'+scorer(g)+'</span><b>'+g.score.join(' – ')+'</b></div>'
 }).join('')+'</section>'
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
  return btn('watch:'+i,'<b>'+clip.minute+'′</b><span><strong>'+clipName(clip)+'</strong><small>'+
   club[0]+(clip.scorer?' · '+scorer(clip.scorer):'')+'</small></span>'+
   (clip.scorer?'<b>'+clip.score.join(' – ')+'</b>':'')+icon('play'),'moment')
 }).join('')+'</section>'
}
export function shotButton(r,css){
 return r.shots?.length?btn('shots',icon('target')+'Şut haritası',css):''
}
export function results(c,r,quick,clips=[]){
 const allGoals=clips.filter(k=>k.kind==='goal').length===r.scoring?.length
 return '<div class="resultTitle">'+title(quick?'Hızlı Maç':'90 dakika','Maç sonu')+shotButton(r,'openShots')+'</div>'+
 '<div class="finalScore fixture"><div>'+badge(c.club)+clubs[c.club][0]+'</div><b>'+r.score.join(' – ')+'</b><div>'+badge(r.foe)+clubs[r.foe][0]+'</div></div>'+
 '<div class="resultBody">'+(clips.length?highlights(c,r,clips):'')+'<div>'+
 (allGoals?'':goalList(c,r))+matchStats(r)+row('Maç puanın',r.note.toFixed(1))+
 row('Gol　/　Asist　/　Pas',r.goals+'　/　'+r.assists+'　/　'+r.passes)+
 (quick?'':(r.deduction?row('Devamsızlık kesintisi','−'+cash(r.deduction)):'')+row('Net gelir',cash(r.income))+row('Taraftar','+'+r.fans)+row('Gelişim','+'+r.xp+' XP'))+
 '</div></div>'+btn('finish',quick?'Ana menü':c.offers?'Sözleşmeleri incele':'Stadyumdan çık','primary')
}
export function contracts(c){
 return title('Sezonu '+c.rank+'. bitirdin','Sözleşmeler')+
 (c.rank===1?'<p>Şampiyonsun! ₺11.000 prim hesabına yattı. Kupanı evindeki vitrinde sergileyebilirsin.</p>':'')+
 c.offers.map(({id,wage,bonus},i)=>box('sign:'+i,clubs[id][0]+(!i?' · Yenile':''),cash(wage)+' / maç　+'+cash(bonus)+' imza primi',badge(id))).join('')
}
export function controls(layout,keys,match=false){
 const pitch='<section id="pitchKeys">'+pitchKeys(layout,keys)+'</section>'
 if(match)return title('Maç','Kontroller')+pitch+back()
 return title('Striker 27','Kontroller')+pitch+'<h3>Mahalle</h3>'+
 [['Yürü / Koş','WASD / Shift'],['Kamera','Sürükle veya ← →'],['Bakış açısı / Zıpla','V / Boşluk'],['Etkileşim / Tüket','E / F'],['Telefon / Harita','Tab / M'],['Hava / FPS','H / F3'],['Evi düzenle','B'],['Bisiklete bin / in','E · WASD · Shift'],['Bisiklet freni','Boşluk'],['Bisiklet parkuru','T'],['Plajdan yüz','Denize doğru yürü'],['Havuz / merdiven','E ile gir veya çık'],['Gar / Çamlı Yol','Durakta E'],['Duraklat','Esc']].map(v=>row(...v)).join('')+
 '<h3>Araba ve eşyalar</h3>'+[['Bin / in · Arkadan bagajı aç / kapat','E'],['Gaz / geri · Direksiyon','W S · A D'],['Fren · Sürücü kamerası','Boşluk · V'],['Yakıt, bakım ve yol yardımı','Y'],['İt / çek · Bırak','P, W / S · E'],['Sol / sağ sinyal · Dörtlü','Q R · X'],['Silecek · Far · Korna','J · L · C'],['Bagajdaki eşyalar · Bardak bırak','G'],['Yudumla · Bardağı al veya çöpe at','F · E']].map(v=>row(...v)).join('')+
 back()
}
function volume(id,label,value){
 return '<div class="volume"><label for="'+id+'">'+label+'</label>'+
  '<input type="range" id="'+id+'" min="0" max="100" value="'+value+'">'+
  '<output for="'+id+'">%'+value+'</output></div>'
}
export function settings(o){
 return title('Oyun tercihleri','Ayarlar')+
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
 volume('pitchVolume','Saha efektleri',o.pitchVolume??78)+volume('stadiumVolume','Tribün ortamı',o.ambience??50)+
 volume('crowdVolume','Gol ve pozisyon tepkileri',o.crowd??30)+
 volume('commentary','Spiker · Serhan',o.commentary??62)+
 volume('analyst','Yorumcu · Orçun',o.analyst??58)+
 btn('saveopts','Kaydet','primary')+
 '<details class="vehicleCredits"><summary>Modeller, dokular ve lisanslar</summary>'+
 '<p>Karakterler · <a href="https://github.com/microsoft/Microsoft-Rocketbox" target="_blank" rel="noopener noreferrer">Microsoft Rocketbox</a> ve <a href="https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.2.1" target="_blank" rel="noopener noreferrer">Three.js dönüşümü</a> · MIT</p>'+
 '<p>Gökyüzü ve yüzeyler · <a href="https://polyhaven.com/" target="_blank" rel="noopener noreferrer">Poly Haven</a> · CC0</p>'+
 '<p>Ay haritası · <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener noreferrer">Solar System Scope</a> · CC BY 4.0. Boyut ve renk değerleri oyuna uyarlandı.</p>'+

 '<p><a href="https://sketchfab.com/3d-models/fiat-500-4606659ff31142e3b8080f995514452f" target="_blank" rel="noopener noreferrer">Fiat 500</a> · Francesco Coldesina</p>'+
 '<p><a href="https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b" target="_blank" rel="noopener noreferrer">BMW M4 Competition M Package</a> · 𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™</p>'+
 '<p><a href="https://sketchfab.com/3d-models/austin-mini-mini-cooper-1968-34651008e7074c03ab3aa7e1795dbd00" target="_blank" rel="noopener noreferrer">Austin Mini - Mini Cooper - 1968</a> · Márcio Meireles</p>'+
 '<p><a href="https://sketchfab.com/3d-models/mercedes-e-class-w212-119c5e10733142b197aa53b86f6aeb04" target="_blank" rel="noopener noreferrer">Mercedes E Class W212</a> · Peter_D</p>'+
 '<p>Modeller <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> kapsamında kullanıldı. Geometri, ölçek ve malzemeler oyuna uyarlandı. Tekerlek hareketi, aydınlatma ve taksi ayrıntıları eklendi.</p></details>'
}

export function weather(c){
 const f=forecast(c),pref=c.climate||{}
 function choose(id,label,values,current){
  return '<label>'+label+'<select id="'+id+'"><option value="-1">Otomatik</option>'+
   values.map((s,j)=>'<option value="'+j+'" '+(current===j?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
 }
 return title('Bebek · '+f.degrees+' °C','Hava durumu')+
  '<p>'+f.label+' · Rüzgâr '+Math.round(f.wind*54)+' km/sa</p>'+
  (pref.sky>=0?'':'<p>Sıradaki tahmin · '+skies[f.next]+'</p>')+
  choose('season','Mevsim',seasons,pref.season)+choose('sky','Hava',skies,pref.sky)+
  choose('lighting','Gün ışığı',times,pref.time)+
  '<p>Kar ve tipide örtü zamanla kalınlaşır. Derin karda daha çok güç harcarsın. Bisiklette durmak için Boşluk tuşuna erken bas.</p>'+
  '<p>Otomatik döngüde her mevsim 7 gün sürer. Gün ışığı seçimi maç ve dükkân saatlerini değiştirmez.</p>'+
  btn('forecast','Uygula','primary')+back('phone')
}
