import {byId} from './cast-list.js'
import {clubs,cash,time} from './data.js'
import {schedule,away,opponent,fixtureInterval} from './fixtures.js'

export const trainStop=['stadium','Azure Arena · Aster Garı treni',0,-129.38]
export const gateGuests=[321,324,664,665,667]
export const seatPrice=85,tourPrice=25
export const venueName=c=>away(c)?clubs[opponent(c)][5]+' Stadı':'Azure Arena'
export const homeFixture=c=>{
 for(let round=c.round;round<7;round++){
  const fixture=schedule(round).find(([id])=>id===c.club)
  if(fixture)return {season:c.season,round,club:c.club,foe:fixture[1],at:c.next+(round-c.round)*fixtureInterval}
 }
}
export const gateMinutes=150
export const gatesOpen=c=>c.round<7&&c.date>=c.next-gateMinutes&&c.date<=c.next&&!away(c)
export function standFill(c,arriving=false){
 if(!arriving&&!gatesOpen(c))return 0
 const progress=Math.min(1,Math.max(0,1-(c.next-c.date)/gateMinutes))
 return progress*progress*(3-2*progress)
}
export const guestPass=c=>{
 const t=c.arena?.guest
 return t&&t.season===c.season&&t.club===c.club&&t.round>=c.round&&t.round<7&&
  t.at===c.next+(t.round-c.round)*fixtureInterval&&gateGuests.includes(t.id)&&
  Number.isInteger(t.round)&&!away(t)&&opponent(t)===t.foe?t:null
}
// One reserved place for the player’s guest, in the first row of the
// supporters' section. The same seat is used by the pitch presentation.
export const guestSeat=12
export function matchGuest(c){
 const pass=guestPass(c)
 if(pass&&pass.round===c.round&&!away(c))return pass
}
export const kickoff=date=>'Gün '+(Math.floor(date/1440)+1)+' · '+time(date)
export const tourPass=c=>c.arena?.tourDay===Math.floor(c.date/1440)
export const gateLabel=t=>t.gate+' · '+t.row+'. sıra · '+t.seat+'. koltuk'

export function issueTicket(c,id){
 const tour=id==='tour',match=homeFixture(c),price=tour?tourPrice:seatPrice
 if(c.place!=='arena')return 'Biletini Azure Arena gişesinden alabilirsin.'
 if(!tour){
  if(!match)return 'Bu sezon iç saha maçı kalmadı.'
  if(!gateGuests.includes(id))return 'Bir davetli seç.'
  if(guestPass(c))return 'Bu maç için zaten bir biletin var.'
 }else if(tourPass(c))return 'Tribün turu biletin bugün geçerli.'
 if(c.cash<price)return 'Bakiyen yetersiz.'
 c.cash-=price
 c.arena??={}
 if(tour)c.arena.tourDay=Math.floor(c.date/1440)
 else c.arena.guest={...match,id,gate:'A1',row:1,seat:guestSeat}
 const receipt=(tour?'Azure Arena · Tribün turu':byId.get(id).name+' · '+clubs[match.foe][0]+' maçı · '+gateLabel(c.arena.guest))+' · −'+cash(price)
 c.news.unshift(receipt);c.news.length=Math.min(16,c.news.length)
 return receipt
}

// A visit to the public concourse never starts a fixture. Attendance also
// resolves for skipped cinematics, substitutions and simulated matches.
export function attendFixture(c,result){
 const t=guestPass(c)
 if(!t||t.round!==c.round)return
 delete c.arena.guest
 const name=byId.get(t.id).name
 if(result.forfeit){
  c.cash+=seatPrice
  return name+' · Maç oynanmadı. Bilet bedeli iade edildi · +'+cash(seatPrice)
 }
 c.arena.last={...t,score:result.score.slice()}
 const reply=result.goals?'Golünü tam karşımda izledim!':result.score[0]>result.score[1]?'Son düdükten sonra tribün boşalmadı.':'Son düdüğe kadar adını bağırdık.'
 return name+' · “'+reply+' Davetin için sağ ol.”'
}

// The arena is the second stop. A player who travelled here has just
// stepped off the train. Keep that offset through saves and queue updates.
export function arenaTrainTime(c,date=c.date){
 const trip=c.civic?.express
 const origin=trip?.toArena?trip.date-1.3:16
 return date+30-origin%30
}

export function railError(c){
 if(c.place==='arena')return
 if(c.place!=='street'||c.riding||c.driving||c.swim)return 'Trene binmek için perona yürüyerek gel.'
 if(c.hand!=null)return 'Binebilmek için önce elini boşalt.'
 if(c.outing)return 'Önce buluşmayı tamamla.'
 if(c.next-c.date<12)return 'Maç başlamak üzere. Kulüpteki takım otobüsüne git.'
}
export function stadiumTrain(c,advance){
 const error=railError(c)
 if(error)return error
 const back=c.place==='arena'
 // Never strand a visitor when the clock has stopped at kickoff.
 const minutes=back?Math.max(0,Math.min(6,c.next-c.date)):6
 advance(c,minutes)
 ;(c.civic??={}).express={date:c.date,id:821,passengers:['player'],toArena:!back}
 Object.assign(c,back?{place:'street',x:0,z:-128.83,yaw:Math.PI}:{place:'arena',x:0,z:1.83,yaw:0})
 delete c.waypoint
}
