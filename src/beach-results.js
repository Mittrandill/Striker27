import {advance,before,update,gain} from './career.js'
import {jot} from './diary.js'
import {time} from './data.js'
import {beachDate,beachPlan,beachState,board,challengeDay,firstName,gameMinutes,latestRound,pendingChallenge,rematchAt,teamNames} from './beach-plans.js'

// The first two places in the simulator always attack to the right. The
// invitation, noticeboard and career history use the original team names.
export function playingOrder(event,side){
 const [a,b,c,d]=event.ids
 return side===1?[c,d,a,b]:[a,b,c,d]
}
export const waitMinutes=(c,event)=>Math.max(0,event.start-c.date)
export const nearBoard=c=>c.place==='street'&&!c.driving&&!c.riding&&!c.swim&&Math.hypot(c.x-board.x,c.z-board.z)<=2.08

export function beachError(c,event=beachPlan(c)){
 if(!nearBoard(c))return 'Aster Plajı’nda tahta yolun sağındaki maç panosuna gel.'
 if(event.day!==beachDate(c)||!['soon','now'].includes(beachState(c,event)))return 'Bu maçın saati geçti. Panoya yeni programı astık.'
 if(c.outing)return 'Önce buluşmanı tamamla.'
 if(c.hand!=null)return 'Önce elindekini bırak.'
 if(waitMinutes(c,event)+gameMinutes>=before(c))return 'Kulüp maçı yaklaştı. Kulüpteki takım otobüsüne gitme vakti.'
 return ''
}
export function settleBeach(c,event,side,game){
 if(!game.done||event.day!==beachDate(c)||latestRound(c)?.day===event.day||
   !event.open||c.date<event.start||c.date>=event.end||before(c)<=gameMinutes)return
 const human=game.hero
 const book=c.sandGames??={rounds:[],played:0,wins:0,draws:0,goals:0,assists:0}
 const [a,b]=game.score
 // Save the scoring sequence in noticeboard order. A player who joined
 // Mercan saw the opposite left/right orientation on their match camera.
 const timeline=game.goals.map(g=>({
  side:g.side^+(side===1),at:Math.round(g.at),id:g.id,range:g.range,wide:g.wide,
  ...(g.own?{own:true}:{}),...(g.assist!=null?{assist:g.assist}:{})
 }))
 const round={day:event.day,ids:event.ids.slice(),score:side===1?[b,a]:[a,b],side:human?side:-1,
  goals:human?.goals||0,assists:human?.assists||0,passes:human?.passes||0,at:Math.floor(c.date),
  timeline,shots:game.players.map(p=>[p.id,p.shots]),rematch:!!event.repeat,decisive:a!==b?game.goals.findLast(g=>g.side===+(b>a))?.id:null}
 if(event.repeat)event.repeat.resolved=human?'played':'watched'
 advance(c,gameMinutes)
 if(human){
  book.played++;book.wins+=+(a>b);book.draws+=+(a===b)
  book.goals+=round.goals;book.assists+=round.assists
  const xp=4+2*round.assists+round.goals+(a>b?3:0)
  update(c,{energy:-5,water:-5,mood:a>b?7:4})
  gain(c,xp)
  round.xp=xp
  for(const p of game.players){
   if(p.id>=320&&p.id<=325){
    const i=p.id-320
    c.bonds[i]=Math.min(100,c.bonds[i]+(p.side===0?2:1))
   }
  }
 }else update(c,{mood:2})
 book.rounds.unshift(round)
 book.rounds.length=Math.min(8,book.rounds.length)
 jot(c,'shirt',event.repeat?'Aster’de rövanş':'Kumda 2’ye 2',scoreText(round)+(human?
  ' · Takım arkadaşım '+firstName(event.ids[side*2])+' · '+human.goals+' gol, '+human.assists+' asist':' · Kenardan izledim.'))
 return round
}
export const scoreText=round=>teamNames[0]+' '+round.score.join(' – ')+' '+teamNames[1]
export const challengeTime=(c,day)=>!Number.isInteger(day)?'':(day===beachDate(c)?'Bugün':day===beachDate(c)+1?'Yarın':'Gün '+(day+1))+' · '+time(rematchAt)
export function askAgain(c,day){
 const r=latestRound(c)
 if(!r||r.day!==day||beachDate(c)!==day||r.side<0||r.again||pendingChallenge(c))return false
 const when=challengeDay(c,r)
 if(!Number.isInteger(when))return false
 const start=when*1440+rematchAt
 if(c.next>=start&&c.next<=start+gameMinutes)return false
 r.again=true;r.againOn=when
 jot(c,'people','Rövanş için sözleştik','Aster Plajı · Gün '+(when+1)+' · '+time(rematchAt)+' · '+firstName(r.ids[2*r.side])+' ile aynı takımdayım.')
 return true
}
