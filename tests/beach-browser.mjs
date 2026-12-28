import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {beachPlan,beachField,board} from '../src/beach-plans.js'

export async function sandBall(page,pic){
 const noCalls=process.argv.includes('--no-calls')
 const c=Object.assign(createCareer(),{date:noCalls?300:510,place:'street',x:board.x,z:board.z-1.16,yaw:Math.PI,climate:{season:0,sky:0}})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },c)
 await page.reload()
 await page.locator('[data-act="resume"]').first().click()
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await page.waitForTimeout(180)
 if(process.argv.includes('--week'))return week(page,pic)
 if(process.argv.includes('--walk-week'))return walkWeek(page,noCalls)
 const view=async(name,pos,target)=>{
  await page.evaluate(([pos,target])=>{
   const {cam,draw,setHUD}=inspectTown()
   setHUD()
   if(pos){cam.position.set(...pos);cam.lookAt(...target)}
   draw(performance.now(),false)
  },[pos,target])
  await pic(name,130)
 }
 const arrival=await page.evaluate(fast=>{
  const {world:w,c}=inspectTown()
  const beach=w.beachBall
  const list=()=>beach.current.map(o=>[o?.id,o?.x.toFixed(1),o?.z.toFixed(1),o?.agenda.plan.key,o?.agenda.step?.kind,o?.atStop,o?.ballPlaying,o?.q.root.visible])
  const morning=list(),at={}
  let tick=0
  if(fast)c.date=615
  while(c.date<(fast?618:625)){
   c.date+=.132
   w.update(.12,{},tick+=.12)
   for(const o of beach.current)if(o?.atStop&&o.agenda.plan.game)at[o.id]??=Math.floor(c.date)
  }
  return {morning,at,now:list(),playing:beach.pickup?.phase,spot:w.spot()?.id}
 },process.argv.includes('--fast'))
 console.log('Arrival',JSON.stringify(arrival))
 await view('sand-crossing',[-28.95,6.04,3.71],[-37.92,.79,11.47])
 await view('sand-entrance',[-42.62,1.72,17.48],[-43.3,1.24,21.92])
 await view('sand-overview',[-42.5,6.74,14.1],[-42.5,.8,24.3])
 assert.equal(arrival.spot,'beachBall')
 assert.deepEqual(Object.keys(arrival.at).map(Number),beachPlan(c).ids.sort((a,b)=>a-b))
 assert.ok(arrival.playing)
 const act=async name=>page.evaluate(name=>{
  const el=document.querySelector('#overlay [data-act="'+name+'"]')
  if(!el)throw Error(name+' missing in '+inspectTown().modal+': '+document.getElementById('overlay').textContent.slice(0,140))
  el.click()
 },name)
 const step=async duration=>page.evaluate(duration=>{
  const {updatePastime,draw}=inspectTown()
  updatePastime(duration)
  draw(performance.now(),false)
 },duration)
 const play=async side=>{
  await act('sand:start:'+side)
  await page.waitForTimeout(225)
  assert.equal(await page.evaluate(()=>inspectTown().world.pastime?.type),'sandBall')
  await step(.045)
 }
 await approachField(page,pic,act)
 await page.keyboard.press('Tab')
 await pic('sand-phone',140)
 await act('sand:board')
 await pic('sand-card',340)
 const headerWidth=await page.evaluate(()=>{
  const title=document.querySelector('.sandBoard h2')
  return title.offsetWidth/title.offsetHeight
 })
 assert.ok(headerWidth>3,'The beach headline should fit in a single row')
 await page.setViewportSize({width:375,height:716})
 await pic('sand-card-small',205)
 await page.setViewportSize({width:1080,height:675})
 await page.keyboard.press('Escape')
 await page.keyboard.press('e')
 await play(0)
 await pic('sand-kickoff',165)
 const kits=await page.evaluate(()=>{
  const {world:w}=inspectTown()
  return [w.player,...w.beachBall.current.map(o=>o.q)].map(q=>{
   const visible=[]
   q.root.traverse(o=>{if(o.isSkinnedMesh&&o.material.name.endsWith('_body')&&o.visible)visible.push(o.material.name)})
   return visible
  })
 })
 console.log('Sports layers',kits)
 assert.ok(kits.every(x=>x.length===1),'Changing clothes leaves a single skinned garment')
 await step(1.39)
 await page.keyboard.press('l')
 await step(.106)
 assert.equal(await page.evaluate(()=>inspectTown().world.pastime.game.passer?.id),0)
 await page.keyboard.down('w')
 await step(.42)
 await page.keyboard.up('w')
 await pic('sand-play',125)
 const before=await page.evaluate(()=>inspectTown().world.pastime.game.elapsed)
 await page.evaluate(()=>window.dispatchEvent(new Event('blur')))
 await step(.4)
 assert.equal(await page.evaluate(()=>inspectTown().world.pastime.game.elapsed),before)
 await pic('sand-pause',150)
 await page.keyboard.press('Escape')
 await step(.064)
 assert.ok(await page.evaluate(()=>!inspectTown().world.pastime.paused))
 await page.keyboard.press('Escape')
 await act('sand:leave')
 assert.equal(await page.evaluate(()=>inspectTown().c.sandGames),undefined)
 await page.keyboard.press('e')
 const seen=await page.evaluate(()=>inspectTown().world.beachBall.pickup?.clock||0)
 await play(-1)
 assert.ok(await page.evaluate(()=>inspectTown().world.pastime.game.clock)>seen)
 await act('sand:camera')
 await step(1.83)
 await pic('sand-watch',130)
 const watched=await page.evaluate(()=>inspectTown().world.pastime.game.clock)
 await act('sand:leave')
 assert.ok(await page.evaluate(()=>inspectTown().world.beachBall.pickup.clock)>=watched)
 await page.keyboard.press('e')
 await play(1)
 await step(1.36)
 await page.keyboard.down('Semicolon')
 await step(.22)
 await pic('sand-shot',125)
 await page.keyboard.up('Semicolon')
 await step(.052)
 assert.equal(await page.evaluate(()=>inspectTown().world.pastime.game.hero.shots),1)
 await page.setViewportSize({width:393,height:852})
 await page.waitForTimeout(180)
 await step(.22)
 await pic('sand-mobile',230)
 await crowdedBall(page)
 const stick=await page.locator('.sandStick').boundingBox()
 await page.mouse.move(stick.x+stick.width*.86,stick.y+stick.height*.51)
 await page.mouse.down()
 assert.ok(await page.evaluate(()=>inspectTown().world.pastime.game.control.x>.8))
 await page.mouse.up()
 assert.equal(await page.evaluate(()=>inspectTown().world.pastime.game.control.x),0)
 await page.mouse.click(...await page.evaluate(()=>{
  const b=document.querySelector('[data-sand="run"]').getBoundingClientRect()
  return [b.x+b.width/2,b.y+b.height/2]
 }))
 assert.equal(await page.evaluate(()=>inspectTown().world.pastime.game.control.run),false)
 await page.setViewportSize({width:724,height:366})
 await page.waitForTimeout(170)
 await step(.01)
 await pic('sand-landscape',195)
 await crowdedBall(page)
 await page.setViewportSize({width:1080,height:675})
 await page.waitForTimeout(165)
 await step(.8)
 const result=await page.evaluate(()=>{
  const {world,c,updatePastime}=inspectTown()
  const g=world.pastime.game
  const start=c.date
  g.step(130)
  updatePastime(.01)
  return {day:c.date,elapsed:c.date-start,score:g.score.slice().reverse(),round:c.sandGames?.rounds[0],modal:inspectTown().modal,
    free:world.beachBall.current.every(o=>!o.ballPlaying)}
 })
 console.log('Result',result)
 assert.equal(result.elapsed,22)
 assert.equal(result.modal,'sandScore')
 assert.deepEqual(result.round.score,result.score)
 assert.equal(result.round.side,1)
 assert.ok(result.free)
 await pic('sand-result',315)
 await act('sand:record:0')
 await pic('sand-record',210)
 assert.equal(await page.locator('.sandGoals li').count(),result.score[0]+result.score[1])
 assert.equal(await page.locator('.sandGoals li:last-child b').textContent(),result.score.join(' – '))
 await page.keyboard.press('Escape')
 assert.equal(await page.evaluate(()=>inspectTown().modal),'sandScore')
 await act('sand:again:0')
 await pic('sand-rematch',315)
 await act('sand:photo')
 await step(1.2)
 await pic('sand-studio',195)
 await act('sand:pose')
 await step(.47)
 await pic('sand-cheer',170)
 await act('sand:pose')
 await step(.54)
 await pic('sand-group',175)
 await act('sand:snap')
 await pic('sand-print',200)
 await act('coast:retake')
 await act('sand:film')
 await step(.21)
 await page.keyboard.press('e')
 await act('coast:saveShot')
 assert.equal(await page.evaluate(()=>inspectTown().modal),'sandScore')
 const save=await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.career')))
 assert.equal(save.sandGames.rounds[0].again,true)
 assert.equal(save.sandGames.played,1)
 assert.equal(save.goals,0)
 assert.equal(save.sandGames.rounds[0].picture,save.postcards.photos[0].id)
 assert.equal(save.postcards.photos[0].film,1)
 assert.match(save.postcards.photos[0].src,/^data:image\/jpeg;base64,/)
 await act('coast:frame:'+save.sandGames.rounds[0].picture)
 await pic('sand-album',230)
 await act('coast:pin:'+save.sandGames.rounds[0].picture)
 assert.equal(await page.evaluate(()=>inspectTown().c.postcards.pin),save.sandGames.rounds[0].picture)
 await page.keyboard.press('Escape')
 await page.evaluate(()=>inspectTown().action('contact:234'))
 await act('storyline:234:sand')
 await pic('sand-memory',320)
 await act('storyline:234:sandPlay')
 await pic('sand-goal-story',220)
 assert.ok((await page.locator('.theirWords').first().textContent()).length>20)
 assert.equal(await page.locator('[data-act="coast:frame:'+save.sandGames.rounds[0].picture+'"]').count(),1)
 await act('coast:frame:'+save.sandGames.rounds[0].picture)
 assert.equal(await page.evaluate(()=>inspectTown().modal),'shore')
 console.log('Beach arrival, neighbourhood pickup, phone, playing, passing, shooting, watching, exit, save and rematch passed')
 if(!process.argv.includes('--fast')){
  await page.keyboard.press('Escape')
  // Start a fresh page with exactly the save written by the game.
  await page.reload()
  await page.locator('[data-act="resume"]').first().click()
  await page.waitForSelector('#where')
  await page.waitForSelector('#fade',{state:'hidden'})
  await page.waitForLoadState('networkidle')
  await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await page.waitForTimeout(210)
  const recovered=await page.evaluate(()=>{
   const {world:w,c,advance}=inspectTown()
   const before=JSON.parse(JSON.stringify(c.sandGames))
   if(c.postcards.pin!==before.rounds[0].picture)throw Error('Lost framed photo')
   advance(c,1440+510-c.date)
   w.update(.023,{},.31)
   return {before,ids:w.beachBall.event.ids,kickoff:w.beachBall.event.minute,again:!!w.beachBall.event.repeat}
  })
  assert.deepEqual(recovered.before,save.sandGames)
  assert.deepEqual(recovered.ids,result.round.ids)
  assert.ok(recovered.again)
  assert.equal(recovered.kickoff,615)
  await page.keyboard.press('Tab')
  await act('story')
  const job=page.locator('.objectiveBook [data-act="sand:board"]')
  assert.match(await job.textContent(),/Omar ile rövanş.*10:15/)
  await pic('sand-plan',225)
  await act('sand:board')
  assert.equal(await page.locator('[data-act="sand:start:0"]').count(),0)
  await pic('sand-again',300)
  await play(1)
  assert.equal(await page.evaluate(()=>inspectTown().c.date),2055)
  await step(1.39)
  const rematch=await page.evaluate(()=>{
   const {world:w,c,updatePastime}=inspectTown()
   const g=w.pastime.game
   const p=g.players.map(p=>p.id)
   g.step(118)
   updatePastime(.01)
   return [p,c.sandGames.played,c.sandGames.rounds[0],w.beachBall.event.ids,c.date]
  })
  assert.deepEqual(rematch[0],[215,0,234,212])
  assert.equal(rematch[1],2)
  assert.ok(rematch[2].rematch)
  assert.deepEqual(rematch[3],result.round.ids)
  assert.equal(rematch[4],2077)
  await act('sand:record:0')
  await act('sand:record:1')
  assert.equal(await page.locator('[data-act="coast:frame:'+save.sandGames.rounds[0].picture+'"]').count(),1)
  await pic('sand-previous',215)
  await act('sand:record:0')
  await act('sand:return')
  assert.equal(await page.evaluate(()=>inspectTown().modal),'sandScore')
  await act('sand:record:0')
  await act('sand:record:1')
  await act('coast:frame:'+save.sandGames.rounds[0].picture)
  assert.equal(await page.evaluate(()=>inspectTown().modal),'shore')
  const source=await page.locator('#overlay .shorePicture').evaluate(async img=>{await img.decode();return img.src})
  assert.equal(source,save.postcards.photos[0].src)
  await page.keyboard.press('Escape')
  await page.evaluate(()=>inspectTown().action('story'))
  assert.equal(await page.locator('.objectiveBook [data-act="sand:board"]').count(),0,'Resolved rematch should leave the task list')
  console.log('Real save, wait until next kickoff, rematch lineup, results and history passed')
 }
}

async function crowdedBall(page){
 const overlaps=await page.evaluate(()=>{
  const s=inspectTown().world.pastime,g=s.game
  const old=g.players.map(({x,z})=>[x,z]),charge=g.control.power
  const problems=[]
  g.control.power=.68
  for(const z of [-2.5,0,2.5])for(const x of [-5,0,5]){
   for(const p of g.players){p.x=x+.01*p.i;p.z=z+.01*p.i}
   s.render()
   const labels=[...document.querySelectorAll('.sandPeople>div,.sandPower,.sandLive,.sandPause')].map(b=>b.getBoundingClientRect())
   for(const [i,b] of labels.entries()){
    if(b.left<0||b.top<0||b.bottom>innerHeight||b.right>innerWidth)problems.push([i,x,z,'off screen'])
    for(let k=0;k<i;k++){
     const a=labels[k]
     if(a.top<b.bottom&&a.bottom>b.top&&a.left<b.right&&a.right>b.left)problems.push([i,k,x,z])
    }
   }
  }
  g.control.power=charge
  for(const p of g.players)[p.x,p.z]=old[p.i]
  s.render()
  return problems
 })
 assert.deepEqual(overlaps,[],'Keep all names and the shot meter readable')
}

async function approachField(page,pic,act){
 const state=await page.evaluate(f=>{
  const {world:w,c,setHUD}=inspectTown()
  const path=w.routines.nav.route({x:-30,z:5},{x:-44.46,z:19.41})
  if(!path.some(p=>p[2]!=null)||path.some(p=>p[0]>-24))throw Error('No direct crossing at Riviera '+JSON.stringify(path))
  const {x,z}=w.beachBall.current[0].q.root.position
  const home={x:c.x,z:c.z,yaw:w.yaw}
  for(const sign of [-1,1]){
   c.x=f.x;c.z=f.z
   const netX=f.x+sign*(f.half+.304)
   if(w.can(netX,f.z))throw Error('Walked through a goal net')
   c.x=netX;c.z=f.z
   if(!w.can(netX-sign*.1,f.z))throw Error('No escape from an active goal')
  }
  if(!w.can(f.x,f.z))throw Error('The middle of the pitch should be walkable')
  c.x=x;c.z=z-.92;w.yaw=Math.PI
  setHUD()
  return {home,target:w.speaker()?.id,clock:w.beachBall.pickup.clock}
 },beachField)
 assert.equal(state.target,234)
 await page.keyboard.press('n')
 const talk=await page.evaluate(()=>{
  const {world:w,updateLife,draw,modal}=inspectTown()
  for(let i=0;i<8;i++)updateLife(.074)
  draw(performance.now(),false)
  return [modal,w.conversation?.i,w.beachBall.pickup.clock,!!w.beachBall.current[0].q.root.visible]
 })
 assert.deepEqual(talk,['resident','resident:234',state.clock,true])
 if(!await page.locator('[data-act="sand:board"]').count())await act('storyline:234:sand')
 await pic('sand-invitation',200)
 await act('sand:board')
 assert.equal(await page.evaluate(()=>!!inspectTown().world.conversation),false)
 await act('target:beachBall')
 assert.equal(await page.evaluate(()=>inspectTown().c.waypoint),'beachBall')
 await page.keyboard.press('m')
 assert.ok(await page.locator('[data-act="target:beachBall"]').count())
 await page.keyboard.press('Escape')
 await page.evaluate(home=>{
  const {c,world:w,setHUD,action,draw}=inspectTown()
  action('endRoute')
  c.x=home.x;c.z=home.z;w.yaw=home.yaw
  w.update(.041,{},.8)
  setHUD()
  draw(performance.now(),false)
 },state.home)
 console.log('Goal collision, on-field conversation, board route and map passed')
}

async function walkWeek(page,noCalls){
 if(noCalls)await page.evaluate(()=>{inspectTown().world.streets.medical.check=Infinity})
 const schedule=Array.from({length:7},(_,day)=>beachPlan({date:day*1440,climate:{sky:0}}))
 let firstMiss,played=0
 const detail=process.argv.includes('--walk-debug')
 for(const event of schedule){
  const result=await page.evaluate(({event,detail})=>{
   const {c,world:w}=inspectTown()
   const bf=w.beachBall,arrivals={},departed={},where={},status={},misses=new Set()
   // Start before Jules boards or finishes the 27A commute, even if
   // the match moves to a later morning slot.
   c.date=event.minute<720?event.day*1440+484:event.start-129
   w.weather.climate.reset(c)
   w.update(.04,{},1)
   let t=0,match=0
   const trace=[]
   while(c.date<=event.end+8){
    w.update(.12,{},t+=.12)
    if(bf.pickup)match++
    if(!bf.event.open)misses.add(bf.event.missing||bf.event.weather.label)
    for(const o of bf.current){
     if(!o)continue
     if(detail&&o.id===216){
      const step=[o.activity,o.agenda.step?.kind,o.aboard?w.streets.line.state.next:''].join('/')
      if(trace.at(-1)?.[3]!==step)trace.push([Math.floor(c.date%1440),Math.round(o.x),Math.round(o.z),step])
     }
     if(o.agenda.plan.game){
      departed[o.id]??=Math.floor(c.date%1440)
      if(o.atStop)arrivals[o.id]??=Math.floor(c.date%1440)
      if(!o.atStop)where[o.id]=[o.x.toFixed(2),o.z.toFixed(2),o.agenda?.step?.kind,o.activity,!!o.aboard]
     }
     if(o.atStop||o.ballPlaying)(status[o.id]??=new Set()).add(o.activity)
    }
    c.date+=.132
   }
   const missed=event.ids.filter(id=>arrivals[id]==null)
   const late=event.ids.filter(id=>arrivals[id]>event.minute)
   return {day:event.day,trace,match,departed,arrivals,missed,late,unavailable:[...misses],health:c.civic?.medicalLeave,
    activities:Object.values(status).map(set=>set.size),detail:missed.map(id=>where[id])}
  },{event,detail})
  console.log('Walking to kickoff',JSON.stringify(result))
  if(!noCalls&&result.unavailable.length){
   assert.ok(result.unavailable.every(id=>event.ids.includes(id)&&Math.floor(result.health?.[id]/1440)===event.day),'Missing player without a medical reason')
   assert.ok(!result.match&&result.missed.length===4,'Cancelled game still played')
  }else if(!result.match||result.missed.length||result.late.length)firstMiss??=result
  else played++
 }
 assert.equal(firstMiss,undefined,'Missed matchup '+JSON.stringify(firstMiss))
 assert.ok(played>=(noCalls?7:5),'Too many abandoned games')
}

async function week(page,pic){
 const e=Array.from({length:7},(_,day)=>beachPlan({date:day*1440,climate:{sky:0}}))
 const report=await page.evaluate(schedule=>{
  const {c,world:w}=inspectTown()
  const bf=w.beachBall,results=[]
  for(const event of schedule){
   c.date=event.start+2
   w.weather.climate.reset(c)
   w.update(.09,{},.31)
   const players=bf.current
   const describe=o=>{
    if(!o)return ['missing']
    const pos=o.agenda.post,dest=o.agenda.plan.game
    const path=dest?w.routines.nav.route(o.agenda.entry,dest):[]
    const length=path.reduce((s,p,i)=>{
     const q=path[i-1]
     return s+Math.hypot(p[0]-(q?q[0]:pos.x),p[1]-(q?q[1]:pos.z))
    },0)
    return [o.id,o.atStop,o.ballPlaying,path.length,Math.round(length),dest?.at,o.agenda.plan.key,!!o.aboard,o.sandKit]
   }
   const entered=players.map(describe)
   for(let i=0;i<3;i++)w.update(.12,{},.4)
   const active=!!bf.pickup
   const kit=players.map(o=>{
    const body=[]
    o?.q.root.traverse(m=>{if(m.isSkinnedMesh&&m.material.name.endsWith('_body')&&m.visible)body.push(m.material.name)})
    return body
   })
   c.date=event.end+2
   w.update(.12,{},.54)
   const left=players.every(o=>o&&!o.ballPlaying&&o.sandKit==null&&!o.agenda.plan.game)
   results.push({day:event.day,entered,active,left,kit})
  }
  return results
 },e)
 console.log('7-day field',JSON.stringify(report))
 for(const [day,result] of report.entries()){
  assert.deepEqual(result.entered.map(r=>r[0]),e[day].ids)
  assert.ok(result.entered.every(([id,arrived,plays,len])=>arrived&&plays&&len>0),'Missing roster or route '+day)
  assert.ok(result.active&&result.left,'Did not resume work on day '+day)
  assert.ok(result.kit.every(b=>b.length===1&&['f013_body','m301_body'].includes(b[0])),'Incomplete wardrobe '+day)
 }
 console.log('7 scheduled squads with sports clothes, public paths to the court and shift handoff passed')
 const phases=await page.evaluate(()=>{
  const {c,world:w}=inspectTown(),bf=w.beachBall
  return [[20,0],[45,1],[10,3]].map(([day,season])=>{
   c.climate={season}
   const at=minute=>{
    c.date=day*1440+minute
    w.weather.climate.reset(c)
    for(let i=0;i<9;i++)w.update(.09,{},.41)
    return {active:bf.active,pitch:bf.pitch?.root.visible,open:bf.event.open,
     roster:bf.current.map(o=>({id:o.id,waiting:o.agenda.plan.game?.waiting,
      ready:o.atStop,playing:!!o.ballPlaying,kit:o.sandKit!=null}))}
   }
   return [at(956),at(981),at(bf.event.minute+2)]
  })
 })
 for(const [wet,warmup,match] of phases){
  assert.ok(wet.open&&!wet.active&&!wet.pitch&&wet.roster.every(o=>o.waiting&&o.ready&&!o.playing&&!o.kit),JSON.stringify(wet))
  for(const clear of [warmup,match]){
   assert.ok(clear.active&&clear.pitch&&clear.roster.every(o=>o.ready&&!o.waiting&&o.playing&&o.kit),JSON.stringify(clear))
   assert.deepEqual(clear.roster.map(o=>o.id),wet.roster.map(o=>o.id))
  }
 }
 console.log('Rain, thunderstorms and snow · same four wait, warm up when clear, then kick off')
}
