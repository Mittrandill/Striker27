// Street-level entrances, vehicle lifts and triage share a single address.
// East of Olive Park, facing the inside of the Altis coastal bend.
export const bayCentre={x:149.86,z:-7.6}
export const centreGate={x:bayCentre.x+3.57,z:bayCentre.z+2.27}
export const liftWalk={x:bayCentre.x+3.61,z:bayCentre.z+3.18}
export const liftOperator={x:bayCentre.x+3.61,z:bayCentre.z+4.55}
export const liftRoad={x:161.4,z:bayCentre.z,yaw:Math.PI*.5,stop:5.27}
export const liftHeight=4.62
export const towerSlots=[]
for(const side of [-1,1])for(let floor=0;floor<3;floor++){
 const label=side===1?'C':'A'
 towerSlots.push({name:label+(floor+1),area:'Vine',x:bayCentre.x,z:bayCentre.z-3.44*side,
  yaw:0,length:5.66,width:2.93,floor,height:.09+2.26*floor})
}
export const cityLift={name:'B3',area:'Vine',...bayCentre,yaw:0,length:5.9,width:3.32,floor:2,height:liftHeight}
export const ambulanceBay={x:108.43,z:-29.266,yaw:Math.PI,length:6.59,width:2.52}
export const triage={x:110.15,z:-32.3}
export const frontDesk={x:116.22,z:-32.188}
export const precinct={x:38.516,z:-4.06}
export const civicStops=[
 ['tower','Vine Katlı Otoparkı',centreGate.x,centreGate.z],
 ['police','Doğu Karakolu',precinct.x,precinct.z],
 ['hospital','Meridian Hastanesi',frontDesk.x,frontDesk.z],
 ['emergency','Meridian · Acil servis',triage.x,triage.z]
]
export const inPolice=(x,z)=>x>35.64&&x<40.343&&z> -10.4&&z<-.82
export const inHospital=(x,z)=>x>103.82&&x<121.49&&z> -35.35&&z<(x<112.65?-31.37:-29.94)
export const byLift=(x,z)=>Math.abs(z-bayCentre.z)<1.67&&Math.abs(x-bayCentre.x)<4.03
export function civicDistrict(x,z){
 if(inHospital(x,z))return x<112.65?'Meridian · Acil servis':'Meridian Hastanesi'
 if(inPolice(x,z))return 'Doğu Karakolu'
 if(Math.abs(z-bayCentre.z)<5.16&&x>bayCentre.x-3.09&&x<bayCentre.x+4.65)return 'Vine Katlı Otoparkı'
}
export const liftApron=(x,z)=>x>bayCentre.x+4&&Math.abs(z-bayCentre.z)<3.7
