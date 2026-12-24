// Pitch coordinates in metres from halfway. Shirt slots stay stable
// across systems so a career role always controls the same player.
const back=[[0,50],[-24,31],[-9,34],[9,34],[24,31]]
export const systems=[
 {name:'4-3-3',title:'Geniş hücum',hint:'Kanatlar çizgiye açılır. Bekler hücuma bindirir.',
  spots:[...back,[-15,17],[14,17],[0,11],[-21,6],[21,6],[0,.4]]},
 {name:'4-2-3-1',title:'Çift ön libero',hint:'İki ön libero merkezi korur. Oyun kurucu forvetin arkasına sokulur.',
  spots:[...back,[-8,22],[8,22],[0,10],[-21,10],[21,10],[0,.4]]},
 {name:'4-4-2',title:'Çift forvet',hint:'İki forvet ceza sahasına koşar. Kanatlar savunmada orta sahaya döner.',
  spots:[...back,[-8,17],[8,17],[-9,3],[-23,17],[23,17],[0,.4]]}
]
export const clubSystem=club=>[0,2,1,0,1,2,1,0][club]??0
export const selectedSystem=c=>Number.isInteger(c.formation)&&systems[c.formation]?c.formation:0
export const roleSlot=role=>[10,8,7][role]??10
