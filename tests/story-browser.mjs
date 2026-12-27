import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {createCareer,away} from '../src/career.js'
import {photoData} from '../src/postcards.js'

// Abbreviate the walks, the score in two drills and the match clock.
// Interactions, the result callback, album image, home scene, journal and
// reloads all run through the same functions as an unmodified career.
export async function storyTest(page,pic){
 const c=Object.assign(createCareer(),{date:545,place:'street',x:-1.8,z:16.33,energy:96,food:90,water:91,trust:82,climate:{sky:0,season:0}})
 const wide=!process.argv.includes('--close-frame')
 const saveName='s27.epic.career'
 await page.evaluate(([c,name])=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false,ceremony:false}))
  localStorage.setItem(name,JSON.stringify(c))
 },[c,saveName])
 const read=()=>page.evaluate(name=>JSON.parse(localStorage.getItem(name)),saveName)
 const click=key=>page.locator((key==='story'?'#overlay ':'')+'[data-act="'+key+'"]:visible').first().click({timeout:18000})
 const press=k=>page.keyboard.press(k)
 const ready=async()=>{
  await page.waitForSelector('#where',{timeout:65000})
  await page.waitForSelector('#fade',{state:'hidden'})
  await page.waitForLoadState('networkidle')
 }
 const resume=async()=>{
  await page.reload()
  await click('resume')
  await ready()
  await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await page.waitForTimeout(230)
 }
 const view=async name=>{
  await page.evaluate(()=>{
   for(const animation of document.querySelectorAll('.panel'))for(const a of animation.getAnimations())a.finish()
   const {draw,updateLife,world}=inspectTown()
   if(world)for(let j=0;j<21;j++)updateLife(.04)
   draw(performance.now(),false)
  })
  await pic('story-'+name+(wide?'':'-portrait'),260)
 }
 const visit=async id=>{
  const found=await page.evaluate(id=>{
   const {world:w,c,setHUD}=inspectTown()
   const actor=w.walkers.find(o=>o.spot?.id===id)
   const p=actor||w.hot.find(s=>s.id===id)
   if(!p||p.closed||p.aboard)return {id,x:p?.x,z:p?.z,error:'Absent',activity:actor?.activity,phase:actor?.agenda?.plan.key,date:c.date}
   if(p.x< -64&&c.x>=-64){
    Object.assign(c,{x:-62.89,z:-54})
    w.access.tap(c)
    for(let n=0;n<21;n++)w.access.update(c,null,.04)
    if(!w.can(-64.5,-54))throw Error('Gate stayed locked')
    c.x=-64.5
   }
   for(let j=0;j<24;j++){
    const a=j*Math.PI/12,x=p.x-.96*Math.sin(a),z=p.z+.96*Math.cos(a)
    if(!w.can(x,z))continue
    Object.assign(c,{x,z})
    w.yaw=a;w.ready=false
    w.update(.018,{},w.clock)
    setHUD()
    if(w.spot()?.id===id&&(!actor||w.speaker()===actor))return 'ok'
   }
   return {id,x:p.x,z:p.z,spot:w.spot()?.id,speaker:w.speaker()?.id,error:'No approach'}
  },id)
  assert.equal(found,'ok',JSON.stringify(found))
 }
 const mission=()=>page.locator('.mission').textContent()
 await resume()
 await press('Tab')
 await click('story')
 assert.equal(await page.locator('.chapterTrack i').count(),5)
 await view('journal')
 await page.setViewportSize({width:390,height:844})
 await view('journal-mobile')
 assert.equal(await page.locator('.objectiveBook').evaluate(o=>o.scrollWidth<=o.clientWidth+1&&
  o.querySelector('header').getBoundingClientRect().bottom<=o.querySelector('.chapterTrack').getBoundingClientRect().top),true)
 await click('trackStory')
 assert.match(await mission(),/Sofia/)
 assert.equal((await read()).followGoal,'story')
 await page.setViewportSize({width:1200,height:735})
 await resume()
 assert.match(await mission(),/Sofia/)
 await visit('friend:1')
 await press('n')
 await view('sofia')
 assert.equal(await page.locator('.talkActions .respond').count(),2)
 await press(wide?'2':'1')
 assert.equal((await read()).storyTeam,wide)
 assert.equal((await read()).story,1)
 await view('sofia-reply')
 await press('Escape')
 assert.match(await mission(),/Luca/)
 await visit('friend:0')
 await press('e')
 await click('chapter:0:2')
 assert.equal((await read()).story,2)
 await press('Escape')
 assert.match(await mission(),/Bitiricilik/)
 for(const goals of [2,4]){
  await visit('drill')
  await press('e')
  const modal=await page.evaluate(()=>inspectTown().modal)
  assert.equal(modal,'drill')
  await page.evaluate(n=>{
   const {world:w,updateLife}=inspectTown()
   const g=w.court.game
   Object.assign(g,{tries:5,goals:n,done:true})
   updateLife(.035)
  },goals)
  const r=await read()
  assert.equal(r.storyBest,goals)
  assert.equal(r.story,goals===2?2:3)
  if(goals===2){
   await press('Tab')
   await click('story')
   assert.match(await page.locator('.taskDirection').textContent(),/2\/5/)
   await view('try-again')
   await press('Escape')
  }
 }
 await press('Tab')
 await click('social')
 await click('friend:4')
 await click('reply:4:1')
 await view('promise')
 const before=await read()
 assert.equal(before.followUps[12].option,1)
 assert.equal(before.followUps[12].ready,undefined)
 assert.equal(before.cash,c.cash)
 await press('Escape')
 await visit(away(before)?'teamBus':'stadium')
 await press('e')
 await click('startmatch')
 if(away(before))await press('Space')
 await page.waitForSelector('#score',{timeout:65000})
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.evaluate(async()=>{
  const {match:m,field:f,draw}=inspectTown()
  if(m.awaiting)m.awaiting=false
  for(let t=0;t<40;t++){
   m.step(.024)
   f.move(.024)
  }
  draw()
 })
 await page.waitForLoadState('networkidle')
 await view('pitch')
 await page.evaluate(()=>inspectTown().match.fullTime())
 await page.waitForSelector('[data-act="finish"]')
 const result=await read()
 assert.equal(result.story,4)
 assert.equal(result.storyMatch.round,1)
 assert.deepEqual(result.storyMatch.score,result.results[0].score)
 assert.ok(photoData(result.storyFrame))
 writeFileSync('tests/captures/story-'+(wide?'wide':'portrait')+'.jpg',Buffer.from(result.storyFrame.split(',')[1],'base64'))
 assert.ok(result.followUps[12].ready)
 await click('finish')
 await ready()
 await press('Tab')
 await click('story')
 await view('match')
 await click('friend:4:job12')
 await click('report:12')
 await view('receipt')
 const paid=await read()
 assert.equal(paid.cash-result.cash,1200)
 assert.ok(paid.followUps[12].done)
 await press('Escape')
 await visit('friend:1')
 await press('n')
 await view('print')
 await press(wide?'1':'2')
 await view('ending')
 const final=await read()
 assert.equal(final.story,5)
 assert.equal(final.storySponsor,!wide)
 assert.equal(final.fans-paid.fans,wide?500:0)
 assert.equal(final.cash-paid.cash,wide?0:2750)
 await press('Escape')
 await visit('enter')
 await press('e')
 await page.evaluate(()=>{for(let j=0;j<80&&inspectTown().world?.recovery;j++)inspectTown().updateLife(.04)})
 await page.waitForFunction(()=>inspectTown().world?.home,{},{polling:100,timeout:65000})
 await ready()
 await resume()
 assert.equal((await read()).story,5)
 await page.evaluate(async()=>{
  const {world:w,scene,cam,draw}=inspectTown()
  let found=false
  scene.traverse(o=>{
   if(o.material?.name==='Sofia Laurent · Side Net')found=true
  })
  if(!found)throw Error('Missing home print')
  const z=w.hot.find(s=>s.id==='exit').z+.281
  w.player.root.visible=false
  cam.position.set(.51,1.56,z-2.47)
  cam.lookAt(1.61,1.675,z)
  cam.fov=40;cam.updateProjectionMatrix()
  draw()
 })
 await pic('story-home'+(wide?'':'-portrait'),210)
 console.log('Side Net · '+(wide?'stands / neighbourhood':'close-up / sponsor')+' · tracking, reload, 2 then 4 goals, whistle, match still '+final.storyFrame.length+' bytes, contract and framed photo passed')
}
