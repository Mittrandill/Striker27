import {chromium} from 'playwright'
import {mkdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {makePlayer,createCareer} from '../src/career.js'
mkdirSync('tests/captures',{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:process.argv.includes('--gpu')?['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1080,height:675}})
page.on('pageerror',err=>{console.error(String(err.stack||err).slice(0,700));process.exitCode=1})
page.on('console',e=>{if(e.type()==='error'){console.error(e.text().slice(0,600));process.exitCode=1}})
page.on('response',r=>{if(r.status()>=400){console.error('Missing resource',r.url().slice(0,110));process.exitCode=1}})
page.setDefaultTimeout(140000)
const pic=async(n,delay=1000)=>{
 await page.waitForTimeout(delay)
 for(let j=0;j<3;j++){
  try{await page.screenshot({path:'tests/captures/'+n+'.jpg',quality:87});break}
  catch(e){
   if(j===2||!e.message.includes('Unable to capture screenshot'))throw e
   await page.waitForTimeout(1250)
  }
 }
 console.log(n)
}
const act=async id=>page.locator((id==='story'?'#overlay ':'')+'[data-act="'+id+'"]').first().click()
const key=async k=>page.keyboard.press(k)
const walk=async(k,cond)=>{await page.keyboard.down(k);try{await page.waitForFunction(cond)}finally{await page.keyboard.up(k)}}
const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.career')))
const go=async (x,z,yaw=0,place='street')=>{
 await page.evaluate(([x,z,yaw,place])=>{
   const c=JSON.parse(localStorage.getItem('s27.epic.career'))
   Object.assign(c,{x,z,place,yaw})
   sessionStorage.setItem('test-save',JSON.stringify(c))
 },[x,z,yaw,place])
 await page.addInitScript(()=>{
   if(sessionStorage.getItem('test-save')){
     localStorage.setItem('s27.epic.career',sessionStorage.getItem('test-save'))
     sessionStorage.removeItem('test-save')
   }
 })
  await page.reload()
 await act('resume')
 await page.waitForSelector('#where')
}
try{
 if(process.argv.includes('--routes')||process.argv.includes('--tour')){
  const {checkTown}=await import('./town.mjs')
  await checkTown(page,pic)
 }else if(process.argv.includes('--match-play')){
  const {matchBrowser}=await import('./match-browser.mjs')
  await matchBrowser(page,pic)
 }else if(process.argv.includes('--match-timing')){
  const {matchTiming}=await import('./match-timing.mjs')
  await matchTiming(page)
 }else if(process.argv.includes('--farm-release')){
  const {farmRelease}=await import('./farm-release.mjs')
  await farmRelease(page,pic,go)
 }else if(process.argv.includes('--blue-release')){
  // Use the shipped assets without the route lab or a synthetic clock.
  const local=!process.argv.includes('--http')
  if(local)await page.context().setOffline(true)
  await page.goto(local?new URL('../index.html',import.meta.url).href:'http://127.0.0.1:5277/')
  const c=Object.assign(createCareer(),{place:'street',x:-53.9,z:24.84,date:525,yaw:Math.PI,climate:{season:1,sky:0,time:-1}})
  await page.evaluate(c=>{
   localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
   localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },c)
  await page.reload()
  assert(await page.evaluate(()=>typeof window.inspectTown==='undefined'))
  await act('resume')
  await page.waitForSelector('#where')
  await page.waitForSelector('#fade',{state:'hidden'})
  await key('Tab')
  for(const id of ['journal','blue','shops','order:florist','follow:florist','way:kayak'])await act('coast:'+id)
  assert.equal((await read()).mavi.tracking,'florist')
  await key('e')
  await act('blue:launch')
  await walk('w',()=>document.querySelector('.liftCatch')?.hidden===false)
  await key('e')
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('s27.epic.career')).mavi.baskets===1)
  await key('Escape')
  const bag=(await read()).mavi
  assert.deepEqual(bag.glass,[1,0,0])
  assert.ok(bag.distance>0)
  await go(22.706,-123.471)
  await page.waitForSelector('#fade',{state:'hidden'})
  await page.waitForFunction(()=>document.querySelector('#prompt')?.dataset.id==='kiln')
  await key('e')
  await page.locator('.wheelData').waitFor()
  await walk('d',()=>document.querySelector('[data-act="blue:next"]')?.disabled===false)
  await key('e')
  await act('blue:glaze:3')
  await key('1')
  await act('blue:next')
  await page.locator('#potName').fill('Koy ışığı')
  await page.locator('#potName').press('Enter')
  await page.waitForFunction(()=>!!JSON.parse(localStorage.getItem('s27.epic.career')).mavi.studio)
  const saved=await read()
  assert.equal(saved.mavi.studio.piece.name,'Koy ışığı')
  assert.deepEqual(saved.mavi.glass,[0,0,0])
  assert.equal(saved.cash,c.cash)
  console.log('Shipped Mavi Saat · '+(local?'offline':'HTTP')+' · order, launch, glass, reload and kiln passed')
 }else if(process.argv.includes('--garden')){
  // Exercise the shipped build from disk, with no development server or network.
  await page.setViewportSize({width:840,height:560})
  await page.context().setOffline(true)
  await page.goto(new URL('../index.html',import.meta.url).href)
  await act('options')
  await page.locator('.vehicleCredits summary').click()
  assert.equal(await page.locator('.vehicleCredits a[href^="https://sketchfab.com/"]').count(),4)
  assert.ok(await page.locator('.vehicleCredits a[href*="creativecommons.org"]').isVisible())
  await page.evaluate(c=>{
   localStorage.setItem('s27.epic.options',JSON.stringify({quality:0,sound:false}))
   localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },{...makePlayer(),place:'street',x:-28,z:1.2,yaw:0})
  await page.reload()
  await act('resume')
  await page.waitForSelector('#where')
  await page.waitForSelector('#fade',{state:'hidden'})
  await page.waitForFunction(()=>document.querySelector('#prompt')?.dataset.id==='enter')
  await key('e')
  await page.waitForFunction(()=>document.querySelector('#where')?.textContent==='Evim')
  await page.waitForSelector('#fade',{state:'hidden'})
  await walk('s',()=>document.querySelector('#prompt')?.dataset.id==='exit')
  await key('e')
  await page.waitForFunction(()=>document.querySelector('#where')?.textContent.includes('Bahçe'))
  await page.waitForSelector('#fade',{state:'hidden'})
  await key('v')
  await pic('offline-garden',350)
  assert.equal((await read()).place,'street')
  assert.equal(await page.evaluate(()=>document.querySelector('#view').getContext('webgl2').isContextLost()),false)
  console.log('Offline street, house entrance and return to garden passed')
 }else if(process.argv.includes('--interior')){
  await page.goto('http://127.0.0.1:5277/')
  await page.evaluate(c=>{
   localStorage.setItem('s27.epic.options',JSON.stringify({quality:0,sound:false}))
   localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },{...makePlayer(),bag:['plant','ball']})
  await page.reload()
  await act('resume')
  await page.waitForSelector('#where')
  await page.waitForSelector('#fade',{state:'hidden'})
  await key('b')
  await page.selectOption('#item','11')
  await act('nudge:3');await act('turn')
  const moved=(await read()).home[11]
  assert.equal(moved[1],makePlayer().home[11][1]+.25)
  assert.equal(moved[3],0)
  await act('place:plant');await act('place:ball')
  await act('wall');await act('floor');await act('floor')
  await pic('tile-editor',300)
  await act('done')
  await page.waitForSelector('#where')
  await page.waitForSelector('#fade',{state:'hidden'})
  const saved=await read()
  assert.deepEqual(saved.home[11],moved)
  assert.equal(saved.floor,2);assert.equal(saved.wall,1)
  assert.deepEqual(saved.bag,[])
  assert.deepEqual(saved.home.slice(-2).map(r=>r[0]),['plant','ball'])
  await pic('tile-home',300)
  console.log('Editor placement, movement, rotation and finishes passed')
 }else if(process.argv.includes('--badge')){
  // Load an actual pre-card career in the shipped build, then use only
  // the same keyboard events and persisted state available to players.
  const legacy={...makePlayer(),date:1090,x:-62.18,z:-54,yaw:-Math.PI/2,place:'street',townVersion:1}
  delete legacy.clubCard
  await page.goto('http://127.0.0.1:5277/')
  await page.evaluate(c=>{
   localStorage.setItem('s27.epic.options',JSON.stringify({quality:0,sound:false}))
   localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },legacy)
  await page.reload()
  await act('resume')
  await page.waitForSelector('#where')
  await page.waitForLoadState('networkidle')
  await page.waitForFunction(()=>document.querySelector('#toast')?.textContent.includes('Güvenlik · Hoş geldin'))
  await key('Tab')
  assert.match(await page.locator('#overlay').textContent(),/Sporcu kartı.*Aktif/)
  await key('Tab')
  await walk('w',()=>document.querySelector('#where').textContent.includes('Spor tesisleri'))
  await key('Escape')
  const entered=await read()
  assert.ok(entered.x< -64&&entered.clubCard.holder===entered.name)
  assert.deepEqual(entered.training.excused,['fitness'],'short notice when upgrading the save')
  assert.equal(entered.training.deduction,0)
  assert.equal(entered.training.absences,0)
  console.log('Legacy save, training exemption, phone card, automatic recognition, walking through gate and autosave passed')
 }else if(process.argv.includes('--quality')){
  await page.setViewportSize({width:820,height:560})
  await page.goto('http://127.0.0.1:5277/')
  await page.evaluate(c=>{
   localStorage.setItem('s27.epic.options',JSON.stringify({quality:0,sound:false}))
   localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },makePlayer())
  await page.reload()
  await act('resume')
  await page.waitForSelector('#where')
  for(const q of [2,1,0]){
   await key('Escape')
   await act('options')
   await page.selectOption('#quality',String(q))
   await page.setChecked('#adaptive',q!==1)
   await act('saveopts')
   await act('close')
   await page.waitForSelector('#overlay',{state:'hidden'})
   await page.evaluate(async()=>{for(let i=0;i<4;i++)await new Promise(requestAnimationFrame)})
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')).quality),q)
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')).adaptive),q!==1)
   assert.equal(await page.evaluate(()=>document.querySelector('#view').getContext('webgl2').isContextLost()),false)
   await pic('quality-'+q,400)
  }
 }else if(process.argv.includes('--comparison')){
  const web=await page.request.get('http://127.0.0.1:5277/striker.js')
  assert.ok(web.ok()&&(await web.body()).equals(readFileSync('striker.web.js')),'HTTP build mismatch')
  for(const base of ['http://127.0.0.1:5277/comparison.html',new URL('../comparison.html',import.meta.url).href]){
   await page.goto(base)
   const tabs=page.locator('#scenes button')
   assert.equal(await tabs.count(),79)
   await page.locator('#watch').click()
   await page.waitForFunction(()=>{
    const clip=document.querySelector('#clip')
    if(clip.error)throw Error(clip.error.message)
    return clip.currentTime>4.7
   },null,{timeout:18000})
   await key('Escape')
   await page.waitForFunction(()=>document.querySelector('#clip').paused)
   for(const btn of await tabs.all()){
    await btn.click()
    assert.ok(await page.evaluate(async()=>{
     const images=[...document.querySelectorAll('#stage img')]
     await Promise.all(images.map(i=>i.decode()))
     return images.length===2 && images.every(i=>i.naturalWidth===1080 && i.naturalHeight===675)
    }))
   }
   await tabs.first().click()
   const r=await page.locator('#slider').boundingBox()
   await page.mouse.move(r.x+r.width/2,r.y+r.height/2)
   await page.mouse.down()
   await page.mouse.move(r.x+r.width/4,r.y+r.height/2)
   await page.mouse.up()
   assert.ok(Math.abs(Number(await page.locator('#slider').inputValue())-25)<2)
   await page.locator('#slider').focus()
   await key('Home')
   assert.equal(await page.locator('#stage').evaluate(el=>el.style.getPropertyValue('--cut')),'0%')
   await key('End')
   assert.equal(await page.locator('#stage').evaluate(el=>el.style.getPropertyValue('--cut')),'100%')
   await page.locator('[data-cut="50"]').click()
   await pic('comparison',100)
  }
  await page.setViewportSize({width:390,height:760})
  await page.locator('#scenes button').nth(1).click()
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Mobile tour width')
  await pic('comparison-mobile',100)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }else if(process.argv.includes('--visual')){
  const places={
    town:[9.41,4.28,-.27],lane:[-10.5,.5,.14],square:[5.6,-13.3,-.39],tower:[2,-25.8,-.18],
    taxi:[-8.02,1.297,-2.552],car:[-12.86,3.19,2.46],market:[-12.8,-14.15,-.33],green:[27,-18.6,.27],evening:[-5.5,-12,.42,1195],
    street:[0,5.63],cafe:[.2,-3.08],home:[0,2.67],kitchen:[-2.2,-1.05,-.86,720],avenue:[-6,4.4,1.18],
    harbour:[0,19.72,Math.PI],night:[0,5.63,0,1260],sunset:[0,18.84,Math.PI,1130],
    studio:[0,1.66,0,568],match:[0,0],park:[-9,15.4,2.38],gym:[-14,-33.9],court:[-120,-17.5,Math.PI]
  }
  const previous=process.argv.includes('--previous')
  const prefix=previous?'before-':'render-'
  const base=previous?new URL('captures/previous/build/index.html',import.meta.url).href:
    process.argv.includes('--offline')?new URL('../index.html',import.meta.url).href:'http://127.0.0.1:5277/'
  const requested=process.argv.filter(k=>Object.hasOwn(places,k))
  const q=process.argv.includes('--ultra')?2:process.argv.includes('--fast')?0:1
  await page.addInitScript(({save,starter,q,places,previous})=>{
   const name=new URLSearchParams(location.search).get('scene')
   if(!places[name])return
   const [x,z,yaw=0,date=name==='home'?748:510]=places[name]
   if(name==='studio')save=starter
   Object.assign(save,{x,z,yaw,date,place:['home','kitchen','studio'].includes(name)?'home':'street'})
   const slot=previous?'s27.':'s27.epic.'
   localStorage.setItem(slot+'options',JSON.stringify({quality:q,sound:false,adaptive:false}))
   localStorage.setItem(slot+'career',JSON.stringify(save))
  },{save:makePlayer(),starter:createCareer(),q,places,previous})
  for(const name of requested.length?requested:Object.keys(places)){
   await page.goto(base+'?scene='+name)
   if(name==='match'){await act('quick');await act('startmatch');await act('skipFilm');await page.waitForSelector('#score')}
   else{await act('resume');await page.waitForSelector('#where')}
   await page.evaluate(async()=>{for(let i=0;i<5;i++)await new Promise(requestAnimationFrame)})
   if(name==='taxi'||name==='kitchen'||name==='studio')await key('v')
   await pic(prefix+name,1300)
   if(name==='match'){
    await key('w');await page.waitForSelector('#kickoff',{state:'hidden'})
    await page.waitForFunction(()=>!document.querySelector('#score').innerText.includes('00:00'))
    await pic(prefix+'action',400)
   }
  }
 }else{
 if(!process.argv.includes('--http')){
 await page.goto(new URL('../index.html',import.meta.url).href)
 await act('new');await page.click('#make [type=submit]')
 await page.waitForSelector('#where')
 await key('m');await pic('map')
 await act('target:gym')
 assert.ok((await page.locator('.mission').textContent()).includes('Spor salonu'))
 await key('v');await pic('first-person')
 console.log('Offline boot and map passed')
 await page.goto('about:blank')
 }
 await page.goto('http://127.0.0.1:5277/')
 await page.evaluate(()=>localStorage.setItem('s27.epic.options',JSON.stringify({quality:1})))
 await page.reload()
 await pic('menu')
 await act('new');await pic('form',400)
 await page.click('#make [type=submit]')
 await page.waitForSelector('#where')
 await pic('street',3250)
 await page.evaluate(()=>localStorage.setItem('s27.epic.options',JSON.stringify({quality:0})))
 await go(0,5.63)
 await page.keyboard.down('Shift')
 await walk('w',()=>document.querySelector('#prompt').textContent.includes('Sipariş'))
 await page.keyboard.up('Shift')
 await pic('cafe',650)
 await key('e');await act('buy:6')
 const cur=await read()
 assert.equal(cur.hand,6)
 await key('f')
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('s27.epic.career')).hand==null)
 assert.ok((await read()).food>cur.food)
 await key('Tab');await act('social');await act('friend:0');await act('reply:0:1')
 assert.ok((await read()).bonds[0]>25)
 await pic('chat')
 await key('Escape')
 await go(1.74,-2.55,1.57)
 await key('e');await act('friend:4:plan');await act('meet:4:1')
 assert.equal((await read()).outing.i,4)
 await walk('a',()=>document.querySelector('#prompt').textContent.includes('Kafede'))
 const meal=await read()
 await key('e')
 assert.equal((await read()).bonds[4],meal.bonds[4],'no reward at the start of the meal')
 await page.waitForFunction(()=>!JSON.parse(localStorage.getItem('s27.epic.career')).outing,null,{timeout:16000})
 assert.ok((await read()).bonds[4]>meal.bonds[4])
 await go(0,19.72,Math.PI)
 await pic('harbour',1800)
 await key('Tab');await act('story');await act('trackStory')
 await go(4.15,24.15)
 await key('e');await act('chapter:1:2')
 assert.equal((await read()).story,1)
 await key('Escape')
 await go(-3,20,-Math.PI/2)
 await key('e');await act('chapter:0:1')
 assert.equal((await read()).story,2)
 await key('Escape')
 await go(-120,-17.5,Math.PI)
 await key('e')
 await page.waitForSelector('#tries')
 await pic('court')
 await key('Space')
 await page.waitForFunction(()=>document.querySelector('#tries').textContent.includes('1 /'))
 await key('Escape')
 await go(-11.65,-34.52,1.57)
 const water=(await read()).water
 await key('e')
 await pic('gym',900)
 for(let j=0;j<5;j++)await key('Space')
 assert.ok(await page.locator('#setCount').isVisible())
 await page.evaluate(()=>{
  let down=false
  function spin(){
   const panel=document.querySelector('.setGuide')
   if(!panel)return
   const phase=panel.querySelector('.setCue b').textContent
   const on=phase==='Hızlan'||phase==='Tempoyu koru'&&down
   if(on!==down){
    document.activeElement.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:'Space',bubbles:true}))
    down=on
   }
   requestAnimationFrame(spin)
  }
  spin()
 })
 await page.locator('#setCount').waitFor({state:'hidden',timeout:55000})
 assert.ok((await read()).water<water-12)
 await go(14,-35)
 await key('e');await act('furn:bike');await key('Escape')
 assert.ok((await read()).bag.includes('bike'))
 await go(7.55,-101.48)
 await key('e')
 await page.waitForFunction(()=>document.querySelector('#where')?.textContent==='Evim')
 await pic('home',1800);await key('b');await act('place:bike');await pic('edit')
 assert.equal((await read()).home.at(-1)[0],'bike')
 await act('paint:5');await act('done')
 await page.waitForSelector('#where')
 await go(-74.6,-44.5)
 await key('e');await act('simulate')
 assert.equal((await read()).round,1);await pic('result')
 await act('finish');await page.waitForSelector('#overlay',{state:'hidden'})
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForSelector('#where');await key('Escape');await act('home')
 await act('quick');await act('startmatch');await act('skipFilm');await page.waitForSelector('#score')
 await pic('kickoff',1400);await key('c');await pic('broadcast',1800)
 await page.waitForSelector('#kickoff')
 await key('w');await page.waitForSelector('#kickoff',{state:'hidden'});await page.waitForTimeout(700);await key('Escape')
 assert.equal(await page.locator('#overlay h2').innerText().then(s=>s.length>0),true)
 console.log('Main flow passed')
 }
} catch(e){
 console.error(String(e.stack||e).slice(0,850));process.exitCode=1
 await pic('error',100).catch(()=>{})
}finally{await browser.close()}
