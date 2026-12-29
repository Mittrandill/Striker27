import {title,btn,row,box,icon,standTicket} from './ui.js'
import {clubs,cash} from './data.js'
import {byId} from './cast-list.js'
import {backgrounds} from './backgrounds.js'
import {bearing,routeLength} from './wayfinding.js'
import {outfit,owns,wearing} from './wardrobe.js'
import {portals} from './ground-plan.js'
import {gateGuests,gateLabel,kickoff,guestPass,tourPass,seatPrice,tourPrice,homeFixture,railError,venueName} from './match-day.js'
import {opponent} from './fixtures.js'
import {greeting} from './terrace-talk.js'

const route=(id,name,css='sub')=>btn('arena:route:'+id,name+icon('pin'),css)
const dayTrip='Tur biletini gün boyunca iki kapıda da kullanabilirsin.'
export function platformPanel(c){
 const back=c.place==='arena',error=railError(c)
 return title('Aster Ekspresi · Arthur Hale',back?'Aster Garı':'Azure Arena')+
 row('Yolculuk','6 dk · Ücretsiz')+
 (back?'<p>Garın içinden geçip 27G ile Pine Yolu’na dönebilirsin. Maça gideceksen kulübün otoparkı haritanda işaretlenecek.</p>':
 '<p>Gişeden bir yakınını iç saha maçına davet et, tribünü gez veya kulüp mağazasından forma al. Futbolcular maç günü kulüpten takım otobüsüyle gelir.</p>')+
 (error?'<p>'+error+'</p>'+btn('target:teamBus','Takım otobüsüne yol tarifi','primary'):btn('arena:train',back?'Gara dön':'Trene bin','primary'))
}
export function groundsGuide(c){
 const t=guestPass(c),fixture=homeFixture(c)
 const labels=['PERON','GİŞE','MAĞAZA','A1','B1','TAKIM']
 const u=Math.max(3,Math.min(97,50+c.x*1.22)),v=Math.min(73,Math.max(30,16+(c.z+30)*2.02))
 return title('Port Azure　/　Güney girişi','Azure Arena')+
 '<div class="arenaPlan">'+
 '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path fill="#53718a" d="M2 0H98V29H2Z"/><path fill="#162d38" d="M0 40H100V48H0Z"/><path fill="none" stroke="#effde4" stroke-width="1.2" stroke-dasharray="1.5 1.5" d="M30 40H36M64 40H70M30 44H36M64 44H70M30 48H36M64 48H70"/><path fill="none" stroke="#86b7aa" stroke-width="6" d="M1 67H13M17 67H27M39 67H44M56 67H61M73 67H83M87 67H99"/><path stroke="#7395a6" stroke-width="2" d="M0 91H100M0 98H100"/></svg>'+
 portals.map(([id,,x],i)=>'<button data-act="arena:route:'+id+'" style="left:'+(50+x*1.22)+'%;top:'+(i?17:87)+'%">'+labels[i]+'</button>').join('')+
 '<i aria-label="Konumun" style="left:'+u+'%;top:'+v+'%"></i></div>'+
 '<p>Yol tarifi için bir nokta seç. Yeşil işaret senin konumun.</p>'+
 (t?standTicket(t):fixture?row('İç saha · '+clubs[fixture.foe][0],kickoff(fixture.at)):'')+
 (tourPass(c)?row('Tribün turu','Bugün geçerli'):'')+
 route('railReturn','Aster Garı’na dönüş peronu')+
 '<p>Takım otobüsü maç günü kulüp otoparkından kalkar. Kendi maçın için bilete ihtiyacın yok.</p>'
}
export function ticketDesk(c,select=false){
 const t=guestPass(c),fixture=homeFixture(c)
 if(select&&!t&&fixture)return title('Maç bileti · '+cash(seatPrice),'Kimi davet edelim?')+
  row(clubs[fixture.foe][0],kickoff(fixture.at))+
  gateGuests.map(id=>box('arena:invite:'+id,byId.get(id).name,byId.get(id).job,cash(seatPrice))).join('')+
  btn('arena:desk','Gişeye dön','link')
 return title('Gişe 01 · Finn Bauer','Biletler')+
  (t?standTicket(t)+'<p>Davetin ulaştı. '+byId.get(t.id).name+' A1 kapısından girecek. Bileti telefonunda Fikstür’den de görebilirsin.</p>':
   fixture?row('İç saha · '+clubs[fixture.foe][0],kickoff(fixture.at))+
   '<p>Batı tribününde bir koltuk ayırabilirim. Bilet davetlinin adına kesilir.</p>'+
   btn('arena:choose','Maç bileti al · '+cash(seatPrice),'primary'):
   '<p>Bu sezonun iç saha maçları bitti. Tribün turu yapabilirsin.</p>')+
  '<h3>Tribün turu</h3><p>'+dayTrip+'</p>'+
  (tourPass(c)?route('gateA','Biletim var · A1 kapısına git','primary'):btn('arena:tourPass','Tur bileti al · '+cash(tourPrice),'sub'))+
  row('Bakiye',cash(c.cash))
}
export function supporterShop(c){
 const kit=outfit('support'),owned=owns(c,kit),on=wearing(c)===kit.id
 const club=clubs[owned?c.supportClub??c.club:c.club]
 return title('Kulüp mağazası · Celia Duarte',kit.name)+
 '<div class="standShirt" style="--cloth:'+club[2]+';--edging:'+club[3]+'"><div><span>'+club[1]+'</span>27</div></div>'+
 row('Kulüp',club[0])+'<p>'+kit.description+' Dolabında saklanır.</p>'+
 (on?row('Durum','Üzerinde'):btn('arena:wear',owned?'Formayı giy':'Satın al ve giy · '+cash(kit.price),'primary'))+
 (owned?route('gateB','Doğu tribününe yol tarifi'):'')+row('Bakiye',cash(c.cash))
}
export function teamPanel(c){
 return title('Takım girişi','Oyuncu karşılama')+
  row(venueName(c),kickoff(c.next))+row(clubs[c.club][0],clubs[opponent(c)][0])+
  '<p>Maç günü önce kulüp tesislerinde buluşuyoruz. Soyunma odasında hazırlan, taktik konuşmasından sonra Ronan’la otobüse bin.</p>'+
  route('railReturn','Dönüş peronuna git','primary')
}
export function gatePanel(c,id){
 const t=guestPass(c)
 return title('Azure Arena　/　Turnike',id==='gateA'?'A1 · Batı tribünü':'B1 · Doğu tribünü')+
  (t?row(byId.get(t.id).name,gateLabel(t)):'')+
  (tourPass(c)?'<p>'+dayTrip+'</p>'+btn('arena:visit','Bileti okut ve tribüne çık','primary'):
   '<p>Tribünden sahayı görmek için gişeden bir tur bileti al. Taraftarlar maç biletleriyle buradan giriyor.</p>'+route('tickets','Gişeye git','primary'))
}
export function tourControls(t){
 const view=[t.gate==='gateA'?'A1 · Batı tribünü':'B1 · Doğu tribünü','Kale arkası','Üst tribün','Dış cephe · A D veya sürükle'][t.view]
 return '<div id="sequence" class="terraceVisit"><strong>'+view+'</strong>'+
  btn('arena:nextView','Yer değiştir　<kbd>← →</kbd>','glass')+btn('close','Çık　<kbd>E</kbd>','glass')+'</div>'
}
export function groundChat(c,o,reply){
 const person=byId.get(o.id),[city,origin,goal]=backgrounds[o.id]
 const counter=o.id===805?'tickets':o.id===214?'supportShop':''
 return title(person.job+' · '+city,person.name)+'<p class="chat">'+(reply===1?origin:reply===2?goal:greeting(c,o))+'</p>'+
  (counter?route(counter,o.id===805?'Biletlere bak':'Formaya bak','primary'):'')+
  (reply!==1?btn('arena:past:'+o.id,'Hikâyeni anlatsana.','answer'):'')+
  (reply!==2?btn('arena:plan:'+o.id,'Bundan sonra ne yapmak istiyorsun?','answer'):'')+
  btn('close','Görüşürüz','link')
}
export function groundHeading(w){
 const {c,grounds:g}=w
 const goal=w.hot.find(o=>o.id===g.destination)
 const route=goal&&w.paths.localRoute(c.x,c.z,goal)
 const a=route&&bearing(route[0],route[1])-w.yaw
 const pointer=route?'<div class="wayTo"><span>'+goal.name.split(' · ')[0]+'</span><strong>'+Math.round(routeLength(route))+' m</strong>'+
  '<i><svg viewBox="0 0 24 24" style="transform:rotate('+a+'rad)"><path fill="currentColor" d="M12 1 21 22 12 17 3 22Z"/></svg></i></div>':''
 return pointer+btn('arena:guide',icon('pin')+'Stat rehberi · M','nextSet')+
  (c.next-c.date<=90?'<small class="warning">Maç yaklaştı · Kulübe dön</small>':'<small>Gişe solda · Mağaza sağda</small>')
}
