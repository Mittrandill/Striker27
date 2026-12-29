import {decisionSave} from './decision-save.js'
import {silasCall} from './silas-call.js'
import {callFrame,callText,lastPage} from './envelope-dialogue.js'
import {prepareEnvelope,farmOnly,closedCareer,retired,pendingDeal,offerFor,decideDeal} from './black-envelope.js'
import {newShift,shiftStart} from './solis-work.js'
import {shiftControls,shiftStatus,shiftBoard,shiftAlbum,decisionLetter,restCard,farmPrompt,arriveForWork} from './solis-board.js'
import {beachPhoto} from './beach-photo.js'
import {beachGame} from './beach-game.js'
import {beachCard,beachRecord,beachSummary} from './beach-card.js'
import {beachPlan,latestRound,gameMinutes,trackChallenge} from './beach-plans.js'
import {askAgain,beachError,waitMinutes} from './beach-results.js'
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
import * as groundUI from './ground-ui.js'
import {issueTicket,tourPass,stadiumTrain,venueName,matchGuest,gateLabel} from './match-day.js'
import {resolveReview} from './video-referee.js'
import {played,clockText} from './match-time.js'
import * as sim from './career.js'
import {openCreator} from './creator.js'
import {issueCard,authorized} from './club-access.js'
import {blocks,nextSession,nextBlock,prepareSchedule,teamRoute,meeting,sessions,gathering,onPitch,strain,trustCost,fine,restConflict,checkIn} from './training.js'
import {liftDesk,operateLift} from './vine-slot.js'
import {parkingAddress} from './transport.js'
import {agendaCard,residentLocation,porch,vehicleCard} from './resident-card.js'
import {lineBoard,LineTrip,rideIssue} from './line-trip.js'
import {trafficDesk,healthDesk,consult} from './civic-desk.js'
import {settleFines} from './traffic-code.js'
import {LockerFilm} from './locker-film.js'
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
import {openHome} from './home-door.js'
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
import {friendPoint,objectiveBook} from './objectives.js'
import {photograph} from './story-print.js'
import {ride} from './transit.js'
import {seconds} from './open-water.js'
import {townMap,addresses} from './townmap.js'
import {nextTurn,routeLength,bearing} from './wayfinding.js'
import {World,plans,visits} from './world.js'
import {setup,keepExterior,dropExterior,prepareTown,draw,scene,renderer,cam,T,arc,PI,random} from './engine.js'
import {Match} from './match.js'
import {keyNames,keyboard,releaseInput,passTimes,practiceTurn,practiceKick} from './match-input.js'
import {setCamera,lookAround,faceBall} from './head-view.js'
import {updateHeadHUD} from './head-hud.js'
import {Field} from './stadium.js'
import {Highlights} from './highlights.js'
import {ShotMap} from './shot-map.js'
import {ceremony} from './ceremony.js'
import {restarts} from './set-pieces.js'
import {clubs,contacts,food,catalog,skills,clamp,time,cash} from './data.js'
import {sound,listen,music,engineSound,loadStands,outsideStands,loadField,practiceSound,updateStadium,comment,stopComment} from './audio.js'
import {Commentator} from './commentary.js'
import {broadcastText} from './broadcast-text.js'
import matchClips from './match-clips.js'
import {fanReaction} from './atmosphere.js'
import {espresso,held as handItem,hold,itemName,sip,transfer,capacity} from './belongings.js'
import {bins,bistroSeat} from './coffee.js'
import {Discard,discardTime} from './discard.js'
import {teaBreak} from './tea-break.js'
import {byId} from './cast-list.js'
import {meetPerson,answerPerson,conversationPage,about,newsFor} from './encounters.js'
import {exchange} from './meetup-talk.js'
import {spaceBeside} from './rest-stops.js'
import {addressBook,contactList,lifeStory} from './directory.js'
import {teaIssue,teaEnd} from './tea-talk.js'
import {giftIssue,giveShirt} from './kit-gift.js'
import {present} from './gift-view.js'
import {cafeTable} from './cafe-table.js'
import {clearTop} from './table-space.js'
import {cars} from './car-specs.js'
import {tank,price,parts,failure,atPump,atShop,service,serviceMinutes,bill,priceOfRepair} from './maintenance.js'
import {upgradeCareer} from './career-upgrade.js'
const $=s=>document.querySelector(s)
const pane=$('#ui'),overlay=$('#overlay'),art=$('#art'),view=$('#view'),rain=$('#rain')
const {btn,page,box,title,icon}=ui
// Preserve existing MetaHuman saves, including those made with the original
// metahuman.html bookmark. When no such save exists, resume a copy of the
// local classic career. Only the selected edition ever receives writes.
const epic=document.documentElement.dataset.cast==='epic'
const storagePrefix=epic?'s27.epic.':'s27.'
function read(k,d){
 try{
  const own=localStorage.getItem(storagePrefix+k)
  return JSON.parse(own??(epic?localStorage.getItem('s27.'+k):null))??d
 }catch{return d}
}
let stale=false
const slot=decisionSave(()=>localStorage,storagePrefix+'career',()=>{
 stale=true
 release()
 const dialog=document.createElement('dialog')
 dialog.className='panel staleCareer'
 dialog.innerHTML=title('Kariyer güncellendi','Kayıt değişti')+
  '<p>Başka bir sekmede yeni bir karar kaydedildi. Bu sekmenin eski verileri yeni kararın üzerine yazılmayacak.</p>'+
  '<button class="primary">Güncel kaydı aç</button>'
 document.body.append(dialog)
 dialog.oncancel=e=>e.preventDefault()
 dialog.querySelector('button').onclick=()=>location.reload()
 dialog.showModal()
})
window.addEventListener('storage',e=>{
 if(e.key===storagePrefix+'career')slot.changed()
})
function write(k,d){
 try{
  if(k==='career')return slot.store(JSON.stringify(d))
  localStorage.setItem(storagePrefix+k,JSON.stringify(d));return true
 }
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
let c=upgradeCareer(read('career',null)),state='menu',modal='',pausedFrom=false,keys={},world,match,field,quick=false,profile
let current=0,started=false,busy=false,clock=0,toastTimer,lastUI=0,saved=0,workout,selected=0,navigation,poseTime=0,modeBefore=''
let finishPose,knownAbsences=0
const save=()=>{
 if(!c)return
 if(state==='life'&&world?.c===c&&!retired(c))world.routines?.snapshot()
 return write('career',c)
}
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
 if(creator){creator.dispose();creator=null}
 pane.classList.remove('petting','itemHands','inCab','serving','sleeping','openingDoor')
 pane.classList.toggle('daily',mode==='life')
 view.style.filter=''
 state=mode;close();pane.innerHTML=''
 art.hidden=!bg;view.hidden=!!bg;rain.hidden=mode!=='menu'
 art.className=mode==='menu'?'main':''
 art.style.backgroundImage=bg&&bg!=='main'?'linear-gradient(90deg,#041120b0,transparent),url(art/'+bg+'.png)':''
}
function renderHome(){
 forgetStreet()
 world=null;match=null;field=null;navigation=null;quick=false;pausedFrom=false
 change('menu','main');pane.hidden=false;pane.innerHTML=ui.menu(!!c,opts.sound&&started,epic,c?.envelope?.ending);highlight(0)
}
function highlight(i,fx=false){
 const items=[...document.querySelectorAll('.menuItem')]
 if(!items.length)return
 i=(i+items.length)%items.length
 if(fx&&current!==i)sound('hover')
 current=i
 items.forEach((el,j)=>{el.classList.toggle('active',j===i);el.tabIndex=j===i?0:-1})
}
let creator
function create(edit=false){
 change('create','tunnel')
 clearToast()
 creator=openCreator(pane,{
  existing:edit?c:null,
  cancel(){
   if(busy)return
   if(!edit)return renderHome()
   change('life')
   pane.innerHTML=ui.hud(c)
   setHUD()
   action('profile')
  },
  submit(draft){
   if(busy)return false
   const {name,role,club,num,appearance}=draft
   const next=edit?{...c,name,appearance}:sim.createCareer(name,role,club,num,1,0,appearance)
   if(edit&&authorized(c))next.clubCard=issueCard(next)
   if(!write('career',next))return false
   c=next
   enterWorld(!edit)
  }
 })
}
function transition(callback,arrival=false,coach=null){
 if(busy)return
 const fade=$('#fade')
 release();busy=true;fade.hidden=false;fade.classList.toggle('travel',!!arrival)
 if(arrival)fade.innerHTML=ui.arrival(coach||c,!!coach)
 else fade.textContent='STRIKER 27'
 setTimeout(async()=>{
  try{await loadPeople();await callback()}catch(err){
   console.error(err);renderHome()
   show('error',title('3D görüntü','Sahne açılamadı')+'<p>Grafik hızlandırmayı destekleyen bir tarayıcıda tekrar dene.</p>'+btn('close','Tamam','primary'))
  }finally{busy=false;fade.hidden=true;fade.replaceChildren()}
 },75)
}
// A short trip indoors shouldn't reset all the neighbours or recompile
// Port Azure. Full time skips, menu changes and new sessions rebuild it.
let streetVisit
function forgetStreet(){
 streetVisit=null
 dropExterior()
}
const arrivalSteps={
 arena:'Tribünler ve turnikeler hazırlanıyor…',
 shore:'Aster Plajı ve kıyı hazırlanıyor…',
 streets:'Caddeler ve dükkânlar hazırlanıyor…',
 town:'Mahalleler yükleniyor…',
 locals:'Mahalle sakinlerinin planları güncelleniyor…',
 country:'Çiftlik ve kır yolları yükleniyor…',
 harbour:'Liman ve iskele hazırlanıyor…',
 travel:'Trafik ve yaya rotaları güncelleniyor…',
 lights:'Işıklar ve gölgeler hazırlanıyor…',
 finish:'İlk görüntü hazırlanıyor…'
}
function arrivalStep(step){
 const note=$('#fade .arrivalNote small')
 if(note)note.textContent=arrivalSteps[step]
 return new Promise(done=>setTimeout(done,0))
}
async function arrive(doorstep){
 const home=c.place==='home'
 const returning=doorstep&&!home&&streetVisit?.world.c===c&&
  c.date>=streetVisit.at&&c.date-streetVisit.at<=90&&
  Math.floor(c.date/1440)===Math.floor(streetVisit.at/1440)&&
  c.civic?.rescue===streetVisit.rescue&&!(c.guest>=0)&&!c.outing&&!c.driving&&!c.riding
 if(!returning&&(!home||doorstep))forgetStreet()
 if(doorstep&&home&&world&&!world.home&&!world.companion&&!world.pastime&&
    !world.auto?.busy&&keepExterior()){
  streetVisit={at:c.date,world,rescue:c.civic?.rescue}
 }
 const restored=setup(opts.quality,!!returning)
 const previous=streetVisit?.world
 if(!home)streetVisit=null
 if(!restored){
  if(home)return new World(c)
  const town=await World.town(c,arrivalStep)
  await prepareTown(arrivalStep)
  return town
 }
 previous.returnOutside(clock)
 return previous
}
function enterWorld(first=false,doorstep=false){
 if(!c||closedCareer(c))return renderHome()
 transition(async()=>{
  match=null;field=null;quick=false;pausedFrom=false;poseTime=0
  finishPose=workout=null
  const init=prepareEnvelope(c)
  if(!farmOnly(c)&&(c.training?.fixture!==c.next||c.training.version!==2)){prepareSchedule(c);save()}
  else if(init)save()
  knownAbsences=c.training?.absences||0
  if(farmOnly(c))navigation=null
  change('life');world=await arrive(doorstep)
  if(c.waypoint)markPlace(c.waypoint)
  pane.innerHTML=ui.hud(c);setHUD()
  if(first){navigation=null;toast('Terra Sokak 3 · E kapıdan çık · Tab Kıyı Defteri · B evini düzenle')}
  if(farmOnly(c)&&!c.envelope.work.jobs){draw();shiftAction('book')}
  else if(c.offers)contracts()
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
 if(c.training?.absences>knownAbsences){
  const n=c.training.absences-knownAbsences
  knownAbsences=c.training.absences
  toast('Devamsızlık · Güven −'+n*trustCost+' · Maç ücretinden −'+cash(n*fine(c)))
  save()
 }
 $('#where').textContent=world.location()+(c.driving?world.streets.lights.description():c.riding?' · '+Math.round(world.rideSpeed*3.6)+' km/sa':'')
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
  $('#pumpStatus').textContent='Bay 27   ·   '+station.caption
 }else $('#pumpStatus')?.remove()
 const help=$('#help'),move=auto?.manual?'İt / çek':c.driving?'Araba':c.swim?'Yüz':c.riding?'Sür':'Yürü'
 if(!farmOnly(c)&&help.dataset.move!==move){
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
 if(world.grounds)return arenaHUD(s,help)
 if(farmOnly(c)){
  if(help.dataset.move!=='farm'){
   help.dataset.move='farm'
   help.innerHTML='<kbd>WASD</kbd> Yürü　<kbd>E</kbd> Kullan　<kbd>Tab</kbd> Mesai defteri'
   $('#touch [data-key="KeyF"]').hidden=true
   $('.right [data-act="phone"]').title='Mesai defteri · Tab'
   $('.right [data-act="phone"]').setAttribute('aria-label','Mesai defteri')
   $('.right [data-act="phone"]').innerHTML=icon('book')
   $('.weatherSeal').title='Mesai defterini aç'
   $('.weatherSeal').setAttribute('aria-label','Mesai defterini aç')
  }
  renderChanged($('.mission'),shiftStatus(c))
  renderChanged($('#prompt'),farmPrompt(c,s))
  return
 }
 if(c.followGoal)updateGoal()
 if(navigation?.vehicle!=null){
  const loc=parkingAddress(world.streets?.fleet?.registry.get(navigation.vehicle))
  if(!loc)setRoute()
  else if(Math.hypot(navigation.x-loc.x,navigation.z-loc.z)>.84)navigation={...navigation,x:loc.x,z:loc.z,name:loc.name}
 }
 if(navigation?.resident!=null){
  const actor=residentLocation(world,navigation.resident)
  if(!actor)setRoute()
  else if(Math.hypot(navigation.x-actor.x,navigation.z-actor.z)>.84){
   navigation={...navigation,x:actor.x,z:actor.z}
  }
 }
 if(navigation?.id==='cat'&&navigation.homeCat!==!!world.catSpot?.open())markPlace('cat')
 if(navigation&&(!world.home&&Math.hypot(c.x-navigation.x,c.z-navigation.z)<1.9&&
   (!c.followGoal||c.followGoal!=='story'&&navigation.friend!=null&&beside(navigation.friend))||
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
 const today=block&&session.open<=c.date?teamRoute(c,block):null
 const matchStop={name:'Takım otobüsü',x:-74.6,z:-44.5}
 const final=exit||ride?.target||plans[c.outing?.k]||navigation||today||(sim.before(c)<=180?matchStop:null)
 const goal=final&&(world.access?.target(c,final)||final)
 const route=world.home||!goal?null:exit||ride?.next?[[c.x,c.z],[goal.x,goal.z]]:world.paths.route(c.x,c.z,goal)
 const dist=route?Math.round(routeLength(route)):0
 const a=route?bearing(route[0],route[1])-world.yaw:0
 const turn=route&&!exit&&!ride&&!c.driving&&!auto?.manual&&(navigation||c.outing||today)&&nextTurn(route)
 const guide=c.followGoal==='story'&&!exit&&!ride&&!c.outing
 const aim=c.place==='home'?(navigation?navigation.name+' · Kapıdan çık':'Evini düzenle　[B]'):
  !goal?btn('story',icon('book')+'Görevler','openObjectives'):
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
  const record=c.seaBest?'Rekor '+seconds(c.seaBest):'Aster Plajı'
  heading=aim+'<small>'+time+' · '+record+'</small>'
 }else heading=aim+(turn&&sim.before(c)>180?'':'<small>'+(sim.before(c)?clubs[sim.opponent(c)][0]+' · '+sim.duration(sim.before(c)):'Maç vakti · Takım otobüsüne git')+'</small>')
 if(guide&&navigation){
  const focus=story.stage(c),i=story.chapterFriend(c)
  const instruction=i!=null?(beside(i)?'N · '+contacts[i][0]+' ile konuş':navigation.tip):
   focus===2?'Bitiricilik · 5 şutta 3 gol':story.chapters[focus][0]
  heading+=btn('story',icon('pin')+instruction,'nextSet goalFocus')
 }else if(navigation?.friend!=null&&!c.outing)heading+='<small>'+navigation.tip+'</small>'
 if(block&&!ride&&!trial&&!c.driving&&!auto?.manual){
  const urgent=session.close-c.date<120
  const line=route&&goal.block===block?ui.sessionLine(c).split(' · ').at(-1):ui.sessionLine(c)
  heading+=btn('trainingPlan',icon('calendar')+line,urgent?'nextSet late':'nextSet','Antrenman programı')
 }
 renderChanged(mission,heading)
 const group=world.destination(s)
 const speaker=finishPose||group?null:world.speaker()
 const person=speaker&&byId.get(speaker.q.identity?.seed??speaker.id)
 // Keep the action and the person independent. A passing neighbour
 // must not rename the shop or suppress its normal interaction.
 const prompt=$('#prompt'),id=s?.id||'',name=s?.name||''
 const chatKey=String(person?.id??'')
 const variant=group?'group':bedHere(s)?String(Math.ceil(sim.restDuration(c,'sleep'))):''
 const data=prompt.dataset
 if(data.id!==id||data.name!==name||data.speaker!==chatKey||data.variant!==variant){
  data.id=id
  data.name=name
  data.speaker=chatKey
  data.variant=variant
  const caption=group?contacts[c.outing.i][0]+' · '+sim.meetTypes[c.outing.k][0]:
   bedHere(s)?'Uyu · '+sim.duration(sim.restDuration(c,'sleep')):s?.name
  const chat=person?btn('greetResident:'+person.id,'<kbd>'+(s?'N':'E')+'</kbd>'+person.name+' · Sohbet','sayHello'):''
  prompt.innerHTML=(s?btn('interact','<kbd>E</kbd>'+caption):'')+chat
 }
 const coffee=c.hand===espresso,lantern=inHand(world)
 const cargo=s?.id==='trunk'&&c.car.open
 const useItem=lantern&&!finishPose?btn('coast:flame','<kbd>F</kbd>'+(c.mavi.unlit?'Feneri yak':'Feneri söndür'))+
   (cargo?'':btn('coast:carry:0','<kbd>G</kbd>Çantaya koy')):
   finishPose||c.hand==null?'':coffee&&!handItem(c).sips?btn('findBin','Boş bardak · Çöp kutusunu bul'):
  btn('consume','<kbd>F</kbd>'+itemName(handItem(c))+(coffee?' · İç':''))
 const extra=s?.id==='cat'&&!finishPose&&!fed(c)?btn('coast:feed','<kbd>T</kbd>Mama ver'):
  bedHere(s)?btn('alarm','<kbd>C</kbd>Çalar saat'):
  s?.id==='books'?btn('coast:series','<kbd>C</kbd>Sofia’nın sergisi'):
  s?.id==='pottery'?btn('blue:wheel','<kbd>C</kbd>Fener yap'):
  s?.id==='kiln'?btn('blue:shop','<kbd>C</kbd>Saksıda kaktüs al'):
  s?.id==='sports'?btn('coast:closet','<kbd>C</kbd>Kıyafet dene'):
  !finishPose&&bistroSeat(world)?btn('sitCafe','<kbd>C</kbd>'+(coffee?'Oturarak iç':'Masada ye')):
  s?.id==='fruit'?btn('coast:grocer','Mutfak alışverişi'):s?.id==='grocer'?btn('buy:9','Elma al · €35'):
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
 let html='<div class="fuelAmount"><label for="fuelCash">Tutar (€)</label><input type="number" inputmode="numeric" id="fuelCash" min="1" step="1" max="'+limit+'" placeholder="1 – '+limit+'">'+btn('fuel:custom','Doldur','primary')+'</div>'
 html+='<div class="fuelSums">'+[100,250,500].filter(fee=>fee<=limit).map(fee=>btn('fuel:'+fee,cash(fee),'sub')).join('')+'</div>'
 for(const [job,amount] of [['five',5],['fill',tank-p.fuel]]){
  if(job==='five'&&tank-p.fuel<=5)continue
  html+=box('maintenance:'+job,(job==='five'?'5 L al':'Depoyu doldur')+' · '+cash(Math.ceil(amount*price)),price+' € / L · '+serviceTime(job))
 }
 return html
}
function afterFill(question){
 const {fee,litres}=world.auto.station.quote
 const heading=title('Noah  ·  Bay 27  ·  '+cash(c.cash),question==='wash'?'Camı sileyim mi?':'İyi yolculuklar!')
 if(question==='wash'){
  show('wash',heading+'<p>'+litres.toFixed(2)+' litre benzin koydum. Toplam '+cash(fee)+'. Ön camı da ücretsiz temizleyebilirim.</p>'+
   box('wash:yes','Evet, lütfen','Ön camı temizle')+box('wash:no','Gerek yok, teşekkürler','Devam et'))
 }else{
  const choices=[20,50,100].filter(x=>x<=c.cash).map(x=>btn('tip:'+x,cash(x),'sub')).join('')
  show('tip',heading+(choices?'<p>Noah’ya bahşiş bırakmak ister misin?</p><div class="fuelSums">'+choices+'</div>':'')+btn('close','Teşekkür et ve ayrıl','primary'))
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
  return show(id,title('Bay Market · '+cash(c.cash),'Nadia')+'<p>Hoş geldin! Açmalar yeni geldi. Yanına soğuk bir şey ister misin?</p>'+goods+ui.back())
 }
 const pump=id==='attendant',here=world.auto.stopped&&(pump?atPump(p):atShop(p))
 let html=title((pump?'Bay 27':'Apex Auto')+' · '+cash(c.cash),pump?'Noah':'Bruno Usta')
 if(pump&&here&&p.fuel<tank){
  world.auto.station.greeted=true
  html=title('Noah  ·  Bay 27  ·  '+cash(c.cash),'Ne kadarlık olsun?')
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
 let html=title('PA 27 SK · '+(p.mileage/1000).toFixed(2)+' km · '+cash(c.cash),shop?'Apex Auto':pump?'Bay 27':'Arabam')
 html+='<p>'+(trouble?trouble+' · ':'')+p.fuel.toFixed(1)+' / '+tank+' L benzin · Hararet %'+Math.round(p.heat*100)+'</p>'
 if(!a.stopped)html+='<p>İşlem yapmak için önce tamamen dur.</p>'
 if(a.canChoose)html+=box('garage','Araç seç',a.spec.name+' · '+a.spec.trim)
 if(here&&pump&&p.fuel<tank)html+=fuelOptions(p)
 else if(!pump)html+=box('target:petrol','Benzinliğe git','Laguna Yolu · Rotayı göster')
 if(here&&shop&&bill(p))html+=overhaul(p)
 else if(!shop)html+=box('target:workshop','Servise git','Apex Auto · Rotayı göster')
 if(here&&trouble&&(shop||pump)&&c.cash<1050)html+=relief()
 if(a.stopped)html+=box('tow','Çekici çağır','Benzinlik veya servis · Ücretsiz')
 html+='<h3>Parça durumu</h3>'+repairOptions(p,here&&shop)
 show('vehicleMenu',html+ui.back())
}
function luggage(){
 if(!c.car?.open||world.spot()?.id!=='trunk')return
 const trunk=c.car.cargo
 let html=title('PA 27 SK · '+trunk.length+' / '+capacity,'Bagaj')
 if(c.farm?.case)html+=box('cargo:crate',itemName({crate:c.farm.case}),'Limonata kasasını bagaja koy')
 if(c.hand!=null)html+=box('cargo:store',itemName(handItem(c)),'Elindekini bagaja koy')
 if(trunk.length)html+='<h3>Bagajdaki eşyalar</h3>'+trunk.map((v,i)=>box('cargo:take:'+i,itemName(v),v.crate?'Kasayı al':v.goods?'Depoya geri al':'Eline al')).join('')
 if(c.bag.length)html+='<h3>Depodan yükle</h3>'+c.bag.map((key,i)=>box('cargo:pack:'+i,catalog[key][0],'Bagaja koy')).join('')
 if(!trunk.length&&!c.bag.length&&c.hand==null&&!c.farm?.case)html+='<p>Bagaj boş. Kafeden yiyecek alabilir veya depodaki eşyalarını buraya yükleyebilirsin.</p>'
 show('cargo',html+ui.back())
}
function beside(i){
 return i!=null&&(world.conversation?.i===i||world.spot()?.id==='friend:'+i||!!world.speaker(320+i))
}
function pointForFriend(i){
 const actor=world.walkers.find(o=>o.friend&&o.i===i)
 return friendPoint(c,i,actor,visits)
}
function updateGoal(){
 const storyMode=c.followGoal==='story'
 const i=storyMode?story.chapterFriend(c):c.followGoal-320
 if(i!=null){
  const next=pointForFriend(i)
  if(!next)return setRoute()
  if(navigation?.friend!==i||navigation.name!==next.name||navigation.tip!==next.tip||
   Math.hypot(navigation.x-next.x,navigation.z-next.z)>.47)navigation=next
  return
 }
 const place=story.chapterPlace(c)
 if(place==='home'&&world.home)return setRoute()
 if(navigation?.id===place)return
 const dest=addresses(c).find(r=>r[0]===place)
 if(!dest)return setRoute()
 const [id,name,x,z]=dest
 navigation={id,name,x,z}
}
function followGoal(goal){
 if(c.outing)return toast('Önce birlikte yürüyüşünü tamamla.')
 setRoute()
 c.followGoal=goal
 close();updateGoal();setHUD();save()
}
function setRoute(point=null,persist=false){
 delete c.followGoal
 navigation=point
 if(persist)c.waypoint=point.id
 else delete c.waypoint
}
function markPlace(id){
 if(/^address\d+$/.test(id)){
  const home=porch(+id.slice(7))
  if(home)return setRoute(home,true)
 }
 const p=addresses(c).find(r=>r[0]===id)
 if(!p)return setRoute()
 const [,name,x,z]=p
 setRoute({id,name,x,z,homeCat:id==='cat'&&!!world.catSpot?.open()},true)
}
function useHomeDoor(place){
 if(!world.homeDoor)return go(place)
 release();clearToast()
 const a=world.recovery=openHome(world)
 pane.classList.add('openingDoor')
 perform('door',a.duration,null,()=>go(place))
}
function go(place){
 Object.assign(c,sim.homeArrival(c,place))
 if(place==='home'){if(!c.followGoal)setRoute();c.outing=null}
 save();enterWorld(false,true)
}
function map(){
 if(world.grounds)return visitArena('guide')
 const s=nextSession(c)
 release();clearToast();modal='map'
 overlay.hidden=false;overlay.className='atlas';overlay.style.backgroundImage=''
 townMap(overlay,world,c,plans[c.outing?.k]||navigation||(s&&s.open<=c.date?teamRoute(c,nextBlock(c,s)):null),!!navigation&&!c.outing)
}
function mailView(body,near=false){
 if(!near)world.conversation?.end()
 release();modal='friend';overlay.hidden=false
 overlay.className='handset'+(near?' atTable':'')
 overlay.style.backgroundImage=''
 overlay.innerHTML=body
}
let activeFriend=null
function friend(i,page='talk'){
 if(!contacts[i])return
 const near=beside(i)
 if(near&&!c.encounters?.[320+i]?.here){meetPerson(c,320+i,true);save()}
 if(world.conversation?.i!==i)world.conversation?.end()
 if(c.mail?.[i]?.unread){c.mail[i].unread=false;save()}
 mailView(talk(c,i,near,page,near&&exchange(world.speaker(320+i))),near)
 activeFriend=i
 if(near){
  if(!world.conversation)world.conversation=conversation(world,i,overlay)
  else if(['talk','decision','response','daily'].includes(page))world.conversation.reply()
 }
}
const book={tab:'all',query:'',top:0}
function openBook(tab,back=false){
 if(state!=='life'||!world)return
 world.conversation?.end()
 if(!back){
  if(!tab){book.query='';book.tab='all'}
  else book.tab=tab
  book.top=0
 }
 release();clearToast()
 modal='directory';overlay.hidden=false;overlay.className='handset'
 overlay.style.backgroundImage=''
 overlay.innerHTML=addressBook(c,book.tab,book.query)
 $('#personQuery').value=book.query
 $('#personList').scrollTop=book.top
}
let speakerId=null
function speakWith(id,page,near=false){
 if(state!=='life'||!world||!byId.has(id))return
 const key='resident:'+id
 const continuing=world.conversation?.i===key
 const actor=near&&!continuing?world.speaker(id):null
 if(near&&!actor&&!continuing)return toast('Biraz daha yaklaş.')
 if(modal==='directory')book.top=$('#personList').scrollTop
 if(!near||!continuing)world.conversation?.end()
 if(!meetPerson(c,id,near))return
 if(near&&!page&&!newsFor(c,id))page='hello'
 const thread=conversationPage(c,id,page,actor)
 if(thread.duo?.met&&page==='hello'){
  const peer=exchange(world.speaker(thread.duo.id))
  thread.together=peer?.met&&peer.id===id
 }
 speakerId=id
 const found=!!residentLocation(world,id)
 release();clearToast()
 modal='resident';overlay.hidden=false
 overlay.className='handset'+(near?' atTable':'')
 overlay.style.backgroundImage=''
 overlay.innerHTML=lifeStory(id,thread,near,found&&!c.outing&&!world.home,near?'':agendaCard(c,world,id))
 if(near){
  if(world.conversation)world.conversation.reply()
  else world.conversation=conversation(world,key,overlay,actor)
 }
 save()
}
function approach(id){
 if(modal||finishPose)return
 const who=world.speaker(id)
 if(world.grounds)return who?show('fanTalk',groundUI.groundChat(c,who)):toast('Biraz daha yaklaş.')
 if(who?.friend&&story.chapterFriend(c)===who.i)return friend(who.i)
 if(who)return speakWith(who.q.identity?.seed??who.id,undefined,true)
 if(id==null)openBook()
 else toast('Biraz daha yaklaş.')
}
function phone(){
 if(world.grounds)return visitArena('guide')
 world.conversation?.end()
 release();clearToast()
 modal='phone';overlay.hidden=false;overlay.className='handset'
 overlay.style.backgroundImage=''
 overlay.innerHTML=ui.phone(c)
}
function chapter(){
 const i=story.chapterFriend(c)
 show('story',objectiveBook(c,i==null?null:pointForFriend(i),beside(i))+ui.back('phone'))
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
 const list=[...overlay.querySelectorAll('button[data-act],#potName,#personQuery')].filter(b=>!b.disabled&&!b.closest('[hidden]'))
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
function visitArena(id){
 const g=world.grounds
 if(id==='stadium'||id==='railReturn')return show('express',groundUI.platformPanel(c))
 if(!g)return
 switch(id){
  case 'tickets':return show(id,groundUI.ticketDesk(c))
  case 'supportShop':return show(id,groundUI.supporterShop(c))
  case 'teamDoor':return show(id,groundUI.teamPanel(c))
  case 'gateA':case 'gateB':return show('turnstile',groundUI.gatePanel(c,id))
 }
 if(!id&&world.speaker())return approach()
 return show('guide',groundUI.groundsGuide(c))
}
function arenaAction(cmd,arg){
 if(state!=='life')return
 const g=world.grounds,s=world.spot()
 if(cmd==='train'){
  if(modal!=='express'||s?.id!==(g?'railReturn':'stadium'))return
  const problem=stadiumTrain(c,sim.advance)
  if(problem)return toast(problem)
  setRoute()
  if(g)markPlace('teamBus')
  close();save();enterWorld()
  return
 }
 if(!g)return
 if(modal==='tour'){
  if(cmd==='nextView'){
   const t=g.tour
   t.view=(t.view+(arg==='back'?3:1))%4;t.elapsed=0
   overlay.innerHTML=groundUI.tourControls(t)
  }
  return
 }
 if(cmd==='guide')return visitArena('guide')
 if(cmd==='route'){
  if(!world.hot.some(o=>o.id===arg))return
  if(modal==='fanTalk'&&s?.id===arg)return visitArena(arg)
  g.destination=arg
  close();setHUD();return
 }
 if(cmd==='past'||cmd==='plan'){
  if(modal!=='fanTalk')return
  const o=world.speaker(+arg)
  if(o)show('fanTalk',groundUI.groundChat(c,o,cmd==='past'?1:2))
  return
 }
 if(modal==='tickets'&&s?.id==='tickets'){
  if(cmd==='desk'||cmd==='choose')return show('tickets',groundUI.ticketDesk(c,cmd==='choose'))
  if(cmd!=='invite'&&cmd!=='tourPass')return
  const before=c.cash
  const msg=issueTicket(c,cmd==='tourPass'?'tour':+arg)
  if(c.cash!==before){
   g.destination='gateA'
   save();setHUD();sound('paper')
   visitArena('tickets')
  }
  return toast(msg)
 }
 if(cmd==='wear'&&modal==='supportShop'&&s?.id==='supportShop'){
  const note=wear(c,'support',{name:'Azure Arena',arena:true})
  save();close();world.update(.016,{},clock);setHUD()
  sound('cloth');return toast(note)
 }
 if(cmd==='visit'&&modal==='turnstile'&&tourPass(c)&&['gateA','gateB'].includes(s?.id)){
  release();clearToast();pane.hidden=true;modal='tour';overlay.className='drill'
  g.tourStart(s.id)
  overlay.innerHTML=groundUI.tourControls(g.tour)
  sound('turnstile')
 }
}
function arenaHUD(s,help){
 const who=world.speaker()
 renderChanged(help,'<kbd>WASD</kbd> Yürü　<kbd>E</kbd> Kullan　<kbd>N</kbd> Sohbet　<kbd>M</kbd> Stat')
 const prompt=$('#prompt')
 prompt.dataset.id=s?.id||''
 renderChanged(prompt,(s?btn('interact','<kbd>E</kbd>'+s.name):'')+
  (who?btn('greetResident:'+who.id,'<kbd>'+(s?'N':'E')+'</kbd>'+byId.get(who.id).name+' · Sohbet','sayHello'):''))
 renderChanged($('.mission'),groundUI.groundHeading(world))
}
function galleryPage(){
 const roll=getRoll(c)
 return show('gallery',title('Lumen · Atlas Meydanı','Kıyı Kartpostalları')+
  '<p>Port Azure’u kıyıdan, sokaktan ve tribünden anlatan baskılar. Ortadaki çerçeveyi Sofia’nın Orbit Books’taki sergisiyle paylaşıyoruz.</p>'+
  (roll.issued?btn('coast:series','Sergideki kareyi gör','primary'):'<p>Üç farklı konuyu fotoğraflayıp Orbit Books’a götür. Seçtiğin kapak burada da sergilensin.</p>'+btn('target:books','Orbit Books’a rota çiz','primary'))+
  btn('coast:photos','Albümüm · '+roll.photos.length+' kare','sub'))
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
function sandAction(command,choice){
 if(state!=='life'||!world)return
 const s=world.pastime
 if(s){
  if(s.type==='sandPhoto'&&!s.shot){
   if(command==='snap')return takePhoto(s,'snap')
   if(command==='film'||command==='pose'){
    s.control(command==='film'?'KeyF':'ArrowRight',true)
    updatePastime(0)
   }
   return
  }
  if(s.type!=='sandBall')return
  if(command==='leave'&&(s.paused||!s.game.hero))return endPastime()
  if(command==='camera')s.camera()
  if(command==='pause'||command==='resume')s.pause(command==='pause')
  return
 }
 if(command==='record'&&['sandScore','sandCard','sandRecord','sandRecap'].includes(modal)){
  const html=beachRecord(c,+choice)
  const fromScore=modal==='sandScore'||modal==='sandRecap'
  if(html)return show(fromScore?'sandRecap':'sandRecord',html,'sand:return')
  return
 }
 if(command==='return'){
  if(modal==='sandRecap')return show('sandScore',beachSummary(c,latestRound(c)))
  if(modal==='sandRecord')return show('sandCard',beachCard(c))
  return
 }
 if(command==='photo'&&modal==='sandScore'){
  const round=latestRound(c)
  if(!round||round.side<0||round.picture)return
  if(getRoll(c).photos.length>=rollLimit)return toast('Albüm dolu. Bir kareyi çıkararak yer açabilirsin.')
  const group=beachPhoto(world,view,round)
  if(!group)return toast('Takım dağıldı. Fotoğrafı bir sonraki maçta çekelim.')
  return startPastime('sandPhoto',group)
 }
 if(command==='again'){
  if(!askAgain(c,+choice))return toast('Rövanş için uygun bir gün bulamadık.')
  save()
  if(modal==='sandScore')return show('sandScore',beachSummary(c,latestRound(c)))
  return show('sandCard',beachCard(c))
 }
 if(command==='board')return show('sandCard',beachCard(c))
 const accept=command==='accept',side=+choice
 if(accept?modal!=='sandRisk':command!=='start'||modal!=='sandCard')return
 if(![-1,0,1].includes(side))return
 const e=beachPlan(c),wait=waitMinutes(c,e),cost=wait+gameMinutes
 if(e.repeat&&side>=0&&side!==e.repeat.side)return
 const issue=beachError(c,e)
 if(issue)return toast(issue)
 if(!accept&&restConflict(c,cost)){
  const warn=ui.restWarning(c,cost).replace('data-act="restAnyway"','data-act="sand:accept:'+side+'"')
  return show('sandRisk',warn,'sand:board')
 }
 transition(()=>{
  close()
  if(wait>0){
   sim.advance(c,wait)
   world.update(.01,{},clock)
   save()
  }
  const busy=world.beachBall.assemble(e,wait>0)
  if(busy){setHUD();return toast(busy)}
  if(side>=0)for(const id of e.ids)meetPerson(c,id,true)
  save()
  startPastime('sandBall',beachGame(world,e,side,opts.layout,legends))
 })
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
 if(result?.beachRound)return show('sandScore',beachSummary(c,result.beachRound))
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
  if(k==='speed'&&!s.dialog&&s.toss==null)s.rate=s.rate===1?3:1
  if(k==='toss')s.feed()
  if(k==='talk')s.talk()
  if(k==='reply'&&s.answer(guest))save()
  if(k==='return'&&s.dialog)s.dialog=false
  return updatePastime(0)
 }
 if(world.spot()?.id!=='ferry')return
 const away=i=>i>=0&&world.walkers.some(o=>o.friend&&o.i===i&&o.aboard)
 if(k==='seat'){
  close();clearToast()
  modal='tickets';overlay.hidden=false;overlay.className='ticketOffice'
  overlay.innerHTML=tickets(c,guest,away)
  return overlay.querySelector('.onboard')?.focus({preventScroll:true})
 }
 if(k!=='board'&&k!=='accept')return
 if(away(guest))return toast('Arkadaşın şu an yolda. Tek başına binebilir veya başka birini davet edebilirsin.')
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
  if(s.type==='sandPhoto')s.round.picture=roll.next
  const photo=keepShot(c,s.shot,s.shot.date,save)
  if(!photo){
   if(s.type==='sandPhoto')delete s.round.picture
   return
  }
  if(s.type==='sandPhoto'){
   endPastime(true)
   return toast('Plaj maçı fotoğrafı albümde.')
  }
  if(sailing||s.mount){
   s.shot=null
   if(s.mount){s.mount(overlay);s.render(overlay)}
   else cruiseInfo(overlay,s)
   return toast(s.type==='break'&&s.photo?'Fotoğraf albümde. Lucia da bir baskıyı tezgâhına astı.':'Fotoğraf albüme eklendi.')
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
  if(k==='exhibit'&&(!near.books||!near.open))return toast('Orbit Books tezgâhına 08.00 – 22.00 arasında uğra.')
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
 if(s.shot||s.type==='sandBall'&&s.paused)return
 // The ship follows an analytic path. Avoid advancing all town rigs
 // three or four times per presented frame on a slower GPU.
 const interval=s.type==='voyage'&&!s.boarding?.074:.045
 const frames=Math.max(1,Math.ceil(dt/interval))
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
   return toast('Aster İskelesi · Kıyı turu tamamlandı.')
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
 if(c.hand!=null)return toast('Mochi için önce elini boşalt.')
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
  if(farmOnly(c)){
   newShift(c)
   placeAtWork()
   shiftAction('book')
   return
  }
  const msg=sim.rest(c,'sleep',minutes)
  if(c.guest<0&&world.walkers.length)enterWorld()
  return time(c.date)+' · '+msg
 })
}
function gift(i,confirmed=false){
 if(!beside(i))return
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
 show('shopping',title(id==='supermarket'?'Süpermarket':'Altis AVM · '+(levelAt(c)+1)+'. kat',shop.name)+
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
 show('farmStand',title('Solis Çiftliği · 06.00–20.00','Aile tezgâhı')+
  '<p>Lucia Solis · Tarladan mutfağına. Bakiyen '+cash(c.cash)+'</p>'+
  box('coast:farm','Çiftlik defteri','Lucia’nın limonatası · Aile işleri')+
  farmStock.map(key=>box('farmBuy:'+key,shore.goods[key].name+' · '+cash(shore.goods[key].price),
   'Mutfak çantasında '+shore.count(c,key)+' / '+shore.bagLimit)).join(''))
}
function placeAtWork(){
 world.yaw=c.yaw;world.ready=false;world.jump=world.pace=0
 world.player.root.rotation.y=PI-c.yaw
 world.update(.001,{},clock)
}
function shiftAction(k,arg){
 if(!farmOnly(c)||state!=='life'||world?.pastime||finishPose)return
 if(k==='book')return show('shift',shiftBoard(c,+arg||0))
 if(k==='record')return show('shift',decisionLetter(c))
 if(k==='album'||k==='discard')return show('shift',shiftAlbum(c,+arg,k==='discard'))
 if(k==='erase'&&modal==='shift'){
  const msg=removeShot(c,+arg)
  if(msg){save();toast(msg)}
  return shiftAction('album',0)
 }
 if(k==='rest')return show('shift',restCard(c))
 if(modal!=='shift')return
 if(k==='tomorrow'){
  const bed=world.country.room
  close()
  Object.assign(c,{x:bed.x,z:bed.z,yaw:PI/2})
  placeAtWork()
  return putToBed(bed,shiftStart(c)-c.date,false)
 }
 const spot=k==='go'&&arriveForWork(world,arg)
 if(!spot)return
 close();placeAtWork();save();setHUD()
 startPastime('farm',farmActivity(world,view,spot))
}
function interaction(acceptRisk=false){
 if(world.pose==='sit'||finishPose||modal)return
 const s=world.spot()
 if(world.grounds||s?.id==='stadium')return visitArena(s?.id)
 if(farmOnly(c)){
  if(s?.id==='farmBed')return shiftAction('rest')
  if(!s||!Object.hasOwn(chores,s.id))return shiftAction('book',s?.id.split(':')[1])
  const problem=workIssue(c,s.id)
  return problem?toast(problem):startPastime('farm',farmActivity(world,view,s))
 }
 if(!s&&world.speaker())return approach()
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
 if(id.startsWith('vehicle:'))return show('vehicle',vehicleCard(world,+id.slice(8)))
 if(id.startsWith('line:'))return show('line',lineBoard(world.streets.line,+id.slice(5)))
 if(id.startsWith('family:'))return meetFamily()
 if(id.startsWith('friend:'))return friend(+id.split(':')[1])
 if(id.startsWith('item:'))id=catalog[c.home[+id.split(':')[1]][0]][4]
 switch(id){
  case 'tower':return show(id,liftDesk(c))
  case 'police':return show(id,trafficDesk(c))
  case 'hospital':case 'emergency':return show(id,healthDesk(c,id==='emergency',world.streets.medical?.report()))
  case 'farmStand':return farmStand()
  case 'teamBreak':{
   if(squadPhotoOpen(c)&&!acceptRisk){
    const problem=teamHours(c)
    if(problem)return toast(problem)
    if(!c.farm.case)return startPastime('break',breakView(world,view,true))
    return show('teamCorner',title('Yedek kulübesi','Takım bir arada')+
     box('farm:portrait','Takım fotoğrafı','Birlikte poz verin. Bir baskı da Solis ailesine.')+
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
   return show('mallGuide',title('Altis AVM',lift?'Asansör':'Kat rehberi')+'<p>'+info+'</p>'+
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
  case 'beachBall':return sandAction('board')
  case 'ferry':return sail()
  case 'rod':case 'fishmonger':return shorePage('bait')
  case 'grocer':case 'supper':case 'plant':return shorePage(id)
  case 'spring':{
   if(c.hand!=null)return toast('Önce elini boşalt.')
   if(sim.before(c)<2)return toast('Maç vakti geldi.')
   return perform('drink',1.52,0,()=>{
    sim.advance(c,2);sim.update(c,{water:28})
    return (s.springName??(c.x>118?'Olive Çeşmesi':c.z< -68?'Avlu çeşmesi':'Atlas Çeşmesi'))+' · Su +28'
   })
  }
  case 'cat':return pet(s)
  case 'enter':return useHomeDoor('home')
  case 'exit':return useHomeDoor('street')
  case 'cafe':return cafe()
  case 'food':return quickFood()
  case 'store':return show('store',ui.shop(s.product))
  case 'pitch':return show('pitch',ui.fieldMenu(c))
  case 'teamRoom':return show(id,ui.teamRoom(c))
  case 'reception':case 'physio':case 'kitman':return show(id,ui.staffDesk(c,id))
  case 'drill':case 'slalom':case 'rondo':case 'freeKick':return practice(id)
  case 'teamBus':quick=false;profile=c;return lineup()
  case 'gallery':return galleryPage()
  case 'locker':case 'parkseat':case 'bench':case 'gardenBench':case 'roadBench':case 'swing':
   if(!sim.before(c))return toast('Maç vakti.')
   if(!acceptRisk&&restConflict(c,35))return show('restWarning',ui.restWarning(c,35))
   seatAt(s)
   return perform('sit',3.7,null,()=>{
    sim.advance(c,35);sim.update(c,{mood:7,energy:14})
    return (s.restPlace??(id==='bench'?'Sahil':id==='gardenBench'?'Cypress':id==='roadBench'?'Yol':id==='swing'?'Bahçe':id==='locker'?'Pulse':'Park'))+' molası · Enerji +14 · Moral +7'
   })
  case 'rest':id='rest';break
  case 'stretch':case 'lift':case 'bike':case 'study':case 'touch':return training(id,s)
  case 'trophy':return show('record',title('Başarılar','Kupalarım')+'<p>'+c.trophies+' şampiyonluk · '+c.goals+' gol · '+c.assists+' asist</p>'+ui.back())
  case 'light':c.lamps=!c.lamps;save();return enterWorld()
 }
 const duration={rest:3.63,watch:4.18,games:4.31,brew:1.52}[id]
 if(duration||id==='sleep'){
  const minutes=sim.restDuration(c,id)
  if(!minutes||sim.before(c)<minutes)return toast('Maç saati yaklaştı. Kulüpteki takım otobüsüne git.')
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
function startBrief(mode){
 if(state!=='life'||!world?.court||c.driving||c.riding||c.swim)return
 if(c.hand!=null)return toast('Önce elindekini bırak.')
 if(mode==='team'&&!gathering(c))return show('trainingPlan',ui.trainingPlan(c))
 if(c.outing)return toast('Önce yürüyüşünü tamamla.')
 close();clearToast();pane.hidden=true;modal='briefing'
 overlay.hidden=false;overlay.className='lockerFilm'
 new LockerFilm(world,mode,overlay)
}
function endBrief(cancel=false){
 const cut=world.briefing
 if(!cut)return
 const {mode,approach}=cut.plan
 cut.end()
 close();pane.hidden=false
 if(!cancel){
  const note=wear(c,cut.next)
  if(mode==='match')c.approach=approach
  if(mode==='team'){
   Object.assign(c,meeting)
   world.pace=0;world.travelAngle=null
   setRoute()
  }else if(mode==='change')toast(note)
  save()
 }
 world.update(.001,{},clock)
 setHUD()
 if(cancel)return mode==='match'?lineup():undefined
 if(mode==='match')return startmatch()
 if(mode==='team')return practice(nextBlock(c),true)
}
function practice(kind,team=false){
 if(!onPitch(c.x,c.z)||c.place!=='street')return
 const error=sim.trainingError(c,kind,'club',team)
 if(error)return toast(error)
 if(team&&checkIn(c))save()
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
  kind==='freeKick'?'<kbd>←</kbd> <kbd>→</kbd> Yön　<kbd>F</kbd> Vuruş türü　<kbd>'+legends.shoot+'</kbd> Şut için basılı tutup bırak':
  'A / D ile nişan al. F ile vuruş seç. Boşluğu basılı tutup bırak.'+(team?' Pas gelirken de vurabilirsin.':'')
 const partner=pending(c,kind)
 const mode=team?'Takım idmanı':'Bireysel çalışma'
 const promise=partner?'<span id="partnerGoal" class="partnerGoal">'+partner.name.split(' ')[0]+' · '+progressText(kind,world.court.game)+'</span>':''
 const gauge=run?'<div class="runPace"><i></i><b></b></div>':'<div class="meter"><i></i></div>'
 overlay.innerHTML=btn('close',icon('close'),'glass pause','Çık')+
  '<div class="training glass"><div class="cap">'+mode+' · '+blocks[kind].name+promise+'</div><strong id="tries"></strong>'+gauge+'<small>'+hint+'</small>'+ui.riskBadge(c)+'</div>'+
  '<div id="matchInfo"></div>'+(run?'<div class="shoot pace"><button data-key="Space">Hızlan</button></div>':
  '<div class="shoot">'+(race||pass?'':'<button class="shotStyle" data-key="KeyF" aria-label="Vuruş türünü değiştir">'+world.court.game.label+'</button>')+
  '<button data-key="ArrowLeft">←</button><button data-key="ArrowRight">→</button><button data-key="Space">'+(race?'Top sür':pass?'Pas':'Şut')+'</button></div>')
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
 const event=p.update(dt,practiceTurn(keys,g.freeKick?opts.layout:0),keys.Space||keys.KeyW||keys.ArrowUp)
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
 const counted=kind==='drill'&&!sim.trainingError(c,kind,'club',team)&&!strain(c).incident
 const result=sim.completeTraining(c,kind,'club',score,team)
 const storyResult=counted&&story.challenge(c,score)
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
 if(s.lounge){
  world.lounge={...s.lounge,elapsed:0,heading:world.player.root.rotation.y}
  world.pace=world.jump=0
  return
 }
 c.x=spaceBeside(world,s);c.z=s.z;world.player.root.rotation.y=0
 world.onSwing=s.id==='swing'
 world.yaw=world.onSwing?-.24:Math.PI
}
function perform(pose,duration,item,complete){
 if(finishPose)return
 world.ate=item;world.pose=pose;poseTime=duration;finishPose=complete
 setHUD()
}
function finishAction(){
 const door=world.recovery?.id==='door'
 if(world.lounge){
  world.player.root.rotation.y=world.lounge.heading
  world.lounge=null
  world.ready=false
 }else if(world.pose==='sit'&&!world.recovery)c.z+=world.onSwing?1.033:.77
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
 if(door&&done){poseTime=0;sound('doorClose');return done()}
 if(done){const message=done();save();if(message)toast(message);setHUD()}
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
let call
function displayCall(step){
 call.step=step
 const sheet=overlay.querySelector('.silasSheet')
 sheet.firstElementChild.innerHTML=callText(c,call.offer,step)
 sheet.scrollTop=0
 call.film.speak()
 if(step==='accept'||step==='refuse')sheet.querySelector('button').focus({preventScroll:true})
}
function beforeFixture(){
 if(quick)return true
 if(retired(c)||c.offers)return false
 const offer=offerFor(c)
 if(!offer)return true
 // Store the career seed and the fixture before showing the call.
 if(!save())return false
 close();clearToast()
 pane.hidden=true;modal='deal'
 overlay.hidden=false;overlay.className='silas';overlay.innerHTML=callFrame()
 call={offer,film:silasCall(renderer),frame:overlay.querySelector('.silasPicture')}
 displayCall('call')
 return false
}
function stopCall(){
 call.film.close()
 call=null;pane.hidden=false
 close()
}
function showLastPage(){
 if(!closedCareer(c))return
 renderHome()
 modal='lastPage';overlay.className='lastPage';overlay.hidden=false
 overlay.innerHTML=lastPage(c)
}
function answerCall(key){
 if(!call)return
 const {step}=call
 const complete=step==='signed'||step==='refused'
 if(key==='back'){
  if(step==='accept'||step==='refuse')return displayCall('terms')
  key=complete?'continue':'later'
 }
 if(complete){
  if(key!=='continue')return
  stopCall();return lineup()
 }
 if(key==='later'){
  stopCall();setHUD()
  return toast('Kararı erteledin. Maç hazırlığında aynı teklif seni bekliyor.')
 }
 if(key==='terms'||key==='story'||step==='terms'&&['accept','refuse'].includes(key))return displayCall(key)
 if(key!=='confirm'||!['accept','refuse'].includes(step))return
 // Preserve the live world references. Commit a staged decision before
 // exposing its outcome. A full storage quota leaves the prompt open.
 const staged={...c,envelope:structuredClone(c.envelope),news:c.news.slice()}
 const entry=decideDeal(staged,step)
 if(!entry)return
 sim.record(staged,entry.outcome==='signed'?'Silas Voss · Anlaşma bu maç için geçerli.':
  entry.outcome==='refused'?'Silas Voss’un teklifini geri çevirdin.':'Stadyum çıkışı · Son sayfa')
 if(!write('career',staged))return
 c.envelope=staged.envelope;c.news=staged.news
 if(closedCareer(c)){
  stopCall()
  return showLastPage()
 }
 displayCall(entry.outcome)
}
function lineup(live=false){
 if(!live&&!quick&&!world?.court)return
 if(!live&&!beforeFixture())return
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
let caption,lastCaption=0
const captionBox=$('#matchTalk')
function showComment(ms){
 const active=opts.captions&&state==='match'&&(!modal||modal==='result')&&!review
 const line=active&&commentator?.caption
 if(line&&line!==caption){
  caption=line;lastCaption=ms
  captionBox.querySelector('b').textContent=line.analysis?'Nate':'Ian'
  captionBox.querySelector('span').textContent=line.short||broadcastText[line.id]
  captionBox.classList.toggle('analyst',line.analysis)
 }
 const elapsed=(ms-lastCaption)*.001
 const visible=line&&elapsed>=line.delay&&elapsed<line.delay+Math.max(1.13,line.until-line.from+.14)
 if(captionBox.hidden===!!visible)captionBox.hidden=!visible
}
let departure=0
function coachArrival(){
 const trip=c.civic.teamTrip
 const snapshot={...structuredClone(c),place:'arena',x:0,z:-19.184,yaw:0,date:Math.max(c.date,c.next-58),
  outing:null,riding:false,driving:false,swim:null,hand:null,outfit:'kit'}
 transition(async()=>{
  setup(opts.quality)
  world=await World.town(snapshot,arrivalStep,true)
  world.grounds.welcomeCoach()
  await prepareTown(arrivalStep)
  departure=0
  $('#sequence strong').textContent=venueName(c)+' · '+clubs[c.club][0]
  trip.venue=venueName(c)
 },true,snapshot)
}
function coachStep(dt){
 const g=world.grounds
 departure+=dt
 if(!g){
  if(world.court.depart(departure))coachArrival()
  return
 }
 if(!g.noQueue&&departure>=2.8&&departure-dt<2.8)sound('turnstile')
 if(departure>=7.04&&departure-dt<7.04)sound('doorOpen')
 const guest=matchGuest(c)
 const invited=guest&&g.crowd.schedule.some(t=>t.invited)
 const info=$('#sequence strong')
 if(info)info.textContent=departure<(g.noQueue?4.87:2.71)?venueName(c)+' · '+clubs[c.club][0]:
  departure<4.87?invited?byId.get(guest.id).name+' · '+gateLabel(guest):'A1 · Batı tribünü':
  departure<7.487?byId.get(817).name+' · Takım otobüsü':'Takım girişi · '+clubs[c.club][0]
 if(g.arrive(departure,dt))startmatch(true)
}
function startmatch(arrived=false){
 if(!quick&&(arrived?modal!=='departure':state!=='life'||!world?.court))return
 if(!beforeFixture())return
 if(!quick&&!arrived){
  close();clearToast();modal='departure';departure=0
  pane.hidden=true;overlay.hidden=false;overlay.className='drill'
  overlay.innerHTML='<div id="sequence"><strong>'+byId.get(817).name+' · '+(sim.away(c)?clubs[sim.opponent(c)][5]+' deplasmanı':'Azure Arena')+'</strong>'+btn('arrive','Geç <kbd>Boşluk</kbd>','glass')+'</div>'
  world.court.depart(0)
  return
 }
 pane.hidden=false
 const ready=loadStands(matchClips)
 if(!quick){
  const trip=c.civic?.teamTrip
  if(trip){trip.venue=venueName(c);trip.kickoff=c.next}
  sim.skip(c);save()
 }
 transition(()=>{
  world=null;change('match')
  setup(opts.quality);match=new Match(profile,gameEvent,opts.seconds,quick)
  match.passSeconds=opts.passSeconds
  setCamera(match,opts.matchCamera)
  commentator=new Commentator(match,comment,Date.now()%3593)
  commentator.levels(opts)
  field=new Field(match);pane.innerHTML=ui.matchHUD(match);updateScore()
  music('match')
  if((match.start===0||match.invited||match.guest)&&opts.ceremony!==false){
   field.greetingOnly=match.start>0
   field.intro=field.greetingOnly?familyCut:0
   ceremony(field,0)
   sequence(entranceTitle(field.greetingOnly))
  }
  const currentMatch=match
  ready?.then(()=>{
   if(state!=='match'||match!==currentMatch||modal||!match.awaiting)return
   if(field.intro==null)sound('whistle')
  })
 })
}
function entranceTitle(stands){
 if(!stands)return match.isAway?clubs[match.foe][5]+' · Deplasman':'Azure Arena'
 if(!match.guest)return 'Solis ailesi · Kale arkası'
 return byId.get(match.guest.id).name+(match.invited?' ve Solis ailesi':'')+' · '+gateLabel(match.guest)
}
function sequence(label){
 release()
 $('#sequence strong').textContent=label
 $('#fixtureBar').hidden=field.intro==null||!!field.familyView
 $('#sequence').hidden=false
}
function beginInspection(){
 stopComment();commentator.skip()
 clearToast();drag=null
 sequence('VAR')
 $('#sequence').classList.add('checking')
 field.judge.begin($('#varPanel'))
}
function finishInspection(){
 field.judge.finish()
 $('#sequence').classList.remove('checking')
 $('#sequence').hidden=true
 release()
 resolveReview(match)
 field.move(0,true)
 updateScore()
}
function skipFilm(natural=false){
 if(state!=='match'||modal)return
 if(match.review)return finishInspection()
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
 if(type==='halftime'){
  release()
  field.replay.archive();field.replay.clear()
  stopComment();commentator.skip()
  sound('whistle')
  return
 }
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
let matchNeedsSave=false
function endMatch(data){
 field?.pov?.leave()
 clearToast()
 const captured=!quick&&story.gamePhoto(c,data)&&state==='match'&&photograph(field,view,c.storyTeam)
 if(captured)c.storyFrame=captured
 const r=quick?{...data,foe:sim.opponent(profile)}:sim.settle(c,data)
 if(!quick&&!farmOnly(c)&&state==='match'&&match.invited)r.visitors=rememberVisit(c,r)
 matchNeedsSave=!quick&&!save()
 if(matchNeedsSave&&captured){
  delete c.storyFrame
  matchNeedsSave=!save()
  if(!matchNeedsSave)toast('Kayıt alanı sınırlı. Maçı kaydettim, duvar için sonuç baskısı hazır.')
 }
 const clips=state==='match'&&!data.forfeit?field.replay.clips:[]
 show('result',ui.results(profile,r,quick,clips,matchNeedsSave),null,'locker')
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
 $('#keys').hidden=$('#player').hidden=m.celebrate>0
 g.canvas.hidden=m.celebrate>0||!!m.dead?.turn
 $('#goalBanner').hidden=m.celebrate<=0
 const phase=m.dead?.turn?'freeKick':m.receiver===m.me?'receive':(m.owner||m.last)?.side?'defend':m.owner===m.me?'attack':'off'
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
 banner.hidden=!m.awaiting&&!m.dead&&!m.foul&&!m.interval
 if(m.interval)banner.textContent='Devre arası · '+(m.isAway?r.score.slice().reverse():r.score).join(' – ')+'　·　İkinci yarı başlıyor'
 if(m.awaiting)banner.textContent=!m.exhibition&&pendingDeal(m.c)?'2′ · '+clubs[m.foe][0]+' öne geçti. Santra senin takımında.':m.cam===2?'Kafa kamerası · Bakmak için sürükle':'Hareket et veya pas ver · Güç için basılı tut'
 if(m.foul){
  $('#toast').className=''
  banner.textContent='Faul · Geç müdahale'
 }else if(m.dead){
  $('#toast').className=''
  const pass=legends.pass+' · Pas',shot=legends.shoot+' · Şut'
  const key=m.restart==='throw'?legends.pass+' · Taç at':m.restart==='corner'?legends.loft+' · Orta   '+pass:
   m.dead.turn?'← / → · Yön   '+shot+'   '+pass:
   m.restart==='penalty'?legends.move+' · Köşe seç   '+shot:m.restart==='offside'?pass:shot+'   '+pass
  const text=restarts[m.restart]+' · '+(m.owner===m.me?key:m.owner.side?'Rakip kullanıyor':pass+' iste')
  if(banner.textContent!==text)banner.textContent=text
 }
 const home=m.isAway?1:0
 const added=m.stoppage.added
 const board=added?'<em>+'+added+'</em>':''
 const txt='<div class="scoreboard"><span>'+clubs[home?m.foe:profile.club][1]+'</span><b>'+r.score[home]+' – '+r.score[1-home]+'</b><span>'+clubs[home?profile.club:m.foe][1]+'</span><small>'+clockText(played(m))+'</small>'+board+'</div>'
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
 else commentator?.skip()
 show('pause',title('Striker 27','Duraklatıldı')+btn('close','Devam Et','primary')+(state==='match'?btn('tactics','Taktikler','sub')+ui.shotButton(match.result,'sub'):'')+btn('controls','Kontroller','sub')+btn('options','Ayarlar','sub')+
 (state==='match'&&!quick?btn('abandon','Maçtan Çekil','sub'):btn('home','Ana Menü','sub')))
}
function dismiss(){
 if(modal==='deal')return answerCall('back')
 if(modal==='lastPage')return renderHome()
 if(modal==='onLine'){
  const choice=world.trip
  const note=choice.leave()
  delete world.trip
  close();pane.hidden=false
  world.update(.001,{},clock);setHUD();save();return toast(note)
 }
 if(modal==='parking'){
  close();delete world.lifting;pane.hidden=false;world.ready=false
  world.update(.001,{},clock);setHUD();sound('latch');return toast(c.car.store?'PA 27 SK · Vine B3':'Aracın giriş katında hazır.')
 }
 if(modal==='tour'){
  world.grounds.tourEnd();pane.hidden=false;close();setHUD();return
 }
 if(modal==='briefing')return endBrief(true)
 if(modal==='departure')return startmatch(true)
 if(modal==='blue'||modal==='blueRisk')delete world.eveningPlan
 if(modal==='pastime'&&(world.pastime.mount||['voyage','gift'].includes(world.pastime.type))&&world.pastime.shot)return takePhoto(world.pastime,'retake')
 if(modal==='sandRecord'||modal==='sandRecap')return sandAction('return')
 if(modal==='pastime'&&world.pastime.type==='sandBall')return world.pastime.pause()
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
 return {climate:{season:+$('#season').value,sky:+$('#sky').value},umbrella:+$('#umbrella').value}
}
overlay.addEventListener('input',e=>{
 if(modal==='weather')$('#outlook').innerHTML=ui.outlook({...c,...weatherPreferences()})
 if(e.target.id==='wakeUp'&&modal==='alarm')refreshAlarm(overlay,c)
 if(e.target.id==='personQuery'&&modal==='directory'){
  book.query=e.target.value
  $('#personList').innerHTML=contactList(c,book.tab,book.query)
  $('#personList').scrollTop=0
 }
 if(e.target.id==='potName'&&world?.pastime?.type==='wheel')world.pastime.signature(e.target.value)
 if(e.target.matches('.volume input'))e.target.nextElementSibling.value='%'+e.target.value
})
function action(key){
 if(!key||busy||halted||stale)return
 if(modal==='deal')return key.startsWith('deal:')&&answerCall(key.slice(5))
 if(modal==='lastPage')return key==='home'&&renderHome()
 if(modal==='briefing'){
  if(key==='skipBrief'||key==='cancelBrief')return endBrief(key==='cancelBrief')
  if(key.startsWith('planBrief:'))world.briefing.choose(+key.slice(10))
  return
 }
 if(modal==='onLine'){
  if(key==='tripSpeed')world.trip.speed=world.trip.speed===1?8:1
  else if(key==='tripView')world.trip.window=!world.trip.window
  else if(key==='close')dismiss()
  return
 }
 if(modal==='departure')return key==='arrive'&&startmatch(true)
 if(modal==='tour'&&key!=='close'&&!key.startsWith('arena:'))return
 if(state==='life'&&!modal&&world?.auto?.busy)return
 const [id,n,o]=key.split(':'),i=+n
 if(state==='life'&&farmOnly(c)&&modal!=='result'){
  if(id==='shift')return shiftAction(n,o)
  if(['phone','weather','map'].includes(id))return shiftAction('book')
  const photo=id==='coast'&&world.pastime?.shot&&['saveShot','retake'].includes(n)
  if(!photo&&!['pause','close','interact','farm','options','saveopts','home','controls','layout','full'].includes(id))return
 }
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
 if(id==='faceBall'&&state==='match'&&!modal&&!match.review&&field.intro==null&&!field.replay.playing)return faceBall(match)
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
  case 'arena':return arenaAction(n,o)
  case 'sand':return sandAction(n,o)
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
   return show('garage',title('PA 27 SK','Araç seç')+'<p>Yakıt, kilometre, hasar ve bagaj yeni araca aktarılır.</p>'+list+ui.back('vehicleMenu'))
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
   sim.record(c,'Noah · Bahşiş · −'+cash(i));close();save();setHUD()
   return toast('Noah · Teşekkür ederim, yolun açık olsun!')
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
  case 'tow':return show('tow',title('Yol yardımı','Araban nereye çekilsin?')+'<p>Bagajdaki eşyalar korunur. Onarım ve yakıt ayrı işlemlerdir.</p>'+box('recover','Apex Auto','Servise çek')+box('recover:pump','Bay 27','Benzinliğe çek')+ui.back('vehicleMenu'))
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
  case 'new':return c?show('confirm',title('Yeni kariyer','Baştan başla')+'<p>'+(epic?'Yeni futbolcun MetaHuman kariyerinin yerini alacak. Klasik kaydın korunur.':'Yeni futbolcun klasik kariyerinin yerini alacak. MetaHuman kaydın korunur.')+'</p>'+btn('create','Yeni futbolcu oluştur','primary')+btn('close','Vazgeç','sub')):create()
  case 'create':return create()
  case 'lastPage':return showLastPage()
  case 'resume':return closedCareer(c)?showLastPage():enterWorld()
  case 'home':return renderHome()
  case 'quick':
   quick=true
   // Copy the active pro into an exhibition fixture. The game's condition,
   // score and tactics belong to that fixture alone.
   profile=c&&!retired(c)?sim.makePlayer(c.name,c.role,c.club,c.num,c.skin,c.hair,c.appearance):sim.makePlayer()
   if(c&&!retired(c))profile.age=c.age
   profile.formation=opts.formation;profile.approach=opts.approach;return lineup()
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
  case 'controls':pausedFrom=modal==='pause';return show('controls',state==='life'&&farmOnly(c)?shiftControls():ui.controls(opts.layout,legends,state==='match'))
  case 'options':pausedFrom=modal==='pause';return show('options',ui.settings(opts,state==='menu',epic))
  case 'edition':if(state==='menu')location.href=epic?'index.html?classic':'index.html';return
  case 'saveopts':{
   const old=opts.quality
   Object.assign(opts,{quality:+$('#quality').value,adaptive:$('#adaptive').checked,seconds:+$('#seconds').value,music:+$('#music').value,rain:+$('#rainVolume').value,crowd:+$('#crowdVolume').value,sound:$('#sound').checked})
   opts.passSeconds=+$('#passSeconds').value
   const camera=+$('#matchCamera').value
   if(match&&opts.matchCamera!==camera)setCamera(match,camera)
   opts.matchCamera=camera
   if(match)match.passSeconds=opts.passSeconds
   opts.sirenVolume=+$('#sirenVolume').value
   opts.pitchVolume=+$('#pitchVolume').value
   opts.ambience=+$('#stadiumVolume').value
   opts.commentary=+$('#commentary').value
   opts.analyst=+$('#analyst').value
   opts.captions=$('#captions').checked
   if(commentator)commentator.levels(opts)
   opts.ceremony=$('#ceremony').checked
   opts.replays=$('#replays').checked
   opts.highlights=$('#highlights').checked
   if(match&&!opts.highlights){
    field.replay.clips.length=0
    field.replay.pending=null
   }
   write('options',opts);listen(opts)
   dismiss()
   if(state==='menu')renderHome()
   else if(old!==opts.quality){
    forgetStreet()
    if(match?.review)field.judge.finish()
    setup(opts.quality)
    if(match){
     const film=field.replay
     if(!match.review)film.archive()
     field=new Field(match)
     if(film.size===field.replay.size){
      if(match.review){film.nodes=field.replay.nodes;field.replay=film}
      else field.replay.clips=film.clips
     }
     if(match.review)beginInspection()
     else $('#sequence').hidden=true
    }else world=new World(c)
   }
   return
  }
  case 'leaveAtLift':
   if(modal!=='tower'||!c.driving)return
   close();toast(world.auto.toggle());save();setHUD();return
  case 'shuttle':{
   if(modal!=='line'||world.spot()?.id!=='line:'+i)return
   const issue=rideIssue(world,i,+o)
   if(issue)return toast(issue)
   close();save()
   modal='onLine';pane.hidden=true
   world.trip=new LineTrip(world,i,+o)
   overlay.hidden=false;overlay.className='drill'
   overlay.innerHTML='<div id="sequence" class="shuttle"><strong>'+world.trip.info()+'</strong>'+
    btn('tripView','Kamera <kbd>V</kbd>','glass')+btn('tripSpeed','Hız <kbd>Boşluk</kbd>','glass')+
    btn('close','İn <kbd>Esc</kbd>','glass')+'</div>'
   return
  }
  case 'callLift':{
   if(modal!=='tower'||world.spot()?.id!=='tower')return
   const issue=operateLift(world)
   if(issue)return toast(issue)
   save();close()
   world.update(.001,{},clock)
   world.player.root.visible=true
   clearToast();world.lifting=0;modal='parking';pane.hidden=true
   overlay.className='drill';overlay.hidden=false
   overlay.innerHTML='<div id="sequence"><strong>Vine · '+(c.car.store?'B3’e park ediliyor':'Aracın iniyor')+'</strong>'+btn('close','Geç <kbd>Boşluk</kbd>','glass')+'</div>'
   sound('latch');world.vine.view(c,world.auto.model,0)
   return
  }
  case 'payFines':{
   if(modal!=='police'||world.spot()?.id!=='police')return
   const note=settleFines(c)
   show('police',trafficDesk(c));save();setHUD();return toast(note)
  }
  case 'consult':{
   if(!['hospital','emergency'].includes(world.spot()?.id)||!['hospital','emergency','consultRisk'].includes(modal))return
   if(n!=='confirm'&&restConflict(c,25))return show('consultRisk',ui.restWarning(c,25).replace('restAnyway','consult:confirm'))
   const note=consult(c)
   close();save();setHUD();return toast(note)
  }
  case 'pause':return pause()
  case 'close':return dismiss()
  case 'map':return map()
  case 'court':return action('target:court')
  case 'phone':return phone()
  case 'prepareMatch':if(!quick&&modal==='lineup')return startBrief('match');return
  case 'prepareTeam':if(modal==='pitch'||modal==='teamRoom')return startBrief('team');return
  case 'teamRoom':if(modal==='kitman')return show(id,ui.teamRoom(c));return
  case 'changeKit':if(modal==='teamRoom')return startBrief('change');return
  case 'joinTeam':{
   if(modal!=='pitch'||!gathering(c))return
   return practice(nextBlock(c),true)
  }
  case 'individual':
   if(modal==='pitch'&&['drill','slalom','freeKick','rondo'].includes(n))return practice(n)
   return
  case 'clubLineup':
   if(modal!=='reception'&&modal!=='teamRoom')return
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
   close();save();setHUD();return toast('Maya · Toparlanma tamamlandı · Enerji +15 · Su +25')
  }
  case 'trainingPlan':return show('trainingPlan',ui.trainingPlan(c))
  case 'restAnyway':
   if(modal!=='restWarning')return
   close();return interaction(true)
  case 'passLane':if(workout?.kind==='study')workout.choose(i);return
  case 'routeTraining':{
   if(!blocks[n]||c.outing)return toast('Önce yürüyüşünü tamamla.')
   setRoute(teamRoute(c,n));close();setHUD();save();return
  }
  case 'camp':{
   const text=sim.recoverToSession(c)
   if(!text)return
   if(nextSession(c)?.open===c.date)setRoute(teamRoute(c,nextBlock(c)))
   close();save();setHUD();toast(text);return
  }
  case 'story':return chapter()
  case 'trackStory':return followGoal('story')
  case 'chapter':{
   if(modal!=='friend'||activeFriend!==i||!beside(i)||world.conversation?.i!==i)return
   const response=story.choose(c,i,+o)
   if(!response)return
   if(c.followGoal===320+i)c.followGoal='story'
   toast(response);setHUD();save();return friend(i,'decision')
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
   trackChallenge(c)
   save();close();setHUD();return
  }
  case 'pov':close();world.pov=!world.pov;return
  case 'log':return log()
  case 'profile':return show('profile',ui.profile(c))
  case 'editPlayer':if(state==='life'&&modal==='profile')return create(true)
   return
  case 'skill':
   if(!c.sp||c.stats[i]>=99)return toast('Gelişim puanı gerekli veya özellik en yüksek seviyede.')
   c.sp--;c.stats[i]++;save();return action('profile')
  case 'league':return show('league',ui.league(c))
  case 'endRoute':setRoute();close();setHUD();save();return
  case 'target':{
   markPlace(n)
   close();setHUD();save();return
  }
  case 'find':if(contacts[i])return followGoal(320+i)
   return
  case 'greetResident':return approach(i)
  case 'joinFriends':
   if(world.conversation?.i===i&&exchange(world.speaker(320+i))?.met)return speakWith(320+i,'hello',true)
   return
  case 'hearFriend':{
   const target=exchange(world.speaker(i))
   if(modal==='resident'&&world.conversation&&target?.met&&target.id===speakerId)return speakWith(i,'side',true)
   return
  }
  case 'directory':return openBook(n)
  case 'bookBack':return openBook(null,true)
  case 'contact':return speakWith(i)
  case 'askAbout':{
   const memory=about(c,i)
   if(!memory)return
   const local=world.conversation?.i==='resident:'+memory.id
   return speakWith(memory.id,'echo'+i,local)
  }
  case 'storyline':
   if(modal==='resident'&&i===speakerId)return speakWith(i,o,!!world.conversation)
   return
  case 'opinion':
   if(modal==='resident'&&i===speakerId&&answerPerson(c,i,+o))return speakWith(i,'answer',!!world.conversation)
   return
  case 'porch':{
   if(modal!=='resident'||i!==speakerId||!porch(i))return
   setRoute(porch(i),true);close();setHUD();save();return
  }
  case 'findCar':{
   if(modal!=='resident'||speakerId!==i)return
   const loc=parkingAddress(world.streets?.fleet?.registry.get(i))
   if(!loc)return
   setRoute({vehicle:i,name:loc.name,x:loc.x,z:loc.z})
   close();setHUD();save();return
  }
  case 'locatePerson':{
   const actor=residentLocation(world,i)
   if(!actor||modal!=='resident')return
   setRoute({resident:i,name:byId.get(i).name,x:actor.x,z:actor.z})
   close();setHUD();save();return
  }
  case 'social':return mailView(inbox(c))
  case 'letters':return mailView(stampBook(c))
  case 'friendBio':return speakWith(320+i,'past',world.conversation?.i===i)
  case 'friend':return friend(i,o)
  case 'sendCard':
   if(!sendPrint(c,i,+o))return
   save();setHUD();return friend(i,'card')
  case 'reply':{
   if(modal!=='friend'||i!==activeFriend)return
   const before=c.talked[i],msg=sim.chat(c,i,+o)
   if(!msg)return
   toast(msg)
   if(before===c.talked[i])return
   save();setHUD();return friend(i,'response')
  }
  case 'report':{
   if(modal!=='friend'||Math.floor(i/3)!==activeFriend)return
   const answer=sim.report(c,i)
   if(!answer)return
   toast(answer);save();setHUD();return friend(activeFriend,'reported')
  }
  case 'invite':
   if(!world.home)return
   return pourTea(i,null,o==='accept'&&modal==='inviteRisk')
  case 'giveAnyway':if(modal==='giftRisk')return gift(i,true)
   return
  case 'meet':
   if(+o===4)return gift(i)
   if(c.riding||c.driving||c.swim)return toast('Yürüyüş için önce karada ve yaya olmalısın.')
   if(!beside(i))return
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
   const note=shore.buyProduce(c,n,1,'Solis Çiftliği')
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
  case 'simulate':
   if(quick||modal!=='lineup'||!beforeFixture())return
   sim.skip(c);return endMatch(sim.simulate(c))
  case 'finish':
   if(modal!=='result')return
   if(matchNeedsSave&&!save())return
   matchNeedsSave=false
   return quick?renderHome():c.offers?contracts():enterWorld()
  case 'abandon':return show('leave',title('Hükmen yenilgi','Maçtan çekil?')+'<p>Bu karşılaşmayı 0 – 3 kaybedeceksin.</p>'+btn('forfeit','Çekil','primary')+btn('close','Devam et','sub'))
  case 'forfeit':match.over=true;return endMatch({score:[0,3],note:3,goals:0,assists:0,passes:0,forfeit:true})
  case 'sign':toast(sim.sign(c,i));save();return enterWorld()
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(el)action(el.dataset.act)
 else if(e.target===overlay&&!['edit','drill','work','pastime','briefing','onLine','deal','lastPage'].includes(modal))dismiss()
})
document.addEventListener('pointerover',e=>{
 const el=e.target.closest('.menuItem')
 if(el&&!modal)highlight([...document.querySelectorAll('.menuItem')].indexOf(el),true)
})
function key(k,down){
 if(modal==='onLine'){
  if(!down)return
  if(k==='Space')return action('tripSpeed')
  if(k==='KeyV')return action('tripView')
  if(k==='Escape'||k==='KeyE')return dismiss()
  return
 }
 if(modal==='parking')return down&&['Space','Enter','Escape'].includes(k)&&dismiss()
 if(modal==='briefing'){
  if(!down||busy)return
  if(k==='Escape'||k==='Space'||k==='Enter')return endBrief(k==='Escape')
  if(/^Digit[123]$/.test(k))world.briefing.choose(+k.at(-1)-1)
  return
 }
 if(down&&modal==='friend'&&['Digit1','Digit2'].includes(k))return overlay.querySelectorAll('.talkActions .respond')[+k.at(-1)-1]?.click()
 if(down&&modal==='resident'&&['Digit1','Digit2'].includes(k))return overlay.querySelectorAll('[data-act^="opinion:"]')[+k.at(-1)-1]?.click()
 if(modal==='tour'){
  if(k==='KeyA'||k==='KeyD'){keys[k]=down;return}
  if(!down||busy)return
  if(['KeyE','Escape'].includes(k))return dismiss()
  if(['ArrowLeft','ArrowRight','Space'].includes(k))arenaAction('nextView',k==='ArrowLeft'?'back':'next')
  return
 }
 if(modal==='departure'){
  if(down&&!busy&&['Space','Escape','Enter'].includes(k))startmatch(true)
  return
 }
 if(halted)return
 if((modal==='pitch'||modal==='teamRoom')&&down&&k==='KeyE')return overlay.querySelector('[data-act="prepareTeam"],[data-act="joinTeam"]')?.click()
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
  if(s.boarding&&down&&(k==='KeyE'||k==='Space'||k==='Enter'))return sail('skip')
  if(k==='Space')return down&&!s.shot&&takePhoto(s,'snap')
  if(k.startsWith('Arrow')){s.keys[k]=down;return}
  if(down&&!s.shot&&s.type==='voyage'){
   if(k==='KeyF')return sail('toss')
   if(k==='KeyR')return sail('speed')
   if(k==='KeyE')return sail(s.dialog?'return':'talk')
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
  const {kind,game}=world.court
  if((kind==='drill'||kind==='freeKick')&&k==='KeyF'&&down)game.changeStyle()
  if(kind==='freeKick')return practiceKick(game,keys,opts.layout,k,down)
  keys[k]=down
  if(kind==='stretch'&&k==='Space')game.input(down)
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
  if(modal==='guide'&&(k==='Tab'||k==='KeyM'))return dismiss()
  if(modal==='shift'&&k==='Tab')return dismiss()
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
  if(world.grounds){
   if(k==='Tab'||k==='KeyM')return visitArena('guide')
   if(k==='KeyN')return approach()
   if(k==='KeyE')return interaction()
   if(k==='KeyV')world.pov=!world.pov
   else if(k==='Space')world.leap()
   else if(/^(Key[WASD]|Arrow|Shift)/.test(k))keys[k]=true
   return
  }
  if(farmOnly(c)){
   if(finishPose)return
   if(k==='Tab'||k==='KeyM')return shiftAction('book')
   if(k==='KeyE'||k==='KeyN')return interaction()
   if(k==='KeyV')world.pov=!world.pov
   else if(k==='Space')world.leap()
   else if(/^(Key[WASD]|Arrow|Shift)/.test(k))keys[k]=true
   return
  }
  if(finishPose&&world.recovery?.id==='door'&&k==='Space')return finishAction()
  if(finishPose&&!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))return
  if(k==='KeyN')return approach()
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
 if(stale)return
 if(creator)return creator.key(e)
 if(review&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
  const command=review.keyboard(e)
  if(command)return filmControl(command)
 }
 if(state==='match'&&!modal&&!busy&&e.code!=='Escape'&&e.code!=='F3'&&!e.altKey&&!e.metaKey){
  if(field.intro!=null||field.replay.playing||match.review){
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
 if((modal==='deal'||modal==='lastPage'||modal==='shift'&&e.code!=='Tab')&&focusBook(e))return
 if(['sandCard','sandScore','sandRisk','sandRecap','sandRecord'].includes(modal)&&focusBook(e))return
 if(modal==='pastime'&&world.pastime.type==='sandBall'&&world.pastime.paused&&focusBook(e))return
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
 if(['shore','pastime','friend','cafe','tickets','sailRisk','blue','blueRisk','resident','directory'].includes(modal)&&focusBook(e))return
 if(state==='menu'&&e.target.dataset?.act==='edition'&&['Enter','Space'].includes(e.code))return
 if(modal==='drill'&&e.code.startsWith('Arrow'))e.preventDefault()
 if(e.code==='Tab'&&state==='life'||!modal&&state!=='create'&&['Space','Enter','ArrowDown','ArrowUp'].includes(e.code)||['work','drill','pastime','briefing'].includes(modal)&&e.code==='Space')e.preventDefault()
 if(!e.repeat)key(e.code,true)
})
document.addEventListener('keyup',e=>{
 if(creator)return
 if(state==='match'&&!modal&&!busy)return !match.review&&keyboard(match,opts.layout,e.code,false)
 key(e.code,false)
})
let drag=null,stick=null
const held=new Map()
document.addEventListener('pointerdown',e=>{
 if(modal==='tour'&&world.grounds.tour.view===3&&!e.target.closest('button')){
  drag={x:e.clientX,id:e.pointerId,orbit:world.grounds}
  e.target.setPointerCapture(e.pointerId);return
 }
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
 if(e.target===view&&!modal&&(state==='life'||state==='match'&&match.cam===2&&!match.review&&!field.replay.playing&&field.intro==null)){
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};view.setPointerCapture(e.pointerId)
 }
})
document.addEventListener('pointermove',e=>{
 if(drag?.id===e.pointerId&&drag.orbit){
  if(modal==='tour'&&drag.orbit===world?.grounds)drag.orbit.rotateTour((drag.x-e.clientX)*4/innerWidth)
  drag.x=e.clientX;return
 }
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
 }else if(drag?.id===e.pointerId&&state==='match'&&!modal&&!match.review&&!field.replay.playing){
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
document.addEventListener('visibilitychange',()=>{if(started)listen(opts);if(document.hidden){if(world?.pastime?.type==='sandBall')world.pastime.pause(true);if(state==='life'||state==='editor')save();pause()}})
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
 if(modal==='onLine'){
  if(world.trip.step(dt,clock))return dismiss()
  const info=$('#sequence strong')
  if(info)info.textContent=world.trip.info()
  return
 }
 if(modal==='parking'){
  if(world.vine.view(c,world.auto.model,world.lifting+=dt))dismiss()
  return
 }
 if(modal==='briefing'){
  if(world.briefing.step(dt))endBrief()
  return
 }
 if(modal==='departure')return coachStep(dt)
 if(modal==='tour')return world.grounds.tourView(dt,keys)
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
 if(stale)return
 const dt=Math.min(.14,(ms-prev)/1000);prev=ms;clock+=dt
 engineSound(state==='life'&&c.driving&&!modal&&!busy&&!world.auto?.busy&&!failure(c.car)?world.auto.drive:null,world?.pov)
 if(state==='match'){
  if(review)music(review.paused?'break':'match')
  else if(modal==='result')music(field.watchButton?'summary':'result')
  else music(modal?'break':'match')
 }else music(state==='life'?world?.home?'home':world?.location().startsWith('Café Mira')?'cafe':world?.location()==='Spor salonu'||world?.location().startsWith('Pulse')?'gym':'street':'menu')
 const ground=!busy&&state==='life'&&world?.grounds
 outsideStands(ground?ground.soundDistance(departure):null,matchClips.terrace,opts,ground?.attendance)
 if(state==='menu'){rainDraw()}
 if(creator)creator.draw(dt)
 if(state==='life'&&!busy)updateLife(dt)
 if(!busy&&modal==='deal')call.film.render(dt,call.frame)
 if(state==='match'&&!busy&&!modal){
   const replay=field.replay
   if(field.intro!=null){
    if(!field.greetingOnly)commentator.ceremony(dt,field.intro)
    const last=field.familyView
    if(!ceremony(field,dt))skipFilm()
    else if(last!==field.familyView)sequence(entranceTitle(field.familyView))
   }else if(match.review){
    if(!field.judge.advance(dt))finishInspection()
   }else if(replay.playing){
    const elapsed=replay.clock-replay.start
    commentator.replay(dt,elapsed)
    if(!field.playback(dt))skipFilm(true)
   }else{
    const slowed=match.celebrate>0&&match.celebrate<1.7
    match.update(slowed?dt*.72:dt)
    if(slowed)commentator.extra+=dt*.28
    if(!match.interval&&!match.review)commentator.update()
    field.move(dt);updateStadium(field.crowd);updateScore()
    if(replay.goal&&match.celebrate<=0){
     if(opts.replays===false||match.reviewedGoalTime===replay.goal.time||match.over)replay.clear()
     else if(replay.begin())sequence('Tekrar  ·  0,55×')
    }else if(!match.over){
     replay.record(match,field)
     if(match.review)beginInspection()
    }
   }
 }
 if(opts.captions||!captionBox.hidden)showComment(ms)
 const reviewing=review?.render(dt,cam)
 if(!busy&&!view.hidden&&renderer&&modal!=='deal'&&(reviewing||!modal||world?.conversation||modal==='work'||modal==='edit'||modal==='drill'||modal==='briefing'||modal==='parking'||modal==='onLine'||modal==='departure'||modal==='tour'||modal==='pastime'&&!world.pastime?.shot||state!==modeBefore))draw(ms,opts.adaptive!==false)
 if(state==='match'&&!busy&&!modal&&field.intro==null&&!field.replay.playing){
  if(match.review)field.judge.capture()
  else field.fourth.announce(match,$('#addedTime'))
 }
 modeBefore=state
 requestAnimationFrame(tick)
}
if(epic&&!globalThis.strikerMetaHuman){
 state='unavailable'
 pane.innerHTML='<div class="castMissing" role="alert"><strong>MetaHuman yüz paketi açılamadı.</strong><a href="index.html">Tekrar dene</a><a href="index.html?classic">Klasik sürümü aç</a></div>'
}else{
 renderHome();requestAnimationFrame(tick)
}
