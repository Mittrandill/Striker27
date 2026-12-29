import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import {createCareer,settle,simulate,sign,skip,away} from '../src/career.js'
import {offerFor,decideDeal} from '../src/black-envelope.js'

const classic=process.argv.includes('--classic')
const mode=process.argv.find(s=>s.startsWith('--path='))?.slice(7)||'paid'
const direct=mode==='farm'&&process.argv.includes('--fresh-shift')
const scenarios={paid:[0,2],repeat:[0,6],farm:[116,6],death:[2,6],refuse:[0,2],pitch:[23,5],play:[0,2],transfer:[151,1]}
const [seed,week]=scenarios[mode]
const prefix=classic?'s27.':'s27.epic.'
const book=prefix+'career'
const name='envelope-'+(classic?'classic-':'')+mode
const folder='tests/captures'
mkdirSync(folder,{recursive:true})
const viewport={width:1280,height:800}
const film=process.argv.includes('--film')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]})
const context=await browser.newContext({viewport,recordVideo:film?{dir:folder,size:viewport}:undefined})
const page=await context.newPage()
const video=page.video(),errors=[],start=Date.now()
const stamp=label=>console.log(((Date.now()-start)/1000).toFixed(2),label)
page.setDefaultTimeout(145000)
page.on('pageerror',e=>{console.log('Page error',e.stack);errors.push(e.message)})
page.on('console',m=>{if(m.type()==='error'&&/shader|webgl|exception/i.test(m.text())){
 console.log(m.text().slice(0,450));errors.push(m.text().slice(0,360))
}})
const action=key=>page.locator('[data-act="'+key+'"]').first()
const click=async key=>action(key).click({timeout:18000})
const wait=selector=>page.waitForSelector(selector)
const key=k=>page.keyboard.press(k)
const pic=async note=>{
 await page.waitForTimeout(400)
 stamp(note)
 await page.screenshot({path:folder+'/'+name+'-'+note+'.jpg',quality:94})
 if(film){
  const linger={call:4300,story:5100,terms:6100,confirm:4000,answer:3600,lineup:2200,opening:1900,result:4000}
  await page.waitForTimeout(linger[note]||760)
 }
}
const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),book)
async function resume(){
 await click('resume')
 await wait('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 stamp('world ready')
}
async function knock(){
 await wait('#prompt[data-id="teamBus"]')
 await key('e')
 await wait('.silasSheet')
}
function career(){
 // A fresh isolated profile. Advance through real league results, including
 // a change of club for the return visit. No in-game override or special URL.
 const c=createCareer('Tomas Reed')
 c.envelope.seed=seed
 const follow=mode==='repeat'||mode==='transfer'
 while(c.round!==week||follow&&c.season<3){
  if(c.offers){sign(c,c.season===1?c.offers.length-1:0);continue}
  if(offerFor(c))decideDeal(c,'accept')
  skip(c);settle(c,simulate(c))
 }
 c.place='street';c.x=-74.6;c.z=-44.5;c.yaw=-Math.PI/2
 Object.assign(c,{trust:98,energy:98,water:95,food:91,mood:90})
 assert(offerFor(c))
 if(direct){
  decideDeal(c,'accept');skip(c);settle(c,simulate(c))
  Object.assign(c,{x:447.05,z:-112.16,yaw:Math.PI/2})
 }
 return c
}
let old
async function playFixture(c,slower){
 await knock()
 await pic('call')
 if(film&&mode==='play'){
  await click('deal:story')
  await pic('story')
 }
 if(mode==='paid'){
  await click('deal:story')
  await pic('story')
  await key('Escape')
  assert.equal((await read()).envelope.history.length,0)
  await knock()
 }
 await click('deal:terms')
 await pic('terms')
 if(mode==='paid'){
  for(const [width,height] of [[390,844],[844,390]]){
   await page.setViewportSize({width,height})
   await pic('terms-'+width)
   await action('deal:accept').scrollIntoViewIfNeeded()
   assert(await page.evaluate(()=>{
    const sheet=document.querySelector('.silasSheet')
    return sheet.scrollWidth<=sheet.clientWidth+1
   }))
   await pic('choices-'+width)
  }
  await page.setViewportSize(viewport)
 }
 const choice=mode==='death'||mode==='refuse'?'refuse':'accept'
 await click('deal:'+choice)
 await pic('confirm')
 if(mode==='paid'){
  await key('Escape')
  assert.equal((await read()).envelope.history.length,0)
  await click('deal:accept')
  await page.evaluate(()=>{
   window.realStore=Storage.prototype.setItem
   Storage.prototype.setItem=()=>{throw new Error('test quota')}
  })
  await click('deal:confirm')
  assert.equal((await read()).envelope.history.length,0)
  assert(await action('deal:confirm').isVisible())
  await page.evaluate(()=>{Storage.prototype.setItem=window.realStore})
 }
 if(mode==='death'){
  old=await context.newPage()
  await old.goto(page.url())
  await old.waitForSelector('[data-act="resume"]')
  await page.bringToFront()
 }
 await click('deal:confirm')
 await pic('answer')
 if(mode!=='death'){
  await click('deal:continue')
  await wait('[data-act="simulate"]')
  await pic('lineup')
  if(mode==='paid'){
   const before=(await read()).envelope
   assert.equal(before.history[0].outcome,'signed')
   await page.reload();await resume()
   await wait('#prompt[data-id="teamBus"]')
   await key('e')
   await wait('[data-act="simulate"]')
   assert.equal(await page.locator('.silasSheet').count(),0)
   assert.deepEqual((await read()).envelope,before)
  }
  if(mode==='pitch'||mode==='play'){
   await click('startmatch')
   await click('arrive')
   await wait('.scoreboard')
   await page.waitForSelector('#fade',{state:'hidden'})
   if(slower&&await action('skipFilm').isVisible())await key('Space')
   assert.equal(await page.locator('.scoreboard b').innerText(),away(c)?'1 – 0':'0 – 1')
   assert.match(await page.locator('#kickoff').innerText(),/öne geçti/)
   await pic('opening')
   await page.keyboard.down('w')
   await page.waitForTimeout(1340)
   await page.keyboard.up('w')
   await key('l')
   await pic('game')
   if(!slower){
    await key('Escape')
    await click('abandon');await click('forfeit')
   }
  }else await click('simulate')
  await page.waitForSelector('[data-act="finish"]',{timeout:380000})
  await pic('result')
 }
}
try{
 const base=process.env.S27_URL||'http://127.0.0.1:5277/'
 const c=career()
 const slower=mode==='play'
 await page.addInitScript(({prefix,c,slower})=>{
  if(!localStorage.getItem(prefix+'career')){
   localStorage.setItem(prefix+'career',JSON.stringify(c))
   localStorage.setItem(prefix+'options',JSON.stringify({sound:false,quality:1,layout:0,adaptive:false,ceremony:slower,replays:false,seconds:slower?90:150}))
  }
 },{prefix,c,slower})
 await page.goto(classic?new URL('index.html?classic',base).href:base)
 stamp(mode)
 await resume()
 if(!direct)await playFixture(c,slower)
 const end=(await read()).envelope
 const entry=end.history.at(-1)
 assert.equal(entry.repeat,mode==='repeat'||mode==='transfer')
 assert.equal(entry.outcome,({death:'killed',refuse:'refused',farm:'caught',transfer:'caught',pitch:'caught'})[mode]||'paid')
 if(mode==='death'){
  assert.equal(end.ending,'death')
  await old.waitForSelector('dialog.staleCareer',{timeout:15000})
  await old.close()
  await wait('.silasEpitaph')
  await page.waitForTimeout(1400)
  await pic('archive')
  await click('home')
  await page.reload()
  await wait('[data-act="lastPage"]')
  assert.equal(await action('resume').count(),0)
  await pic('menu')
  await click('lastPage')
  await key('Escape')
  await click('quick')
  assert.equal(await page.locator('.dealNote').count(),0)
  await key('Escape')
  assert.deepEqual((await read()).envelope,end)
 }
 if(mode==='play'){
  const r=(await read()).results[0]
  assert(r.duration>=5400)
  assert.equal(r.scoring[0].minute,2)
  assert.equal(r.scoring[0].side,1)
  assert.equal(r.shots[0].outcome,'goal')
  assert.equal(r.teams[1].shots,r.shots.filter(s=>s.side===1).length)
  await click('shots')
  await wait('.shotDetail')
  await pic('opener-map')
 }
 if(mode==='farm'){
  assert.equal(end.ending,'farm')
  assert.equal((await read()).offers,null)
  if(!direct)await click('finish')
  await wait('.shiftList')
  await page.waitForSelector('#fade',{state:'hidden'})
  await pic('book')
  await click('shift:record')
  await pic('verdict')
  await page.locator('#overlay [data-act="shift:book"]').click()
  await key('Escape')
  await pic(direct?'room':'arrival')
  if(direct){
   assert.match(await page.locator('#prompt').innerText(),/uyu/i)
   await key('e')
   await wait('[data-act="shift:tomorrow"]')
   await key('Escape')
  }
  await key('Escape')
  await click('controls')
  assert.match(await page.locator('#overlay').innerText(),/Mesai defteri/)
  await key('Escape');await key('Escape')
  await key('b');await key('y')
  assert.equal(await page.locator('#overlay:visible').count(),0)
  await key('Tab')
  for(const id of ['harvestLemon','feedHens','feedCows','harvestVeg']){
   await click('shift:go:'+id)
   await page.waitForSelector('.sunHUD',{timeout:11000})
   for(let i=0;i<3;i++){
    await wait('.sunHUD [data-spot].ready:not([hidden])')
    await page.keyboard.down('e')
    await page.waitForSelector('.sunHUD [data-spot].ready:not([hidden])',{state:'hidden',timeout:8000})
    await page.keyboard.up('e')
   }
   await wait('[data-act="farm:finish"]')
   assert.equal(await action('farm:route').isVisible(),false)
   await pic(id)
   if(id==='harvestLemon'){
    await key('Space')
    await wait('.photoReview')
    await click('coast:saveShot')
    await wait('[data-act="farm:finish"]')
   }
   await key('e')
   await page.waitForSelector('#overlay',{state:'hidden'})
   await key('Tab')
   await wait('.shiftList')
  }
  const afterJobs=await read()
  assert.equal(afterJobs.envelope.work.total,800)
  assert.equal(afterJobs.envelope.work.jobs,4)
  assert.equal(await page.locator('.shiftJob:disabled').count(),4)
  await pic('paid')
  await click('shift:album:0')
  await wait('.farmMemory img')
  await pic('album')
  await page.locator('#overlay [data-act="shift:book"]').click()
  await click('shift:rest')
  await click('shift:tomorrow')
  await wait('.bedClock')
  await page.waitForTimeout(455)
  await pic('sit')
  await page.waitForTimeout(1590)
  await pic('asleep')
  await page.waitForTimeout(1380)
  await pic('wake')
  await wait('.shiftList')
  assert.equal(await page.locator('.shiftJob:disabled').count(),0)
  assert.equal((await read()).envelope.work.today,0)
  await pic('tomorrow')
  await page.reload()
  await wait('[data-act="resume"]')
  assert.match(await action('resume').textContent(),/Çiftliğe Dön/)
  await resume()
  await key('Tab')
  await wait('.shiftList')
  await pic('reloaded')
  const fresh=await read()
  assert.equal(fresh.envelope.work.total,800)
  assert.equal(fresh.salary,0)
  assert.equal(fresh.place,'street')
  assert(fresh.x>=389&&fresh.z<=-72)
 }
 if(entry.outcome==='paid'){
  assert((await read()).results[0].score[1]>=1)
  assert.equal((await read()).results[0].deal.price,entry.price)
  assert.equal(await page.locator('.dealNote').count(),1)
 }
 if(mode==='refuse'){
  assert.equal(await page.locator('.dealNote').count(),0)
  assert(!(await read()).results[0].deal)
 }
 console.log((await read()).envelope)
 assert.deepEqual(errors,[])
}catch(error){
 await pic('error').catch(()=>{})
 console.log(await page.evaluate(()=>document.body.innerText.slice(-900)))
 throw error
}finally{
 await context.close()
 if(video)console.log('Video file',await video.path())
 await browser.close()
}
