// Exercise the real match screen and cameras via the isolated browser fixture.
// No match methods or inspection commands ship on window in the built game.
import assert from 'node:assert/strict'
export async function checkOfficiating(page,photo,act){
 await act('quick');await act('startmatch')
 await page.waitForSelector('#score',{state:'attached'})
 await page.waitForSelector('#fade',{state:'hidden'})
 await act('skipFilm')
 const layout=await page.evaluate(()=>fixture.snapshot.opts.layout)
 const forward=layout?'ArrowUp':'w'
 await page.keyboard.down(forward)
 await page.evaluate(()=>{for(let i=0;i<4;i++)fixture.frame()})
 await page.keyboard.up(forward)
 const boardStart=await page.evaluate(()=>{
  const {match:m,field}=fixture.snapshot
  m.time=m.seconds*43.99/90;m.stoppage.seconds=180
  for(let i=0;i<51;i++)fixture.frame()
  const a=field.fourth.actor,b=a.bones
  const v=a.root.position.clone()
  return {added:m.stoppage.added,clock:m.minute,box:document.querySelector('#addedTime').innerHTML,hand:b&&a.root.worldToLocal(b.LHand.getWorldPosition(v)).toArray()}
 })
 assert.equal(boardStart.added,3)
 assert.ok(boardStart.hand[1]>1.8)
 assert.ok(await page.locator('#addedTime').isVisible())
 await photo('board')
 await page.evaluate(()=>{
  const {field:f,cam,scene}=fixture.snapshot
  const {x,z}=f.fourth.actor.root.position
  cam.position.set(x+2.4,1.57,z+.26);cam.lookAt(x,1.45,z)
  fixture.draw()
 })
 await photo('fourth')
 await page.evaluate(()=>{
  const {match:m,field}=fixture.snapshot
  m.reset(0);m.hold=0;m.time=m.seconds*48/90
  fixture.frame()
 })
 await photo('halftime')

 assert.match(await page.locator('#kickoff').textContent(),/Devre arası/)
 assert.ok(!(await page.locator('#addedTime').isVisible()))
 const inspect=async(type,skip=false)=>{
  const state=await page.evaluate(type=>{
   const {match:m,field:f}=fixture.snapshot
   m.reset(0);m.hold=0;m.interval=0
   f.replay.clear()
   m.time=m.seconds*64.22/90
   if(type==='penalty'){
    const d=m.players[15]
    for(const p of m.players)if(p!==d&&p!==m.me)p.stun=3
    Object.assign(m.me,{x:1,z:-36.08,face:Math.PI})
    Object.assign(m.ball,{x:1,z:-36.55,y:.12,vx:0,vz:0,vy:0})
    Object.assign(d,{x:1,z:-34.38})
    f.move(0,true);f.replay.record(m,f)
    fixture.challenge(m,d,true)
   }else{
    for(const p of m.players)p.stun=4
    if(type==='offside'){
     const p=m.players[8],q=m.me
     for(const t of m.players)if(t.side)t.z=t.j?-35:-51
     m.take(p)
     Object.assign(p,{x:2,z:-29})
     Object.assign(m.ball,{x:2,z:-29,y:.12,vx:0,vz:0,vy:0})
     Object.assign(q,{x:-2,z:-35.066})
     m.pass(p,q,'through')
     f.move(0,true);f.replay.record(m,f)
     for(let i=0;i<11;i++)fixture.frame(2)
     Object.assign(m.ball,{x:q.x,z:q.z})
     m.take(q)
    }else{
     Object.assign(m.ball,{x:2.81,z:-33.7,y:.12,vx:0,vz:0,vy:0})
     Object.assign(m.me,{x:2.79,z:-33.38,face:Math.PI})
    }
    m.me.stun=0
    f.move(0,true)
    m.give(m.me,type==='offside'?0:3.28,-52.7,22,4.7,'shot');m.shot=true
   }
   for(let i=0;i<85&&!m.review;i++)fixture.frame(2)
   return {check:m.review?.type,decision:m.review?.decision,score:m.result.score.join('-'),t:m.clock,clips:f.replay.count}
  },type)
  assert.ok(state.clips>2)
  assert.equal(state.check,type)
  if(skip){
   await page.keyboard.press('Escape')
   assert.equal(await page.evaluate(()=>fixture.snapshot.modal),'pause')
   await act('close')
   await page.keyboard.press('Space')
  }else{
   const seen=new Set()
   let frames=0
   while(frames++<101){
    const pulse=await page.evaluate(()=>{
     fixture.frame(8)
     const {match:m,field:f}=fixture.snapshot
     return {done:!m.review,at:f.judge.t,stamp:m.clock,txt:document.querySelector('#varPanel b').textContent}
    })
    if(pulse.done)break
    assert.equal(pulse.stamp,state.t)
    if(seen.has(pulse.txt))continue
    seen.add(pulse.txt)
    const delay=seen.size===1?6:seen.size===2?1:seen.size===3?8:seen.size===4?1:10
    await page.evaluate(n=>{for(let i=0;i<n;i++)fixture.frame(8)},delay)
    assert.equal(await page.locator("#varPanel").isVisible(),true)
    await photo(type+'-'+seen.size)
   }
   assert.equal(seen.size,5)
  }
  const end=await page.evaluate(()=>{
   const {match:m,field:f,cam}=fixture.snapshot
   const decision=m.result.reviews.at(-1)
   if(m.celebrate>0)for(let i=0;i<42;i++)fixture.frame(5)
   return {decision,score:m.result.score,restart:m.restart,again:f.replay.playing,clips:f.replay.clips.length,fov:cam.fov}
  })
  assert.equal(await page.locator('#varPanel').isVisible(),false)
  assert.equal(end.decision.type,type)
  assert.equal(end.again,false)
  assert.equal(end.fov,58)
  if(type==='penalty')assert.equal(end.restart,'freeKick')
  if(type==='line')assert.deepEqual(end.score,[1,0])
  if(type==='offside'){
   assert.equal(end.restart,'offside')
   assert.deepEqual(end.score,[1,0])
   assert.equal(end.clips,1)
  }
 }
 await inspect('penalty')
 await inspect('line')
 await inspect('offside')
 await page.evaluate(()=>{
  const {opts}=fixture.snapshot
  opts.replays=false;opts.highlights=false
 })
 await inspect('penalty',true)

 // Play the free kick actually awarded after reversing the penalty.
 // Use physical browser events, including a correction before the run-up.
 const frames=n=>page.evaluate(n=>{for(let i=0;i<n;i++)fixture.frame(2)},n)
 const turn=async(code,n)=>{
  await page.keyboard.down(code)
  await frames(n)
  await page.keyboard.up(code)
  return page.evaluate(()=>fixture.snapshot.match.dead?.turn?.angle)
 }
 const left=await turn('ArrowLeft',10)
 assert.ok(left<-.05,'tap left after VAR')
 const right=await turn('ArrowRight',23)
 assert.ok(right>.09,'correct to the right after VAR')
 const shot=layout?'d':'Semicolon'
 await page.keyboard.down(shot)
 await frames(12)
 const loaded=await page.evaluate(()=>[fixture.snapshot.match.charge,fixture.snapshot.match.dead.turn.angle])
 assert.ok(loaded[0]>.36)
 assert.equal(loaded[1],right)
 await photo('free-kick')
 await page.keyboard.up(shot)
 const action=await page.evaluate(()=>fixture.snapshot.match.dead.choice)
 assert.equal(action.mode,'shot')
 assert.equal(action.aim.turn,right)
 await frames(19)
 const struck=await page.evaluate(()=>{
  const m=fixture.snapshot.match
  return [m.result.shots.at(-1)?.kind,!m.dead,m.ball.vx]
 })
 assert.deepEqual(struck.slice(0,2),['freeKick',true])
 assert.ok(struck[2]>0)
 console.log('Free kick after VAR',shot,loaded[0],struck[2])

 await page.evaluate(()=>{
  const {match:m}=fixture.snapshot
  m.reset(0);m.hold=0
  m.time=m.seconds*88.99/90
  m.stoppage.seconds=120
  fixture.frame(3)
 })
 assert.equal(await page.locator('.scoreboard em').textContent(),'+2')
 await page.evaluate(()=>{
  const {match:m}=fixture.snapshot
  m.time=m.seconds*92/90
  fixture.frame(2)
 })
 assert.equal(await page.locator('.videoList div').count(),4)
 await photo('official-results')
 console.log('Both score clocks, end of the first half, fourth official, VAR monitor, replays, pause, skip, resulting decisions and one goal archived')
}
