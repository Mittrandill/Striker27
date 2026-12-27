import {title,box,btn,row} from './ui.js'
import {rules,penalties,totalDue} from './traffic-code.js'
import {byId} from './cast-list.js'
import {time,cash} from './data.js'
import {pay,day,available,record,update} from './career.js'
import {strain} from './training.js'

export function trafficDesk(c){
 const entries=penalties(c),due=totalDue(c)
 return title('Doğu Karakolu','Trafik bürosu')+
  row('Açık borç',cash(due))+
  (due?btn('payFines','Cezaları öde · '+cash(due),'primary'):'')+
  '<h3>Trafik kuralları</h3><p>Merkezde 30, doğu sahil yolunda 40 km/sa. Sağ şeritte ilerle. Kırmızıda çizgiden önce dur. Yayaya ve sirenle gelen ambulansa yol ver.</p>'+
  '<p>Şeridi ve yaya geçidini boş bırak. Günün ilk ihlalinde uyarı alırsın.</p>'+
  box('target:tower','Vine Katlı Otoparkı','Araç asansörüne yol tarifi')+
  '<h3>Son bildirimler</h3>'+
  (entries.length?entries.slice(0,8).map(t=>row('Gün '+(t.day+1)+' · '+time(t.at)+' · '+rules[t.kind][0]+
   '<small>'+byId.get(t.officer).name+'</small>',t.amount?cash(t.amount)+(t.paid?' ✓':''):'Uyarı')).join(''):'<p>Kayıtlı ihlal yok.</p>')
}
export function healthDesk(c,emergency,caseReport=''){
 const {reason}=strain(c)
 return title('Meridian Hastanesi',emergency?'Acil servis':'Hasta kabul')+
  row('Enerji',Math.floor(c.energy)+' / 100')+row('Su',Math.floor(c.water)+' / 100')+
  '<p>'+(reason||'Bugün antrenman öncesi kontrol yaptırabilirsin.')+'</p>'+
  (available(c,'hospital')?btn('consult','Muayene ve dinlenme · 25 dk','primary'):'<p>Bugünkü kontrolün tamamlandı.</p>')+
  (caseReport?'<h3>Ambulans</h3><p>'+caseReport+'</p>':'')+
  (emergency?box('target:hospital','Hasta kabule git','Ana giriş'):box('target:emergency','Acil servise git','Batı girişi · Ambulans'))+
  box('target:home','Evine dön','Yol tarifi')
}
export function consult(c){
 if(!available(c,'hospital'))return 'Bugünkü kontrolün tamamlandı.'
 const note=pay(c,0,25)
 if(note)return note
 update(c,{energy:21,water:32,food:12})
 c.awake=Math.max(0,(c.awake||0)-110)
 c.dates.hospital=day(c)
 return record(c,'Meridian · Kontrol tamamlandı · Enerji +21 · Su +32')
}
