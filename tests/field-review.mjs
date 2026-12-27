import {createCareer} from '../src/career.js'
import {writeFileSync} from 'node:fs'

// Run with browser.mjs --routes --visual --gpu. Hold the
// resolution fixed for comparisons, warm the scene and count presented
// frames, including simulation, shadows, reflections and compositing.
export async function review(page,pic){
 const tag=process.argv.includes('--baseline')?'before':'after'
 const quality=process.argv.includes('--ultra')?2:process.argv.includes('--low')?0:1
 const adaptive=process.argv.includes('--adaptive')
 const revisit=process.argv.includes('--revisit')
 const result={quality,adaptive}
 await page.setViewportSize({width:1280,height:720})
 const c=createCareer()
 for(const place of ['home','street']){
  // Seed after pagehide has saved the previous scene.
  await page.addInitScript(({c,quality,adaptive})=>{
   if(c.place==='home'&&sessionStorage.getItem('seeded'))return
   sessionStorage.setItem('seeded','1')
   localStorage.setItem('s27.epic.career',JSON.stringify(c))
   localStorage.setItem('s27.epic.options',JSON.stringify({sound:false,adaptive,quality}))
  },{c:place==='home'?c:{...c,place,x:5.6,z:-13.3},quality,adaptive})
  await page.reload()
  await page.locator('[data-act="resume"]').click()
  await page.waitForSelector('#where')
  await page.waitForLoadState('networkidle')
  const gpu=await page.evaluate(()=>{
   const {renderer}=inspectTown(),gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
   return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
  })
  result.gpu=gpu
  console.log(gpu)
  const views=place==='home'?[['room',0,1.65,0]]:[
   ['square',5.6,-13.3,-.39],['coast',20.1,7.73,-.904,2],['rain',-9,5.4,.22,3,3],
   ['pitch',-116,-58,-Math.PI/2],['drill',-120,-16.5,Math.PI],['rondo',-134,-44,0]]
  if(place==='street'&&process.argv.includes('--district'))views.splice(3,0,
   ['shops',133,-46,0],['fashion',132,-78,-.63],['market',89,-77,0],
   ['servili',258,-61.2,Math.PI/2],['farm',443,-71,0],['herd',403,-88.5,0])
  if(place==='street'&&revisit){
   const core=views.slice(0,3)
   views.splice(3,views.length-3,...core.map(([name,...props])=>[name+'Again',...props]))
  }
  for(const [name,x,z,yaw,time=1,sky=0] of views){
   const stats=await page.evaluate(async({name,x,z,yaw,sky,time,revisit})=>{
    const {world:w,c,renderer,interaction,modal,key}=inspectTown()
    if(w.home!==(name==='room'))throw Error('Wrong scene for '+name+' '+c.place)
    if(modal)key('Escape',true)
    Object.assign(c,{x,z,yaw,date:time===3?1380:time===2?1225:749,climate:{season:1,sky}})
    w.weather.climate.reset(c)
    Object.assign(w,{yaw,ready:false,pace:0,pitch:.079})
    w.player.root.rotation.y=Math.PI-yaw
    w.update(.02,{},w.clock)
    if(name==='drill'||name==='rondo'){
     interaction()
     if(w.court.kind!==name||!w.court.game)throw Error('Wrong training activity '+name)
    }
    const next=()=>new Promise(requestAnimationFrame)
    renderer.info.autoReset=false
    // Keep the first-use hitch visible separately from steady play.
    // A late texture or shader can finish before the next RAF timestamp.
    const entered=performance.now()
    let previous=entered,entryPeak=0
    for(let i=0;i<14;i++){
     await next()
     const now=performance.now()
     entryPeak=Math.max(entryPeak,now-previous)
     previous=now
    }
    const spans=[],samples=[]
    let last=await next()
    const start=last
    do{
     renderer.info.reset()
     const stamp=await next()
     spans.push(stamp-last);last=stamp
     samples.push([renderer.info.render.calls,renderer.info.render.triangles])
    }while(spans.length<24||last-start<1800)
    renderer.info.autoReset=true
    spans.sort((a,b)=>a-b)
    const mean=i=>Math.round(samples.reduce((n,s)=>n+s[i],0)/samples.length)
    const trace=revisit?{entry14:+(previous-entered).toFixed(1),entryPeak:+entryPeak.toFixed(1),
     frames:spans.length,max:+spans.at(-1).toFixed(1),over80:spans.filter(v=>v>80).length,median:+spans[spans.length>>1].toFixed(1),programs:renderer.info.programs.length,textures:renderer.info.memory.textures}:{}
    return {...trace,fps:+(spans.length*1000/(last-start)).toFixed(1),p95:+spans[Math.floor(spans.length*.95)].toFixed(1),calls:mean(0),triangles:mean(1)}
   },{name,x,z,yaw,time,sky,revisit})
   result[name]=stats
   console.log(name,stats)
   if(!revisit)await pic(tag+'-'+name,20)
  }
 }
 writeFileSync('tests/captures/'+tag+'-'+quality+(revisit?'-revisit':'')+(adaptive?'-adaptive':'')+'.json',JSON.stringify(result,null,2))
}
