import {createCareer} from '../src/career.js'

export async function winter(page,pic){
 const q=process.argv.includes('--fast')?0:process.argv.includes('--ultra')?2:1
 const prefix=q===1?'render-':'preset-'+q+'-'
 const c=Object.assign(createCareer(),{place:'street',climate:{season:3,sky:0,time:1},x:0,z:22,yaw:Math.PI})
 await page.evaluate(({q,c})=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:q,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{q,c})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>Promise.all(window.inspectTown().world.streets.parked.map(a=>a.userData.ready)))
 await page.waitForTimeout(450)
 const report=await page.evaluate(()=>{
  const {world:w,c,scene,draw,setHUD,cam,interaction}=window.inspectTown()
  let now=1
  const check=(ok,msg)=>{if(!ok)throw Error(msg+' ('+c.x+', '+c.z+')')}
  const frame=(n=1,keys={})=>{
   for(let i=0;i<n;i++)w.update(1/30,keys,now+=1/30)
   setHUD()
  }
  const go=(x,z,yaw,pitch=.1)=>{
   Object.assign(c,{x,z,yaw})
   Object.assign(w,{yaw,pitch,ready:false,pace:0})
   w.player.root.rotation.y=Math.PI-yaw
   frame()
  }
  const shoot=(eye,target)=>{
   if(eye){cam.position.set(...eye);cam.lookAt(...target)}
   draw()
  }
  window.walkTest={w,c,go,frame,check,shoot,interaction}
  go(0,22,Math.PI)
  frame(30,{KeyW:true})
  const dry=w.pace
  go(0,22,0);draw()
  c.climate.sky=6
  frame(300)
  const early=c.snowCover
  frame(720)
  check(c.snowCover>early&&c.snowCover>.96,'Snow accumulation')
  check(w.snow.depth(0,-3)===0&&w.snow.depth(-74,-65)===0,'Indoor snow')
  go(0,22,Math.PI)
  shoot()
  const bridge=scene.getObjectByName('Azure Köprüsü')
  check(bridge&&bridge.children.some(o=>o.layers.isEnabled(0)),'Bridge missing after reversing camera')
  check(Math.exp(-((scene.fog.density*130)**2))>.4,'Far shore hidden by weather')
  go(-5,23.67,Math.PI/2,.33)
  frame(194,{KeyW:true})
  check(w.pace<.85*dry,'Walking through a drift')
  const marks=w.snow.field.data.filter(x=>x>160).length
  check(marks>120,'No footsteps')
  shoot([c.x-3.6,2.45,c.z+1.3],[c.x-.82,.53,c.z])
  return {dry,pace:w.pace,marks,early,full:c.snowCover}
 })
 await pic(prefix+'snowwalk',130)
 await page.evaluate(()=>{
  const {w,c,go,frame,check,shoot,interaction}=window.walkTest
  go(7.55,-94.47,Math.PI/2)
  check(w.spot()?.id==='cycle','Bike spot')
  interaction();frame(100,{KeyW:true,ShiftLeft:true})
  check(c.riding&&w.pace<7&&c.x>13,'Snow riding')
  const v=c.x
  frame(5)
  check(c.x>v+.1,'Braking in snow')
  frame(8,{KeyW:true,Space:true})
  check(w.pace<2,'Bike brake')
  frame(21,{KeyW:true})
  shoot([c.x-3.6,1.65,c.z+2.36],[c.x-.72,.65,c.z])
 })
 await pic(prefix+'snowbike',3250)
 await page.evaluate(()=>{
  const {w,c,go,frame,check,shoot,interaction}=window.walkTest
  interaction();frame()
  check(!c.riding,'Dismount')
  go(-4,15.4,0)
  const first=w.streets.traffic[0]
  first.d=14
  frame(99)
  check(first.speed<5,'Moving car speed')
  const {x,z}=first.model.position
  check(w.snow.field.data.filter(v=>v>140).length>600,'Car tracks')
  shoot([x-5.6,2.35,z+3.46],[x-.4,.45,z])
 })
 await pic(prefix+'snowroad',140)
 await page.evaluate(()=>{
  const {w,c,go,frame,check,shoot}=window.walkTest
  c.climate={sky:0,time:1,season:1}
  frame(1)
  check(c.snowCover>.8,'Snow vanished immediately')
  frame(2350)
  check(!w.snow.active,'Snow did not melt')
  const {x,z}=c.bicycle
  go(x-.9,z+.86,Math.PI/4)
  w.player.root.visible=false
  shoot([x+.58,1.12,z+1.92],[x,.57,z])
 })
 await pic(prefix+'bikedetail',150)
 console.log('Snow, motion, tracks, traction, melt and bay passed',report)
}
