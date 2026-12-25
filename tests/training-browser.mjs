import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createCareer} from '../src/career.js'

async function practiceMix(page){
 const levels=await page.evaluate(async ({src,bank})=>{
  const native=window.AudioContext,hz=44100
  const shots=['lift','stretch','pedal','page','touch','control','shot','net','glove','post','shot']
  window.AudioContext=class extends OfflineAudioContext{
   constructor(){super(2,hz*(shots.length+1),hz)}
   async resume(){}
  }
  const url=URL.createObjectURL(new Blob([src+'\nexport {ctx,clips}'],{type:'application/javascript'}))
  try{
   const mix=await import(url)
   mix.listen({sound:true,music:0})
   await mix.loadField(bank)
   if(Object.keys(mix.clips).join()!=='field')throw Error('expected only the contact bank')
   const waits=shots.map((_,i)=>mix.ctx.suspend(.4+i))
   const finished=mix.ctx.startRendering()
   for(const [i,kind] of shots.entries()){
    await waits[i]
    mix.practiceSound(kind)
    if(i===shots.length-2)mix.listen({sound:true,music:0,pitchVolume:0})
    await OfflineAudioContext.prototype.resume.call(mix.ctx)
   }
   const data=(await finished).getChannelData(0)
   return shots.map((kind,i)=>[kind,data.subarray((i+.4)*hz,(i+.94)*hz).reduce((p,n)=>Math.max(p,Math.abs(n)),0)])
  }finally{
   window.AudioContext=native
   URL.revokeObjectURL(url)
  }
 },{src:readFileSync('src/audio.js','utf8'),bank:'data:audio/mpeg;base64,'+readFileSync('art/stadium/field.mp3').toString('base64')})
 console.log('Practice peaks',levels.map(([kind,p])=>kind+' '+p.toFixed(4)).join(' '))
 assert.ok(levels.pop()[1]<1e-5,'field slider mutes practice')
 for(const [kind,p] of levels)assert.ok(p>.0005&&p<.52,kind+' peak '+p)
}

export async function training(page,pic){
 await practiceMix(page)
 const c=Object.assign(createCareer(),{x:-18.03,z:-39,place:'street',yaw:Math.PI,climate:{season:1,sky:0,time:1}})
 await page.evaluate(c=>{
  localStorage.setItem('s27.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.career',JSON.stringify(c))
 },c)
 await page.reload()
 const click=id=>page.locator((id==='resume'?'':'#overlay ')+'[data-act="'+id+'"]').first().click({timeout:12000})
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('s27.career')))
 const start=async()=>{
  await click('resume')
  await page.waitForSelector('#where')
  await page.waitForLoadState('networkidle')
  await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await page.waitForTimeout(100)
  await page.evaluate(()=>{
   const {c,world:w,updateLife,key,setHUD,draw}=inspectTown()
   const step=(n=1)=>{
    for(let i=0;i<n;i++)updateLife(.04)
   }
   const go=(x,z,id)=>{
    if(!w.can(x,z))throw Error('Blocked training destination '+id)
    Object.assign(c,{x,z});w.yaw=0;w.ready=false
    w.update(.01,{},w.clock)
    setHUD()
    if(w.spot()?.id!==id)throw Error('Wrong activity '+w.spot()?.id+' instead of '+id)
    key('KeyE',true);key('KeyE',false)
   }
   const cycle=()=>{
    for(let i=0;i<500&&inspectTown().workout;i++){
     const set=inspectTown().workout
     if(set.phase==='rest'||set.rpm>=set.zone[1]-3)key('Space',false)
     else if(set.rpm<set.zone[0]+3)key('Space',true)
     step()
    }
    if(inspectTown().modal)throw Error('unfinished cardio')
   }
   const enterClub=()=>{
    go(-62.86,-53.35,'reader');step(25)
    w.yaw=-Math.PI/2
    key('KeyW',true);step(32);key('KeyW',false);step(12)
    if(c.x>=-64)throw Error('card did not grant access')
   }
   Object.assign(window,{step,go,draw,key,w,c,cycle,enterClub})
  })
 }
 const shot=async id=>{await page.evaluate(()=>draw(performance.now(),false));await pic(id,310)}
 await start()
 await page.keyboard.press('Tab')
 await click('trainingPlan')
 await shot('training-plan')
 await click('routeTraining:stretch')
 await page.keyboard.press('e')
 await page.keyboard.down('Space')
 await page.evaluate(()=>step(45))
 await shot('training-warmup')
 await page.keyboard.up('Space')
 await page.evaluate(()=>step(26))
 assert.equal(await page.locator('#setCount').textContent(),'0 / 4')
 await page.keyboard.press('Escape')
 assert.deepEqual((await read()).training.done,[])
 await page.keyboard.press('e')
 await page.setViewportSize({width:390,height:844})
 const button=page.locator('.setGuide button')
 const {x,y,width,height}=await button.boundingBox()
 assert.ok(y+height<844&&width>210)
 await page.mouse.move(x+width/2,y+height/2)
 await page.mouse.down()
 await page.evaluate(()=>step(54))
 assert.equal(await button.locator('span').textContent(),'Bırak')
 await shot('training-touch')
 await page.mouse.up()
 await page.evaluate(()=>step(26))
 assert.equal(await button.locator('span').textContent(),'Basılı tut')
 assert.equal(await page.locator('#setCount').textContent(),'1 / 4')
 await page.evaluate(()=>{
  for(let i=0;i<3;i++){
   key('Space',true);step(52);key('Space',false);step(26)
  }
  if(c.training.done.length)throw Error('credited before cooldown')
  step(17)
 })
 assert.deepEqual((await read()).training.done,['stretch'])
 await page.setViewportSize({width:1280,height:720})
 await page.reload()
 await start()
 await page.evaluate(()=>go(-16.27,-34.52,'lift'))
 await page.evaluate(()=>{
  if(!w.station?.item||w.station.item.visible)throw Error('bar still on the rack')
  window.rack=w.station.item
  key('Space',true);step(32)
 })
 await shot('training-squat')
 await page.evaluate(()=>{
  key('Space',false);step(21)
  for(let i=0;i<4;i++){
   key('Space',true);step(32);key('Space',false);step(21)
  }
  step(17)
  if(!rack.visible||w.gear.bar.visible)throw Error('bar was not returned')
 })
 assert.equal((await read()).training.attended,1)
 await page.keyboard.press('Tab')
 await click('trainingPlan');await click('camp')
 assert.equal((await read()).date,1980)
 assert.ok((await page.locator('.mission').textContent()).includes('Kartlı giriş'))
 await page.evaluate(()=>{
  if(w.can(-103,-44))throw Error('club gate bypass')
  enterClub()
  go(-103,-44,'slalom');key('KeyW',true);step(17)
 })
 await shot('training-slalom')
 await page.evaluate(()=>{
  for(let i=0;i<500&&w.court.game;i++){
   const g=w.court.game,d=g.target.x-g.x-g.lateral*.1
   key('KeyA',d<-.1);key('KeyD',d>.1);step()
  }
  if(w.court.game)throw Error('unreachable gate')
  go(-120,-16.5,'drill')
  key('Space',true);step(12)
 })
 await shot('training-shots')
 await page.evaluate(()=>{
  for(let i=0;i<5;i++){
   if(i){key('Space',true);step(12)}
   key('Space',false);step(49)
  }
 })
 const saved=await read()
 assert.equal(saved.training.attended,2)
 assert.deepEqual(saved.training.done,['stretch','lift','slalom','drill'])
 assert.equal(saved.training.deduction,0)
 await page.evaluate(()=>go(-74,-76.35,'study'))
 await shot('training-board')
 for(let i=0;i<3;i++){
  const lane=await page.evaluate(()=>inspectTown().workout.lanes.findIndex(l=>!l.blocked))
  if(!i)await click('passLane:'+lane)
  else await page.keyboard.press(''+(lane+1))
  await page.evaluate(()=>step(40))
 }
 const study=await read()
 assert.ok(study.date>=saved.date+65&&study.training.attended===saved.training.attended)
 await page.evaluate(()=>{
  go(-11.41,-34.56,'bike');key('Space',true);step(21)
  const {drive,set}=w.station
  if(drive.rotor.rotation.x<=0||!drive.cranks.every(c=>c.arm.rotation.x===set.angle&&c.pedal.rotation.x===-set.angle))throw Error('no linked flywheel')
 })
 await shot('training-bike')
 await page.evaluate(()=>cycle())
 assert.equal((await read()).stats[0],saved.stats[0]+1)
 await page.evaluate(()=>{
  const {action}=inspectTown()
  go(18.91,-1.84,'books')
  const price=c.cash
  const book=inspectTown().workout
  if(!book?.issue)throw Error('no daily issue')
  action('passLane:'+(book.open+1)%3);step(40)
  if(c.cash!==price||c.readIssue!=null)throw Error('interception charged')
 })
 await shot('training-magazine')
 await page.evaluate(()=>{
  const {workout,action}=inspectTown()
  const cash=c.cash
  action('passLane:'+workout.open);step(40)
  if(c.cash!==cash-80||c.readIssue!==1)throw Error('issue not paid')
 })
 await page.evaluate(()=>go(28,-3.34,'stadium'))
 assert.equal(await page.locator('#overlay .penalty').count(),0)
 await click('simulate')
 const promoted=await read()
 assert.equal(promoted.round,1)
 assert.equal(promoted.training.attended,2)
 assert.equal(promoted.training.fixture,promoted.next)
 assert.deepEqual(promoted.training.done,[])
 assert.doesNotMatch(await page.locator('#overlay').innerText(),/Devamsızlık kesintisi/)
 await page.reload()
 await start()
 await page.keyboard.press('Tab')
 await click('trainingPlan')
 assert.match(await page.locator('#overlay').textContent(),/Üçe bir pas/)
 await click('camp')
 await page.evaluate(()=>{
  go(-11.41,-34.56,'bike');cycle()
  go(-18.03,-39,'stretch')
  for(let i=0;i<4;i++){
   key('Space',true);step(52);key('Space',false);step(26)
  }
  step(17)
  inspectTown().action('trainingPlan')
 })
 await click('camp')
 await page.evaluate(()=>{
  enterClub();go(-134,-44,'rondo')
  const {actors,squad}=w.court.passing
  if(new Set(squad.map(q=>q.id)).size!==3||actors.some(o=>!o.root.visible))throw Error('no training partners')
  key('KeyD',true);key('KeyD',false)
  key('Space',true);step(6)
  if(w.court.game.side!==1||!w.court.game.power)throw Error('no pass preparation')
 })
 await page.keyboard.press('Escape')
 assert.deepEqual((await read()).training.done,['bike','stretch'],'cancelled rondo')
 await page.keyboard.press('e')
 await page.evaluate(()=>step(17))
 await shot('training-rondo')
 await page.evaluate(()=>{
  for(let j=0;j<14&&w.court.game;j++){
   const g=w.court.game,side=g.marker.x>0?'KeyA':'KeyD'
   key(side,true);key(side,false);key('Space',true);step(9);key('Space',false)
   for(let i=0;i<100&&w.court.game&&g.phase!=='ready';i++)step()
  }
  if(w.court.game||w.court.passing.target.visible)throw Error('incomplete rondo')
  go(-120,-16.5,'drill')
  for(let i=0;i<5;i++){
   key('Space',true);step(12);key('Space',false);step(49)
  }
 })
 const second=await read()
 assert.deepEqual(second.training.done,['bike','stretch','rondo','drill'])
 assert.equal(second.training.attended,4)
 assert.equal(second.training.deduction,0)
 assert.ok(second.training.report.rondo.score>=3)
 assert.equal(second.stats[2],promoted.stats[2]+1)
 // A long rest can run past practice. The warning must be dismissible
 // without a penalty, and the penalty must survive a reload exactly once.
 // pagehide saves the live object, so stage this as a real in-game save.
 await page.evaluate(save=>Object.assign(inspectTown().c,save),{...c,date:1110,x:-9.33,z:-38.49})
 await page.reload()
 await start()
 await page.keyboard.press('e')
 assert.equal(await page.evaluate(()=>inspectTown().modal),'restWarning')
 assert.match(await page.locator('#overlay').innerText(),/18:05/)
 await page.keyboard.press('Escape')
 assert.equal((await read()).training.absences,0)
 await page.keyboard.press('e')
 await click('restAnyway')
 await page.evaluate(()=>step(48))
 assert.equal(await page.evaluate(()=>c.training.absences),0,'still resting')
 await page.evaluate(()=>step(48))
 const late=await read()
 assert.equal(late.training.absences,1)
 assert.equal(late.training.deduction,200)
 assert.equal(late.cash,c.cash)
 assert.equal(late.trust,c.trust-5)
 assert.deepEqual(late.training.missed,['gym'])
 await page.reload()
 await start()
 await page.evaluate(()=>step(34))
 assert.deepEqual(await page.evaluate(()=>[c.training.absences,c.training.deduction,c.trust]),[1,200,c.trust-5])
 await page.evaluate(()=>go(28,-3.34,'stadium'))
 assert.match(await page.locator('#overlay .penalty').innerText(),/1 seansı.*400/)
 assert.equal(await page.evaluate(()=>c.training.deduction),200,'lineup is just a preview')
 await click('simulate')
 assert.match(await page.locator('#overlay').innerText(),/Devamsızlık kesintisi\s+−.*400/)
 const paid=await read()
 assert.equal(paid.training.absences,2)
 assert.equal(paid.training.deduction,0)
 const {goals,assists,score:[home,away]}=paid.results[0]
 const due=c.salary-400+800*goals+480*assists+(home>away?650:0)+Math.round(paid.bonds[4]*5)
 assert.equal(paid.cash,late.cash+due)
 console.log('Two fixture cycles, input, cooldown, cancel, reload, phone, camp, card, slalom, shooting, tactics, bike, rondo, fines and match pay passed')
}
