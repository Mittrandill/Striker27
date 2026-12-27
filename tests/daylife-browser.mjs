import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'

export async function daylife(page,pic){
 const c=Object.assign(createCareer(),{date:526,place:'street',x:-3.12,z:24.07,yaw:0,climate:{season:0,sky:0}})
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
 await page.waitForTimeout(200)
 if(process.argv.includes('--stops'))return benches(page,pic)
 if(process.argv.includes('--meetups'))return meetings(page,pic)
 const data=await page.evaluate(()=>{
  const {world:w,c,draw,setHUD,cam}=inspectTown()
  const luca=w.walkers.find(o=>o.id===320),days={},shots=[],log=[]
  const seen=new Set()
  let t=0,run=0,longest=0,travel=0,old='',latest=0,pairTime=0
  const state=o=>o.peer?'chat':o.commuting&&!o.atStop?'walking':o.interlude?.kind||'idle'
  window.followLuca=()=>{
   for(let j=0;j<90;j++){
    t+=.12;c.date+=.132
    const [x,z]=[luca.x,luca.z]
    w.update(.12,{},t)
    if(!Number.isFinite(luca.x+luca.z))throw Error('Lost Luca')
    travel+=Math.hypot(luca.x-x,luca.z-z)
    const doing=state(luca)
    if(luca.atStop&&luca.peer?.id===321)pairTime+=.12
    if(old!==doing){
     log.push([Math.round(c.date),doing,+luca.x.toFixed(1),+luca.z.toFixed(1)]);old=doing;latest=t
    }
    if(doing==='touch'&&luca.task?.root.visible){run+=.12;longest=Math.max(longest,run)}else run=0
    for(const o of w.walkers)if(!o.closed&&!o.aboard){
     const record=days[o.id]??=[]
     if(!record.includes(state(o)))record.push(state(o))
    }
    if(t-latest<1.23||seen.has(doing)||doing==='idle'||!luca.q.root.visible)continue
    const d=doing==='walking'?4.57:3.36
    const a=luca.q.root.rotation.y+.62
    setHUD()
    cam.position.set(luca.x+d*Math.sin(a),1.567,luca.z+d*Math.cos(a))
    cam.lookAt(luca.x,1.026,luca.z)
    draw(performance.now(),false)
    seen.add(doing);shots.push(doing)
    return doing
   }
  }
  window.daylifeReport=()=>({t,longest,travel,log,shots,days,pairTime})
  return [luca.x,luca.z]
 })
 console.log('Shore at',data)
 for(let j=0;j<46;j++){
  const name=await page.evaluate(()=>followLuca())
  if(name)await pic('luca-'+name,48)
 }
 const result=await page.evaluate(()=>daylifeReport())
 const movers=Object.values(result.days).filter(a=>a.length>=3).length
 console.log('Minutes',Math.round(result.t*1.1),'variety',movers,'travel',Math.round(result.travel),'longest keep-ups',result.longest,'meeting',Math.round(result.pairTime),'activities',result.log)
 assert.ok(result.longest<7.3&&result.travel>4&&result.shots.length>=4)
 assert.ok(movers>24)
 assert.ok(result.pairTime>4)
 const rain=await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  const o=w.walkers.find(o=>o.id===320)
  c.climate.sky=3;c.date=915;w.weather.climate.reset(c)
  for(let j=0;j<350;j++){
   c.date+=.099;w.update(.09,{},j*.09)
   if(o.task?.root.visible&&o.interlude?.kind==='touch')return 'ball in rain'
  }
  return o.agenda.plan.wet
 })
 assert.equal(rain,true)
 const staff=await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  Object.assign(c,{date:568,x:82,z:-3.61})
  c.climate.sky=0
  w.weather.climate.reset(c)
  const attendant=w.walkers.find(o=>o.staff?.id==='attendant')
  const watch=new Set()
  function tick(){
   c.date+=.11
   w.update(.1,{},c.date)
   if(attendant.interlude)watch.add(attendant.interlude.kind)
   return attendant.pose
  }
  const welcome=tick()
  for(let j=0;j<35;j++)tick()
  const work=tick()
  c.x+=3;tick()
  c.x-=3
  const immediate=tick()
  for(let j=0;j<241;j++)if(tick()==='talk')throw Error('Repeated greeting')
  c.x+=3;tick()
  c.x-=3
  return [welcome,work,immediate,tick(),watch.size]
 })
 assert.deepEqual(staff.slice(0,4),['talk','','','talk'])
 assert.ok(staff[4]>=2)
 console.log('Resident pauses, shore movement, local variety, counter greeting and wet-weather interruption passed')
}

async function benches(page,pic){
 const overview=await page.evaluate(()=>{
  const {world:w,c,cam,setHUD,draw}=inspectTown()
  w.streets.medical.check=Infinity
  const clashes=[],blocked=[],seats=[],doubles=[]
  for(const sky of [0,3])for(let d=0;d<7;d++)for(const minute of [694,715,739,763,786,810,842]){
   Object.assign(c,{date:1440*d+minute,x:85,z:-11})
   c.climate.sky=sky;w.weather.climate.reset(c)
   for(let j=0;j<3;j++)w.update(.093,{},j*.093)
   const guests=w.routines.people.filter(o=>!o.closed&&!o.aboard&&o.atStop&&o.agenda.plan.key==='break')
   const used=new Set()
   for(const o of guests){
    if(o.bench){
     if(used.has(o.bench.x)||sky===3)doubles.push([d,minute,sky,o.id,o.bench.x])
     used.add(o.bench.x);seats.push(o.bench.x)
    }
    if(w.routines.nav.paths.hits(o.x,o.z,.21))blocked.push([o.id,o.x,o.z])
    for(const a of guests)if(a.id<o.id&&Math.hypot(o.x-a.x,o.z-a.z)<.49)clashes.push([o.id,a.id,o.x,o.z])
   }
  }
  Object.assign(c,{date:737,x:-15,z:25.61})
  c.climate.sky=0;w.weather.climate.reset(c)
  for(let j=0;j<35;j++){w.update(.06,{},j*.06);c.date+=.066}
  const o=w.walkers.find(p=>p.bench?.x===-14)
  if(!o)throw Error('No first-day visitor on the west bench')
  const s=o.bench
  cam.position.set(-11.59,1.414,23.71);cam.lookAt(s.x+.3,.849,s.z)
  setHUD();draw(performance.now(),false)
  return {id:o.id,weight:o.q.motion.seated,seats:new Set(seats).size,clashes,blocked,doubles}
 })
 console.log('Lunch stops',JSON.stringify({...overview,clashes:[...new Set(overview.clashes.map(a=>a.slice(-2).join(',')))].slice(0,16),blocked:[...new Set(overview.blocked.map(a=>a.slice(-2).join(',')))].slice(0,16)}))
 await pic('quay-sitting',300)
 const shared=await page.evaluate(id=>{
  const {world:w,c,cam,draw,interaction,setHUD,updateLife}=inspectTown()
  const o=w.walkers.find(p=>p.id===id),s=o.bench
  Object.assign(c,{x:s.x-.395*s.side,z:s.z+.918,yaw:0})
  w.yaw=0
  if(w.spot()?.id!=='bench')throw Error('No shared bench '+w.spot()?.id)
  interaction()
  for(let j=0;j<28;j++)updateLife(.05)
  cam.position.set(s.x-1.58,1.28,s.z+3.06);cam.lookAt(s.x,.864,s.z)
  setHUD();draw(performance.now(),false)
  return [w.pose,Math.abs(o.q.root.position.x-w.player.root.position.x)]
 },overview.id)
 await pic('quay-beside',280)
 console.log('Shared seat',shared)
 assert.equal(shared[0],'sit')
 assert.ok(shared[1]>.72)
 assert.equal(overview.weight,1)
 assert.ok(overview.seats>=3)
 assert.equal(overview.doubles.length,0)
 assert.equal(overview.clashes.length,0)
 assert.equal(overview.blocked.length,0)
}

async function meetings(page,pic){
 const check=await page.evaluate(()=>{
  const {world:w,c}=inspectTown(),bad=[],rooms=new Set(),pairs=new Set(),scheduled=new Set()
  // Check each planned meeting in isolation. Unscheduled medical calls
  // are allowed to interrupt a visit and are exercised separately.
  w.streets.medical.check=Infinity
  for(const sky of [0,3])for(let day=0;day<7;day++)for(const minute of [935,988,1041,1100]){
   Object.assign(c,{x:98,z:8,date:day*1440+minute})
   c.climate.sky=sky;w.weather.climate.reset(c)
   for(let j=0;j<9;j++){w.update(.08,{},j*.08);c.date+=.088}
   for(const o of w.routines.people){
    const m=o.agenda.plan?.meeting
    if(!m||o.agenda.plan.breakAt!==m)continue
    const other=w.routines.people.find(a=>a.id===m.other),n=other?.agenda.plan?.meeting
    const key=[m.room,o.id,m.other,day,sky].join('/')
    if(!n)bad.push([key,'missing'])
    if(w.paths.hits(m.x,m.z,.2))bad.push([key,'blocked',m.x,m.z])
    if(n&&!w.paths.line([m.x,m.z],[n.x,n.z]))bad.push([key,'wall'])
    if(!w.routines.nav.route(o.agenda.entry,m).length&&Math.hypot(o.agenda.entry.x-m.x,o.agenda.entry.z-m.z)>1)bad.push([key,'no path'])
    rooms.add(m.room)
    const event=[day,sky,Math.min(o.id,other.id)].join('/')
    scheduled.add(event)
    if(o.peer&&o.peer===other)pairs.add(event)
   }
  }
  return {bad,rooms:[...rooms],pairs:pairs.size,missed:[...scheduled].filter(k=>!pairs.has(k))}
 })
 console.log('Meetups',check.rooms,check.pairs,check.missed,check.bad.slice(0,3))
 const visible=await page.evaluate(()=>{
  const {world:w,c,setHUD,cam,draw}=inspectTown()
  c.climate.sky=0
  c.date=951;c.x=-3;c.z=16.23;w.weather.climate.reset(c)
  for(let j=0;j<40;j++){c.date+=.066;w.update(.06,{},j*.06)}
  const o=w.walkers.find(o=>o.id===320),p=w.walkers.find(o=>o.id===321)
  setHUD()
  cam.position.set(-2.34,1.463,23.54);cam.lookAt(-2.41,1.269,20.48)
  cam.fov=37;cam.updateProjectionMatrix();draw()
  return [o.peer===p,p.peer===o,o.activity,p.activity]
 })
 console.log(visible)
 await pic('paired-shore',260)
 assert.ok(visible[0]&&visible[1])
 assert.deepEqual(check.bad.slice(0,5),[])
 assert.equal(check.rooms.length,9)
 assert.equal(check.pairs,56)
 const listen=async (button,shot)=>{
  if(button)await page.locator('#overlay [data-act="'+button+'"]').first().click({timeout:6500})
  const speech=await page.evaluate(()=>{
   const {updateLife,draw,world:w}=inspectTown()
   for(let i=0;i<18;i++)updateLife(.04)
   draw(performance.now(),false)
   const box=document.querySelector('#overlay')
   return [w.conversation?.i,box.querySelector('.theirWords')?.innerText,box.querySelector('.previousLine')?.innerText]
  })
  await pic('paired-'+shot,240)
  return speech
 }
 const contact=await page.evaluate(()=>{
  const {world:w,c,setHUD}=inspectTown()
  Object.assign(c,{x:-2.53,z:21.78,yaw:-.41})
  w.yaw=c.yaw
  setHUD()
  return [w.paths.hits(c.x,c.z),w.speaker()?.id,!!w.speaker(321)]
 })
 console.log('On foot',contact)
 assert.deepEqual(contact,[false,320,true])
 await page.keyboard.press('n')
 const first=await listen(null,'luca')
 assert.equal(first[0],'resident:320')
 assert.match(first[1],/krampon/i)
 const second=await listen('hearFriend:321','sofia')
 assert.equal(second[0],'resident:321')
 assert.ok(second[2].includes(first[1]))
 assert.match(second[1],/Luca/)
 await page.keyboard.press('Escape')
 const incident=await page.evaluate(()=>{
  const {world:w,c}=inspectTown(),medical=w.streets.medical
  c.climate.sky=3
  c.date=3*1440+953
  w.weather.climate.reset(c)
  for(let i=0;i<9;i++)w.update(.08,{},i*.08)
  const nico=w.walkers.find(o=>o.id===236),oscar=w.walkers.find(o=>o.id===232)
  if(nico.peer!==oscar)return 'Missing first contact'
  const data=c.civic.rescue={id:236,at:c.date,number:17,site:0,phase:'rest',t:0,d:0,speed:0}
  if(!medical.assign(data))return 'Unable to assign a patient'
  w.routines.update(.72)
  if(oscar.peer||!oscar.agenda.plan.meeting.cancelled)return 'Missed interruption'
  medical.done()
  w.routines.update(.72)
  w.routines.snapshot()
  const atHome=nico.agenda.plan.recovering
  const saved=JSON.parse(JSON.stringify(c.civic.medicalLeave))
  c.date=4*1440+600
  w.routines.update(.72)
  return [atHome,!!saved[236],nico.closed,nico.agenda.plan.key]
 })
 console.log('Interrupted visit',incident)
 assert.deepEqual(incident,[true,true,false,'work'])
}
