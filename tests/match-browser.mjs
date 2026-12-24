import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

export async function matchBrowser(page,pic){
 // Run the real mixer offline so the test can't make noise on the user's device.
 const peak=await page.evaluate(async code=>{
  window.AudioContext=class extends OfflineAudioContext{
   constructor(){super(2,44100*3,44100)}
   async resume(){}
  }
  const url=URL.createObjectURL(new Blob([code+'\nexport {ctx}'],{type:'application/javascript'}))
  const mix=await import(url)
  URL.revokeObjectURL(url)
  mix.listen({sound:true,music:100,rain:100,crowd:0})
  mix.music('match');mix.windNoise(1,1);mix.sound('thunder')
  mix.sound('goal');mix.sound('attack')
  const rendered=await mix.ctx.startRendering()
  return [0,1].map(i=>rendered.getChannelData(i).slice(44100).reduce((n,v)=>Math.max(n,Math.abs(v)),0))
 },readFileSync('src/audio.js','utf8'))
 assert.deepEqual(peak,[0,0])
 const reactions=await page.evaluate(async ({code,files})=>{
  window.AudioContext=class extends OfflineAudioContext{
   constructor(){super(2,44100*13,44100)}
   async resume(){}
  }
  const url=URL.createObjectURL(new Blob([code+'\nexport {ctx}'],{type:'application/javascript'}))
  const mix=await import(url)
  URL.revokeObjectURL(url)
  const opts={sound:true,music:0,crowd:30}
  mix.listen(opts);mix.music('match')
  const {ctx}=mix
  await mix.loadStands(files)
  const times=[.45,3.55,6.65,10.15]
  const events=['save','nearMiss','goal','goal']
  const waits=times.map(t=>ctx.suspend(t))
  const rendering=ctx.startRendering()
  for(let i=0;i<times.length;i++){
   await waits[i]
   if(i===3)mix.listen({...opts,crowd:0})
   mix.sound(events[i])
   await OfflineAudioContext.prototype.resume.call(ctx)
  }
  const b=await rendering
  return times.map(t=>[0,1].map(i=>{
   const peak=(start,end)=>b.getChannelData(i).slice(start*44100,end*44100).reduce((a,c)=>Math.max(a,Math.abs(c)),0)
   return [peak(t,t+2.5),peak(t+2.67,t+2.8)]
  }))
 },{code:readFileSync('src/audio.js','utf8'),files:Object.fromEntries(['goal','applause','miss'].map(name=>
  [name,'data:audio/mpeg;base64,'+readFileSync('art/stands/'+name+'.mp3').toString('base64')]))})
 for(let i=0;i<4;i++)for(const [peak,tail] of reactions[i]){
  assert.ok(i===3?peak<.00001:peak>.002&&peak<.33)
  assert.ok(tail<.00001,'crowd should return to silence')
 }
 console.log('Save, miss, goal, muted peaks',reactions.map(c=>c[0][0].toFixed(4)))
 const levels=await page.evaluate(async code=>{
  const url=URL.createObjectURL(new Blob([code+'\nexport {ctx}'],{type:'application/javascript'}))
  const mix=await import(url)
  URL.revokeObjectURL(url)
  const opts={sound:true,music:0,rain:0,pitchVolume:78}
  mix.listen(opts);mix.music('match')
  const {ctx}=mix
  const moments=[.35,.8,1.25,1.7,2.15,2.6]
  const waiting=moments.map(t=>ctx.suspend(t))
  const render=ctx.startRendering()
  for(let i=0;i<waiting.length;i++){
   await waiting[i]
   if(i===4)mix.listen({...opts,pitchVolume:0})
   else mix.sound('kick',{kind:i===0?'pass':'shot',force:i===0?.54:1,pan:i===2?-.72:0,range:i===3?28:0})
   await OfflineAudioContext.prototype.resume.call(ctx)
  }
  const rendered=await render
  return moments.map(t=>[0,1].map(i=>{
   const data=rendered.getChannelData(i).slice(Math.floor((t-.01)*44100),Math.floor((t+.24)*44100))
   return data.reduce((v,x)=>Math.max(v,Math.abs(x)),0)
  }))
 },readFileSync('src/audio.js','utf8'))
 const [pass,shot,left,far,,muted]=levels
 assert.ok(shot[0]>pass[0]&&pass[0]>.003&&shot[0]>far[0]&&left[0]>left[1]*2)
 assert.ok(Math.max(...levels.flat())<.92&&muted[0]<.00001)
 console.log('Contact peaks',levels.map(pair=>pair.map(v=>v.toFixed(4))))
 await page.goto('http://127.0.0.1:5277/')
 await page.evaluate(()=>localStorage.setItem('s27.options',JSON.stringify({quality:1,sound:false})))
 await page.reload()
 const click=id=>page.locator('[data-act="'+id+'"]').first().click()
 await click('quick')
 assert.equal(await page.locator('#gamePlan button').count(),8)
 assert.equal(await page.locator('#pitchKeys [aria-pressed="true"]').innerText(),'WASD')
 await click('formation:2')
 assert.equal(await page.locator('#gamePlan [aria-pressed="true"]').innerText(),'4-4-2')
 await click('switch')
 assert.equal(await page.locator('#gamePlan [aria-pressed="true"]').innerText(),'4-4-2')
 assert.equal(await page.locator('.planField circle').count(),23)
 await click('formation:3')
 await click('approach:1')
 await click('layout:1')
 assert.equal(await page.locator('#gamePlan [aria-pressed="true"]').innerText(),'3-5-2')
 assert.equal(await page.locator('#approach [aria-pressed="true"]').innerText(),'Önde pres')
 await pic('match-plan',280)
 await page.setViewportSize({width:390,height:844})
 assert.ok(await page.locator('.panel').evaluate(el=>el.scrollWidth<=el.clientWidth))
 await pic('match-plan-mobile',230)
 await page.setViewportSize({width:1080,height:675})
 await click('startmatch')
 await page.waitForSelector('#score')
 assert.ok((await page.locator('#keys').innerText()).includes('Oklar'))
 await page.keyboard.press('s')
 await page.waitForSelector('#kickoff',{state:'hidden'})
 await page.waitForFunction(()=>!document.querySelector('#score').textContent.includes('00:00'))
 await page.keyboard.press('r')
 await pic('league-camera',400)
 await page.keyboard.press('Escape')
 await click('tactics')
 const paused=await page.locator('#score').innerText()
 await click('formation:7')
 await click('approach:2')
 await click('layout:0')
 assert.equal(await page.locator('#score').innerText(),paused)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.options')).formation),7)
 await click('close')
 await page.waitForFunction(()=>document.querySelector('#keys').textContent.includes('WASD'))
 await page.keyboard.press('Escape')
 await click('controls')
 assert.ok((await page.locator('#pitchKeys').innerText()).includes('Sağ Shift'))
 await page.keyboard.press('Escape')
 await click('options')
 const slider=page.locator('#crowdVolume')
 assert.equal(await slider.inputValue(),'30')
 assert.equal(await page.locator('#pitchVolume').inputValue(),'78')
 await page.locator('#pitchVolume').fill('52')
 await slider.fill('18');await click('saveopts')
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.options')).crowd),18)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.options')).pitchVolume),52)
 console.log('Stadium bed silent in stereo, match controls, broadcast view and crowd volume saved')
}
