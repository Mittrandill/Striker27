import {createCareer} from '../src/career.js'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

// Follow the town's pedestrian route with movement and turning inputs.
// No position resets, simulated clocks, frame skips or forced camera cuts.
export async function waterfrontWalk(page,pic){
 const quality=process.argv.includes('--low')?0:process.argv.includes('--ultra')?2:1
 const rain=process.argv.includes('--rain')
 const start={...createCareer(),date:650,place:'street',x:5.6,z:-13.3,yaw:-.39,
  climate:rain?{season:2,sky:3,time:2}:{season:1,sky:0,time:1}}
 await page.setViewportSize({width:1280,height:720})
 await page.evaluate(({start,quality})=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({sound:false,quality,adaptive:true}))
  localStorage.setItem('s27.epic.career',JSON.stringify(start))
 },{start,quality})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForLoadState('networkidle')
 const suffix='walk-'+quality+(rain?'-rain':'-day')
 const route=await page.evaluate(async()=>{
  const {keys,world:w,c,renderer}=inspectTown()
  const next=()=>new Promise(requestAnimationFrame)
  for(let i=0;i<14;i++)await next()
  const legs=[],outliers=[]
  const drive=(forward,angle)=>{
   keys.KeyW=forward
   keys.ArrowRight=angle>.05
   keys.ArrowLeft=angle<-.05
  }
  try{
   for(const [place,x,z] of [['kitabevi',9.41,4.28],['rıhtım',0,22],['sahil',-16.156,22.401]]){
    const start=performance.now(),frames=[]
    let p=w.paths.route(c.x,c.z,{x,z}).slice(1)
    let length=0,px=c.x,pz=c.z,then=start,lastMove=start,attempts=0
    while(Math.hypot(c.x-x,c.z-z)>.42){
     while(p.length>1&&Math.hypot(p[0][0]-c.x,p[0][1]-c.z)<.245)p.shift()
     const [u,v]=p[0]||[x,z]
     const d=Math.atan2(u-c.x,c.z-v)-w.yaw
     const angle=Math.atan2(Math.sin(d),Math.cos(d))
     drive(Math.abs(angle)<.38,angle)
     await next()
     const now=performance.now(),span=now-then
     frames.push(span)
     if(span>80)outliers.push([place,+c.x.toFixed(2),+c.z.toFixed(2),Math.round(span)])
     const step=Math.hypot(c.x-px,c.z-pz)
     if(step>.65)throw Error('Unexpected jump in walk '+step)
     if(step>.005)lastMove=now
     length+=step;px=c.x;pz=c.z;then=now
     if(now-lastMove>2700){
      p=w.paths.route(c.x,c.z,{x,z}).slice(1)
      lastMove=now;attempts++
     }
     if(now-start>45000||attempts>3)throw Error('Walk blocked '+JSON.stringify({place,x:c.x,z:c.z,p,modal:inspectTown().modal}))
    }
    frames.sort((a,b)=>a-b)
    const duration=(then-start)/1000
    legs.push({place,distance:+length.toFixed(2),seconds:+duration.toFixed(2),frames:frames.length,
     fps:+(frames.length/duration).toFixed(1),p95:+frames[Math.floor(.95*frames.length)].toFixed(1),
     longest:+frames.at(-1).toFixed(1),over80:frames.filter(t=>t>80).length})
   }
  }finally{drive(false,0)}
  const gl=renderer.getContext()
  return {legs,outliers,context:!gl.isContextLost(),error:gl.getError(),x:c.x,z:c.z}
 })
 console.table(route.legs)
 assert.ok(route.context&&!route.error&&Math.hypot(route.x+16.156,route.z-22.401)<.5)
 writeFileSync('tests/captures/'+suffix+'.json',JSON.stringify(route,null,2))
 await pic(suffix,330)
}
