import {btn,icon} from './ui.js'
import {cash} from './data.js'
import {forecast} from './climate.js'
import {clothes,owns,wearing} from './wardrobe.js'

const control=(id,title,body,css='')=>btn('coast:'+id,body,css,title)
function sample(c,s,o,i){
 const tint=o.colors.join(',')
 const label=o.name+(owns(c,o)?'':o.price?' · '+cash(o.price):' · Hediye')
 return control('try:'+i,label,'<span style="background:linear-gradient(110deg,'+tint+')">'+icon('shirt')+'</span>',
  'thread'+(s.index===i?' chosen':'')+(wearing(c)===o.id?' dressed':''))
}
export function fittingMenu(c,s){
 const o=clothes[s.index],available=owns(c,o)
 const status=wearing(c)===s.id?'Üzerinde':available?'Askında':o.hint?'Hediye':'Tribün Spor · '+cash(o.price)
 const choose=available?control('wear','Giy',wearing(c)===s.id?'Böyle kalsın':'Giy','putOn'):
  o.hint?'<div class="gift">'+o.hint+'</div>':s.store?control('wear','Satın al ve giy','Satın al ve giy　'+cash(o.price),'putOn'):
   control('boutique','Tribün Spor’u göster',icon('pin')+' Mağazayı göster','putOn')
 return '<section id="fitting" aria-label="Kıyafet seçimi">'+
  '<header>'+icon('shirt')+'<b>'+(s.store?'Tribün Spor':'Askılık')+'</b><span>'+cash(c.cash)+'</span>'+btn('close',icon('close'),'','Vazgeç')+'</header>'+
  '<div class="weatherTag">'+forecast(c).label+'</div>'+
  '<div class="tryOn"><div class="sampleTitle">'+control('change:-1','Önceki kombin',icon('back'))+
  '<div aria-live="polite"><small>'+status+'</small><strong>'+o.name+'</strong></div>'+control('change:1','Sonraki kombin',icon('arrow'))+'</div>'+
  '<p>'+o.description+'</p>'+
  '<nav>'+clothes.map((v,i)=>sample(c,s,v,i)).join('')+'</nav></div>'+
  '<div class="fitControls">'+control('spin:-1','Sola dön','↶')+control('zoom','Kamera mesafesi',s.close?'Tam boy':'Yakından')+control('spin:1','Sağa dön','↷')+choose+'</div></section>'
}
