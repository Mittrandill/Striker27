import assert from 'node:assert/strict'
import {createCareer,homeArrival} from '../src/career.js'

export async function journey(page,pic){
 const c=createCareer()
 Object.assign(c,homeArrival(c,'street'),{climate:{season:1,sky:0,time:1}})
 const high=process.argv.includes('--high')
 if(high)await page.setViewportSize({width:1080,height:675})
 else await page.setViewportSize({width:960,height:600})
 const capture=name=>pic((high?'render-':'')+name,high?3150:180)
 await page.evaluate(({c,q})=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:q,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{c,q:high?1:0})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>{
  const {world:w,c,interaction,setHUD,draw,cam}=window.inspectTown()
  let time=1
  const check=(ok,m)=>{if(!ok)throw Error(m+' at '+c.x+', '+c.z+' ('+w.spot()?.id+')')}
  const frame=(n=1,keys={})=>{
   for(let i=0;i<n;i++)w.update(1/30,keys,time+=1/30)
   setHUD()
  }
  const go=(x,z,yaw=0)=>{
   Object.assign(c,{x,z,yaw})
   Object.assign(w,{yaw,ready:false,pace:0,pitch:.106})
   w.player.root.rotation.y=Math.PI-yaw
   frame()
  }
  const use=id=>{check(w.spot()?.id===id,id);interaction();frame()}
  window.tour={w,c,go,check,frame,use,draw,cam}
  check(w.spot()?.id==='enter','starter entrance')
  go(7.55,-94.43,Math.PI/2)
  use('cycle')
  frame(25,{KeyW:true,ShiftLeft:true})
  check(c.riding&&c.x>11&&document.querySelector('#help').dataset.move==='Sür','bike movement')
  check(document.querySelector('#where').textContent.includes('km/sa')&&!document.querySelector('#touch [data-key="Space"]').hidden,'cycling speed and brake')
  cam.position.set(c.x+2,1.34,c.z+2.84);cam.lookAt(c.x,.91,c.z)
  draw()
 })
 await capture('cycling')
 await page.keyboard.press('t')
 await page.keyboard.press('m')
 await page.waitForSelector('.map polyline')
 await page.keyboard.press('Escape')
 await page.evaluate(()=>{
  const {w,c,go,frame,check,draw}=window.tour
  check(w.cycleTrial.active&&!w.cycleTrial.next,'route to start')
  go(-25,13.3,-Math.PI/2)
  frame(12,{KeyW:true})
  check(!w.cycleTrial.elapsed,'free approach')
  draw()
 })
 await capture('cycle-start')
 await page.evaluate(()=>{
  const {w,c,check,frame}=window.tour
  const xp=c.xp+c.level*100,passed=[]
  for(let i=0;i<800&&w.cycleTrial.active;i++){
   const {x,z}=w.cycleTrial.target
   if(passed.at(-1)!==w.cycleTrial.next)passed.push(w.cycleTrial.next)
   w.yaw=Math.atan2(x-c.x,c.z-z)
   frame(1,{KeyW:true,ShiftLeft:true})
  }
  check(passed.join()==='0,1,2,3,4,5,6'&&!w.cycleTrial.active,'cycle course '+passed)
  check(c.cycleBest>750&&c.cycleSplits.at(-1)===c.cycleBest,'cycle record')
  check(c.xp+c.level*100===xp+20,'cycling XP')
  check(JSON.parse(localStorage.getItem('s27.epic.career')).cycleBest===c.cycleBest,'saved ride')
 })
 await page.locator('[data-act="cycleTrial"]').click()
 await page.evaluate(()=>{
  const {w,c,go,check,frame,use,draw}=window.tour
  check(w.cycleTrial.active,'restart by touch')
  use('dismount')
  check(!c.riding&&!w.cycleTrial.active&&c.bicycle.x< -56,'park bike at club')
  check(document.querySelector('#touch [data-key="Space"]').hidden,'hide brake on foot')
  go(-36,-51.7);use('bus')
  check(c.z===-120,'bus arrival')
  go(0,-125);use('station')
  check(c.x===-36,'return from station')
  const card=c.clubCard
  go(-62.24,-54,-Math.PI/2)
  c.clubCard=null
  use('reader')
  frame(28,{KeyW:true,ShiftLeft:true})
  check(w.access.denied>0&&c.x> -64&&w.access.open===0,'denied without card')
  c.clubCard=card
  use('reader')
  frame(28)
  check(w.access.open===1&&w.access.grant,'reader opens')
  frame(31,{KeyW:true})
  check(c.x< -64&&!w.access.grant,'one admission')
  frame(36,{KeyW:true,ShiftLeft:true})
  frame(35)
  check(!w.access.open,'gate relocks')
  c.clubCard=null;w.yaw=Math.PI/2
  frame(112,{KeyW:true,ShiftLeft:true})
  check(c.x> -62,'free exit')
  c.clubCard=card
  for(const z of [-92,-21]){
   go(-61.3,z,-Math.PI/2)
   frame(24,{KeyW:true,ShiftLeft:true})
   check(c.x> -62.25,'closed side entrance')
  }
  go(-42.9,22.86,Math.PI/2)
  c.riding=true
  frame(54,{KeyW:true})
  // 1.8 s from rest with a dry sand speed limit of 3.04 m/s and drag.
  check(Math.abs(c.x+39.05)<.15&&w.sand.marked&&Math.abs(w.pace-2.91)<.1,'bike in soft sand')
  use('dismount')
  go(-44.3,24.16,Math.PI/2)
  frame(102,{KeyW:true})
  check(w.pace<1.56&&w.sand.data.some(v=>v>190),'sand footprints')
  const {cam}=window.tour
  cam.position.set(c.x-2.94,1.68,c.z+2.02)
  cam.lookAt(c.x-1.88,.32,c.z-.27)
  draw()
 })
 await capture('sandprints')
 await page.evaluate(()=>{
  const {w,c,go,check,frame,use,draw}=window.tour
  go(-120,-17.5,Math.PI);check(w.spot()?.id==='drill','club drill')
  for(const [x,z,id] of [[-77.56,-63.13,'trophy'],[-70.49,-61.19,'reception'],[-75.3,-67.7,'physio'],[-73.1,-73.85,'kitman'],[-74,-76.73,'study']]){
   go(x,z);check(w.spot()?.id===id,id)
  }
  for(let i=1;i<6;i++){
   const s=w.hot.find(s=>s.id==='pool:'+i)
   go(s.x,s.z);use(s.id)
   check(w.swimming.active&&w.swimming.contains(c.x,c.z),'pool entry')
   frame(96,{KeyW:true,ShiftLeft:true})
   check(w.swimming.contains(c.x,c.z),'pool boundary')
   use('dry')
   check(!c.swim&&c.wetness>.95,'pool exit')
  }
  go(-10.97,-101.645);use('pool:0')
  frame(41,{KeyW:true})
  draw()
 })
 await capture('swim-pool')
 await page.evaluate(()=>{
  const {w,c,go,check,frame,use,draw}=window.tour
  use('dry');frame(23,{KeyS:true})
  check(c.wetness>.91&&c.wetness<1,'drying')
  go(-20,24.83,Math.PI);use('sea')
  check(w.swimming.active&&c.z>26,'ladder')
  use('dry')
  check(c.z<25.53&&!c.swim,'shore')
  go(-42.5,22,Math.PI)
  for(let i=0;i<360&&!c.swim;i++)frame(1,{KeyW:true,ShiftLeft:true})
  check(c.swim==='sea'&&c.z>34&&document.querySelector('#help').dataset.move==='Yüz','walk into water')
  frame(51,{KeyW:true})
  check(w.player.root.position.y<0&&w.swimming.eye>-.5,'buoyancy')
  draw()
 })
 await capture('swim-sea')
 const result=await page.evaluate(()=>{
  const {w,c,check,frame,draw}=window.tour
  frame(28)
  check(w.player.root.position.y<-1.5,'tread water')
  w.yaw=0
  for(let i=0;i<380&&c.z>23;i++)frame(1,{KeyW:true,ShiftLeft:true})
  w.yaw=Math.PI;w.ready=false
  check(!c.swim&&c.z<24&&c.wetness>.72,'walk out onto sand')
  const trace=window.inspectTown().scene.children.find(o=>o.geometry?.attributes.born)
  check(trace?.visible,'wet tracks')
  w.pitch=.49;frame();draw()
  return {wet:c.wetness,count:trace.geometry.attributes.born.array.filter(v=>v>0).length/2}
 })
 await capture('tracks')
 assert.ok(result.count>3)
 await page.evaluate(()=>{
  const {c,frame,check}=window.tour
  frame(1450)
  check(c.wetness===0,'dry clothes')
 })
 await page.evaluate(()=>{
  const {c,w,go,use,frame,draw,check}=window.tour
  go(-42.5,23.8,Math.PI)
  use('trial')
  check(w.trial.active&&!w.trial.elapsed,'armed on land')
  for(let i=0;i<400&&c.z<37.04;i++)frame(1,{KeyW:true,ShiftLeft:true})
  check(c.swim==='sea'&&w.trial.next===0&&!w.trial.elapsed,'timing starts at buoy one')
  w.pitch=.29;w.ready=false
  frame(1,{KeyW:true})
  draw()
 })
 await capture('seatrial')
 await page.evaluate(()=>{
  const {c,w,frame,use,check}=window.tour
  const xp=c.xp+100*c.level
  const passed=[]
  for(let i=0;i<1300&&w.trial.active;i++){
   const {x,z}=w.trial.target
   if(passed.at(-1)!==w.trial.next)passed.push(w.trial.next)
   w.yaw=Math.atan2(x-c.x,c.z-z)
   frame(1,{KeyW:true,ShiftLeft:true})
  }
  check(passed.join()==='0,1,2,3'&&!w.trial.active&&c.seaBest>900,'buoy circuit')
  check(c.xp+100*c.level===xp+24,'first reward')
  check(JSON.parse(localStorage.getItem('s27.epic.career')).seaBest===c.seaBest,'saved time')
  use('trial')
  check(w.trial.next===1,'water restart')
  use('trial')
  check(!w.trial.active&&c.swim==='sea','cancel to free swimming')
 })
 console.log('Open-water circuit, cycling course, shuttle, card gate, free exit, side fences, sand, club, pools, swimming, tracks and drying passed',result)
}
