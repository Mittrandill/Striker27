import {createCareer} from '../src/career.js'
import {crafts} from '../src/blue-hour.js'
import {Wheel,fire,collect,firingTime} from '../src/throwing.js'

// Time four actual activities with adaptation off. A full row of
// lanterns uses different outlines, glazes and all three glass colours.
export async function blueTiming(page){
 const quality=process.argv.includes('--ultra')?2:process.argv.includes('--fast')?0:1
 const c=createCareer(),m=crafts(c)
 // Keep the samples clear of the missed-session modal.
 c.training.done.push('stretch','run')
 for(let i=0;i<5;i++){
  const w=new Wheel()
  w.press(.44,16+4*i);w.press(.82,-32+i*5)
  w.glaze=i;w.motif=i%3;w.beads=[i%3,(i+1)%3,(i+2)%3]
  m.glass=[2,2,2]
  fire(c,w,'Kıyı '+(i+1))
  c.date+=firingTime
  m.hung.push(collect(c).id)
 }
 Object.assign(c,{x:-53.9,z:24.84,place:'street',yaw:Math.PI,date:539,climate:{season:1,sky:0,time:-1}})
 await page.setViewportSize({width:1920,height:1080})
 await page.evaluate(({c,quality})=>{
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
  localStorage.setItem('s27.epic.options',JSON.stringify({quality,sound:false,adaptive:false}))
 },{c,quality})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.waitForLoadState('networkidle')
 const info=await page.evaluate(async()=>{
  const {renderer,c,world:w,key,action,draw}=inspectTown(),gl=renderer.getContext()
  const ext=gl.getExtension('WEBGL_debug_renderer_info')
  const stats={gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]}
  const frame=()=>new Promise(r=>requestAnimationFrame(r))
  const measure=async(name,motion)=>{
   for(let j=0;j<62;j++)await frame()
   let start=await frame(),t=start,count=0,spans=[]
   do{
    motion?.(t-start)
    const last=t;t=await frame()
    spans.push(t-last);count++
   }while(t-start<3400||count<20)
   spans.sort((a,b)=>a-b)
   renderer.info.autoReset=false;renderer.info.reset()
   draw()
   renderer.info.autoReset=true
   stats[name]={fps:+(1000*count/(t-start)).toFixed(1),p50:+spans[Math.floor(count*.5)].toFixed(1),p95:+spans[Math.floor(count*.95)].toFixed(1),long:spans.filter(x=>x>80).length,calls:renderer.info.render.calls,tris:renderer.info.render.triangles}
  }
  const visit=(id,yaw,when)=>{
    if(inspectTown().modal)action('close')
    const p=w.hot.find(p=>p.id===id)
    Object.assign(c,{x:p.x,z:p.z,date:when,climate:{season:1,sky:0,time:-1}})
    w.weather.climate.reset(c)
    w.yaw=yaw;w.ready=false;w.pov=false
    for(let u=0;u<5;u++)w.update(.04,{},w.weather.climate.age)
    if(w.spot()?.id!==id)throw Error('Missed '+id)
  }
  const launch=(when)=>{
   visit('kayak',Math.PI,when)
   action('interact');action('blue:launch')
   const s=w.pastime
   if(!s?.k)throw Error("Launch failed · "+inspectTown().modal)
   s.command('mark',2)
   key('KeyW',true)
  }
  launch(580)
  await measure('boat')
  if(w.pastime.k.metres<7)throw Error('Paddle failed')
  key('KeyW',false)
  launch(1309)
  await measure('boatNight')
  key('KeyW',false)
  if(!w.harbour.water.material.uniforms.afterglow.value.w)throw Error('No glow')
  visit('kiln',-.39,693)
  action('interact')
  // Reverse pressure regularly to keep the body deforming throughout
  // the sample, instead of measuring a wheel stuck at maximum width.
  let stroke=-1
  await measure('clay',ms=>{
   const phase=Math.floor(ms/410)%4
   if(phase===stroke)return
   stroke=phase
   key('KeyA',phase%2===1);key('KeyD',phase%2===0)
   key('KeyW',phase===0);key('KeyS',phase===2)
  })
  for(const k of ['KeyA','KeyD','KeyW','KeyS'])key(k,false)
  visit('evening',Math.PI,1271)
  await measure('pavilion')
  return stats
 })
 console.log('Mavi Saat · '+['Performance','High','Ultra'][quality]+' · 1920x1080 viewport · adaptive off',JSON.stringify(info))
}
