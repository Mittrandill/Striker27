import {createCareer} from '../src/career.js'
import {garage,carPoint} from '../src/driving.js'

export async function drive(page,pic){
 const c=Object.assign(createCareer(),{x:.38,z:-3.6,place:'street',yaw:0,bag:['ball'],climate:{season:1,sky:0,time:1}})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },c)
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.waitForLoadState('networkidle')
 await page.evaluate(async()=>{
  const {world:w,c,setHUD,interaction,draw,cam,action}=window.inspectTown()
  const fleet=[w.auto.model,...w.streets.parked,...w.streets.traffic.map(v=>v.model)]
  await Promise.all(fleet.map(car=>car.userData.ready))
  const check=(ok,name)=>{if(!ok)throw Error(name+' at '+c.x+','+c.z+' · '+w.spot()?.id)}
  // Include the owner kit, individual coats and all late driver heads.
  for(const car of fleet){
   let count=0
   car.traverse(o=>{
    const m=o.material
    if(!m?.isMeshStandardMaterial&&!m?.isMeshLambertMaterial)return
    check(m.customProgramCacheKey().endsWith('-evening'),car.name+' lighting '+m.name)
    count++
   })
   check(count>4,'no lit parts in '+car.name)
  }
  const use=id=>{check(w.spot()?.id===id,id);interaction()}
  use('cafe');action('buy:7')
  check(c.hand==null&&c.cash===7300&&w.pastime?.type==='coffee','order placed, not yet delivered')
  window.carTest={w,c,check,use,setHUD,draw,cam,action}
 })
 await page.waitForFunction(()=>!window.carTest.w.pastime)
 await page.evaluate(()=>{
  const {check,c}=window.carTest
  check(c.hand===7&&c.sips===2&&c.cash===7220&&c.kahve.beans===1,'order, payment and stamp')
 })
 await page.keyboard.press('f')
 await page.waitForFunction(()=>!window.carTest.w.pose)
 await page.evaluate(()=>{
  window.requestAnimationFrame=()=>0
  const {w,c,check,use,setHUD,action,draw,cam}=window.carTest
  let t=w.clock
  const frame=(n=1,k={})=>{for(let j=0;j<n;j++)w.update(1/30,k,t+=1/30);setHUD()}
  const go=(x,z,yaw=0)=>{Object.assign(c,{x,z});Object.assign(w,{yaw,ready:false});frame()}
  Object.assign(window.carTest,{frame,go})
  check(c.sips===1,'half')
  go(5,-1.16)
  use('putCup');frame(22)
  check(!c.hand&&c.cups[0].sips===1,'place on table')
  cam.position.set(4.1,1.36,-1.26);cam.lookAt(4.77,.84,-1.99);draw()
 })
 await pic('espresso',500)
 await page.evaluate(({x,z})=>{
  const {w,c,check,use,frame,go,draw,cam,action}=window.carTest
  use('pickup')
  go(x,z,-Math.PI/2)
  use('trunk');frame(36)
  action('cargo');action('cargo:store');action('cargo:pack:0');action('close')
  check(c.car.cargo.length===2&&c.hand==null&&!c.bag.length,'load')
  const saved=JSON.parse(localStorage.getItem('s27.epic.career'))
  check(saved.car.open&&saved.car.cargo[0].sips===1&&saved.car.cargo[1].goods==='ball','saved cargo')
  frame()
  cam.position.set(x+1,1.6,z-1.97);cam.lookAt(x-1.3,.98,z+.17);draw()
 },carPoint(garage,-3.13,0))
 await pic('boot',500)
 await page.evaluate(()=>{
  const {w,c,check,use,frame,go}=window.carTest
  use('trunk');frame(24)
  go(15,3.46)
  use('driver');frame(26)
  check(c.driving&&w.auto.boarding&&w.auto.model.userData.doors.some(q=>Math.abs(q.rotation.y)>.2),'opening door')
  window.carTest.draw()
 })
 await pic('open-door',300)
 await page.evaluate(()=>{
  const {w,c,check,frame,draw}=window.carTest
  frame(7);draw()
 })
 await pic('board',300)
 await page.evaluate(()=>{
  const {w,c,check,frame}=window.carTest
  frame(30)
  check(c.driving&&!w.auto.boarding&&w.auto.model.userData.doors.every(o=>!o.rotation.y),'enter and latch')
 })
 for(const key of ['q','r','x','j','l','c'])await page.keyboard.press(key)
 await page.evaluate(()=>{
  const {w,c,check,frame,draw}=window.carTest
  const d=w.auto.drive
  check(d.wipers===1&&d.signal==='hazard'&&d.lights,'controls')
  frame(4);draw()
 })
 await pic('driving',500)
 await page.keyboard.press('v')
 await page.evaluate(()=>{
  const {w,c,frame,draw}=window.carTest
  c.climate.sky=3;frame(146);draw()
 })
 await pic('cockpit',500)
 await page.evaluate(()=>{
  const {w,c,frame,check,draw}=window.carTest
  const d=w.auto.drive,local=w.auto.model.userData.local
  const angle=local.getObjectByName('speedometer').rotation.z
  const old={x:c.car.x,z:c.car.z,yaw:c.car.yaw}
  frame(16,{KeyW:true,KeyA:true});draw()
  check(local.getObjectByName('steeringWheel').rotation.x<-.1&&local.getObjectByName('speedometer').rotation.z<angle&&d.rpm>1000,'wheel and instruments')
  Object.assign(c.car,old);Object.assign(d,{speed:0,steer:0,load:0});frame()
 })
 await pic('steer',300)
 await page.keyboard.press('v')
 await page.evaluate(()=>{
  const {w,c,check,frame,use,action,go}=window.carTest
  const d=w.auto.drive
  frame(21,{KeyW:true,KeyA:true})
  check(c.x<14.5&&c.car.yaw>3.35&&d.speed>2,'drive')
  use('driver');check(c.driving,'block unsafe exit')
  frame(45,{Space:true});check(!d.speed,'brake')
  const x=c.x
  frame(16,{KeyS:true});check(c.x>x,'reverse')
  frame(25,{Space:true});use('driver');frame(60)
  check(!c.driving,'park')
  const p=c.car
  go(p.x-3.21*Math.cos(p.yaw),p.z+3.21*Math.sin(p.yaw))
  use('trunk');action('cargo');action('cargo:take:0');action('cargo:take:0');action('close')
  check(c.hand===7&&c.sips===1&&c.bag[0]==='ball'&&!p.cargo.length,'unload')
  action('consume')
  check(c.sips===1&&w.pose==='drink','second sip in progress')
  window.inspectTown().updateLife(1.28)
  check(c.sips===0&&c.hand===7,'empty')
  w.pose=''
  go(-2.94,2.67)
  use('dispose')
  const {updateLife}=window.inspectTown()
  updateLife(.31)
  check(c.hand===7&&w.grasp.drop&&!w.grasp.drop.flight,'cup still in hand')
  updateLife(.37)
  check(c.hand===7&&w.grasp.drop.flight>0&&!w.grasp.drop.landed,'in flight')
  updateLife(.48)
  check(w.grasp.drop.landed&&!w.grasp.current.o.visible,'cup fell inside bin')
  updateLife(.08);frame()
  const save=JSON.parse(localStorage.getItem('s27.epic.career'))
  check(c.hand===null&&!c.cups.length&&!save.car.cargo.length&&save.car.x===p.x&&save.hand===null,'save')
 })
 console.log('Coffee, tables, cargo, car controls, wipers, cornering, brake, reverse, parking and disposal passed')
 await page.evaluate(()=>{
  const {w,c,check,frame,action,draw,cam}=window.carTest
  const p=c.car,d=w.auto.drive
  Object.assign(c,{driving:true,x:47,z:9})
  Object.assign(p,{x:c.x,z:c.z,yaw:0,open:false,fuel:9})
  w.auto.paths()
  w.yaw=Math.PI/2
  c.climate.sky=0
  frame(106,{KeyW:true})
  check(c.x>72&&p.fuel<9,'drive through the east exit')
  check(d.gear>=2&&d.rpm>2000,'automatic gearbox')
  w.pov=true;frame();draw()
 })
 await pic('coast-drive',350)
 await page.evaluate(()=>{
  const {w,frame,cam,draw}=window.carTest
  w.pov=false;frame()
  cam.position.set(67,5.62,13.8);cam.lookAt(88,1,-3);draw()
 })
 await pic('service-road',850)
 await page.evaluate(()=>{
  const {w,c,frame,cam,draw}=window.carTest
  frame(77,{KeyW:true});cam.position.set(111,7.3,14);cam.lookAt(138,1,1);draw()
 })
 await pic('gardens',450)
 await page.evaluate(()=>{
  const {frame,draw,cam}=window.carTest
  frame(15,{KeyW:true});cam.position.set(140,4.2,10.7);cam.lookAt(154,.7,5.2);draw()
 })
 await pic('coast-bend',400)
 await page.waitForSelector('#toast.on',{state:'hidden'})
 await page.evaluate(()=>{
  const {w,c,check,frame,draw,cam}=window.carTest
  const p=c.car,d=w.auto.drive,local=w.auto.model.userData.local
  const hood=local.getObjectByName('hood'),mirror=local.getObjectByName('leftMirror')
  const before=document.querySelector('#toast').textContent
  check(hood.rotation.z===0&&mirror.visible,'intact body')
  for(let i=0;i<160&&p.health.front===100;i++)frame(1,{KeyW:true})
  check(p.health.front<90&&p.health.engine>35&&p.health.leftMirror===100&&p.x>143&&p.x<156,'pole damage without total loss')
  check(JSON.parse(localStorage.getItem('s27.epic.career')).car.health.engine>35,'driveable after pole strike')
  const initial=hood.rotation.z
  frame(3)
  check(hood.rotation.z>initial&&mirror.parent!==null,'hood impact animation')
  // The second crash is a full-width barrier at high speed. Keep testing
  // breakdowns, disconnected mirrors and towing separately from poles.
  Object.assign(p,{x:149,z:9,yaw:0})
  Object.assign(d,{speed:21,slip:0,spin:0,impactDelay:0})
  w.wall(155.9,9,.25,8)
  for(let i=0;i<30&&p.health.engine>0;i++)frame(1,{KeyW:true})
  check(p.health.front===0&&p.health.engine===0,'severe barrier impact')
  check(JSON.parse(localStorage.getItem('s27.epic.career')).car.health.engine===0,'silent crash saved')
  frame(3)
  check(mirror.parent!==local&&mirror.position.y>.2,'mirror separation')
  frame(62)
  check(hood.rotation.z>.08&&mirror.position.y<.14&&local.getObjectByName('engineSmoke').visible,'visible damage')
  check(before===document.querySelector('#toast').textContent&&!document.querySelector('.mission').textContent.includes('Motor'),'no damage popup')
  check(!d.speed,'stall')
  cam.position.set(p.x+2.51,2.34,5.26);cam.lookAt(p.x,.8,9);draw()
 })
 await pic('collision',600)
 await page.keyboard.press('e')
 await page.evaluate(()=>window.carTest.frame(61))
 await page.keyboard.press('p')
 await page.evaluate(()=>{
  const {w,c,check,frame,draw}=window.carTest
  const start=c.car.x
  check(!c.driving&&w.auto.manual===1,'attach at free bumper')
  frame(46,{KeyS:true})
  check(c.car.x<start-1,'pull away from wall')
  const back=c.car.x
  frame(25,{KeyW:true})
  check(c.car.x>back,'push forward')
  draw()
 })
 await pic('push-car',500)
 await page.keyboard.press('e')
 await page.keyboard.press('y')
 const act=id=>page.locator('[data-act="'+id+'"]').first().click()
 await act('tow');await act('recover')
 await page.evaluate(()=>{
  const {w,c,check,frame,draw}=window.carTest
  check(c.car.x===104&&!w.auto.manual&&!c.driving&&c.car.health.engine===0,'tow with damage')
  frame(16);draw()
 })
 await pic('garage',500)
 await page.evaluate(()=>{
  const {w,c,check,go,frame,draw,cam,use,action}=window.carTest
  go(105.8,-9.75,2.5);frame(15)
  cam.position.set(102.92,1.84,-8.02);cam.lookAt(106.6,1.34,-9.52);draw()
 })
 await pic('service-bay',500)
 await page.evaluate(()=>{
  const {w,c,check,go,frame,draw,cam,use,action}=window.carTest
  c.next=c.date+4
  use('mechanic')
  check(document.querySelector('#overlay').textContent.includes('Bruno Usta'),'mechanic dialogue')
  check(document.querySelector('[data-act="maintenance:front"]').textContent.includes('4 dk'),'repair time capped at kickoff')
  action('maintenance:front');action('close');frame(6)
  check(c.date===c.next,'repair reached kickoff')
  const local=w.auto.model.userData.local
  check(c.car.health.front===100&&c.car.health.engine===0,'selective repair')
  check(local.getObjectByName('hood').rotation.z===0&&!local.getObjectByName('leftMirror'),'replace hood only')
  use('mechanic');action('maintenance:leftMirror');action('close');frame()
  check(local.getObjectByName('leftMirror')?.visible&&!local.getObjectByName('rightMirror'),'replace left mirror only')
  go(105.75,-5.4)
  cam.position.set(103.48,2.21,-8.17);cam.lookAt(104.72,1.39,-14.19);draw()
 })
 await pic('tools',500)
 await page.keyboard.press('y')
 await page.locator('[data-act="maintenance:repair"]').getByText('Hemen',{exact:false}).waitFor({timeout:3000})
 await act('maintenance:repair')
 await page.keyboard.press('Escape')
 await page.evaluate(()=>{
  const {w,c,check,frame,go,use,draw,cam}=window.carTest
  const p=c.car
  frame()
  check(p.health.front===100&&p.health.engine===100&&c.cash<7220&&!w.auto.model.userData.local.getObjectByName('engineSmoke').visible,'service')
  check(w.auto.model.userData.local.getObjectByName('rightMirror')?.visible,'full repair includes right mirror')
  Object.assign(p,{x:79,z:.84,yaw:0,fuel:.012})
  w.auto.paths()
  go(79,2.4,Math.PI/2)
  use('driver');frame(62);frame(130,{KeyW:true})
  check(p.fuel===0&&w.auto.stopped&&p.x>79&&p.x<85,'coast to a stop with empty tank')
  cam.position.set(72,2.22,7.35);cam.lookAt(82,1.75,-1);draw()
 })
 await pic('fuel',500)
 await page.evaluate(()=>window.carTest.frame(25))
 await pic('order',260)
 await page.locator('#fuelCash').fill('210')
 await act('fuel:custom')
 await page.evaluate(()=>{
  const {w,c,frame,check,draw}=window.carTest
  const station=w.auto.station
  frame(Math.round((station.end+1)*30));draw()
  check(station.amount>0&&station.amount<5&&station.tools.nozzle.visible&&station.tools.hose.visible,'pump animation')
 })
 await pic('pumping',450)
 await page.evaluate(()=>{
  const {w,c,frame,check}=window.carTest
  const station=w.auto.station
  for(let i=0;i<600&&station.active;i++)frame()
  check(!station.active&&station.rack.rack.visible&&c.car.fuel===5,'nozzle returned')
 })
 await act('wash:yes')
 await page.evaluate(()=>{
  const {w,frame,draw}=window.carTest
  frame(Math.round((w.auto.station.end+1.45)*30));draw()
 })
 await pic('cleaning',450)
 await page.evaluate(()=>{
  const {w,c,frame,check}=window.carTest
  for(let i=0;i<600&&w.auto.station.active;i++)frame()
  check(c.car.grime===0&&!w.auto.station.active,'windscreen cleaned')
  window.tipMoney=c.cash
 })
 await act('tip:50')
 await page.evaluate(next=>{
  const {w,c,check,frame}=window.carTest
  const saved=JSON.parse(localStorage.getItem('s27.epic.career'))
  check(saved.car.fuel===5&&saved.car.health.engine>99.9,'saved refuel and repair')
  check(saved.date===saved.next&&c.date===c.next,'workshop and pump preserve kickoff')
  check(saved.cash===window.tipMoney-50,'optional tip')
  frame(21,{KeyW:true})
  check(w.auto.drive.speed>1,'restart after refuelling')
  c.next=next
 },c.next)
 console.log('East exit, collision, damage, manual push and pull, recovery, repair, fuel exhaustion and refuelling passed')
 await page.evaluate(()=>{
  const {w,c,check,frame,go,draw,cam,use,action}=window.carTest
  frame(40,{Space:true});use('driver');frame(62)
  go(82,-3.61,Math.PI);frame(20)
  check(!c.driving&&w.walkers.find(o=>o.staff?.id==='attendant').pose==='talk','attendant greeting')
  const cash=c.cash,fuel=c.car.fuel
  use('attendant');action('maintenance:five')
  for(let i=0;i<600&&w.auto.station.active;i++)frame()
  action('wash:no');action('close')
  check(Math.abs(c.car.fuel-fuel-5)<1e-5&&c.cash===cash-210,'buy from attendant')
  cam.position.set(78.99,1.72,-5.4);cam.lookAt(81.2,1.18,-2.25);draw()
 })
 await pic('attendant',500)
 await page.evaluate(()=>{
  const {w,c,check,go,draw,cam,frame,use,action}=window.carTest
  go(82,-11.81)
  frame(60,{KeyW:true});frame(12)
  check(c.z< -14.6&&w.location().includes('Market'),'walk into market')
  cam.position.set(83.81,1.72,-13.16);cam.lookAt(81.89,1.37,-16.74);draw()
 })
 await pic('market',500)
 await page.evaluate(()=>{
  const {c,check,go,use,action}=window.carTest
  use('cashier');action('buy:4')
  check(c.hand===4,'buy mineral water')
  action('consume')
  go(105.7,-9.66)
  use('mechanic')
  check(!document.querySelector('#overlay [data-act^="maintenance:"]'),'mechanic needs a vehicle parked at workshop')
  action('close')
  c.driving=true
 })
 console.log('Silent collisions, breakaway mirrors, animated hood, NPC service, fuel and groceries passed')
 await page.evaluate(()=>{
  const {w,c,check}=window.carTest,st=w.streets
  const lead=st.traffic[0]
  // One car approaches on the other lane first. Reset ambient traffic
  // so loading or rendering speed cannot spawn a car on top of the test.
  const distances=[0,23,45,58,86,116,151,185,218,260]
  st.traffic.forEach((v,i)=>Object.assign(v,{d:distances[i],speed:3,passing:false,offset:0,wait:0,shoulder:null}))
  Object.assign(c.car,st.at(9,1.73))
  let passed=false,minGap=Infinity
  for(let i=0;i<720;i++){
   st.update(c,1/30,0,w.snow)
   if(lead.offset>2.6)passed=true
   for(const o of st.traffic.slice(1))minGap=Math.min(minGap,Math.hypot(lead.point.x-o.point.x,lead.point.z-o.point.z))
   if(passed&&lead.d>20&&lead.offset<.01)break
  }
  check(passed&&lead.d>20&&lead.offset<.01,'traffic failed to bypass parked car')
  check(minGap>2.2,'passing clearance')
 })
 console.log('Traffic passed a blocked lane and merged back')
}
