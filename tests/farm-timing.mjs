import {createCareer} from '../src/career.js'
import {settleIn} from '../src/shore.js'

// Keep adaptation off so two runs compare the same backing buffer.
// Measure animation frames, including browser compositing, after warm-up.
export async function farmTiming(page){
 const quality=process.argv.includes('--ultra')?2:process.argv.includes('--fast')?0:1
 const career=Object.assign(createCareer(),{place:'street',x:419,z:-88.5,yaw:0,date:522,climate:{season:1,sky:0,time:-1}})
 settleIn(career)
 await page.setViewportSize({width:1920,height:1080})
 await page.evaluate(({career,quality})=>{
  localStorage.setItem('s27.epic.career',JSON.stringify(career))
  localStorage.setItem('s27.epic.options',JSON.stringify({quality,sound:false,adaptive:false}))
 },{career,quality})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.waitForLoadState('networkidle')
 const info=await page.evaluate(async trace=>{
  const {world:w,key,c,action,draw,renderer}=inspectTown()
  const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
  const result={gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
   buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]}
  const frame=()=>new Promise(r=>requestAnimationFrame(r))
  // Separate rendering, simulation and first-use resources when a
  // frame takes longer than expected. Instrument only with --trace.
  let render=0,update=0
  if(trace){
   const drawScene=renderer.render,tick=w.update
   renderer.render=function(...args){
    const a=performance.now()
    try{return drawScene.apply(this,args)}finally{render+=performance.now()-a}
   }
   w.update=function(...args){
    const a=performance.now()
    try{return tick.apply(this,args)}finally{update+=performance.now()-a}
   }
  }
  const sample=async(name,work)=>{
   if(!w.pastime&&name!=='yard'&&!w.conversation&&!inspectTown().field)throw Error('Not playing '+name)
   for(let i=0;i<48;i++)await frame()
   const spans=[],start=await frame()
   let t=start
   const slow=[]
   do{
    render=update=0
    const programs=renderer.info.programs.length,textures=renderer.info.memory.textures
    work?.(t-start,w.pastime)
    const last=t;t=await frame()
    spans.push(t-last)
    if(trace&&t-last>42&&slow.length<8){
     const s=w.pastime
     slow.push({at:Math.round(last-start),dt:Math.round(t-last),stage:s?.stage,time:s?.time?.toFixed(2),
      render:Math.round(render),update:Math.round(update),shaders:renderer.info.programs.length-programs,
      textures:renderer.info.memory.textures-textures})
    }
   }while(t-start<3500||spans.length<26)
   spans.sort((a,b)=>a-b)
   renderer.info.autoReset=false;renderer.info.reset()
   draw()
   renderer.info.autoReset=true
   const p=q=>+spans[Math.floor(q*spans.length)].toFixed(1)
   result[name]={fps:+(1000*spans.length/(t-start)).toFixed(1),p50:p(.5),p95:p(.95),max:Math.round(spans.at(-1)),
    long:spans.filter(n=>n>80).length,calls:renderer.info.render.calls,tris:renderer.info.render.triangles}
   if(slow.length)result[name].slow=slow
   if(w.pastime||w.conversation){key('KeyE',false);action('close')}
  }
  function start(id){
   const p=w.hot.find(p=>p.id===id)
   c.x=p.x;c.z=p.z
   w.yaw=0;w.ready=w.pov=false
   w.update(.04,{},w.clock)
   if(w.spot()?.id!==id)throw Error('Wrong spot '+id)
   action('interact')
  }
  await sample('yard')
  start('feedHens')
  await sample('grain',(_,s)=>key('KeyE',s.stage==='aim'))
  start('harvestVeg')
  await sample('garden',(_,s)=>key('KeyE',s.stage==='aim'))
  c.farm={feedCows:0,feedHens:0,harvestVeg:0,harvestLemon:0}
  start('lemonPress')
  await sample('press',(_,s)=>key('KeyE',s.stage==='press'))
  c.farm.case={grade:3,herb:false,levels:[.82,.82,.82],at:c.date}
  start('teamBreak')
  await sample('pass',(t,s)=>{if(s.stage==='choose'||s.stage==='offer')key('KeyE',true)})
  delete c.farm.case
  c.farm.plans={slalom:{done:511},rondo:{done:508},drill:{done:507}}
  start('teamBreak')
  await sample('team')
  c.farm.shared=0
  c.x=432;c.z=-82.8
  w.update(.04,{},w.clock)
  action('interact')
  if(!w.conversation)throw Error('Missing family conversation')
  await sample('family')
  c.farm.ticket={sign:1,issued:c.date};c.round=1;c.trust=95
  start('teamBus')
  action('startmatch')
  action('arrive')
  let f
  for(let i=0;i<500&&!f;i++){await frame();f=inspectTown().field}
  if(!f?.arena.guests)throw Error('Expected guests')
  f.intro=4.75
  // Repeat the existing 2.42 s cut so the sample spans 3.5 s.
  await sample('fans',t=>{f.intro=4.8+t%2100/1000})
  return result
 },process.argv.includes('--trace'))
 console.log('Farm · '+['Performance','High','Ultra'][quality]+' · 1920x1080 viewport · adaptive off',JSON.stringify(info))
}
