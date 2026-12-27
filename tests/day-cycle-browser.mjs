import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {createCareer} from '../src/career.js'
import {forecast} from '../src/climate.js'

export async function seasonCycle(page,pic){
 const c=Object.assign(createCareer(),{date:1380,climate:{time:1,sky:0,season:1},place:'street',x:0,z:17.55,yaw:Math.PI})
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
 await page.waitForTimeout(250)
 const state=await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  return [w.weather.climate.now.daylight,c.climate.time??null]
 })
 assert.deepEqual(state,[0,null])
 if(process.argv.includes('--survey')){
  const lot=await page.evaluate(()=>{
   const {world:w}=inspectTown()
   return {walls:w.walls,hot:w.hot.map(({x,z,id,r})=>({x,z,id,r})),people:w.walkers.map(o=>[o.id,o.x,o.z])}
  })
  writeFileSync('tests/captures/city-survey.json',JSON.stringify(lot))
  console.log('Site survey',lot.walls.length,lot.hot.length)
 }
 for(let season=0;season<4;season++){
  const plan=forecast({date:0,climate:{season}})
  for(const [phase,date] of [['noon',740],['dusk',plan.sunset-15],['night',1380]]){
   const info=await page.evaluate(([season,date])=>{
    const {c,world:w,draw,setHUD}=inspectTown()
    Object.assign(c,{date,climate:{season,sky:0}})
    w.weather.climate.reset(c)
    for(let j=0;j<5;j++)w.update(.04,{},w.clock+.04)
    setHUD();draw(performance.now(),false)
    return [w.weather.climate.now.daylight,w.sun.sun.intensity,document.querySelector('#date').textContent]
   },[season,date])
   if(phase==='night'){assert.equal(info[0],0);assert.ok(info[1]<.5);assert.ok(info[2].includes('23:00'))}
   if(phase==='noon'){assert.equal(info[0],1);assert.ok(info[1]>3)}
   if(phase==='dusk')assert.ok(info[0]>.12&&info[0]<.86)
   await pic('season-'+season+'-'+phase,135)
  }
 }
 await page.keyboard.press('h')
 await pic('season-phone',140)
 assert.equal(await page.locator('.dayArc time').count(),2)
}
