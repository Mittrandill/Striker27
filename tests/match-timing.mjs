import assert from 'node:assert/strict'

// Time the actual web build. Repeat the same kickoff input for both views,
// excluding asset loading and the initial compilation of the hair shaders.
export async function matchTiming(page){
 const quality=process.argv.includes('--ultra')?2:process.argv.includes('--fast')?0:1
 const size=process.argv.includes('--720p')?[1280,720]:[1920,1080]
 await page.setViewportSize({width:size[0],height:size[1]})
 const sample=()=>page.evaluate(async()=>{
  const times=[]
  let last=await new Promise(requestAnimationFrame)
  const start=last
  while(last-start<4000){
   const now=await new Promise(requestAnimationFrame)
   times.push(now-last)
   last=now
  }
  times.sort((a,b)=>a-b)
  const ms=(last-start)/times.length
  return {frames:times.length,fps:+(1000/ms).toFixed(1),ms:+ms.toFixed(2),p95:+times[Math.ceil(times.length*.95)-1].toFixed(2)}
 })
 const click=id=>page.locator('[data-act="'+id+'"]').first().click()
 await page.addInitScript(quality=>{
  const matchCamera=Number(location.search.slice(1))
  localStorage.setItem('s27.epic.options',JSON.stringify({quality,adaptive:false,sound:false,layout:0,matchCamera,replays:false,highlights:false}))
 },quality)
 for(const camera of [0,2]){
  await page.goto('http://127.0.0.1:5277/?'+camera)
  await click('quick')
  await click('startmatch')
  await click('skipFilm')
  await page.waitForSelector('#kickoff')
  await page.waitForFunction(head=>document.querySelector('#radar')?.classList.contains('overhead')===head,camera===2)
  await page.waitForTimeout(1300)
  const device=await page.evaluate(()=>{
   const gl=document.querySelector('#view').getContext('webgl2')
   const ext=gl.getExtension('WEBGL_debug_renderer_info')
   return {gpu:gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL||gl.RENDERER),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]}
  })
  // The engine caps the native drawing buffer on the two lower presets.
  const width=Math.min(size[0],[1040,1800,2560][quality])
  assert.equal(device.buffer[0],width)
  assert.ok(Math.abs(device.buffer[1]-width*size[1]/size[0])<1)
  const idle=await sample()
  await page.keyboard.down('w')
  await page.keyboard.down('p')
  await page.waitForSelector('#kickoff',{state:'hidden'})
  const playing=await sample()
  await page.keyboard.up('p')
  await page.keyboard.up('w')
  assert.ok(!/00:00/.test(await page.locator('#score').textContent()),'live play')
  console.log(camera?'Head':'Follow',JSON.stringify({...device,quality,idle,playing}))
 }
}
