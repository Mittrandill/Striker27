import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {settleIn} from '../src/shore.js'

// Use the live input handlers, mixer and simulation. Skip only the long
// walks between destinations and the nights separating these three days.
export async function farm(page,pic){
 const career=Object.assign(createCareer(),{place:'street',x:443,z:-83,yaw:0,climate:{season:1,sky:0,time:-1}})
 settleIn(career)
 career.shore.stock.herb=1
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },career)
 const click=id=>page.locator('[data-act="'+id+'"]:visible').first().click({timeout:7500})
 const tap=k=>page.keyboard.press(k)
 const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.career')))
 const tick=(n=1)=>page.evaluate(n=>step(n),n)
 const hold=async(n,k='e')=>{await page.keyboard.down(k);await tick(n);await page.keyboard.up(k)}
 const stage=async expected=>{
  const state=await page.evaluate(()=>{
   const {modal,world:w}=inspectTown()
   return w.pastime?.stage||modal||'street'
  })
  assert.equal(state,expected)
 }
 const go=id=>page.evaluate(id=>visit(id),id)
 const photo=async name=>{
  await page.evaluate(()=>{step();inspectTown().draw(performance.now(),false)})
  await pic('farm-'+name,225)
 }
 const start=async()=>{
  await page.reload()
  await click('resume')
  await page.waitForSelector('#where')
  await page.waitForLoadState('networkidle')
  await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await page.waitForTimeout(180)
  await page.evaluate(()=>{
   const {world:w,c,updateLife,key,setHUD}=inspectTown()
   const check=(ok,msg)=>{if(!ok)throw Error(msg)}
   const step=(n=1)=>{for(let i=0;i<n;i++)updateLife(.04)}
   const visit=(id,row=0)=>{
    check(!inspectTown().modal,'Left '+inspectTown().modal+' open before '+id)
    let dest=w.hot.filter(p=>p.id===id)[row]
    if(id==='trunk'){
     const rear=w.auto.spec.length*.5+.967
     dest={x:c.car.x-Math.cos(c.car.yaw)*rear,z:c.car.z+Math.sin(c.car.yaw)*rear}
    }
    check(dest,'Missing '+id)
    check(w.can(dest.x,dest.z),'Blocked '+id)
    Object.assign(c,{x:dest.x,z:dest.z})
    w.yaw=id==='teamBreak'?Math.PI/2:0
    w.ready=w.pov=false
    for(let i=0;i<3;i++)w.update(.04,{},w.clock)
    setHUD()
    check(w.spot()?.id===id,'Wrong spot '+w.spot()?.id+' for '+id)
   }
   const press=k=>{key(k,true);key(k,false)}
   const enter=()=>{
    check(!w.can(-85.34,-46),'Club should require a card')
    Object.assign(c,{x:-62.86,z:-53.35})
    step(25)
    check(w.access.grant&&w.access.open,'Card was not recognised with a crate')
    w.yaw=-Math.PI/2
    key('KeyW',true);step(32);key('KeyW',false);step(12)
    check(c.x< -64,'Could not enter with a crate')
   }
   const play=id=>{
    const court=w.court
    check(court.kind===id&&inspectTown().modal==='drill','Did not start '+id)
    const g=court.game
    if(id==='slalom'){
     key('KeyW',true)
     for(let i=0;i<450&&court.game;i++){
      const delta=g.target.x-g.x-g.lateral*.087
      key('KeyD',delta>.09);key('KeyA',delta<-.09);step()
     }
     for(const k of ['KeyA','KeyD','KeyW'])key(k,false)
    }else if(id==='rondo'){
     for(let i=0;i<15&&court.game;i++){
      press(g.marker.x>0?'KeyA':'KeyD')
      key('Space',true);step(9);key('Space',false)
      for(let j=0;j<110&&court.game&&g.phase!=='ready';j++)step()
     }
    }else{
     for(let i=0;i<5&&court.game;i++){
      const k=i%2?'KeyA':'KeyD'
      key(k,true);step(13);key(k,false)
      key('Space',true);step(15);key('Space',false)
      for(let j=0;j<135&&court.game&&g.flying;j++)step()
     }
    }
    check(!court.game,'Incomplete '+id)
    check(c.farm.plans[id]?.done,'Training score '+(g.score??g.goals)+' insufficient in '+id)
    check(!c.training.done.includes(id),'Individual promise bypassed attendance')
   }
   Object.assign(window,{step,visit,enter,play,w,c,check})
  })
 }
 await start()
 await tap('Tab');await click('coast:journal');await click('coast:farm')
 await photo('book')
 await click('coast:way:hens')
 assert.equal((await read()).waypoint,'hens')
 await go('lemonPress');await tap('e');await stage('shore');await tap('Escape')
 await page.evaluate(()=>{
  for(const [id,,x,z] of inspectTown().destinations.filter(d=>['cows','hens','lemonPress','teamBreak','orchard','vegetables'].includes(d[0]))){
   w.paths.flood(w.paths.nearest(x,z))
   check(w.paths.next[w.paths.nearest(5,-13)]>=0,'No path to '+id)
  }
 })
 for(const id of ['feedHens','feedCows','harvestVeg','harvestLemon']){
  await go(id);await tap('e');await tick(2);await stage('aim')
  if(id==='harvestLemon'){
   const b=await page.locator('.pickRing [data-spot="0"]').boundingBox()
   await page.mouse.move(b.x+b.width/2,b.y+b.height/2)
   await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2+138,{steps:5})
   await page.mouse.up();await stage('pass');await tick(42)
  }else{
   await tap('a');await hold(19);await stage('pass')
   await photo(id);await tick(39)
  }
  assert.deepEqual((await read()).farm.picking[id].slots,[0])
  if(id==='harvestVeg'){
   await tap('Escape')
   await start();await go(id);await tap('e');await tick(3);await stage('aim')
   assert(await page.locator('.pickRing [data-spot="0"]').isHidden())
  }
  if(id==='harvestLemon'){
   await tap('Escape')
   await page.evaluate(()=>visit('harvestLemon',1))
   await tap('e');await tick(3);await stage('aim')
   assert(await page.locator('.pickRing [data-spot="0"]').isVisible())
   await tap('1')
  }
  await tap('v');await hold(20);await tick(38)
  if(id==='harvestLemon'){
   await page.evaluate(()=>{
    const {plant}=w.pastime
    const older=w.country.vines.get('harvestLemon',0)
    check(plant.j===1&&!older.fruit[0].p.visible&&!plant.fruit[0].p.visible,'Stem not picked at both trees')
    check(plant.fruit[1].p.visible&&plant.fruit[2].p.visible,'Untouched lemon vanished')
    check(plant.gear.contents.filter(p=>p.visible).length===2,'Wrong count in basket')
   })
  }
  await tap('v');await hold(22);await tick(38)
  await stage('packed')
  if(id==='harvestLemon')await photo('recipe')
  const pin={feedHens:'cows',feedCows:'vegetables',harvestVeg:'orchard',harvestLemon:'lemonPress'}[id]
  if(id==='feedCows')await click('farm:route')
  else await tap('m')
  await tick();await stage('street')
  assert.equal((await read()).waypoint,pin)
 }

 const fill=async()=>{
  await stage('fill')
  await page.keyboard.down('e')
  const predicted=await page.evaluate(()=>{
   const s=w.pastime
   const mark=[.777,.813,.865][s.filled.length]
   for(let i=0;i<72&&s.dose<mark;i++)step()
   check(s.dose>=mark&&s.dose<=mark+.021,'Out of range '+s.dose)
   return s.dose
  })
  await page.keyboard.up('e')
  assert(predicted>=.76&&predicted<=.90)
  await tick(45)
 }
 for(const [index,id] of ['rondo','drill','slalom'].entries()){
  if(index){
   await page.evaluate(day=>{
    const missed=c.training.absences
    inspectTown().advance(c,day*1440+530-c.date,true)
    check(c.training.absences===missed+1,'Missed practice was not recorded')
    Object.assign(c,{energy:88,water:71,food:73,awake:40})
   },index)
   await go('harvestLemon');await tap('e')
   for(let i=0;i<3;i++){await hold(19);await tick(38)}
   await stage('packed');await tap('e');await tick()
  }
  await go('lemonPress');await tap('e');await stage('press')
  if(!index)await tap('2')
  await hold(16)
  if(!index)await photo('lemon')
  await tick(16);await stage('press')
  await hold(24);await tick(27)
  await hold(24);await tick(47);await stage('mix')
  if(!index)await photo('pour')
  await tick(41)
  await fill()
  if(!index){
   await tap('Escape')
   assert.equal((await read()).farm.juice.filled.length,1)
   await start();await go('lemonPress');await tap('e');await stage('fill')
   await hold(29);await photo('glass')
  }
  await fill();await fill()
  await stage('packed')
  const before=await read()
  assert.equal(before.farm.case.grade,3)
  const levels=await page.evaluate(()=>{
   const rack=w.pastime.counter.rack
   return rack.bottles.map(({root})=>root.children.find(o=>o.geometry?.parameters?.height===.138).scale.y)
  })
  assert.deepEqual(levels,before.farm.case.levels)
  assert.equal(new Set(levels).size,3)
  assert.equal(before.farm.case.herb,!index)
  assert.equal(before.shore.stock.herb,0)
  if(!index)await photo('packed')
  await tap('m');await tick(5);await stage('street')
  assert.equal((await read()).waypoint,'teamBreak')
  if(!index){
   await tap('g');assert((await read()).farm.stowed)
   await tap('g');await tick(5)
   await go('trunk');await tap('e');await tick(20);await tap('g')
   await click('cargo:crate')
   assert(!(await read()).farm.case)
   await tap('Escape');await tick(18);await photo('trunk')
   await tap('g');await click('cargo:take:0');await tap('Escape')
   await tap('e')
   assert.equal((await read()).car.cargo.length,0)
  }
  await page.evaluate(()=>enter())
  await go('teamBreak');await tap('e');await stage('choose')
  await tap(String(index+1));await tick(5)
  if(index===0){
   await tap('e');await tick(31);await photo('pass')
   await tap('Escape')
   assert.deepEqual((await read()).farm.case,before.farm.case)
   await tap('e');await stage('choose')
  }
  await tap('e');await tick(77);await stage('offer')
  if(index===0){
   await photo('offer');await tap('v');await tick(18)
  }
  await tap('e');await tick(63)
  if(!index)await photo('break')
  await tick(40);await stage('finish')
  const given=await read()
  assert(!given.farm.case)
  assert(given.farm.plans[id])
  assert.equal(given.farm.rounds,index+1)
  await tap('m');await tick();await stage('street')
  assert.equal((await read()).waypoint,id==='drill'?'court':id)
  await go(id);await tap('e');await stage('drill')
  await tick(2);await photo(id)
  await page.evaluate(id=>play(id),id)
  await stage('street')
  const kept=(await read()).farm.plans[id]
  console.log('Promise',id,kept.score)
  assert(kept.done>kept.at)
  if(index===1){
   await page.evaluate(()=>inspectTown().advance(c,1440+1018-c.date))
   await go('feedHens');await tap('e');await stage('farmRisk')
   await click('farm:accept:feedHens')
   await tick(2);await stage('aim');await tap('Escape')
   assert.equal((await read()).farm.feedHens,0)
  }
 }
 await go('teamBreak');await tap('e');await tick(18)
 await stage('portrait');await photo('team')
 await page.evaluate(()=>{
  check(w.court.squad.players.length===10&&w.court.squad.players.every(o=>o.root.visible),'Missing players')
  check(!w.court.squad.coach.root.visible&&w.court.keeper.root.parent===w.court.squad.root,'Keeper still in goal')
 })
 await tap('2');await tick(12);await tap('Space')
 await click('coast:retake')
 await tap('v');await tick(19);await tap('Space')
 await photo('proof')
 await click('coast:saveShot')
 const roll=await read()
 assert.equal(roll.farm.portrait,roll.postcards.photos[0].id)
 await tap('Escape');await tick(4)
 await page.evaluate(()=>{
  check(w.court.keeper.root.parent===w.court.training,'Keeper was not returned to goal')
  check(w.player.root.position.distanceTo(w.court.keeper.root.position)>10,'Lost player')
  check(!w.court.squad.secondBall.visible,'Duplicate photo ball')
  check(w.court.squad.coach.root.visible,'Hidden coach')
 })
 await start()
 await go('lemonPress');await tap('Tab');await click('coast:journal')
 // A pending invitation makes this shortcut open the team page directly.
 await click('coast:farm:team')
 await photo('complete')
 await page.setViewportSize({width:390,height:844})
 await photo('phone')
 const valid=await page.evaluate(()=>{
  const p=document.querySelector('.shoreBody')
  return p&&p.scrollWidth<=p.clientWidth+1&&document.querySelector('.groveArt')?.naturalWidth>300
 })
 assert(valid)
 await tap('Escape')
 await page.evaluate(()=>{
  Object.assign(c,{x:432,z:-82.8})
  w.ready=false;w.yaw=0;step(4)
  check(w.spot()?.id==='family:1','Conversational hotspot')
 })
 await tap('e');await stage('family');await tick(13)
 await click('farm:family:story');await tick(8)
 await click('farm:family:start');await click('farm:family:ask');await tick(16)
 await photo('invite')
 assert(await page.evaluate(()=>{
  const a=document.querySelector('.familyTalk')
  return inspectTown().cam.userData.focusDistance>1&&a.scrollWidth<=a.clientWidth+1&&
    a.querySelector('header').getBoundingClientRect().bottom<=a.querySelector('p').getBoundingClientRect().top
 }))
 await click('farm:invite:1')
 const ticket=(await read()).farm.ticket
 assert.equal(ticket.sign,1)
 await tap('Escape')
 await tick(4)
 assert.equal(await page.evaluate(()=>inspectTown().cam.userData.focusDistance),0)
 await page.setViewportSize({width:1280,height:720})
 await start()
 await page.evaluate(()=>{
  // First home fixture, no travel. Pressing the stadium control still
  // runs the actual loading transition and the normal pre-kickoff setup.
  c.round=1;c.trust=91
 })
 await go('stadium');await tap('e');await stage('lineup')
 assert.match(await page.locator('#overlay').innerText(),/Solis ailesi/)
 await click('startmatch')
 await page.waitForFunction(()=>!!inspectTown().field,null,{polling:200,timeout:60000})
 await page.evaluate(()=>{
  const {field:f,match:m,ceremony,sequence,cam,draw}=inspectTown()
  check(f.intro===0&&m.invited&&!m.isAway,'Wrong fixture')
  check(f.arena.guests.actors.length===7,'Missing family or neighbours')
  // Instanced positions live in the shader. A default geometry sphere
  // around the origin would make entire terraces blink out at midfield.
  const sections=[0,0,0,0],seats=new Set()
  inspectTown().scene.traverse(o=>{
   if(!/^Tribün [0-3]$/.test(o.name))return
   const g=o.geometry,s=g.attributes.seat.array,{center,radius}=g.boundingSphere
   const side=+o.name.at(-1)
   check(s.length===g.instanceCount*3&&radius<15,'Wrong terrace range')
   for(let i=0;i<s.length;i+=3){
    const x=s[i],y=s[i+1],z=s[i+2]
    seats.add(side+' '+x+' '+y+' '+z)
    sections[side]++
    // Conservative reach at a leap, with both arms raised.
    const dx=Math.abs(x-center.x)+.87
    const dy=Math.max(center.y-y+.04,y-center.y+1.96)
    const dz=Math.abs(z-center.z)+.57
    check(dx*dx+dy*dy+dz*dz<=radius*radius,'Supporter outside section bounds')
   }
  })
  check(sections.every(n=>n>4000)&&seats.size===sections.reduce((a,b)=>a+b),'Missing or duplicate spectators')
  const x=m.me.x,z=m.me.z
  for(let i=0;i<143;i++)ceremony(f,.04)
  sequence('Solis ailesi · Kale arkası')
  check(m.clock===0&&m.me.x===x&&m.me.z===z,'Intro moved simulation')
  check(cam.userData.focusDistance>2&&f.familyView&&f.arena.guests.row.visible,'Cutaway not playing')
  const hidden=[]
  inspectTown().scene.traverse(o=>{if(/^Tribün /.test(o.name)&&!o.visible)hidden.push(o)})
  check(hidden.length===1&&hidden[0].geometry.instanceCount<13,'Front seats overlap the family')
  check(document.querySelector('#fixtureBar').hidden,'Overlay hides the banner')
  draw()
 })
 await pic('farm-stand',200)
 await tap('Space')
 await page.evaluate(()=>{
  const {cam,field:f,match:m}=inspectTown()
  check(!f.arena.guests.row.visible&&f.intro==null&&m.awaiting,'Skip did not restore kickoff')
  check(cam.userData.focusDistance===0&&f.ball.visible,'Focus or ball not restored')
  inspectTown().scene.traverse(o=>{if(/^Tribün /.test(o.name))check(o.visible,'Missing front seats after skip')})
  check([...f.humans,...f.officials].every(o=>o.root.visible),'Lineup stayed hidden after skip')
 })
 assert.deepEqual((await read()).farm.ticket,ticket)
 console.log('Farm · hands, persistence, trunk, club access, optional scored practices, team print and matchday invitation passed')

 // Advance the full, fixed-step match without drawing the intervening
 // frames. The standard final whistle must settle the real fixture.
 await tap('w')
 const result=await page.evaluate(()=>{
  const {match:m,resolveReview}=inspectTown()
  let seed=29,checks=0
  m.random=()=>((seed=Math.imul(16807,seed)>>>0)%65536)/65536
  for(let i=0;i<90*m.seconds&&!m.over;i++){
   if(i%62===0)m.command('pass',true)
   if(i%62===7)m.command('pass',false)
   m.update(.05)
   // No render loop drives the pitch-side monitor in this fixed-step run.
   if(m.review){
    check(resolveReview(m)&&!m.review,'Pending VAR decision after review')
    checks++
   }
  }
  check(m.result.reviews.length===checks,'VAR history disagrees with the decisions')
  check(m.over&&m.minute===90,'Game did not reach full time at '+m.minute+' after '+checks+' VAR reviews')
  return m.result.score
 })
 await page.waitForSelector('.familyMessage',{timeout:4500})
 const last=await read()
 assert.deepEqual(last.farm.letters.stand1.score,result)
 assert(!last.farm.ticket&&!last.farm.visit.forfeit)
 assert(!last.mavi?.lamps.length)
 await pic('farm-full-time',170)
 await click('finish')
 await page.waitForFunction(()=>inspectTown().world&&document.getElementById('fade').hidden,null,{polling:120,timeout:60000})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>{
  const {world,c}=inspectTown()
  Object.assign(window,{w:world,c})
  const door=w.hot.find(p=>p.id==='enter')
  check(door,'Cannot find front door')
  Object.assign(c,{x:door.x,z:door.z})
  w.yaw=0;w.ready=false;step(2)
  check(w.spot()?.id==='enter','Cannot enter home after game')
 })
 await tap('e')
 await page.evaluate(()=>{for(let j=0;j<80&&inspectTown().world.recovery?.id==='door';j++)step()})
 await page.waitForFunction(()=>inspectTown().world?.home&&document.getElementById('fade').hidden,null,{polling:120,timeout:24000})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  Object.assign(window,{w,c})
  const exit=w.hot.find(p=>p.id==='exit')
  Object.assign(c,{x:exit.x,z:exit.z,date:(Math.floor(c.farm.visit.at/1440)+1)*1440+419})
  w.yaw=0;w.ready=false;step(2)
  check(!w.mailRail.list.length&&!w.sconce,'Too early or unexpected lamp')
  c.date+=1;step(2)
  check(w.mailRail.list.length===1&&w.hot.find(p=>p.id==='mail'),'No mail')
  check(w.spot()?.id==='exit','Door blocked')
 })
 await tap('t');await tick(18);await stage('pastime')
 await photo('letter')
 await tap('e');await tick(4);await tap('Escape')
 assert(!(await read()).farm.letters.stand1.read)
 await tap('t');await tick(17);await tap('e');await tick(17)
 await photo('letter-back')
 assert((await read()).farm.letters.stand1.read)
 await tap('f');await tick(2);await tap('Escape')
 assert.equal((await read()).mavi.print,'stand1')
 await start()
 await page.evaluate(()=>{
  check(w.mailRail.list.length===1,'Duplicate mail after reload')
  check(!w.mailRail.list[0].pin.visible,'Unread mark reappeared')
 })
 await tap('Tab')
 assert.match(await page.locator('.phonePhoto img').getAttribute('src'),/^data:image\/jpeg;base64,/)
 await photo('letter-phone')
 await click('coast:journal');await click('coast:farm')
 if(!await page.locator('[data-act="coast:post:farm"]').count())await click('coast:farm:team')
 await click('coast:post:farm')
 await tick(18);await stage('pastime')
 assert.equal(await page.evaluate(()=>w.pastime.card.id),'stand1')
 await tap('Escape')
 console.log('Farm · full match',result,'morning, reversible postcard, frame, phone and reload passed')
}
