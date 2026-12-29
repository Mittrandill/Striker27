import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {gateMinutes} from '../src/match-day.js'

export async function publicVisit(page,pic){
 const c=Object.assign(createCareer(),{round:1,place:'arena',x:0,z:2.33,yaw:0,climate:{season:0,sky:0}})
 const night=process.argv.includes('--night')
 if(night)Object.assign(c,{next:4245,climate:{season:3,sky:3}})
 c.date=c.next-285
 const quality=process.argv.includes('--low')?0:process.argv.includes('--ultra')?2:1
 await page.evaluate(({c,quality})=>{
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
  localStorage.setItem('s27.epic.options',JSON.stringify({quality,sound:false,adaptive:false}))
 },{c,quality})
 const stage=id=>page.waitForFunction(id=>inspectTown().modal===id,id)
 const press=k=>page.keyboard.press(k)
 const click=id=>page.locator('[data-act="arena:'+id+'"]').first().click()
 const shot=id=>pic('visit-'+(night?'night-':'day-')+id,270)
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('.arrival .travelPrint [aria-label="Azure Arena"]')
 await shot('postcard')
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await shot('station')
 async function walk(id){
  const end=await page.evaluate(id=>{
   const {world:w,c,advance,setHUD}=inspectTown()
   const goal=w.hot.find(p=>p.id===id)
   const step=.04
   for(let j=0;j<550;j++){
    if(w.spot()===goal&&Math.hypot(c.x-goal.x,c.z-goal.z)<1.22)break
    const [,a]=w.paths.localRoute(c.x,c.z,goal)
    w.yaw=Math.atan2(a[0]-c.x,c.z-a[1])
    advance(c,step*1.1)
    w.update(step,{KeyW:true,ShiftLeft:true},w.clock+step)
   }
   for(let j=0;j<10;j++)w.update(step,{},w.clock+step)
   setHUD()
   return {spot:w.spot()?.id,x:c.x,z:c.z,can:w.can(c.x,c.z)}
  },id)
  assert(end.can&&end.spot===id,'Arrival at '+id+' on foot '+JSON.stringify(end))
 }
 await walk('tickets')
 await press('e');await stage('tickets')
 await click('tourPass')
 await press('Escape')
 await walk('supportShop')
 await press('e');await stage('supportShop')
 await shot('store')
 await press('Escape')
 await walk('gateB')
 await press('e');await stage('turnstile');await click('visit');await stage('tour')
 const counts=[]
 // Reuse exactly the same stands, weather, observation point and saved
 // tour. No re-entering the district between the three snapshots.
 for(const [label,minutes] of [['empty',gateMinutes+5],['filling',gateMinutes*.5],['full',0]]){
  const n=await page.evaluate(minutes=>{
   const {world:w,c,advance}=inspectTown()
   advance(c,c.next-c.date-minutes)
   const g=w.grounds
   g.tour.elapsed=0
   g.tourView(0)
   let total=0
   g.bowl.root.traverse(o=>{if(o.name.startsWith('Tribün '))total+=o.geometry.instanceCount})
   return total
  },minutes)
  counts.push(n)
  await shot(label)
 }
 console.log('Terrace counts',counts)
 assert.equal(counts[0],0)
 assert(counts[2]>15000)
 assert(Math.abs(counts[1]/counts[2]-.5)<.005)
 const planes=()=>page.evaluate(()=>[inspectTown().cam.near,inspectTown().cam.far])
 const original=await planes()
 await press('ArrowLeft')
 await page.waitForFunction(()=>inspectTown().world.grounds.tour.view===3&&inspectTown().world.grounds.rigging.visible)
 const angle=()=>page.evaluate(()=>inspectTown().world.grounds.tour.angle)
 assert((await planes())[1]>600)
 const a=await angle()
 await page.keyboard.down('d')
 await page.waitForFunction(a=>inspectTown().world.grounds.tour.angle>a+.182,a)
 await page.keyboard.up('d')
 await shot('outside')
 const before=await angle()
 const {width,height}=page.viewportSize()
 await page.mouse.move(width*.28,height*.45)
 await page.mouse.down()
 await page.mouse.move(width*.69,height*.45,{steps:4})
 await page.mouse.up()
 assert((await angle())<before-1.4)
 await press('ArrowRight')
 await page.waitForFunction(()=>inspectTown().world.grounds.tour.view===0&&!inspectTown().world.grounds.rigging.visible)
 assert.deepEqual(await planes(),original)
 await press('Escape');await stage('')
 await walk('teamDoor');await walk('gateA')
 await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  for(let i=0;i<390;i++)w.update(.04,{},w.clock+.04)
  if(c.date!==c.next||w.walkers.some(o=>!o.staff&&!o.closed))throw Error('Turnstiles did not clear at kickoff')
 })
 await walk('railReturn')
 await press('e');await stage('express')
 await click('train')
 await page.waitForFunction(()=>inspectTown().world?.c.place==='street'&&document.querySelector('#fade').hidden)
 assert.equal(await page.evaluate(()=>inspectTown().c.date),c.next)
 console.log('Station, tickets, shop, both gates, team door and station on foot, seated groups and return at kickoff passed')
}
