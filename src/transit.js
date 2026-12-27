import {byId} from './cast-list.js'
import {servicePlates} from './transport.js'
import {pay} from './career.js'

// The shuttle stops on the avenue and outside the station concourse.
// Keep both arrivals in the clear strip in front of the departure signs.
export function ride(c,id,world){
 const error=pay(c,0,5)
 if(error)return error
 const toStation=id==='bus'
 const [x,z,yaw]=toStation?[0,-120,0]:[-36,-51.7,Math.PI]
 Object.assign(c,{x,z,yaw})
 const passengers=['player']
 if(world?.companion)passengers.push(world.companion.id)
 ;(c.civic??={}).shuttle={date:c.date,id:820,plate:servicePlates[820],passengers,toStation}
 if(world){
  world.ready=false
  world.jump=world.pace=0
  world.yaw=yaw
  world.player.root.rotation.y=Math.PI-yaw
  const friend=world.companion
  if(friend){
   friend.x=x-.85;friend.z=z
   friend.q.root.position.set(friend.x,0,z)
   friend.q.root.rotation.y=Math.PI-yaw
   c.positions[friend.i]=[friend.x,z,Math.PI-yaw]
   world.trail.length=0
  }
 }
 return (toStation?'Aster Garı':'Pine Yolu')+' · '+byId.get(820).name+' · 27G ile 5 dakika'
}
