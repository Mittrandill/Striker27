// Local metres. +X is forward and +Z is the passenger side on a LHD car.
// Steering column centre, inclination, rim radius and driver's eye are
// measured separately, including the right-hand-drive Mini.
export const cars={
 m4:{name:'M4 Coupé',trim:'Spor kokpit · Çift kadran ve yol bilgisayarı',index:1,
  length:4.794,width:1.9,base:2.85,wheel:[.347,.912,-.375,.365,.17],eye:[-.073,1.152,-.375],
  seat:[.058,1.118,-.379],head:[2.19,.691,.648],tail:[-2.27,.9,.691],
  door:[.8,.84,1.31],mirror:[.51,1,.945],glass:[.906,1.012,.88,.49,.217,.052,1]},
 w212:{name:'E Serisi',trim:'Ceviz kaplama · Üç kadran ve analog saat',index:5,
  length:4.87,width:1.86,base:2.87,wheel:[.318,.861,-.36,.3,.171],eye:[-.125,1.131,-.36],
  seat:[.052,1.151,-.36],head:[2.175,.709,.648],tail:[-2.329,.826,.667],
  door:[.81,.87,1.04],mirror:[.53,1.012,.965],glass:[1.01,1.01,.87,.55,.207,.037,1]},
 mini:{name:'Mini',trim:'Sağdan direksiyon · Ahşap çember ve orta gösterge',index:0,
  length:3.054,width:1.41,base:2.03,wheel:[.333,.801,.319,.555,.162],eye:[-.114,1.063,.319],
  seat:[.027,1.095,.314],head:[1.458,.586,.492],tail:[-1.423,.484,.548],
  door:[.59,.655,.92],mirror:[.522,.91,.71],glass:[.72,.86,.29,.397,.12,.024,.82]},
 fiat:{name:'Fiat 500',trim:'Fildişi direksiyon · Mint konsol ve yuvarlak hız saati',index:4,
  length:2.97,width:1.39,base:1.84,wheel:[.38,.815,-.25,.47,.156],eye:[-.09,1.063,-.25],
  seat:[.103,1.102,-.259],head:[1.397,.578,.409],tail:[-1.358,.539,.558],
  door:[.556,.604,.928],mirror:[.494,.925,.574],glass:[.687,.883,.254,.376,.14,.026,.72]}
}
export function spec(p){
 return Object.hasOwn(cars,p?.model)?cars[p.model]:cars.m4
}
export function windshieldPoint(car,z,h){
 const [x,y,run,rise,curve,fall]=car.glass
 return [x-h*run-curve*z*z,y+h*rise-.05*h*h-fall*z*z,z]
}
