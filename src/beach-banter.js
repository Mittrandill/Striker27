import {time} from './data.js'
import {beachPlan,beachState,firstName,latestRound,pendingChallenge,challengeDay,rematchAt} from './beach-plans.js'

const voices={
 208:'Kendime bir kural koydum. Sağa çalım atıyorsam bu kez gerçekten sağa gideceğim.',
 211:'İlk golden sonra sanki tribünde bin kişi varmış gibi bağırmak serbest.',
 212:'Koşu rotamı uzatıp kalelerin yanından geçiyordum. Bugün nihayet bir çift ayakkabıyı da ben bırakacağım.',
 213:'Şu iki direği tam karşıdan gördün mü? Yan taraftan bakınca araları daha geniş sanıyorsun.',
 215:'Bugün hoca sensin. Bana pas ver deyince vereceğim. Bakalım doğru anda isteyecek misin?',
 216:'İlk dokunuşu sesinden tanıyorum artık. Kum kuruysa top pek sekiyor sayılmaz.',
 232:'Bu sabah çizgiyi dalgalardan biraz içeri çektik. Top yine denize giderse atan alır.',
 234:'Şu mavi şemsiyenin yanındaki kaleyi seçtim. Gözüm hem denizde hem oyunda olacak.',
 236:'Teknede kalan boyayla direklere birer şerit çektim. Şimdi uzaktan bile ayırt ediliyorlar.',
 239:'Bir keresinde topu almaya dalıp bir çift güneş gözlüğüyle çıktım. Bu kez kaleyi bulsak iyi olur.',
 320:'Mahalledeki gibi oynayalım. Sen çizgiden kaç, ben topu önüne bırakırım.',
 322:'Kum pası yutuyor. Topu ayağıma beklersem sen bana kız, tamam mı?',
 325:'Buna idman diyen olursa itiraz ederim. Bugün ilk şutu ben çekiyorum.',
 665:'İlk golü atarsam bana tezahürat yapacağına söz ver. Stadyumda hep ben bağırıyorum.',
 667:'Düdük yok. Üçüncü golü kim atarsa maç bitiyor. Gerisini dönüşte tartışırız.'
}

// Pick a goal this person took part in. The order of the goals and
// their teams are the same in both conversations and the phone album.
function rememberPlay(r,id,bench){
 const goals=r.timeline
 if(!goals)return
 if(!goals.length){
  const shots=r.shots?.find(([player])=>player===id)?.[1]
  const tries=r.shots?.find(([player])=>player===0)?.[1]
  return {ask:'Sence neden gol çıkmadı?',line:bench?
   (tries?'Kenardan saydım, '+tries+' şut çektin. Bir dahakine ben de girerim, sekenleri toplarım.':'Sen hep pası düşündün. Bir dahaki sefere ilk fırsatta sen vur.'):
   shots?'Ben '+shots+' kere denedim. Bir kez de pası düşünsem belki kilidi açardık.':'Top ayağıma geldiğinde hep arkadaşımı aradım. Keşke bir kez de ben vursaydım.'}
 }
 const g=goals.findLast(m=>m.id===id||m.assist===id)||goals.at(-1)
 const ownSide=r.ids.indexOf(id)>>1,team=g.side===ownSide
 const score=[0,0]
 for(const m of goals){score[m.side]++;if(g===m)break}
 const tally=score.join('–'),who=g.id===0?'Sen':firstName(g.id)
 const ask='Skoru '+tally+' yapan golü anlatsana.'
 const late=g.at>=65
 const timing=late?'Süre iyice azalmıştı. ':g.at<10?'Daha yeni başlamıştık. ':''
 const setup=g.wide?'Açı çok dardı. ':g.range>5?'O kadar uzaktan denemek aklımda yoktu. ':''
 let line
 if(g.own)line=g.id===id?'Bir an uzaklaştırayım dedim. Topun bizim ağda olduğunu görünce olduğum yerde kaldım.':
  (g.id===0?'Top senin ayağından':who+' son dokunuşu yaptı, top oradan')+' ters tarafa gitti. Hepimizin başına gelebilir.'
 else if(g.id===id){
  line=setup+(g.assist===0?'Pası tam önüme bıraktın. Ben de ayağımın içiyle köşeye gönderdim.':
   g.assist!=null?firstName(g.assist)+' başını kaldırınca koşuya başladım. O pasın hakkını vermek lazımdı.':
    'Vururken sadece direkle aradaki boşluğa baktım. Ağın sesini senden önce duydum sanırım.')
 }else if(g.assist===id){
  line=g.id===0?'Seni boş görünce kaleye bakmayı bıraktım. Topu sana verdiğim an golü kutlamaya başlamıştım bile.':
   who+' ile göz göze geldik. Pası önüne bıraktım, gerisini sen de gördün.'
 }else if(bench){
  line=(g.id===0?'Sen vururken':who+' vururken')+' tam topun hizasındaydım. '+(team?'Gol diye ilk ben bağırdım!':'İçimden dışarı çıksın diye geçirdim. Olmadı.')
 }else if(team){
  line=(g.id===0?'Sen vurunca':who+' vurunca')+' seken topa yetişmek için koştum. Meğer çoktan içeri girmiş.'
 }else if(r.ids.indexOf(id)%2){
  line=g.assist===0?'Senin pasını kesebilirdim. Topa doğru çıkacağım yerde kaleye doğru iki adım attım.':
   (g.id===0?'Sen topa vurduğunda':who+' vurduğunda')+' ben çoktan ters tarafa dönmüştüm. O golün nasıl girdiğini kaptana sordum.'
 }else if(g.assist!=null){
  line=(g.assist===0?'Top sendeyken':firstName(g.assist)+' topu alınca')+' şut bekledim. Pas gelince '+(g.id===0?'sana':'o tarafa')+' yetişemedim.'
 }else if(g.id===0)line=(g.wide?'O açıdan şut beklemiyordum. ':'')+'Vuracağın köşeyi anlamaya çalışırken geç kaldım. Rövanşta ayağına biraz daha yakın duracağım.'
 else line=who+' topu önüne alınca önünü kapatmaya çıktım. Bir adım daha hızlı olsam belki engellerdim.'
 return {ask,line:timing+line}
}

export function beachConversation(c,id,visit=0){
 const event=beachPlan(c),state=beachState(c,event)
 const soon=event.ids.includes(id)&&(state==='now'||state==='soon')
 const pending=pendingChallenge(c),latest=latestRound(c)
 const r=event.repeat?.ids.includes(id)?event.repeat:latest?.ids?.includes(id)?latest:
  c.sandGames?.rounds?.find(match=>match.ids.includes(id))
 if(r&&(event.day-r.day<=3||r===pending)&&r.day<=event.day){
  const slot=r.ids.indexOf(id),same=(slot>>1)===r.side,bench=same&&slot%2===1
  const mine=r.score[slot>>1],theirs=r.score[1-(slot>>1)],draw=mine===theirs
  const result=mine+'–'+theirs
  const goal=r.decisive
  const own=r.timeline?.findLast(g=>g.side===+(r.score[1]>r.score[0]))?.own
  const moment=draw?'Sonunda '+result+' kaldı. Son bir top daha oynasak ne olurdu acaba?':
   own?(mine>theirs?'Topu kendi ağlarına gönderdiklerinde kimse sevinemedi.':'O topu kendi kalemize attık ya, aklım hâlâ orada.'):
   goal===id?'Maçı getiren o vuruşu kafamda hâlâ tekrar ediyorum. '+result+'!':
   goal===0?(same?'Senin golünden sonra bizimkiler iskeleden bile koşup geldi.':'Sen vururken ayağını izledim. Topu gördüğümde çoktan ağdaydı.'):
   firstName(goal)+' vurduğunda hepimiz durduk. Farkı o vuruş yaptı.'
  let line=bench?'Kenarda saydım, '+r.passes+' pasın yerini buldu. Bir dahaki sefere de ben girerim.':
   r.side<0?'Kenardan iyi gördün mü? '+moment:
   same&&r.assists?'Bana verdiğin o pası düşündüm. Kafamı kaldırmadan vursam kaçırırdım. Güzel goldü.':
   same&&r.goals?'Yan yana oynadığımız maçta '+r.goals+' gol attın. Bir dahakine de seni seçerim.':
   visit%2===0?moment:mine>theirs?'Kumda '+result+' kazandık ama sonuna kadar diken üstündeydim.':
    draw?moment:'Kumda '+result+' kaybettik. Bu akşam iskelede kesin hatırlatırlar.'
  if(r.resolved==='missed')line='Seni panonun yanında bekledik. Sonra dördümüz oynadık. Bir dahakine saati birlikte seçelim.'
  if(r===pending){
   const when=challengeDay(c,r)
   if(event.repeat&&soon)line='Rövanşı unutmadın ya? '+(state==='now'?'Tahtanın orada buluşalım, sıra bizde.':'Saat '+time(event.start)+'’te yine kumdayız.')
   else if(r.moved&&when>event.day)line=(r.moved==='weather'?'Hava bozdu.':firstName(r.moved)+' dinleniyor.')+' Rövanşı erteledik. Gün '+(when+1)+' saat '+time(rematchAt)+'’te buluşalım.'
   else if(when>event.day)line+=' '+(when===event.day+1?'Yarın':'Gün '+(when+1))+' saat '+time(rematchAt)+'’te rövanşımız var.'
  }
  if(!soon||event.repeat||r.resolved==='missed'){
   const picture=c.postcards?.photos?.find(p=>p.id===r.picture)
   if(picture&&bench)line='Fotoğrafı iyi ki birlikte çektik. Ben de kadrodayım, kenarda beklesem de!'+(r===pending?' Rövanşın saatini panoya yazdım.':'')
   const invite=r.side>=0&&!r.again&&!pending&&event.day===r.day&&challengeDay(c,r)!=null
   return {line:line+(invite&&!bench?' Bir daha oynayalım mı?':''),label:invite?'Rövanş için sözleşelim':'Maç panosunu aç',
    action:invite?'sand:again:'+r.day:'sand:board',automatic:c.encounters?.[id]?.beachReply!==r.day+1||event.repeat&&c.encounters?.[id]?.beachAsked!==event.day+1,
    moment:rememberPlay(r,id,bench),picture:picture?.id,round:r.day+1,invitation:event.repeat?event.day+1:null}
  }
 }
 if(soon){
  const line=voices[id]+' '+(state==='now'?'Kumda ikiye iki oynuyoruz, sen de gelsene.':
   'Aster Plajı’na gelir misin? Başlama saati '+time(event.start)+'.')
  return {line,label:'Plaj maçına bak',action:'sand:board',automatic:c.date>=event.start-44&&c.encounters?.[id]?.beachAsked!==event.day+1,invitation:event.day+1}
 }
}
