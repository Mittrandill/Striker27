import {btn,icon} from './ui.js'
import {cash,clubs} from './data.js'
import {opponent} from './career.js'
import {odds} from './black-envelope.js'

const clean=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const key='<svg class="brassKey" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="14" cy="14" r="10"/><circle cx="12" cy="12" r="3"/><path d="M21 21l18 18m-6-6 5-5m-10 0 4-4"/></svg>'
const choice=(id,words,cls='')=>btn('deal:'+id,words,'silasBtn '+cls)
const later=()=>btn('deal:later','Sonra cevapla　<kbd>Esc</kbd>','silasLater')
export function callFrame(){
 return '<div class="silasPicture"><div class="callStatus"><i></i> Görüntülü arama</div>'+
  '<div class="vossTag"><span>Port Azure　/　Özel hat</span><b lang="en">Silas Voss</b></div></div>'+
  '<article class="silasSheet" role="dialog" aria-modal="true" aria-label="Siyah zarf"><div></div></article>'
}
export function callText(c,offer,step){
 const fee=cash(offer.price),club=clubs[c.club][0],rival=clubs[opponent(c)][0]
 const old=c.envelope.history.at(-1),first=clean(c.name.split(' ')[0])
 const back=choice('terms',icon('back')+'Teklife dön')
 let heading,words,buttons,note=''
 if(step==='call'){
  heading=offer.repeat?'Aynı anahtar':'Siyah zarf'
  words=offer.repeat?'“'+first+', '+clubs[old.club][0]+' formasıyla oynadığın o geceyi unutmadım. Anahtar hâlâ sende mi? Bu sefer dolapta iki zarf var.”':
   '“'+first+', stadın eski emanet dolaplarını hatırlıyor musun? 27 numaranın anahtarı yarın sende olabilir. İçinde bir sezonluk maaşından fazlası var.”'
  buttons=choice('terms','Benden ne istiyorsun?'+icon('arrow'),'gold')+
   choice('story',offer.repeat?'Beni neden yine aradın?':'Kimsin sen?')+later()
 }else if(step==='story'){
  heading='27 numara'
  words=offer.repeat?'“'+(offer.season-old.season)+' sezon geçti. İlk anlaşmadan sonra kimse kapını çalmadı. Ben de sözünü tutan birinin numarasını silmem.”':
   '“Babam o dolapların kilitlerini tamir ederdi. Ben de kalede oynardım. Bir gün menajerim bana bir zarf uzattı. O gece eldivenlerimi 27 numarada bıraktım. Şimdi anahtarlar bende.”'
  buttons=choice('terms','Teklifini dinliyorum.'+icon('arrow'),'gold')+later()
 }else if(step==='terms'){
  heading=fee
  words='“İkinci dakikada ilk golü '+rival+' atsın. Sonra istersen maçı çevir. Son düdükle birlikte para senin.”'
  note='<div class="silasRisk"><b>Şike teklifi　·　Tek maç</b><p>Takımın 0–1 geride başlayacak. Yakalanma ihtimalin %'+odds.caught+'. Yakalanırsan paraya el konur, futboldan ömür boyu men edilirsin. Yalnızca çiftlikte çalışabilirsin.</p>'+
   '<p>Reddedersen Silas’ın seni öldürme ihtimali %'+odds.death+'. Ölürsen bu kayıt kalıcı olarak sona erer.</p></div>'
  buttons=choice('accept','Kabul et'+icon('next'),'gold')+choice('refuse','Reddet'+icon('next'))+later()
 }else if(step==='accept'||step==='refuse'){
  const take=step==='accept'
  heading=take?'El sıkışalım mı?':'Emin misin?'
  words=take?'“Önce bir gol. Sonra '+fee+'. Bu konuşma aramızda kalacak.”':'“O anahtarı herkese uzatmam, '+first+'. Beni geri çevirirsen bunun bir bedeli olabilir.”'
  note='<div class="silasRisk"><b>Bu karar hemen kaydedilir ve geri alınamaz.</b><p>'+
   (take?'Maçı oynasan, simüle etsen veya maçtan çekilsen de %'+odds.caught+' yakalanma riski var. Yakalanırsan ödeme iptal edilir ve hayatına yalnızca çiftlikte devam edersin.':
    '%'+odds.death+' ihtimalle Silas seni öldürecek ve bu kayıt sona erecek. Sağ kalırsan maça normal şekilde çıkacaksın.')+'</p></div>'
  buttons=back+choice('confirm',take?'Anlaşmayı onayla':'Reddetmeyi onayla','danger')
 }else{
  const take=step==='signed'
  heading=take?'Anlaştık':'Hat kapandı'
  words=take?'“'+(offer.repeat?'Anahtarı bu kez dolapta bırak.':'Anahtar çantanın yan cebinde.')+' Şimdi git, takımın seni bekliyor.”':'“Peki. Anahtar bende kalsın.”'
  note='<div class="silasRisk"><p>'+(take?'Maçın ikinci dakikasında rakip öne geçecek. Ödeme son düdükten sonra gelecek.':'Silas sözünü bitirip telefonu kapattı. Stadın kapısına kadar arkana baka baka yürüdün. Seni takip eden olmadı.')+'</p></div>'
  buttons=choice('continue','Maç hazırlığına dön'+icon('arrow'),'gold')
 }
 return '<div class="caseId">'+key+'<span>'+offer.season+'. sezon　/　'+(offer.round+1)+'. hafta<small>'+club+'　·　'+rival+'</small></span></div>'+
  '<h2>'+heading+'</h2><blockquote>'+words+'</blockquote>'+note+'<nav>'+buttons+'</nav>'
}
export function lastPage(c){
 return '<article class="silasEpitaph" role="dialog" aria-modal="true" aria-label="Kariyer sona erdi">'+key+
  '<div>Port Azure　/　Son sayfa</div><h2>'+clean(c.name)+'</h2>'+
  '<p>Teklifi reddettin. O gece Silas Voss seni stadyum çıkışında öldürdü. Sabah, kapının önüne biri bir çift krampon bıraktı.</p>'+
  '<div class="lastStats">'+clubs[c.club][0]+'　·　'+c.apps+' maç　·　'+c.goals+' gol　·　'+c.assists+' asist</div>'+
  '<strong>Bu kayıt sona erdi.</strong>'+btn('home','Ana menüye dön','silasBtn')+'</article>'
}
