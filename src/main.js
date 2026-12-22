import {loadPeople} from './people.js'
import {forecast} from './climate.js'
import {visitShop} from './shops.js'
import * as ui from './ui.js'
import * as sim from './career.js'
import * as story from './story.js'
import {ride} from './transit.js'
import {seconds} from './open-water.js'
import {townMap,addresses} from './townmap.js'
import {World,plans,visits} from './world.js'
import {setup,draw,scene,renderer,cam,T,arc,PI,random} from './engine.js'
import {Match} from './match.js'
import {Field} from './stadium.js'
import {clubs,contacts,roles,food,catalog,skills,clamp,time,cash} from './data.js'
import {sound,listen,music} from './audio.js'
const $=s=>document.querySelector(s)
const pane=$('#ui'),overlay=$('#overlay'),art=$('#art'),view=$('#view'),rain=$('#rain')
const {btn,page,box,title,icon}=ui
function read(k,d){try{return JSON.parse(localStorage.getItem('s27.'+k))??d}catch{return d}}
function write(k,d){try{localStorage.setItem('s27.'+k,JSON.stringify(d))}catch{toast('Kayıt yapılamadı. Tarayıcı depolamasını kontrol et.')}}
const opts={quality:1,seconds:150,sound:true,music:52,...read('options',{})}
let c=read('career',null),state='menu',modal='',pausedFrom=false,keys={},world,match,field,quick=false,profile
let current=0,started=false,busy=false,clock=0,toastTimer,goalTimer,lastUI=0,saved=0,workout,selected=0,navigation,poseTime=0,modeBefore='',contact=-1
const save=()=>{if(c)write('career',c)}
function toast(msg){
 $('#toast').textContent=msg;$('#toast').className='on';clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('#toast').className='',2900)
}
function release(){
 keys={}
 if(match){match.keys={};match.charge=0}
}
function close(){
 overlay.hidden=true;overlay.innerHTML='';overlay.className='';overlay.style.backgroundImage=''
 modal='';release()
}
function show(k,v,prev='close',photo=''){
 release();modal=k;overlay.hidden=false
 overlay.className=photo?'photo':''
 overlay.style.backgroundImage=photo?'linear-gradient(#02091169,#02091199),url(art/'+photo+'.png)':''
 overlay.innerHTML=page(v,prev)
}
function change(mode,bg=''){
 state=mode;close();pane.innerHTML=''
 art.hidden=!bg;view.hidden=!!bg;rain.hidden=mode!=='menu'
 art.className=mode==='menu'?'main':''
 art.style.backgroundImage=bg&&bg!=='main'?'linear-gradient(90deg,#041120b0,transparent),url(art/'+bg+'.png)':''
}
function renderHome(){
 world=null;match=null;field=null;navigation=null;quick=false;pausedFrom=false
 change('menu','main');pane.innerHTML=ui.menu(!!c,opts.sound&&started);highlight(0)
}
function highlight(i,fx=false){
 const items=[...document.querySelectorAll('.menuItem')]
 if(!items.length)return
 i=(i+items.length)%items.length
 if(fx&&current!==i)sound('hover')
 current=i
 items.forEach((el,j)=>{el.classList.toggle('active',j===i);el.tabIndex=j===i?0:-1})
}
function create(){
 change('create','tunnel');pane.innerHTML=ui.createForm()
 $('#role').onchange=()=>$('#bio').textContent=roles[+$('#role').value][3]
 $('#make').onsubmit=e=>{
   e.preventDefault()
   const name=$('#name').value.replace(/[^\p{L} '\-]/gu,'').trim().replace(/ +/g,' ')
   if(name.length<2)return toast('En az iki harfli bir ad gir.')
   c=sim.createCareer(name,+$('#role').value,+$('#club').value,+$('#num').value,+$('#skin').value,$('#hair').selectedIndex)
   save();enterWorld(true)
 }
}
function transition(callback){
 if(busy)return
 release();busy=true;$('#fade').hidden=false;$('#fade').textContent='STRIKER 27'
 setTimeout(async()=>{
  try{await loadPeople();callback()}catch(err){
   console.error(err);renderHome()
   show('error',title('3D görüntü','Sahne açılamadı')+'<p>Grafik hızlandırmayı destekleyen bir tarayıcıda tekrar dene.</p>'+btn('close','Tamam','primary'))
  }finally{busy=false;$('#fade').hidden=true}
 },75)
}
function enterWorld(first=false){
 transition(()=>{
  match=null;field=null;quick=false;pausedFrom=false;poseTime=0
  change('life');setup(opts.quality);world=new World(c)
  pane.innerHTML=ui.hud(c);setHUD()
  if(first){navigation=null;toast('Kiremit Sokak 3 · E ile kapıdan çık, B ile evini düzenle.')}
  if(c.offers)contracts()
 })
}
const lastHTML=new WeakMap()
function renderChanged(node,html){
 if(lastHTML.get(node)===html)return
 node.innerHTML=html
 lastHTML.set(node,html)
}
function setHUD(){
 if(!world||state!=='life')return
 $('#where').textContent=world.location()
 const help=$('#help'),move=c.swim?'Yüz':c.riding?'Sür':'Yürü'
 if(help.dataset.move!==move){
  help.dataset.move=move
  const action=c.riding?'<kbd>Shift</kbd> Hızlan　<kbd>Boşluk</kbd> Fren':
   c.swim?'<kbd>Shift</kbd> Hızlan':'<kbd>E</kbd> Kullan'
  help.innerHTML='<kbd>WASD</kbd> '+move+'　<kbd>← →</kbd> Dön　'+action+'　<kbd>Tab</kbd> Telefon'
 }
 const depth=world.snow&&!c.swim?Math.round(100*world.snow.depth(c.x,c.z)):0
 $('#conditions').textContent=forecast(c).label+(depth?' · '+depth+' cm kar':'')+(c.wetness>.04?' · Islak %'+Math.ceil(c.wetness*100):'')
 $('#date').textContent='Gün '+(sim.day(c)+1)+'　'+time(c.date)
 $('#cash').textContent=cash(c.cash)
 renderChanged($('.needs'),ui.status(c))
 const s=world.spot()
 if(!world.home&&navigation&&Math.hypot(c.x-navigation.x,c.z-navigation.z)<1.9)navigation=null
 if(navigation?.id==='cycle'&&c.riding)navigation=null
 if(world.trialMessage){
  toast(world.trialMessage);world.trialMessage=''
  if(!world.trial.active)save()
 }
 const trial=world.trial?.active?world.trial:null
 const exit=trial?.target||(world.swimming.active?world.swimming.ladder():null)
 const final=exit||plans[c.outing?.k]||navigation||{name:'Boğaz Arena',x:28,z:-4}
 const goal=world.access?.target(c,final)||final
 const route=world.home?null:exit?[[c.x,c.z],[goal.x,goal.z]]:world.paths.route(c.x,c.z,goal)
 const dist=route?.reduce((total,[x,z],i)=>i?total+Math.hypot(x-route[i-1][0],z-route[i-1][1]):0,0)
 const a=route?Math.atan2(route[1][0]-c.x,c.z-route[1][1])-world.yaw:0
 const aim=c.place==='home'?(navigation?navigation.name+' · Kapıdan çık':'Düzenle [B]  ·  Çıkış kapısı'):(trial?.label||goal.name)+'　'+Math.round(dist)+' m <b style="display:inline-block;transform:rotate('+a+'rad)">↑</b>'
 const mission=$('.mission')
 let heading
 if(trial){
  const time=trial.next?seconds(Math.round(trial.elapsed*100)):'1 → 2 → 3 → 1'
  const record=c.seaBest?'Rekor '+seconds(c.seaBest):'Bebek Plajı'
  heading=aim+'<small>'+time+' · '+record+'</small>'
 }else heading=aim+'<small>'+(sim.before(c)?clubs[sim.opponent(c)][0]+' · '+sim.duration(sim.before(c)):'Maç vakti · Oyuncu girişine git')+'</small>'
 renderChanged(mission,heading)
 const group=world.destination(s)
 const key=(s?.id||'')+(group?'group':'')
 const name=s?.name||''
 if($('#prompt').dataset.id!==key||$('#prompt').dataset.name!==name){
  $('#prompt').dataset.id=key
  $('#prompt').dataset.name=name
  $('#prompt').innerHTML=s?btn('interact','<kbd>E</kbd>'+(group?contacts[c.outing.i][0]+' · '+sim.meetTypes[c.outing.k][0]:s.name)):''
 }
 renderChanged($('#bag'),c.hand!=null?btn('consume','<kbd>F</kbd>'+food[c.hand][0]):'')
}
function go(place){
 Object.assign(c,sim.homeArrival(c,place))
 if(place==='home'){navigation=null;c.outing=null}
 save();enterWorld()
}
function map(){
 show('map',townMap(world,c,plans[c.outing?.k]||navigation))
}
function friend(i){
 contact=i
 const near=world.spot()?.id==='friend:'+i
 show('friend',ui.talk(c,i,near))
}
function phone(){show('phone',ui.phone(c))}
function chapter(){
 const step=story.stage(c),[name,hint,i]=story.chapters[step]
 const which=i!=null?'find:'+i:step===2?'court':step===3?'target:stadium':'target:home'
 show('story',title('Yamuk Kale　/　'+step+' · 5',name)+ui.meter(20*step)+'<p>'+hint+'</p>'+
 (c.outing?'<p>Arkadaşınla planını tamamlayınca yeni bir hedef seçebilirsin.</p>':btn(which,'Yolu göster '+icon('pin'),'primary'))+ui.back('phone'))
}
function contracts(){show('offers',ui.contracts(c),null,'locker')}
function log(){
 show('log',title('Hesap hareketleri','Günlük')+'<p>'+cash(c.cash)+' bakiye  ·  '+cash(c.salary)+' maç başı</p>'+
  c.news.map(m=>'<p class="chat">'+m+'</p>').join('')+c.career.map(h=>'<p>'+h.season+'. sezon · '+clubs[h.club][0]+' · '+h.rank+'. sırada · '+h.goals+' gol</p>').join('')+ui.back('phone'))
}
function interaction(){
 if(world.pose==='sit')return
 const s=world.spot()
 if(!s)return toast(c.swim?'Çıkmak için kıyıya yüz veya merdivene yaklaş.':'Bir kişiye, tezgâha veya eşyaya yaklaş.')
 if(world.destination(s)){
   const {i,k}=c.outing,friend=world.companion
   if(Math.hypot(friend.x-c.x,friend.z-c.z)>3.4)return toast(contacts[i][0]+' yolda. Biraz bekle.')
   toast(sim.meet(c,i,k))
   if(!sim.available(c,'meet'+i)){
    world.goodbye()
    world.pose=k===1?'eat':k===3?'lift':''
    poseTime=2.4;sound('hit')
   }
   save();setHUD();return
 }
 if(s.merchant){
  const message=visitShop(c,s.merchant)
  save();setHUD();return toast(message)
 }
 let id=s.id.startsWith('pool:')?'pool':s.id
 if(id.startsWith('friend:'))return friend(+id.split(':')[1])
 if(id.startsWith('item:'))id=catalog[c.home[+id.split(':')[1]][0]][4]
 switch(id){
  case 'trial':{
   const message=world.trial.toggle(c,world.companion)
   if(world.trial.active){
    if(!c.swim)world.yaw=Math.PI
    sound('go')
   }else world.showMarkers?.(null)
   setHUD();return toast(message)
  }
  case 'reader':{
   const msg=world.access.tap(c,world.companion)
   sound(world.access.grant?'hit':'denied')
   setHUD();return toast(msg)
  }
  case 'wading':return toast(s.name)
  case 'cycle':case 'dismount':{
   const msg=world.bicycle.toggle()
   save();setHUD();return toast(msg)
  }
  case 'sea':case 'dry':case 'pool':{
   const msg=world.swimming.change(s)
   save();setHUD();return toast(msg)
  }
  case 'station':case 'bus':{
   const msg=ride(c,id,world)
   save();setHUD();return toast(msg)
  }
  case 'fruit':case 'juice':return action(id==='fruit'?'buy:9':'buy:8')
  case 'spring':{
   const error=sim.pay(c,0,2)
   if(error)return toast(error)
   sim.update(c,{water:28});world.pose='drink';poseTime=1.74
   save();setHUD();return toast((c.z< -68?'Avlu çeşmesi':'Çınar Çeşmesi')+' · Su +28')
  }
  case 'cat':{
   const today=sim.day(c)
   if(c.catDay===today)return toast('Tarçın güneşli bir köşeye kıvrıldı.')
   c.catDay=today;sim.update(c,{mood:6});world.town.greet=clock+3.2
   save();setHUD();return toast('Tarçın kuyruğunu kaldırıp mırladı. Moral +6')
  }
  case 'enter':return go('home')
  case 'exit':return go('street')
  case 'cafe':case 'food':return show('food',ui.menuFood(id==='food'))
  case 'store':return show('store',ui.shop())
  case 'drill':return practice()
  case 'stadium':quick=false;profile=c;return show('lineup',ui.lineup(c,false),'close','tunnel')
  case 'stretch':{
   if(!sim.available(c,'stretch'))return toast('Bugünkü esneme çalışman tamamlandı.')
   const error=sim.pay(c,0,10)
   if(error)return toast(error)
   c.dates.stretch=sim.day(c)
   sim.update(c,{energy:5,mood:3})
   world.pose='stretch';poseTime=3.1
   save();setHUD();return toast('Esneme · Enerji +5 · Moral +3')
  }
  case 'locker':case 'parkseat':case 'bench':case 'swing':
   if(!sim.before(c))return toast('Maç vakti.')
   c.x=s.x;c.z=s.z;world.player.root.rotation.y=0
   world.onSwing=id==='swing'
   world.yaw=world.onSwing?-.24:Math.PI
   world.pose='sit';poseTime=3.7
   sim.advance(c,35);sim.update(c,{mood:7,energy:14})
   save();setHUD();return toast((id==='bench'?'Sahil':id==='swing'?'Bahçe':id==='locker'?'Pulse':'Park')+' molası · Enerji +14 · Moral +7')
  case 'rest':id='rest';break
  case 'lift':case 'bike':return training(id)
  case 'trophy':return show('record',title('Başarılar','Kupalarım')+'<p>'+c.trophies+' şampiyonluk · '+c.goals+' gol · '+c.assists+' asist</p>'+ui.back())
  case 'light':c.lamps=!c.lamps;save();return enterWorld()
 }
 const desc={rest:'1 saat dinlen',sleep:'8 saat uyu',watch:'Maç izle',study:'Taktik çalış',games:'Konsol oyna',brew:'Kahve yap',touch:'Top sektir'}
 if(desc[id]){
  toast(sim.rest(c,id));save();setHUD()
  if(world.home&&c.guest<0&&world.walkers.length)enterWorld()
 }
}
function practice(){
 if(c.hand!=null)return toast('Önce elindekini tüket.')
 if(Math.min(c.food,c.water,c.energy)<18)return toast('İdman için önce dinlen ve beslen.')
 if(sim.before(c)<70)return toast('Maç yaklaştı. Stadyuma git.')
 world.court.start();release();pane.hidden=true;modal='drill'
 overlay.hidden=false;overlay.className='drill'
 overlay.innerHTML=btn('close',icon('close'),'glass pause','Çık')+
  '<div class="training glass"><div class="cap">Kulüp sahası · Bitiricilik</div><strong id="tries"></strong><div class="meter"><i></i></div><small>A / D ile nişan al. Boşluk ile güç ver, bırakınca vur.</small></div>'+
  '<div id="matchInfo"></div><div class="shoot"><button data-key="KeyA">←</button><button data-key="KeyD">→</button><button data-key="Space">Şut</button></div>'
}
function updatePractice(dt){
 const p=world.court,g=p.game
 const event=p.update(dt,+!!(keys.KeyD||keys.ArrowRight)-+!!(keys.KeyA||keys.ArrowLeft))
 if(event)sound(event==='Gol!'?'goal':'hit')
 $('#tries').textContent=g.tries+' / 5 vuruş　·　'+g.goals+' gol'
 $('#matchInfo').textContent=g.message
 const bar=$('.training .meter i')
 bar.style.width=g.power*100+'%';bar.style.background=g.power>.81?'#ff8253':'var(--lime)'
 if(g.done){
   const result=sim.exercise(c,1,g.goals)
   toast(story.challenge(c,g.goals)||result);dismiss();save();setHUD()
 }
}
function training(kind){
 if(c.hand!=null)return toast('Önce elindekini tüket.')
 if(Math.min(c.water,c.energy,c.food)<18)return toast('İdman için en az 18 enerji, su ve tokluk gerekir.')
 if(sim.before(c)<70)return toast('Maç vakti geldi. Stadyuma git.')
 const k=kind==='bike'?0:4
 workout={hits:0,n:0,k,t:0,pos:0}
 show('work',title('Antrenman · 70 dk',k?'Ağırlık':'Kardiyo')+'<p>Çubuk yeşil alandayken Boşluk tuşuna bas. 3 isabet ile '+skills[k]+' +1 kazan.</p><div class="reps"><i></i><b></b></div><strong id="reps">0 / 5</strong>'+btn('rep','Tekrar yap','primary'))
 const s=world.spot()
 world.station={x:s.x,z:s.z,angle:world.home?c.home[+s.id.split(':')[1]][3]*PI*.5:0}
 world.pose=k?'lift':'pedal';poseTime=0;world.jump=0
 overlay.className='exercise'
}
function rep(){
 if(modal!=='work')return
 let w=workout
 if(Math.abs(w.pos-.5)<.135){w.hits++;sound('hit')}
 w.n++;w.t=.03
 if(w.n>=5){
  toast(sim.exercise(c,w.k,w.hits));world.pose='';world.station=null;close();save();setHUD()
 }else $('#reps').textContent=w.n+' / 5  ·  '+w.hits+' isabet'
}
function consume(){
 if(c.hand==null)return toast('Önce mutfaktan veya kafeden bir şey al.')
 world.ate=c.hand
 const [name,,,d]=food[c.hand]
 world.pose=[0,4,7,8].includes(c.hand)?'drink':'eat';poseTime=1.52
 sim.update(c,d);c.hand=null;toast(name+' · '+sim.delta(d));sound('hit');save();setHUD()
}
function edit(refresh=true){
 if(!world.home)return toast('Dekorasyon için evine gir.')
 if(refresh){setup(opts.quality);world=new World(c,true)}
 state='editor';modal='edit';pane.innerHTML=''
 overlay.hidden=false;overlay.className='editor';overlay.innerHTML=ui.editor(c,selected)
 release()
 $('#item').onchange=e=>{selected=+e.target.value;edit(false)}
}
function editAction(id,n){
 const row=c.home[selected]
 if(id==='done')return enterWorld()
 if(id==='place'){
  const idx=c.bag.indexOf(n)
  if(idx<0)return
  let best=null
  for(let z=-4.5;z<4.8&&!best;z+=.42)for(let x=-6.5;x<6.76&&!best;x+=.42){
   const r=[n,x,z,0,2]
   if(sim.valid(c,r,-1))best=r
  }
  if(!best)return toast('Yeterli boş alan yok.')
  c.bag.splice(idx,1);c.home.push(best);selected=c.home.length-1
 }else if(id==='wall')c.wall=(c.wall+1)%6
 else if(id==='floor')c.floor=(c.floor+1)%3
 else if(row){
  if(id==='remove'){c.bag.push(row[0]);c.home.splice(selected,1);selected=0}
  else{
   const r=row.slice()
   if(id==='paint')r[4]=+n
   if(id==='turn')r[3]=(r[3]+1)%4
   if(id==='nudge'){r[1]+=[-.25,0,0,.25][+n];r[2]+=[0,-.25,.25,0][+n]}
   if(id==='move'){r[1]=n.x;r[2]=n.z}
   if(id!=='paint'&&!sim.valid(c,r,selected))return toast('Buraya sığmıyor.')
   c.home[selected]=r
   if(id==='nudge'||id==='move'||id==='turn'){
    world.previewMove(selected)
    save()
    return
   }
  }
 }
 save();edit()
}
function point(e){
 const ray=new T.Raycaster()
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 const hit=ray.intersectObjects(world.items,true).find(h=>!h.object.material.transparent)
 if(hit){
   const idx=world.items.findIndex(q=>{let o=hit.object;while(o&&o!==q)o=o.parent;return !!o})
   if(idx>=0&&c.home[idx][0]!=='carpet'){selected=idx;edit(false);return}
 }
 const at=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())
 if(at)editAction('move',{x:Math.round(at.x*4)/4,z:Math.round(at.z*4)/4})
}
function startmatch(){
 if(!quick){sim.skip(c);save()}
 transition(()=>{
  world=null;change('match')
  setup(opts.quality);match=new Match(profile,gameEvent,opts.seconds,quick)
  field=new Field(match);pane.innerHTML=ui.matchHUD();updateScore();sound('whistle')
 })
}
function gameEvent(type,data){
 if(type==='end'){
  sound('whistle');endMatch(data)
 }else if(type==='info')toast(data)
 else if(type==='goal'){
   sound('goal')
   $('#matchInfo').textContent=data?'Rakip gol':'GOOOL!'
   clearTimeout(goalTimer);goalTimer=setTimeout(()=>{if($('#matchInfo'))$('#matchInfo').textContent=''},2300)
 }else sound(type)
}
function endMatch(data){
 if(!quick)story.gamePhoto(c,data)
 const r=quick?{...data,foe:sim.opponent(profile)}:sim.settle(c,data)
 if(!quick)save()
 show('result',ui.results(profile,r,quick),null,'locker')
}
function updateScore(){
 const m=match,r=m.result,b=m.ball,g=$('#radar').getContext('2d')
 $('#kickoff').hidden=!m.awaiting
 const txt='<div class="scoreboard"><span>'+clubs[profile.club][1]+'</span><b>'+r.score.join(' – ')+'</b><span>'+clubs[m.foe][1]+'</span><small>'+Math.floor(m.minute).toString().padStart(2,0)+':'+String(Math.floor(m.minute%1*60)).padStart(2,'0')+'</small></div>'
 if($('#score').innerHTML!==txt)$('#score').innerHTML=txt
 $('#player').innerHTML='<strong>'+Math.min(10,r.note).toFixed(1)+'</strong>'+profile.num+' · '+profile.name.split(' ').at(-1)+ui.meter(m.stamina)+(m.charge?ui.meter(m.charge*100,'#fe912d'):'')
 g.clearRect(0,0,200,140);g.strokeStyle='#fff8';g.strokeRect(0,0,100,140);g.beginPath();g.arc(100,70,19,0,7);g.stroke()
 for(const p of [...m.players,b]){
  g.fillStyle=p===b?'#fff':p===m.me?'#bcff30':p.side?'#ff704d':'#5bdbff'
  g.beginPath();g.arc(100-p.z*1.85,70+p.x*1.97,p===m.me?5:3,0,7);g.fill()
 }
}
function pause(){
 if(modal||busy||!['life','match'].includes(state))return
 if(state==='life')save()
 show('pause',title('Striker 27','Duraklatıldı')+btn('close','Devam Et','primary')+btn('controls','Kontroller','sub')+btn('options','Ayarlar','sub')+
 (state==='match'&&!quick?btn('abandon','Maçtan Çekil','sub'):btn('home','Ana Menü','sub')))
}
function dismiss(){
 if(modal==='result'||modal==='offers')return
 if(state==='editor')return enterWorld()
 if(modal==='drill'){world.court.end();pane.hidden=false}
 if(!modal){if(state==='create')renderHome();else pause();return}
 if(world){world.pose='';world.station=null}
 close()
 if(pausedFrom){pausedFrom=false;pause()}
}
function action(key){
 if(!key||busy)return
 const [id,n,o]=key.split(':'),i=+n
 const on=started
 started=true;listen(opts)
 if(!['rep','sound'].includes(id))sound('go')
 if(state==='editor')return editAction(id,n)
 switch(id){
  case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();return
  case 'sound':opts.sound=on?!opts.sound:true;listen(opts);write('options',opts);$('[data-act=sound]').innerHTML=icon(opts.sound?'sound':'mute');return
  case 'new':return c?show('confirm',title('Yeni kariyer','Baştan başla')+'<p>Yeni futbolcunu kaydettiğinde mevcut kariyerinin üzerine yazılacak.</p>'+btn('create','Yeni futbolcu oluştur','primary')+btn('close','Vazgeç','sub')):create()
  case 'create':return create()
  case 'resume':return enterWorld()
  case 'home':return renderHome()
  case 'quick':quick=true;profile=sim.makePlayer();return show('lineup',ui.lineup(profile,true),'close','tunnel')
  case 'switch':profile.round=(profile.round+1)%7;return show('lineup',ui.lineup(profile,true),'close','tunnel')
  case 'controls':pausedFrom=modal==='pause';return show('controls',ui.controls())
  case 'options':pausedFrom=modal==='pause';return show('options',ui.settings(opts))
  case 'saveopts':{
   const old=opts.quality
   Object.assign(opts,{quality:+$('#quality').value,adaptive:$('#adaptive').checked,seconds:+$('#seconds').value,music:+$('#music').value,sound:$('#sound').checked})
   write('options',opts);listen(opts)
   dismiss()
   if(state==='menu')renderHome()
   else if(old!==opts.quality){
    setup(opts.quality)
    if(match)field=new Field(match);else world=new World(c)
   }
   return
  }
  case 'pause':return pause()
  case 'close':return dismiss()
  case 'map':return map()
  case 'court':return action('target:court')
  case 'phone':return phone()
  case 'story':return chapter()
  case 'chapter':{
   if(world.spot()?.id!=='friend:'+i)return
   const response=story.choose(c,i,+o)
   if(!response)return
   toast(response);save();setHUD();return chapter()
  }
  case 'decorate':close();return edit()
  case 'cancelwalk':world.goodbye();save();close();setHUD();return toast('Plan iptal edildi.')
  case 'weather':return show('weather',ui.weather(c))
  case 'forecast':{
   c.climate={season:+$('#season').value,sky:+$('#sky').value,time:+$('#lighting').value}
   save();close();setHUD();return
  }
  case 'pov':close();world.pov=!world.pov;return
  case 'log':return log()
  case 'profile':return show('profile',ui.profile(c))
  case 'skill':
   if(!c.sp||c.stats[i]>=99)return toast('Gelişim puanı gerekli veya özellik en yüksek seviyede.')
   c.sp--;c.stats[i]++;save();return action('profile')
  case 'league':return show('league',ui.league(c))
  case 'target':{
   const [,name,x,z]=addresses(c).find(r=>r[0]===n);navigation={id:n,name,x,z}
   close();setHUD();return
  }
  case 'find':{
    const xy=c.positions?.[i]||visits[i]
    navigation={name:contacts[i][0],x:xy[0],z:xy[1]};close();setHUD();return
  }
  case 'social':return show('social',ui.social(c))
  case 'friend':return friend(i)
  case 'reply':toast(sim.chat(c,i,+o));save();setHUD();return friend(i)
  case 'invite':
   if(!world.home)return
   toast(sim.meet(c,i,2));save();return enterWorld()
  case 'meet':
   if(c.riding||c.swim)return toast('Yürüyüş için önce karada ve yaya olmalısın.')
   if(world.spot()?.id!=='friend:'+i)return
   if(plans[+o]&&!world.home){
    if(c.outing)return toast('Önce mevcut planı bitir veya telefondan iptal et.')
    if(c.cash<sim.meetTypes[+o][1])return toast('Bakiyen yetersiz.')
    if(sim.before(c)<sim.meetTypes[+o][2]+1)return toast('Maç saati yaklaştı. Başka zaman plan yapın.')
    c.outing={i,k:+o};world.follow(i)
    navigation=null;close();save();setHUD()
    return toast(contacts[i][0]+' seninle geliyor. '+plans[+o].name+' hedefine yürü ve E tuşuna bas.')
   }
   toast(sim.meet(c,i,+o));save();setHUD();return friend(i)
  case 'interact':return interaction()
  case 'buy':{
   if(c.hand!=null)return toast('Önce elindekini tüket.')
   const [name,price,min]=food[i],error=sim.pay(c,price,min)
   if(error)return toast(error)
   c.hand=i;save();close();setHUD();toast(name+' aldın. F ile tüket.');return
  }
  case 'consume':return consume()
  case 'furn':{
   const error=sim.pay(c,catalog[n][3],0)
   if(error)return toast(error)
   c.bag.push(n);toast(catalog[n][0]+' evine teslim edildi. Evde B ile yerleştir.');save();setHUD();return
  }
  case 'rep':return rep()
  case 'startmatch':return startmatch()
  case 'simulate':sim.skip(c);return endMatch(sim.simulate(c))
  case 'finish':return quick?renderHome():c.offers?contracts():enterWorld()
  case 'abandon':return show('leave',title('Hükmen yenilgi','Maçtan çekil?')+'<p>Bu karşılaşmayı 0 – 3 kaybedeceksin.</p>'+btn('forfeit','Çekil','primary')+btn('close','Devam et','sub'))
  case 'forfeit':match.over=true;return endMatch({score:[0,3],note:3,goals:0,assists:0,passes:0,forfeit:true})
  case 'sign':toast(sim.sign(c,i));save();return enterWorld()
 }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el)action(el.dataset.act);else if(e.target===overlay&&modal!=='edit')dismiss()})
document.addEventListener('pointerover',e=>{
 const el=e.target.closest('.menuItem')
 if(el&&!modal)highlight([...document.querySelectorAll('.menuItem')].indexOf(el),true)
})
function key(k,down){
 if(modal==='drill'&&k!=='Escape'){
  keys[k]=down
  if((k==='Space'||k==='KeyK')&&world.court.game.shoot(down))sound('kick')
  return
 }
 if(!down){keys[k]=false;if(match&&!modal)match.key(k,false);return}
 if(busy)return
 if(k==='Escape')return dismiss()
 if(state==='editor'){
   const dir=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(k)
   if(dir>=0)editAction('nudge',dir)
   if(k==='KeyR')editAction('turn')
   return
 }
 if(modal){
  if(modal==='work'&&k==='Space')rep()
  if(modal==='phone'&&k==='Tab'||modal==='map'&&k==='KeyM'||modal==='weather'&&k==='KeyH')close()
  return
 }
 if(state==='menu'){
  if(k==='ArrowDown'||k==='KeyS')highlight(current+1,true)
  if(k==='ArrowUp'||k==='KeyW')highlight(current-1,true)
  if(k==='Enter'||k==='Space')action($('.menuItem.active').dataset.act)
  return
 }
 if(state==='life'){
  if(k==='Tab')return phone()
  if(k==='KeyM')return map()
  if(k==='KeyE')return interaction()
  if(k==='KeyF')return consume()
  if(k==='KeyH')return action('weather')
  if(k==='KeyV'){world.pov=!world.pov;return}
  if(k==='Space'&&!c.riding)return world.leap()
  if(k==='KeyB')return edit()
  keys[k]=true
 }
 if(state==='match')match.key(k,true)
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code==='F3'){
  e.preventDefault()
  if(!e.repeat)$('#fps').hidden=!$('#fps').hidden
  return
 }
 if(e.code!=='Escape'&&e.target.matches('input,select'))return
 if(e.code==='Tab'&&state==='life'||!modal&&state!=='create'&&['Space','Enter','ArrowDown','ArrowUp'].includes(e.code)||['work','drill'].includes(modal)&&e.code==='Space')e.preventDefault()
 if(!e.repeat)key(e.code,true)
})
document.addEventListener('keyup',e=>key(e.code,false))
let drag=null,stick=null
const held=new Map()
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('[data-key]')
 if(el){
   el.setPointerCapture(e.pointerId);held.set(e.pointerId,el);el.classList.add('down');key(el.dataset.key,true);return
 }
 if(e.target.closest('.stick')){
  const el=e.target.closest('.stick');el.setPointerCapture(e.pointerId)
  const r=el.getBoundingClientRect();stick={id:e.pointerId,el,x:r.x+r.width/2,y:r.y+r.height/2};return
 }
 if(state==='editor'&&e.target===view)return point(e)
 if(e.target===view&&state==='life'&&!modal){drag={x:e.clientX,y:e.clientY,id:e.pointerId};view.setPointerCapture(e.pointerId)}
})
document.addEventListener('pointermove',e=>{
 if(stick?.id===e.pointerId){
   const x=e.clientX-stick.x,y=e.clientY-stick.y
   stick.el.firstChild.style.transform='translate('+clamp(x,-31,31)+'px,'+clamp(y,-31,31)+'px)'
   for(const [i,k] of ['KeyA','KeyD','KeyW','KeyS'].entries())key(k,[-x,x,-y,y][i]>12)
 }
 if(drag?.id===e.pointerId&&state==='life'&&!modal){
  world.yaw+=(e.clientX-drag.x)*.0068
  world.pitch=clamp(world.pitch+(e.clientY-drag.y)*.004,-.88,.52)
  drag.x=e.clientX;drag.y=e.clientY
 }
})
function pointerUp(e){
 if(stick?.id===e.pointerId){
   stick.el.firstChild.style.transform=''
   for(const k of ['KeyA','KeyD','KeyW','KeyS'])key(k,false)
   stick=null
 }
 if(drag?.id===e.pointerId)drag=null
 const el=held.get(e.pointerId)
 if(el){key(el.dataset.key,false);held.delete(e.pointerId);el.classList.remove('down')}
}
document.addEventListener('pointerup',pointerUp);document.addEventListener('pointercancel',pointerUp)
window.addEventListener('blur',()=>{release();if(!modal)pause()})
window.addEventListener('pagehide',()=>{if(['life','editor'].includes(state))save()})
document.addEventListener('visibilitychange',()=>{if(started)listen(opts);if(document.hidden){save();pause()}})
function rainDraw(){
 if(rain.width!==innerWidth||rain.height!==innerHeight){rain.width=innerWidth;rain.height=innerHeight}
 const q=rain.getContext('2d'),w=rain.width,h=rain.height
 q.clearRect(0,0,w,h)
 for(let i=0;i<125;i++){
   const sz=random(i+2),p=(random(i)+clock*(.21+sz*.48))%1
   const x=(random(i+207)*1.14-p*.14)*w,y=p*(h+43)-21
   q.strokeStyle='rgba(205,238,255,'+(.038+sz*.13)+')';q.lineWidth=.42+sz
   q.beginPath();q.moveTo(x,y);q.lineTo(x-3*sz,y+22*sz);q.stroke()
 }
}
let prev=0
function tick(ms){
 const dt=Math.min(.14,(ms-prev)/1000);prev=ms;clock+=dt
 music(state==='match'?'match':state==='life'?world?.home?'home':world?.location().startsWith('Kıyı')?'cafe':world?.location()==='Spor salonu'||world?.location().startsWith('Pulse')?'gym':'street':'menu')
 if(state==='menu'){rainDraw()}
 if(modal==='drill')updatePractice(dt)
 if(state==='life'&&!busy&&(!modal||modal==='work')){
   if(modal==='work'){
    workout.t+=dt;workout.pos=(1-Math.cos(workout.t*4.21))*.5
    $('.reps b').style.left=workout.pos*100+'%'
   }else{
    const was=c.guest
    sim.advance(c,dt*1.1)
    if(was!==c.guest&&world.home)enterWorld()
    if(clock-saved>6){save();saved=clock}
    if(clock-lastUI>.116){setHUD();lastUI=clock}
    if(poseTime>0){
      poseTime-=dt
      if(poseTime<=0){
       if(world.pose==='sit')c.z+=world.onSwing?1.033:.77
       world.onSwing=false
       world.pose=''
      }
    }

   }
   const frames=Math.max(1,Math.ceil(dt/.045))
   for(let i=0;i<frames;i++)world.update(dt/frames,keys,clock)
 }
 if(state==='match'&&!busy&&!modal){
   const steps=Math.ceil(dt*90)
   for(let j=0;j<steps;j++)match.update(dt/steps)
   field.move(dt);updateScore()
 }
 if(!view.hidden&&renderer&&(!modal||modal==='work'||modal==='edit'||modal==='drill'||state!==modeBefore))draw(ms,opts.adaptive!==false)
 modeBefore=state
 requestAnimationFrame(tick)
}
renderHome();requestAnimationFrame(tick)
