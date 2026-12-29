import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {seatPrice,tourPrice} from '../src/match-day.js'
import {outfit} from '../src/wardrobe.js'

export async function stadiumTrip(page,pic){
 const quality=process.argv.includes('--low')?0:process.argv.includes('--ultra')?2:1
 const away=process.argv.includes('--away')
 const c=Object.assign(createCareer(),{place:'street',x:28,z:-3.34,round:away?0:1,date:3833,trust:93,climate:{season:1,sky:0}})
 await page.evaluate(({c,quality})=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality,sound:false,adaptive:false,seconds:120}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{c,quality})
 const tap=k=>page.keyboard.press(k)
 const press=id=>page.locator('[data-act="'+id+'"]').first().click()
 const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.career')))
 const stage=name=>page.waitForFunction(name=>inspectTown().modal===name,name)
 async function ready(place){
  await page.waitForFunction(place=>inspectTown().world?.c.place===place&&document.querySelector('#where')&&document.querySelector('#fade').hidden,place,{polling:150})
  await page.waitForLoadState('networkidle')
  console.log('Arrived at',place,await page.locator('#where').innerText())
 }
 async function resume(place){
  await page.reload()
  await press('resume')
  await ready(place)
 }
 async function go(id){
  await page.evaluate(id=>{
   const {world:w,c,setHUD,destinations}=inspectTown()
   const spot=w.hot.find(s=>s.id===id)
   const point=destinations.find(([k])=>k===id)
   const x=spot?.x??point?.[2],z=spot?.z??point?.[3]
   if(id==='teamBus'){
    // The parking apron is behind a valid club card reader.
    Object.assign(c,{x:-62.786,z:-54})
    w.yaw=-Math.PI/2;w.ready=false
    for(let j=0;j<51;j++)w.update(.039,j<22?{}:{KeyW:true},w.clock+.039)
    if(c.x>=-64)throw Error('Club card crossing failed')
   }
   if(!w.can(x,z))throw Error('Blocked '+id+' '+[x,z])
   Object.assign(c,{x,z});Object.assign(w,{yaw:id==='teamBus'?-1.57:id==='railReturn'?Math.PI:0,ready:false})
   w.player.root.rotation.y=Math.PI-w.yaw
   w.update(.025,{},w.clock);setHUD()
   if(w.spot()?.id!==id)throw Error('Expected '+id+' near '+[x,z]+', got '+w.spot()?.id)
  },id)
 }
 const shot=(name,t=313)=>pic('grounds-'+(away?'away-':'')+name,t)
 await resume('street')
 await tap('e');await stage('gallery')
 assert.equal(await page.locator('[data-act="startmatch"]').count(),0)
 await tap('Escape')
 await shot('lumen')
 await go('station')
 await go('stadium')
 await shot('platform')
 await tap('e');await stage('express')
 await press('arena:train');await ready('arena')
 assert.equal((await saved()).civic.express.id,821)
 const doors=await page.evaluate(()=>{
  const {T,scene}=inspectTown()
  const train=scene.children.find(o=>o.userData.ownerId===821)
  const toward=train.localToWorld(new T.Vector3(0,0,1.473))
  return {platform:toward.z<train.position.z,parked:train.position.x===0,
   open:train.children.filter(o=>Math.abs(Math.abs(o.position.x)-.748)<.003).length}
 })
 assert.deepEqual(doors,{platform:true,parked:true,open:2})
 await shot('arrival')
 await tap('m');await stage('guide');await shot('guide')
 await press('arena:route:tickets')
 await go('tickets')
 await tap('n');await stage('fanTalk')
 await press('arena:past:805')
 await press('arena:plan:805')
 await press('arena:route:tickets');await stage('tickets')
 await press('arena:choose');await press('arena:invite:321')
 const ticket=await saved()
 assert.equal(ticket.cash,c.cash-seatPrice)
 assert.equal(ticket.arena.guest.round,1)
 assert.equal(ticket.arena.guest.id,321)
 await press('arena:tourPass')
 await shot('ticket',953)
 await tap('Escape')
 await go('supportShop')
 await tap('n');await stage('fanTalk')
 await press('arena:route:supportShop');await stage('supportShop')
 await press('arena:wear');await stage('')
 const dressed=await saved()
 assert.equal(dressed.cash,c.cash-seatPrice-tourPrice-outfit('support').price)
 assert.equal(dressed.outfit,'support')
 await shot('shirt')
 await resume('arena')
 assert.equal(await page.evaluate(()=>inspectTown().c.outfit),'support')
 await go('gateA');await tap('e');await press('arena:visit');await stage('tour')
 await shot('west')
 await tap('ArrowRight');await shot('behind')
 await tap('ArrowLeft');await tap('e');await stage('')
 await go('teamDoor');await tap('e');await stage('teamDoor')
 assert.equal(await page.locator('[data-act="startmatch"]').count(),0)
 await tap('Escape')
 await go('railReturn');await tap('e');await press('arena:train')
 await ready('street')
 assert.equal((await saved()).waypoint,'teamBus')
 await tap('Tab');await press('league')
 assert.match(await page.locator('.standTicket').innerText(),/Sofia Laurent/)
 await shot('phone')
 await press('target:teamBus');await stage('')
 await go('teamBus');await tap('e');await stage('lineup')
 await press('prepareMatch');await stage('briefing')
 await press('skipBrief');await stage('departure')
 assert.equal(await page.evaluate(()=>inspectTown().c.outfit),'kit')
 await shot('boarding',532)
 await page.waitForFunction(()=>inspectTown().world?.arriving&&document.querySelector('#fade').hidden,null,{polling:50})
 const trip=await page.evaluate(()=>{
  const {c,world:w}=inspectTown()
  return {driver:c.civic.teamTrip.driver,plate:c.civic.teamTrip.plate,roster:c.civic.teamTrip.passengers,
   joined:w.grounds.bus.userData.passengerIds,venue:w.grounds.name,spectators:w.grounds.crowd.schedule.map(t=>t.id)}
 })
 assert.equal(trip.driver,817)
 assert(trip.plate&&trip.roster.includes('player')&&trip.roster.includes(323))
 assert.deepEqual(trip.roster,trip.joined)
 if(away)assert.notEqual(trip.venue,'Azure Arena')
 else{
  assert.equal(trip.venue,'Azure Arena')
  assert.equal(trip.spectators.filter(id=>id===321).length,1)
 }
 await shot('bowl',220)
 await page.waitForFunction(()=>inspectTown().world?.grounds?.bus?.position.x<6.12)
 await shot('coach',159)
 await page.waitForFunction(()=>inspectTown().world?.grounds?.party?.[1].q.root.visible)
 await shot('players',975)
 // The scoreboard stays hidden throughout the walk-out. Wait for the
 // scene to mount so we can inspect the spectator cut before kickoff.
 await page.waitForSelector('#score',{state:'attached'})
 await page.waitForSelector('#fade',{state:'hidden'})
 assert.equal(await page.evaluate(()=>inspectTown().match.isAway),away)
 assert.equal((await saved()).civic.teamTrip.venue,trip.venue)
 if(away)assert.equal(await page.evaluate(()=>inspectTown().match.guest?.id),undefined)
 else{
  assert.equal(await page.evaluate(()=>inspectTown().match.guest?.id),321)
  await page.waitForFunction(()=>inspectTown().field.familyView,null,{timeout:33000})
  const row=await page.evaluate(()=>inspectTown().field.arena.guests.actors.map(a=>a.id))
  assert.equal(row[1],321)
  assert.equal(new Set(row).size,7)
  assert.match(await page.locator('#sequence strong').textContent(),/Sofia Laurent/)
  await shot('guest',120)
 }
 if(await page.locator('[data-act="skipFilm"]').isVisible())await tap('Space')
 await page.waitForSelector('#score')
 await shot('pitch',780)
 await tap('Escape');await press('abandon');await press('forfeit');await stage('result')
 const after=await saved()
 assert.equal(after.round,c.round+1)
 if(away)assert.equal(after.arena.guest.id,321)
 else assert(!after.arena.guest)
 assert.equal(after.place,'street')
 console.log('Stadium trip passed',quality,trip.venue,trip.driver,trip.plate,trip.roster.length,'on board')
}
