import {trackChallenge} from './beach-plans.js'
import {prepareEnvelope,retired,closedCareer,farmOnly,pendingDeal,settleDeal} from './black-envelope.js'
import {moveToFarm} from './solis-work.js'
import {offer,task,checkOff,reportLine} from './threads.js'
import {playerStyle} from './player-style.js'
import {worldEdition} from './career-upgrade.js'
import {practiceNote,changeSquad} from './sun-crew.js'
import {kept} from './evening-stories.js'
import {issueCard} from './club-access.js'
import {jot} from './diary.js'
import {blocks,venues,prepareSchedule,nextSession,signIn,takesAttendance,strain,overdue,fine,trustCost} from './training.js'
import {clubs,roles,catalog,food,furniture,contacts,clamp,cash,skills} from './data.js'
import {remember,finishLetter} from './letters.js'
import {starterLot,studio,starterKit} from './starter-layout.js'
export const makePlayer=(name='Alex Rowan',role=0,club=0,num=10,skin=1,hair=0,appearance)=>({
 ...(appearance?{appearance:playerStyle(appearance)}:{}),
 worldEdition,name,role,club,num,skin,hair,clubCard:issueCard({name,club,num}),stats:[...roles[role][2]],xp:0,sp:2,level:1,age:19,
 cash:7300,salary:4000,fans:380,trust:48,energy:83,food:67,water:58,mood:78,
 date:510,awake:0,round:0,season:1,next:2*1440+1080,results:[],table:league(),career:[],goals:0,assists:0,apps:0,
 bonds:[25,35,12,18,15,10],talked:[0,0,0,0,0,0],chats:[[],[],[],[],[],[]],dates:{},guest:-1,until:0,
 home:structuredClone(furniture),wall:0,floor:0,lamps:true,bag:[],place:'home',x:-2.8,z:1.6,outing:null,positions:{},
 news:['İlk profesyonel sözleşmeni imzaladın. Ev anahtarın ve ilk maaşın hazır.'],
 earned:0,trophies:0,rank:0,offers:null
})
// A missing starter flag denotes a saved Riviera 27 career. Never resize that home
// or replace its inventory when loading a previous version of the game.
export function homeDestination(c){
 return c.starter?['home','Terra Sokak 3',starterLot.u,starterLot.v+.88]:['home','Bahçeli ev',-28,.65]
}
export function homeArrival(c,place){
 if(place==='home')return {place,x:0,z:c.starter?1.66:2.67,yaw:0}
 return {place,x:c.starter?starterLot.u:-28,z:c.starter?starterLot.v+1.52:1.52,yaw:Math.PI}
}
export function createCareer(...args){
 const c=makePlayer(...args)
 prepareEnvelope(c)
 c.starter=true
 c.outfit='ferry'
 prepareSchedule(c)
 c.home=structuredClone(starterKit)
 c.news[0]='İlk maaşın hesabında. Terra Sokak 3’teki küçük evin anahtarını teslim aldın.'
 return Object.assign(c,homeArrival(c,'home'),{hand:null,townVersion:1})
}
const league=()=>clubs.map((_,id)=>({id,played:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}))
export const rating=c=>Math.round(c.stats.reduce((a,b)=>a+b,0)/5)
export const ready=c=>Math.round(c.energy*.4+c.water*.23+c.food*.23+c.mood*.14)
export const day=c=>Math.floor(c.date/1440)
export const before=c=>farmOnly(c)?Infinity:closedCareer(c)?0:Math.max(0,c.next-c.date)
export const duration=input=>formatDuration(Math.ceil(input))
const formatDuration=m=>m>=1440?Math.floor(m/1440)+' gün'+(m%1440?' '+duration(m%1440):''):m>=60?Math.floor(m/60)+' sa'+(m%60?' '+m%60+' dk':''):m+' dk'
export const starter=c=>c.trust+c.bonds[3]*.23+ready(c)*.32>=66
export function update(c,changes){
 for(const [k,n] of Object.entries(changes)) c[k]=clamp(c[k]+n,0,k==='cash'||k==='fans'?1e10:100)
}
export function gain(c,amount){
 if(retired(c))return
 c.xp+=amount
 while(c.xp>=100){c.xp-=100;c.level++;c.sp+=3;record(c,'Seviye '+c.level+' · 3 yeni gelişim puanı kazandın.')}
}
export function record(c,msg){c.news.unshift(msg);c.news.length=Math.min(16,c.news.length);return msg}
function needsOverTime(c,minutes,sleep){
 c.awake=clamp((c.awake||0)+minutes*(sleep?-2:1),0,1440)
 const h=minutes/60
 update(c,{food:-h*(sleep?1.7:3.1),water:-h*(sleep?2:4),energy:h*(sleep?9:-2.8),mood:-h*(c.food<20||c.water<20?3:.35)})
}
export function advance(c,minutes,sleep=false){
 if(closedCareer(c)||!Number.isFinite(minutes))return
 const m=Math.min(before(c),minutes)
 c.date+=m
 if(c.sandGames)trackChallenge(c)
 needsOverTime(c,m,sleep)
 if(c.date>=c.until)c.guest=-1
 if(c.training&&!farmOnly(c))for(const s of overdue(c)){
  c.training.missed.push(s.key)
  c.training.absences++
  c.training.deduction+=fine(c)
  update(c,{trust:-trustCost})
  jot(c,'calendar','İdmanı kaçırdım',venues[s.venue]+' · −'+cash(fine(c)))
  record(c,venues[s.venue]+' · Devamsızlık · Güven −'+trustCost+' · Maç ücretinden −'+cash(fine(c)))
 }
}
export function pay(c,amount,min){
 if(amount>c.cash)return 'Bakiyen yetersiz.'
 if(min>before(c))return 'Maç başlamak üzere. Önce stadyuma git.'
 c.cash-=amount;advance(c,min)
}
export function eat(c,i){
 const [n,p,m,d]=food[i]
 const error=pay(c,p,m)
 if(error)return error
 update(c,d);return n+' · '+delta(d)
}
export const delta=d=>Object.entries(d).map(([k,v])=>({water:'Su',energy:'Enerji',food:'Tokluk',mood:'Moral',trust:'Güven',fans:'Taraftar'}[k]||k)+' '+(v>0?'+':'')+v).join('  ·  ')
const recovery={rest:[60,19,4,0],watch:[70,6,10,7],study:[65,-5,1,24],games:[90,-2,18,6],brew:[15,13,3,0],touch:[40,-9,4,19]}
export const restDuration=(c,kind,minutes=480)=>kind==='sleep'?
 clamp(Number.isFinite(minutes)?minutes:0,0,Math.min(720,before(c))):recovery[kind]?.[0]
const goodSleep=minutes=>({mood:Math.min(6,minutes/80)})
export function afterSleep(c,minutes){
 const m=restDuration(c,'sleep',minutes)
 const wake={awake:c.awake,water:c.water,energy:c.energy,food:c.food,mood:c.mood,date:c.date+m}
 needsOverTime(wake,m,true)
 update(wake,goodSleep(m))
 return wake
}
export function rest(c,kind,minutes){
 if(kind==='sleep'){
   const m=restDuration(c,kind,minutes)
   if(!m)return 'Maç vakti geldi.'
   advance(c,m,true);update(c,goodSleep(m))
   checkOff(c,'sleep',null,m)
   jot(c,'home','Uyandım',duration(m)+' uyku · Enerji '+Math.round(c.energy))
   return before(c)?'Uyandın. Su içmeyi unutma.':'Maç vakti geldi.'
 }
 const [m,e,mood,xp]=recovery[kind]
 const error=pay(c,0,m);if(error)return error
 update(c,{energy:e,mood});gain(c,xp)
 return delta({energy:e,mood})+(xp?'  ·  +'+xp+' XP':'')
}
export function exercise(c,k,count,minutes=70,label='isabet'){
 if(retired(c))return
 const {reduced}=strain(c)
 const good=!reduced&&ready(c)>=54
 advance(c,minutes)
 const load=minutes/70,cost=Math.round((good?17:27)*load)
 update(c,{energy:-cost,water:-18*load,food:-12*load,trust:reduced?0:count*1.6*load,mood:reduced?-2:count*2*load})
 const xp=Math.round((10+count*(good?10:5)*(1+c.bonds[5]/250))*load*(reduced?.4:1))
 gain(c,xp)
 const plus=!reduced&&count>=3&&c.stats[k]<99&&available(c,'trained'+k)
 if(plus){c.stats[k]++;c.dates['trained'+k]=day(c)}
 return record(c,(reduced?'Düşük verim · ':'')+count+'/5 '+label+'  ·  +'+xp+' XP'+(plus?'  ·  '+skills[k]+' +1':'')+'  ·  Enerji −'+cost)
}
export const available=(c,id)=>c.dates[id]!==day(c)
export function trainingError(c,id,venue,team=false){
 if(retired(c))return 'Futbol kariyerin sona erdi.'
 if(c.hand!=null)return 'Antrenman için önce elini boşalt.'
 if(before(c)<blocks[id].minutes)return 'Maç saati yaklaştı. Stadyuma git.'
 if(team&&!takesAttendance(c,id,venue,team))return 'Takım idmanı için programı kontrol et ve orta sahada hocaya katıl.'
 if(id==='stretch'&&!team&&!available(c,id))return 'Bugünkü esneme çalışman tamamlandı.'
}
function interruptTraining(c,id,risk){
 const faint=risk.incident==='faint'
 const minutes=Math.min(before(c),faint?45:20)
 const text=faint?'Bayıldın':'Kustun'
 advance(c,minutes)
 update(c,faint?{mood:-12,energy:-4,water:-4}:{mood:-7,water:-8,energy:-5,food:-4})
 jot(c,'calendar',text+' · '+blocks[id].name,risk.reason+' · Çalışma yarıda kaldı')
 return record(c,text+' · '+risk.reason+' · İdman yarıda kaldı · '+duration(minutes)+' geçti · 0 XP')
}
export function completeTraining(c,id,venue,score,team=false){
 const error=trainingError(c,id,venue,team)
 if(error)return error
 const risk=strain(c)
 if(id!=='study'&&risk.incident)return interruptTraining(c,id,risk)
 if(id==='touch'||id==='study'){
  const reduced=id==='touch'&&risk.reduced
  if(reduced){
   advance(c,blocks.touch.minutes)
   update(c,{energy:-12,mood:-2});gain(c,5)
  }
  const result=record(c,blocks[id].name+' · '+(reduced?'Düşük verim · +5 XP':rest(c,id)))
  jot(c,'book',blocks[id].name,duration(blocks[id].minutes))
  return result
 }
 // Record the block before advancing time so finishing at the deadline counts.
 const attendance=signIn(c,id,venue,score,team)
 const {minutes,name,skill}=blocks[id]
 let result
 if(id==='stretch'){
  const fresh=available(c,id)
  advance(c,minutes)
  c.dates.stretch=day(c)
  if(fresh&&!risk.reduced)update(c,{energy:5,mood:3})
  result=record(c,name+(risk.reduced?' · Düşük verim':fresh?' · Enerji +5 · Moral +3':' · Tamamlandı'))
 }else{
  const label={run:'tempo',bike:'tempo',lift:'form',slalom:'kontrol',rondo:'pas kalitesi',drill:'gol',freeKick:'gol'}[id]
  result=exercise(c,skill,clamp(Math.round(score),0,5),minutes,label)
 }
 if(id==='stretch'?venue==='gym':blocks[id].venue===venue){
  kept(c,id)
  checkOff(c,id,null,venue==='club'?clamp(Math.round(score),0,5):null)
 }
 jot(c,'calendar',name,(team?'Takım idmanı':'Bireysel çalışma')+' · '+duration(minutes))
 const note=practiceNote(c,id,venue,score)
 if(note){
  gain(c,8);update(c,{mood:4})
  result=record(c,note+' · +8 XP')+' · '+result
 }
 if(attendance==='complete'){
  update(c,{trust:2})
  record(c,venues[venue]+' · İdman tamamlandı · Güven +2')
  return 'İdman tamam · Güven +2 · '+result
 }
 return (attendance?'Yoklama 1/2 · ':'')+result
}
export function recoverToSession(c){
 const s=nextSession(c)
 if(!s||c.date>=s.open)return
 if(c.driving||c.riding||c.swim||c.outing||c.hand!=null)return 'Önce yürüyüşünü bitir, karada ve ellerin boş olsun.'
 const minutes=s.open-c.date
 advance(c,minutes,true)
 // The club provides water and meals in camp. Short waits are not a
 // substitute for a night's sleep and cannot be repeated to farm rewards.
 const recovery=Math.min(1,minutes/480)
 for(const key of ['water','food'])c[key]+=Math.max(0,74-c[key])*recovery
 return venues[s.venue]+' · İdman saati geldi.'
}
export function chat(c,i,option){
 if(!contacts[i]||![1,2].includes(option))return
 const step=c.talked[i]
 const story=contacts[i][4][step]
 if(!story||!available(c,'chat'+i))return 'Yarın tekrar konuş.'
 const error=pay(c,0,15);if(error)return error
 const [line,b,,reply]=story[option]
 c.dates['chat'+i]=day(c)
 c.bonds[i]=clamp(c.bonds[i]+b);c.talked[i]++
 remember(c,i,story[0],line,reply)
 const job=offer(c,i,step,option)
 return record(c,contacts[i][0]+' '+(b>0?'+':'')+b+' · '+job.title+' · Görevlerine eklendi.')
}
export function report(c,key){
 const job=task(c,key)
 if(!job?.ready)return
 const {i,bonus,closing,mark}=job
 mark.done=Math.floor(c.date)
 const perk={pas:2,shot:1,fit:4}[bonus]
 let result
 if(perk!=null){
   if(c.stats[perk]<99){c.stats[perk]++;result=skills[perk]+' +1'}
   else{gain(c,10);result=skills[perk]+' 99 · +10 XP'}
 }else if(bonus==='money'){c.cash+=1200;result='+€1.200'}
 else {
   const d={star:{fans:180},mood:{mood:12},coach:{trust:7},rest:{energy:15}}[bonus]
   const stat=Object.keys(d)[0],before=c[stat]
   update(c,d)
   if(c[stat]>before)result=delta({[stat]:Math.round((c[stat]-before)*10)/10})
   else{gain(c,10);result='+10 XP'}
 }
 remember(c,i,'',reportLine(job),closing,job.event==='boat'?mark.value:undefined)
 jot(c,'people',contacts[i][0]+' · '+job.title,closing+' · '+result)
 return record(c,contacts[i][0]+' · '+job.title+' · '+result)
}
export const meetTypes=[
 ['Sahilde buluş',60,70,9,{mood:10,energy:-4}],
 ['Kafede yemek ye',360,90,13,{mood:14,food:56,water:36}],
 ['Eve davet et',155,40,16,{mood:15,food:22}],
 ['Birlikte idman yap',0,80,12,{mood:6,energy:-18,water:-18,food:-10,trust:3}],
 ['Forma hediye et',650,10,10,{mood:4}]]
export function meet(c,i,k,trained=false,story){
 const [title,price,min,bond,d]=meetTypes[k]
 if(!available(c,'meet'+i))return 'Bugün buluştunuz. Yarın yeni plan yapabilirsin.'
 if(k===2&&c.bonds[i]<30)return 'Davet için 30 yakınlık gerekiyor.'
 if(k===3&&!trained)return 'Birlikte idman için Pulse Spor Salonu’na git.'
 const error=pay(c,price,trained?0:min)
 if(error)return error
 c.dates['meet'+i]=day(c)
 checkOff(c,['bench','lunch',null,'together'][k],i)
 if(k===2){
   if(c.starter)Object.assign(c,homeArrival(c,'home'))
   else {c.place='home';c.x=-2.8;c.z=1.8}
   c.guest=i;c.until=c.date+180
 }
 c.bonds[i]=clamp(c.bonds[i]+bond)
 const effect=trained?{mood:6,trust:3}:d
 update(c,effect);if(k===3)gain(c,38)
 jot(c,'people',contacts[i][0],['Sahil yürüyüşü','Café Mira’da yemek','Evde misafir','Birlikte idman','Forma hediyesi'][k])
 if(story)remember(c,i,story.line,story.answer,story.reply)
 else remember(c,i,'Bugüne ne dersin?',title,['Deniz havası iyi geldi.','Bir dahaki sefere benden!','Çayın kokusu hâlâ üstümde.','Beraber daha iyi çalışıyoruz.','İlk maçta bunu giyeceğim.'][k])
 const note=record(c,contacts[i][0]+' +'+bond+'  ·  '+delta(effect))
 return note+(i===2&&k===0?finishLetter(c,'bench'):i===4&&k===1?finishLetter(c,'cafe'):'')
}
export function schedule(round){
 const list=[0,1,2,3,4,5,6,7]
 for(let k=0;k<round%7;k++)list.splice(1,0,list.pop())
 return list.slice(0,4).map((v,i)=>((i+round)%2?[v,list[7-i]]:[list[7-i],v]))
}
export const opponent=c=>schedule(c.round).find(p=>p.includes(c.club)).find(x=>x!==c.club)
export const away=c=>schedule(c.round).some(([,visitor])=>visitor===c.club)
export const sorted=c=>[...c.table].sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf)
export function skip(c){
 if(retired(c))return c
 const m=before(c)
 const {food,water,energy,mood,awake=0}=c
 advance(c,m)
 // A supervised camp includes meals and rest, while retaining the effects of preparation.
 const camp=clamp(m/300,0,1)
 if(camp){
   c.awake=Math.max(0,awake-2*m)
   for(const [k,v] of Object.entries({food:26+food*.71,water:28+water*.7,energy:32+energy*.66,mood:13+mood*.84})){
     c[k]+=camp*(v-c[k])
   }
 }
 c.outing=null;c.positions={}
 return c
}
function roll(str){
 let g=0
 for(let k=0;k<5;k++)if(Math.random()<clamp(.24+str*.011,.05,.55))g++
 return g
}
export function simulate(c){
 if(retired(c))return null
 const diff=rating(c)*.27+clubs[c.club][4]*.73-clubs[opponent(c)][4]+(ready(c)-50)/7
 const score=[roll(diff),roll(-diff)+(pendingDeal(c)?1:0)]
 const goals=Math.min(score[0],+(Math.random()<(starter(c)?.48:.2)))
 const assists=Math.min(score[0]-goals,+(Math.random()<.39))
 return {score,goals,assists,passes:4,note:Math.min(10,5.4+Math.random()*1.2+goals*1.55+assists)}
}
export function settle(c,result){
 if(retired(c)||c.offers)return null
 const {score,goals,assists,note}=result,foe=opponent(c)
 const w=score[0]>score[1],lose=score[0]<score[1]
 const deduction=c.training?.deduction||0
 const income=c.salary-deduction+goals*800+assists*480+(w?650:0)+Math.round(c.bonds[4]*5)
 const fans=Math.round((44+goals*147+assists*110+(w?110:0))*(1+c.bonds[1]/150))
 const xp=Math.floor(note*9+goals*14+assists*10)
 for(const [a,b] of schedule(c.round)){
   let u=roll(clubs[a][4]-clubs[b][4]),v=roll(clubs[b][4]-clubs[a][4])
   if(a===c.club)[u,v]=score
   if(b===c.club)[v,u]=score
   for(const [id,x,y] of [[a,u,v],[b,v,u]]){
     const row=c.table[id];row.played++;row.gf+=x;row.ga+=y
     if(x>y){row.w++;row.pts+=3}else if(x===y){row.d++;row.pts++}else row.l++
   }
 }
 const deal=settleDeal(c)
 if(deal)result={...result,deal}
 c.results.unshift({...result,foe,round:c.round})
 c.goals+=goals;c.assists+=assists;c.apps++;c.round++
 c.date=c.next+120;c.next+=4*1440
 c.awake=Math.min(1440,(c.awake||0)+120)
 if(!result.forfeit){
  checkOff(c,'match',null,score.join(' – '))
  if(goals||assists)checkOff(c,'contribute',null,goals+' gol · '+assists+' asist')
 }
 jot(c,'cup',clubs[c.club][0]+'  '+score.join(' – ')+'  '+clubs[foe][0],goals+' gol · '+assists+' asist · '+note.toFixed(1)+' puan')
 if(c.training&&!deal?.caught)prepareSchedule(c)
 c.cash+=income;c.earned+=income
 update(c,{energy:-34,water:-29,food:-22,mood:w?16:lose?-11:2,trust:Math.round((note-5.9)*4)+(w?4:-1),fans})
 gain(c,xp);c.guest=-1
 record(c,clubs[foe][0]+'  ·  '+score.join(' – ')+'  ·  '+note.toFixed(1)+' puan  ·  +'+cash(income))
 if(deal){
   const msg=deal.caught?'Şike tespit edildi. Ömür boyu futboldan men edildin. Silas’ın parasına el kondu.':
    'Silas Voss · '+cash(deal.price)+' hesabına geçti. Soruşturma kapandı.'
   record(c,msg)
   jot(c,'book',deal.caught?'Son düdük':'Siyah zarf',msg)
   if(deal.caught)moveToFarm(c)
 }
 if(c.round===7&&!deal?.caught){
   c.rank=sorted(c).findIndex(r=>r.id===c.club)+1
   if(c.rank===1){c.trophies++;c.cash+=11000}
   c.career.unshift({club:c.club,rank:c.rank,season:c.season,goals:c.results.reduce((a,b)=>a+b.goals,0)})
   const power=rating(c)+c.trust/10+c.bonds[4]/12+Math.min(c.fans/950,6)
   const options=clubs.map((_,id)=>id).filter(id=>id!==c.club&&clubs[id][4]<=power)
   c.offers=[c.club,...options.reverse().slice(0,3)].map((id,i)=>({id,wage:Math.round(c.salary*(i?1.21:1.09)+c.bonds[4]*4),bonus:i?2500+Math.round(c.bonds[4]*15):1450}))
 }
 return {...result,income,deduction,fans,xp,foe}
}
export function sign(c,i){
 if(retired(c)||!c.offers?.[i])return
 const o=c.offers[i]
 if(o.id!==c.club)c.trust=42
 changeSquad(c,o.id)
 c.club=o.id;c.clubCard=issueCard(c);c.salary=o.wage;c.cash+=o.bonus
 c.age++;c.round=0;c.season++;c.table=league();c.results=[];c.offers=null
 return record(c,clubs[c.club][0]+' · Yeni sözleşme  ·  '+cash(c.salary)+' / maç')
}
export function bounds(row){
 const [type,x,z,rot]=row, [,w,d]=catalog[type]
 return [x,z,rot%2?d:w,rot%2?w:d]
}
export function valid(c,row,idx){
 const [x,z,w,d]=bounds(row)
 const room=c.starter?studio:{x:7,z:4.95},trim=c.starter?.15:0
 if(Math.abs(x)+w/2>room.x-trim||Math.abs(z)+d/2>room.z-trim)return false
 if(row[0]!=='carpet'){
   if(Math.abs(x)<w/2+.87&&z+d/2>(c.starter?1.15:2.35))return false
   if(c.starter&&Math.abs(x-1.52)<w/2+.44&&Math.abs(z-2.7)<d/2+.44)return false
 }
 if(row[0]!=='carpet'&&Math.abs(c.x-x)<w/2+.28&&Math.abs(c.z-z)<d/2+.26&&c.place==='home')return false
 return !c.home.some((o,i)=>{
   if(i===idx||(o[0]==='carpet')!==(row[0]==='carpet'))return false
   const [a,b,u,v]=bounds(o)
   return Math.abs(x-a)<(w+u)/2-.005&&Math.abs(z-b)<(d+v)/2-.005
 })
}
