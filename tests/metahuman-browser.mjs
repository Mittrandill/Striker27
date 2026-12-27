// Run after npm run build, with npm start on port 5277. Only the test
// replaces requestAnimationFrame(tick). The simulation advances exactly
// 1/60 s per presented frame even when the two draws cost different amounts.
import {checkOfficiating} from './officiating-browser.mjs'
import {chromium} from 'playwright'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {bundle} from '../bundle.cjs'
import {createCareer} from '../src/career.js'
import {playerStyle} from '../src/player-style.js'
import {portraitGrid} from '../src/portraits.js'
import {people} from '../src/cast-list.js'

const flag=k=>process.argv.includes('--'+k)
const samples=flag('smoke')?8:100
const quality=flag('low')?0:flag('ultra')?2:1
const at=process.env.S27_URL||'http://127.0.0.1:5277/'
const root='tests/captures/face-match/'+(process.env.S27_RUN||'current')
mkdirSync(root,{recursive:true})
const src=readFileSync('src/main.js','utf8')
const contents=src.replaceAll('requestAnimationFrame(tick)','void 0')
 .replace('await loadPeople();callback()', 'performance.mark("cast");await loadPeople();performance.mark("loaded");callback();performance.mark("ready")')
 .replace('world=new World(c)','performance.mark("town");world=new World(c)')+`
let ms=1000
prev=ms
import {challenge} from './duels.js'
window.fixture={draw,challenge,
 frame(n=1){ms+=1000/60*n;tick(ms)},
 get snapshot(){return {scene,cam,T,world,field,match,opts,c,renderer,modal,key,action,save,byId,epic,approach}}
}
`
const {outputFiles}=await bundle({
 stdin:{contents,resolveDir:process.cwd()+'/src'},write:false,format:'iife',bundle:true, minify:true,
 loader:{'.hdr':'binary','.glb':'binary','.gz':'binary','.mp3':'dataurl'},
 plugins:[{name:'jpg',setup(b){
  b.onLoad({filter:/\.jpg$/},({path})=>({contents:JSON.stringify('maps/'+path.replaceAll('\\','/').split('/maps/').pop()),loader:'json'}))
 }}]
})
const game=outputFiles[0].text
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]})
const width=flag('hd')?1920:1280,height=flag('hd')?1080:720
const saved=Object.assign(createCareer('Luca Fisher',0,0,18),{
 appearance:playerStyle({face:3,beard:'scruff',cut:'quiff',color:2}),
 place:'street',date:642,x:4.18,z:6.596,yaw:-.81,climate:{season:1,sky:0,time:-1}
})
const settings={sound:false,quality,adaptive:false,seconds:240,ceremony:true}
const report={width,height,quality,samples}
async function run(epic){
 const page=await browser.newPage({viewport:{width,height}})
 const errors=[]
 const tag=epic?'epic':'classic',result=report[tag]={}
 page.on('pageerror',e=>{console.log(e.stack?.slice(0,512));errors.push(e.message)})
 page.on('console',e=>{
  if(e.type()==='warning'&&e.text().includes('warning X3595'))result.derivativeWarnings=(result.derivativeWarnings||0)+1
  else if(e.type()==='error'||e.type()==='warning'&&/yüklenemedi|THREE.WebGLProgram/.test(e.text()))errors.push(e.text().slice(0,500))
 })
 if(flag('trace')){
  page.on('console',e=>{if(/error|warning/.test(e.type()))console.log(e.type(),e.text().slice(0,650))})
  page.on('framenavigated',frame=>console.log('page',frame.url().slice(-90)))
 }
 page.on('response',r=>{if(r.status()>=400)errors.push('Missing '+r.url().slice(0,128))})
 page.setDefaultTimeout(135000)
 const act=async id=>{
  if(flag('trace'))console.log(tag,id)
  await page.locator('[data-act="'+id+'"]').first().click({timeout:20000})
 }
 const photo=async name=>{
  assert.deepEqual(errors,[])
  await page.screenshot({path:root+'/'+tag+'-'+name+'.jpg',quality:96})
 }
 await page.route('**/striker.js',r=>r.fulfill({contentType:'text/javascript',body:game}))
 if(flag('shader'))await page.addInitScript(()=>{
  const p=WebGL2RenderingContext.prototype,old=p.getProgramInfoLog
  p.getProgramInfoLog=function(program){
   const log=old.call(this,program)
   if(log?.includes('X3595')&&!window.firstGradient){
    const ext=this.getExtension('WEBGL_debug_shaders')
    if(ext)window.firstGradient=this.getAttachedShaders(program).map(s=>ext.getTranslatedShaderSource(s))
   }
   return log
  }
 })
 await page.addInitScript(({saved,settings})=>{
  if(location.href==='about:blank')return
  const jobs=window.groomJobs={posted:0,far:0,close:0,stopped:0,errors:[]}
  window.Worker=class extends Worker{
   constructor(...args){
    super(...args)
    this.addEventListener('message',({data})=>{
     if(data.attributes)jobs[data.roots?'close':'far']++
    })
    this.addEventListener('error',event=>jobs.errors.push(event.message))
   }
   postMessage(...args){jobs.posted++;super.postMessage(...args)}
   terminate(){jobs.stopped++;super.terminate()}
  }
  let s=105066
  Math.random=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296
  if(localStorage.getItem('s27.career')==null){
   localStorage.setItem('s27.career',JSON.stringify(saved))
   localStorage.setItem('s27.options',JSON.stringify(settings))
  }
 },{saved,settings:{...settings,layout:flag('officials')&&!epic?1:0}})
 const launch=new URL(at)
 if(!epic)launch.searchParams.set('classic','')
 await page.goto(launch.href)
 await page.waitForSelector('.menuItem')
 if(flag('trace'))console.log('start loaded')
 const original=await page.evaluate(()=>[localStorage['s27.career'],localStorage['s27.options']])
 if(epic){
  assert.equal(await page.locator('.classicBadge').count(),0)
  assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>k.startsWith('s27.epic.'))),false)
 }
 assert.equal(await page.evaluate(()=>fixture.snapshot.epic),epic)
 if(flag('officials')){
  await checkOfficiating(page,photo,act)
  assert.deepEqual(errors,[])
  await page.close()
  return
 }
 const start=performance.now()
 await act('resume')
 await page.waitForSelector('#where')
 await page.waitForSelector('#fade',{state:'hidden'})
 console.log(tag,'world loaded',Math.round(performance.now()-start),'ms')
 await page.evaluate(async()=>{
  const {world:w,renderer}=fixture.snapshot
  await Promise.all([...w.streets.parked,...w.streets.traffic.map(a=>a.model)].map(o=>o?.userData.ready))
  renderer.info.autoReset=false
  fixture.frame()
 })
 await page.waitForLoadState('networkidle')
 const first=await page.evaluate(()=>{
  const {renderer,scene,world:w,c}=fixture.snapshot
  const gl=renderer.getContext()
  const ext=gl.getExtension('WEBGL_debug_renderer_info')
  const ids=[],missing=[]
  scene.traverse(o=>{
   if(o.material?.name!=='cast_head')return
   if(o.userData.metaId!=null)ids.push(o.userData.metaId)
   else missing.push(o.parent.name)
  })
  const riders=w.walkers.map(o=>[o.id,o.q.identity.seed,o.q.faceParts?.find(o=>o.name==='head')?.userData.metaId])
  const marks=performance.getEntriesByType('mark').filter(m=>['cast','loaded','town','ready'].includes(m.name))
  const timings=marks.map((m,i)=>[m.name,Math.round(m.startTime-(marks[i-1]?.startTime??m.startTime))])
  return {timings,gpu:gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL||gl.RENDERER),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],
   ids,missing,riders,name:c.name,position:[c.x,c.z],nearest:w.speaker()?.id}
 })
 result.first=first
 console.log(tag,'WebGL',first.gpu,first.buffer,'heads',first.ids.length,first.missing.length,'nearest',first.nearest,first.timings)
 assert.equal(first.name,saved.name)
 assert.equal(first.buffer[0],Math.min(width,[1040,1800,2560][quality]))
 if(epic){
  assert(first.ids.includes('p3'))
  assert.deepEqual(first.missing,[])
  assert.deepEqual(first.riders.filter(([id,i,j])=>Number(j)!==i),[])
 }else{
  assert.equal(first.ids.length,0)
  assert(first.missing.length>80)
 }
 async function sample(name,warmup=35){
  const stats=await page.evaluate(async({warmup,count})=>{
   const {scene,renderer,cam,world,match}=fixture.snapshot
   const {info}=renderer
   const times=[],totals={triangles:0,calls:0}
   for(let i=0;i<warmup;i++){
    await new Promise(requestAnimationFrame)
    fixture.frame()
   }
   const start=performance.now()
   let last=start
   for(let i=0;i<count;i++){
    info.reset()
    fixture.frame()
    totals.triangles+=info.render.triangles
    totals.calls+=info.render.calls
    await new Promise(requestAnimationFrame)
    const now=performance.now()
    times.push(now-last);last=now
   }
   const histogram={}
   let strands=0,playerHair=0
   scene.traverseVisible(o=>{
    if(o.name==='filaments'&&o.layers.test(cam.layers)){
     strands+=o.geometry.instanceCount
     if(o.userData.playerHair)playerHair+=o.geometry.instanceCount
    }
    if(o.material?.name!=='cast_head')return
    const level=o.geometry.userData.level??'classic'
    histogram[level]=(histogram[level]??0)+1
   })
   times.sort((a,b)=>a-b)
   const round=f=>+f.toFixed(2)
   return {fps:round(1000*count/(last-start)),ms:round((last-start)/count),p95:round(times[Math.ceil(count*.95)-1]),
    calls:Math.round(totals.calls/count),triangles:Math.round(totals.triangles/count),histogram,strands,playerHair,maxFrame:round(times.at(-1)),
    geometries:info.memory.geometries,tex:info.memory.textures,camera:cam.position.toArray().map(round),
    at:world?[round(world.c.x),round(world.c.z)]:[round(match.clock??0)]}
  },{count:samples,warmup})
  result[name]=stats
  console.log(tag,name,JSON.stringify(stats))
  await photo(name)
 }
 await sample('street')
 if(flag('shader'))writeFileSync(root+'/gradient.txt',await page.evaluate(()=>window.firstGradient?.join('\n// SPLIT\n')||''))
 await page.keyboard.press('n')
 await page.waitForSelector('#overlay.atTable',{timeout:6000})
 assert.equal(await page.evaluate(()=>fixture.snapshot.world.conversation.i),'resident:810')
 await sample('conversation')
 await page.keyboard.press('Escape')
 await page.keyboard.press('Tab')
 await act('directory')
 const sheet=await page.locator('.personRow .castFace').evaluateAll(async items=>{
  const urls=[...new Set(items.map(e=>getComputedStyle(e).backgroundImage))]
  const picture=new Image()
  picture.src=urls[0].split('"')[1]
  await picture.decode()
  return {count:items.length,urls:urls.length,path:new URL(picture.src).pathname,width:picture.naturalWidth,height:picture.naturalHeight}
 })
 assert.deepEqual(sheet,{count:people.length,urls:1,path:epic?'/art/rehber-epic.png':'/art/rehber.png',
  width:portraitGrid.side*portraitGrid.columns,height:portraitGrid.side*portraitGrid.rows})
 await act('contact:810')
 await photo('directory')
 await page.keyboard.press('Escape')
 await page.evaluate(()=>{
  const {world:w,c}=fixture.snapshot
  Object.assign(c,{x:4.674,z:15.05,yaw:.057})
  Object.assign(w,{yaw:c.yaw,ready:false})
 })
 await page.keyboard.down('w')
 await sample('walk')
 await page.keyboard.up('w')
 await page.waitForFunction(()=>groomJobs.far&&groomJobs.close||groomJobs.errors.length,null,{timeout:20000})
 result.jobs=await page.evaluate(()=>groomJobs)
 console.log(tag,'hair preparation',result.jobs)
 assert.deepEqual(result.jobs.errors,[])
 assert.ok(result.jobs.far>0&&result.jobs.close>0)
 await page.evaluate(()=>fixture.snapshot.save())
 if(epic){
  assert.deepEqual(await page.evaluate(()=>[localStorage['s27.career'],localStorage['s27.options']]),original)
  const copy=await page.evaluate(()=>JSON.parse(localStorage['s27.epic.career']))
  assert.equal(copy.name,saved.name);assert(copy.date>saved.date)
 }
 await page.keyboard.press('Escape')
 await act('home')
 await act('quick');await act('startmatch')
 await page.waitForSelector('#score',{state:'attached'})
 await page.waitForSelector('#fade',{state:'hidden'})
 const players=await page.evaluate(()=>{
  const {field,renderer}=fixture.snapshot
  renderer.info.autoReset=false
  fixture.frame()
  return [...field.humans,...field.officials].map(p=>p.faceParts.find(p=>p.name==='head')?.userData.metaId)
 })
 assert.ok(await page.evaluate(()=>groomJobs.stopped>0),'World worker survives into the match')
 if(epic){
  assert.equal(new Set(players).size,25)
  assert(players.includes('p3'))
  assert(players.every(Boolean))
 }
 await page.evaluate(()=>{fixture.snapshot.field.intro=3.95})
 await sample('tunnel',15)
 await page.evaluate(()=>{fixture.snapshot.field.intro=7.1})
 await sample('lineup',15)
 await act('skipFilm')
 await page.keyboard.down('w')
 await page.keyboard.down('p')
 await sample('match')
 await page.keyboard.up('p')
 await page.keyboard.up('w')
 assert.ok(!/00:00/.test(await page.locator('#score').textContent()))
 await page.keyboard.press('Escape')
 await act('home')
 if(epic){
  await act('options')
  await act('edition')
  await page.waitForSelector('.classicBadge')
  assert.equal(await page.evaluate(()=>fixture.snapshot.epic),false)
  assert.deepEqual(await page.evaluate(()=>[localStorage['s27.career'],localStorage['s27.options']]),original)
  await act('edition')
  await page.waitForSelector('.menuItem')
  assert.equal(await page.evaluate(()=>fixture.snapshot.epic),true)
 }
 assert.deepEqual(errors,[])
 await page.close()
}
try{
 if(!flag('classic'))await run(true)
 if(!flag('epic'))await run(false)
 if(!flag('officials')&&report.epic&&report.classic)for(const name of ['street','conversation','walk','tunnel','lineup','match']){
  const a=report.epic[name],b=report.classic[name]
  assert.deepEqual(a.camera,b.camera,name+' camera')
  assert.deepEqual(a.at,b.at,name+' position')
 }
}finally{
 writeFileSync(root+'/metrics.json',JSON.stringify(report,null,1))
 await browser.close()
}
