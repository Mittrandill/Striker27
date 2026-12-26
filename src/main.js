import {newReplies} from './evening-stories.js'
import {sortPost} from './post-rail.js'
import {unreadCards} from './keepsakes.js'
import {blueHelp} from './blue-book.js'
import {loadPeople} from './people.js'
import {roster,portraitCard} from './roster.js'
import {roleSlot} from './formations.js'
import {forecast} from './climate.js'
import {visitShop,dailyIssue,readingError,trading,opening} from './shops.js'
import * as ui from './ui.js'
import * as sim from './career.js'
import {blocks,nextSession,nextBlock,prepareSchedule,routeTo,sessions,gathering,onPitch,strain,trustCost,fine,restConflict} from './training.js'
import {distress} from './training-motion.js'
import {GymSet} from './gym-set.js'
import {Juggling,Tactics} from './technique.js'
import {mount} from './gym.js'
import {recover} from './recovery.js'
import * as shore from './shore.js'
import {department,product,purchase,floors,levelAt} from './retail.js'
import {farmTalk} from './farm-talk.js'
import {inviteFarm,rememberVisit} from './farm-tickets.js'
import {familyCut} from './home-end.js'
import {nightAtFarm,farmStock,workIssue,chores,knowsRecipe} from './farm-life.js'
import {mixMinutes,mixIssue,breakMinutes,breakIssue,teamHours,fullCase} from './lemonade.js'
import {breakView} from './break-view.js'
import {squadPhotoOpen,trainingPin,pending,progressText} from './sun-crew.js'
import {makingJuice} from './juice-making.js'
import {farmActivity} from './farm-activity.js'
import {paper} from './shore-ui.js'
import {fishing} from './cast-view.js'
import {cooking} from './stove-view.js'
import {supper,snapshot} from './table-view.js'
import {sendPrint} from './letters.js'
import {inbox,talk,stampBook} from './messenger.js'
import {conversation} from './conversation.js'
import {brewing} from './barista-view.js'
import {coffeeIssue,handover,cupTime} from './barista.js'
import {cafeMenu,barHUD,updateBar,receipt} from './barista-ui.js'
import {gardening} from './window-garden.js'
import {bedtime} from './sleep.js'
import {alarmPage,refreshAlarm} from './alarm.js'
import {clothes,wear,sports} from './wardrobe.js'
import {fitting} from './fitting.js'
import {fittingMenu} from './fitting-ui.js'
import {feedProblem,fed,careFor,makeRoom} from './cat-care.js'
import {catAt} from './cat-view.js'
import {getRoll,rollLimit,photoData,keepShot,removeShot,pinShot,exhibit} from './postcards.js'
import {cameraMode} from './camera-view.js'
import {cameraHUD,refreshCamera} from './camera-ui.js'
import {eveningDuration,eveningIssue,guestIssue,gather,unhook} from './evening.js'
import {invitation} from './evening-ui.js'
import {vigil} from './vigil.js'
import {crafts,kayakIssue,paddleTime,launchKayak} from './blue-hour.js'
import {paddling} from './paddling.js'
import {displayLamp} from './lantern-home.js'
import {pottery} from './pottery.js'
import {findOrder,follow,saleIssue,displayMinutes,completeCollection} from './commissions.js'
import {showPattern} from './shop-visit.js'
import {benchIssue,carryLamp,carried,lampById} from './throwing.js'
import {caseReady} from './carry-case.js'
import {inHand} from './carried-lamp.js'
import {paddleMap} from './paddle-ui.js'
import {embark,sailError,sailTimes} from './voyage.js'
import {crossing} from './cruise.js'
import {tickets,cruiseInfo} from './cruise-ui.js'
import {seaWarning} from './angling.js'
import {sceneHUD,guide,decision,finishScene,tableChat} from './pastime-ui.js'
import * as story from './story.js'
import {ride} from './transit.js'
import {seconds} from './open-water.js'
import {townMap,addresses} from './townmap.js'
import {nextTurn,routeLength,bearing} from './wayfinding.js'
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
import {bins,bistroSeat} from './coffee.js'
import {Discard,discardTime} from './discard.js'
import {teaBreak} from './tea-break.js'
import {teaIssue,teaEnd} from './tea-talk.js'
import {giftIssue,giveShirt} from './kit-gift.js'
import {present} from './gift-view.js'
import {cafeTable} from './cafe-table.js'
import {clearTop} from './table-space.js'
import {cars} from './car-specs.js'
import {tank,price,parts,failure,atPump,atShop,service,serviceMinutes,bill,priceOfRepair} from './maintenance.js'
const $=s=>document.querySelector(s)
const pane=$('#ui'),overlay=$('#overlay'),art=$('#art'),view=$('#view'),rain=$('#rain')
const {btn,page,box,title,icon}=ui
function read(k,d){try{return JSON.parse(localStorage.getItem('s27.'+k))??d}catch{return d}}
function write(k,d){
 try{localStorage.setItem('s27.'+k,JSON.stringify(d));return true}
 catch{toast('Kayıt yapılamadı. Tarayıcı depolamasını kontrol et.');return false}
}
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
let current=0,started=false,busy=false,clock=0,toastTimer,lastUI=0,saved=0,workout,selected=0,navigation,poseTime=0,modeBefore=''
let finishPose,knownAbsences=0
const save=()=>c&&write('career',c)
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
 world?.conversation?.end()
 overlay.hidden=true;overlay.innerHTML='';overlay.className='';overlay.style.backgroundImage=''
 modal='';release()
}
function show(k,v,prev='close',photo=''){
 world?.conversation?.end()
 if(k==='trainingPlan'||k==='restWarning')clearToast()
 release();modal=k;overlay.hidden=false
 overlay.className=photo?'photo':''
 overlay.style.backgroundImage=photo?'linear-gradient(#02091169,#02091199),url(art/'+photo+'.png)':''
 overlay.innerHTML=page(v,prev)
}
function change(mode,bg=''){
 pane.classList.remove('petting','itemHands','inCab','serving','sleeping')
 pane.classList.toggle('daily',mode==='life')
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
function transition(callback,arrival=false){
 if(busy)return
 const fade=$('#fade')
 release();busy=true;fade.hidden=false;fade.classList.toggle('travel',arrival)
 if(arrival)fade.innerHTML=ui.arrival(c)
 else fade.textContent='STRIKER 27'
 setTimeout(async()=>{
  try{await loadPeople();callback()}catch(err){
   console.error(err);renderHome()
   show('error',title('3D görüntü','Sahne açılamadı')+'<p>Grafik hızlandırmayı destekleyen bir tarayıcıda tekrar dene.</p>'+btn('close','Tamam','primary'))
  }finally{busy=false;fade.hidden=true;fade.replaceChildren()}
 },75)
}
function enterWorld(first=false){
 transition(()=>{
  match=null;field=null;quick=false;pausedFrom=false;poseTime=0
  finishPose=workout=null
  if(c.training?.fixture!==c.next||c.training.version!==2){prepareSchedule(c);save()}
  knownAbsences=c.training.absences
  change('life');setup(opts.quality);world=new World(c)
  if(c.waypoint)markPlace(c.waypoint)
  pane.innerHTML=ui.hud(c);setHUD()
  if(first){navigation=null;toast('Kiremit Sokak 3 · E kapıdan çık · Tab Kıyı Defteri · B evini düzenle')}
  if(c.offers)contracts()
 },true)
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
 pane.classList.toggle('petting',world.recovery?.id==='cat')
 pane.classList.toggle('itemHands',!!world.pov&&c.hand!=null&&!c.driving&&!c.swim)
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
 const weather=forecast(c)
 renderChanged($('.weatherSeal'),ui.weatherSeal(weather))
 $('#conditions').textContent=weather.label+(depth?' · '+depth+' cm kar':'')+(c.wetness>.04?' · Islak %'+Math.ceil(c.wetness*100):'')
 $('#date').textContent='Gün '+(sim.day(c)+1)+'　'+time(c.date)
 $('#cash').textContent=cash(c.cash)
 renderChanged($('.needs'),ui.status(c))
 const s=finishPose?null:world.spot()
 if(navigation?.id==='cat'&&navigation.homeCat!==!!world.catSpot?.open())markPlace('cat')
 if(navigation&&(!world.home&&Math.hypot(c.x-navigation.x,c.z-navigation.z)<1.9||
   navigation.id==='cycle'&&c.riding||navigation.id==='car'&&c.driving||
   world.home&&navigation.id==='cat'&&world.catSpot?.open()||world.home&&navigation.id==='home'))setRoute()
 if(world.trialMessage){
  toast(world.trialMessage);world.trialMessage=''
  if(!world.trial.active&&!world.cycleTrial.active)save()
 }
 const trial=world.trial?.active?world.trial:null
 const ride=world.cycleTrial?.active?world.cycleTrial:null
 const exit=trial?.target||(world.swimming.active?world.swimming.ladder():null)
 if(navigation?.block&&(c.training.done.includes(navigation.block)||!session||c.training.missed.some(k=>sessions(c).find(s=>s.key===k)?.ids.includes(navigation.block))))navigation=null
 const today=block&&session.open<=c.date?routeTo(block):null
 const matchStop=sim.away(c)?{name:'Takım otobüsü',x:-74.6,z:-44.5}:{name:'Boğaz Arena',x:28,z:-4}
 const final=exit||ride?.target||plans[c.outing?.k]||navigation||today||matchStop
 const goal=world.access?.target(c,final)||final
 const route=world.home?null:exit||ride?.next?[[c.x,c.z],[goal.x,goal.z]]:world.paths.route(c.x,c.z,goal)
 const dist=route?Math.round(routeLength(route)):0
 const a=route?bearing(route[0],route[1])-world.yaw:0
 const turn=route&&!exit&&!ride&&!c.driving&&!auto?.manual&&(navigation||c.outing||today)&&nextTurn(route)
 const aim=c.place==='home'?(navigation?navigation.name+' · Kapıdan çık':'Evini düzenle　[B]'):
  '<div class="wayTo"><span>'+(ride?.label||trial?.label||goal.name)+'</span><strong>'+dist+' m</strong>'+
  '<i><svg viewBox="0 0 24 24" style="transform:rotate('+a+'rad)" aria-hidden="true"><path fill="currentColor" d="M12 1 21 22 12 17 3 22Z"/></svg></i></div>'+
  (turn?'<small class="turnIn">'+turn.metres+' m sonra '+turn.way+'</small>':'')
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
 }else heading=aim+(turn&&sim.before(c)>180?'':'<small>'+(sim.before(c)?clubs[sim.opponent(c)][0]+' · '+sim.duration(sim.before(c)):sim.away(c)?'Deplasman · Takım otobüsüne git':'Maç vakti · Oyuncu girişine git')+'</small>')
 if(block&&!ride&&!trial&&!c.driving&&!auto?.manual){
  const urgent=session.close-c.date<120
  const line=route&&goal.block===block?ui.sessionLine(c).split(' · ').at(-1):ui.sessionLine(c)
  heading+=btn('trainingPlan',icon('calendar')+line,urgent?'nextSet late':'nextSet','Antrenman programı')
 }
 renderChanged(mission,heading)
 const group=world.destination(s)
 const key=(s?.id||'')+(group?'group':bedHere(s)?Math.ceil(sim.restDuration(c,'sleep')):'')
 const name=s?.name||''
 if($('#prompt').dataset.id!==key||$('#prompt').dataset.name!==name){
  $('#prompt').dataset.id=key
  $('#prompt').dataset.name=name
  const caption=group?contacts[c.outing.i][0]+' · '+sim.meetTypes[c.outing.k][0]:
   bedHere(s)?'Uyu · '+sim.duration(sim.restDuration(c,'sleep')):s?.name
  $('#prompt').innerHTML=s?btn('interact','<kbd>E</kbd>'+caption):''
 }
 const coffee=c.hand===espresso,lantern=inHand(world)
 const cargo=s?.id==='trunk'&&c.car.open
 const useItem=lantern&&!finishPose?btn('coast:flame','<kbd>F</kbd>'+(c.mavi.unlit?'Feneri yak':'Feneri söndür'))+
   (cargo?'':btn('coast:carry:0','<kbd>G</kbd>Çantaya koy')):
   finishPose||c.hand==null?'':coffee&&!handItem(c).sips?btn('findBin','Boş bardak · Çöp kutusunu bul'):
  btn('consume','<kbd>F</kbd>'+itemName(handItem(c))+(coffee?' · İç':''))
 const extra=s?.id==='cat'&&!finishPose&&!fed(c)?btn('coast:feed','<kbd>T</kbd>Mama ver'):
  bedHere(s)?btn('alarm','<kbd>C</kbd>Çalar saat'):
  s?.id==='books'?btn('coast:series','<kbd>C</kbd>Defne’nin sergisi'):
  s?.id==='pottery'?btn('blue:wheel','<kbd>C</kbd>Fener yap'):
  s?.id==='kiln'?btn('blue:shop','<kbd>C</kbd>Saksıda kaktüs al'):
  s?.id==='sports'?btn('coast:closet','<kbd>C</kbd>Kıyafet dene'):
  !finishPose&&bistroSeat(world)?btn('sitCafe','<kbd>C</kbd>'+(coffee?'Oturarak iç':'Masada ye')):
  s?.id==='fruit'?btn('coast:grocer','Mutfak alışverişi'):s?.id==='grocer'?btn('buy:9','Elma al · ₺35'):
  shore.mealInHand(c)&&!finishPose?btn('coast:pack','Sefer tasına koy'):''
 const near=auto?.nearby&&!auto.busy&&!c.riding&&!c.swim&&c.hand==null
 const motor=near&&!cargo&&!auto.manual?btn('vehicleMenu','<kbd>Y</kbd>'+(atPump(c.car)?'Benzin al':atShop(c.car)?'Servis':'Araç durumu'))+
   (!c.driving&&!c.car.open?btn('push','<kbd>P</kbd>İt / çek'):''):''
 const design=canCheckPost(s)&&s.id!=='mail'?btn('coast:post','<kbd>T</kbd>'+(unreadCards(c)?'Yeni kartın var':'Kartlara bak')):
  s?.merchant&&findOrder(s.id)&&!finishPose?btn('coast:order:'+s.id,'<kbd>T</kbd>Vitrin'):''
 renderChanged($('#bag'),c.riding?btn('cycleTrial','<kbd>T</kbd>'+(ride?'Parkurdan ayrıl':'Bisiklet parkuru')):
  motor+useItem+extra+design+(cargo?btn('cargo','<kbd>G</kbd>Bagaj · '+c.car.cargo.length+'/'+capacity):
   caseReady(world)?btn('caseGrip','<kbd>G</kbd>'+(c.farm.stowed?'Kasayı eline al':'Kasayı kaldır')):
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
 if(c.farm?.case)html+=box('cargo:crate',itemName({crate:c.farm.case}),'Limonata kasasını bagaja koy')
 if(c.hand!=null)html+=box('cargo:store',itemName(handItem(c)),'Elindekini bagaja koy')
 if(trunk.length)html+='<h3>Bagajdaki eşyalar</h3>'+trunk.map((v,i)=>box('cargo:take:'+i,itemName(v),v.crate?'Kasayı al':v.goods?'Depoya geri al':'Eline al')).join('')
 if(c.bag.length)html+='<h3>Depodan yükle</h3>'+c.bag.map((key,i)=>box('cargo:pack:'+i,catalog[key][0],'Bagaja koy')).join('')
 if(!trunk.length&&!c.bag.length&&c.hand==null&&!c.farm?.case)html+='<p>Bagaj boş. Kafeden yiyecek alabilir veya depodaki eşyalarını buraya yükleyebilirsin.</p>'
 show('cargo',html+ui.back())
}
function setRoute(point=null,persist=false){
 navigation=point
 if(persist)c.waypoint=point.id
 else delete c.waypoint
}
function markPlace(id){
 const p=addresses(c).find(r=>r[0]===id)
 if(!p)return setRoute()
 const [,name,x,z]=p
 setRoute({id,name,x,z,homeCat:id==='cat'&&!!world.catSpot?.open()},true)
}
function go(place){
 Object.assign(c,sim.homeArrival(c,place))
 if(place==='home'){setRoute();c.outing=null}
 save();enterWorld()
}
function map(){
 const s=nextSession(c)
 release();clearToast();modal='map'
 overlay.hidden=false;overlay.className='atlas';overlay.style.backgroundImage=''
 townMap(overlay,world,c,plans[c.outing?.k]||navigation||(s&&s.open<=c.date?routeTo(nextBlock(c,s)):null),!!navigation&&!c.outing)
}
function mailView(body,near=false){
 if(!near)world.conversation?.end()
 release();modal='friend';overlay.hidden=false
 overlay.className='handset'+(near?' atTable':'')
 overlay.style.backgroundImage=''
 overlay.innerHTML=body
}
function friend(i,page='talk'){
 if(!contacts[i])return
 const near=world.spot()?.id==='friend:'+i
 if(world.conversation?.i!==i)world.conversation?.end()
 if(c.mail?.[i]?.unread){c.mail[i].unread=false;save()}
 mailView(talk(c,i,near,page),near)
 const thread=overlay.querySelector('.mailScroll')
 if(!near&&page==='talk')thread.scrollTop=thread.scrollHeight
 if(near){
  if(!world.conversation)world.conversation=conversation(world,i,overlay)
  else if(page==='talk')world.conversation.reply()
 }
}
function phone(){
 world.conversation?.end()
 release();clearToast()
 modal='phone';overlay.hidden=false;overlay.className='handset'
 overlay.style.backgroundImage=''
 overlay.innerHTML=ui.phone(c)
}
function chapter(){
 const step=story.stage(c),[name,hint,i]=story.chapters[step]
 const which=i!=null?'find:'+i:step===2?'court':step===3?(sim.away(c)?'target:teamBus':'target:stadium'):'target:home'
 show('story',title('Yamuk Kale　/　'+step+' · 5',name)+ui.meter(20*step)+'<p>'+hint+'</p>'+
 (c.outing?'<p>Arkadaşınla planını tamamlayınca yeni bir hedef seçebilirsin.</p>':btn(which,'Yolu göster '+icon('pin'),'primary'))+ui.back('phone'))
}
function contracts(){show('offers',ui.contracts(c),null,'locker')}
function log(){
 show('log',title('Hesap hareketleri','Günlük')+'<p>'+cash(c.cash)+' bakiye  ·  '+cash(c.salary)+' maç başı</p>'+
  c.news.map(m=>'<p class="chat">'+m+'</p>').join('')+c.career.map(h=>'<p>'+h.season+'. sezon · '+clubs[h.club][0]+' · '+h.rank+'. sırada · '+h.goals+' gol</p>').join('')+ui.back('phone'))
}
function quickFood(){
 show('food',ui.menuFood())
}
function cafe(action='menu',n){
 if(state!=='life'||finishPose)return
 const game=world.pastime
 if(game){
  if(game.type!=='coffee')return
  if(action==='select')return game.select(+n)
  if(action==='serve')return game.serve()
  if(action==='reset')return game.reset()
  if(action!=='next'||!game.receipt)return
  endPastime()
  action='work'
 }
 if(world.spot()?.id!=='cafe')return
 if(action==='menu'){
  close();clearToast();modal='cafe'
  overlay.hidden=false;overlay.className='cafe'
  overlay.innerHTML=cafeMenu(c)
  return
 }
 const kind=action==='work'||n==='work'?null:+n
 const problem=coffeeIssue(c,kind)
 if(problem)return toast(problem)
 if(action!=='confirm'&&restConflict(c,cupTime)){
  const cmd='cafe:confirm:'+(kind??'work')
  return show('cafeRisk',ui.restWarning(c,cupTime).replace('data-act="restAnyway"','data-act="'+cmd+'"'))
 }
 startPastime('coffee',brewing(world,kind))
}
function canCheckPost(spot){
 return (spot?.id==='exit'||spot?.id==='sconce'||spot?.id==='mail')&&!finishPose&&world.mailRail?.list.length
}
function nearShore(){
 const spot=world.spot(),id=spot?.id
 const index=id?.startsWith('item:')?Number(id.slice(5)):-1
 const stove=['pantry','kitchen'].includes(c.home[index]?.[0])?c.home[index]:null
 return {shop:spot?.merchant,rod:id==='rod',table:id==='supper',grocer:id==='fruit'||id==='grocer',
  books:id==='books',open:spot?.merchant&&trading(spot.merchant,c.date),
  plant:id==='plant',stove,index,food:catalog[c.home[index]?.[0]]?.[4]==='food'}
}
function focusBook(e){
 const dir=['ArrowRight','ArrowDown','Tab'].includes(e.code)?e.shiftKey?-1:1:['ArrowLeft','ArrowUp'].includes(e.code)?-1:0
 if(!dir&&e.code!=='Enter')return false
 const list=[...overlay.querySelectorAll('button[data-act],#potName')].filter(b=>!b.disabled&&!b.closest('[hidden]'))
 const focus=list.indexOf(document.activeElement)
 e.preventDefault()
 if(dir){
  const apps=modal==='phone'?[...overlay.querySelectorAll('.launch')]:[]
  if(apps.length&&focus<0){
   apps[0].focus();return true
  }
  const step=apps.includes(document.activeElement)&&['ArrowUp','ArrowDown'].includes(e.code)?4:1
  const i=focus<0?(dir>0?0:list.length-1):(focus+dir*step+list.length)%list.length
  list[i]?.focus()
 }else if(!e.repeat&&focus>=0)list[focus].click()
 return true
}
function shorePage(name,n){
 world.conversation?.end()
 const key=document.activeElement?.dataset.act
 release();clearToast()
 modal='shore';overlay.hidden=false;overlay.className='shore'
 overlay.innerHTML=paper(c,nearShore(),name,n)
 if(name==='promises'&&newReplies(c)){
  for(const friend of Object.values(c.mavi.friends))if(friend.note)friend.note.unread=false
  save()
 }
 const same=[...overlay.querySelectorAll('button')].find(b=>b.dataset.act===key)
 const focus=same||overlay.querySelector('.shoreBody button')||overlay.querySelector('.paperTab')
 focus?.focus({preventScroll:true})
}
function meetAtPier(id,n){
 const data=crafts(c)
 const plan=world.eveningPlan??={id:carried(c)?.id||data.lamps[0]?.id,i:-1}
 if(id==='returnLamp'){
  if(unhook(c,plan.id)){save();sound('bead')}
 }else if(id==='invite'&&!guestIssue(c,+n))plan.i=+n
 else if(id==='lamp'&&data.lamps.length){
  const j=data.lamps.findIndex(p=>p.id===plan.id)
  plan.id=data.lamps[(j+(+n)+data.lamps.length)%data.lamps.length].id
 }else if(id==='gather'||id==='pierOK'){
  const issue=eveningIssue(c,plan.id,plan.i)
  if(issue)return toast(issue)
  const minutes=eveningDuration(c)
  if(id!=='pierOK'&&restConflict(c,minutes)){
   return show('blueRisk',ui.restWarning(c,minutes).replace('data-act="restAnyway"','data-act="blue:pierOK"'))
  }
  const event=gather(c,plan.id,plan.i)
  if(!event)return
  save()
  delete world.eveningPlan
  return startPastime('evening',vigil(world,view,event))
 }
 if(!data.lamps.some(p=>p.id===plan.id))plan.id=data.lamps[0]?.id
 if(guestIssue(c,plan.i))plan.i=-1
 close();clearToast()
 modal='blue';overlay.className='bluePage';overlay.hidden=false
 overlay.innerHTML=invitation(c,plan)
 overlay.querySelector('.setOut')?.focus({preventScroll:true})
}
function blueAction(id='kayak',arg){
 if(state!=='life'||finishPose)return
 const game=world.pastime
 if(game){
  if(!game.command||game.shot)return
  if(id==='route'&&game.type==='wheel'){
   endPastime()
   return action('target:kayak')
  }
  if(game.command(id,arg)==='snap')return takePhoto(game,'snap')
  return updatePastime(0)
 }
 const spot=world.spot()
 if(spot?.id==='evening')return meetAtPier(id,arg)
 if(spot?.id==='kiln'||spot?.id==='pottery'){
  if(modal)return
  if(id==='shop'){
   const message=visitShop(c,world.hot.find(p=>p.id==='pottery').merchant)
   save();setHUD();return toast(message)
  }
  if(id!=='wheel')return
  const issue=benchIssue(c,'try')
  if(issue)return toast(issue)
  return startPastime('wheel',pottery(world))
 }
 if(spot?.id!=='kayak')return
 if(id==='kayak'){
  close();clearToast()
  modal='blue';overlay.className='bluePage';overlay.hidden=false
  overlay.innerHTML=paddleMap(c)
  return overlay.querySelector('.setOut')?.focus({preventScroll:true})
 }
 if(id!=='launch'&&id!=='accept')return
 const issue=kayakIssue(c)
 if(issue)return toast(issue)
 if(id!=='accept'&&restConflict(c,paddleTime)){
  const warning=ui.restWarning(c,paddleTime).replace('data-act="restAnyway"','data-act="blue:accept"')
  return show('blueRisk',warning)
 }
 const trip=launchKayak(c)
 if(!trip)return
 save()
 startPastime('kayak',paddling(world,view,trip))
}
function startPastime(type,game){
 close();clearToast()
 world.pastime=game;game.type=type
 world.pose=game.pose||(type==='dinner'||type==='brunch'||type==='tea'&&!game.home?'sit':type)
 poseTime=world.jump=world.pace=0
 pane.hidden=true;modal='pastime';overlay.hidden=false
 overlay.className='pastime'+(['camera','voyage'].includes(type)?' framing':'')
 if(game.mount)game.mount(overlay)
 else if(type!=='voyage')overlay.innerHTML=type==='camera'?cameraHUD(c,game):type==='fitting'?fittingMenu(c,game):type==='coffee'?barHUD(game):sceneHUD(type,game)
 updatePastime(0)
}
function endPastime(saved=false){
 const game=world.pastime
 if(!game)return
 if(game.phase==='landed'&&!game.settled)return toast('Balık senin. Buzluğa koy, sat veya suya bırak.')
 const result=game.end?.()
 world.pastime=null;world.pose='';world.ready=false
 close();pane.hidden=false
 world.update(.001,{},clock)
 if(!saved)save()
 setHUD()
 if(typeof result==='string')toast(result)
}
function sail(k='seat',guest=-1){
 if(state!=='life'||finishPose)return
 const s=world.pastime
 if(s){
  if(s.type!=='voyage'||s.shot)return
  if(s.boarding){
   if(k==='skip'){s.depart();updatePastime(0)}
   return
  }
  if(k==='side')s.select(Math.sign(guest))
  if(k==='auto')s.select(-s.spot)
  if(k==='toss')s.feed()
  if(k==='talk')s.talk()
  if(k==='reply'&&s.answer(guest))save()
  if(k==='return'&&s.reply)s.dialog=false
  return updatePastime(0)
 }
 if(world.spot()?.id!=='ferry')return
 if(k==='seat'){
  close();clearToast()
  modal='tickets';overlay.hidden=false;overlay.className='ticketOffice'
  overlay.innerHTML=tickets(c,guest)
  return overlay.querySelector('.onboard')?.focus({preventScroll:true})
 }
 if(k!=='board'&&k!=='accept')return
 const issue=sailError(c,guest)
 if(issue)return toast(issue)
 const {minutes}=sailTimes(c)
 if(k!=='accept'&&restConflict(c,minutes)){
  const warning=ui.restWarning(c,minutes).replace('data-act="restAnyway"','data-act="sail:accept:'+guest+'"')
  return show('sailRisk',warning)
 }
 const trip=embark(c,guest)
 if(!trip)return
 save()
 startPastime('voyage',crossing(world,view,trip))
}
function takePhoto(s,k,n){
 const roll=getRoll(c)
 const sailing=s.type==='voyage'
 if(sailing&&(s.dialog||s.boarding))return
 if(k==='photos'){endPastime();return shorePage('photos')}
 if(k==='retake'){
  s.shot=null
  if(s.mount){s.mount(overlay);return s.render(overlay)}
  if(sailing)return cruiseInfo(overlay,s)
  if(s.type==='gift'){overlay.innerHTML=sceneHUD('gift',s);return}
  overlay.innerHTML=cameraHUD(c,s)
 }else if(k==='saveShot'&&s.shot){
  if(roll.photos.length>=rollLimit)return toast('Albümde boş yer kalmadı.')
  const photo=keepShot(c,s.shot,s.shot.date,save)
  if(!photo)return
  if(sailing||s.mount){
   s.shot=null
   if(s.mount){s.mount(overlay);s.render(overlay)}
   else cruiseInfo(overlay,s)
   return toast(s.type==='break'&&s.photo?'Fotoğraf albümde. Emine de bir baskıyı tezgâhına astı.':'Fotoğraf albüme eklendi.')
  }
  endPastime(true);shorePage('frame',photo.id)
  return
 }else if(s.shot)return
 else if(k==='snap'){
  if(roll.photos.length>=rollLimit)return toast('Albümde yer açmak için bir fotoğrafı sil.')
  s.keys={}
  const src=s.capture()
  if(!photoData(src))return toast('Fotoğraf çekilemedi. Başka bir açı dene.')
  sound('shutter')
  s.shot={src,team:s.type==='break'&&s.photo,film:s.film,subject:s.subject,name:s.name,date:s.sky?.date??c.date}
  overlay.innerHTML=cameraHUD(c,s)
  overlay.querySelector('.acceptPrint').focus({preventScroll:true})
 }else if(k==='aim')s.focus()
 else if(k==='low')s.low=!s.low
 else if(k==='grid')s.grid=!s.grid
 else if(k==='film')s.tint()
 else if(k==='lens')s.lens(Math.sign(+n)*.5)
 if(!sailing)refreshCamera(overlay,s)
}
function tryClothes(s,k,n){
 if(k==='wear'){
  const note=wear(c,s.id,s.store,s.stencil)
  if(c.outfit===s.id)endPastime()
  return toast(note)
 }
 if(k==='boutique'){
  endPastime()
  return action('target:sports')
 }
 if(k==='spin'){s.turn+=Math.sign(+n)*Math.PI/2;return}
 if(k==='zoom')s.close=!s.close
 else if(k==='stencil'&&s.id==='craft'&&c.mavi?.lamps.length){
  const group=c.mavi.lamps
  const i=group.findIndex(p=>p.id===s.stencil)+1
  s.stencil=group[(i+Math.sign(+n)+group.length+1)%(group.length+1)-1]?.id||0
 }else if(k==='try'&&clothes[n])s.index=+n
 else if(k==='change')s.index=(s.index+Math.sign(+n)+clothes.length)%clothes.length
 else return
 s.id=clothes[s.index].id
 const key=document.activeElement?.dataset.act
 overlay.innerHTML=fittingMenu(c,s)
 s.refresh()
 const next=key?.startsWith('coast:try')?'coast:try:'+s.index:key
 if(next)overlay.querySelector('[data-act="'+next+'"]')?.focus({preventScroll:true})
}
function shoreAction(k,n,confirmed=false){
 if(state!=='life'||finishPose)return
 const game=world.pastime
 if(game){
  if(game.type==='camera'||game.type==='voyage'||game.shot)return takePhoto(game,k,n)
  if(game.type==='fitting')return tryClothes(game,k,n)
  if(game.type==='gift'){
   if(game.settled&&['snap','retake','saveShot'].includes(k))return takePhoto(game,k,n)
   if(game.settled&&k==='finish')return endPastime()
   if(k==='print'&&game.phase==='offer')game.personal=+n===0
   if(k==='give')game.give()
   return updatePastime(0)
  }
  const chat=game.type==='tea'||game.type==='dinner'
  if(k==='say'&&chat){
   game.say(+n)
   return updatePastime(0)
  }else if(k==='share'&&chat&&game.phase==='answer'){
   game.go(game.type==='tea'?'sip':'share')
   return updatePastime(0)
  }
  else if(k==='land'&&game.type==='cast'&&game.phase==='landed'){
   const message=shore.land(c,game,n)
   if(message){endPastime();toast(message)}
  }else if(k==='finish'&&game.settled){
   endPastime()
   if(n)shoreAction(n)
  }
  return
 }
 if(k==='confirm'&&modal==='shoreRisk'){
  const [cmd,choice]=n.split('.')
  return shoreAction(cmd,choice,true)
 }
 const near=nearShore()
 const timeOK=minutes=>{
  if(confirmed||!restConflict(c,minutes))return true
  const cmd='coast:confirm:'+k+(n==null?'':'.'+n)
  show('shoreRisk',ui.restWarning(c,minutes).replace('data-act="restAnyway"','data-act="'+cmd+'"'))
  return false
 }
 if(Object.hasOwn(blueHelp,k)||['farm','journal','diary','agenda','pantry','memories','print','waters','recipes','recipe','meal','plant','cat','series','photos','frame','erase'].includes(k))return shorePage(k,n)
 if(k==='post'){
  if(!world.home)return action('target:home')
  if(!world.mailRail?.list.length)return toast('Henüz kartın yok.')
  if(c.hand!=null)return toast('Önce elindekini bırak.')
  return startPastime('post',sortPost(world,n))
 }
 if(k==='inlay'&&completeCollection(c)){
  c.mavi.plain=!c.mavi.plain
  save();sound('paper')
  return shorePage('shops')
 }
 if(k==='follow'){
  const previous=crafts(c).tracking
  if(!follow(c,n==='off'?'':n))return
  save()
  return shorePage('order',n==='off'?previous:n)
 }
 if(k==='present'){
  const order=findOrder(near.shop?.id),piece=lampById(c,+n)
  if(!order||!piece)return
  const already=c.mavi.signs?.[order.id]?.id===piece.id
  if(!already){
   const issue=saleIssue(c,order,piece)
   if(issue)return toast(issue)
   if(!timeOK(displayMinutes))return
  }
  return startPastime('pattern',showPattern(world,view,order,piece,already))
 }
 if(k==='carry'){
  if(!carryLamp(c,+n))return toast('Feneri almak için yaya ve ellerin boş olmalı.')
  close();save();setHUD()
  sound(+n?'bead':'cloth')
  return toast(+n?'Fener yanında · F ile ışığı değiştir, G ile çantaya koy.':'Fener çantanda.')
 }
 if(k==='flame'&&inHand(world)){
  c.mavi.unlit=!c.mavi.unlit
  sound(c.mavi.unlit?'cloth':'kindle')
  save();setHUD();return
 }
 if(k==='camera'){
  if(c.driving||c.riding||world.auto?.manual||c.swim||world.auto?.busy)return toast('Kamerayı kullanmak için önce karada yaya olmalısın.')
  if(getRoll(c).photos.length>=rollLimit){
   shorePage('photos');return toast('Sekiz baskı dolu. Albümden bir kare çıkarabilirsin.')
  }
  return startPastime('camera',cameraMode(world,view))
 }
 if(k==='pin'||k==='remove'||k==='exhibit'){
  if(k==='exhibit'&&(!near.books||!near.open))return toast('Limon Kitabevi tezgâhına 08.00 – 22.00 arasında uğra.')
  const note=(k==='exhibit'?exhibit:k==='pin'?pinShot:removeShot)(c,+n)
  if(!note)return
  world.updateFrame();const stored=save()
  if(k==='exhibit'){close();setHUD()}
  else shorePage(k==='remove'?'photos':'frame',n)
  if(stored)toast(note)
  return
 }
 if(k==='bed'&&world.home){
  const message=makeRoom(c)
  if(!message)return
  world.cat=catAt(world,scene)
  close();save();setHUD();toast(message);return
 }
 if(k==='feed'&&world.spot()?.id==='cat')return pet(world.spot(),true)
 if(k==='way'||k==='supper'&&!near.table){
  if(c.outing)return toast('Önce yürüyüşü bitir veya telefondan iptal et.')
  return action('target:'+(n||'supper'))
 }
 if(k==='quick'&&near.food)return quickFood()
 if(k==='closet'&&(world.home||world.spot()?.id==='sports')){
  if(c.hand!=null)return toast('Kıyafet değiştirmek için elini boşalt.')
  if(!world.home&&!trading(sports,c.date))return toast(sports.name+' kapalı · '+opening(sports))
  return startPastime('fitting',fitting(world,!world.home))
 }
 if(k==='supper'&&near.table)return shorePage(k)
 if(k==='tend'&&near.plant){
  if(c.hand!=null)return toast('Saksıya bakmak için elini boşalt.')
  if(shore.plantState(c)==='growing')return shorePage('plant')
  const error=shore.minutesError(c,3)
  if(error)return toast(error)
  if(shore.plantState(c)==='ready'&&c.shore.stock.herb>=shore.bagLimit)return toast('Çantada fesleğen için yer kalmadı.')
  if(!timeOK(3))return
  return startPastime('plant',gardening(world))
 }
 if(k==='invite'&&near.table){
  const error=shore.inviteError(c,+n)
  if(error)return toast(error)
  if(!timeOK(shore.picnicMinutes))return
  return startPastime('dinner',supper(world,+n))
 }
 if(k==='grocer'&&near.grocer)return shorePage(k)
 if(k==='buy'&&near.grocer){
  const message=shore.buyProduce(c,n)
  save();setHUD();shorePage('grocer');toast(message);return
 }
 if(k==='take'&&c.shore.tin){
  if(c.hand!=null||c.swim||c.riding||c.driving||world.auto?.manual)return toast('Yemeği almak için yaya ve ellerin boş olmalı.')
  hold(c,c.shore.tin);c.shore.tin=null
  close();save();setHUD();toast('Yemek elinde. F ile ye veya sefer tasına geri koy.');return
 }
 if(k==='pack'&&shore.mealInHand(c)){
  if(c.shore.tin)return toast('Sefer tasın dolu.')
  c.shore.tin=shore.mealInHand(c);hold(c,null)
  close();save();setHUD();toast('Sefer tasını çantana koydun.');return
 }
 if((k==='cook'||k==='garnish')&&near.stove){
  const recipe=shore.recipes[n],error=shore.cookError(c,recipe)
  if(error)return toast(error)
  if(!timeOK(recipe.minutes))return
  return startPastime('stove',cooking(world,near.stove,recipe,k==='garnish'))
 }
 if(k==='cast'&&near.rod){
  const error=seaWarning(c)
  if(error)return toast(error)
  if(!timeOK(shore.anglingMinutes))return
  startPastime('cast',fishing(world))
 }
}
function updatePastime(dt){
 const s=world.pastime
 if(s.shot)return
 const frames=Math.max(1,Math.ceil(dt/.045))
 for(let j=0;j<frames;j++){
  s.step(dt/frames)
  world.update(dt/frames,{},clock)
 }
 if(s.render){
  if(s.done)return endPastime()
  if(s.changed){save();s.changed=false}
  return s.render(overlay)
 }
 if(s.type==='camera')return refreshCamera(overlay,s)
 if(s.type==='voyage'){
  if(s.done){
   endPastime()
   return toast('Bebek İskelesi · Kıyı turu tamamlandı.')
  }
  return cruiseInfo(overlay,s)
 }
 if(s.type==='coffee'){
  if(s.receipt)return
  if(s.phase!=='delivered')return updateBar(overlay,s)
  const bill=handover(c,s)
  if(!bill)return endPastime()
  if(!s.work){
   endPastime()
   world.grasp.pickup({x:.058,y:1.12,z:-4.74})
   return toast(bill.text)
  }
  save()
  overlay.innerHTML=receipt(c,s)
  return
 }
 if(s.type==='gift'){
  if(s.phase==='portrait'&&!s.settled){
   if(!giveShirt(c,s))return endPastime()
   save()
  }
  const label=s.phase+s.personal
  if(s.label!==label){
   s.label=label
   overlay.innerHTML=sceneHUD(s.type,s)
  }
  return
 }
 if(s.settled||s.deciding||s.type==='fitting')return
 if(s.type==='tea'){
  if(s.phase==='done'){
   const note=teaEnd(c,s)
   if(note&&!s.home)world.goodbye()
   endPastime()
   if(note&&s.home)enterWorld()
   if(note)toast(note)
  }else if(s.label!==s.phase){
   s.label=s.phase
   $('#atDinner').innerHTML=tableChat(s)
   $('#atDinner button')?.focus({preventScroll:true})
  }
  return
 }
 if(s.type==='brunch'){
  $('#atDinner').hidden=s.phase!=='remark'
  if(s.phase!=='done')return
  if(s.duo){
   const msg=sim.meet(c,s.i,1)
   if(!sim.available(c,'meet'+s.i))world.goodbye()
   endPastime();toast(msg)
  }else{
   const msg=finishFood()
   endPastime();toast(msg)
  }
  return
 }
 if(s.type==='plant'){
  if(s.phase==='done'){
   const message=shore.tendPlant(c,s.stage)
   endPastime();toast(message)
  }
  return
 }
 if(s.type==='dinner'){
  if(s.phase==='photo'){
   let picture
   if(!c.shore.album[s.i]){
    draw()
    picture=snapshot(view)
   }
   const note=shore.serve(c,s.meal,s.i,s.answer,picture)
   if(!note)return endPastime()
   s.settled=true;save();toast(note)
  }
  if(s.label!==s.phase){
   s.label=s.phase
   $('#atDinner').innerHTML=tableChat(s)
  }
  return
 }
 if(s.type==='stove'&&s.phase==='done'){
  const message=shore.plateUp(c,s)
  if(!message)return endPastime()
  save();overlay.innerHTML=finishScene(c,s,message);return
 }
 if(s.phase==='landed'){
  s.deciding=true
  overlay.innerHTML=decision(c,s)
  return
 }
 if(s.phase==='lost'){
  const message=shore.land(c,s,'miss')
  if(!message)return endPastime()
  save();overlay.innerHTML=finishScene(c,s,message);return
 }
 guide(overlay,s)
}
function pet(spot,feed=false){
 if(c.hand!=null)return toast('Tarçın için önce elini boşalt.')
 if(feed){
  const issue=feedProblem(c)
  if(issue)return toast(issue)
 }
 close();clearToast()
 const duration=feed?4.55:3.96
 world.recovery={...recover(world,'cat',spot),duration,feed}
 perform('pet',duration,null,()=>careFor(c,feed))
}
function bedHere(s){
 return world.home&&s?.id?.startsWith('item:')&&catalog[c.home[Number(s.id.slice(5))][0]][4]==='sleep'
}
function setAlarm(n,value){
 const s=world.spot()
 if(!bedHere(s)||finishPose)return
 if(!sim.before(c))return toast('Maç vakti geldi.')
 if(modal==='alarmRisk'&&n==='accept'){
  close()
  return putToBed(s,sim.restDuration(c,'sleep',+value-c.date),true)
 }
 if(!modal||modal==='alarmRisk'){
  close();clearToast()
  modal='alarm';overlay.hidden=false;overlay.className='alarm'
  overlay.innerHTML=alarmPage(c)
 }
 if(modal!=='alarm')return
 const at=Number($('#wakeUp').value)
 const minutes=refreshAlarm(overlay,c,n==='at'?+value:at+(Number(n)||0))
 if(n!=='go')return
 if(restConflict(c,minutes))return show('alarmRisk',ui.restWarning(c,minutes)
  .replace('data-act="restAnyway"','data-act="alarm:accept:'+at+'"')
  .replace('Yine de devam et','Yine de uyu')+btn('alarm:at:'+at,'Saati değiştir','sub'))
 close()
 putToBed(s,minutes,true)
}
function putToBed(s,minutes,alarm){
 clearToast();release()
 const a=world.recovery=bedtime(world,s,minutes,alarm)
 pane.classList.add('sleeping')
 pane.insertAdjacentHTML('beforeend','<div class="bedClock"><small></small><b></b><i></i><span>'+time(c.date+minutes)+'</span></div>')
 a.dial=$('.bedClock')
 perform('sit',a.duration,null,()=>{
  const msg=sim.rest(c,'sleep',minutes)
  if(c.guest<0&&world.walkers.length)enterWorld()
  return time(c.date)+' · '+msg
 })
}
function gift(i,confirmed=false){
 if(world.spot()?.id!=='friend:'+i)return
 const issue=giftIssue(c,i)
 if(issue)return toast(issue)
 const minutes=sim.meetTypes[4][2]
 if(!confirmed&&restConflict(c,minutes)){
  return show('giftRisk',ui.restWarning(c,minutes).replace('data-act="restAnyway"','data-act="giveAnyway:'+i+'"'))
 }
 close()
 const item=present(world,view,i)
 if(item)startPastime('gift',item)
}
function pourTea(i,bench,confirmed=false){
 const issue=teaIssue(c,i,world.home)
 if(issue)return toast(issue)
 const minutes=sim.meetTypes[2][2]
 if(!confirmed&&world.home&&restConflict(c,minutes)){
  return show('inviteRisk',ui.restWarning(c,minutes).replace('data-act="restAnyway"','data-act="invite:'+i+':accept"'))
 }
 const session=teaBreak(world,i,bench)
 if(!session)return toast('Antrede yan yana duracak yer kalmamış. B ile biraz alan aç.')
 startPastime('tea',session)
}
function shopping(id){
 const shop=department(c,id)
 if(!shop)return
 const items=shop.stock.map((key,j)=>{
  const item=product(c,shop,key)
  return box('purchase:'+id+':'+j,item.name+' · '+(item.owned?'Giy':cash(item.price)),item.description)
 }).join('')
 show('shopping',title(id==='supermarket'?'Süpermarket':'Yamaç AVM · '+(levelAt(c)+1)+'. kat',shop.name)+
  '<p>Bakiyen '+cash(c.cash)+'</p>'+items)
}
function beginBreak(accepted=false){
 const issue=breakIssue(c)
 if(issue&&!c.farm?.case)return shorePage('farm','team')
 if(issue)return toast(issue)
 if(!accepted&&restConflict(c,breakMinutes))return show('farmRisk',ui.restWarning(c,breakMinutes)
  .replace('data-act="restAnyway"','data-act="farm:accept:teamBreak"'))
 return startPastime('break',breakView(world,view))
}
function meetFamily(page='start'){
 const spot=world.spot()
 if(!spot?.id.startsWith('family:'))return
 const speaker=world.walkers.find(o=>o.spot===spot)
 if(!speaker)return
 release();clearToast()
 modal='family';overlay.hidden=false;overlay.className='handset atTable'
 overlay.style.backgroundImage=''
 overlay.innerHTML=farmTalk(c,speaker.i,page)
 if(world.conversation)world.conversation.reply()
 else world.conversation=conversation(world,spot.id,overlay,speaker)
}
function farmStand(){
 if(nightAtFarm(c))return toast('Tezgâh 06.00–20.00 arasında açık.')
 show('farmStand',title('Güneş Çiftliği · 06.00–20.00','Aile tezgâhı')+
  '<p>Emine Güneş · Tarladan mutfağına. Bakiyen '+cash(c.cash)+'</p>'+
  box('coast:farm','Çiftlik defteri','Emine’nin limonatası · Aile işleri')+
  farmStock.map(key=>box('farmBuy:'+key,shore.goods[key].name+' · '+cash(shore.goods[key].price),
   'Mutfak çantasında '+shore.count(c,key)+' / '+shore.bagLimit)).join(''))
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
   if(!acceptRisk&&restConflict(c,sim.meetTypes[k][2]))return show('restWarning',ui.restWarning(c,sim.meetTypes[k][2]))
   if(k===1){
    const table=bistroSeat(world,true)
    if(!table)return toast('Masalar dolu. Önce bıraktığın bardakları topla.')
    return startPastime('brunch',cafeTable(world,table,i))
   }
   if(k===0)return pourTea(i,s)
   return
 }
 if(s.merchant){
  if(s.id==='books')return training('study',s)
  const message=visitShop(c,s.merchant)
  save();setHUD();return toast(message)
 }
 let id=s.id.startsWith('pool:')?'pool':s.id
 if(id.startsWith('family:'))return meetFamily()
 if(id.startsWith('friend:'))return friend(+id.split(':')[1])
 if(id.startsWith('item:'))id=catalog[c.home[+id.split(':')[1]][0]][4]
 switch(id){
  case 'farmStand':return farmStand()
  case 'teamBreak':{
   if(squadPhotoOpen(c)&&!acceptRisk){
    const problem=teamHours(c)
    if(problem)return toast(problem)
    if(!c.farm.case)return startPastime('break',breakView(world,view,true))
    return show('teamCorner',title('Yedek kulübesi','Takım bir arada')+
     box('farm:portrait','Takım fotoğrafı','Birlikte poz verin. Bir baskı da Güneş ailesine.')+
     box('farm:share','Limonatayı paylaş','Üç şişe · 12 dk'))
   }
   return beginBreak(acceptRisk)
  }
  case 'lemonPress':{
   const issue=mixIssue(c)
   if(issue&&(!knowsRecipe(c)||fullCase(c)))return shorePage('farm',fullCase(c)?'team':'')
   if(issue)return toast(issue)
   if(!acceptRisk&&restConflict(c,mixMinutes))
    return show('farmRisk',ui.restWarning(c,mixMinutes).replace('data-act="restAnyway"','data-act="farm:accept:lemonPress"'))
   return startPastime('press',makingJuice(world,view))
  }
  case 'feedCows':case 'feedHens':case 'harvestVeg':case 'harvestLemon':{
   const issue=workIssue(c,id)
   if(issue)return toast(issue)
   if(!acceptRisk&&restConflict(c,chores[id].minutes)){
    return show('farmRisk',ui.restWarning(c,chores[id].minutes).replace('data-act="restAnyway"','data-act="farm:accept:'+id+'"'))
   }
   return startPastime('farm',farmActivity(world,view,s))
  }
  case 'shopWest':case 'shopEast':case 'supermarket':return shopping(id)
  case 'liftMall':case 'directory':{
   const lift=id==='liftMall'
   const info=lift?'Bulunduğun kat · '+(levelAt(c)+1):'Asansör girişin karşısında, koridorun sonunda.'
   return show('mallGuide',title('Yamaç AVM',lift?'Asansör':'Kat rehberi')+'<p>'+info+'</p>'+
    floors.map((name,j)=>lift?box('floorMall:'+j,(j+1)+'. kat · '+name,j?'Mağazalar':'Mağazalar ve çıkış'):
     '<p><b>'+(j+1)+'. kat</b> · '+name+'</p>').join(''))
  }
  case 'mail':return shoreAction('post')
  case 'sconce':
   if(c.hand!=null)return toast('Önce elindekini bırak.')
   if(c.mavi.lamps.every(p=>c.mavi.hung.includes(p.id)))return toast('Tüm fenerlerin sahilde asılı.')
   return startPastime('sconce',displayLamp(world,view))
  case 'evening':return blueAction('event')
  case 'kiln':return blueAction('wheel')
  case 'kayak':return blueAction()
  case 'mechanic':case 'attendant':case 'cashier':return speakTo(id)
  case 'wardrobe':return shoreAction('closet')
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
  case 'ferry':return sail()
  case 'rod':case 'fishmonger':return shorePage('bait')
  case 'grocer':case 'supper':case 'plant':return shorePage(id)
  case 'spring':{
   if(c.hand!=null)return toast('Önce elini boşalt.')
   if(sim.before(c)<2)return toast('Maç vakti geldi.')
   return perform('drink',1.52,0,()=>{
    sim.advance(c,2);sim.update(c,{water:28})
    return (c.x>118?'İğde Çeşmesi':c.z< -68?'Avlu çeşmesi':'Çınar Çeşmesi')+' · Su +28'
   })
  }
  case 'cat':return pet(s)
  case 'enter':return go('home')
  case 'exit':return go('street')
  case 'cafe':return cafe()
  case 'food':return quickFood()
  case 'store':return show('store',ui.shop())
  case 'pitch':return show('pitch',ui.fieldMenu(c))
  case 'reception':case 'physio':case 'kitman':return show(id,ui.staffDesk(c,id))
  case 'drill':case 'slalom':case 'rondo':case 'freeKick':return practice(id)
  case 'teamBus':
   if(!sim.away(c))return show('busHome',title('İç saha','Takım otobüsü')+'<p>Bu hafta '+clubs[sim.opponent(c)][0]+' ile Boğaz Arena’da oynuyoruz. Otobüs deplasmanlarda buradan kalkar.</p>'+btn('target:stadium','Stadyuma rota çiz','primary'))
   quick=false;profile=c;return lineup()
  case 'stadium':quick=false;profile=c;return lineup()
  case 'locker':case 'parkseat':case 'bench':case 'gardenBench':case 'roadBench':case 'swing':
   if(!sim.before(c))return toast('Maç vakti.')
   if(!acceptRisk&&restConflict(c,35))return show('restWarning',ui.restWarning(c,35))
   seatAt(s)
   return perform('sit',3.7,null,()=>{
    sim.advance(c,35);sim.update(c,{mood:7,energy:14})
    return (id==='bench'?'Sahil':id==='gardenBench'?'Servili':id==='roadBench'?'Yol':id==='swing'?'Bahçe':id==='locker'?'Pulse':'Park')+' molası · Enerji +14 · Moral +7'
   })
  case 'rest':id='rest';break
  case 'stretch':case 'lift':case 'bike':case 'study':case 'touch':return training(id,s)
  case 'trophy':return show('record',title('Başarılar','Kupalarım')+'<p>'+c.trophies+' şampiyonluk · '+c.goals+' gol · '+c.assists+' asist</p>'+ui.back())
  case 'light':c.lamps=!c.lamps;save();return enterWorld()
 }
 const duration={rest:3.63,watch:4.18,games:4.31,brew:1.52}[id]
 if(duration||id==='sleep'){
  const minutes=sim.restDuration(c,id)
  if(!minutes||sim.before(c)<minutes)return toast('Maç saati yaklaştı. Stadyuma git.')
  const brew=id==='brew'
  if(brew&&c.hand!=null)return toast('Kahve için önce elini boşalt.')
  if(!acceptRisk&&restConflict(c,minutes))return show('restWarning',ui.restWarning(c,minutes))
  if(id==='sleep')return putToBed(s,minutes,false)
  if(!brew&&world.home)world.recovery={...recover(world,id,s),duration}
  const pose=brew?'drink':world.recovery?.seated?'sit':'relax'
  return perform(pose,duration,brew?espresso:null,()=>{
   const msg=sim.rest(c,id)
   if(world.home&&c.guest<0&&world.walkers.length)enterWorld()
   return msg
  })
 }
}
let halted
function stopForStrain(kind,venue,team){
 const risk=strain(c)
 if(!risk.incident||kind==='study')return false
 const result=sim.completeTraining(c,kind,venue,0,team)
 const faint=risk.incident==='faint'
 halted={time:0,faint,result}
 release();save()
 world.gear.bar.visible=false
 if(modal==='drill'){
  world.court.focus.visible=world.court.passing.target.visible=false
  const {position,rotation}=world.player.root
  cam.position.set(position.x+3.34*Math.cos(rotation.y),1.61,position.z-3.34*Math.sin(rotation.y))
  cam.lookAt(position.x,.84,position.z)
 }
 overlay.className='trainingHalt'+(faint?' faint':'')
 overlay.innerHTML='<div class="glass" role="status"><strong>'+(faint?'Bayıldın':'Kustun')+'</strong>'+
  risk.reason+' · İdman yarıda kaldı</div>'
 return true
}
function practice(kind,team=false){
 if(!onPitch(c.x,c.z)||c.place!=='street')return
 const error=sim.trainingError(c,kind,'club',team)
 if(error)return toast(error)
 clearToast()
 const race=kind==='slalom',pass=kind==='rondo',run=kind==='run'
 loadField(matchClips.field)
 world.court.start(kind,team);release();pane.hidden=true;modal='drill'
 overlay.hidden=false
 if(kind==='stretch'){
  overlay.className='exercise'
  const g=world.court.game
  g.team=true
  overlay.innerHTML=ui.workout(g,c)
  return
 }
 overlay.className=pass?'drill rondo':'drill'
 const hint=run?'Boşluk ile hızlan, bırakınca yavaşla. Takımın yeşil temposunda kal.':
  race?'W ile topu sür. A / D ile yeşil kapıya yönel.':pass?'A / D ile oyuncu seç. Boşluğu basılı tutup bırak. Dönüşte tek pas yapabilirsin.':
  'A / D ile nişan al. F ile vuruş seç. Boşluğu basılı tutup bırak.'+(team?' Pas gelirken de vurabilirsin.':'')
 const partner=pending(c,kind)
 const mode=team?'Takım idmanı':'Bireysel çalışma'
 const promise=partner?'<span id="partnerGoal" class="partnerGoal">'+partner.name.split(' ')[0]+' · '+progressText(kind,world.court.game)+'</span>':''
 const gauge=run?'<div class="runPace"><i></i><b></b></div>':'<div class="meter"><i></i></div>'
 overlay.innerHTML=btn('close',icon('close'),'glass pause','Çık')+
  '<div class="training glass"><div class="cap">'+mode+' · '+blocks[kind].name+promise+'</div><strong id="tries"></strong>'+gauge+'<small>'+hint+'</small>'+ui.riskBadge(c)+'</div>'+
  '<div id="matchInfo"></div>'+(run?'<div class="shoot pace"><button data-key="Space">Hızlan</button></div>':
  '<div class="shoot">'+(race||pass?'':'<button class="shotStyle" data-key="KeyF" aria-label="Vuruş türünü değiştir">'+world.court.game.label+'</button>')+
  '<button data-key="KeyA">←</button><button data-key="KeyD">→</button><button data-key="Space">'+(race?'Top sür':pass?'Pas':'Şut')+'</button></div>')
 if(pass){
  const [left,right]=world.court.passing.squad
  const [a,b]=$('.shoot').children
  a.textContent='← '+left.number;b.textContent=right.number+' →'
  a.setAttribute('aria-label',left.name);b.setAttribute('aria-label',right.name)
 }
}
function updatePractice(dt){
 const p=world.court,g=p.game,race=p.kind==='slalom',pass=p.kind==='rondo'
 const side=g.side,net=g.net,feed=g.feed,post=g.post
 const event=p.update(dt,+!!(keys.KeyD||keys.ArrowRight)-+!!(keys.KeyA||keys.ArrowLeft),keys.Space||keys.KeyW||keys.ArrowUp)
 if(!g.checked&&(g.tries||g.reps)){
  g.checked=true
  if(stopForStrain(p.kind,'club',p.team))return
 }
 if(p.kind==='stretch'){
  updateGuide(g)
  if(g.done)finishPractice(p,g.score)
  return
 }
 if(p.kind==='run'){
  const pace=g.target
  const cue=!g.elapsed?'Başla':g.speed<pace-.82?'Hızlan':g.speed>pace+.82?'Yavaşla':'Tempoyu koru'
  $('#tries').textContent=Math.min(3,g.tries+1)+' / 3　·　'+cue+'　·　'+Math.ceil(Math.max(0,12-g.elapsed))+' sn'
  $('.runPace i').style.left=100*(pace-.82)/6.4+'%'
  $('.runPace i').style.width=100*1.64/6.4+'%'
  $('.runPace b').style.left=100*g.speed/6.4+'%'
  if(g.done)finishPractice(p,g.score)
  return
 }
 if(feed>.62&&g.feed<=.62)practiceSound('pass',.7)
 if(feed>0&&!g.feed&&!g.firstTime)practiceSound('control',.7)
 if(event==='Baraj!')practiceSound('post',.49)
 if(p.kick){practiceSound('shot',.35+.65*g.power);p.kick=false}
 if(race&&side!==g.side)practiceSound('touch',.45+.5*g.speed/5.65,g.side*.14)
 if(!net&&g.net)practiceSound('net',.77,g.z*.12)
 if(event==='Kurtarış!')practiceSound('glove',.79,g.keeper*.17)
 if(!post&&g.post)practiceSound('post',.7,g.z*.1)
 if(pass){
  for(const cue of g.sounds)practiceSound(...cue)
  g.sounds.length=0
  const row=$('#tries'),[a,b,button]=$('.shoot').children
  const message=g.message||(g.tries-g.completed)+' top kaybı'
  row.textContent=g.completed+' / '+blocks.rondo.goal+' pas　·　'+message
  row.classList.toggle('intercepted',!!g.message&&g.phase!=='finish'&&g.receiver===g.marker)
  a.classList.toggle('chosen',g.side<0)
  b.classList.toggle('chosen',g.side>0)
  const label=g.canPass?(g.hold?'Bırak':g.phase==='back'?'Tek pas':'Pas'):'Bekle'
  if(button.textContent!==label)button.textContent=label
  button.parentElement.classList.toggle('waiting',!g.canPass)
 }else{
  $('#tries').textContent=race?g.tries+' / 6 kapı　·　'+g.elapsed.toFixed(1)+' sn':g.tries+' / 5 vuruş　·　'+g.goals+' gol'
  if(!race){
   const button=$('.shotStyle')
   if(button.textContent!==g.label)button.textContent=g.label
   if(g.speed)$('#tries').textContent+='　·　'+g.speed+' km/sa'
  }
  $('#matchInfo').textContent=race?(g.blocked?(g.x<g.target.x?'Sağa yönel →':'← Sola yönel'):''):
   g.feed?(g.queued||g.firstTime?'Tek vuruş':'Pas geliyor'):g.message
 }
 if(p.partner){
  const line=p.partner.name.split(' ')[0]+' · '+progressText(p.kind,g)
  const meter=$('#partnerGoal')
  if(meter&&meter.textContent!==line)meter.textContent=line
 }
 const bar=$('.training .meter i')
 bar.style.width=(race?g.tries/6:g.power)*100+'%';bar.style.background=g.style!==2&&g.power>.81?'#ff8253':'var(--lime)'
 if(g.done)finishPractice(p,g.goals??g.score)
}
function finishPractice(p,score){
 const {kind,team}=p
 const partner=p.partner
 const result=sim.completeTraining(c,kind,'club',score,team)
 const storyResult=kind==='drill'&&story.challenge(c,score)
 dismiss();save();setHUD()
 if(team&&gathering(c)&&c.training.done.includes(kind))return practice(nextBlock(c),true)
 const text=partner?.done&&storyResult?result+' · '+storyResult:storyResult||result
 toast(partner&&!partner.done?'Sözün sürüyor · En iyi '+(partner.best||0)+'/5 · '+text:text)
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
 overlay.innerHTML=ui.workout(workout,c)
 updateSet(0)
}
function updateSet(dt){
 const w=workout
 const returning=w.phase==='return'&&w.time===0&&w.valid,turn=w.angle
 if(w.step(dt)&&w.kind==='touch')practiceSound('control',.73,w.side*.13)
 if(returning)practiceSound(w.kind)
 if(w.kind==='bike'&&w.rpm>20&&Math.floor(turn/PI)!==Math.floor(w.angle/PI))practiceSound('pedal',w.rpm/100)
 if(!w.checked&&w.kind!=='study'&&w.reps){
  w.checked=true
  if(stopForStrain(w.kind,w.venue,false))return
 }
 updateGuide(w)
 if(w.done){
  const result=w.issue?visitShop(c,w.merchant):sim.completeTraining(c,w.kind,w.venue,w.score)
  if(w.partner!=null){
   sim.meet(c,w.partner,3,true)
   world.goodbye()
  }
  dismiss();save();setHUD();toast(result)
 }
}
function updateGuide(w){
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
}
function seatAt(s){
 c.x=s.x;c.z=s.z;world.player.root.rotation.y=0
 world.onSwing=s.id==='swing'
 world.yaw=world.onSwing?-.24:Math.PI
}
function perform(pose,duration,item,complete){
 if(finishPose)return
 world.ate=item;world.pose=pose;poseTime=duration;finishPose=complete
 setHUD()
}
function finishAction(){
 if(world.pose==='sit'&&!world.recovery)c.z+=world.onSwing?1.033:.77
 if(world.recovery){
  if(world.recovery.feed&&world.packet)world.packet.bag.visible=world.packet.bits.visible=false
  if(world.recovery.sleeping){
   world.recovery.end()
   pane.classList.remove('sleeping')
  }
  world.recovery=null
 }
 world.onSwing=false
 world.pose=''
 const done=finishPose
 finishPose=null
 if(done){const message=done();save();toast(message);setHUD()}
}
function useCup(s){
 if(world.pose==='drink')return toast('Önce yudumunu bitir.')
 if(s.id==='dispose'&&s.bin&&c.hand===espresso&&!finishPose){
  world.grasp.finishReach()
  clearToast()
  world.grasp.drop=new Discard(world,s.bin)
  return perform('discard',discardTime,espresso,()=>{
   world.grasp.drop=null
   return world.coffee.use(s)
  })
 }
 const msg=world.coffee.use(s)
 if(msg){sound('hit');save();setHUD();toast(msg)}
}
function consume(){
 if(c.driving||c.riding||finishPose||modal)return
 if(c.hand==null)return toast('Önce mutfaktan veya kafeden bir şey al.')
 if(c.hand===espresso){
  if(!handItem(c).sips)return action('findBin')
  return perform('drink',1.28,espresso,finishFood)
 }
 const portion=shore.mealInHand(c)
 if(portion)return perform('eat',1.52,portion.id,()=>{
  const result=shore.nourish(c,portion)
  hold(c,null)
  return shore.bagName(portion)+' · '+sim.delta(result)
 })
 perform([0,4,8].includes(c.hand)?'drink':'eat',1.52,c.hand,finishFood)
}
function finishFood(){
 if(c.hand===espresso){
  sip(c)
  return c.sips?itemName(handItem(c))+' · Bir yudum kaldı.':'Kahven bitti. Bardağı bir çöp kutusuna atabilirsin.'
 }
 const [name,,,d]=food[c.hand]
 sim.update(c,d);hold(c,null)
 return name+' · '+sim.delta(d)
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
  if(id==='remove'){
   if(clearTop(c,selected))toast('Bardakları yere bıraktın.')
   c.bag.push(row[0]);c.home.splice(selected,1);selected=0
  }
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
let departure=0
function startmatch(arrived=false){
 if(!quick&&!arrived&&sim.away(c)){
  close();clearToast();modal='departure';departure=0
  pane.hidden=true;overlay.hidden=false;overlay.className='drill'
  overlay.innerHTML='<div id="sequence"><strong>Takım otobüsü · '+clubs[sim.opponent(c)][5]+' deplasmanı</strong>'+btn('arrive','Geç <kbd>Boşluk</kbd>','glass')+'</div>'
  world.court.depart(0)
  return
 }
 pane.hidden=false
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
  if((match.start===0||match.invited)&&opts.ceremony!==false){
   field.greetingOnly=match.start>0
   field.intro=field.greetingOnly?familyCut:0
   ceremony(field,0)
   sequence(field.greetingOnly?'Güneş ailesi · Kale arkası':match.isAway?clubs[match.foe][5]+' · Deplasman':'Boğaz Arena')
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
 $('#fixtureBar').hidden=field.intro==null||!!field.familyView
 $('#sequence').hidden=false
}
function skipFilm(natural=false){
 if(state!=='match'||modal)return
 if(!natural||field.intro!=null){stopComment();commentator.skip()}
 if(field.intro!=null){
  field.intro=null;field.familyView=false
  field.ball.visible=field.shadow.visible=true
  for(const o of field.humans)o.root.visible=true
  for(const o of field.officials)o.root.visible=true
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
 if(!quick&&state==='match'&&match.invited)r.visitors=rememberVisit(c,r)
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
 if(modal==='departure')return startmatch(true)
 if(modal==='blue'||modal==='blueRisk')delete world.eveningPlan
 if(modal==='pastime'&&(world.pastime.mount||['voyage','gift'].includes(world.pastime.type))&&world.pastime.shot)return takePhoto(world.pastime,'retake')
 if(modal==='pastime')return endPastime()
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
function weatherPreferences(){
 return {climate:{season:+$('#season').value,sky:+$('#sky').value,time:+$('#lighting').value},umbrella:+$('#umbrella').value}
}
overlay.addEventListener('input',e=>{
 if(modal==='weather')$('#outlook').innerHTML=ui.outlook({...c,...weatherPreferences()})
 if(e.target.id==='wakeUp'&&modal==='alarm')refreshAlarm(overlay,c)
 if(e.target.id==='potName'&&world?.pastime?.type==='wheel')world.pastime.signature(e.target.value)
 if(e.target.matches('.volume input'))e.target.nextElementSibling.value='%'+e.target.value
})
function action(key){
 if(!key||busy||halted)return
 if(modal==='departure')return key==='arrive'&&startmatch(true)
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
 if(!['rep','sound','vehicle'].includes(id)&&key!=='coast:snap'){
  if(state!=='life')sound('go')
  else if(id==='coast'&&['try','change','wear'].includes(n))sound('cloth')
  else if(id==='coast'&&(!world.pastime||n==='saveShot')||id==='map')sound('paper')
  else sound('tap')
 }
 if(state==='editor')return editAction(id,n)
 switch(id){
  case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();return
  case 'blue':return blueAction(n,o)
  case 'coast':return shoreAction(n,o)
  case 'sail':return sail(n,+o)
  case 'alarm':return setAlarm(n,o)
  case 'cafe':return cafe(n,o)
  case 'sitCafe':{
   if(modal||state!=='life'||finishPose)return
   const table=bistroSeat(world)
   if(table)return startPastime('brunch',cafeTable(world,table))
   return
  }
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
   setRoute();close();save();setHUD();return toast(msg)
  }
  case 'caseGrip':
   if(!modal&&state==='life'&&caseReady(world)){c.farm.stowed=!c.farm.stowed;save();setHUD()}
   return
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
   setRoute({id:'bin',name:'Çöp kutusu',x,z:z+.86})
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
  case 'joinTeam':{
   if(modal!=='pitch'||!gathering(c))return
   return practice(nextBlock(c),true)
  }
  case 'individual':
   if(modal==='pitch'&&['drill','slalom','freeKick','rondo'].includes(n))return practice(n)
   return
  case 'clubLineup':
   if(modal!=='reception')return
   quick=false;profile=c;return lineup()
  case 'clubKit':{
   if(modal!=='kitman')return
   const text=wear(c,'kit')
   close();save();setHUD();return toast(text)
  }
  case 'clubRest':{
   if(modal!=='physio'||!sim.available(c,'physio'))return
   if(n!=='confirm'&&restConflict(c,20))return show('physio',ui.restWarning(c,20).replace('restAnyway','clubRest:confirm'))
   const error=sim.pay(c,0,20)
   if(error)return toast(error)
   sim.update(c,{energy:15,water:25})
   c.dates.physio=sim.day(c)
   close();save();setHUD();return toast('Dilan · Toparlanma tamamlandı · Enerji +15 · Su +25')
  }
  case 'trainingPlan':return show('trainingPlan',ui.trainingPlan(c))
  case 'restAnyway':
   if(modal!=='restWarning')return
   close();return interaction(true)
  case 'passLane':if(workout?.kind==='study')workout.choose(i);return
  case 'routeTraining':{
   if(!blocks[n]||c.outing)return toast('Önce yürüyüşünü tamamla.')
   setRoute(routeTo(n));close();setHUD();save();return
  }
  case 'camp':{
   const text=sim.recoverToSession(c)
   if(!text)return
   if(nextSession(c)?.open===c.date)setRoute(routeTo(nextBlock(c)))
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
  case 'weather':
   close();clearToast();modal='weather'
   overlay.hidden=false;overlay.className='coastWeather';overlay.innerHTML=ui.weather(c)
   return
  case 'forecast':{
   Object.assign(c,weatherPreferences())
   save();close();setHUD();return
  }
  case 'pov':close();world.pov=!world.pov;return
  case 'log':return log()
  case 'profile':return show('profile',ui.profile(c))
  case 'skill':
   if(!c.sp||c.stats[i]>=99)return toast('Gelişim puanı gerekli veya özellik en yüksek seviyede.')
   c.sp--;c.stats[i]++;save();return action('profile')
  case 'league':return show('league',ui.league(c))
  case 'endRoute':setRoute();close();setHUD();save();return
  case 'target':{
   markPlace(n)
   close();setHUD();save();return
  }
  case 'find':{
    const xy=c.positions?.[i]||visits[i]
    setRoute({name:contacts[i][0],x:xy[0],z:xy[1]})
    close();setHUD();save();return
  }
  case 'social':return mailView(inbox(c))
  case 'letters':return mailView(stampBook(c))
  case 'friend':return friend(i,o)
  case 'sendCard':
   if(!sendPrint(c,i,+o))return
   save();setHUD();return friend(i,'card')
  case 'reply':toast(sim.chat(c,i,+o));save();setHUD();return friend(i)
  case 'invite':
   if(!world.home)return
   return pourTea(i,null,o==='accept'&&modal==='inviteRisk')
  case 'giveAnyway':if(modal==='giftRisk')return gift(i,true)
   return
  case 'meet':
   if(+o===4)return gift(i)
   if(c.riding||c.driving||c.swim)return toast('Yürüyüş için önce karada ve yaya olmalısın.')
   if(world.spot()?.id!=='friend:'+i)return
   if(plans[+o]&&!world.home){
    if(c.outing)return toast('Önce mevcut planı bitir veya telefondan iptal et.')
    if(c.cash<sim.meetTypes[+o][1])return toast('Bakiyen yetersiz.')
    if(sim.before(c)<sim.meetTypes[+o][2]+1)return toast('Maç saati yaklaştı. Başka zaman plan yapın.')
    c.outing={i,k:+o};world.follow(i)
    setRoute();close();save();setHUD()
    return toast(contacts[i][0]+' seninle geliyor. '+plans[+o].name+' hedefine yürü ve E tuşuna bas.')
   }
   toast(sim.meet(c,i,+o));save();setHUD();return friend(i)
  case 'interact':return interaction()
  case 'farm':{
   if(modal==='family'&&world.spot()?.id.startsWith('family:')){
    if(n==='family')return meetFamily(o)
    if(n==='invite'&&inviteFarm(c,+o)){save();return meetFamily()}
    return
   }
   if(modal==='teamCorner'&&world.spot()?.id==='teamBreak'){
    if(n==='portrait'&&squadPhotoOpen(c)&&!teamHours(c))return startPastime('break',breakView(world,view,true))
    if(n==='share'){close();return beginBreak()}
   }
   if(modal==='farmRisk'&&n==='accept'&&world.spot()?.id===o){
    close();return interaction(true)
   }
   const s=world?.pastime
   if(!s||!['farm','press','break'].includes(s.type)||s.shot)return
   if(n==='practice'&&s.type==='break'&&s.stage==='finish'&&(s.promised||s.plan&&!s.plan.done)){
    endPastime()
    return action('target:'+trainingPin(s.task.id))
   }
   if(n==='route'&&s.stage==='packed'&&(s.type==='press'||s.type==='farm'&&s.route)){
    const pin=s.type==='press'?'teamBreak':s.route
    endPastime()
    return action('target:'+pin)
   }
   if(s.command(n,o)==='snap')return takePhoto(s,'snap')
   return updatePastime(0)
  }
  case 'farmBuy':{
   if(modal!=='farmStand'||world.spot()?.id!=='farmStand'||!farmStock.includes(n)||nightAtFarm(c))return
   const note=shore.buyProduce(c,n,1,'Güneş Çiftliği')
   save();setHUD();farmStand();return toast(note)
  }
  case 'floorMall':{
   if(modal!=='mallGuide'||world.spot()?.id!=='liftMall'||!Number.isInteger(i)||!floors[i])return
   c.mallFloor=i;world.jump=world.pace=0;world.ready=false
   world.yaw=c.yaw=Math.PI;world.player.root.rotation.y=0
   close();world.update(.016,{},clock);save();setHUD()
   return toast((i+1)+'. kat · '+floors[i])
  }
  case 'purchase':{
   if(modal!=='shopping'||world.spot()?.id!==n)return
   const item=department(c,n)?.stock[+o]
   if(item==null)return
   if(typeof item==='number')return action('buy:'+item)
   const msg=purchase(c,n,item)
   save();setHUD();shopping(n);return toast(msg)
  }
  case 'buy':{
   if(!food[i])return
   if(i===espresso)return cafe('order',0)
   if(c.hand!=null)return toast(c.hand===espresso?'Önce bardağı masaya bırak veya çöpe at.':'Önce elindekini tüket.')
   const [name,price,min]=food[i],error=sim.pay(c,price,min)
   if(error)return toast(error)
   hold(c,{id:i});save();close();setHUD();toast(name+' aldın. F ile tüket.');return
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
 else if(e.target===overlay&&!['edit','drill','work','pastime'].includes(modal))dismiss()
})
document.addEventListener('pointerover',e=>{
 const el=e.target.closest('.menuItem')
 if(el&&!modal)highlight([...document.querySelectorAll('.menuItem')].indexOf(el),true)
})
function key(k,down){
 if(modal==='departure'){
  if(down&&!busy&&['Space','Escape','Enter'].includes(k))startmatch(true)
  return
 }
 if(halted)return
 if(modal==='pitch'&&down&&k==='KeyE')return overlay.querySelector('[data-act="joinTeam"]')?.click()
 if(modal==='blue'&&down&&k==='KeyE')return overlay.querySelector('.setOut')?.click()
 if(modal==='pastime'&&world.pastime.control&&k!=='Escape'){
  const s=world.pastime
  if(!s.shot&&down&&k==='KeyM'&&s.type==='break')return action('farm:practice')
  if(!s.shot&&down&&k==='KeyM'&&s.stage==='packed'&&(s.type==='press'||s.type==='farm'&&s.route))return action('farm:route')
  if(!s.shot&&s.control(k,down)==='snap')return takePhoto(s,'snap')
  return
 }
 if(modal==='pastime'&&world.pastime.type==='gift'&&down&&!world.pastime.shot){
  const ready=world.pastime.settled
  if(k==='Digit1'||k==='Digit2')return shoreAction('print',+k.at(-1)-1)
  if(k==='KeyE'||k==='Space')return shoreAction(ready?k==='KeyE'?'finish':'snap':'give')
 }
 if(modal==='pastime'&&world.pastime.type==='tea'&&down){
  if(k==='Digit1'||k==='Digit2')return shoreAction('say',+k.at(-1)-1)
  if(k==='KeyE'||k==='Space')return shoreAction('share')
 }
 if(modal==='pastime'&&world.pastime.type==='coffee'&&down){
  const s=world.pastime
  if(k==='KeyE')return s.receipt?cafe('next'):s.serve()
  if(k==='KeyA'||k==='ArrowLeft')return s.select(s.tap-1)
  if(k==='KeyD'||k==='ArrowRight')return s.select(s.tap+1)
 }
 if(modal==='pastime'&&['camera','voyage'].includes(world.pastime.type)){
  const s=world.pastime
  if(s.boarding&&down&&(k==='KeyE'||k==='Space'))return sail('skip')
  if(k==='Space')return down&&!s.shot&&takePhoto(s,'snap')
  if(k.startsWith('Arrow')){s.keys[k]=down;return}
  if(down&&!s.shot&&s.type==='voyage'){
   if(k==='KeyF')return sail('toss')
   if(k==='KeyE')return sail(s.reply?'return':'talk')
   if(k==='KeyA'||k==='KeyD'||k==='KeyV')return sail('side',k==='KeyA'?-1:1)
   if(k==='Digit1'||k==='Digit2')return sail('reply',+k.at(-1)-1)
  }
 }
 if(modal==='pastime'&&k==='Space')return world.pastime.input?.(down)
 if(modal==='work'&&workout.kind==='study'&&down&&workout.phase==='read'){
  if(k==='KeyA'||k==='ArrowLeft')workout.chosen=(workout.chosen+2)%3
  if(k==='KeyD'||k==='ArrowRight')workout.chosen=(workout.chosen+1)%3
  if(/^Digit[1-3]$/.test(k))workout.choose(+k.at(-1)-1)
 }
 if(modal==='work'&&k==='Space')return workout.input(down)
 if(modal==='drill'&&k!=='Escape'){
  keys[k]=down
  const {kind,game}=world.court
  if(kind==='stretch'&&k==='Space')game.input(down)
  if((kind==='drill'||kind==='freeKick')&&k==='KeyF'&&down)game.changeStyle()
  if((kind==='drill'||kind==='freeKick')&&(k==='Space'||k==='KeyK'))game.shoot(down)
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
  if(k==='KeyT'&&canCheckPost(world.spot()))return shoreAction('post')
  if(k==='KeyT'&&world.spot()?.id==='cat')return shoreAction('feed')
  if(k==='KeyT'&&findOrder(world.spot()?.merchant?.id))return shoreAction('order',world.spot().id)
  if(k==='KeyE')return interaction()
  if(k==='KeyC'&&world.home&&bedHere(world.spot()))return setAlarm()
  if(k==='KeyC'&&!c.driving&&world.spot()?.id==='books')return shoreAction('series')
  if(k==='KeyC'&&!c.driving&&world.spot()?.id==='pottery')return blueAction('wheel')
  if(k==='KeyC'&&!c.driving&&world.spot()?.id==='kiln')return blueAction('shop')
  if(k==='KeyC'&&!c.driving&&world.spot()?.id==='sports')return shoreAction('closet')
  if(k==='KeyC'&&!c.driving&&bistroSeat(world))return action('sitCafe')
  if(c.driving&&switches[k])return action('vehicle:'+switches[k])
  if(k==='KeyG'){
   if(world.spot()?.id==='trunk'&&c.car.open)return action('cargo')
   if(c.hand===espresso)return action('putCup')
   if(inHand(world))return shoreAction('carry',0)
   if(caseReady(world))return action('caseGrip')
  }
  if(k==='KeyF')return inHand(world)?shoreAction('flame'):consume()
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
 if(modal==='alarm'&&['Enter','KeyE','ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault()
  if(e.code.startsWith('Arrow'))setAlarm(e.code==='ArrowLeft'?'-15':'+15')
  else if(!e.repeat)action('alarm:go')
  return
 }
 if(e.code==='Enter'&&e.target.id==='potName'){e.preventDefault();if(!e.repeat)action('blue:next');return}
 if(e.target.id==='potName'&&e.code==='Tab')return focusBook(e)
 if(e.code!=='Escape'&&e.target.matches('input,select'))return
 if(modal==='phone'&&e.code!=='Tab'&&focusBook(e))return
 if(modal==='pastime'&&world.pastime.type==='wheel'&&world.pastime.stage!=='shape'&&focusBook(e))return
 if(modal==='pastime'&&(world.pastime.control||['camera','voyage'].includes(world.pastime.type))&&!world.pastime.shot&&!world.pastime.dialog&&e.code.startsWith('Arrow')){
  e.preventDefault();key(e.code,true);return
 }
 if(modal==='pastime'&&world.fitting){
  const cmd={ArrowLeft:'change:-1',ArrowRight:'change:1',KeyA:'spin:-1',KeyD:'spin:1',KeyV:'zoom'}[e.code]
  if(cmd){e.preventDefault();if(!e.repeat)action('coast:'+cmd);return}
 }
 if(modal==='pastime'&&world.pastime.type==='coffee'&&['ArrowRight','ArrowLeft'].includes(e.code)){
  e.preventDefault();if(!e.repeat)key(e.code,true);return
 }
 if(['shore','pastime','friend','cafe','tickets','sailRisk','blue','blueRisk'].includes(modal)&&focusBook(e))return
 if(e.code==='Tab'&&state==='life'||!modal&&state!=='create'&&['Space','Enter','ArrowDown','ArrowUp'].includes(e.code)||['work','drill','pastime'].includes(modal)&&e.code==='Space')e.preventDefault()
 if(!e.repeat)key(e.code,true)
})
document.addEventListener('keyup',e=>{
 if(state==='match'&&!modal&&!busy)return keyboard(match,opts.layout,e.code,false)
 key(e.code,false)
})
let drag=null,stick=null
const held=new Map()
document.addEventListener('pointerdown',e=>{
 if(modal==='pastime'&&e.target.matches('[data-glass]')){
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,camera:world.pastime}
  e.target.setPointerCapture(e.pointerId);return
 }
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
 if(drag?.id===e.pointerId&&drag.camera&&world?.pastime===drag.camera){
  const scale=1.36/Math.min(innerWidth,innerHeight*1.6)
  drag.camera.turn((e.clientX-drag.x)*scale,(drag.y-e.clientY)*scale)
  drag.x=e.clientX;drag.y=e.clientY;return
 }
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
  if(e.type==='pointercancel'&&modal==='pastime')world.pastime.input?.(false,true)
  else if(e.type==='pointercancel'&&modal==='work'&&el.dataset.key==='Space')workout.input(false,true)
  else if(e.type==='pointercancel'&&modal==='drill'&&el.dataset.key==='Space'){
   keys.Space=false
   const g=world.court.game
   if(world.court.kind==='stretch')g.input(false,true)
   else if(g.hold){g.hold=false;g.power=0}
  }
  else key(el.dataset.key,false)
  held.delete(e.pointerId);el.classList.remove('down')
 }
}
document.addEventListener('pointerup',pointerUp);document.addEventListener('pointercancel',pointerUp)
overlay.addEventListener('wheel',e=>{
 if(modal!=='pastime'||!['camera','voyage'].includes(world.pastime.type)||world.pastime.shot)return
 e.preventDefault();world.pastime.lens(-.2*Math.sign(e.deltaY))
},{passive:false})
window.addEventListener('resize',()=>{if(review)review.dirty=true;$('#atlas')?.reflow()})
window.addEventListener('blur',()=>{
 release()
 if(modal==='pastime'&&['camera','voyage'].includes(world.pastime.type))world.pastime.keys={}
 if(modal==='pastime')world.pastime.input?.(false,true)
 if(modal==='work')workout.input(false,true)
 if(modal==='drill'&&world.court.kind==='stretch')world.court.game.input(false,true)
 else if(modal==='drill'&&world.court.game.hold){world.court.game.hold=false;world.court.game.power=0}
 if(review){review.paused=true;review.dirty=true}else if(!modal)pause()
})
window.addEventListener('pagehide',()=>{
 if(modal==='pastime'&&world?.pastime?.type==='wheel')world.pastime.input()
 if(['life','editor'].includes(state))save()
})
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
 if(modal==='departure'){
  if(world.court.depart(departure+=dt))startmatch(true)
  return
 }
 if(halted){
  halted.time+=dt
  distress(world.player,dt,halted.time,halted.faint)
  if(halted.time>=2.6){
   const result=halted.result
   halted=null;dismiss();setHUD();toast(result)
  }
  return
 }
 if(world.conversation)return world.conversation.view(dt,clock)
 if(modal==='pastime')return updatePastime(dt)
 if(modal==='drill')return updatePractice(dt)
 if(modal==='work'){updateSet(dt);if(halted)return}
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
  a.prepare?.()
 }
 for(let i=0;i<frames;i++)world.update(dt/frames,keys,clock)
 if(world.access?.welcome){
  world.access.welcome=false
  sound('hit');toast('Güvenlik · Hoş geldin '+c.name.split(' ')[0]+', kapıyı açıyorum.')
 }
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
    const last=field.familyView
    if(!ceremony(field,dt))skipFilm()
    else if(last!==field.familyView)sequence(field.familyView?'Güneş ailesi · Kale arkası':'Boğaz Arena')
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
 if(!view.hidden&&renderer&&(reviewing||!modal||world?.conversation||modal==='work'||modal==='edit'||modal==='drill'||modal==='departure'||modal==='pastime'&&!world.pastime?.shot||state!==modeBefore))draw(ms,opts.adaptive!==false)
 modeBefore=state
 requestAnimationFrame(tick)
}
renderHome();requestAnimationFrame(tick)
