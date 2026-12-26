import {btn,icon} from './ui.js'
import {unreadShopCards,postbag,mailTime} from './keepsakes.js'
import {contacts,cash,time} from './data.js'
import {duration,day} from './career.js'
import {pots} from './kayak.js'
import {crafts,remaining,availablePot,bagSize,glass,glassLimit,paddleTime} from './blue-hour.js'
import {studio,workFee,lampLocation,glazes,motifs,lampById,cleanName,workMinutes,firingTime,kilnLeft} from './throwing.js'
import {trading,opening} from './shops.js'
import {publicHooks,lightingHours} from './evening.js'
import {promiseOf,newReplies,conversations} from './evening-stories.js'
import {lampPrint} from './evening-ui.js'
import {orders,ordersDone,artisanGoal,findOrder,pinnedOrder,materials,spec,samples,usedBy,saleIssue,displayMinutes} from './commissions.js'

export const blueHelp={
 shops:['Mavi Saat','Vitrin ışıkları'],order:['Vitrin ışıkları','Esnafın notu'],
 blue:['Bebek · Deniz camı','Mavi Saat'],guide:['Mavi Saat','Ustanın notları'],
 promises:['Mavi Saat','Verdiğim sözler'],lamps:['Mavi Saat','Fenerlerim'],lamp:['Mavi Saat','Fenerin hikâyesi']
}

const jump=(id,text,style='paperLink')=>btn('coast:'+id,text,style)
const go=(id,mark,label,details)=>jump(id,mark+'<span>'+label+'<small>'+details+'</small></span>'+icon(id.startsWith('way:')?'pin':'next'))
const back=()=>jump('blue','Mavi Saat’e dön','paperBack')
const portrait=i=>'<i class="face" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></i>'
const seed={r:[97,113,130,131,118,94,70,74,86],beads:[1,2,0],glaze:4,motif:0}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
// Original two-ink skyline with a third, changing plate for the player's
// own lantern. Reuse the silhouette from the invitation and collection.
export function duskPrint(c,n){
 const m=crafts(c)
 const p=lampById(c,n)||m.studio?.piece||m.lamps[0]||seed
 const gold='#ffdc94',night='#092f41'
 const lights=repeat(34,i=>'<circle cx="'+(i*13)+'" cy="116" r="1.6"/>')
 const stars=repeat(29,i=>'<circle cx="'+(17*i*i%421)+'" cy="'+(i*43%87)+'" r="'+(i%3===2?1.3:.78)+'"/>')
 const cables=repeat(23,i=>'M'+(22+14*i)+' '+(55+48*Math.sin(i*Math.PI/22)).toFixed(1)+'V115')
 const waves=repeat(61,i=>'M'+(i*87%436)+' '+(168+(i*37%97))+'h'+(8+(i*19%28)))
 const reflections=repeat(26,i=>'M'+(276+(i*127%34)-i%7*3)+' '+(165+3.7*i)+'h'+(4+i*19%23))
 return '<svg class="shorePrint" aria-label="Gün batımında Boğaz" viewBox="0 0 430 260" preserveAspectRatio="xMidYMid slice">'+
  '<defs><linearGradient id="twilight" x2="0" y2="1"><stop stop-color="#103246"/><stop offset=".44" stop-color="#43628c"/><stop offset=".84" stop-color="#ea8963"/><stop offset="1" stop-color="#ffce83"/></linearGradient></defs>'+
  '<path fill="url(#twilight)" d="M0 0h430v164H0z"/><g fill="'+gold+'">'+stars+'<circle cx="289" cy="114" r="29"/></g>'+
  '<path fill="#ec9978" d="M201 83h73l-41 4zm64 9h46l8 -5h56l-34 8zM0 65h91l-20 5H0z"/>'+
  '<path fill="#324e6b" d="M0 114q37-67 97-1t122 18q43-11 83 1t128-41v78H0z"/>'+
  '<path fill="none" stroke="'+night+'" d="'+cables+'"/>'+
  '<path fill="none" stroke="'+night+'" stroke-width="3" d="M0 84L22 55Q176 151 330 55Q396 113 430 111"/>'+
  '<path stroke="'+night+'" stroke-width="7" d="M0 116H430M22 51V161M330 51V161"/><g fill="'+gold+'">'+lights+'</g>'+
  '<path fill="'+night+'" d="M0 99l12 34 19-5 44 16 5-24 3 24h13l8-6 9 6h37l50-11 19 13 48 7 17-5 19 2 30-18 8-23 4 18 22-5 16-15 47-12v76H0z"/>'+
  '<path stroke="'+gold+'" stroke-width="4" stroke-dasharray="4 7 8 2 3 11" d="M0 154H430M82 147h95M340 136h71"/>'+
  '<path fill="#1a5667" d="M0 161h430v99H0z"/><path stroke="#8fc4be" opacity=".53" stroke-width="2" d="'+waves+'"/>'+
  '<path stroke="'+gold+'" stroke-width="2.6" d="'+reflections+'"/>'+
  '<path fill="'+night+'" d="M46 239l23-40 61-5 88 66H0zM430 208l-87 52h87z"/>'+
  '<path stroke="'+night+'" stroke-width="6" d="M0 24l168-28M97 0v44"/>'+
  '<g transform="translate(18 30)">'+lampPrint(p).replace('class="printLamp"','').replace('<svg ','<svg x="0" y="0" width="160" height="160" ').replace(/<circle[^>]+\/>/,'')+'</g>'+
  '<path fill="'+night+'" d="M145 215Q216 223 298 209L278 224Q202 238 153 220Z"/>'+
  '<path stroke="#ed9163" stroke-width="4" fill="none" d="M143 214Q216 228 298 208"/>'+
  '<path fill="'+night+'" d="M207 217l1-21q11-9 20 0l4 21zm12-25a7 8 0 1 0-.1 0Z"/>'+
  '<path stroke="'+night+'" stroke-width="4" d="M181 178l70 46"/><path stroke="#ed9163" stroke-width="7" d="M175 174l14 10m58 37 10 6"/>'+
  '<path fill="none" stroke="#ffe6b7" stroke-width="3" d="M175 48q11-3 17 5 5-11 16-10M204 66q7-2 13 4 3-8 12-7"/></svg>'
}

export function blueLink(c){
 const m=crafts(c),replies=newReplies(c)
 const open=contacts.filter((_,i)=>promiseOf(c,i)).length
 const request=pinnedOrder(c)
 const line=replies?replies+' yeni not · Verdiğim sözler':
  m.studio?kilnLine(c):request?request.shop.name+' · '+(samples(c,request).length?'Çizimin hazır':request.title):m.draft?'Çarkta yarım kalan bir fenerin var':
  open?open+' söz · '+m.lamps.length+' fener':m.lamps.length?'Fenerlerim · Kıyıda buluşma':
  bagSize(c)?bagSize(c)+' deniz camı · Çarkın hazır':'Kanoyla deniz camı topla, kendi fenerini yap'
 return go('blue',lampPrint(m.lamps[0]||m.studio?.piece||seed),'Mavi Saat',line)
}
export function kilnLine(c){
 const m=crafts(c)
 const left=kilnLeft(c)
 if(left)return cleanName(m.studio.piece.name)+' · '+duration(Math.ceil(left))+' sonra soğur'
 return cleanName(m.studio.piece.name)+(trading(studio,c.date)?' · Teslim alabilirsin':' · Hazır, dükkân kapalı')
}
export function studioAt(c){
 const m=crafts(c)
 if(!m.studio)return
 const at=Math.max(m.studio.ready,c.date)
 const [start,end]=studio.hours
 const today=Math.floor(at/1440)*1440
 return at>=today+end*60?today+1440+start*60:Math.max(today+start*60,at)
}
function glassStrip(m){
 return '<div class="glassStrip">'+glass.map(({name,hex,ink},i)=>'<span style="color:'+ink+'"><i style="background:'+hex+'"></i>'+name+' <b>'+m.glass[i]+'</b></span>').join('')+'</div>'
}
export function bluePage(c){
 const m=crafts(c),left=remaining(c),fee=workFee(c),total=bagSize(c)
 const unread=newReplies(c),open=contacts.filter((_,i)=>promiseOf(c,i)).length
 const request=pinnedOrder(c)
 const sub=m.studio?kilnLine(c):m.draft?'Taslağını tamamla · '+opening(studio):
  !total?'En az bir cam parçası getir · '+opening(studio):'Çarka geç · '+opening(studio)+' · '+(fee?cash(fee):'İlk fener ücretsiz')
 const intro=m.studio?'“Çamurun rengi soğurken açılır. Ben buradayım, sen biraz dolaş.”':
  !total&&!m.serial?'“Deniz o sivri uçları törpüleyene kadar kaç yaz geçiyor bilir misin? Bana bir parça getir.”':
   m.serial?'“Her fenerin ışığı ayrı düşer suya. Bu akşam kiminle yakacaksın?”':'“Parmağınla biraz bastır. Elini çektiğin çizgide ışık kırılacak.”'
 const way=(n,key,label,hint)=>go('way:'+key,'<i class="plateNo">'+n+'</i>',label,hint)
 const count=ordersDone(c),post=unreadShopCards(c)
 const available=orders.filter(o=>!m.signs?.[o.id]&&samples(c,o).length).length
 const windowNote=available?available+' dükkâna uygun çizimin var':count?count+' / '+orders.length+' dükkân · '+cash(m.royalties)+' kazandın':
  orders.length+' esnaf çizim bekliyor · '+cash(orders[0].price)+' – '+cash(orders.at(-1).price)
 const shops=go('shops',shopPrint(request||orders[0]),'Vitrin ışıkları',windowNote)
 const replies=go('promises',icon('envelope'),'Verdiğim sözler',unread?unread+' yeni not':open?open+' sözün var · Süre sınırı yok':'Arkadaşlarla akşam sohbetleri')
 return '<p class="inkNote">'+intro+' <small>— Nermin Usta</small></p>'+
  (post?go('post:shop',icon('envelope'),'Esnaf postası · '+post+' yeni kart',c.place==='home'?'Girişteki kartları incele':'Evini işaretle'):'')+
  (unread||open?replies:'')+(request?go('order:'+request.id,shopPrint(request),request.shop.name,(samples(c,request).length?'Çizim hazır · ':'')+request.title+' · Takipte'):total||m.serial?shops:'')+glassStrip(m)+
  way(1,'kayak','Bebek Plajı · Kano',left+' / '+pots.length+' sepet hazır · '+paddleTime+' dk · Ücretsiz')+
  way(2,'kiln','Toprak Atölye · Gar',sub)+
  way(3,'evening','Kıyıda buluşma',lightingHours.map(time).join(' – ')+' · '+(m.lamps.length?'Fenerini seç, bir arkadaşını çağır':'Kendi fenerini getir'))+
  '<div class="blueLinks">'+jump('lamps',icon('gallery')+'Fenerlerim · '+m.lamps.length,'inkLink')+
  jump('guide',icon('book')+'Ustanın notları','inkLink')+'</div>'+
  (request||!total&&!m.serial?shops:'')+
  (unread||open?'':replies)+jump('journal','Bugüne dön','paperBack')
}
export function guide(c){
 const m=crafts(c)
 const spots=pots.map((p,i)=>{
  const ready=availablePot(c,i)
  const mark=ready?glass[p.glass].name:m.visited[i]===day(c)?'Alındı':'Çanta dolu'
  return '<small style="color:'+(ready?glass[p.glass].ink:'#677265')+'"><b>'+(i+1)+'　'+p.name+'</b>'+mark+'</small>'
 }).join('')
 return '<h3>Kıyıdaki sepetler</h3><p>Plajda E ile kanoya bin. W ile kürek çek, C ile hedefi değiştir. Q ile yön yardımını açıp kapat. Sepetin yanında durunca E ile ipi çek. Dönüşte plajda E ile yanaş.</p>'+
  '<div class="blueSpots">'+spots+'</div><p>Sepetler her sabah dolar. Her renkten '+glassLimit+' parça taşıyabilirsin.</p>'+glassStrip(m)+
  jump('way:kayak','Kanoyu göster','inkLink')+
  '<h3>Camla toprağı birleştir</h3><p>Garın yanında çarka geç. Parmağınla sürükle veya W ve S ile yüksekliği, A ve D ile genişliği ayarla. E ile sır ve desene geç. En az bir sıra cam diz, adını yaz ve fırına ver.</p>'+
  '<p>Çalışma '+workMinutes+' dk, soğuma '+firingTime+' dk sürer. İlk fener ücretsiz, sonrakiler ₺65. Fırına vermeden çıkarsan taslağın kalır.</p>'+
  jump('way:kiln','Atölyeyi göster','inkLink')+
  '<h3>Hava kararırken</h3><p>Fenerini evde girişin yanına asabilir veya sahile götürebilirsin. Kıyıda E tuşuna basılı tutup fitili yak. Birlikte fotoğraf çekmek için boşluk tuşuna bas.</p>'+
  '<p>Bir akşamda bir arkadaşını çağırabilirsin. Yakınlık en az 15 olmalı. Verdiğin sözleri dilediğin zaman tutabilirsin.</p>'+
  jump('way:evening','Buluşma yerine git','inkLink')+
  '<h3>Bir dükkânı aydınlat</h3><p>Bir esnafın notunu takibe al. Kano seni gereken renklere yönlendirir. Çarkta şartları sağlayınca notta birer işaret belirir.</p>'+
  '<p>Fenerin hazır olduğunda çalışma saatlerinde tezgâha git. T ile çizimini göster, E ile anlaş. Esnaf vitrini için bir kopya yaptırır. Fenerin sende kalır.</p>'+
  jump('shops','Vitrin işlerine bak','inkLink')+back()
}

export function promises(c){
 const m=crafts(c)
 const todo=[],notes=[]
 for(const [i,[name]] of contacts.entries()){
  const p=m.friends[i],active=promiseOf(c,i)
  if(!p)continue
  if(active)todo.push(go('way:'+active.where,portrait(i),name+' · '+active.title,active.job))
  for(const id of p.finished){
   const offer=conversations[i].choices.find(o=>o.id===id)
   if(!offer)continue
   const when=p.note?.id===id?p.note.date:m.evenings.find(e=>e.i===i&&conversations[i].choices[e.choice]?.id===id)?.kept
   const date=when!=null?(Math.floor(when/1440)+1)+'. gün · '+time(when):'Sözünü tuttun'
   notes.push([when||0,'<section class="blueLetter"><div class="paperLink">'+portrait(i)+
    '<span>'+name+'<small>'+offer.title+'</small></span><small>'+date+'</small></div><p>“'+offer.done+'”</p></section>'])
  }
 }
 const empty='<p class="inkNote">'+(notes.length?'Tuttuğum sözlerin notlarını biriktiriyorum.':'Birlikte fener yakarken konuştuğumuz küçük şeyleri buraya yazacağım.')+'</p>'
 return (todo.length?'<small class="seaStamp">Süre sınırı yok · '+todo.length+' söz</small>'+todo.join(''):empty)+
  (notes.length?'<h3>Gelen notlar</h3>'+notes.sort((a,b)=>b[0]-a[0]).map(n=>n[1]).join(''):'')+
  jump('way:evening','Sahilde buluş','inkLink')+back()
}
export function collection(c,n){
 const m=crafts(c),total=m.lamps.length
 const start=Math.floor(Math.max(0,m.lamps.findIndex(p=>p.id===Number(n)))/6)*6
 const link=(n,label)=>m.lamps[n]?jump('lamps:'+m.lamps[n].id,label,'inkLink'):''
 const list=m.lamps.slice(start,start+6).map(p=>go('lamp:'+p.id,lampPrint(p),cleanName(p.name),
  lampLocation(m,p.id)+' · '+glazes[p.glaze].name+' · '+motifs[p.motif])).join('')
 const waiting=m.studio?go('way:kiln',lampPrint(m.studio.piece),'Atölyede',kilnLine(c)):''
 return waiting+(total?'<small class="seaStamp">'+total+' fener · '+(m.nights||0)+' akşam</small>'+list+
  '<div class="blueLinks">'+link(start-6,'Önceki')+link(start+6,'Sonraki')+'</div>':
  '<p>İlk fenerini teslim aldığında adı, şekli ve buluşmalarınız burada kalacak.</p>'+
  jump('guide','Ustanın notlarına bak','inkLink'))+back()
}
export function lampCard(c,n){
 const m=crafts(c),p=lampById(c,n)
 if(!p)return collection(c)
 const hung=m.hung.includes(p.id)
 const evenings=m.evenings.filter(e=>e.id===p.id)
 const desc=glazes[p.glaze].name+' · '+motifs[p.motif]+' · '+(p.made+1)+'. gün'
 const line=hung?'Eve götürmek için sahilde “Askıdan al”ı seç. Sırada '+publicHooks+' fenerden fazlası olduğunda en eskisi çantana gelir.':
  'Evin girişindeki askıda E ile fenerini değiştir. Sahile gittiğinde aynı fenerle buluşabilirsin.'
 const display='<div class="paperLink lampPortrait">'+lampPrint(p)+'<span>'+cleanName(p.name)+'<small>'+desc+'</small><small>'+
  p.beads.map(i=>glass[i].name).join(' · ')+'</small></span><b>'+lampLocation(m,p.id)+'</b></div>'
 const shop=usedBy(c,p.id)
 const pack=m.carry===p.id
 const carry=pack?jump('carry:0','Çantaya koy','inkButton'):
  !hung&&(p.id!==m.home||c.place==='home')?jump('carry:'+p.id,'Eline al','inkButton'):''
 const history=evenings.map(e=>{
  const guest=contacts[e.i]?.[0]
  const promise=conversations[e.i]?.choices[e.choice]
  return '<div class="paperLink">'+(guest?portrait(e.i):icon('anchor'))+'<span>'+(guest||'Tek başıma')+
   (promise?'<small>'+promise.title+(e.kept!=null?' · Sözümü tuttum':'')+'</small>':'')+'</span><small>'+(e.day+1)+'. gün · '+time(e.at)+'</small></div>'
 }).join('')
 return display+(shop?jump('order:'+shop.id,shop.shop.name+' vitrininde','inkLink'):'')+'<p>'+(pack?'F ile ışığı açıp kapat. G ile çantaya geri koy. Ellerin doluyken feneri otomatik kaldırırsın.':line)+'</p>'+carry+'<div class="blueLinks">'+jump('way:evening',icon('pin')+'Sahile git','inkLink')+
  (hung||c.place==='home'?'':jump('way:home',icon('home')+'Eve git','inkLink'))+'</div>'+
  (history?'<h3>Son buluşmalar</h3>'+history:'')+jump('lamps:'+p.id,'Fenerlerime dön','paperBack')
}

function shopPrint(order){
 const cloth=order.shop.color
 const first=glass[order.colors[0]].hex
 return '<svg class="doodle" aria-hidden="true" viewBox="0 0 64 56"><path fill="#edc990" stroke="#493924" d="M8 13h48v36H8z"/>'+
  '<path fill="'+cloth+'" d="M4 47h56v5H4zM10 6h44l6 14H4zm2 17h15v23H12zm18 0h22v23H30z"/>'+
  '<path fill="#86b6ad" d="M14 26h11v14H14zm18 0h18v17H32z"/>'+
  '<path stroke="#ffe3ad" stroke-dasharray="6.2 5" stroke-width="7" stroke-linecap="round" d="M8 19h49"/>'+
  '<path stroke="'+cloth+'" stroke-width="4" stroke-dasharray="5 6" d="M6 19h52"/><path stroke="#81441f" d="M41 25v11"/>'+
  '<circle cx="41" cy="34" r="6" fill="'+first+'" stroke="#754626"/><path fill="#fdf5d9" d="m20 26-6 6v4l10-10z"/></svg>'
}
export function orderBook(c){
 const m=crafts(c),count=ordersDone(c)
 const finished=count===orders.length
 const intro=finished?'Saffet Reis’ten bir not var.':count>=artisanGoal?'Evdeki askılıkta fenerini Mavi Saat tişörtüne basabilirsin. Beşinci vitrin için Saffet Reis’in bir sürprizi var.':
  'Üç vitrine çizim ver, kendi baskılı tişörtünü al. Beşincide Saffet Reis’in bir sürprizi var. Her çizim tek vitrinde kullanılır. Asıl fener sende kalır.'
 const gift=finished?'<section class="blueLetter"><p>“Esnaf bir akşam dükkânı erken kapatıp kayıkhaneye geldi. Herkes bir renk sürdü. Duru’yu bir de böyle gör.”</p><small>— Saffet Reis</small>'+
  jump('inlay',icon('anchor')+(m.plain?'Beş renkli kaplamayı tak':'Sedir kaplamaya dön'),'inkLink')+'</section>'+
  jump('way:kayak','Kanonu gör','inkButton'):''
 const received=postbag(c).filter(card=>!card.visit).length
 const cards=received?go('post:shop',icon('envelope'),'Esnaf postası · '+received+' / '+orders.length,c.place==='home'?'Kartlara bak':'Kartların evde · Rotayı göster'):''
 const links=orders.map(o=>{
  const stamp=m.signs?.[o.id]
  const p=stamp&&lampById(c,stamp.id)
  const ok=!p&&samples(c,o).length
  const label=p?'Vitrinde':ok?'Hazır':cash(o.price)
  return jump('order:'+o.id,shopPrint(o)+'<span>'+o.shop.name+
   '<small>'+(p?cleanName(p.name)+' · '+(Math.floor(stamp.at/1440)+1)+'. gün':
    (o.id===m.tracking?'Takipte · ':'')+o.title)+'</small></span><b class="'+(ok||p?'has':'')+'">'+label+'</b>')
 }).join('')
 return '<small class="seaStamp">'+count+' / '+orders.length+' vitrin · '+cash(m.royalties||0)+' kazandın</small>'+
  '<p>'+intro+'</p>'+gift+cards+links+back()
}
export function orderPage(c,near,id){
 const m=crafts(c),order=findOrder(id)
 if(!order)return orderBook(c)
 const here=near.shop===order.shop,tracking=m.tracking===id
 const sign=m.signs?.[id],shown=sign&&lampById(c,sign.id)
 const title='<div class="paperLink">'+shopPrint(order)+'<span>'+order.shop.name+'<small>'+opening(order.shop)+
  '</small></span><b>'+(sign?'Vitrinde':cash(order.price))+'</b></div>'
 const back=jump('shops','Tüm vitrinler','paperBack')
 const route=jump('way:'+id,icon('pin')+order.shop.name+' rotası','inkButton')
 if(shown){
  const arrived=c.date>=mailTime(sign)
  const note=sign.read?'“'+order.installed+'”':arrived?'Evine bir kart bıraktılar. Girişteki fener askısına bak.':
   'Vitrin hazır. Esnafın kartı '+(Math.floor(mailTime(sign)/1440)+1)+'. gün saat 07.00’de evinde olacak.'
  return title+'<p class="inkNote">'+note+'</p>'+
   go('lamp:'+shown.id,lampPrint(shown),cleanName(shown.name),'Bir kopyası vitrinde · '+(Math.floor(sign.at/1440)+1)+'. gün')+
   (arrived?jump('post',icon('envelope')+(c.place==='home'?'Kartlarıma bak':'Posta için eve dön'),'inkLink'):'')+
   (here?jump('present:'+shown.id,icon('shutter')+'Vitrini gör','inkButton'):route)+back
 }
 const pieces=samples(c,order)
 const {complete,colors,extra}=materials(c,order)
 const tests=spec(order)
 const list='<div class="orderTags">'+tests.map(([label])=>'<b>'+label+'</b>').join('')+'</div>'
 const issue=pieces.length&&here?saleIssue(c,order,pieces[0]):''
 const intro=title+'<p class="inkNote">“'+order.line+'”</p>'+list
 const follow=jump('follow:'+(tracking?'off':id),icon('book')+(tracking?'Takibi bırak':'Çarkta takip et'),'inkLink')
 const make=!complete?jump('way:kayak',icon('pin')+'Cam toplamaya git','inkButton'):jump('way:kiln',icon('pin')+'Atölyeye git','inkButton')
 const missing=colors.map(i=>glass[i].name)
 if(extra)missing.push(extra+' parça daha')
 const note=m.studio?kilnLine(c):complete?'Camların hazır. Bu notu takip edersen çarkta hangi koşulları sağladığını görebilirsin.':
  'Eksik cam · '+missing.join(' · ')+(tracking?' — Kano rotanı bu renklere göre çizdim.':' — Takibe alırsan kano rotası bu renklere göre çizilir.')
 if(!pieces.length)return intro+'<p>'+note+'</p>'+follow+(m.studio?jump('way:kiln','Fırına git','inkButton'):make)+back
 const candidates=pieces.map(p=>{
  const offer=here&&!issue
  return go(offer?'present:'+p.id:'lamp:'+p.id,lampPrint(p),cleanName(p.name),offer?'Çizimi göster':'Uygun tasarım')
 }).join('')
 return intro+'<p>'+(issue||(here?'Çizimini seç.':'Tezgâhın yanında T ile çizimini göster.')+' Fener sende kalır. Teslim '+displayMinutes+' dk sürer.')+'</p>'+
  (here?'':route)+candidates+follow+back
}
