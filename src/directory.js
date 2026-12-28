import {byId} from './cast-list.js'
import {btn,icon,badge} from './ui.js'
import {headshot} from './portraits.js'
import {directory,newsFor} from './encounters.js'

const close=()=>btn('close',icon('close'),'mailClose','Kapat')
const back=action=>btn(action,icon('back'),'mailBack','Geri')
const tabs={all:'Herkes',town:'Kasaba',league:'Lig',known:'Tanıştıklarım'}
export function contactList(c,tab,query){
 const results=directory(c,tab,query)
 return '<div class="listCount">'+results.length+' kişi</div>'+results.map(p=>{
  const known=c.encounters?.[p.id]
  const info=newsFor(c,p.id)?'<em>Haber var</em>':known?'<em class="seen">'+(known.here?'Yüz yüze':'Tanıştın')+'</em>':''
  return btn('contact:'+p.id,headshot(p.id)+'<span><b>'+p.name+'</b><small>'+p.job+' · '+p.place+'</small></span>'+
   info+icon('next'),'personRow')
 }).join('')+(results.length?'':'<p class="emptyList">'+(query?'Bu aramayla eşleşen kimse yok.':'Birini seçip tanıştığında burada göreceksin.')+'</p>')
}
export function addressBook(c,tab,query){
 return '<article class="device messenger addressBook" aria-label="Kişi rehberi">'+
  '<div class="mailTop">'+back('phone')+'<h2>Rehber</h2>'+close()+'</div>'+
  '<label class="personSearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>'+
  '<input type="search" id="personQuery" placeholder="Ad, meslek, adres veya yer ara" aria-label="Rehberde ara" autocomplete="off" maxlength="64"></label>'+
  '<div class="bookFilters">'+Object.entries(tabs).map(([key,name])=>
   '<button data-act="directory:'+key+'" aria-pressed="'+(tab===key)+'">'+name+'</button>').join('')+'</div>'+
  '<div class="mailScroll" id="personList">'+contactList(c,tab,query)+'</div></article>'
}
export function lifeStory(id,thread,local,available,today=''){
 const p=byId.get(id)
 const {page,line,note,options,choice,link,ready,birthplace,voice,memory,shared,echo}=thread
 const go=(step,text,css='storyNext')=>btn('storyline:'+id+':'+step,text,css)
 const question=page==='question',past=page==='past',next=page==='news'
 const roots=page==='roots',future=page==='future',profile=!local&&past
 const duo=thread.duo?.met&&thread.duo
 const stage=thread.onSand?'Kumda 2’ye 2':duo?duo.title:page==='hello'?(note.visits===1?'Tanışma':'Yeniden karşılaştınız'):page==='tip'?'Mahalleden bir öneri':memory?memory.title:roots?birthplace+' yılları':future?'Bundan sonrası':past?'Hayat hikâyesi':
  next?'Son konuşmanızdan beri':question?'Sana bir sorum var':'Sohbet'
 const who='<h2>'+p.name+'</h2><small>'+p.age+' yaşında · '+p.job+'</small><small>'+p.place+'</small>'
 const label=profile?'<h2>Kişi kartı</h2>':'<div class="storyWho">'+headshot(id)+'<div>'+who+'</div></div>'
 const portrait=profile?'<div class="storyPortrait"><div>'+headshot(id)+(p.club!=null?badge(p.club):'')+'</div>'+who+'</div>':''
 const know=byId.get(link)
 const connection=know&&!local&&(choice||future)?btn('contact:'+link,headshot(link)+'<span><small>Tanıdığı biri</small><b>'+
  know.name+'</b></span>'+icon('next'),'personRow reference'):''
 const said=choice&&(next||page==='answer')?'<div class="storyOwn">'+(next?'O gün şöyle demiştin':'Sen')+'<q>'+choice[0]+'</q></div>':''
 const social=id>=320&&id<=325?btn('friend:'+(id-320),icon('envelope')+'Mesajlar ve buluşmalar','storyLink'):''
 const resume=go(choice?ready?'news':'answer':'question',choice?ready?'Anlattığın şey nasıl sonuçlandı?':'Son konuşmamız':'Aklında bir şey mi var?')
 const tip=go('tip','Buralarda ne önerirsin?','response')
 const start=go('past','Senin hikâyeni merak ediyorum.','storyLink')
 const other=echo&&next?btn(echo.action,icon('people')+echo.who+' ile bunu konuş','storyNext'):''
 const ask=shared.map(m=>btn(m.action,m.from+' bana anlattı. Sen ne hatırlıyorsun?','response')).join('')
 const listen=duo&&thread.together&&page==='hello'?btn('hearFriend:'+duo.id,icon('people')+'Sen ne diyorsun, '+duo.name+'?','storyNext'):''
 const beach=thread.onSand?btn(thread.sand.action,icon('next')+thread.sand.label,'storyNext'):
  thread.sand?go('sand',thread.sand.round?'Plaj maçını hatırlıyor musun?':'Plajda maç mı var?','response'):''
 const moment=thread.onSand&&thread.sand.moment&&page!=='sandPlay'?go('sandPlay',thread.sand.moment.ask,'response'):''
 const picture=thread.onSand&&thread.sand.picture?btn('coast:frame:'+thread.sand.picture,icon('gallery')+'Birlikte çekildiğimiz fotoğraf','response'):''
 const context=duo&&page==='side'?'<div class="previousLine">'+duo.name+' · '+duo.reply+'</div>':question?'<div class="previousLine">'+thread.past+'</div>':''
 let reply
 if(question&&!choice)reply=options.map(([text],i)=>btn('opinion:'+id+':'+i,'<kbd>'+(i+1)+'</kbd><span>'+text+'</span>','response')).join('')
 else if(page==='hello'||page==='side'||page==='sand'||page==='sandPlay')reply=listen+moment+beach+picture+ask+resume+tip+start+go('roots','Nerede büyüdün?','storyLink')
 else if(memory)reply=btn('contact:'+memory.source,memory.from+' ile konuş','storyNext')+start+resume
 else if(page==='tip')reply=btn(voice.action,icon(voice.action.startsWith('target:')?'pin':'next')+voice.label,'storyNext')+resume+start
 else if(past)reply=ask+resume+beach+go('roots','Seni biraz daha tanımak isterim','response')+tip
 else if(roots)reply=go('future','Şimdi ne yapmak istiyorsun?')+resume
 else if(future)reply=resume+go('past','İlk anlattığına dönelim','storyLink')
 else reply=other+ask+beach+(page==='answer'&&!ready?btn('story',icon('book')+'Görevlerde gör','storyNext'):'')+tip+go('past','Hikâyeni yeniden anlat','storyLink')+go('roots','Seni biraz daha tanımak isterim','storyLink')+
  (choice?go(question?(ready?'news':'answer'):'question',question?'Son cevabın':'Konuşmayı hatırla','storyLink'):'')
 return '<article class="device messenger lifeStory'+(local?' inPerson':'')+'" aria-label="'+p.name+' ile sohbet">'+
  '<div class="mailTop">'+(local?'':back('bookBack'))+label+close()+'</div>'+
  '<div class="mailScroll">'+portrait+(profile?today:'')+'<div class="storyStage">'+stage+'</div>'+
  context+said+'<div class="theirWords" aria-live="polite">'+line+'</div>'+
  (question&&choice?'<div class="storyOwn">Sen<q>'+choice[0]+'</q></div><div class="theirWords">'+choice[1]+'</div>':'')+
  (page==='answer'&&!ready?'<small class="nextDay">Yarın tekrar konuşup ne olduğunu öğrenebilirsin.</small>':'')+
  '<div class="storyOptions">'+reply+'</div>'+connection+
  social+(available&&!local?btn('locatePerson:'+id,icon('pin')+'Konumunu göster','storyLink'):'')+
  '<div class="storyEnd"><small>İlk sohbet · '+(note.first+1)+'. gün</small>'+
  btn(local?'close':'bookBack',local?'Görüşürüz':'Rehbere dön','storyLink')+'</div></div></article>'
}
