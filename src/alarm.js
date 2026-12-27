import {time,cash,clamp} from './data.js'
import {nextSession,lastStart,joinUntil,restConflict,venues,trustCost,fine} from './training.js'
import {forecast,skies} from './climate.js'
import {afterSleep,duration,day} from './career.js'
import {btn,icon} from './ui.js'

// Wake on the minute shown by the clock, even when game time is fractional.
export function alarmTimes(c){
 const max=Math.floor(Math.min(c.date+720,c.next))
 const min=Math.min(max,Math.floor(c.date)+15)
 const now=Math.floor(c.date)
 const s=nextSession(c)
 const presets=[[now+90,'Kestir'],[now+480,'8 saat']]
 const early=s&&Math.floor(s.open>now+75?s.open-60:lastStart(c,s)-45)
 const dawn=now-now%1440+420+(now%1440>=420?1440:0)
 if(early>=min&&early<=max)presets.push([early,'İdman öncesi'])
 else if(dawn>=min&&dawn<=max)presets.push([dawn,'Sabah'])
 return {min,max,presets:presets.filter(([n])=>n>=min&&n<=max),start:clamp(now+480,min,max)}
}

function face(){
 const ticks=Array.from({length:60},(_,i)=>
  '<path transform="rotate('+i*6+')" stroke-width="'+(i%5?1:3)+'" d="M0 -89v'+(i%5?5:9)+'"/>').join('')
 const numbers=Array.from({length:12},(_,i)=>{
  const a=i*Math.PI/6
  return '<text x="'+68*Math.sin(a)+'" y="'+(5-68*Math.cos(a))+'">'+(i||12)+'</text>'
 }).join('')
 return '<svg class="dial" viewBox="-126 -145 252 278" aria-hidden="true">'+
  '<defs><linearGradient id="enamel" x2=".6" y2="1"><stop stop-color="#78bbb0"/><stop offset=".39" stop-color="#227569"/><stop offset="1" stop-color="#154040"/></linearGradient>'+
  '<radialGradient id="pearl" cx=".43" cy=".47" r=".57"><stop stop-color="#fff5d6"/><stop offset=".81" stop-color="#faedcd"/><stop offset="1" stop-color="#b59060"/></radialGradient></defs>'+
  '<g fill="url(#enamel)" stroke="#e3bb70" stroke-width="3">'+
  '<path d="M-45 83l-22 38h13l28-33m71-5 22 38H54L26 88M-50 -80l-29-39m129 39 29-39"/>'+
  '<path d="M-100-67q-8-39 41-56Q0-141 59-123q49 17 41 56" fill="none"/>'+
  '<path d="M-114 -73C-118-122-67-144-38-119Z M114-73C118-122 67-144 38-119Z"/>'+
  '<path d="M-12 -112v-7h24v7z" fill="#ecbd69"/><circle r="108"/><circle r="97" fill="url(#pearl)" stroke-width="5"/></g>'+
  '<g stroke="#204a46">'+ticks+'</g><g text-anchor="middle" fill="#173f40" font-family="Inter" font-size="16" font-weight="750">'+numbers+
  '<text y="-30" letter-spacing="2" font-size="8">LİMAN</text><text y="46" font-size="7" letter-spacing="1">NO. 27</text></g>'+
  '<g stroke="#1a4645" stroke-linecap="round"><path id="alarmHour" d="M0 9V-43" stroke-width="6"/><path id="alarmMin" d="M0 13V-76" stroke-width="4"/></g>'+
  '<circle r="6" fill="#ce5d39"/><circle r="2.3" fill="#fbe6b0"/></svg>'
}

export function alarmPage(c){
 const {min,max,start,presets}=alarmTimes(c)
 return '<section class="setAlarm" role="dialog" aria-label="Çalar saat">'+
  '<div class="clockFace">'+face()+'<p>Şimdi　<b>'+time(c.date)+'</b></p></div>'+
  '<div class="alarmBody">'+btn('close',icon('close'),'exitAlarm','Kapat')+
  '<small>KALKIŞ SAATİ</small><div id="ringAt" aria-live="polite"></div>'+
  '<div class="alarmTrack">'+btn('alarm:-15','−','','15 dakika geri')+
  '<input type="range" aria-label="Kalkış saati" id="wakeUp" min="'+min+'" max="'+max+'" value="'+start+'" step="1">'+
  btn('alarm:+15','+','','15 dakika ileri')+'</div>'+
  '<div class="alarmShortcuts">'+presets.map(([n,label])=>btn('alarm:at:'+n,label+'<b>'+time(n)+'</b>')).join('')+'</div>'+
  '<div class="alarmNeeds"></div><div class="alarmPlan"></div>'+
  btn('alarm:go','Saati kur ve uyu','ring')+'</div></section>'
}

export function refreshAlarm(root,c,at){
 const find=s=>root.querySelector(s)
 const range=find('#wakeUp')
 if(Number.isFinite(at))range.value=at
 const wake=Number(range.value),minutes=wake-c.date
 const needs=afterSleep(c,minutes),next=forecast({date:wake,climate:c.climate})
 find('#alarmMin').setAttribute('transform','rotate('+wake%60*6+')')
 find('#alarmHour').setAttribute('transform','rotate('+wake%720*.5+')')
 range.setAttribute('aria-valuetext',time(wake))
 find('#ringAt').innerHTML='<b>'+time(wake)+'</b><div>'+(day(needs)===day(c)?'Bugün':'Yarın')+' · '+duration(minutes)+
  '<small>'+skies[next.index]+' · '+next.degrees+'°</small></div>'
 for(const button of root.querySelectorAll('.alarmShortcuts button')){
  button.classList.toggle('marked',button.dataset.act==='alarm:at:'+wake)
 }
 find('.alarmNeeds').innerHTML=[['energy','bolt','Enerji'],['water','water','Su'],['food','food','Tokluk']].map(([id,key,name])=>
  '<span'+(needs[id]<18?' class="low"':'')+'>'+icon(key)+name+' <b>'+Math.round(needs[id])+'</b></span>').join('')
 const session=nextSession(c),risk=restConflict(c,minutes)
 let line='Maç saati · '+time(c.next)+'　'+duration(c.next-wake)+' kaldı'
 if(wake>=c.next)line='Uyandığında maç saati gelmiş olacak.'
 else if(session)line=venues[session.venue]+' · '+(day({date:session.open})===day(c)?'Bugün':'Gün '+(1+Math.floor(session.open/1440)))+
   ' '+time(session.open)+'–'+time(session.close)+'<br>Önerilen başlangıç '+time(lastStart(c,session))+'.'
 const missed=risk&&wake>=joinUntil(c,risk)
 if(risk)line=venues[risk.venue]+' · Önerilen başlangıç '+time(lastStart(c,risk))+
  (missed?'<br>Güven −'+trustCost+' · Maç ücretinden −'+cash(fine(c)):
    '<br>Katılım '+time(joinUntil(c,risk))+' saatine kadar açık.')
 const notice=find('.alarmPlan')
 notice.classList.toggle('risk',!!risk)
 notice.innerHTML=icon('calendar')+'<span>'+line+'</span>'
 const start=find('.ring')
 start.classList.toggle('risk',!!risk)
 start.textContent=missed?'İdmanı kaçıracaksın · Devam et':risk?'İdman geç bitebilir · Uyu':'Saati kur ve uyu'
 return minutes
}
