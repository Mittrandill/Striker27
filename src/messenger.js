import {contacts,cash,time,clubs} from './data.js'
import {day,available,duration,meetTypes} from './career.js'
import {dialogue} from './story.js'
import {photoData,printAt,subjects} from './postcards.js'
import {atHome} from './cat-care.js'
import {letters,finished,stamps,printFor,nextQuestion,hasMessage} from './letters.js'
import {btn,icon} from './ui.js'

export const face=i=>'<i class="face" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></i>'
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
  const line=m?.unread?letters[i].done:photo?'Kartpostal hazır · '+subjects[photo.subject][0]:nextQuestion(c,i)?.[0]||last?.[2]||role
  const whenLast=last?.[3]?.at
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
 return '<div class="talkActions">'+bubble(question)+options.map((text,j)=>btn(id+':'+(j+1),icon('arrow')+text,'respond')).join('')+'</div>'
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
 if(free&&c.place==='home'&&c.guest<0)text+=c.bonds[i]>=30?item('invite:'+i,'home','Eve davet et','40 dk · ₺155'):
  '<p class="stampHint">Eve çağırmak için 30 yakınlık gerekiyor.</p>'
 return text
}
export function talk(c,i,near,page='talk'){
 const [name,role,benefit]=contacts[i],scene=near&&dialogue(c,i),next=nextQuestion(c,i)
 const pageId=page==='history'?'talk':page
 const tab=(k,text)=>btn('friend:'+i+':'+k,text,'mailTab'+(pageId===k?' active':''))
 const header='<div class="mailTop">'+back('social')+face(i)+'<div><b>'+name+'</b><small>'+role+'</small></div>'+close()+'</div>'+
  '<div class="tie" style="--bond:'+c.bonds[i]+'%"><span>'+benefit+'</span><b>'+Math.round(c.bonds[i])+' / 100</b></div>'+
  '<nav>'+tab('talk','Sohbet')+tab('plan','Buluşma')+tab('card','Kartpostal'+(!c.mail?.[i]&&printFor(c,i)?' •':''))+'</nav>'
 let body
 if(page==='card')body=letterCard(c,i,near)
 else if(page==='plan')body=plans(c,i,near)
 else{
  const hist=history(c,i,page==='history'?0:near?1:10)
  const special=scene?'<div class="storyLabel">Yamuk Kale</div>'+choices('chapter:'+i,scene[0],scene.slice(1)):''
  const current=next?'<div class="msgDate">Yanıtla · 15 dk</div>'+choices('reply:'+i,next[0],next.slice(1).map(row=>row[0])):''
  const reminder=(!c.mail?.[i]&&printFor(c,i))?item('friend:'+i+':card','envelope','Kartpostalın hazır',letters[i].title):''
  if(page==='history')body=hist+item('friend:'+i,'back','Sohbete dön')
  else if(near)body=special+current+hist+reminder+plans(c,i,true)
  else body=hist+reminder+current+(next?item('find:'+i,'pin','Konumunu göster'):item('friend:'+i+':plan','people','Buluşma planla'))
 }
 return screen(name,header+'<div class="mailScroll">'+body+'</div>',near)
}
