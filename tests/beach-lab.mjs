import assert from 'node:assert/strict'
import {beachPlan,gameSeconds,goalLimit} from '../src/beach-plans.js'
import {playingOrder} from '../src/beach-results.js'
import {SandFootball} from '../src/beach-football.js'

// Two complete rotations, both colours. The controllers only see the
// current players and ball. They never modify a score, position or timer.
const games=84
function sample(mode){
 let wins=0,draws=0,home=0,away=0,goals=0,assists=0,passes=0,seconds=0
 for(let i=0;i<games;i++){
  const e=beachPlan({date:i*1440,climate:{sky:0}})
  const g=new SandFootball(playingOrder(e,i%2),{human:mode!=='local',seed:259+i*357+e.ids[0]*7,ability:62})
  let next=1.3
  const provider=mode==='provider',team=mode==='team'||provider
  for(let j=0;j<2000&&!g.done;j++){
   const a=g.control,p=g.hero
   if(p&&mode!=='idle'&&g.phase==='play'){
    if(g.owner===p){
     const mate=g.players[0]
     a.x=1;a.z=p.z<-.3?.2:p.z>.3?-.2:0;a.run=true
     if(provider){
      if(g.age>.28)g.action('pass',true)
     }else if(team&&g.age<.18&&p.x<1.48&&mate.x>p.x-2.5&&g.assist!==mate)g.action('through',true)
     else if(g.clock>next){
      if(a.held){a.z=i%3-1;g.action('shoot',false);next=g.clock+.4}
      else{g.action('shoot',true);next=g.clock+.18}
     }
    }else if(mode==='shoot')a.x=a.z=0
    else{
     const dx=g.ball.x-p.x,dz=g.ball.z-p.z,dist=Math.hypot(dx,dz)
     a.x=dx/(dist||1);a.z=dz/(dist||1)
     if(team&&g.owner?.side===0){a.x=1;a.z=p.z< -1?.5:-.4}
     if(dist<.9&&!p.rest&&(!team||g.owner?.side!==0))g.action('shoot',true)
     if(!provider&&g.owner?.side===0&&g.age>.41&&(!team||p.x>g.owner.x+1))g.action('pass',true)
    }
   }
   g.step(.06)
  }
  assert.ok(g.done&&g.elapsed<=gameSeconds&&Math.max(...g.score)<=goalLimit)
  wins+=g.score[0]>g.score[1];draws+=g.score[0]===g.score[1]
  home+=g.score[0];away+=g.score[1];seconds+=g.elapsed
  goals+=g.hero?.goals||0;assists+=g.hero?.assists||0;passes+=g.hero?.passes||0
 }
 return {games,wins,draws,home,away,goals,assists,passes,seconds:+(seconds/games).toFixed(1)}
}
const results=Object.fromEntries(['idle','shoot','press','team','provider','local'].map(mode=>[mode,sample(mode)]))
console.table(results)
const {idle,shoot,press,team,provider,local}=results
assert.equal(idle.goals+idle.assists+idle.passes,0)
assert.ok(shoot.goals>0&&press.wins>shoot.wins&&press.wins>idle.wins)
assert.ok(press.wins<.94*games,'Chasing every ball should leave room for the other team to score')
assert.ok(team.passes>games&&team.goals>0&&team.wins>idle.wins)
assert.ok(provider.goals===0&&provider.assists>0&&provider.passes>games,'Teammates must be able to finish a pass')
assert.ok(local.home>=local.away*.67&&local.away>=local.home*.67,'Neither end should dominate')
assert.ok(local.seconds>18&&local.seconds<gameSeconds)
