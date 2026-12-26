// An umbrella is part of the player's everyday kit. An older save gets
// the harbour blue one and can switch colours or leave it at home.
export const canopies=['Evde bırak','Lacivert','Nar çiçeği','Adaçayı']
export const canopy=c=>Number.isInteger(c.umbrella)&&canopies[c.umbrella]?c.umbrella:1

// Match the particle shader's nearest-neighbour sample at the actor's feet.
// A roof also keeps a rider dry when rolling through a covered forecourt.
export function sheltered(roof,x,z){
 if(!roof)return false
 const i=Math.floor((x+192)*roof.height/384),j=Math.floor((z/384+.5)*roof.height)
 return i>=0&&j>=0&&i<roof.width&&j<roof.height&&roof.data[j*roof.width+i]>0
}

// Rain darkens fabric over time. After leaving the water the same garment
// dries down to the rain equilibrium instead of instantly turning dry.
export function dampness(current,dt,daylight,rain,cover=0,jacket=false){
 const wet=Math.min(1,Math.max(0,current||0))
 const target=.975*rain*(1-cover)*(jacket?.216:1)
 if(target>wet)return target+(wet-target)*Math.exp(-dt*.084)
 return Math.max(target,wet-dt*(.014+.011*daylight))
}
