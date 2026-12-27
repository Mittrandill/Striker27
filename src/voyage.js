import {checkOff} from './threads.js'
import {contacts,clamp,cash,time} from './data.js'
import {before,pay,day,update,record} from './career.js'
import {forecast} from './climate.js'
import {jot} from './diary.js'
import {remember} from './letters.js'

export const landing={x:63.75,z:24.38}
export const mooring={x:71.5,z:33.4}
export const fare=75,passage=40,cruiseTime=72
const firstBoat=420,lastBoat=1260
const twoSeats=i=>Number.isInteger(i)&&i>=0&&i<contacts.length
// From the promenade the vessel keeps the same public timetable as the
// ticket. During a crossing the camera has its own, slower scenic clock.
export function serviceTime(c,current){
 const now=c.date%1440
 const at=Math.floor(now/60)*60,t=now-at
 if(at<firstBoat||at>lastBoat||t<1||t>=passage)return 0
 const weather=current??forecast(c)
 if(weather.thunder||weather.index===6)return 0
 return cruiseTime*(t-1)/(passage-1)
}
export function sailTimes(c){
 const d=day(c)*1440
 // The timetable has minute precision. Keep boarding open while the HUD
 // still shows the departure minute, including after a walk through a door.
 const next=Math.max(firstBoat,Math.ceil(Math.floor(c.date-d)/60)*60)
 const closed=next>lastBoat
 const at=d+(closed?1440+firstBoat:next)
 return {at,arrive:at+passage,wait:Math.max(0,at-c.date),minutes:at+passage-c.date,closed:closed||at-c.date>60,
  sky:forecast({date:at,climate:c.climate})}
}
export function sailError(c,guest=-1){
 const {sky,minutes,closed}=sailTimes(c)
 if(closed)return 'Gişe 06.00 – 21.00 arasında açık.'
 if(sky.thunder||sky.index===6)return 'Fırtınada kaptan sefere çıkmıyor.'
 if(c.riding||c.driving||c.swim||c.outing)return 'İskeleye yaya ve tek başına gel.'
 if(c.hand!=null)return 'Binişten önce elini boşalt.'
 if(guest!==-1&&!twoSeats(guest))return 'Yolcu listede yok.'
 if(guest!==-1){
  if(c.bonds[guest]<20)return 'Davet için en az 20 yakınlık gerekiyor.'
  if(c.dates['meet'+guest]===day(c))return 'Bugün buluştunuz. Yarın davet edebilirsin.'
 }
 if(before(c)<minutes)return 'Sefer dönüşü maç saatini geçiyor.'
 if(c.cash<fare*(guest===-1?1:2))return 'Bilet için bakiyen yetersiz.'
}
// A ticket is spent once when validated. Leaving the cutscene early or
// reloading on deck returns to the pier at the same paid arrival time.
export function embark(c,guest=-1){
 if(sailError(c,guest))return
 const {at,arrive,minutes}=sailTimes(c)
 const price=guest===-1?fare:2*fare
 if(pay(c,price,minutes))return
 if(c.dates.ferry!==day(c))update(c,{mood:8,energy:6})
 c.dates.ferry=day(c)
 if(guest!==-1){
  c.dates['meet'+guest]=day(c)
  checkOff(c,'guest',guest)
  c.bonds[guest]=clamp(c.bonds[guest]+6)
 }
 const count=(c.shore.sailing?.count||0)+1
 const trip=c.shore.sailing={at,arrive,guest,count,shared:false,gulls:0}
 const title='Bay 27 · '+time(at)+' seferi'
 jot(c,'anchor',title,(guest===-1?'Aster İskelesi':contacts[guest][0]+' ile')+' · '+cash(price))
 record(c,title+' · '+cash(price)+(guest===-1?'':' · '+contacts[guest][0]+' +6'))
 return trip
}

const stories=[
 ['Sence de motorun sesi okul çıkışı gibi değil mi?', 'İskeleye koşardık.','Yetişemezsek iskelede oturup bir simidi bölüşürdük.','Sen hep vapuru kaçırırdın.','Bir kere! O gün de topu iskeleden sen düşürmüştün.'],
 ['Şu evlerin gölgelerini nasıl çizerdin?', 'Suyun rengini kullanırdım.','Önce maviyi koyup evi kâğıdın renginde bırakacağım.','Önce pencereleri çizerdim.','Ben de hep önce birinin ışığı yansın diye bekliyorum.'],
 ['Şu köprüden geçince bana maçtan önceki tünel geliyor aklıma.', 'Ses bir anda değişiyor.','Önce ayak sesleri. Sonra herkes bağırmaya başlıyor.','Sen tünelde hiç konuşmazsın.','Korktuğum anlaşılmasın diye. Artık aramızda sır kalmadı.'],
 ['Topun peşinden koşmadan da oyunu okuyabilirsin. Kaptana bak.', 'Akıntıyı kolluyor.','Aynen öyle. Biraz erken dön ki top sana geldiğinde yolun açık olsun.','Bari burada izin ver hocam.','Haklısın. Çaylar benden, şu tahtayı da zihnimden siliyorum.'],
 ['Bazen telefonu kıyıda bırakıp bütün gün bu vapurda kalsam diyorum.', 'Bir sonraki seferi de alırız.','Saat kaç oldu diye hiç bakmadım. Bu bile bana yetti.','Kimse aramasın bugün.','Anlaştık. Kaptan bile bizi anons etmesin.'],
 ['Sabah koşusuna şu kıyıdan başlasak mı?', 'Yarını şimdiden planladın.','Tamam tamam. Bir gün de martılar koşsun.','Bitiş çizgisi fırın olsun.','Sonuncu gelen simitleri alır. Bu kez kestirme yok!']
]
export const seaStory=trip=>twoSeats(trip.guest)?stories[trip.guest]:null
export function answerAtSea(c,trip,choice){
 const story=seaStory(trip)
 if(c.shore.sailing!==trip||!story||trip.shared||![0,1].includes(choice))return
 const i=trip.guest,reply=story[2+choice*2]
 remember(c,i,story[0],story[1+choice*2],reply)
 trip.shared=true
 c.bonds[i]=clamp(c.bonds[i]+2)
 return reply
}

// Centreline in world metres. Each cubic is tangent to its neighbours.
// Both passages under the bridge clear the pylons and vessel overhangs.
const track=[
 [mooring.x,mooring.z, 66.53,mooring.z, 62.5,39.94, 62.5,48],
 [62.5,48, 62.5,53.2, 61,61.617, 49,61.05],
 [49,61.05, 24,59.86, 1,53.2, -8,76],
 [-8,76, -19,103.867, 20.6,123.63, 30,100],
 [30,100, 34,89.945, 21.52,72, 41,62],
 [41,62, 60,52.247, 81,72, 89,54],
 [89,54, 96.6,36.9, 80,mooring.z, mooring.x,mooring.z]
]
const sample=(s,k,t)=>s[k]*(1-t)**3+3*s[k+2]*t*(1-t)**2+3*s[k+4]*t*t*(1-t)+s[k+6]*t**3
let length=0
const points=[{x:track[0][0],z:track[0][1],d:0}]
for(const s of track)for(let j=1;j<=80;j++){
 const x=sample(s,0,j/80),z=sample(s,1,j/80),p=points.at(-1)
 length+=Math.hypot(x-p.x,z-p.z)
 points.push({x,z,d:length})
}
function position(d){
 // Reflect the centreline about the dock so the two tangents match at rest.
 if(d<0||d>length){
  const p=position(d<0?-d:length*2-d)
  return {x:points[0].x*2-p.x,z:p.z}
 }
 if(d===length)return points.at(-1)
 let l=0,r=points.length-1
 while(r-l>1){
  const mid=(l+r)>>1
  if(points[mid].d<d)l=mid
  else r=mid
 }
 const a=points[l],b=points[r],k=(d-a.d)/(b.d-a.d)
 return {x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}
}
function heading(d){
 const p=position(d-4.2),q=position(d+4.2)
 return Math.atan2(q.z-p.z,p.x-q.x)
}
// Limit transverse acceleration in bends, then sweep in both directions
// so the engine has time to accelerate away and slow down before the turn.
for(const p of points){
 const angle=heading(p.d+3)-heading(p.d-3)
 const curvature=Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))/6
 p.v=Math.min(6.3,Math.sqrt(.73/Math.max(.0001,curvature)))
}
points[0].v=points.at(-1).v=0
function limit(prev,next){
 next.v=Math.min(next.v,Math.sqrt(prev.v**2+1.73*Math.abs(prev.d-next.d)))
}
for(let i=1;i<points.length;i++)limit(points[i-1],points[i])
for(let i=points.length-1;i>0;i--)limit(points[i],points[i-1])
points[0].t=0
for(let i=1;i<points.length;i++){
 const p=points[i-1],q=points[i]
 q.t=p.t+2*(q.d-p.d)/(p.v+q.v)
}
export function course(seconds){
 const rate=points.at(-1).t/cruiseTime,t=clamp(seconds,0,cruiseTime)*rate
 let l=0,r=points.length-1
 while(r-l>1){
  const mid=(l+r)>>1
  if(points[mid].t<t)l=mid
  else r=mid
 }
 const p=points[l],q=points[r],u=t-p.t
 const speed=p.v+(q.v-p.v)*u/(q.t-p.t)
 const d=clamp(p.d+(p.v+speed)*u*.5,0,length)
 return {...position(d),yaw:heading(d),speed:Math.max(0,speed*rate),ratio:d/length}
}
