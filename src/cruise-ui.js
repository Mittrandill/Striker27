import {btn,icon} from './ui.js'
import {contacts,time,cash} from './data.js'
import {day} from './career.js'
import {postcard} from './shore-art.js'
import {face} from './portraits.js'
import {sailTimes,sailError,seaStory,fare,passage,cruiseTime} from './voyage.js'
import {sights} from './cruise.js'

const button=(id,label,style='',title='')=>btn('sail:'+id,label,style,title)
function punched(n){
 const code=String(n).padStart(6,'0')
 return '<span class="ticketCode">№ '+code+'</span>'
}
export function tickets(c,guest=-1,away=()=>false){
 const {sky,at,arrive,wait,closed}=sailTimes(c)
 const qty=guest===-1?1:2,issue=sailError(c,guest)
 const first=at>=(day(c)+1)*1440
 const pick=(i,picture,name,hint,locked=false)=>{
  const inner=picture+'<span><b>'+name+'</b><small>'+hint+'</small></span>'
  return locked?'<div class="passenger locked">'+inner+'</div>':
   button('seat:'+i,inner,'passenger'+(guest===i?' onboard':''))
 }
 const seats=contacts.map(([name],i)=>{
  if(away(i))return pick(i,face(i),name,'Şu an yolda',true)
  const met=c.dates['meet'+i]===day(c)
  const low=c.bonds[i]<20
  return pick(i,face(i),name,met?'Bugün görüştün':low?c.bonds[i]+' / 20 yakınlık':'Davet et',met||low)
 }).join('')
 const sequence=(c.shore.sailing?.count||0)+1
 return '<section class="tickets"><div class="seaPass"><div class="seaPrint">'+postcard(sky)+
  '<span>'+icon('anchor')+' ASTER İSKELESİ</span></div>'+
  '<div class="passText"><div><b>Bay 27</b>'+punched(sequence)+'</div>'+
  '<p>Köprünün altından geçip bu iskeleye dönüyoruz.</p></div>'+
  '<div class="passStub"><span>'+(first?'Yarın':'Kalkış')+'<strong>'+time(at)+'</strong></span>'+
  icon('arrow')+'<span>Dönüş<strong>'+time(arrive)+'</strong></span><i>'+passage+' dk</i></div></div>'+
  '<div class="ticketDesk"><header><h2>Yolcular</h2>'+btn('close',icon('close'),'','Gişeyi kapat')+'</header>'+
  '<p>Bir arkadaşını davet edebilirsin. Biletler senden.</p>'+
  '<div class="sailingList">'+pick(-1,'<i>'+icon('anchor')+'</i>','Tek başıma','1 bilet')+seats+'</div>'+
  '<div class="price"><span>'+qty+' × '+cash(fare)+'</span><strong>'+cash(qty*fare)+'</strong></div>'+
  '<small class="boardingNote">'+(issue||'Kalkışa '+Math.ceil(wait)+' dk · Cüzdanında '+cash(c.cash))+'</small>'+
  (!issue?button('board:'+guest,'Vapura bin'+icon('arrow'),'validate'):
   btn('close',closed?'Gişeden ayrıl':'Geri dön','validate dim'))+'</div></section>'
}

const action=(id,k,text)=>button(id,'<kbd>'+k+'</kbd>'+text)
export function voyageHUD(s){
 const exit=btn('close','<kbd>Esc</kbd>Karaya dön','sailEnd','Turu bitir ve iskeleye dön')
 if(s.boarding)return '<div class="aboard">'+exit+button('skip','<kbd>E</kbd>Güverteye geç '+icon('arrow'),'sailEnd deckSkip')+'</div>'
 const story=seaStory(s.trip)
 const friend=story?contacts[s.trip.guest][0]:''
 const chat=s.dialog?'<div class="boatChat"><b>'+friend+'</b><p>'+(s.reply||story[0])+'</p>'+
  (s.reply?'':action('reply:0','1',story[1])+action('reply:1','2',story[3]))+button('return','<kbd>E</kbd> Manzaraya dön','leaveChat')+'</div>':''
 return '<div class="aboard" data-glass>'+
  '<div class="sailHead">'+icon('anchor')+'<b>BAY 27</b><time></time><span></span><i></i></div>'+
  exit+
  (chat||'<div class="deckView">'+button('side:-1',icon('back'),'','Önceki açı · A')+
   button('auto','<b></b>','bridgeCam','Otomatik tur')+button('side:1',icon('arrow'),'','Sonraki açı · D')+'</div>'+
   '<div class="deckKeys">'+action('speed','R',s.rate+'×')+action('toss','F','Simit at <span></span>')+(friend?action('talk','E',friend+' ile konuş'):'')+
   btn('coast:snap',icon('shutter')+'Fotoğraf','','Fotoğraf çek · Boşluk')+'</div>')+'</div>'
}
export function cruiseInfo(el,s){
 const label=[s.boarding,s.dialog,s.reply,s.rate].join(':')
 if(s.hud!==label||el.firstChild!==s.element){
  el.innerHTML=voyageHUD(s)
  s.hud=label;s.element=el.firstChild
  if(s.dialog)el.querySelector('.boatChat button').focus({preventScroll:true})
 }
 if(s.boarding)return
 const at=time(s.sky.date),r=el.querySelector('.sailHead time')
 if(at!==r.textContent)r.textContent=at
 const remaining=Math.ceil((cruiseTime-s.elapsed)/(s.dialog||s.toss!=null?1:s.rate))
 const status=el.querySelector('.sailHead span'),labelTime=s.dialog?'Sohbet':s.toss!=null?'Martılar':remaining+' sn'
 if(status.textContent!==labelTime)status.textContent=labelTime
 el.querySelector('.sailHead i').style.transform='scaleX('+s.elapsed/cruiseTime+')'
 if(s.dialog)return
 const film=el.querySelector('.deckView'),keys=el.querySelector('.deckKeys')
 film.hidden=keys.hidden=s.toss!=null
 const view=film.querySelector('b'),place=(s.spot?'':'Tur · ')+sights[s.angle]
 if(view.textContent!==place)view.textContent=place
 const talk=el.querySelector('[data-act="sail:talk"]')
 if(talk)talk.hidden=!s.canTalk
 const feed=el.querySelector('[data-act="sail:toss"]'),pieces=feed.querySelector('span')
 feed.hidden=!s.canFeed
 const n='×'+(3-s.trip.gulls)
 if(pieces.textContent!==n)pieces.textContent=n
}
