import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {settleIn} from '../src/shore.js'

// Black-box release smoke. Use only the shipped page, the player's
// career and its visible controls. No simulation hook or modified clock.
export async function farmRelease(page,pic,go){
 const local=!process.argv.includes('--http')
 if(local)await page.context().setOffline(true)
 await page.goto(local?new URL('../index.html',import.meta.url).href:'http://127.0.0.1:5277/')
 const initial=Object.assign(createCareer(),{place:'street',x:446.14,z:-83.38,date:535,yaw:0,
  climate:{season:1,sky:0,time:-1},farm:{feedCows:0,feedHens:0,harvestVeg:0,harvestLemon:0}})
 settleIn(initial)
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:true}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },initial)
 const key=k=>page.keyboard.press(k)
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.career')))
 const click=id=>page.locator('[data-act="'+id+'"]:visible').first().click({timeout:9500})
 const trace=process.argv.includes('--trace')
 const wait=async selector=>{
  const started=Date.now()
  await page.waitForSelector(selector,{timeout:15000})
  if(trace&&Date.now()-started>350)console.log(selector,Date.now()-started,'ms')
 }
 const until=async test=>{
  await page.keyboard.down('e')
  try{await page.waitForFunction(test,null,{timeout:10200})}
  finally{await page.keyboard.up('e')}
 }
 await page.reload()
 assert(await page.evaluate(()=>typeof window.inspectTown==='undefined'))
 await click('resume')
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await key('Tab')
 for(const id of ['journal','farm','way:lemonPress'])await click('coast:'+id)
 await wait('#prompt[data-id="lemonPress"]')
 await key('e');await wait('.mixHUD')
 await until(()=>JSON.parse(localStorage.getItem('s27.epic.career')).farm.juice?.squeeze===1)
 await until(()=>JSON.parse(localStorage.getItem('s27.epic.career')).farm.juice?.squeeze===2)
 for(let i=0;i<3;i++){
  await wait('.mixHUD .dose:visible')
  await until(()=>!!document.querySelector('.dose.rightAmount'))
  await page.waitForFunction(i=>{
   const f=JSON.parse(localStorage.getItem('s27.epic.career')).farm
   return !!f.case||f.juice?.filled.length===i+1
  },i,{timeout:7000})
 }
 const before=await read()
 assert(before.farm.case&&before.farm.case.levels.length===3)
 assert.equal(before.shore.stock.lemon,0)
 await key('m')
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('s27.epic.career')).waypoint==='teamBreak')
 await go(-85.34,-46,Math.PI/2)
 await page.waitForSelector('#fade',{state:'hidden'})
 await wait('#prompt[data-id="teamBreak"]')
 await page.waitForLoadState('networkidle')
 await key('e')
 await wait('.breakHUD .choose')
 await key('2');await key('e');await wait('.breakHUD .offer')
 await key('v')
 await pic(local?'farm-offline':'farm-hosted',630)
 await key('e')
 await wait('.breakHUD .finish')
 const done=await read()
 assert.equal(done.farm.case,undefined)
 assert.equal(done.farm.rounds,1)
 assert(done.farm.plans.drill)
 assert.equal(done.training.done.length,0)
 await key('e')
 await go(432,-82.8)
 await wait('#prompt[data-id="family:1"]');await key('e')
 await click('farm:family:ask');await click('farm:invite:0')
 assert.equal((await read()).farm.ticket.sign,0)
 await key('Escape')
 await go(-74.6,-44.5)
 await wait('#prompt[data-id="teamBus"]');await key('e')
 await click('simulate')
 await wait('[data-act="finish"]')
 const result=await read()
 assert.equal(result.round,1)
 assert.equal(result.farm.ticket.sign,0)
 assert(!result.farm.visit)
 await go(-74.6,-44.5)
 await wait('#prompt[data-id="teamBus"]');await key('e')
 await click('startmatch')
 await click('arrive')
 await page.waitForFunction(()=>document.querySelector('#sequence strong')?.textContent.includes('Solis ailesi'),null,{timeout:45000})
 await pic(local?'guests-offline':'guests-hosted',275)
 await key('Space')
 await wait('#kickoff')
 await key('Escape');await click('abandon');await click('forfeit')
 await wait('.familyMessage')
 const ended=await read()
 assert.equal(ended.farm.visit.sign,0)
 assert(ended.farm.visit.forfeit)
 assert(!ended.farm.letters,'Leaving before full time must not earn a drawing')
 assert(!ended.farm.ticket)
 console.log('Shipped Solis · '+(local?'offline':'HTTP')+' · bottles, sharing, promise, invitation, simulation, supporters and result passed')
}
