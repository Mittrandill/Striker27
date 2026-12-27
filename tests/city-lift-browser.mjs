import {createCareer} from '../src/career.js'
import {bayCentre,centreGate,liftOperator,liftWalk,cityLift} from '../src/civic-sites.js'
import assert from 'node:assert/strict'

export async function checkTower(page,pic){
 const c=Object.assign(createCareer(),centreGate,{x:centreGate.x+.11,place:'street',yaw:-Math.PI/2,date:730,climate:{sky:0},
  car:{x:-37.61,z:-5.66,yaw:Math.PI,store:'B3',cargo:[{goods:'ball'}],open:false,model:'m4'}})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },c)
 const key=k=>page.keyboard.press(k)
 await page.reload()
 await page.locator('[data-act="resume"]').first().click()
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await page.waitForTimeout(270)
 await page.evaluate(()=>{window.stepLift=()=>{
  const {world:w,updateLife,draw,setHUD}=inspectTown()
  updateLife(.033)
  if(!inspectTown().modal)setHUD()
  draw(performance.now(),false)
 }})
 const result=await page.evaluate(points=>{
  const {world:w,c}=inspectTown()
  window.stepLift()
  return {at:[c.car.x,c.car.z,c.car.yaw],where:w.location(),spot:w.spot()?.id,clear:points.map(p=>w.can(p.x,p.z)),
   old:w.walls.filter(([x,z,a,b])=>Math.abs(x+37.61)<a+2.94&&Math.abs(z+5.66)<b+4.88),
   car:w.auto.obstacle(c.car.x,c.car.z,c.car.yaw,{model:c.car.model})?.depth||0}
 },[centreGate,liftWalk,liftOperator,bayCentre,{x:-37.61,z:-5.66}])
 console.log(result)
 await pic('lift-gate',120)
 assert.deepEqual(result.at,[cityLift.x,cityLift.z,cityLift.yaw])
 assert.equal(result.spot,'tower')
 assert.equal(result.old.length,0)
 assert.ok(result.clear.every(Boolean))
 assert.equal(result.car,0)
 const call=async up=>{
  await key('e')
  await page.locator('[data-act="callLift"]').click({timeout:4500})
  const step=await page.evaluate(()=>{
   const {world:w,c,modal,updateLife,draw}=inspectTown()
   if(modal!=='parking')throw Error('Lift '+modal+' '+document.querySelector('#toast')?.textContent)
   updateLife(1.944);draw(performance.now(),false)
   return [!!c.car.store,w.auto.model.position.y,c.car.cargo[0].goods]
  })
  assert.equal(step[0],up);assert.ok(step[1]>1&&step[1]<3.5);assert.equal(step[2],'ball')
  if(up)await pic('lift-moving',140)
  await page.evaluate(()=>{inspectTown().updateLife(2.5);window.stepLift()})
  assert.equal(await page.evaluate(()=>inspectTown().modal),'')
 }
 await call(false)
 await call(true)
 await page.evaluate(()=>{
  const {world:w,c,cam,draw}=inspectTown()
  Object.assign(c,{x:-37.61,z:-5.66});w.ready=false;window.stepLift()
  document.getElementById('toast').hidden=true
  cam.position.set(-46,4.91,-7.988);cam.lookAt(-36.2,1.15,-5.4);draw(performance.now(),false)
 })
 await pic('lift-old-site',180)
 console.log('Stored car migration, access, panel, charge-free round trip, trunk, former site passed')
}
