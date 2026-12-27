// Real release scripts, separate browser profile. The default and old
// MetaHuman URL must agree without writing to the classic save on exit.
import {chromium} from 'playwright'
import {createCareer} from '../src/career.js'
import {playerStyle} from '../src/player-style.js'
import assert from 'node:assert/strict'

const base=process.env.S27_URL||'http://127.0.0.1:5277/'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]})
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}})
 page.setDefaultTimeout(110000)
 const errors=[]
 let downloads=0
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',req=>{if(req.url().endsWith('/striker.metahuman.js'))downloads++})
 const act=id=>page.locator('[data-act="'+id+'"]').first().click()
 const wait=()=>page.waitForSelector('.menuItem')
 const read=()=>page.evaluate(()=>[localStorage['s27.career'],localStorage['s27.options'],localStorage['s27.epic.career']])
 await page.goto(base)
 await wait()
 assert.equal(downloads,1)
 assert.equal(await page.locator('html').getAttribute('data-cast'),'epic')
 assert.doesNotMatch(await page.locator('body').innerText(),/Deneme/i)
 const classic=createCareer('Paulo Martinez',2,1,17)
 classic.appearance=playerStyle({cut:'curls',beard:'scruff',face:10})
 const first=JSON.stringify(classic)
 const prefs=JSON.stringify({quality:0,sound:false})
 await page.evaluate(([c,o])=>{
  localStorage.setItem('s27.career',c);localStorage.setItem('s27.options',o)
 },[first,prefs])
 await page.reload()
 await wait()
 await act('options')
 const siren=page.locator('#sirenVolume')
 assert.equal(await siren.inputValue(),'24')
 await siren.fill('0')
 await act('saveopts')
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage['s27.epic.options']).sirenVolume),0)
 await act('options')
 await act('edition')
 await page.waitForSelector('.classicBadge')
 assert.deepEqual(await read(),[first,prefs,undefined])
 assert.equal(downloads,2)
 assert.equal(await page.locator('html').getAttribute('data-cast'),'classic')
 await act('edition')
 await wait()
 assert.equal(downloads,3)
 await act('options')
 assert.equal(await siren.inputValue(),'0')
 await act('saveopts')
 await act('resume')
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.keyboard.press('Escape')
 await page.waitForSelector('[data-act=home]')
 const after=await read(),copy=JSON.parse(after[2])
 assert.equal(copy.name,classic.name)
 assert.deepEqual(copy.appearance,classic.appearance)
 assert.deepEqual(after.slice(0,2),[first,prefs])
 await act('home')
 await wait()
 const epic=createCareer('Nico Ellis',0,0,21)
 epic.appearance=playerStyle({cut:'quiff',beard:'royale',face:2})
 const saved=JSON.stringify(epic)
 await page.evaluate(data=>localStorage.setItem('s27.epic.career',data),saved)
 for(const path of ['metahuman.html','','index.html?classic']){
  await page.goto(base+path)
  await wait()
  const alt=path.includes('classic')
  assert.equal(await page.locator('html').getAttribute('data-cast'),alt?'classic':'epic')
  await act('quick')
  await page.waitForSelector('#gamePlan')
  await act('squad')
  const name=alt?classic.name:epic.name
  assert.ok((await page.locator('.rosterList [aria-pressed=true]').textContent()).includes(name),name)
  assert.deepEqual(await read(),[first,prefs,saved])
 }
 assert.equal(downloads,5)
 await page.route('**/striker.metahuman.js',route=>route.abort())
 await page.goto(base)
 await page.waitForSelector('.castMissing')
 await page.locator('.castMissing a[href*="classic"]').click()
 await page.waitForSelector('.classicBadge')
 assert.deepEqual(await read(),[first,prefs,saved])
 assert.deepEqual(errors,[])
 console.log('MetaHuman default, saved siren level, old bookmark, copy on resume, distinct saves, exhibition, classic fallback without face pack passed')
}finally{await browser.close()}
