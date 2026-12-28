import {time} from './data.js'
import {btn,icon} from './ui.js'
import {headshot} from './portraits.js'
import {byId} from './cast-list.js'
import {duration} from './career.js'
import {beachPlan,beachState,challengeDay,firstName,gameMinutes,gameSeconds,goalLimit,latestRound,pendingChallenge,sandStyle,teamNames,upcomingBeach} from './beach-plans.js'
import {beachError,challengeTime,nearBoard,scoreText,waitMinutes} from './beach-results.js'
import {beachConversation} from './beach-banter.js'

function sunset(){
 return '<svg class="sandArt" viewBox="0 0 180 140" aria-hidden="true">'+
  '<circle cx="102" cy="83" r="56" fill="#ffb477"/>'+
  '<path fill="#0d4041" d="M5 98 Q38 74 81 91 T186 81 V150 H0Z"/>'+
  '<g fill="none" stroke-linecap="round"><path stroke="#91e1c8" stroke-width="3" d="M13 108 Q42 92 79 104 T181 96 M53 119 Q69 115 91 121 T173 115"/>'+
  '<path stroke="#fff0cf" stroke-width="3" d="M17 43q10 -6 20 4 q4 -11 15 -10 M52 20q7 -2 12 5 q5 -8 13 -6"/>'+
  '<path stroke="#1b4140" stroke-width="4" d="M124 27l-6 55m-9-2 17 1M93 51l27 5M91 49l-9 47m-1-2 16 4M113 57l-8 26 10 1"/></g>'+
  '<path fill="#de5c36" d="M123 24l41 17 -44 7Z"/></svg>'
}
const roles={wing:'Kanat koşuları',cover:'Kale savunması',pivot:'Oyun kurucu',finish:'Bitirici'}
function teams(e){
 return '<div class="sandTeams">'+[0,1].map(s=>{
  const players=e.ids.slice(2*s,2*s+2)
  const tags=players.map(id=>headshot(id)+'<span>'+byId.get(id).name+'<small>'+roles[sandStyle(id)]+'</small></span>').join('')
  return '<section class="sandSide side'+s+'"><h3><i></i>'+teamNames[s]+'</h3><div>'+tags+'</div></section>'
 }).join('')+'</div>'
}
function frame(c,title,content,sub='Aster Plajı',extra=''){
 const b=c?.sandGames
 const summary=b?.played?b.played+' maç　'+b.wins+' galibiyet　'+b.goals+' gol　'+b.assists+' asist':'İzlediğim maçlar'
 const archive=b?.rounds?.length?'<footer>'+btn('sand:record:0','<b>Plaj karnem</b><span>'+summary+'</span>'+icon('next'),'sandLog')+'</footer>':''
 return '<section class="sandBoard"><header>'+sunset()+'<small>'+sub+'</small><h2>'+title+'</h2>'+extra+'</header><div class="sandPaper">'+content+
  archive+'</div></section>'
}
const printedPhoto=(c,r)=>r.picture&&c.postcards?.photos?.some(p=>p.id===r.picture)
const scorer=id=>id===0?'Sen':firstName(id)
export function beachRecord(c,index){
 const list=c.sandGames?.rounds,r=list?.[index]
 if(!r||!Number.isInteger(index))return
 const lineup=[0,1].map(side=>{
  const [captain,wing]=r.ids.slice(2*side,2*side+2)
  return '<div class="side'+side+'"><b>'+teamNames[side]+'</b>'+firstName(captain)+' · '+(r.side===side?'Sen':firstName(wing))+'</div>'
 }).join('')
 const score=[0,0]
 const rows=r.timeline?.map(g=>{
  score[g.side]++
  const second=Math.floor(g.at/60)+':'+String(g.at%60).padStart(2,'0')
  const extra=g.own?'Kendi kalesine':g.assist!=null?'Asist · '+scorer(g.assist):''
  return '<li class="side'+g.side+'"><time>'+second+'</time><b>'+score.join(' – ')+'</b><strong>'+scorer(g.id)+'</strong><span>'+extra+'</span></li>'
 }).join('')
 const pager=(i,label)=>i>=0&&i<list.length?btn('sand:record:'+i,label):'<span></span>'
 const picture=printedPhoto(c,r)?btn('coast:frame:'+r.picture,icon('gallery')+'Takım fotoğrafını aç','sandPrint'):''
 const stats=r.side<0?'Kenardan izledin':r.goals+' gol · '+r.assists+' asist · '+r.passes+' isabetli pas · +'+r.xp+' XP'
 return frame(null,'Plaj karnem','<div class="sandLineup">'+lineup+'</div>'+
  (rows?'<ol class="sandGoals">'+rows+'</ol>':'<p class="sandQuiet">'+(r.timeline?'İki takım da gol bulamadı.':'Bu maçta gol sırası kaydedilmedi.')+'</p>')+
  '<div class="sandPersonal">'+stats+'</div>'+picture+
  (list.length>1?'<div class="sandPages">'+pager(index+1,'← Önceki')+'<b>'+(list.length-index)+' / '+list.length+'</b>'+pager(index-1,'Sonraki →')+'</div>':'')+
  btn('sand:return',icon('back')+'Geri','sandDone'),
  'Gün '+(r.day+1)+'　 / 　'+time(r.at)+(r.rematch?'　 / 　Rövanş':''),'<strong>'+scoreText(r)+'</strong>')
}
function response(c,r){
 if(r.side===-1)return '<p>Bu maçı kenardan izledin. Bir sonrakinde iki takımdan birine katılabilirsin.</p>'
 const opposite=r.ids[2-2*r.side]
 const when=challengeDay(c,r),promised=r.again&&when!=null
 const quote=beachConversation(c,opposite)?.line
 return '<div class="sandQuote">'+headshot(opposite)+'<div><strong>'+byId.get(opposite).name+'</strong><p>'+quote+'</p></div></div>'+
  (promised?'<div class="sandAgreed">'+icon('calendar')+'Rövanş · '+challengeTime(c,when)+'</div>':
   !r.again&&!pendingChallenge(c)&&when!=null?btn('sand:again:'+r.day,icon('again')+'Rövanş · '+challengeTime(c,when),'sandRematch'):'')
}
export function beachSummary(c,r){
 const [a,b]=r.score
 const tie=a===b,played=r.side>=0
 const heading=tie?'Berabere':!played?teamNames[+(a<b)]+' kazandı':(r.side===0?a>b:b>a)?'Kazandınız':'Kaybettiniz'
 const figures=played?'<div class="sandStats"><b>'+r.goals+' <small>Gol</small></b><b>'+r.assists+' <small>Asist</small></b><b>'+r.passes+' <small>İsabetli pas</small></b><b>+'+r.xp+' <small>XP</small></b></div>':''
 const printed=printedPhoto(c,r)
 const picture=played?btn(printed?'coast:frame:'+r.picture:'sand:photo',icon(printed?'gallery':'camera')+
  (printed?'Fotoğrafı albümde aç':'Birlikte fotoğraf çek'),'sandPrint'):''
 return frame(c,heading,figures+response(c,r)+picture+btn('close','Sahile dön','sandDone'),
  'Aster Plajı　 / 　'+(r.rematch?'Rövanş':'Maç sonu'),'<strong>'+scoreText(r)+'</strong>')
}

export function beachCard(c){
 const e=beachPlan(c),state=beachState(c,e)
 const title=e.repeat?'Kumda rövanş':'Kumda 2’ye 2'
 const enrolled=state==='now'||state==='soon',at=nearBoard(c),played=state==='done'
 const next=upcomingBeach(c),r=latestRound(c)
 const stateLine=({soon:time(e.start)+' – '+time(e.end),now:'Katılım açık · '+time(e.end)+' son giriş',
  done:'Maç sonucu',rain:'Hava nedeniyle ertelendi',absent:'Kadro eksik',over:'Bugünlük bitti'})[state]
 const route=btn('target:beachBall',icon('pin')+'Panoyu haritada işaretle','sandRematch')
 const prefix=next&&(next.day===e.day+1?'Yarın':'Gün '+(next.day+1))
 const upcoming=next?'<div class="sandFuture">'+icon('calendar')+'Sıradaki maç · '+prefix+' '+time(next.start)+'</div>':''
 let body
 if(played){
  body='<div class="sandFinal">'+scoreText(r)+'</div>'+response(c,r)+(r.again?'':upcoming)+(at?'':route)
 }else if(!enrolled){
  const note=state==='absent'?firstName(e.missing)+' bugün dinleniyor. Kadroyu başka gün tamamlayacağız.':
   state==='rain'?'Saha ıslak. Kuru bir günde tekrar buluşalım.':'Takımlar dağıldı. Yeni kadro için yarın tekrar bak.'
  body='<p>'+note+'</p>'+upcoming+(next?teams(next):'')+(at?'':route)
 }else{
  const who=e.repeat?firstName(e.ids[e.repeat.side*2]):firstName(e.ids[0])
  const wait=waitMinutes(c,e)
  const note=e.repeat?who+' seni bekliyor. Yine aynı takımdasınız.':
   'Kaptanını seç. Takımın ikinci oyuncusu yerini sana bırakacak.'
  const waitText=wait?'Başlamadan önce '+duration(wait)+' beklersin. ':''
  const cost=waitText+'Oyun '+gameMinutes+' dk sürer. Bitiş '+time(c.date+wait+gameMinutes)+'.'
  const pick=s=>btn('sand:start:'+s,firstName(e.ids[s*2])+' ile oyna','side'+s)
  body='<p>'+note+'</p>'+teams(e)+(!at?route+'<small class="sandHint">Tahta yoldan denize bakınca sağdaki panoya yaklaş ve E tuşuna bas.</small>':
   beachError(c,e)?'<div class="sandFuture">'+beachError(c,e)+'</div>':
   '<div class="sandPicks">'+(e.repeat?pick(e.repeat.side):pick(0)+pick(1))+'</div>'+
   btn('sand:start:-1',icon('people')+'Kenardan izle','sandWatch')+'<small class="sandHint">'+cost+'</small>')
 }
 const pending=pendingChallenge(c)
 if(pending&&!e.repeat&&(!played||pending!==r)){
  const when=challengeTime(c,challengeDay(c,pending))
  body+='<div class="sandAgreed">'+icon('calendar')+'Rövanş · '+firstName(pending.ids[2*pending.side])+' · '+(when||'Hava bekleniyor')+'</div>'
 }
 return frame(c,title,body,'Aster Plajı　 / 　Gün '+(e.day+1),
  '<strong>'+stateLine+'</strong>'+(enrolled?'<p>'+gameSeconds+' saniye · '+goalLimit+' golü bulan kazanır</p>':''))
}
