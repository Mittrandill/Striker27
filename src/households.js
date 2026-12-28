import {sandDuty} from './beach-plans.js'
import {appointment} from './meetups.js'
import {people,byId} from './cast-list.js'
import {district} from './lots.js'
import {starterLot} from './starter-layout.js'
import {forecast} from './climate.js'
import {registrations} from './motor-pool.js'
import {cabRoute} from './street-taxi.js'
import {time} from './data.js'
import {lineStops,cityLoop} from './municipal-routes.js'

const {floor,min,max,hypot}=Math
const slots=district.filter(a=>!a.home&&a!==starterLot)
const addresses=new Map()
const doors=new Map()
const family={325:231,666:665,733:731,732:731}
const preferred={
 200:1,201:19,202:2,203:18,204:28,205:32,206:9,207:22,208:2,209:18,
 210:8,211:24,212:16,213:14,214:17,215:7,216:42,217:5,218:23,219:26,
 220:42,221:16,222:29,223:37,224:20,231:1,232:7,233:21,234:6,235:41,236:4,
 237:20,238:8,239:21,240:16,241:25,242:7,243:35,244:17,245:26,246:12,247:11,
 248:2,249:5,250:6,251:8,255:15,320:13,321:14,322:34,323:16,324:17,427:3,
 566:21,567:19,568:24,569:22,664:25,665:41,667:10,
 800:3,801:2,802:13,803:8,804:4,805:2,806:13,807:6,808:3,809:1,
 810:10,811:20,812:26,813:19,814:25,815:21,816:6,817:4,818:18,819:26,820:12,821:27
}
for(const p of people){
 const id=p.id
 if(family[id]&&addresses.has(family[id])){
  addresses.set(id,addresses.get(family[id]));continue
 }
 if(id===731){
  addresses.set(id,{name:'Solis Çiftliği · Aile evi',x:443,z:-93.1,parcel:'solis'})
  continue
 }
 const lot=district[preferred[id]]||slots[(id*17+3)%slots.length]
 const parcel=district.indexOf(lot)
 const [x,z]=lot.approach
 const unit=1+(doors.get(parcel)||0)
 doors.set(parcel,unit)
 const no=district.filter(a=>a.street===lot.street).indexOf(lot)+1
 const name=lot.street+' '+no+' · Daire '+unit
 addresses.set(id,{parcel,x,z,name,unit})
}
export const addressOf=id=>addresses.get(id)

// Opening hours, school, training and the harbour shifts are game minutes.
// Staff with a counter have a fixed location. People working outdoors
// keep moving between the places related to their work.
const hours={
 200:[360,1140],201:[480,1320],202:[480,1200],203:[480,1260],204:[300,1320],205:[480,1200],
 206:[420,1200],207:[420,1200],208:[431,1053],209:[514,1068],210:[474,1235],211:[463,1110],212:[392,1178],
 213:[497,1036],214:[507,1155],215:[420,1170],216:[522,966],217:[547,1195],218:[481,1201],
 219:[464,1077],220:[488,1102],221:[362,981],222:[469,1177],223:[414,1126],224:[454,1172],
 231:[360,1360],232:[425,1013],233:[493,1098],234:[412,1160],235:[646,1108],236:[417,1032],
 237:[581,1125],238:[543,1192],239:[437,1018],240:[326,1380],241:[417,1310],242:[316,1424],
 243:[401,1275],244:[425,1250],245:[375,1308],246:[330,1360],247:[373,1367],
 248:[534,1340],249:[533,1346],250:[416,1353],251:[413,1341],255:[293,1294],
 320:[416,1280],321:[457,1222],322:[427,1286],323:[416,1327],324:[469,1237],325:[396,1292],
 427:[395,1311],566:[366,1316],567:[353,1321],568:[457,1295],569:[377,1145],
 731:[360,1200],732:[340,1207],733:[370,1198],800:[407,1056],801:[528,1139],802:[355,1380],
 803:[426,1012],804:[418,1083],805:[508,1194],806:[466,1084],807:[524,1271],808:[537,1382],809:[485,1174],
 810:[384,1276],811:[336,1380],812:[401,1347],813:[325,1400],814:[318,1401],815:[324,1408],
 816:[408,1297],817:[379,1394],818:[384,1323],819:[399,1388],820:[309,1410],821:[295,1430]
}
const roles={
 208:['Teslimat turu','Paketleri ayırıyor'],209:['Dekor çiziyor','Atölyede çizim yapıyor'],
 210:['Fırına gidiyor','Çay içiyor'],211:['Sahne kuruyor','Ses provasında'],212:['Koşu antrenmanı','Pulse’ta kardiyo'],
 213:['Tamir teslimatı','Saat onarıyor'],214:['Prova için ölçü alıyor','Kalıp çıkarıyor'],
 215:['Koşu grubuyla','Salon antrenmanı'],216:['Derse gidiyor','Kitap arıyor'],217:['Mahalle arşivini geziyor','Anılarını yazıyor'],
 218:['Cilt teslimatında','Kitap onarıyor'],219:['Sokakları ölçüyor','Planları inceliyor'],
 220:['Kontrol ziyaretinde','Muayenede'],221:['Posta dağıtımı','Postaları ayırıyor'],
 222:['Vagonları inceliyor','Bakım atölyesinde'],223:['Durakları denetliyor','Seferleri düzenliyor'],
 232:['Kıyı ölçümü','Harita güncelliyor'],233:['Bir sonraki randevuda','Piyano akordunda'],
 234:['Plajı gözetiyor','Kulede hava takibi'],235:['Kıyıda eskiz çiziyor','Kitap resimliyor'],
 236:['Gövde boyuyor','Boyaları hazırlıyor'],237:['Sokak röportajı','Şemsiyeyle canlı yayında'],
 238:['Sahil gezisi','Film notlarını yazıyor'],239:['Dalış hazırlığı','Ekipman bakımı'],
 800:['Depoya teslimat','Stok sayımı'],801:['Keman teslimi','Keman atölyesinde'],
 802:['Yolcu alıyor','Taksi durağında'],803:['İskelede yarış hazırlığı','Yarış programını düzenliyor'],
 804:['Taşınma için yolda','Eşya tesliminde'],805:['Fotoğraf teslimi','Baskı atölyesinde'],
 806:['Şantiyeyi geziyor','Plan çiziyor'],807:['Saha hizmetinde','Sağlık odasında'],
 808:['Malzeme alıyor','Lokantada'],809:['Dış çekimde','Kamera bakımında']
}
const rainRooms={
 209:[12.25,-38.05],210:[-16.2,-6.52],211:[-2.18,-2.57],212:[-13.551,-37.556],213:[15.96,-3.32],
 214:[4.1,-34.69],215:[-12.516,-35.367],216:[15.988,-5.832],217:[-5.84,-3.486],218:[16.12,-7.35],
 219:[8.245,-37.713],220:[-4.08,-34.693],222:[-14.95,-120.21],223:[21.871,-123.81],
 232:[1.54,-2.964],233:[5.573,-3.82],234:[24.735,-4.244],235:[16.07,-1.282],236:[-16.1,-1.74],
 238:[-1.42,-3.089],239:[-11.824,-34.471],664:[25.71,-4.36],666:[30.831,-1.724]
}
const errand=[
 ['Fırından alışveriş',-16.26,-5.84],['Orbit’te kitap seçiyor',16.25,-3.55],
 ['Café Mira’da mola',-1.081,-2.16],['Çiçek alıyor',-4.93,-32.46],
 ['Atlas’ta öğle arası',3.86,-21.38],['Bloom Parkı’nda',26.6,-22.74],
 ['Rıhtımda yürüyüş',18.64,21.71],['Sahil molası',-8.71,22.44,true],
 ['Olive Parkı’nda',130,-8.221],['Laguna’da yürüyüş',96.668,15.126],
 ['Panora’da alışveriş',88.56,-79.335],['Altis’te alışveriş',134.35,-81.28]
]
// A break can be close to work or away from it. Friends and neighbours
// favour different destinations, and a wet day shifts the visit indoors.
// Coordinates here are pedestrian entrances, never shop counters.
const lunchSpots=[
 ['Alba’dan ekmek alıyor',-16.16,-4.53,'notes'],
 ['Orbit’te kitap bakıyor',16.24,-5.43,'paper'],
 ['Café Mira’da öğle arası',-1.45,-2.79,'drink'],
 ['Bir arkadaşına çiçek seçiyor',-4.6,-34.7,'look'],
 ['Atlas’ta öğle arası',2.44,-21.36,'drink'],
 ['Bloom Parkı’nda dinleniyor',26.26,-22.64,'rest'],
 ['İskeleden denizi izliyor',17.66,21.15,'look',true],
 ['Sahilde mola veriyor',-9.31,22.32,'rest',true],
 ['Antrenman sonrası esniyor',-12.8,-35.48,'stretch'],
 ['Kafede notlarını düzenliyor',1.67,-2.04,'notes'],
 ['Sahilde eskiz çiziyor',10.13,21.45,'draw'],
 ['Tribün girişinde gazeteyi okuyor',24.51,-3.52,'paper']
]
const preferences=[
 [0,4,8,6,2,5,1],[10,1,9,6,0,7,3],[11,2,4,0,8,7,1],
 [1,9,11,5,2,4,0],[9,3,1,0,6,5,4],[8,2,7,0,4,5,6]
]
function dailyVisit(id,day,wet){
 const friend=id-320
 if(!preferences[friend])return
 const index=wet?[0,1,2,3,9][(day+friend*3)%5]:preferences[friend][(day+Math.floor(day/7)*2)%7]
 const [label,x,z,activity,seaside]=lunchSpots[index]
 return {label,x,z,activity,seaside}
}
export const errandPoint=(label,x,z,seaside)=>({label,x,z,seaside})
const outdoors=id=>id>=320&&id<=325||id>=208&&id<=223||id>=232&&id<=239||id>=800&&id<=809||id>=664&&id<=667
export function hoursOf(c,p){
 const matchDay=floor(c.next/1440)===floor(c.date/1440)
 if(p.club!=null)return matchDay?[510,1310]:[424+p.slot*4,1060+2*p.slot]
 if(p.id>=192&&p.id<=194)return matchDay?[690,1305]:[447,1048]
 if(p.id>=664&&p.id<=667)return matchDay?[450,1338]:[518,1126]
 return hours[p.id]||[480,1080]
}
export function medicalLeave(c,id){
 const since=c.civic?.medicalLeave?.[id]
 return Number.isFinite(since)&&since<=c.date&&floor(since/1440)===floor(c.date/1440)
}
export function timetable(c,id,weather=forecast(c)){
 const p=byId.get(id),home=addressOf(id)
 if(!p||!home)return
 const day=floor(c.date/1440),minute=c.date-day*1440
 const [open,close]=hoursOf(c,p)
 const wet=!!(weather.rain>.32||weather.snow>.19||weather.thunder>.1)
 const dayKey=(id*29+day*19)%83
 const motorist=id>=800&&id<=809
 const retired=[210,217,238].includes(id)
 const excursion=retired&&!wet&&[210,217,238][day%3]===id
 const visit=dailyVisit(id,day,wet)
 const lunch=visit?672+(day*31+id*47)%134:excursion?608+id%19:motorist?676+(id*61+day*3)%214:674+(id*13+day*7)%151
 const resume=lunch+(visit?77+(id*17+day*13)%31:excursion?387:motorist?151:48+(dayKey%26))
 const pause=outdoors(id)&&id!==802
 const registration=registrations.get(id)
 const car=!!registration
 const eastern=[220,240,241,242,248,249,250,251,812,813,814,819].includes(id)
 const bus=!car&&(eastern||[211,216,223,232,235,237].includes(id)||wet&&(id*13+day)%5<3)
 const taxi=cabRoute(id,day,wet)
 const commute=car?'car':taxi?'taxi':bus?'bus':'walk'
 const travel=car?(motorist?69:retired?86:id===201||id===203?274:id===322||id===323?259:id===200||id===202?111:199):taxi?131:bus?145:58
 const leave=max(4,open-travel)
 const back=min(1434,close+travel)
 const next=at=>({at:at+day*1440+(at<=minute?1440:0),when:time(at)})
 const recovering=medicalLeave(c,id)
 const meeting=minute>=resume&&!recovering?appointment(id,day,wet,resume,close):null
 if(meeting&&(medicalLeave(c,meeting.other)||c.civic?.rescue?.id===meeting.other))meeting.cancelled=true
 const together=meeting&&!meeting.cancelled&&minute>=meeting.at&&minute<meeting.end
 const trip=recovering?null:sandDuty(c,id,day,minute,open,close,resume,weather)
 const game=trip&&!together&&minute>=trip.at?trip:undefined
 const breakAt=together?meeting:game||visit||(excursion?errandPoint('Cypress’te ziyaret',280.4,-100.13):errandPoint(...errand[eastern?(wet?10:8)+dayKey%2:dayKey%(wet?4:8)]))
 const name=registration?.plate
 const duty=p.club!=null?(floor(c.next/1440)===day?'Maç hazırlığı':wet?'Salon çalışması':'Takım idmanı'):
  roles[id]?.[wet?1:0]||p.place
 const key=recovering||minute<leave||minute>=back?'home':minute<open?'out':
  minute>=close?'back':together||game||pause&&minute>=lunch&&minute<resume?'break':'work'
 const target=key==='home'||key==='back'?home:key==='break'?breakAt:null
 const label={home:recovering?'Evde dinleniyor':'Evinde',out:'İşe gidiyor',back:'Eve dönüyor',break:breakAt.label,work:duty}[key]
 let following=key==='home'?leave:key==='out'?open:key==='break'?(together?meeting.end:game?game.end:resume):
  key==='back'?back:pause&&minute<lunch?lunch:meeting&&!meeting.cancelled&&minute<meeting.at?meeting.at:close
 const leavesForBeach=key==='work'&&trip&&minute<trip.at&&trip.at<following
 if(leavesForBeach)following=trip.at
 const activity=leavesForBeach?'Aster Plajı · Kumda 2’ye 2':key==='home'?'Evden çıkış':key==='out'||key==='break'?p.place:key==='back'?'Evinde':following===lunch?breakAt.label:following===meeting?.at?meeting.label:'Eve dönüş'
 const mode=car?'Otomobil · '+name:taxi?'Taksi · '+registrations.get(802).plate:bus?'27A · Dolmuş':'Yürüyüş'
 const shelter=rainRooms[id]&&errandPoint(duty,...rainRooms[id])
 return {id,p,day,minute,home,open,close,leave,back,key,label,wet,dayKey,target,breakAt,meeting,game,shelter,commute,mode,duty,
  next:recovering?{when:time(leave),at:(day+1)*1440+leave}:next(following),activity,eastern,recovering,excursion,motorist,retired,lunch,resume}
}
export function closestStop(p){
 let closest,d=Infinity
 for(const a of lineStops){
  const cost=hypot(p.x-a.x,p.z-a.z)
  if(cost<d){closest=a;d=cost}
 }
 return closest
}
export function chooseLine(from,to,always=false){
 const a=closestStop(from),b=closestStop(to)
 if(!a||!b||a===b)return
 const walk=hypot(to.x-from.x,to.z-from.z)
 const lead=hypot(from.x-a.x,from.z-a.z),tail=hypot(to.x-b.x,to.z-b.z)
 if(walk<18||!always&&lead+tail>walk*1.31)return
 return {at:a.i,to:b.i,distance:cityLoop.gap(a.d,b.d)}
}
