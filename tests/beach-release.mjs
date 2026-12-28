// Exercise the shipped scripts in a temporary browser profile. The only
// fixture is a new career on the public pavement, near the Riviera stop.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import {createCareer} from '../src/career.js'

const classic=process.argv.includes('--classic'),film=process.argv.includes('--film')
const prefix=classic?'s27.':'s27.epic.'
const name=classic?'classic':'epic'
const folder='tests/captures'
mkdirSync(folder,{recursive:true})
const viewport={width:1152,height:720}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]})
const page=await browser.newPage({viewport,recordVideo:film?{dir:folder,size:viewport}:undefined})
const video=page.video(),errors=[],start=Date.now()
const stamp=label=>console.log(((Date.now()-start)/1000).toFixed(2),label)
page.setDefaultTimeout(140000)
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error'&&/shader|webgl|exception/i.test(m.text()))errors.push(m.text().slice(0,360))})
const action=key=>page.locator('[data-act="'+key+'"]').first()
const click=async key=>action(key).click()
const pic=async note=>{
 await page.waitForTimeout(300)
 stamp(note)
 await page.screenshot({path:folder+'/sand-'+name+'-'+note+'.jpg',quality:93})
}
const save=()=>page.evaluate(prefix=>JSON.parse(localStorage.getItem(prefix+'career')),prefix)
const down=new Set()
async function steer(keys=''){
 for(const key of down)if(!keys.includes(key)){
  await page.keyboard.up(key)
  down.delete(key)
 }
 for(const key of keys)if(!down.has(key)){
  await page.keyboard.down(key)
  down.add(key)
 }
}
try{
 const base=process.env.S27_URL||'http://127.0.0.1:5277/'
 const c=Object.assign(createCareer(),{date:592,place:'street',x:-44.95,z:14.85,yaw:Math.PI})
 await page.addInitScript(({prefix,c})=>{
  if(!localStorage.getItem(prefix+'career')){
   localStorage.setItem(prefix+'career',JSON.stringify(c))
   localStorage.setItem(prefix+'options',JSON.stringify({sound:false,quality:1,layout:0,adaptive:false}))
  }
 },{prefix,c})
 await page.goto(classic?new URL('index.html?classic',base).href:base)
 const steps=[]
 await page.exposeFunction('recordStage',value=>{steps.push(value);stamp(value)})
 await page.evaluate(()=>{
  new MutationObserver(()=>{
   const text=document.querySelector('#fade .arrivalNote small')?.textContent
   if(text)window.recordStage(text)
  }).observe(document.getElementById('fade'),{childList:true,subtree:true})
 })
 await click('resume')
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForLoadState('networkidle')
 const notices=steps.join(' ')
 assert.match(notices,/Aster Plajı.*Mahalleler.*Trafik.*Işıklar/)
 stamp('Town milestones · '+new Set(steps).size)
 await pic('arrival')
 await page.keyboard.press('Tab')
 await click('sand:board')
 await click('target:beachBall')
 assert.equal((await save()).waypoint,'beachBall')
 await steer('w')
 try{
  await page.locator('[data-act="interact"]').filter({hasText:'Maç panosu'}).waitFor({timeout:12500})
 }finally{await steer()}
 await pic('notice')
 await page.keyboard.press('e')
 await pic('teams')
 await click('sand:start:0')
 await page.waitForSelector('.sandMatch')
 await pic('kickoff')
 await page.waitForFunction(()=>document.querySelector('.sandBanner')?.textContent.includes('Şut için'))
 await page.keyboard.press('l')
 await steer('dp')
 await page.waitForTimeout(420)
 await pic('game')
 const limit=Date.now()+212000
 let attempts=0
 // Use only the names and possession indicator that a player sees.
 while(Date.now()<limit){
  const view=await page.evaluate(()=>{
   const hero=document.querySelector('.sandHero')
   if(!hero)return null
   const owner=document.querySelector('.sandPeople .owner')
   const x=hero.offsetLeft,y=hero.offsetTop
   return {hasBall:owner===hero,friend:owner?.classList.contains('side0'),x,y,
    dx:owner?owner.offsetLeft-x:0,dy:owner?owner.offsetTop-y:0}
  })
  if(!view)break
  const {x,y,hasBall,friend,dx,dy}=view
  if(hasBall){
   await steer('d'+(attempts++%2?'s':'w'))
   await page.keyboard.down('Space')
   await page.waitForTimeout(242)
   await page.keyboard.up('Space')
  }else if(friend){
   await steer((x<790?'d':'')+(y<300?'s':''))
   await page.keyboard.press('l')
  }else{
   const direction=(dx>13?'d':dx< -13?'a':'')+(dy>16?'s':dy< -16?'w':'')
   await steer(direction+(Math.abs(dx)>109?'p':''))
   if(direction&&Math.hypot(dx,dy)<79)await page.keyboard.press('Space')
  }
  await page.waitForTimeout(149)
 }
 await steer()
 await action('sand:photo').waitFor({timeout:18000})
 await pic('score')
 const result=await save()
 const r=result.sandGames.rounds[0]
 assert.equal(result.sandGames.played,1)
 assert.equal(r.at,615)
 assert.equal(r.side,0)
 assert.equal(result.goals,c.goals)
 assert.deepEqual(r.ids,[234,212,215,236])
 assert.ok(r.timeline.length===r.score[0]+r.score[1])
 console.log(name,'final score',r.score,r.goals,'goals',r.assists,'assists',r.passes,'passes')
 await click('sand:record:0')
 await pic('record')
 await click('sand:return')
 await click('sand:again:0')
 await click('sand:photo')
 await pic('group')
 await click('sand:pose')
 await page.waitForTimeout(560)
 await click('sand:snap')
 await click('coast:saveShot')
 await pic('kept')
 const updated=await save()
 const after=updated.sandGames.rounds[0]
 assert.ok(after.again&&after.againOn===2)
 assert.ok(after.picture&&updated.postcards.photos.some(p=>p.id===after.picture))
 await page.keyboard.press('Escape')
 await page.keyboard.press('Tab')
 await click('story')
 assert.match(await page.locator('.objectiveBook [data-act="sand:board"]').textContent(),/Jade ile rövanş.*10:15/)
 await pic('plan')
 assert.deepEqual(errors,[])
 stamp('Published build: walking, controls, finish, rematch, photo and task passed')
}catch(error){
 console.log('Errors',errors.slice(0,4))
 await pic('failure').catch(()=>{})
 throw error
}finally{
 await page.context().close()
 if(video)console.log('Video file',await video.path())
 await browser.close()
}
