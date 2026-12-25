import {loadPeople} from './people.js'
import {roster,portraitCard} from './roster.js'
import {roleSlot} from './formations.js'
import {forecast} from './climate.js'
import {visitShop,dailyIssue,readingError} from './shops.js'
import * as ui from './ui.js'
import * as sim from './career.js'
import {blocks,nextSession,nextBlock,prepareSchedule,routeTo,takesAttendance,trustCost,fine,restConflict} from './training.js'
import {GymSet} from './gym-set.js'
import {Juggling,Tactics} from './technique.js'
import {mount} from './gym.js'
import {recover} from './recovery.js'
import * as story from './story.js'
import {ride} from './transit.js'
import {seconds} from './open-water.js'
import {townMap,addresses} from './townmap.js'
import {World,plans,visits} from './world.js'
import {setup,draw,scene,renderer,cam,T,arc,PI,random} from './engine.js'
import {Match} from './match.js'
import {keyNames,keyboard,releaseInput,passTimes} from './match-input.js'
import {setCamera,lookAround,faceBall} from './head-view.js'
import {updateHeadHUD} from './head-hud.js'
import {Field} from './stadium.js'
import {Highlights} from './highlights.js'
import {ShotMap} from './shot-map.js'
import {ceremony} from './ceremony.js'
import {restarts} from './set-pieces.js'
import {clubs,contacts,roles,food,catalog,skills,clamp,time,cash} from './data.js'
import {sound,listen,music,engineSound,loadStands,loadField,practiceSound,updateStadium,comment,stopComment} from './audio.js'
import {Commentator} from './commentary.js'
import matchClips from './match-clips.js'
import {fanReaction} from './atmosphere.js'
import {espresso,held as handItem,hold,itemName,sip,transfer,capacity} from './belongings.js'
import {bins} from './coffee.js'
import {cars} from './car-specs.js'
import {tank,price,parts,failure,atPump,atShop,service,serviceMinutes,bill,priceOfRepair} from './maintenance.js'
const $=s=>document.querySelector(s)
const pane=$('#ui'),overlay=$('#overlay'),art=$('#art'),view=$('#view'),rain=$('#rain')
const {btn,page,box,title,icon}=ui
function read(k,d){try{return JSON.parse(localStorage.getItem('s27.'+k))??d}catch{return d}}
function write(k,d){try{localStorage.setItem('s27.'+k,JSON.stringify(d))}catch{toast('Kayıt yapılamadı. Tarayıcı depolamasını kontrol et.')}}
const opts={quality:1,seconds:150,sound:true,music:52,...read('options',{})}
opts.layout=opts.layout===1?1:0
opts.matchCamera=[0,1,2].includes(opts.matchCamera)?opts.matchCamera:0
if(!passTimes.includes(opts.passSeconds))opts.passSeconds=.6
let keymap,legends=keyNames(opts.layout)
async function readLegends(){
 try{
  keymap=await navigator.keyboard?.getLayoutMap()
  legends=keyNames(opts.layout,keymap)
  if(match)match.tips=null
 }catch{} // Locale fallback for browsers without keyboard layout access.
}
readLegends()
window.addEventListener('focus',readLegends)
let c=read('career',null),state='menu',modal='',pausedFrom=false,keys={},world,match,field,quick=false,profile
let current=0,started=false,busy=false,clock=0,toastTimer,lastUI=0,saved=0,workout,selected=0,navigation,poseTime=0,modeBefore='',contact=-1
let finishPose,knownAbsences=0
const save=()=>{if(c)write('career',c)}
function toast(msg){
 $('#toast').textContent=msg;$('#toast').className='on';clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('#toast').className='',2900)
}
function clearToast(){
 clearTimeout(toastTimer)
 $('#toast').className=''
}
function release(){
 keys={}
 if(match)releaseInput(match)
}
function close(){
 overlay.hidden=true;overlay.innerHTML='';overlay.className='';overlay.style.backgroundImage=''
 modal='';release()
}
function show(k,v,prev='close',photo=''){
 if(k==='trainingPlan'||k==='restWarning')clearToast()
 release();modal=k;overlay.hidden=false
 overlay.className=photo?'photo':''
 overlay.style.backgroundImage=photo?'linear-gradient(#02091169,#02091199),url(art/'+photo+'.png)':''
 overlay.innerHTML=page(v,prev)
}
function change(mode,bg=''){
 view.style.filter=''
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
  finishPose=workout=null
  if(c.training?.fixture!==c.next){prepareSchedule(c);save()}
  knownAbsences=c.training.absences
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
 const session=nextSession(c),block=nextBlock(c,session)
 if(c.training.absences>knownAbsences){
  const n=c.training.absences-knownAbsences
  knownAbsences=c.training.absences
  toast('Devamsızlık · Güven −'+n*trustCost+' · Maç ücretinden −'+cash(n*fine(c)))
  save()
 }
 $('#where').textContent=world.location()+(c.riding?' · '+Math.round(world.rideSpeed*3.6)+' km/sa':'')
 const auto=world.auto
 if(auto?.message){toast(auto.message);auto.message=''}
 if(auto?.saveNeeded){save();auto.saveNeeded=false}
 const station=auto?.station
 if(station?.question&&!modal&&!busy){
  clearToast()
  const question=station.question
  station.question=null
  if(question==='fuel')speakTo('attendant')
  else afterFill(question)
 }
 pane.classList.toggle('serving',!!station?.active)
 pane.classList.toggle('inCab',!!(world.pov&&c.driving))
 if(station?.active){
  if(!$('#pumpStatus'))pane.insertAdjacentHTML('beforeend','<div id="pumpStatus" class="glass" role="status"></div>')
  $('#pumpStatus').textContent='Kıyı 27   ·   '+station.caption
 }else $('#pumpStatus')?.remove()
 const help=$('#help'),move=auto?.manual?'İt / çek':c.driving?'Araba':c.swim?'Yüz':c.riding?'Sür':'Yürü'
 if(help.dataset.move!==move){
  help.dataset.move=move
  $('#touch .actions [data-key="Space"]').hidden=!c.riding&&!c.driving
  $('#touch .actions [data-key="KeyF"]').hidden=!!(c.riding||c.driving)
  $('#touch .actions [data-key="ShiftLeft"]').hidden=!!c.driving
  const action=c.riding?'<kbd>Shift</kbd> Hızlan　<kbd>Boşluk</kbd> Fren':
   c.swim?'<kbd>Shift</kbd> Hızlan':'<kbd>E</kbd> Kullan'
  help.innerHTML='<kbd>WASD</kbd> '+move+'　<kbd>← →</kbd> Dön　'+action+'　<kbd>Tab</kbd> Telefon'
  if(c.driving)help.innerHTML='<kbd>W S</kbd> Gaz / Geri　<kbd>A D</kbd> Dön　<kbd>Boşluk</kbd> Fren　<kbd>V</kbd> Kamera'
  if(auto?.manual)help.innerHTML='<kbd>W</kbd> İt　<kbd>S</kbd> Çek　<kbd>A D</kbd> Dön　<kbd>E</kbd> Bırak'
 }
 const depth=world.snow&&!c.swim?Math.round(100*world.snow.depth(c.x,c.z)):0
 $('#conditions').textContent=forecast(c).label+(depth?' · '+depth+' cm kar':'')+(c.wetness>.04?' · Islak %'+Math.ceil(c.wetness*100):'')
 $('#date').textContent='Gün '+(sim.day(c)+1)+'　'+time(c.date)
 $('#cash').textContent=cash(c.cash)
 renderChanged($('.needs'),ui.status(c))
 const s=finishPose?null:world.spot()
 if(!world.home&&navigation&&Math.hypot(c.x-navigation.x,c.z-navigation.z)<1.9)navigation=null
 if(navigation?.id==='cycle'&&c.riding)navigation=null
 if(navigation?.id==='car'&&c.driving)navigation=null
 if(world.trialMessage){
  toast(world.trialMessage);world.trialMessage=''
  if(!world.trial.active&&!world.cycleTrial.active)save()
 }
 const trial=world.trial?.active?world.trial:null
 const ride=world.cycleTrial?.active?world.cycleTrial:null
 const exit=trial?.target||(world.swimming.active?world.swimming.ladder():null)
 if(navigation?.block&&(c.training.done.includes(navigation.block)||c.training.missed.includes(blocks[navigation.block].venue)||!session))navigation=null
 const today=block&&session.open<=c.date?routeTo(block):null
 const final=exit||ride?.target||plans[c.outing?.k]||navigation||today||{name:'Boğaz Arena',x:28,z:-4}
 const goal=world.access?.target(c,final)||final
 const route=world.home?null:exit||ride?.next?[[c.x,c.z],[goal.x,goal.z]]:world.paths.route(c.x,c.z,goal)
 const dist=route?.reduce((total,[x,z],i)=>i?total+Math.hypot(x-route[i-1][0],z-route[i-1][1]):0,0)
 const a=route?Math.atan2(route[1][0]-c.x,c.z-route[1][1])-world.yaw:0
 const aim=c.place==='home'?(navigation?navigation.name+' · Kapıdan çık':'Düzenle [B]  ·  Çıkış kapısı'):(ride?.label||trial?.label||goal.name)+'　'+Math.round(dist)+' m <b style="display:inline-block;transform:rotate('+a+'rad)">↑</b>'
 const mission=$('.mission')
 let heading
 if(c.driving||auto?.manual){
  const p=c.car
  const warning=p.fuel<=0?'Benzin bitti':p.fuel<=5?'Yedek yakıt':''
  const note=auto.manual?'W · İt　S · Çek':aim
  heading=note+(warning?'<small class="warning">'+warning+'</small>':'')+'<small>'+p.fuel.toFixed(1)+' / '+tank+' L</small>'+
    '<div class="meter"><i style="width:'+100*p.fuel/tank+'%;background:'+(p.fuel<=5?'#ff7644':'#bcfb3d')+'"></i></div>'
 }else if(ride){
  const time=ride.next?seconds(Math.round(ride.elapsed*100)):'Sahilden kulübe'
  const record=c.cycleBest?'Rekor '+seconds(c.cycleBest):'İlk tur'
  heading=aim+'<small>'+time+' · '+record+'</small>'
 }else if(trial){
  const time=trial.next?seconds(Math.round(trial.elapsed*100)):'1 → 2 → 3 → 1'
  const record=c.seaBest?'Rekor '+seconds(c.seaBest):'Bebek Plajı'
  heading=aim+'<small>'+time+' · '+record+'</small>'
 }else heading=aim+'<small>'+(sim.before(c)?clubs[sim.opponent(c)][0]+' · '+sim.duration(sim.before(c)):'Maç vakti · Oyuncu girişine git')+'</small>'
 if(block&&!ride&&!trial&&!c.driving&&!auto?.manual){
  const urgent=session.close-c.date<120
  heading+=btn('trainingPlan',icon('bolt')+ui.sessionLine(c),urgent?'nextSet late':'nextSet','Antrenman programı')
 }
 renderChanged(mission,heading)
 const group=world.destination(s)
 const key=(s?.id||'')+(group?'group':'')
 const name=s?.name||''
 if($('#prompt').dataset.id!==key||$('#prompt').dataset.name!==name){
  $('#prompt').dataset.id=key
  $('#prompt').dataset.name=name
  $('#prompt').innerHTML=s?btn('interact','<kbd>E</kbd>'+(group?contacts[c.outing.i][0]+' · '+sim.meetTypes[c.outing.k][0]:s.name)):''
 }
 const coffee=c.hand===espresso
 const cargo=s?.id==='trunk'&&c.car.open
 const useItem=finishPose||c.hand==null?'':coffee&&!handItem(c).sips?btn('findBin','Boş bardak · Çöp kutusunu bul'):
  btn('consume','<kbd>F</kbd>'+itemName(handItem(c))+(coffee?' · İç':''))
 const near=auto?.nearby&&!auto.busy&&!c.riding&&!c.swim&&c.hand==null
 const motor=near&&!cargo&&!auto.manual?btn('vehicleMenu','<kbd>Y</kbd>'+(atPump(c.car)?'Benzin al':atShop(c.car)?'Servis':'Araç durumu'))+
   (!c.driving&&!c.car.open?btn('push','<kbd>P</kbd>İt / çek'):''):''
 renderChanged($('#bag'),c.riding?btn('cycleTrial','<kbd>T</kbd>'+(ride?'Parkurdan ayrıl':'Bisiklet parkuru')):
  motor+useItem+(cargo?btn('cargo','<kbd>G</kbd>Bagaj · '+c.car.cargo.length+'/'+capacity):
   coffee&&!finishPose?btn('putCup','<kbd>G</kbd>Bırak'):''))
 if(c.driving)dashboard()
 else $('#dash')?.remove()
}
const switches={KeyQ:'left',KeyR:'right',KeyX:'hazard',KeyJ:'wipers',KeyL:'lights',KeyC:'horn'}
function dashboard(){
 const d=world.auto.drive
 if(!$('#dash')){
  const names=['← Sol','Sağ →','△ Dörtlü','Silecek','Far','Korna']
  const buttons=Object.entries(switches).map(([key,id],i)=>btn('vehicle:'+id,'<kbd>'+key.slice(3)+'</kbd><span>'+names[i]+'</span>')).join('')
  pane.insertAdjacentHTML('beforeend','<div id="dash" class="glass"><strong></strong>'+buttons+btn('pov','<kbd>V</kbd><span>Kamera</span>')+'</div>')
 }
 $('#dash strong').textContent=(d.speed<0?'R':d.speed>0?'D':'P')+'　'+Math.round(Math.abs(d.speed)*3.6)+' km/sa'
 for(const el of document.querySelectorAll('#dash button[data-act^="vehicle:"]')){
  const id=el.dataset.act.split(':')[1]
  const active=id==='lights'?(d.lights??world.auto.night):id==='wipers'?d.wipers>0:d.signal===id
  el.classList.toggle('enabled',active)
  el.classList.toggle('flash',d.flash&&(id===d.signal||d.signal==='hazard'&&['left','right'].includes(id)))
  if(id==='wipers')el.lastChild.textContent=['Silecek','Yavaş','Hızlı'][d.wipers]
 }
}
function serviceTime(job){
 const minutes=serviceMinutes(c,job)
 return minutes?sim.duration(minutes):'Hemen'
}
function fuelOptions(p){
 const full=Math.ceil((tank-p.fuel)*price)
 const limit=Math.min(c.cash,full)
 let html='<div class="fuelAmount"><label for="fuelCash">Tutar (₺)</label><input type="number" inputmode="numeric" id="fuelCash" min="1" step="1" max="'+limit+'" placeholder="1 – '+limit+'">'+btn('fuel:custom','Doldur','primary')+'</div>'
 html+='<div class="fuelSums">'+[100,250,500].filter(fee=>fee<=limit).map(fee=>btn('fuel:'+fee,cash(fee),'sub')).join('')+'</div>'
 for(const [job,amount] of [['five',5],['fill',tank-p.fuel]]){
  if(job==='five'&&tank-p.fuel<=5)continue
  html+=box('maintenance:'+job,(job==='five'?'5 L al':'Depoyu doldur')+' · '+cash(Math.ceil(amount*price)),price+' ₺ / L · '+serviceTime(job))
 }
 return html
}
function afterFill(question){
 const {fee,litres}=world.auto.station.quote
 const heading=title('Emre  ·  Kıyı 27  ·  '+cash(c.cash),question==='wash'?'Camı sileyim mi?':'İyi yolculuklar!')
 if(question==='wash'){
  show('wash',heading+'<p>'+litres.toFixed(2)+' litre benzin koydum. Toplam '+cash(fee)+'. Ön camı da ücretsiz temizleyebilirim.</p>'+
   box('wash:yes','Evet, lütfen','Ön camı temizle')+box('wash:no','Gerek yok, teşekkürler','Devam et'))
 }else{
  const choices=[20,50,100].filter(x=>x<=c.cash).map(x=>btn('tip:'+x,cash(x),'sub')).join('')
  show('tip',heading+(choices?'<p>Emre’ye bahşiş bırakmak ister misin?</p><div class="fuelSums">'+choices+'</div>':'')+btn('close','Teşekkür et ve ayrıl','primary'))
 }
}
function repairOptions(p,shop,onlyDamaged=false){
 let html=''
 for(const [id,name] of Object.entries(parts)){
  const hp=Math.floor(p.health[id]),cost=priceOfRepair(p,id)
  if(onlyDamaged&&!cost)continue
  html+=shop&&cost?box('maintenance:'+id,name+' · %'+hp,'Onar · '+cash(cost)+' · '+serviceTime(id)):
   '<div class="line"><span>'+name+'</span><strong>%'+hp+'</strong></div>'
 }
 return html
}
const overhaul=p=>box('maintenance:repair','Tam bakım · '+cash(bill(p)),'Tüm parçaları onar · '+serviceTime('repair'))
const relief=()=>box('maintenance:rescue','Acil destek','Geçici motor desteği ve yedek yakıt')
function speakTo(id){
 const p=c.car
 if(id==='cashier'){
  const goods=[4,8,10].map(i=>box('buy:'+i,food[i][0]+' · '+cash(food[i][1]),sim.delta(food[i][3]))).join('')
  return show(id,title('Kıyı Market · '+cash(c.cash),'Derya')+'<p>Hoş geldin! Açmalar yeni geldi. Yanına soğuk bir şey ister misin?</p>'+goods+ui.back())
 }
 const pump=id==='attendant',here=world.auto.stopped&&(pump?atPump(p):atShop(p))
 let html=title((pump?'Kıyı 27':'Sahil Oto')+' · '+cash(c.cash),pump?'Emre':'Cem Usta')
 if(pump&&here&&p.fuel<tank){
  world.auto.station.greeted=true
  html=title('Emre  ·  Kıyı 27  ·  '+cash(c.cash),'Ne kadarlık olsun?')
 }
 if(!here){
  html+='<p>'+(pump?'Arabanı yeşil pompaların yanına getir, depoyu dolduralım.':'Arabayı sarı çizgilerin arasına park et, bir bakalım. Yolda kaldıysan çekici gönderebiliriz.')+'</p>'
  html+=box('target:car','Arabamı bul','Rotayı göster')+box('tow','Çekici çağır','Ücretsiz')
 }else{
  if(failure(p)&&c.cash<1050)html+=relief()
  if(pump){
   html+='<p>'+(p.fuel>=tank?'Depo dolu, iyi yolculuklar!':'Depoda '+p.fuel.toFixed(1)+' litre var. Benzinin litresi '+cash(price)+'.')+'</p>'
   if(p.fuel<tank)html+=fuelOptions(p)
  }else{
   html+='<p>'+(bill(p)?'Arabayı kontrol ettim. İstersen tek tek onaralım, istersen tam bakım yapalım.':'Her şey yolunda. Güle güle kullan!')+'</p>'
   if(bill(p))html+=overhaul(p)+repairOptions(p,true,true)
  }
 }
 show(id,html+ui.back())
}
function vehicleMenu(){
 const a=world.auto,p=c.car
 if(!a)return
 const pump=atPump(p),shop=atShop(p),here=a.nearby&&a.stopped
 const trouble=failure(p)
 let html=title('34 SK 027 · '+(p.mileage/1000).toFixed(2)+' km · '+cash(c.cash),shop?'Sahil Oto':pump?'Kıyı 27':'Arabam')
 html+='<p>'+(trouble?trouble+' · ':'')+p.fuel.toFixed(1)+' / '+tank+' L benzin · Hararet %'+Math.round(p.heat*100)+'</p>'
 if(!a.stopped)html+='<p>İşlem yapmak için önce tamamen dur.</p>'
 if(a.canChoose)html+=box('garage','Araç seç',a.spec.name+' · '+a.spec.trim)
 if(here&&pump&&p.fuel<tank)html+=fuelOptions(p)
 else if(!pump)html+=box('target:petrol','Benzinliğe git','Doğu Sahil Yolu · Rotayı göster')
 if(here&&shop&&bill(p))html+=overhaul(p)
 else if(!shop)html+=box('target:workshop','Servise git','Sahil Oto · Rotayı göster')
 if(here&&trouble&&(shop||pump)&&c.cash<1050)html+=relief()
 if(a.stopped)html+=box('tow','Çekici çağır','Benzinlik veya servis · Ücretsiz')
 html+='<h3>Parça durumu</h3>'+repairOptions(p,here&&shop)
 show('vehicleMenu',html+ui.back())
}
function luggage(){
 if(!c.car?.open||world.spot()?.id!=='trunk')return
 const trunk=c.car.cargo
 let html=title('34 SK 027 · '+trunk.length+' / '+capacity,'Bagaj')
 if(c.hand!=null)html+=box('cargo:store',itemName(handItem(c)),'Elindekini bagaja koy')
 if(trunk.length)html+='<h3>Bagajdaki eşyalar</h3>'+trunk.map((v,i)=>box('cargo:take:'+i,itemName(v),v.goods?'Depoya geri al':'Eline al')).join('')
 if(c.bag.length)html+='<h3>Depodan yükle</h3>'+c.bag.map((key,i)=>box('cargo:pack:'+i,catalog[key][0],'Bagaja koy')).join('')
 if(!trunk.length&&!c.bag.length&&c.hand==null)html+='<p>Bagaj boş. Kafeden yiyecek alabilir veya depodaki eşyalarını buraya yükleyebilirsin.</p>'
 show('cargo',html+ui.back())
}
function go(place){
 Object.assign(c,sim.homeArrival(c,place))
 if(place==='home'){navigation=null;c.outing=null}
 save();enterWorld()
}
function map(){
 const s=nextSession(c)
 show('map',townMap(world,c,plans[c.outing?.k]||navigation||(s&&s.open<=c.date?routeTo(nextBlock(c,s)):null)))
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
function interaction(acceptRisk=false){
 if(world.pose==='sit'||finishPose||modal)return
 const s=world.spot()
 if(!s)return toast(c.swim?'Çıkmak için kıyıya yüz veya merdivene yaklaş.':'Bir kişiye, tezgâha veya eşyaya yaklaş.')
 if(world.destination(s)){
   const {i,k}=c.outing,friend=world.companion
   if(Math.hypot(friend.x-c.x,friend.z-c.z)>3.4)return toast(contacts[i][0]+' yolda. Biraz bekle.')
   if(k===3)return training(s.id,s,i)
   if(c.hand!=null)return toast('Buluşma için önce elini boşalt.')
   if(c.cash<sim.meetTypes[k][1])return toast('Bakiyen yetersiz.')
   if(sim.before(c)<sim.meetTypes[k][2])return toast('Maç saati yaklaştı. Başka zaman plan yapın.')
   if(k===0)seatAt(s)
   friend.pose='talk'
   return perform(k===1?'eat':'sit',3.67,k===1?3:null,()=>{
    friend.pose=''
    const msg=sim.meet(c,i,k)
    if(!sim.available(c,'meet'+i))world.goodbye()
    return msg
   })
 }
 if(s.merchant){
  if(s.id==='books')return training('study',s)
  const message=visitShop(c,s.merchant)
  save();setHUD();return toast(message)
 }
 let id=s.id.startsWith('pool:')?'pool':s.id
 if(id.startsWith('friend:'))return friend(+id.split(':')[1])
 if(id.startsWith('item:'))id=catalog[c.home[+id.split(':')[1]][0]][4]
 switch(id){
  case 'mechanic':case 'attendant':case 'cashier':return speakTo(id)
  case 'releaseCar':case 'push':return action('push')
  case 'driver':{
   const msg=world.auto.toggle()
   release();save();setHUD();if(msg)toast(msg);return
  }
  case 'trunk':
   c.car.open=!c.car.open;sound('latch');save();setHUD()
   return toast(c.car.open?'Bagaj açık · G ile eşya koy veya al.':'Bagaj kapandı.')
  case 'dispose':case 'pickup':case 'putCup':return useCup(s)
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
   if(world.cycleTrial.active){
    world.cycleTrial.stop()
    world.showCourse?.(null)
   }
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
   if(c.hand!=null)return toast('Önce elini boşalt.')
   if(sim.before(c)<2)return toast('Maç vakti geldi.')
   return perform('drink',1.52,0,()=>{
    sim.advance(c,2);sim.update(c,{water:28})
    return (c.x>118?'İğde Çeşmesi':c.z< -68?'Avlu çeşmesi':'Çınar Çeşmesi')+' · Su +28'
   })
  }
  case 'cat':{
   const today=sim.day(c)
   if(c.catDay===today)return toast('Tarçın güneşli bir köşeye kıvrıldı.')
   if(c.hand!=null)return toast('Tarçın’ı sevmek için önce elini boşalt.')
   const duration=3.96
   world.recovery={...recover(world,id,s),duration}
   return perform('pet',duration,null,()=>{
    c.catDay=today;sim.update(c,{mood:6})
    return 'Tarçın kuyruğunu kaldırıp mırladı. Moral +6'
   })
  }
  case 'enter':return go('home')
  case 'exit':return go('street')
  case 'cafe':case 'food':return show('food',ui.menuFood(id==='food'))
  case 'store':return show('store',ui.shop())
  case 'drill':case 'slalom':case 'rondo':return practice(id)
  case 'stadium':quick=false;profile=c;return lineup()
  case 'locker':case 'parkseat':case 'bench':case 'swing':
   if(!sim.before(c))return toast('Maç vakti.')
   if(!acceptRisk&&restConflict(c,35))return show('restWarning',ui.restWarning(c,35))
   seatAt(s)
   return perform('sit',3.7,null,()=>{
    sim.advance(c,35);sim.update(c,{mood:7,energy:14})
    return (id==='bench'?'Sahil':id==='swing'?'Bahçe':id==='locker'?'Pulse':'Park')+' molası · Enerji +14 · Moral +7'
   })
  case 'rest':id='rest';break
  case 'stretch':case 'lift':case 'bike':case 'study':case 'touch':return training(id,s)
  case 'trophy':return show('record',title('Başarılar','Kupalarım')+'<p>'+c.trophies+' şampiyonluk · '+c.goals+' gol · '+c.assists+' asist</p>'+ui.back())
  case 'light':c.lamps=!c.lamps;save();return enterWorld()
 }
 const duration={rest:3.63,sleep:4.45,watch:4.18,games:4.31,brew:1.52}[id]
 if(duration){
  const minutes=sim.restDuration(c,id)
  if(!minutes||sim.before(c)<minutes)return toast('Maç saati yaklaştı. Stadyuma git.')
  const brew=id==='brew'
  if(brew&&c.hand!=null)return toast('Kahve için önce elini boşalt.')
  if(!acceptRisk&&restConflict(c,minutes))return show('restWarning',ui.restWarning(c,minutes))
  if(!brew&&world.home)world.recovery={...recover(world,id,s),duration}
  const pose=brew?'drink':world.recovery?.seated?'sit':'relax'
  return perform(pose,duration,brew?espresso:null,()=>{
   const msg=sim.rest(c,id)
   if(world.home&&c.guest<0&&world.walkers.length)enterWorld()
   return msg
  })
 }
}
function practice(kind){
 const error=sim.trainingError(c,kind,'club')
 if(error)return toast(error)
 clearToast()
 const race=kind==='slalom',pass=kind==='rondo'
 loadField(matchClips.field)
 world.court.start(kind);release();pane.hidden=true;modal='drill'
 overlay.hidden=false;overlay.className=pass?'drill rondo':'drill'
 const hint=race?'W ile topu sür. A / D ile yeşil kapıya yönel.':pass?'A / D ile boş oyuncuyu seç. Boşluk ile güç ver, bırakınca pas at.':'A / D ile nişan al. Boşluk ile güç ver, bırakınca vur.'
 const mode=takesAttendance(c,kind,'club')?'Takım idmanı':'Serbest çalışma'
 overlay.innerHTML=btn('close',icon('close'),'glass pause','Çık')+
  '<div class="training glass"><div class="cap">'+mode+' · '+blocks[kind].name+'</div><strong id="tries"></strong><div class="meter"><i></i></div><small>'+hint+'</small></div>'+
  '<div id="matchInfo"></div><div class="shoot"><button data-key="KeyA">←</button><button data-key="KeyD">→</button><button data-key="Space">'+(race?'Top sür':pass?'Pas':'Şut')+'</button></div>'
 if(pass){
  const [left,right]=world.court.passing.squad
  const [a,b]=$('.shoot').children
  a.textContent='← '+left.number;b.textContent=right.number+' →'
  a.setAttribute('aria-label',left.name);b.setAttribute('aria-label',right.name)
 }
}
function updatePractice(dt){
 const p=world.court,g=p.game,race=p.kind==='slalom',pass=p.kind==='rondo'
 const side=g.side,net=g.net
 const event=p.update(dt,+!!(keys.KeyD||keys.ArrowRight)-+!!(keys.KeyA||keys.ArrowLeft),keys.Space||keys.KeyW||keys.ArrowUp)
 if(p.kick){practiceSound('shot',.35+.65*g.power);p.kick=false}
 if(race&&side!==g.side)practiceSound('touch',.45+.5*g.speed/5.65,g.side*.14)
 if(!net&&g.net)practiceSound('net',.77,g.z*.12)
 if(event==='Kurtarış!')practiceSound('glove',.79,g.keeper*.17)
 if(event==='Dışarı!'&&g.vx<0)practiceSound('post',.7,g.z*.1)
 if(pass){
  for(const cue of g.sounds)practiceSound(...cue)
  g.sounds.length=0
  const row=$('#tries'),[a,b,button]=$('.shoot').children
  const message=g.message||(g.tries-g.completed)+' top kaybı'
  row.textContent=g.completed+' / '+blocks.rondo.goal+' pas　·　'+message
  row.classList.toggle('intercepted',!!g.message&&g.phase!=='finish'&&g.receiver===g.marker)
  a.classList.toggle('chosen',g.side<0)
  b.classList.toggle('chosen',g.side>0)
  const label=g.phase==='ready'?(g.hold?'Bırak':'Pas'):'Bekle'
  if(button.textContent!==label)button.textContent=label
  button.parentElement.classList.toggle('waiting',g.phase!=='ready')
 }else{
  $('#tries').textContent=race?g.tries+' / 6 kapı　·　'+g.elapsed.toFixed(1)+' sn':g.tries+' / 5 vuruş　·　'+g.goals+' gol'
  $('#matchInfo').textContent=race?(g.blocked?(g.x<g.target.x?'Sağa yönel →':'← Sola yönel'):''):g.message
 }
 const bar=$('.training .meter i')
 bar.style.width=(race?g.tries/6:g.power)*100+'%';bar.style.background=!pass&&g.power>.81?'#ff8253':'var(--lime)'
 if(g.done){
   const result=sim.completeTraining(c,p.kind,'club',p.kind==='drill'?g.goals:g.score)
   const storyResult=p.kind==='drill'&&story.challenge(c,g.goals)
   dismiss();save();setHUD();toast(storyResult||result)
 }
}
function training(kind,spot,partner){
 const book=spot.merchant?.id==='books'
 const venue=book?'shop':world.home?'home':world.court.inside(c.x,c.z)?'club':'gym'
 const error=book?readingError(c,spot.merchant):sim.trainingError(c,kind,venue)
 if(error)return toast(error)
 clearToast()
 release()
 workout=kind==='touch'?new Juggling():kind==='study'?new Tactics(sim.day(c)+c.num):new GymSet(kind)
 if(kind==='touch')loadField(matchClips.field)
 if(book){
  practiceSound('page')
  workout.goal=1
  workout.issue=dailyIssue(c)
  workout.merchant=spot.merchant
 }
 workout.venue=venue;workout.partner=partner
 world.station=mount(world,spot,workout)
 world.pose=kind==='bike'?'pedal':kind
 poseTime=world.jump=0
 pane.hidden=true;modal='work'
 overlay.className='exercise';overlay.hidden=false
 overlay.innerHTML=ui.workout(workout,c,venue)
 updateSet(0)
}
function updateSet(dt){
 const w=workout
 const returning=w.phase==='return'&&w.time===0&&w.valid,turn=w.angle
 if(w.step(dt)&&w.kind==='touch')practiceSound('control',.73,w.side*.13)
 if(returning)practiceSound(w.kind)
 if(w.kind==='bike'&&w.rpm>20&&Math.floor(turn/PI)!==Math.floor(w.angle/PI))practiceSound('pedal',w.rpm/100)
 const bike=w.kind==='bike',touch=w.kind==='touch',study=w.kind==='study',cue=$('.setCue')
 const good=bike?w.rpm>=w.zone[0]&&w.rpm<=w.zone[1]:touch?w.playable:study?w.phase==='pass'&&w.hit:w.onTime||w.phase==='return'&&w.clean
 cue.firstChild.textContent=w.cue
 cue.lastChild.textContent=study?'':touch?w.drops+' kayıp':bike?Math.round(w.rpm)+' / '+w.zone.join('–')+' dev/dk':
   w.phase==='load'?(w.releaseNow?(w.onTime?'Şimdi':'Süre aşıldı'):(Math.ceil((w.releaseAt-w.time)*10)/10).toFixed(1)+' sn'):w.stretch?'Nefes al':w.hits+' iyi tekrar'
 cue.classList.toggle('good',good)
 $('#setCount').textContent=w.reps+' / '+w.goal
 for(const [i,el] of document.querySelectorAll('.setSteps i').entries()){
  el.style.setProperty('--done',100*(i<w.reps?1:i===w.reps&&!study&&!touch?w.progress:0)+'%')
 }
 if(study){
  for(const [i,el] of document.querySelectorAll('.laneChoice button').entries())el.classList.toggle('active',i===w.chosen)
 }else{
  const band=$('.effort i'),label=$('.setGuide button span')
  const instruction=touch?(w.pressed?'Bırak':'Dokun'):w.button
  if(label.textContent!==instruction)label.textContent=instruction
  // Leave a little room after the green timing window, so a player can
  // see the difference between a clean release and holding too long.
  const [start,end]=bike?w.zone:touch?[0,w.playable?.714:0]:[w.releaseAt,w.releaseBy]
  const scale=bike?110:touch?1:w.barDuration
  const ratio=bike?w.rpm/scale:touch?w.progress:w.phase==='load'?Math.min(1,w.time/scale):
   w.phase==='return'?w.stopAt*Math.max(0,1-w.time/w.recover):0
  band.style.left=100*start/scale+'%';band.style.width=100*(end-start)/scale+'%'
  $('.effort b').style.left=ratio*100+'%'
 }
 if(w.done){
  const result=w.issue?visitShop(c,w.merchant):sim.completeTraining(c,w.kind,w.venue,w.score)
  if(w.partner!=null){
   sim.meet(c,w.partner,3,true)
   world.goodbye()
  }
  dismiss();save();setHUD();toast(result)
 }
}
function seatAt(s){
 c.x=s.x;c.z=s.z;world.player.root.rotation.y=0
 world.onSwing=s.id==='swing'
 world.yaw=world.onSwing?-.24:Math.PI
}
function perform(pose,duration,item,complete){
 if(finishPose)return
 world.ate=item;world.pose=pose;poseTime=duration;finishPose=complete
 if(pose==='drink')sound('sip')
 setHUD()
}
function finishAction(){
 if(world.pose==='sit'&&!world.recovery)c.z+=world.onSwing?1.033:.77
 if(world.recovery){
  world.recovery=null
  $('#view').style.filter=''
 }
 world.onSwing=false
 world.pose=''
 const done=finishPose
 finishPose=null
 if(done){const message=done();save();toast(message);setHUD()}
}
function useCup(s){
 if(world.pose==='drink')return toast('Önce yudumunu bitir.')
 const msg=world.coffee.use(s)
 if(msg){sound('hit');save();setHUD();toast(msg)}
}
function consume(){
 if(c.driving||c.riding||finishPose||modal)return
 if(c.hand==null)return toast('Önce mutfaktan veya kafeden bir şey al.')
 if(c.hand===espresso){
  if(!handItem(c).sips)return action('findBin')
  return perform('drink',1.28,espresso,()=>{
   sip(c)
   return c.sips?'Espresso · Bir yudum kaldı.':'Kahven bitti. Bardağı bir çöp kutusuna atabilirsin.'
  })
 }
 const [name,,,d]=food[c.hand]
 perform([0,4,7,8].includes(c.hand)?'drink':'eat',1.52,c.hand,()=>{
  sim.update(c,d);hold(c,null)
  return name+' · '+sim.delta(d)
 })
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
function lineup(live=false){
 show(live?'tactics':'lineup',ui.lineup(profile,quick,opts.layout,legends,live),'close',live?'':'tunnel')
}
function squad(index=roleSlot(profile.role)){
 if(!['squad','tactics','lineup'].includes(modal)||!(index>=0&&index<22))return
 const html=roster(profile,index)
 if(modal==='squad'){
  const panel=overlay.querySelector('.panel')
  panel.innerHTML=btn('squadBack',icon('close'),'x','Kapat')+html
  panel.querySelector('.rosterList [aria-pressed=true]').focus({preventScroll:true})
  if(innerWidth<690)panel.scrollTop=0
 }else show('squad',html,'squadBack',state==='match'?'':'tunnel')
 portraitCard(profile,index,$('#portrait'),()=>{
  if(!renderer)setup(opts.quality)
  return renderer
 }).catch(e=>console.warn('Oyuncu portresi yüklenemedi',e))
}
let commentator,review,shotMap
function startmatch(){
 const ready=loadStands(matchClips)
 if(!quick){sim.skip(c);save()}
 transition(()=>{
  world=null;change('match')
  setup(opts.quality);match=new Match(profile,gameEvent,opts.seconds,quick)
  match.passSeconds=opts.passSeconds
  setCamera(match,opts.matchCamera)
  commentator=new Commentator(match,comment,Date.now()%3593)
  commentator.levels(opts)
  field=new Field(match);pane.innerHTML=ui.matchHUD(match);updateScore()
  music('match')
  if(match.start===0&&opts.ceremony!==false){
   field.intro=0;sequence('Boğaz Arena');ceremony(field,0)
  }
  const currentMatch=match
  ready?.then(()=>{
   if(state!=='match'||match!==currentMatch||modal||!match.awaiting)return
   if(field.intro==null)sound('whistle')
  })
 })
}
function sequence(label){
 release()
 $('#sequence strong').textContent=label
 $('#fixtureBar').hidden=field.intro==null
 $('#sequence').hidden=false
}
function skipFilm(natural=false){
 if(state!=='match'||modal)return
 if(!natural||field.intro!=null){stopComment();commentator.skip()}
 if(field.intro!=null){
  field.intro=null
  field.ball.visible=field.shadow.visible=true
  for(const o of field.humans)o.root.visible=true
  sound('whistle')
 }else if(!field.replay.playing)return
 release();field.resume();$('#sequence').hidden=true;updateScore()
}
function gameEvent(type,data){
 commentator.event(type,data)
 const reaction=type==='goal'||type==='save'||type==='nearMiss'
 if(reaction)field.reaction=fanReaction(match,type,data)
 if(opts.highlights!==false)field.replay.event(match,type,reaction?field.reaction:data)
 if(type==='end'){
  field.replay.archive()
  endMatch(data)
 }else if(type==='info')toast(data)
 else if(reaction){
   sound(type,field.reaction)
   if(type!=='goal')return
   $('#toast').className=''
   $('#goalBanner').innerHTML=ui.goalBanner(match)
 }else sound(type,data)
}
function endMatch(data){
 field?.pov?.leave()
 clearToast()
 if(!quick)story.gamePhoto(c,data)
 const r=quick?{...data,foe:sim.opponent(profile)}:sim.settle(c,data)
 if(!quick)save()
 const clips=state==='match'&&!data.forfeit?field.replay.clips:[]
 show('result',ui.results(profile,r,quick,clips),null,'locker')
}
function filmControl(command){
 if(command!=='exit')return review.command(command)
 review.close();review=null
 overlay.hidden=false
 field.watchButton?.focus({preventScroll:true})
}
function updateScore(){
 const m=match,r=m.result,b=m.ball,g=$('#radar').getContext('2d')
 if(m.hudCamera!==m.cam){
  if(m.hudCamera!=null&&!m.awaiting)toast(['Oyuncu takibi','Tribün kamerası','Kafa kamerası · Bakmak için sürükle'][m.cam])
  m.hudCamera=m.cam
 }
 g.canvas.classList.toggle('overhead',m.cam===2)
 updateHeadHUD(field,$('#headHUD'))
 $('#keys').hidden=g.canvas.hidden=$('#player').hidden=m.celebrate>0
 $('#goalBanner').hidden=m.celebrate<=0
 const phase=m.receiver===m.me?'receive':(m.owner||m.last)?.side?'defend':m.owner===m.me?'attack':'off'
 if(m.tips!==phase){
  m.tips=phase
  $('#keys').innerHTML=ui.matchTips(legends,phase)
  const defense=phase==='defend'
  for(const [code,text] of [['KeyJ',defense?'Pres':phase==='off'?'İste':'Pas'],['Space',defense?'Kap':'Şut'],['KeyO',defense?'Kay':'Orta'],['KeyU',defense?'Kaleci':'Ara'],['KeyE',defense?'Karşıla':'Koru']]){
   const el=$('#touch [data-key="'+code+'"]')
   el.textContent=text;el.setAttribute('aria-label',text)
  }
 }
 const banner=$('#kickoff')
 banner.hidden=!m.awaiting&&!m.dead&&!m.foul
 if(m.awaiting)banner.textContent=m.cam===2?'Kafa kamerası · Bakmak için sürükle':'Hareket et veya pas ver · Güç için basılı tut'
 if(m.foul){
  $('#toast').className=''
  banner.textContent='Faul · Geç müdahale'
 }else if(m.dead){
  $('#toast').className=''
  const pass=legends.pass+' · Pas',shot=legends.shoot+' · Şut'
  const key=m.restart==='throw'?legends.pass+' · Taç at':m.restart==='corner'?legends.loft+' · Orta   '+pass:
   m.restart==='penalty'?legends.move+' · Köşe seç   '+shot:m.restart==='offside'?pass:shot+'   '+pass
  const text=restarts[m.restart]+' · '+(m.owner===m.me?key:m.owner.side?'Rakip kullanıyor':pass+' iste')
  if(banner.textContent!==text)banner.textContent=text
 }
 const txt='<div class="scoreboard"><span>'+clubs[profile.club][1]+'</span><b>'+r.score.join(' – ')+'</b><span>'+clubs[m.foe][1]+'</span><small>'+Math.floor(m.minute).toString().padStart(2,0)+':'+String(Math.floor(m.minute%1*60)).padStart(2,'0')+'</small></div>'
 if($('#score').innerHTML!==txt)$('#score').innerHTML=txt
 const power=!field.pov.active&&(m.charge||m.passPower)
 $('#player').innerHTML='<strong>'+Math.min(10,r.note).toFixed(1)+'</strong>'+profile.num+' · '+profile.name.split(' ').at(-1)+ui.meter(m.stamina)+(power?ui.meter(power*100,m.passLoad?'#86edff':'#fe912d'):'')
 g.setTransform(2,0,0,2,0,0)
 g.clearRect(0,0,200,140);g.strokeStyle='#ffffff85';g.lineWidth=1
 g.strokeRect(3,6,194,128);g.beginPath();g.moveTo(100,6);g.lineTo(100,134);g.stroke()
 if(m.cam===2){
  const x=100-m.me.z*1.84,y=70+m.me.x*1.87,a=Math.PI-m.viewYaw
  g.save();g.beginPath();g.rect(3,6,194,128);g.clip()
  const angle=Math.atan(cam.aspect*.686)
  g.fillStyle='#c9ff633e';g.beginPath();g.moveTo(x,y);g.arc(x,y,36,a-angle,a+angle);g.fill();g.restore()
 }
 g.beginPath();g.arc(100,70,17,0,7);g.stroke()
 for(const x of [3,197]){
  const sign=x===3?1:-1
  g.strokeRect(x,32,sign*30,76);g.strokeRect(x,53,sign*10,34)
 }
 for(const p of [...m.players,b]){
  const x=100-p.z*1.84,y=70+p.x*1.87
  g.fillStyle=p===b?'#fff':p===m.me?'#bcff30':p.side?'#ff8462':'#61dfff'
  g.strokeStyle='#081321'
  g.beginPath();g.arc(x,y,p===m.me?5:p===b?2.9:3.7,0,7);g.fill();g.stroke()
  if(p===field.highlight||p===m.owner){
   g.strokeStyle=p===field.highlight?'#80eaff':'#fff'
   g.beginPath();g.arc(x,y,6.4,0,7);g.stroke()
  }
 }
 g.fillStyle='#40f3cf'
 const ref=m.officials[0]
 g.fillRect(98-ref.z*1.84,68+ref.x*1.87,4,4)
}
function pause(){
 if(modal||busy||!['life','match'].includes(state))return
 if(state==='life')save()
 show('pause',title('Striker 27','Duraklatıldı')+btn('close','Devam Et','primary')+(state==='match'?btn('tactics','Taktikler','sub')+ui.shotButton(match.result,'sub'):'')+btn('controls','Kontroller','sub')+btn('options','Ayarlar','sub')+
 (state==='match'&&!quick?btn('abandon','Maçtan Çekil','sub'):btn('home','Ana Menü','sub')))
}
function dismiss(){
 if(modal==='squad')return lineup(state==='match')
 if(shotMap){shotMap.close();shotMap=null;return}
 if(modal==='result'||modal==='offers')return
 if(state==='editor')return enterWorld()
 if(modal==='drill'){world.court.end();pane.hidden=false}
 if(modal==='work'){
  if(world.station.item)world.station.item.visible=true
  workout=null;pane.hidden=false
 }
 if(!modal){if(state==='create')renderHome();else pause();return}
 if(world&&!finishPose){world.pose='';world.station=null}
 close()
 if(pausedFrom){pausedFrom=false;pause()}
}
overlay.addEventListener('input',e=>{
 if(e.target.matches('.volume input'))e.target.nextElementSibling.value='%'+e.target.value
})
function action(key){
 if(!key||busy)return
 if(state==='life'&&!modal&&world?.auto?.busy)return
 const [id,n,o]=key.split(':'),i=+n
 if(state==='life'&&!modal&&finishPose&&id!=='pause')return
 if(review)return id==='film'&&filmControl(n)
 if(id==='shots'&&!shotMap){
  const saved=modal==='league'
  const r=saved?c.results.find(r=>r.round===i):{...match.result,foe:match.foe}
  if(!r?.shots?.length)return
  shotMap=new ShotMap(overlay,saved?c.club:match.c.club,r,modal==='result'?field.replay.clips:[],
   overlay.querySelector('[data-act="'+key+'"]'))
  return
 }
 if(id==='watch'&&modal==='result'){
  field.watchButton=(shotMap?.panel??overlay).querySelector('[data-act="'+key+'"]')
  overlay.hidden=true
  review=new Highlights(field,pane,n,shotMap?'Şut haritası':'Maç sonu')
  return
 }
 if(id==='skipFilm')return skipFilm()
 if(id==='faceBall'&&state==='match'&&!modal&&field.intro==null&&!field.replay.playing)return faceBall(match)
 const on=started
 started=true;listen(opts)
 if(!['rep','sound','vehicle'].includes(id))sound('go')
 if(state==='editor')return editAction(id,n)
 switch(id){
  case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();return
  case 'vehicle':if(c?.driving&&!modal){world.auto.control(n);setHUD();return}break
  case 'vehicleMenu':return vehicleMenu()
  case 'garage':{
   if(!world.auto?.canChoose)return
   const list=Object.entries(cars).map(([key,m])=>box('choose:'+key,m.name+(c.car.model===key?' · Seçili':''),m.trim)).join('')
   return show('garage',title('34 SK 027','Araç seç')+'<p>Yakıt, kilometre, hasar ve bagaj yeni araca aktarılır.</p>'+list+ui.back('vehicleMenu'))
  }
  case 'choose':{
   if(modal!=='garage'||!world.auto)return
   const reason=world.auto.choose(n)
   if(reason)return toast(reason)
   close();save();setHUD();return toast(world.auto.spec.name+' · E ile bin, V ile kokpite geç.')
  }
  case 'wash':{
   if(modal!=='wash')return
   if(n==='yes'){world.auto.station.start(true);close();setHUD()}
   else afterFill('tip')
   return
  }
  case 'tip':{
   if(modal!=='tip'||![20,50,100].includes(i))return
   const error=sim.pay(c,i,0)
   if(error)return toast(error)
   sim.record(c,'Emre · Bahşiş · −'+cash(i));close();save();setHUD()
   return toast('Emre · Teşekkür ederim, yolun açık olsun!')
  }
  case 'fuel':
  case 'maintenance':{
   const staff=modal==='attendant'||modal==='mechanic'
   if(!world.auto?.stopped||world.auto.busy)return
   if(staff){
    if(!(c.driving&&modal==='attendant')&&world.spot()?.id!==modal)return
    if(!(modal==='attendant'?atPump(c.car):atShop(c.car)))return
   }else if(!world.auto.nearby)return
   if(id==='fuel'||n==='five'||n==='fill'){
    const job=id==='fuel'?(n==='custom'?$('#fuelCash')?.valueAsNumber:i):n
    const error=world.auto.station.order(job)
    if(error)return toast(error)
    close();setHUD();return
   }
   const msg=service(c,n)
   save();setHUD()
   if(staff)speakTo(modal)
   else vehicleMenu()
   return toast(msg)
  }
  case 'push':{
   if(!world.auto)return
   const msg=world.auto.moveByHand()
   release();save();setHUD();return toast(msg)
  }
  case 'tow':return show('tow',title('Yol yardımı','Araban nereye çekilsin?')+'<p>Bagajdaki eşyalar korunur. Onarım ve yakıt ayrı işlemlerdir.</p>'+box('recover','Sahil Oto','Servise çek')+box('recover:pump','Kıyı 27','Benzinliğe çek')+ui.back('vehicleMenu'))
  case 'recover':{
   const msg=world.auto.tow(n==='pump')
   navigation=null;close();save();setHUD();return toast(msg)
  }
  case 'cargo':{
   if(world.spot()?.id!=='trunk'||!c.car.open)return
   if(world.pose==='drink')return toast('Önce yudumunu bitir.')
   if(n){
    const msg=transfer(c,n,+o)
    save();setHUD();if(msg)toast(msg)
   }
   return luggage()
  }
  case 'putCup':return useCup({id:'putCup'})
  case 'findBin':{
   const [u,v]=world.home?sim.homeDestination(c).slice(2):[c.x,c.z]
   const [x,z]=(world.bins||bins).reduce((best,p)=>Math.hypot(u-p[0],v-p[1])<Math.hypot(u-best[0],v-best[1])?p:best)
   navigation={id:'bin',name:'Çöp kutusu',x,z:z+.86}
   setHUD();return toast('En yakın çöp kutusuna yaklaş ve E tuşuna bas.')
  }
  case 'sound':opts.sound=on?!opts.sound:true;listen(opts);write('options',opts);$('[data-act=sound]').innerHTML=icon(opts.sound?'sound':'mute');return
  case 'new':return c?show('confirm',title('Yeni kariyer','Baştan başla')+'<p>Yeni futbolcunu kaydettiğinde mevcut kariyerinin üzerine yazılacak.</p>'+btn('create','Yeni futbolcu oluştur','primary')+btn('close','Vazgeç','sub')):create()
  case 'create':return create()
  case 'resume':return enterWorld()
  case 'home':return renderHome()
  case 'quick':quick=true;profile=sim.makePlayer();profile.formation=opts.formation;profile.approach=opts.approach;return lineup()
  case 'tactics':if(state==='match'&&modal==='pause')return lineup(true);return
  case 'squad':case 'player':return squad(n==null?undefined:i)
  case 'squadBack':return lineup(state==='match')
  case 'formation':case 'approach':{
   if(modal!=='lineup'&&modal!=='tactics')return
   profile[id]=i
   if(quick){opts[id]=i;write('options',opts)}else save()
   if(modal==='tactics')match.changePlan()
   const panel=$(id==='formation'?'#gamePlan':'#approach')
   panel.innerHTML=id==='formation'?ui.gamePlan(profile):ui.approach(profile)
   panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
   return
  }
  case 'layout':{
   opts.layout=i;write('options',opts);legends=keyNames(i,keymap)
   if(match){releaseInput(match);match.tips=null}
   const panel=$('#pitchKeys'),open=panel.querySelector('details')?.open
   panel.innerHTML=ui.pitchKeys(i,legends,modal!=='controls')
   if(open)panel.querySelector('details').open=true
   panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
   return
  }
  case 'switch':profile.round=(profile.round+1)%7;return lineup()
  case 'controls':pausedFrom=modal==='pause';return show('controls',ui.controls(opts.layout,legends,state==='match'))
  case 'options':pausedFrom=modal==='pause';return show('options',ui.settings(opts))
  case 'saveopts':{
   const old=opts.quality
   Object.assign(opts,{quality:+$('#quality').value,adaptive:$('#adaptive').checked,seconds:+$('#seconds').value,music:+$('#music').value,rain:+$('#rainVolume').value,crowd:+$('#crowdVolume').value,sound:$('#sound').checked})
   opts.passSeconds=+$('#passSeconds').value
   const camera=+$('#matchCamera').value
   if(match&&opts.matchCamera!==camera)setCamera(match,camera)
   opts.matchCamera=camera
   if(match)match.passSeconds=opts.passSeconds
   opts.pitchVolume=+$('#pitchVolume').value
   opts.ambience=+$('#stadiumVolume').value
   opts.commentary=+$('#commentary').value
   opts.analyst=+$('#analyst').value
   if(commentator)commentator.levels(opts)
   opts.ceremony=$('#ceremony').checked
   opts.replays=$('#replays').checked
   opts.highlights=$('#highlights').checked
   if(match&&!opts.highlights){
    field.replay.clips.length=0
    field.replay.pending=null
    if(!opts.replays&&!field.replay.playing)field.replay.clear()
   }
   write('options',opts);listen(opts)
   dismiss()
   if(state==='menu')renderHome()
   else if(old!==opts.quality){
    setup(opts.quality)
    if(match){
     const film=field.replay
     film.archive()
     field=new Field(match)
     if(film.size===field.replay.size)field.replay.clips=film.clips
     $('#sequence').hidden=true
    }else world=new World(c)
   }
   return
  }
  case 'pause':return pause()
  case 'close':return dismiss()
  case 'map':return map()
  case 'court':return action('target:court')
  case 'phone':return phone()
  case 'trainingPlan':return show('trainingPlan',ui.trainingPlan(c))
  case 'restAnyway':
   if(modal!=='restWarning')return
   close();return interaction(true)
  case 'passLane':if(workout?.kind==='study')workout.choose(i);return
  case 'routeTraining':{
   if(!blocks[n]||c.outing)return toast('Önce yürüyüşünü tamamla.')
   navigation=routeTo(n);close();setHUD();return
  }
  case 'camp':{
   const text=sim.recoverToSession(c)
   if(!text)return
   if(nextSession(c)?.open===c.date)navigation=routeTo(nextBlock(c))
   close();save();setHUD();toast(text);return
  }
  case 'story':return chapter()
  case 'chapter':{
   if(world.spot()?.id!=='friend:'+i)return
   const response=story.choose(c,i,+o)
   if(!response)return
   toast(response);save();setHUD();return chapter()
  }
  case 'decorate':close();return edit()
  case 'cancelwalk':world.goodbye();save();close();setHUD();return toast('Plan iptal edildi.')
  case 'cycleTrial':{
   if(!c.riding||modal||state!=='life')return
   const message=world.cycleTrial.toggle(c)
   if(!world.cycleTrial.active)world.showCourse?.(null)
   setHUD();return toast(message)
  }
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
   if(c.riding||c.driving||c.swim)return toast('Yürüyüş için önce karada ve yaya olmalısın.')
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
   if(c.hand!=null)return toast(c.hand===espresso?'Önce bardağı masaya bırak veya çöpe at.':'Önce elindekini tüket.')
   const [name,price,min]=food[i],error=sim.pay(c,price,min)
   if(error)return toast(error)
   hold(c,{id:i});save();close();setHUD();toast(name+' aldın. '+(i===espresso?'F ile yudumla, G ile bırak.':'F ile tüket.'));return
  }
  case 'consume':return consume()
  case 'furn':{
   const error=sim.pay(c,catalog[n][3],0)
   if(error)return toast(error)
   c.bag.push(n);toast(catalog[n][0]+' evine teslim edildi. Evde B ile yerleştir.');save();setHUD();return
  }
  case 'startmatch':return startmatch()
  case 'simulate':sim.skip(c);return endMatch(sim.simulate(c))
  case 'finish':return quick?renderHome():c.offers?contracts():enterWorld()
  case 'abandon':return show('leave',title('Hükmen yenilgi','Maçtan çekil?')+'<p>Bu karşılaşmayı 0 – 3 kaybedeceksin.</p>'+btn('forfeit','Çekil','primary')+btn('close','Devam et','sub'))
  case 'forfeit':match.over=true;return endMatch({score:[0,3],note:3,goals:0,assists:0,passes:0,forfeit:true})
  case 'sign':toast(sim.sign(c,i));save();return enterWorld()
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(el)action(el.dataset.act)
 else if(e.target===overlay&&!['edit','drill','work'].includes(modal))dismiss()
})
document.addEventListener('pointerover',e=>{
 const el=e.target.closest('.menuItem')
 if(el&&!modal)highlight([...document.querySelectorAll('.menuItem')].indexOf(el),true)
})
function key(k,down){
 if(modal==='work'&&workout.kind==='study'&&down&&workout.phase==='read'){
  if(k==='KeyA'||k==='ArrowLeft')workout.chosen=(workout.chosen+2)%3
  if(k==='KeyD'||k==='ArrowRight')workout.chosen=(workout.chosen+1)%3
  if(/^Digit[1-3]$/.test(k))workout.choose(+k.at(-1)-1)
 }
 if(modal==='work'&&k==='Space')return workout.input(down)
 if(modal==='drill'&&k!=='Escape'){
  keys[k]=down
  const {kind,game}=world.court
  if(kind==='drill'&&(k==='Space'||k==='KeyK'))game.shoot(down)
  if(kind==='rondo'){
   if(down&&(k==='KeyA'||k==='ArrowLeft'))game.select(-1)
   if(down&&(k==='KeyD'||k==='ArrowRight'))game.select(1)
   if(k==='Space'||k==='KeyJ')game.input(down)
  }
  return
 }
 if(!down){keys[k]=false;if(match&&!modal)match.key(k,false,true);return}
 if(busy)return
 if(k==='Escape')return dismiss()
 if(state==='editor'){
   const dir=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(k)
   if(dir>=0)editAction('nudge',dir)
   if(k==='KeyR')editAction('turn')
   return
 }
 if(modal){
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
  if(world.auto?.busy)return
  if(finishPose&&!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))return
  if(k==='Tab')return phone()
  if(k==='KeyM')return map()
  if(k==='KeyY'&&world.auto)return action('vehicleMenu')
  if(k==='KeyP'&&world.auto&&!c.driving)return action('push')
  if(k==='KeyT'&&c.riding)return action('cycleTrial')
  if(k==='KeyE')return interaction()
  if(c.driving&&switches[k])return action('vehicle:'+switches[k])
  if(k==='KeyG'){
   if(world.spot()?.id==='trunk'&&c.car.open)return action('cargo')
   if(c.hand===espresso)return action('putCup')
  }
  if(k==='KeyF')return consume()
  if(k==='KeyH')return action('weather')
  if(k==='KeyV'){world.pov=!world.pov;setHUD();return}
  if(k==='Space'&&!c.riding&&!c.driving&&!world.auto?.manual)return world.leap()
  if(k==='KeyB')return edit()
  keys[k]=true
 }
 if(state==='match')match.key(k,true,true)
}
document.addEventListener('keydown',e=>{
 if(review&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
  const command=review.keyboard(e)
  if(command)return filmControl(command)
 }
 if(state==='match'&&!modal&&!busy&&e.code!=='Escape'&&e.code!=='F3'&&!e.altKey&&!e.metaKey){
  if(field.intro!=null||field.replay.playing){
   e.preventDefault()
   if(!e.repeat&&(e.code==='Space'||e.code==='Enter'))skipFilm()
   return
  }
  if(e.ctrlKey&&!e.code.startsWith('Arrow'))return
  if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
  if(!e.repeat)keyboard(match,opts.layout,e.code,true,e.ctrlKey)
  return
 }
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code==='F3'){
  e.preventDefault()
  if(!e.repeat)$('#fps').hidden=!$('#fps').hidden
  return
 }
 if(e.code==='Enter'&&e.target.id==='fuelCash'){e.preventDefault();if(!e.repeat)action('fuel:custom');return}
 if(e.code!=='Escape'&&e.target.matches('input,select'))return
 if(e.code==='Tab'&&state==='life'||!modal&&state!=='create'&&['Space','Enter','ArrowDown','ArrowUp'].includes(e.code)||['work','drill'].includes(modal)&&e.code==='Space')e.preventDefault()
 if(!e.repeat)key(e.code,true)
})
document.addEventListener('keyup',e=>{
 if(state==='match'&&!modal&&!busy)return keyboard(match,opts.layout,e.code,false)
 key(e.code,false)
})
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
 if(e.target===view&&!modal&&(state==='life'||state==='match'&&match.cam===2&&!field.replay.playing&&field.intro==null)){
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};view.setPointerCapture(e.pointerId)
 }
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
 }else if(drag?.id===e.pointerId&&state==='match'&&!modal&&!field.replay.playing){
  lookAround(match,e.clientX-drag.x,e.clientY-drag.y)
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
 if(el){
  if(e.type==='pointercancel'&&modal==='work'&&el.dataset.key==='Space')workout.input(false,true)
  else if(e.type==='pointercancel'&&modal==='drill'&&el.dataset.key==='Space'){
   keys.Space=false
   const g=world.court.game
   if(g.hold){g.hold=false;g.power=0}
  }
  else key(el.dataset.key,false)
  held.delete(e.pointerId);el.classList.remove('down')
 }
}
document.addEventListener('pointerup',pointerUp);document.addEventListener('pointercancel',pointerUp)
window.addEventListener('resize',()=>{if(review)review.dirty=true})
window.addEventListener('blur',()=>{
 release()
 if(modal==='work')workout.input(false,true)
 if(modal==='drill'&&world.court.game.hold){world.court.game.hold=false;world.court.game.power=0}
 if(review){review.paused=true;review.dirty=true}else if(!modal)pause()
})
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
function updateLife(dt){
 if(modal==='drill')return updatePractice(dt)
 if(modal==='work')updateSet(dt)
 else if(modal)return
 else{
  const was=c.guest
  if(!world.auto?.station.active&&!finishPose)sim.advance(c,dt*1.1)
  if(was!==c.guest&&world.home)enterWorld()
  if(clock-saved>6){save();saved=clock}
  if(clock-lastUI>.116){setHUD();lastUI=clock}
 }
 const frames=Math.max(1,Math.ceil(dt/.045))
 if(world.recovery){
  const a=world.recovery
  a.progress=clamp(1-(poseTime-dt)/a.duration,0,1)
  if(a.sleeping)view.style.filter='brightness('+clamp((Math.abs(a.progress-.65)-.12)*5,.02,1)+')'
 }
 for(let i=0;i<frames;i++)world.update(dt/frames,keys,clock)
 if(poseTime>0){
  poseTime-=dt
  if(poseTime<=1e-7)finishAction()
 }
}
function tick(ms){
 const dt=Math.min(.14,(ms-prev)/1000);prev=ms;clock+=dt
 engineSound(state==='life'&&c.driving&&!modal&&!busy&&!world.auto?.busy&&!failure(c.car)?world.auto.drive:null,world?.pov)
 if(state==='match'){
  if(review)music(review.paused?'break':'match')
  else if(modal==='result')music(field.watchButton?'summary':'result')
  else music(modal?'break':'match')
 }else music(state==='life'?world?.home?'home':world?.location().startsWith('Kıyı')?'cafe':world?.location()==='Spor salonu'||world?.location().startsWith('Pulse')?'gym':'street':'menu')
 if(state==='menu'){rainDraw()}
 if(state==='life'&&!busy)updateLife(dt)
 if(state==='match'&&!busy&&!modal){
   const replay=field.replay
   if(field.intro!=null){
    if(field.intro>.35&&field.intro<1.6&&!commentator.history.has('intro'))commentator.say('intro',2)
    if(!ceremony(field,dt))skipFilm()
   }else if(replay.playing){
    const elapsed=replay.clock-replay.start
    commentator.replay(dt,elapsed)
    if(!field.playback(dt))skipFilm(true)
   }else{
    const slowed=match.celebrate>0&&match.celebrate<1.7
    match.update(slowed?dt*.72:dt)
    if(slowed)commentator.extra+=dt*.28
    commentator.update()
    field.move(dt);updateStadium(field.crowd);updateScore()
    if(replay.goal&&match.celebrate<=0){
     if(opts.replays===false)replay.clear()
     else if(replay.begin())sequence('Tekrar  ·  0,55×')
    }else if(!match.over&&(opts.replays!==false||opts.highlights!==false))replay.record(match,field)
   }
 }
 const reviewing=review?.render(dt,cam)
 if(!view.hidden&&renderer&&(reviewing||!modal||modal==='work'||modal==='edit'||modal==='drill'||state!==modeBefore))draw(ms,opts.adaptive!==false)
 modeBefore=state
 requestAnimationFrame(tick)
}
renderHome();requestAnimationFrame(tick)
