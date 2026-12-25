// Pitch coordinates in metres from halfway. Shirt slots stay stable
// across systems so a career role always controls the same player.
const back=[[0,50],[-24,31],[-9,34],[9,34],[24,31]]
const three=[[0,50],[-13,32],[0,35],[13,32]]
const front=[[21,6],[0,.4]]
const pair=[[9,4],[0,.4]]
// The order of the jobs follows the shirt slots, including when the shape
// changes during open play. Never replace the footballer being controlled.
function formation(name,title,hint,spots,jobs){
 const roles=['gk',...jobs.split(' ')]
 const partner=roles.indexOf('ss')
 return {name,title,hint,spots,roles,trio:roles.filter(r=>r==='cb').length===3,pair:partner!==-1,
  partnerSide:partner===-1?0:Math.sign(spots[partner][0])}
}
export const systems=[
 formation('4-3-3','Geniş hücum','Kanatlar çizgiye açılır. Topa yakın bek bindirirken diğeri geride kalır.',
  [...back,[-15,17],[14,17],[0,11],[-21,6],...front],'fb cb cb fb cm cm am wing wing st'),
 formation('4-2-3-1','Çift ön libero','İki ön libero merkezi korur. Oyun kurucu forvetin arkasına sokulur.',
  [...back,[-8,22],[8,22],[0,10],[-21,10],[21,10],[0,.4]],'fb cb cb fb dm dm am wing wing st'),
 formation('4-4-2','Çift forvet','Bir forvet pas almaya yaklaşırken diğeri savunma arkasına koşar.',
  [...back,[-8,17],[8,17],[-9,3],[-23,17],[23,17],[0,.4]],'fb cb cb fb cm cm ss wide wide st'),
 formation('3-5-2','Kanat bekleri','Kanat bekleri çizgiyi kullanır. İki forvet ortalarda ön ve arka direği paylaşır.',
  [...three,[25,16],[-7,22],[7,22],[0,12],[-25,16],...pair],'cb cb cb wb dm dm am wb ss st'),
 formation('3-4-3','İçe kat eden kanatlar','Bekler genişlik verir. Kanatlar rakip bek ile stoper arasına koşar.',
  [[0,50],[-25,18],[-13,33],[13,33],[25,18],[0,35],[8,18],[-8,18],[-16,6],[16,6],[0,.4]],'wb cb cb wb cb cm cm wing wing st'),
 formation('4-1-4-1','Merkez perdesi','Ön libero stoperlerin önünü kapatır. İç oyunculardan biri hücuma geç katılır.',
  [...back,[0,24],[8,14],[-8,14],[-23,14],[23,14],[0,.4]],'fb cb cb fb dm cm cm wide wide st'),
 formation('4-3-1-2','Dar elmas','On numara iki forvete yaklaşır. Bekler sırayla çizgiye çıkar.',
  [...back,[0,24],[13,17],[0,10],[-13,17],...pair],'fb cb cb fb dm cm am cm ss st'),
 formation('5-3-2','Derin savunma','Bekler stoperlerin hizasına döner. Top kazanılınca iki forvet farklı koridorlara açılır.',
  [...three,[25,30],[0,21],[13,15],[-13,15],[-25,30],...pair],'cb cb cb wb dm cm cm wb ss st')
]
export const approaches=[
 {name:'Dengeli',hint:'Topa en yakın oyuncu baskı yapar, bir arkadaşı kademeye girer.'},
 {name:'Önde pres',hint:'Savunma öne çıkar. Top kaybında ikinci oyuncu kısa pas yolunu kapatır.'},
 {name:'Kontra',hint:'Takım geride daralır. Topu kazanınca boş kanala erken koşu başlar.'}
]
export const PRESS=1,COUNTER=2
export const clubSystem=club=>[7,2,1,3,4,5,6,0][club]??0
export const clubApproach=club=>[2,0,0,2,1,2,1,0][club]??0
export const selectedSystem=c=>Number.isInteger(c.formation)&&systems[c.formation]?c.formation:0
export const selectedApproach=c=>Number.isInteger(c.approach)&&approaches[c.approach]?c.approach:0
export const roleSlot=role=>[10,8,7][role]??10
export function positionName(system,slot){
 const flank=system.spots[slot][0]<0?'Sol':'Sağ'
 return {gk:'Kaleci',fb:flank+' bek',cb:'Stoper',dm:'Ön libero',st:'Santrfor',ss:'İkinci forvet',am:'Oyun kurucu',cm:flank+' iç',wing:flank+' kanat',wide:flank+' açık',wb:flank+' kanat beki'}[system.roles[slot]]
}
