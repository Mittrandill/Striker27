import {createCareer,makePlayer,homeArrival} from '../src/career.js'
import assert from 'node:assert/strict'

export async function frontDoor(page,pic){
 const old=process.argv.includes('--villa')
 const name=old?'villa':'terra'
 const initial=Object.assign(old?makePlayer():createCareer(),{date:930,climate:{sky:0},x:.02,z:old?4.33:2.87,yaw:Math.PI})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },initial)
 const press=k=>page.keyboard.press(k)
 await page.reload()
 await page.locator('[data-act="resume"]').first().click()
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await page.waitForTimeout(220)
 async function frame(to){
  return page.evaluate(to=>{
   const {world:w,updateLife,draw,cam,c}=inspectTown()
   const a=w.recovery
   if(to!=null){
    const start=a.progress*a.duration,end=to*a.duration
    for(let t=start;t<end;t+=.035)updateLife(Math.min(.035,end-t))
   }
   draw(performance.now(),false)
   const {hinge,lever,grip,frame,side}=w.homeDoor,o=w.player
   const pt=grip.getWorldPosition(cam.position.clone())
   const wrist=o.bones?.[side>0?'RHand':'LHand']
   const gap=wrist?.getWorldPosition(cam.position.clone()).distanceTo(pt)
   const at=frame.worldToLocal(o.root.position.clone())
   return {angle:hinge.rotation.y,press:lever.rotation.z,gap,x:at.x,z:at.z,spot:w.spot()?.id,place:c.place}
  },to)
 }
 const revisit=process.argv.includes('--revisit')
 let district,visits=0
 const crossings=revisit?[true,false,true,false]:[true,false]
 for(const exit of process.argv.includes('--rest-only')?[]:crossings){
  const id=exit?'exit':'enter',place=exit?'street':'home'
  if(revisit&&exit&&visits){
   await page.evaluate(pos=>{
    const {world:w,c,updateLife,setHUD}=inspectTown()
    Object.assign(c,{x:pos.x,z:pos.z,yaw:pos.yaw,outfit:'kit'})
    w.yaw=pos.yaw;w.ready=false;updateLife(.03);setHUD()
   },initial)
  }
  if(!exit)await page.evaluate(()=>{
   const {c,world:w,updateLife,setHUD}=inspectTown()
   const e=w.hot.find(p=>p.id==='enter')
   c.x=e.x+.19;c.z=e.z+.665
   w.ready=false;w.yaw=.31
   updateLife(.034);setHUD()
  })
  assert.equal((await frame()).spot,id)
  await press('e')
  const time=await page.evaluate(()=>inspectTown().world.recovery?.duration)
  assert.ok(time>1.4)
  const at=1-(exit?1.86:1.52)/time
  const latch=await frame(at+.148/time)
  console.log(name,id,'latch',latch)
  await pic(name+'-'+id+'-latch',70)
  assert(latch.press>.31&&latch.gap<.19)
  const swing=await frame(at+.563/time)
  assert(swing.angle>.7)
  await pic(name+'-'+id+'-swing',70)
  const pass=await frame(.917)
  await pic(name+'-'+id+'-step',70)
  assert(pass.angle>1.39&&pass.z<.041)
  assert.equal(pass.place,exit?'home':'street')
  const started=Date.now()
  await page.evaluate(()=>inspectTown().updateLife(.36))
  await page.waitForFunction(dest=>inspectTown().world.home===(dest==='home')&&document.getElementById('fade').hidden,place,{polling:110,timeout:60000})
  await page.waitForLoadState('networkidle')
  const saved=await page.evaluate(()=>{
   const {world:w,c,draw,updateLife}=inspectTown()
   updateLife(.025);draw(performance.now(),false)
   if(!w.can(c.x,c.z)||w.recovery||w.homeDoor.hinge.rotation.y)throw Error('door left open or arrival blocked')
   return JSON.parse(localStorage.getItem('s27.epic.career'))
  })
  const p=homeArrival(initial,place)
  assert.deepEqual([saved.place,saved.x,saved.z],[p.place,p.x,p.z])
  if(exit&&revisit){
   const state=await page.evaluate(()=>{
    const {world:w,scene,c,renderer}=inspectTown()
    const floor=w.static.parent
    return {street:scene.id,attached:floor===scene,crew:w.walkers.map(o=>o.q.root.id),
     gear:w.grasp.outfit,hall:w.homeDoor.hall.visible,time:c.date,
     room:renderer.info.memory,low:navigator.deviceMemory<6}
   })
   console.log(name,'street visit',visits+1,Date.now()-started,'ms',state.room)
   assert.ok(state.attached&&!state.hall&&state.crew.length>=65)
   if(visits){
    assert.equal(state.gear,'kit')
    if(!state.low){
     assert.equal(state.street,district.street)
     assert.deepEqual(state.crew,district.crew)
    }
    assert.ok(state.time>district.time)
   }
   district=state;visits++
  }
  await pic(name+'-'+id+'-arrival'+(visits>1?'-again':''),90)
 }
 if(!process.argv.includes('--rest-only'))console.log(name,'threshold and two-way saved travel passed')
 if(process.argv.some(x=>x.startsWith('--rest')))await checkSleep(page,pic,name)
}

// Measure actual skeleton and lens travel, not just the HUD time.
async function checkSleep(page,pic,name){
 const before=await page.evaluate(()=>{
  const {c,world:w,updateLife,setHUD}=inspectTown()
  const i=c.home.findIndex(([k])=>k==='cot'||k==='bed')
  const [kind,x,z]=c.home[i]
  const point=x-(kind==='bed'?1.555:.893)
  Object.assign(c,{x:point,z:z+.594,date:1320.25})
  c.training.done=['run','stretch']
  w.ready=false
  w.yaw=1.102
  updateLife(0);setHUD()
  if(w.spot()?.id!=='item:'+i||!w.can(c.x,c.z))throw Error('Bed unavailable '+[w.spot()?.id,i,c.x,c.z])
  return [c.date,c.x,c.z]
 })
 await page.keyboard.press('c')
 await page.locator('[data-act="alarm:at:1920"]').click({timeout:5000})
 await page.keyboard.press('Enter')
 let worst={head:0,cam:0,toe:0}
 for(const pct of [10,18,22,24,27,36,55,70,74,79,86,94]){
  const stats=await page.evaluate(to=>{
   const {c,world:w,cam,updateLife,draw}=inspectTown()
   const a=w.recovery,{bones:b}=w.player
   const p=bone=>bone.getWorldPosition(cam.position.clone())
   let head=0,camD=0,toe=0
   const end=to*a.duration
   for(let t=a.progress*a.duration;t<end;t+=1/60){
    const last=p(b.Head),foot=p(b.RFoot),at=cam.position.clone()
    updateLife(Math.min(1/60,end-t))
    if(t>.07){
     head=Math.max(head,last.distanceTo(p(b.Head)))
     camD=Math.max(camD,at.distanceTo(cam.position))
     toe=Math.max(toe,foot.distanceTo(p(b.RFoot)))
    }
   }
   draw(performance.now(),false)
   return {head,cam:camD,toe,sim:[c.date,c.x,c.z],shut:a.shut,covered:a.covered}
  },pct*.01)
  assert.deepEqual(stats.sim,before)
  if(pct===55)assert(stats.shut>.95&&stats.covered)
  for(const k in worst)worst[k]=Math.max(worst[k],stats[k])
  await pic(name+'-rest-'+pct,50)
 }
 const final=await page.evaluate(()=>{
  const {world:w,c,updateLife}=inspectTown()
  updateLife(.46)
  return [c.date,w.can(c.x,c.z),!!w.recovery,!!document.querySelector('.bedClock'),w.player.motion?.shut==null]
 })
 assert.deepEqual(final,[1920,true,false,false,true])
 console.log(name,'sleep per-frame maxima',worst)
 for(const d of Object.values(worst))assert(d<.08,'a discontinuity in the sleep animation')
}
