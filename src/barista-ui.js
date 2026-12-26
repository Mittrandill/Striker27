import {food,cash} from './data.js'
import {btn,icon} from './ui.js'
import {coffees,taps} from './drinks.js'
import {shop,shift,cupSize,cupsRemaining,shiftSize,priceFor,coffeeIssue,freeAfter} from './barista.js'

function coffeePrint(kind){
 const rim=['#663316','#402316','#d19550'][kind]
 const art=kind===2?'<path d="M32 21c9-8 17 5 0 13-17-8-9-21 0-13Zm-11 5Q17 37 32 39q15-1 11-13-3 9-11 10-8-1-11-10m10-6h2l-1 22Z" fill="#fff5db"/>':
  '<path d="M18 30a14 14 0 0 1 23-11m1 22a14 14 0 0 0 4-10" stroke="#fcc67d" stroke-width="2"/><circle cx="27" cy="22" r="2" fill="#f7c88e"/>'
 return '<svg class="cafeDrawing" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#eee0c2"/>'+
  '<circle cx="32" cy="32" r="26" stroke="#c49e68"/><circle cx="32" cy="34" r="21" fill="#bfa17d"/>'+
  '<path d="M48 22q13-1 8 7-4 4-7 4" stroke="#fff7dd" stroke-width="5"/>'+
  '<circle cx="32" cy="30" r="20" fill="#fffaeb"/><circle cx="32" cy="30" r="17" fill="'+rim+'"/>'+art+'</svg>'
}
const close=label=>btn('close',icon('close')+label,'leaveSea')
const tag=(k,title)=>'<div class="sceneLabel"><small>'+k+'</small><b>'+title+'</b></div>'
const button=(id,text,style='')=>btn('cafe:'+id,text,style)
export function cafeMenu(c){
 const profile=shop(c)
 const stamps=Array.from({length:freeAfter},(_,i)=>'<i class="'+(i<profile.beans?'earned':'')+'"></i>').join('')
 const card='<div class="coffeeCard"><span>'+stamps+'</span>'+(profile.beans>=freeAfter?'Bir kahve ikramımız':profile.beans+' / '+freeAfter+' · Altıncı kahve bizden')+'</div>'
 const row=(action,art,name,note,price)=>btn(action,art+'<span><b>'+name+'</b><small>'+note+'</small></span><b>'+(price?cash(price):'İkram')+'</b>','cafeRow')
 const order=coffees.map((v,i)=>row(i===0?'buy:7':'cafe:order:'+i,coffeePrint(i),v.name,v.label+' · 15 dk',priceFor(c,i))).join('')
 const sides=[5,6,4,8].map(i=>{
  const [name,price,min,,label]=food[i]
  return row('buy:'+i,'',name,label+' · '+min+' dk',price)
 }).join('')
 const shiftInfo=shift(c),issue=coffeeIssue(c)
 const shiftBtn=button('work',icon('bolt')+'<span>'+(cupsRemaining(c)?shiftInfo.served?'Vardiyaya dön':'Tezgâha geç':'Vardiya tamamlandı')+
  '<small>'+(issue||cupsRemaining(c)+' sipariş kaldı · Her biri 15 dk ve ₺55 + bahşiş')+'</small></span>'+icon('next'),'shiftBtn')
 return '<article id="cafeMenu"><section><div class="cafeCost">B E B E K　 /　1 9 8 7 <span>'+cash(c.cash)+'</span></div>'+
  '<div class="cafeSign"><i></i><h2>Kıyı Kahve</h2><i></i></div>'+card+order+shiftBtn+
  (profile.served?'<div class="cafeTotal">Bugün '+cash(shiftInfo.earned)+'　·　'+profile.perfect+' kusursuz servis</div>':'')+
  '<h3>Mutfaktan</h3>'+sides+btn('close','Menüyü kapat','cafeCancel')+'</section></article>'
}

export function barHUD(s){
 const label=s.work?'Tezgâh · '+(s.index+1)+' / '+shiftSize:'Kıyı Kahve'
 let ui=tag(label,s.ticket.name)+close(s.work?'Ayrıl':'Vazgeç')
 if(!s.work)return ui+'<div class="orderCall"><span>Bardağın hazırlanıyor</span><i></i></div>'
 const tapsUI=taps.map((name,i)=>button('select:'+i,'<span>'+name+'</span><b>0</b><i></i>','faucet')).join('')
 return ui+'<section class="barPanel"><div class="tapRow">'+tapsUI+'</div>'+
  '<div class="tapHelp"><span></span><b></b></div>'+
  '<div class="barActions">'+button('reset',icon('again')+'<span>Baştan</span>')+
  '<button data-key="Space"><kbd>Boşluk</kbd>Doldur</button>'+button('serve','<kbd>E</kbd>Sun')+'</div></section>'
}
export function updateBar(root,s){
 const delivering=s.phase!=='fill'
 if(!s.work){
  const call=root.querySelector('.orderCall')
  call.firstChild.textContent=delivering?'Kahven hazır':taps[s.tap]+' doluyor'
  call.lastChild.style.width=Math.min(100,s.age/(s.kind?4.62:3.49)*100)+'%'
  return
 }
 const panel=root.querySelector('.barPanel')
 if(!panel)return
 panel.hidden=delivering
 if(delivering)return
 const key=[s.tap,s.running,...s.levels.map(Math.round),s.canServe,s.full].join('/')
 if(s.lastHUD===key)return
 s.lastHUD=key
 panel.querySelectorAll('.faucet').forEach((b,i)=>{
  const target=s.goal[i],ml=s.levels[i]
  b.classList.toggle('selected',i===s.tap)
  b.classList.toggle('excess',ml>target+5)
  b.classList.toggle('accurate',!!target&&Math.abs(ml-target)<=4)
  b.setAttribute('aria-pressed',i===s.tap)
  b.querySelector('b').textContent=(target||ml?Math.round(ml)+' / '+target+' ml':'Gerekmez')
  b.querySelector('i').style.width=Math.min(100,ml/Math.max(1,target)*100)+'%'
 })
 const help=s.full?s.canServe?'Bardak doldu. Sunabilir veya baştan başlayabilirsin.':'Bardak dolu. Baştan dene.':
  s.target==null?'Ölçü tamam. Bardağı sun.':s.tap!==s.target?'A / D　'+taps[s.target]+' çıkışına geç.':
   'Basılı tut · '+s.goal[s.tap]+' ml’de bırak.'
 panel.querySelector('.tapHelp span').textContent=help
 panel.querySelector('.tapHelp b').textContent=Math.round(s.total)+' / '+cupSize+' ml'
 panel.querySelector('[data-act="cafe:serve"]').disabled=!s.canServe
}
export function receipt(c,s){
 const data=s.receipt,comment=['Ölçüsü biraz kaçmış.','Bir dahaki sefere biraz daha dengeli olsun.','Eline sağlık.','Tam sevdiğim gibi olmuş!'][data.stars]
 const issue=coffeeIssue(c)
 return tag('Kıyı Kahve · '+shift(c).served+' / '+shiftSize,issue?'Vardiya özeti':'Servis tamam')+close('Ayrıl')+
  '<section class="barPanel receipt"><p>“'+comment+'”</p><span>'+data.text+'</span>'+
  '<div><b>Bugün　'+cash(data.total)+'</b>'+(issue?btn('close','Tezgâhtan çık','nextDrink'):button('next','Sıradaki '+icon('next'),'nextDrink'))+'</div></section>'
}
