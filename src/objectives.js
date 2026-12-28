import {personPosition} from './pedestrians.js'
import {promises} from './threads.js'
import {pendingChallenge,challengeDay,firstName} from './beach-plans.js'
import {challengeTime} from './beach-results.js'
import {residentsToVisit} from './encounters.js'
import {contacts,clubs,time} from './data.js'
import {opponent,away,before} from './career.js'
import {chapters,stage,chapterFriend,printTitle} from './story.js'
import {promiseOf} from './evening-stories.js'
import {letters,finished,printFor} from './letters.js'
import {teammates,trainingPin,pending} from './sun-crew.js'
import {photoData} from './postcards.js'
import {timetable} from './households.js'
import {btn,icon,box} from './ui.js'

export function friendPoint(c,i,actor,visits){
 const who=contacts[i]?.[0]
 if(!who)return
 if(actor&&!actor.closed&&!actor.aboard){
  const position=personPosition(actor)
  return {friend:i,name:who,x:position.x,z:position.z,tip:actor.atStop?actor.agenda.plan.label:actor.commuting?'Yolda · Konumu güncelleniyor':'Yanına gelince E veya N ile konuş'}
 }
 const plan=actor?.agenda?.plan||timetable(c,320+i)
 const [x,z]=plan.key==='break'?[plan.breakAt.x,plan.breakAt.z]:visits[i]
 const note=plan.key==='home'?time(plan.leave)+' itibarıyla yola çıkar':
  actor?.aboard?'Araçta · Buluşma noktasına git':plan.key==='back'?'Eve dönüyor · Yarın tekrar uğra':'Buluşma noktası'
 return {friend:i,name:who+' · '+(plan.key==='home'?'Evinde':plan.p.place),x,z,tip:note,waiting:true}
}

export function errands(c){
 const list=[]
 const game=pendingChallenge(c)
 if(game){
  const captain=firstName(game.ids[2*game.side])
  const when=challengeTime(c,challengeDay(c,game))
  list.push(['sand:board',captain+' ile rövanş','Aster Plajı · '+(when||'Uygun hava bekleniyor')])
 }
 for(const [i,[name]] of contacts.entries()){
  for(const job of promises(c,i)){
   list.push(['friend:'+i+':job'+job.key,name+' · '+job.title,job.ready?'Tamamladın · Haber ver':job.hint])
  }
  const offer=promiseOf(c,i)
  if(offer)list.push(['target:'+offer.where,name+' · '+offer.title,offer.job])
  if(c.mail?.[i]&&!finished(c,i)){
   list.push(['friend:'+i+':card',name+' · '+letters[i].title,letters[i].task])
  }else if(!c.mail?.[i]&&printFor(c,i)){
   list.push(['friend:'+i+':card',name+' · '+letters[i].title,'İstediği fotoğraf albümünde. Kartpostal olarak gönder.'])
  }
 }
 for(const t of teammates){
  const job=pending(c,t.id)
  if(job)list.push(['target:'+trainingPin(t.id),job.name+' · '+t.title,t.target+' · En iyi '+(job.best||0)+'/5'])
 }
 return list.concat(residentsToVisit(c))
}

function hint(c,point,near){
 const s=stage(c)
 if(near&&chapterFriend(c)!=null)return 'Yan yanasınız. Konuşarak devam edebilirsin.'
 if(s===2){
  if(before(c)<35)return 'Çalışma 35 dakika sürüyor. Maçtan sonra yeniden dene.'
  return (c.storyTries?'En iyi '+c.storyBest+'/5 gol · '+c.storyTries+' deneme · ':'')+
   'Güney kalesi · E · 35 dk'
 }
 if(s===3)return 'Gün '+(Math.floor(c.next/1440)+1)+' · '+time(c.next)+' · '+clubs[opponent(c)][0]+' · '+(away(c)?'Takım otobüsü':'Azure Arena')
 if(s===5)return (c.storySponsor?'Sponsor baskısı · €2.750':'Mahalle baskısı · 500 taraftar')+' · '+(c.starter?'Girişte anahtarın yanında':'Salonun galeri duvarında')
 return point?.tip||'Yüz yüze konuş'
}
export function objectiveBook(c,point,near){
 const s=stage(c),[title,description,i]=chapters[s],done=s===5
 const following=c.followGoal==='story'
 const photo=s>=4&&photoData(c.storyFrame)?'<figure><img src="'+c.storyFrame+'" alt="Sofia’nın maç fotoğrafı"><figcaption>'+printTitle(c)+'</figcaption></figure>':''
 const next=near&&i!=null?btn('friend:'+i,contacts[i][0]+' ile konuş '+icon('people'),'primary'):
  done&&c.place==='home'?'':c.outing?'<small>Önce '+contacts[c.outing.i][0]+' ile yürüyüşünü bitir.</small>':
  btn(following?'endRoute':'trackStory',icon('pin')+(following?'Takibi bırak':done?'Eve yol tarifi al':'Görevi takip et'),'primary')
 const todos=errands(c)
 const steps=chapters.slice(0,5).map(([text],j)=>'<li class="'+(s>j?'complete':s===j?'current':'')+'"><b>'+
  (s>j?'✓':j+1)+'</b>'+text+(j===2&&s>2&&c.storyBest?' · '+c.storyBest+'/5':'')+'</li>').join('')
 const active=s===0?'Sofia’nın ilk sergisi':s===1?(c.storyTeam?'Tribünler de kareye girecek':'Yakın plan seçtin'):
  s===2?(c.storyAdvice===1?'Luca · Kalecinin ayaklarına bak':'Luca · Başını son ana kadar kaldır'):s===3?'Sofia tribünde yerini ayırdı':printTitle(c)
 return '<section class="objectiveBook"><header><div><span>GÖREVLER</span><h2>Side Net</h2></div><strong>'+s+' / 5</strong></header>'+
  '<div class="chapterTrack" aria-label="'+s+' adım tamamlandı">'+chapters.slice(0,5).map((_,j)=>'<i class="'+(s>j?'filled':s===j?'focus':'')+'"></i>').join('')+'</div>'+
  '<div class="currentTask"><small>'+active+'</small><h3>'+title+'</h3><p>'+description+'</p>'+
  '<div class="taskDirection">'+icon('pin')+'<span>'+hint(c,point,near)+'</span></div>'+next+photo+'</div>'+
  '<details><summary>Hikâyenin adımları</summary><ol>'+steps+'</ol></details>'+
  '<h3 class="otherTasks">Planlarım</h3>'+box('trainingPlan','Takım programı','Antrenman saatleri ve katılım')+
  (c.outing?box('cancelwalk',contacts[c.outing.i][0]+' ile yürüyüş','Planı iptal et'):'')+
  todos.map(t=>box(...t)).join('')+
  box('letters','Mahalle postası','Arkadaşlarının fotoğraf istekleri')+
  box('coast:journal','Kıyı Defteri','Buluşmalar, siparişler ve anılar')+'</section>'
}
