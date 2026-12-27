import {createCareer} from '../src/career.js'
import assert from 'node:assert/strict'

export async function ferry(page,pic){
 const initial=Object.assign(createCareer(),{date:512,climate:{season:0,sky:0,time:1},place:'street',x:61.25,z:23.41,yaw:Math.PI})
 const low=process.argv.includes('--low')
 if(low){initial.date=1150;initial.climate={season:3,sky:3}}
 await page.evaluate(([c,low])=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:low?0:1,sound:true,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },[initial,low])
 const act=k=>page.locator('[data-act="'+k+'"]:visible').first().click({timeout:50000})
 const key=k=>page.keyboard.press(k)
 const snap=()=>page.evaluate(()=>{
  const {world:w,modal,c}=inspectTown(),s=w.pastime
  return [modal,c.date,c.cash,w.spot()?.id,s?.age,s?.elapsed,s?.boarding,s?.spot,document.getElementById('overlay').textContent.slice(0,145)]
 })
 await page.reload()
 await act('resume')
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 console.log('loaded',await snap())
 await key('e')
 console.log('desk',await snap())
 await act('sail:board:-1')
 console.log('board',await snap())
 if(process.argv.includes('--draw-cost')){
  await key('e')
  await page.waitForFunction(()=>inspectTown().world.pastime?.elapsed>0)
  const table=await page.evaluate(async()=>{
   const {world:w,renderer,scene,cam}=inspectTown()
   const s=w.pastime,log=[],labels=new Map([[w.static,'blocks'],[w.town.root,'town'],[w.harbour.ferry,'boat'],[w.harbour.water,'water'],[w.player.root,'player']])
   for(const rider of w.harbour.crew.people)labels.set(rider.root,'crew')
   for(const o of w.walkers)labels.set(o.q.root,o.aboard?'rider':'npc')
   for(const o of w.streets.cars)labels.set(o,'car')
   const cost=renderer.renderBufferDirect.bind(renderer)
   let totals={}
   renderer.renderBufferDirect=(eye,fog,g,m,o,r)=>{
    let tag=labels.get(o),p=o.parent
    while(p&&!tag){tag=labels.get(p);p=p.parent}
    const k=(eye===cam?'':eye.layers.isEnabled(2)?'r':'s')+(tag||m.name||'etc')
    const row=totals[k]??=[0,0]
    row[0]++
    row[1]+=(r?.count||Math.min(g.drawRange.count,g.index?.count||g.attributes.position.count))*(o.isInstancedMesh?o.count:g.instanceCount??1)/3000
    cost(eye,fog,g,m,o,r)
   }
   for(const t of [2,13,23,40,50,67]){
    s.elapsed=t
    for(let k=0;k<3;k++)await new Promise(requestAnimationFrame)
    totals={};await new Promise(requestAnimationFrame)
    log.push([t,...Object.entries(totals).filter(([,v])=>v[0]>10||v[1]>38).sort((a,b)=>b[1][1]-a[1][1]).map(([k,v])=>k+' '+v[0]+'/'+Math.round(v[1]))].join(' '))
   }
   renderer.renderBufferDirect=cost
   return log
  })
  console.log(table.join('\n'));return
 }
 if(process.argv.includes('--profile')){
  await key('e')
  await page.waitForFunction(()=>inspectTown().world.pastime?.elapsed>0)
  const records=await page.evaluate(async()=>{
   const {world:w,cam,renderer:r,scene,opts}=inspectTown()
   const s=w.pastime
   const run=w.update.bind(w),draw=r.render.bind(r),info=r.info
   let stat={},i=0
   const tick=()=>new Promise(requestAnimationFrame)
   const take=(key,value)=>stat[key]=(stat[key]||0)+value
   w.update=(...args)=>{
    const then=performance.now()
    run(...args)
    take('world',performance.now()-then);take('steps',1)
   }
   r.render=(sc,eye)=>{
    const t=performance.now()
    const group=eye===cam?'view':sc===scene?'extra':'pass'
    info.reset()
    draw(sc,eye)
    take(group,performance.now()-t)
    take(group+'calls',info.render.calls)
    take(group+'k',info.render.triangles*.001)
   }
   const log=[]
   for(const at of [2,7,13,23,31.5,40,49,60,67]){
    s.elapsed=at
    for(let j=0;j<4;j++)await tick()
    stat={};const start=performance.now()
    for(let j=0;j<15;j++)await tick()
    const ms=performance.now()-start
    log.push([at,Math.round(15000/ms),...['world','steps','view','viewcalls','viewk','extra','extracalls','extrak','pass'].map(k=>Math.round((stat[k]||0)/1.5)/10)])
   }
   w.update=run;r.render=draw
   return log
  })
  console.log('sec fps world steps view calls ktri extra calls ktri pass', records.map(row=>row.join(' ')).join('\n'))
  return
 }
 await pic('ferry-board',1204)
 console.log('after boarding',await snap())
 await page.waitForTimeout(5300)
 console.log('sailing',await snap())
 await key('e')
 await pic('ferry-at-sea',645)
 console.log('at sea',await snap())
 await key('Escape')
 console.log('return',await snap())
 await page.waitForTimeout(800)
 console.log('back',await snap())
 await key('e')
 await act('sail:seat:1')
 await act('sail:board:1')
 await page.waitForFunction(()=>inspectTown().world.pastime?.canTalk,null,{timeout:30000})
 await key('e')
 await pic('ferry-guest',340)
 const stamp=(await snap())[5]
 assert(await page.evaluate(()=>inspectTown().world.pastime.dialog))
 await page.waitForFunction(at=>inspectTown().world.pastime.elapsed>at+.57,stamp,{timeout:10000})
 await key('1')
 await key('e')
 assert(await page.evaluate(()=>inspectTown().world.pastime.trip.shared))
 const speed=()=>page.evaluate(()=>inspectTown().world.pastime.rate)
 await key('r')
 assert.equal(await speed(),3)
 if(!low){await key('r');assert.equal(await speed(),1)}
 await key('f')
 console.log('gulls',await snap())
 await page.waitForFunction(()=>inspectTown().world.pastime?.toss==null,null,{timeout:30000})
 await key('Space')
 await key('Escape')
 const samples=await page.evaluate(async()=>{
  const {world:w}=inspectTown(),log=[]
  let last=performance.now(),worst=0,total=0,frames=0,n=0
  while(w.pastime&&n++<10000){
   await new Promise(requestAnimationFrame)
   const now=performance.now(),dt=now-last
   last=now;worst=Math.max(worst,dt);total+=dt;frames++
   if(!w.pastime||w.pastime.elapsed>=10*(log.length+1)){
    log.push([w.pastime?.elapsed||'end',Math.round(frames*1000/total),Math.round(worst)])
    worst=total=frames=0
   }
   if(total>28000)throw Error('trip stalled at '+w.pastime.age+' / '+w.pastime.elapsed)
  }
  return log
 })
 console.log('guest full',samples,await snap())
 assert.equal((await snap())[2],initial.cash-225)
 assert.equal((await snap())[0],'')
}
