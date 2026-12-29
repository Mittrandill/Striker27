// The daily commute still owns work hours, weather shelter and public
// transport. Smaller choices occupy the gaps, in game minutes. Using the
// local date means looking away does not start the same animation over.
const {floor,sin,hypot,abs}=Math
function sample(n){
 const f=sin(n*.376735+2.73)*4321.779
 return f-floor(f)
}

export const activityNames={
 touch:'Kısa bir top çalışması yapıyor',draw:'Eskiz çiziyor',paper:'Spor sayfasını okuyor',
 tactics:'Dizilişe bakıyor',call:'Telefonda konuşuyor',stretch:'Isınıyor',drink:'Su içiyor',
 watch:'Saati kontrol ediyor',message:'Mesajlarına bakıyor',notes:'Notlarını gözden geçiriyor',
 rest:'Soluklanıyor',look:'Etrafı seyrediyor',chat:'Sohbet ediyor',walk:'Kısa bir yürüyüşte'
}
const signature=['touch','draw','paper','tactics','call','stretch']
const interests=[
 ['stretch','message','drink'],['notes','look','message'],['message','drink','watch'],
 ['notes','call','watch'],['message','notes','watch'],['drink','notes','message']
]
const working=['service','notes','watch','look','drink','message']
const lengths={touch:7.1,stretch:8.7,call:12.6,message:7.4,drink:4.7,notes:8.3,watch:3.4,look:8.1,chat:9.6,walk:26,draw:17,paper:13,tactics:16,rest:10.3,service:18}
const stops=[
 [[-8.64,20.32,'Sahilde yürüyor'],[-3.1,23.36,'Vapuru izliyor'],[2.99,20.26,'Banka doğru yürüyor'],[-10.88,18.72,'Rıhtımda mola veriyor']],
 [[.88,22.94,'Köprünün açısını arıyor'],[9.58,21.45,'Rıhtımı çiziyor'],[-2.68,20.56,'Luca’nın yanına gidiyor'],[6.22,18.76,'Sahil yolunda']],
 [[21.15,3.38,'Galeri önünde yürüyor'],[29.54,2.26,'Sergiye bakıyor'],[22.34,1.21,'Arkadaşını bekliyor']],
 [[25.28,-2.87,'Tünel girişinde'],[29.68,-1.07,'Kapıyı kontrol ediyor'],[30.74,-5.18,'Programı inceliyor']],
 [[1.19,-1.42,'Kafenin kapısında'],[3.3,-4.26,'Masaların yanında'],[-1.27,-2.42,'Kahve bekliyor']],
 [[-12.98,-35.4,'Isınma alanında'],[-16.91,-38.14,'Aletleri kontrol ediyor'],[-15.38,-38.51,'Setleri takip ediyor']]
]

// Score only when a block ends. A person keeps a short history so a
// popular activity cannot crowd out all the other things they could do.
export function selectActivity(c,id,weather={},previous={},friend=-1,roaming=false,service=false){
 const day=floor(c.date/1440),now=c.date-day*1440
 const salt=id*803+day*929
 const seed=salt+floor(c.date*3)*19
 const last=previous.kind
 const wet=weather.rain>.34||weather.snow>.24||weather.thunder>0
 const outside=friend===0||friend===1||friend===2
 const hot=weather.degrees>=24
 const hasFriend=friend>=0&&friend<6
 const personal=signature[friend]
 const soon=c.next>=c.date&&c.next-c.date<180
 const social=now>465&&now<1280
 let best=-1,kind='rest',j=0
 function option(key,bias,allowed=true){
  ++j
  if(!allowed||key===last||key===previous.before||!key)return
  const score=.69*sample(seed+j*573)+.31*bias
  if(score>best){best=score;kind=key}
 }
 option('rest',hot?.92:.54)
 option('look',outside&&!wet?.9:.29)
 option('watch',soon?.94:.4)
 option('drink',hot?1:.46)
 option('chat',.72,social&&!service&&!wet)
 if(hasFriend){
  const active=!outside||!wet
  const lastWork=previous.workAt??-1000
  const ready=c.date-lastWork>(friend===0?132:61)
  option(personal,friend===0?.65:.94,ready&&active&&social&&
   (friend!==0||now<1140&&!soon))
  const pick=interests[friend][floor(sample(seed+911)*3)]
  option(pick,.78,active||pick==='message')
  option('walk',1,active&&c.date-(previous.walkAt??-1000)>42)
  option('message',.69,!wet||!outside)
 }else{
  const key=working[floor(sample(seed+821)*working.length)]
  option(key,.8)
  option('notes',.56,service||!roaming)
  option('service',.99,service)
  option('message',.44,social&&!wet)
  option('stretch',.74,!service&&!wet&&(id===212||id===215||id===427||id<192))
  option('walk',.96,roaming)
 }
 const length=lengths[kind]*(.79+.21*sample(seed+322))
 let stop=null,stopIndex=previous.stopIndex
 if(kind==='walk'&&hasFriend){
  const list=stops[friend]
  const choice=floor(sample(seed+813)*list.length)
  stopIndex=choice===stopIndex?(choice+1+floor(sample(seed+172)* (list.length-1)))%list.length:choice
  stop=list[stopIndex]
 }
 const travel=roaming&&kind==='walk'?11+20*sample(seed+44):0
 return {kind,before:last,start:c.date,until:c.date+length+travel,stop,stopIndex,wet,
  workAt:kind===personal?c.date:previous.workAt,walkAt:kind==='walk'?c.date:previous.walkAt}
}

// One greeting per approach. Staying at the counter or stepping back
// across its radius should not keep the worker in the talk animation.
export function counterGreeting(o,close,dt,date){
 if(!close){
  o.customerNear=false
  return false
 }
 if(!o.customerNear||date<o.welcomed){
  o.customerNear=true
  o.welcome=0
  if(o.welcomed==null||date<o.welcomed||date-o.welcomed>13){
   o.welcomed=date
   o.welcome=2.06+(o.id%7)*.104
  }
 }
 if(date-o.welcomed>4)o.welcome=0
 o.welcome=Math.max(0,o.welcome-dt)
 return o.welcome>0
}

function free(o,w){
 return !o.closed&&!o.aboard&&(!o.commuting||o.atStop)&&!o.chatting&&!o.serving&&o!==w.companion&&!o.jump&&!o.pose
}
function leaveChat(o){
 const p=o.peer
 if(!p)return
 if(p.peer===o){
  p.peer=null;p.resting=false
  if(p.interlude)p.interlude.until=0
  if(!p.commuting)p.activity=p.agenda?.plan?.duty
 }
 o.peer=null;o.resting=false
}
function talkTo(o,other,s){
 other.peer=o;o.peer=other
 const prior=other.interlude||{}
 other.interlude={...prior,kind:'chat',start:s.start,until:s.until,before:prior.kind,stop:null,wet:s.wet}
 other.resting=true;other.pace=0;other.motion=null
 o.resting=true;o.pace=0;o.motion=null
 other.activity=o.activity=activityNames.chat
}
function pair(w,o,s){
 for(const other of w.walkers){
  if(other===o||other.peer||other.atStop||!other.agenda||!free(other,w)||other.staff||other.guard||
     other.agenda.plan?.key!=='work'||other.interlude?.kind==='touch')continue
  const d=hypot(o.x-other.x,o.z-other.z)
  if(d<.93||d>2.56||abs(o.q.root.position.y-other.q.root.position.y)>.25)continue
  if(!w.paths.line([o.x,o.z],[other.x,other.z]))continue
  return talkTo(o,other,s)
 }
 s.kind='look'
}

export function endActivity(o){
 leaveChat(o)
 o.resting=false
 if(o.interlude&&(!o.commuting||o.agenda?.step?.kind!=='pause')){
  const {kind,before,workAt,walkAt,stopIndex}=o.interlude
  o.previous={kind,before,workAt,walkAt,stopIndex}
  o.interlude=null
 }
}

// The same navmesh, crossing signals and avoidance as a commute are
// used for the short trips. Service workers stay on their side of a counter.
export function dailyActivity(r,o,weather){
 const {w}=r,{c}=w,a=o.agenda,p=a.plan
 if(!p)return
 const stop=o.atStop&&(p.key==='break'||p.key==='work')
 if(!free(o,w)||p.key!=='work'&&!stop){
  endActivity(o)
  return
 }
 if(stop&&p.game){
  endActivity(o)
  o.activity=p.label;o.resting=true;o.pace=0;o.motion=null
  return
 }
 const previous=o.interlude
 const distance=hypot(c.x-o.x,c.z-o.z)
 const close=!c.driving&&distance<2.15
 if(close)o.greetingAt??=c.date
 else if(distance>3.3)o.greetingAt=null
 const greeting=close&&c.date-o.greetingAt<3.25
 if(previous){
  const busy=previous.kind==='touch'&&(close||p.wet||stop)||
   o.peer&&(!free(o.peer,w)||o.peer.peer!==o||greeting&&!stop||hypot(o.x-o.peer.x,o.z-o.peer.z)>3)
  if(!busy&&c.date<previous.until&&previous.start<=c.date&&previous.wet===p.wet)return
 }
 leaveChat(o)
 const roaming=!!(o.dir||o.route)&&!stop
 const worker=!!(o.staff||o.guard||o.serving||o.id>=800)
 const state=o.interlude=selectActivity(c,o.id,weather,previous||o.previous||{},o.friend&&!stop?o.i:-1,roaming,worker)
 state.wet=p.wet
 if(stop){
  if(p.breakAt.other!=null&&previous?.kind!=='chat'&&previous?.before!=='chat'){
   const other=w.walkers.find(q=>q.id===p.breakAt.other)
   if(other?.atStop&&other.agenda?.plan?.breakAt.other===o.id&&free(other,w)&&!other.peer&&
     other.interlude?.kind!=='chat'&&hypot(o.x-other.x,o.z-other.z)<2.8&&w.paths.line([o.x,o.z],[other.x,other.z])){
    state.kind='chat';state.until=c.date+10+sample(c.date+o.id)*6
    talkTo(o,other,state)
    o.lastMeeting={day:p.day,id:other.id}
    other.lastMeeting={day:p.day,id:o.id}
    o.activity=p.label+' · '+other.agenda.plan.p.name
    other.activity=p.label+' · '+p.p.name
    return
   }
  }
  if(o.bench){
   state.kind=previous?.kind==='rest'?'look':previous?.kind==='look'?'watch':'rest'
   state.until=c.date+(state.kind==='watch'?3.4:9+sample(c.date+o.id)*7)
   o.resting=true;o.pace=0;o.motion=null
   o.activity='Bankta denizi izliyor'
   return
  }
  const activity=p.key==='break'&&p.breakAt.activity
  if(activity&&!previous)state.kind=activity
  else if(state.kind==='chat'||state.kind==='service')state.kind=previous?.kind==='rest'?'watch':'rest'
  o.resting=true;o.pace=0;o.motion=null
  o.activity=p.label
  return
 }
 if(state.kind==='touch'&&(close||p.wet))state.kind='message'
 if(state.kind==='chat')pair(w,o,state)
 if(state.kind==='touch'&&hypot(o.x-a.post.x,o.z-a.post.z)>.69)state.kind='look'
 const walk=state.kind==='walk'
 if(o.friend&&!o.peer){
  const from=a.post
  let dest=from
  if(walk&&state.stop&&!greeting){
   const [x,z]=state.stop
   if(!r.nav.paths.hits(x,z,.31)&&!w.walkers.some(q=>q!==o&&!q.closed&&hypot(q.x-x,q.z-z)<.63))dest={x,z}
  }
  if(!greeting&&hypot(o.x-dest.x,o.z-dest.z)>.52){
   const label=dest===from?'Buluşma noktasına dönüyor':state.stop[2]
   if(r.walk(o,dest,'pause',label)){
    if(o.task)o.task.root.visible=false
    return
   }
  }
 }
 // For street routes the gaps between pauses are actual walks, even if
 // the last stationary activity happened to end without a social partner.
 if(roaming&&!o.peer&&(!previous||previous.kind!=='walk')){
  state.kind='walk';state.until=c.date+18+sample(c.date+o.id)*38
 }
 o.resting=roaming&&state.kind!=='walk'||!!o.peer
 if(o.resting){o.pace=0;o.motion=null}
 if(state.kind==='walk'&&!roaming&&!o.peer)state.kind='look'
 o.activity=activityNames[state.kind]||p.duty
 if(roaming&&state.kind==='walk')o.activity=p.duty
}

// A reload within the same game minute should not restart a performance
// or return a friend to a fixed mark. Vehicle trips are saved by the fleet.
export function savePauses(people,c){
 const entries={}
 for(const o of people){
  const s=o.interlude,p=o.agenda.plan
  if(!s||!p||p.game||o.closed||o.aboard||o.serving||c.outing?.i===o.i&&o.friend||
    o.commuting&&!o.atStop&&o.agenda.step?.kind!=='pause')continue
  const {kind,before,start,until,workAt,walkAt,stopIndex}=s
  const snapshot={kind,before,start,until,workAt,walkAt,stopIndex,key:p.key,wet:p.wet,peer:o.peer?.id,meeting:p.key==='break'?p.breakAt.other:undefined}
  if(o.lastMeeting?.day===p.day&&o.lastMeeting.id===snapshot.meeting)snapshot.met=true
  if(!o.commuting&&(o.route||o.dir||o.friend)){
   snapshot.position=[o.x,o.z,o.q.root.rotation.y]
   if(o.dir)snapshot.dir=o.dir
   if(o.route)snapshot.index=o.route.j
  }
  entries[o.id]=snapshot
 }
 c.civic.pauses={date:c.date,entries}
}
export function restorePauses(r){
 const {w}=r,{date,entries}=w.c.civic?.pauses||{}
 if(!entries||!(abs(w.c.date-date)<.45))return
 const waiting=new Map()
 for(const o of r.people){
  const s=entries[o.id],p=o.agenda.plan
  if(!s||!p||o.closed||o.aboard||o===w.companion||s.key!==p.key||s.wet!==p.wet||p.key==='break'&&s.meeting!==p.breakAt.other||
   !Object.hasOwn(lengths,s.kind)||!(s.start<=date&&date-s.start<180&&s.until<=date+90))continue
  const {kind,before,start,until,workAt,walkAt,stopIndex,wet,position}=s
  if(position&&!o.commuting&&Array.isArray(position)&&position.length===3&&position.every(Number.isFinite)){
   const [x,z,yaw]=position
   const plausible=hypot(x-o.agenda.post.x,z-o.agenda.post.z)<175
   if(plausible&&!r.nav.paths.hits(x,z,.16)){
    o.x=x;o.z=z;o.q.root.position.set(x,0,z);o.q.root.rotation.y=yaw
    if(o.spot){o.spot.x=x;o.spot.z=z}
    if(o.dir&&abs(s.dir)===1)o.dir=s.dir
    if(o.route&&Number.isInteger(s.index)&&o.route.path?.[s.index])o.route.j=s.index
   }
  }
  if(s.met&&s.meeting!=null)o.lastMeeting={day:p.day,id:s.meeting}
  o.interlude={kind,before,start,until,workAt,walkAt,stopIndex,wet}
  if(o.commuting&&!o.atStop)continue
  o.resting=!!(o.dir||o.route)&&kind!=='walk'
  o.activity=o.atStop?p.label:activityNames[kind]||p.duty
  if(kind==='chat')waiting.set(o.id,o)
 }
 for(const [id,o] of waiting){
  const other=waiting.get(entries[id].peer)
  if(other&&other!==o&&entries[other.id].peer===id&&hypot(o.x-other.x,o.z-other.z)<3){
   o.peer=other;o.resting=true
  }else o.interlude.until=0
 }
}
