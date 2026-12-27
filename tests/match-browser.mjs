import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bundle} from '../bundle.cjs'
import {Match} from '../src/match.js'
import {createCareer,settle} from '../src/career.js'

export async function matchBrowser(page,pic){
 // Render the actual samples off-device, through the game compressor.
 const files=Object.fromEntries(['terrace','supporters','pressure','save','close','gasp','roar','away','field','spiker'].map(name=>
  [name,'data:audio/mpeg;base64,'+readFileSync('art/stadium/'+name+'.mp3').toString('base64')]))
 const {outputFiles}=await bundle({
  stdin:{resolveDir:process.cwd()+'/src',contents:readFileSync('src/audio.js','utf8')+
   "\nexport {ctx};export * from './atmosphere.js';export * from './commentary.js'"},
  bundle:true,format:'esm',write:false
 })
 const mixLevels=await page.evaluate(async ({code,files})=>{
  const hz=44100
  window.AudioContext=class extends OfflineAudioContext{
   constructor(){super(2,hz*100,hz)}
   async resume(){}
  }
  const url=URL.createObjectURL(new Blob([code],{type:'application/javascript'}))
  const mix=await import(url)
  URL.revokeObjectURL(url)
  const opts={sound:true,music:100,rain:100,crowd:0}
  mix.listen(opts)
  const {ctx}=mix
  // Kickoff may arrive before decoding finishes, even with reactions disabled.
  mix.music('match');mix.windNoise(1,1);mix.sound('thunder')
  await mix.loadStands(files)
  const game={result:{score:[0,0]},clock:0,minute:12,hold:0,celebrate:0}
  const play=(dir,z,dead=null)=>mix.updateStadium(mix.atmosphere({...game,owner:{dir,side:dir>0?1:0},ball:{x:0,z},dead}))
  const contact=(kind,force=1,pan=0,range=0)=>mix.sound('kick',{kind,force,pan,range})
  const muted={...opts,ambience:0}
  const events=[
   [3,()=>play(-1,-43)],[6,()=>play(1,-45)],
   [10,()=>{mix.listen({...opts,crowd:30});mix.sound('save')}],
   [14,()=>mix.sound('nearMiss')],[14.3,()=>mix.sound('goal')],
   [25,()=>play(-1,-41.5,{kind:'penalty',run:0})],[28,()=>play(-1,0)],
   [42,()=>mix.music('break')],[44,()=>mix.music('match')],
   [46,()=>mix.listen({...opts,sound:false})],[48,()=>mix.listen(muted)],
   [49,()=>{mix.sound('goal');play(1,46)}],
   [51,()=>contact('pass',.54)],[52,()=>contact('shot')],[53,()=>contact('shot',1,-.72)],
   [54,()=>contact('shot',1,0,28)],[55,()=>mix.listen({...muted,pitchVolume:0})],
   [56,()=>contact('shot')],[57,()=>mix.listen({...muted,crowd:30})],
   [58,()=>mix.sound('save')],[60.5,()=>mix.sound('nearMiss')],
   [61,()=>mix.sound('goal',mix.fanReaction({...game,cam:1},'goal',1))],
   [64,()=>mix.sound('goal',mix.fanReaction({...game,cam:1,minute:89},'goal',0))],
   [68,()=>mix.listen(muted)],[70,()=>mix.music('result')],[71,()=>mix.music('result')],
   [79,()=>{mix.music('menu');mix.listen({...muted,music:0})}],
   [79.25,()=>{mix.music('match');mix.comment(...mix.lines.shot,2)}],
   [79.65,()=>mix.comment(...mix.lines.lead,5)],
   [80.1,()=>{if(mix.comment(...mix.lines.press,1))throw Error('overlapping commentary')}],
   [83,()=>mix.listen({...muted,commentary:0})],[84,()=>mix.comment(...mix.lines.goal,5)],
   [87,()=>{mix.listen(opts);mix.music('result')}],
   [87.12,()=>mix.music('match')],[89,()=>mix.music('break')],
   [90,()=>mix.music('match')],[91,()=>mix.music('summary')],
   [93,()=>{mix.music('match');mix.listen({...muted,commentary:0,analyst:70})}],
   [93.3,()=>{if(!mix.comment(...mix.lines.aGoal,1,true))throw Error('analyst silent')}],
   [94.7,()=>mix.listen({...muted,analyst:0})],
   [95.5,()=>{if(mix.comment(...mix.lines.aSpace,1,true))throw Error('muted analyst')}],
   [97,()=>{if(!mix.comment(...mix.lines.post,3))throw Error('speaker muted with analyst')}]
  ]
  const waits=events.map(([t])=>ctx.suspend(t))
  const rendering=ctx.startRendering()
  for(const [i,[,act]] of events.entries()){
   await waits[i];act()
   await OfflineAudioContext.prototype.resume.call(ctx)
  }
  const rendered=await rendering
  return [0,1].map(i=>{
   const data=rendered.getChannelData(i)
   const rms=(a,b)=>Math.sqrt(data.subarray(a*hz,b*hz).reduce((n,x)=>n+x*x,0)/((b-a)*hz))
   const peak=(a,b)=>data.subarray(a*hz,b*hz).reduce((n,x)=>Math.max(n,Math.abs(x)),0)
   return {
    calm:rms(1,3),box:rms(4,6),goal:rms(15,17),
    // Cover both recording boundaries and the gaps between goal reactions.
    floor:Math.min(...Array.from({length:164},(_,i)=>rms(1+i/4,1.25+i/4))),
    paused:peak(43,44),resume:rms(45,46),masterOff:peak(47,48),fansOff:peak(49,51),
    contacts:[51,52,53,54,56].map(t=>peak(t,t+.3)),
    hush:rms(26,28),save:rms(58.25,60),miss:rms(60.65,61),away:rms(62,64),home:rms(65,67),
    whistles:[70,70.31,70.72].map(t=>peak(t,t+.28)),end:peak(72,79),max:peak(0,87),
    speech:rms(80.25,82),mutedSpeech:peak(84,87),
    replay:rms(88,89),reviewPause:peak(89.8,90),afterReview:peak(92,93),
    analyst:rms(93.51,94.68),mutedAnalyst:peak(95.4,96.95),independent:rms(97.13,98)
   }
  })
 },{code:outputFiles[0].text,files})
 for(const m of mixLevels){
  assert.ok(m.floor>.008&&m.calm>.015&&m.resume>.015,'continuous crowd through loops and resume')
  assert.ok(m.box>m.calm*1.15&&m.goal>m.box*1.2,'crowd should build under pressure and peak at a goal')
  assert.ok(m.paused<.00001&&m.masterOff<.00001&&m.fansOff<.00001)
  assert.ok(m.max<.92&&m.save>.005&&m.miss>.005&&m.away>.005)
  assert.ok(m.hush<m.calm*.8&&m.whistles.every(x=>x>.01)&&m.end<.00001)
  assert.ok(m.speech>.025&&m.mutedSpeech<.00001)
  assert.ok(m.analyst>.021&&m.mutedAnalyst<.00001&&m.independent>.021)
  assert.ok(m.replay>.015&&m.reviewPause<.00001&&m.afterReview<.00001)
  const [pass,shot,,far,off]=m.contacts
  assert.ok(shot>pass&&pass>.003&&shot>far&&off<.00001)
 }
 assert.ok(mixLevels[0].contacts[2]>mixLevels[1].contacts[2]*2)
 assert.ok(mixLevels[0].home>mixLevels[1].home&&mixLevels[0].away<mixLevels[1].away)
 console.log('Crowd RMS, calm / attack / goal',mixLevels.map(m=>[m.calm,m.box,m.goal].map(x=>x.toFixed(4))))
 // Also check the shipped bundle actually starts both recordings, only once.
 await page.addInitScript(()=>{
  window.fanLoops=0
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){
   if(this.loop&&this.buffer?.numberOfChannels===2&&this.buffer.duration>20)window.fanLoops++
   return start.apply(this,args)
  }
 })
 await page.goto('http://127.0.0.1:5277/')
 await page.evaluate(()=>localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false})))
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
 await click('squad')
 assert.equal(await page.locator('.rosterList button').count(),11)
 assert.equal(await page.locator('.rosterList [aria-pressed=true] em').innerText(),'Sen')
 assert.equal(await page.locator('.ratingBar meter').count(),9)
 for(const n of await page.locator('.rosterList b').allTextContents())assert.ok(+n>=55&&+n<=65)
 await click('squad:21');await click('player:11')
 await page.waitForFunction(()=>{
  const el=document.getElementById('portrait')
  return el?.getContext('2d').getImageData(128,141,1,1).data[3]>128
 })
 assert.ok(await page.locator('.panel').evaluate(el=>el.scrollWidth<=el.clientWidth))
 assert.equal(await page.locator('.ratingBar meter').count(),11)
 assert.match(await page.locator('.scout').innerText(),/Top tutma/)
 await pic('match-keeper-mobile',100)
 await click('squadBack')
 await page.setViewportSize({width:1080,height:675})
 await click('startmatch')
 await page.waitForSelector('#sequence')
 await pic('teams-walkout',750)
 await page.keyboard.press('Space')
 await page.waitForSelector('#kickoff')
 await page.waitForSelector('#score')
 await page.waitForFunction(()=>window.fanLoops===2)
 assert.ok((await page.locator('#keys').innerText()).includes('Oklar'))
 await page.keyboard.press('r');await page.keyboard.press('r')
 await page.waitForFunction(()=>document.querySelector('#kickoff').innerText.includes('Kafa kamerası'))
 const hud=await page.evaluate(()=>({
  clear:document.querySelector('#radar').getBoundingClientRect().left>innerWidth*.66,
  toast:document.querySelector('#toast').classList.contains('on')
 }))
 assert.deepEqual(hud,{clear:true,toast:false})
 await page.mouse.move(420,405);await page.mouse.down();await page.mouse.move(475,420,{steps:6});await page.mouse.up()
 await pic('match-head',240)
 await page.keyboard.press('r')
 await page.waitForFunction(()=>!document.querySelector('#kickoff').innerText.includes('Kafa kamerası'))
 await page.keyboard.down('s')
 await page.waitForFunction(()=>parseFloat(document.querySelector('#player .meter + .meter i')?.style.width)>42)
 await page.keyboard.up('s')
 await page.waitForFunction(()=>document.querySelectorAll('#player .meter').length===1)
 await page.waitForSelector('#kickoff',{state:'hidden'})
 await page.waitForFunction(()=>!document.querySelector('#score').textContent.includes('00:00'))
 await page.keyboard.press('r')
 await pic('league-camera',400)
 await page.keyboard.press('Escape')
 await click('tactics')
 const paused=await page.locator('#score').innerText()
 await click('squad');await click('player:4')
 assert.equal(await page.locator('.rosterList button[aria-pressed=true]').getAttribute('data-act'),'player:4')
 await click('squadBack')
 await click('formation:7')
 await click('approach:2')
 await click('layout:0')
 assert.equal(await page.locator('#score').innerText(),paused)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')).formation),7)
 await click('close')
 await page.waitForFunction(()=>document.querySelector('#keys').textContent.includes('WASD'))
 await page.keyboard.press('Escape')
 await click('controls')
 assert.ok((await page.locator('#pitchKeys').innerText()).includes('Sağ Shift'))
 await page.keyboard.press('Escape')
 await click('options')
 assert.equal(await page.locator('#passSeconds').inputValue(),'0.6')
 await page.locator('#passSeconds').selectOption('0.9')
 assert.equal(await page.evaluate(()=>window.fanLoops),2)
 assert.equal(await page.locator('#stadiumVolume').inputValue(),'50')
 await page.locator('#stadiumVolume').fill('64')
 assert.equal(await page.locator('output[for=stadiumVolume]').innerText(),'%64')
 const slider=page.locator('#crowdVolume')
 assert.equal(await slider.inputValue(),'30')
 assert.equal(await page.locator('#pitchVolume').inputValue(),'78')
 await page.locator('#pitchVolume').fill('52')
 assert.equal(await page.locator('#commentary').inputValue(),'62')
 await page.locator('#commentary').fill('42')
 assert.equal(await page.locator('#analyst').inputValue(),'58')
 await page.locator('#analyst').fill('39')
 await page.locator('#matchCamera').selectOption('2')
 await page.locator('#ceremony').uncheck()
 await page.locator('#replays').uncheck()
 assert.ok(await page.locator('#highlights').isChecked())
 await page.locator('#highlights').uncheck()
 await slider.fill('18');await click('saveopts')
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')))
 assert.equal(saved.passSeconds,.9)
 assert.equal(saved.commentary,42)
 assert.equal(saved.analyst,39)
 assert.equal(saved.matchCamera,2)
 assert.equal(saved.ceremony,false)
 assert.equal(saved.replays,false)
 assert.equal(saved.highlights,false)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')).crowd),18)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')).pitchVolume),52)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.options')).ambience),64)
 console.log('Continuous crowd, match controls, camera and independent audio settings passed')
 await checkShotHistory(page,click,pic)
}

async function checkShotHistory(page,click,pic){
 // Feed the shipped UI an ordinary saved fixture. No match state is exposed
 // through the browser and no replay buffers should survive reloading.
 const c=createCareer(),m=new Match(c,()=>{},90,true,()=>.5)
 m.awaiting=false
 for(const [side,x,target,minute] of [[0,-9,2,18],[1,-14,-7,48],[0,3.66,3.66,65]]){
  m.reset(side);m.hold=0;m.time=minute
  const p=m.players[side*11+8]
  for(const q of m.players)q.stun=3
  Object.assign(m.ball,{x,y:.13,z:37*p.dir})
  m.give(p,target,52.5*p.dir,25,4,'shot');m.shot=true
  m.update(.85)
 }
 assert.deepEqual(m.result.shots.map(s=>s.outcome),['goal','miss','post'])
 settle(c,m.result)
 await page.evaluate(c=>localStorage.setItem('s27.epic.career',JSON.stringify(c)),c)
 await page.reload()
 await click('resume')
 await page.waitForSelector('#where')
 await page.keyboard.press('Tab')
 await click('league');await click('shots:0')
 assert.equal(await page.locator('.shotPin').count(),3)
 assert.equal(await page.locator('.watchShot').count(),0)
 await page.locator('[data-filter="3"]').click()
 assert.ok(await page.locator('.shotEmpty').isVisible())
 await page.locator('[data-filter="0"]').click()
 await page.locator('.shotList [data-shot="1"]').click()
 await page.keyboard.press('ArrowDown')
 assert.equal(await page.locator('.shotList [aria-pressed="true"]').getAttribute('data-shot'),'2')
 await pic('shot-map',520)
 await page.setViewportSize({width:360,height:740})
 await page.locator('.shotView').click()
 assert.match(await page.locator('.shotTurf').textContent(),/Üst direk/)
 assert.ok(await page.locator('.shotMap').evaluate(el=>el.scrollWidth<=el.clientWidth))
 await pic('shot-height',520)
 await page.keyboard.press('Escape')
 assert.ok(await page.locator('[data-act="shots:0"]').isVisible())
 console.log('Shot history, filters, selection, keyboard and mobile elevation passed')
}
