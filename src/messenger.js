import {contacts,cash,time,clubs} from './data.js'
import {day,available,duration,meetTypes,away} from './career.js'
import {dialogue,stage,chapters,chapterFriend,printTitle} from './story.js'
import {promises} from './threads.js'
import {catchUp} from './catch-up.js'
import {photoData,printAt,subjects} from './postcards.js'
import {atHome} from './cat-care.js'
import {letters,finished,stamps,printFor,nextQuestion,hasMessage} from './letters.js'
import {btn,icon} from './ui.js'
import {face} from './portraits.js'

const close=()=>btn('close',icon('close'),'mailClose','Kapat')
const back=to=>btn(to,icon('back'),'mailBack','Geri')
const screen=(page,body,near=false)=>'<article class="device messenger'+(near?' inPerson':'')+'" aria-label="'+page+'">'+body+'</article>'
const item=(id,ico,name,note='')=>btn(id,icon(ico)+'<span>'+name+(note?'<small>'+note+'</small>':'')+'</span>'+icon('next'),'mailItem')
const bubble=(body,mine=false)=>body?'<div class="bubble'+(mine?' fromMe':'')+'">'+body+'</div>':''
const when=(c,at)=>Math.floor(at/1440)===day(c)?time(at):'Gün '+(Math.floor(at/1440)+1)
const stampsLabel=c=>stamps(c)+' / '+letters.length+' pul'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const mark=(c,i)=>'<i class="mailStamp'+(finished(c,i)?' stamped':c.mail?.[i]?' mailed':'')+'">'+icon(letters[i].mark)+'</i>'
export function inbox(c){
 const total=stamps(c)
 const rows=contacts.map(([name,role],i)=>{
  const last=c.chats[i].at(-1),m=c.mail?.[i],photo=!m&&printFor(c,i)
  const job=promises(c,i)[0]
  const line=job?.ready?job.title+' · Tamamladın, haber ver':m?.unread?letters[i].done:photo?'Kartpostal hazır · '+subjects[photo.subject][0]:nextQuestion(c,i)?.[0]||last?.[2]||role
  const whenLast=job?.mark.ready??last?.[3]?.at
  return btn('friend:'+i,face(i)+'<span><b>'+name+'</b><small>'+escape(line)+'</small></span>'+
   '<span class="mailCount">'+(whenLast!=null?when(c,whenLast):'')+(hasMessage(c,i)?'<i aria-label="Yeni"></i>':'')+'</span>','mailContact')
 }).join('')
 return screen('Mesajlar','<div class="mailTop">'+back('phone')+'<h2>Mesajlar</h2>'+close()+'</div>'+
  '<div class="mailScroll">'+btn('letters','<div class="mailLabel"><span>Mahalle postası</span><small>'+stampsLabel(c)+'</small></div>'+
  '<div class="stampLine">'+letters.map((_,i)=>mark(c,i)).join('')+icon('next')+'</div>',
  'mailBook','Mahalle postası · '+total+' pul')+rows+'</div>')
}
export function stampBook(c){
 const rows=letters.map((l,i)=>{
  const sub=subjects[l.subject][0]
  const ready=finished(c,i),progress=c.mail?.[i]
  const note=ready?'Tamamlandı · Gün '+(1+Math.floor(progress.done/1440)):progress?l.task:printFor(c,i)?'Gönderilmeye hazır · '+sub:'Fotoğraf isteği · '+sub
  return btn('friend:'+i+':card',mark(c,i)+'<span>'+l.title+'<small>'+contacts[i][0]+' · '+note+'</small></span>'+icon('next'),'mailItem routeStamp')
 }).join('')
 return screen('Mahalle postası','<div class="mailTop">'+back('social')+'<h2>Mahalle postası</h2>'+close()+'</div><div class="mailScroll">'+
  '<div class="mailIntro"><b>'+stampsLabel(c)+'</b><p>Arkadaşının istediği kareyi çekip gönder. Önerdiği planı tamamladığında bir pul kazanırsın. Süre sınırı yok.</p>'+
  '<small>'+(stamps(c)>=3?'Son Sefer tişörtü askında.':'3 pul topla, Son Sefer tişörtünü aç.')+'</small></div>'+rows+'</div>')
}
function thumb(c,id){
 const p=printAt(c,id)
 return photoData(p?.src)?btn('coast:frame:'+id,'<img src="'+p.src+'" alt="Kartpostal">','mailPhoto'):
  '<small class="deletedPrint">Baskı albümden kaldırıldı</small>'
}
function letterCard(c,i,near){
 const l=letters[i],m=c.mail?.[i],done=finished(c,i)
 const [subject,hint,route]=subjects[l.subject]
 const cat=l.subject==='cat'&&atHome(c)
 let view='<div class="stampTitle">'+mark(c,i)+'<span>'+l.title+'<small>'+subject+'</small></span></div>'+bubble(l.ask)
 if(!m){
  const list=c.postcards?.photos.filter(p=>p.subject===l.subject&&photoData(p.src))||[]
  if(list.length)view+='<div class="sendCards">'+list.map(p=>btn('sendCard:'+i+':'+p.id,'<img src="'+p.src+'" alt="'+subject+'">'+
   '<span>'+icon('envelope')+'Gönder · Gün '+(1+Math.floor(p.date/1440))+'</span>')).join('')+'</div>'
  else view+='<p class="stampHint">'+(cat?'Minderine bak. Şu anda evinde.':hint)+'</p>'+
   item('coast:camera','shutter','Kamerayı aç')+(cat&&c.place==='home'?'':item('coast:way:'+route,'pin','Konumu göster'))
 }else{
  view+=bubble(thumb(c,m.photo)+l.answer,true)+bubble(l.plan)
  if(done)view+=bubble(l.done)+'<div class="letterEnd">Pul alındı · Gün '+(1+Math.floor(m.done/1440))+'</div>'
  else{
   let go=l.link,text=l.go
   if(i===0&&(c.shore.tin?.id===11||c.portion?.id===11)){go='coast:way:supper';text='Rıhtıma git'}
   if((i===2||i===4)&&near){go='friend:'+i+':plan';text='Buluşmayı başlat'}
   view+='<p class="stampHint">'+l.task+'</p>'+item(go,'arrow',text)
  }
 }
 return view+item('letters','book','Mahalle postası',stampsLabel(c))
}
function history(c,i,limit){
 const thread=c.chats[i],list=limit?thread.slice(-limit):thread
 const older=thread.length>list.length?btn('friend:'+i+':history','Önceki konuşmalar','older'):''
 return older+list.map(([q,a,r,meta])=>{
  const date=meta?.at!=null?'<small class="msgDate">'+when(c,meta.at)+'</small>':''
  return date+bubble(escape(q))+bubble((meta?.photo?thumb(c,meta.photo):'')+escape(a),true)+bubble(escape(r))
 }).join('')
}
function choices(id,question,options){
 return '<div class="talkActions">'+bubble(question)+options.map((text,j)=>btn(id+':'+(j+1),'<kbd>'+(j+1)+'</kbd><span>'+text+'</span>','respond')).join('')+'</div>'
}
function plans(c,i,near){
 if(c.outing)return item('cancelwalk','close','Yürüyüşü iptal et',contacts[c.outing.i][0]+' · '+meetTypes[c.outing.k][0])
 const free=available(c,'meet'+i)
 const gift=c.gifts?.[i]
 let text=gift&&clubs[gift.club]?'<p class="stampHint">'+(gift.day+1)+'. gün · '+clubs[gift.club][0]+' · '+(gift.personal?contacts[i][0]+' için özel baskı':'İmzalı forma')+'</p>':''
 if(!free)text+='<p class="stampHint">Bugün buluştunuz. Yarın tekrar plan yapabilirsin.</p>'
 if(free&&near)text+=meetTypes.map(([name,price,minutes],k)=>k===2||c.place==='home'&&k!==4?'':item('meet:'+i+':'+k,
  ['anchor','food','home','bolt','shirt'][k],name,(k===4?'':'Birlikte yürü · ')+duration(minutes)+(price?' · '+cash(price):''))).join('')
 if(!near)text+=item('find:'+i,'pin','Konumunu göster','Birlikte yürümek için yanına git')
 if(free&&c.place==='home'&&c.guest<0)text+=c.bonds[i]>=30?item('invite:'+i,'home','Eve davet et','40 dk · €155'):
  '<p class="stampHint">Eve çağırmak için 30 yakınlık gerekiyor.</p>'
 return text
}
function print(c){
 return stage(c)>=4&&photoData(c.storyFrame)?'<figure class="signedPrint"><img alt="Sofia’nın fotoğrafı" src="'+c.storyFrame+'"><figcaption>'+printTitle(c)+'</figcaption></figure>':''
}
function taskCard(c,job,near,explain=false){
 const {i,title,place,hint,ready,key}=job
 const walk=place==='plan'
 const home=place==='home'&&c.place==='home'
 const route=place==='match'?(away(c)?'teamBus':'stadium'):place
 const target=walk?near?'friend:'+i+':plan':'find:'+i:home?'close':'target:'+route
 const label=walk?(near?'Buluşmayı seç':contacts[i][0]+' · Konumunu göster'):home?'Evdesin · Devam et':place==='match'?
  (away(c)?'Takım otobüsüne git':'Stadyuma git'):'Haritada işaretle'
 const receipt=ready&&job.event==='boat'?thumb(c,job.mark.value):''
 const more=job.event==='boat'?item('coast:camera','shutter','Kamerayı aç'):
  job.event==='cook'?item('coast:recipes','food','Tariflere bak'):job.event==='feed'?item('coast:cat','mood','Mochi’ye bak'):''
 return (explain?bubble(job.line,true)+bubble(job.reply):'')+
  '<section class="pledge'+(ready?' complete':'')+'"><strong>'+title+'</strong><p>'+(ready?'Tamamladın. Haber verince cevabını okuyabilirsin.':hint)+'</p>'+
  (ready?receipt+btn('report:'+key,icon('envelope')+'Haber ver','primary'):item(target,walk?'people':'pin',label)+more)+'</section>'
}
function afterChapter(c){
 const s=stage(c)
 return '<section class="pledge"><strong>Side Net · '+(s===5?'Sofia’nın imzalı baskısı':chapters[s][0])+'</strong><p>'+chapters[s][1]+'</p>'+
  (s===5?print(c):'')+item(c.followGoal==='story'?'close':'trackStory','pin',
   c.followGoal==='story'?'Takibe devam et':s===5?'Eve yol tarifi al':'Sıradaki adımı takip et')+'</section>'
}
export function talk(c,i,near,page='talk',meeting){
 const [name,role,benefit]=contacts[i],scene=near&&dialogue(c,i),next=nextQuestion(c,i)
 const jobs=promises(c,i),pending=jobs[0]
 const job=page.startsWith('job')&&jobs.find(j=>j.key===+page.slice(3))
 const pageId=['card','plan'].includes(page)?page:'talk'
 const tab=(k,text)=>btn('friend:'+i+':'+k,text,'mailTab'+(pageId===k?' active':''))
 const header='<div class="mailTop">'+back('social')+face(i)+'<div><b>'+name+'</b><small>'+role+'</small></div>'+close()+'</div>'+
  '<div class="tie" style="--bond:'+c.bonds[i]+'%"><span>'+benefit+'</span><b>'+Math.round(c.bonds[i])+' / 100</b></div>'+
  '<nav>'+tab('talk','Sohbet')+tab('plan','Buluşma')+tab('card','Kartpostal'+(!c.mail?.[i]&&printFor(c,i)?' •':''))+'</nav>'
 const plan=item('friend:'+i+':plan','people','Buluşma planla')
 const bio=item('friendBio:'+i,'people','Hayat hikâyesi',name+' ile sohbet et')
 let body=''
 if(page==='card')body=letterCard(c,i,near)
 else if(page==='plan')body=plans(c,i,near)+bio
 else if(page==='history')body=history(c,i)+item('friend:'+i,'back','Sohbete dön')
 else{
  const priority=page==='talk'&&scene
  const ready=page==='talk'&&!priority&&pending?.ready
  const current=next&&(page==='daily'||page==='talk'&&!priority&&!ready)
  const show=job||(ready?pending:page==='response'?jobs.find(j=>j.key%3===c.talked[i]-1):null)
  if(page==='decision')body=history(c,i,1)+afterChapter(c)
  else if(priority)body='<div class="storyLabel">Side Net · '+(stage(c)+1)+' / 5</div>'+print(c)+choices('chapter:'+i,scene[0],scene.slice(1))
  else if(show)body=(page==='response'?history(c,i,1):'')+taskCard(c,show,near,page!=='response')
  else if(page==='reported')body=history(c,i,1)
  else if(current)body='<div class="msgDate">Yanıtla · 15 dk</div>'+choices('reply:'+i,next[0],next.slice(1).map(row=>row[0]))
  else body=catchUp(c,i,item,bubble,near)
  if(meeting?.met&&near&&page==='talk')body+=item('joinFriends:'+i,'people','Ne konuşuyordunuz?',meeting.name+' · '+meeting.title)
  if(scene&&!priority)body+=item('friend:'+i,'shutter','Side Net',chapters[stage(c)][0])
  if(!near&&chapterFriend(c)===i)body+=item('trackStory','pin','Side Net · Yüz yüze konuş',chapters[stage(c)][0])
  for(const other of jobs)if(other!==show)body+=item('friend:'+i+':job'+other.key,other.ready?'envelope':'calendar',other.title,other.ready?'Tamamladın · Haber ver':other.hint)
  if(!current&&next)body+=item('friend:'+i+':daily','people','Başka bir konuda konuş',next[0])
  if(page==='talk'&&(priority||ready||current))body+=item('friend:'+i+':today','people','Bugün nasıl gidiyor?')
  if(!c.mail?.[i]&&printFor(c,i))body+=item('friend:'+i+':card','envelope','Kartpostalın hazır',letters[i].title)
  body+=plan+bio
  if(c.chats[i].length)body+=btn('friend:'+i+':history','Konuşma geçmişi','older')
 }
 return screen(name,header+'<div class="mailScroll">'+body+'</div>',near)
}
