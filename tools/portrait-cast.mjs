import {familyCast} from '../src/farm-life.js'
import {footballer} from '../src/squad.js'
import {clubs} from '../src/data.js'
import {portraitCasting} from '../src/residents.js'

export function portraitCast({id,club,slot}){
 if(club==null){
  const actor=id>=731&&id<=733?familyCast(id-731):portraitCasting(id)
  return {street:true,skin:1,hair:0,...actor}
 }
 const p=footballer(club,slot)
 return {identity:p.id,num:p.number,name:p.name.split(' ').at(-1),gloves:!slot,
  club:clubs[club][1],pattern:club,shirt:slot?clubs[club][2]:'#ffb617',trim:slot?clubs[club][3]:'#07162b',
  hair:p.hair,skin:p.skin,height:p.height,mass:p.mass}
}
