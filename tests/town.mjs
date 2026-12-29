import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {bundle as build} from '../bundle.cjs'
import {makePlayer} from '../src/career.js'

export async function checkTown(page,pic){
 const trace=msg=>{if(process.argv.includes('--trace'))console.log(msg)}
 trace('Build')
 const tour=process.argv.includes('--tour')
 // Supply the test runner with the game's normal input/update functions in an isolated build.
 const {outputFiles}=await build({
  stdin:{contents:readFileSync('src/main.js','utf8')+'\nimport {countryPoints} from "./country-path.js"\nimport {district} from "./lots.js"\nimport {FrameBudget} from "./frame-budget.js"\nimport {person} from "./people.js"\nimport {commit as commitDive,advanceSave} from "./keeper.js"\nconst normal=FrameBudget.prototype.sample;window.inspectTown=()=>({T,opts,training,dismiss,commitDive,advanceSave,cameraMode,photoData,keepShot,person,scale:s=>FrameBudget.prototype.sample=s===1?normal:()=>s,world,c,keys,resolveReview,advance:sim.advance,destinations:addresses(c),district,countryPoints,cam,visits,interaction,setHUD,action,consume,renderer,scene,draw,key,modal,workout,updateLife,updatePastime,field,match,ceremony,sequence})',resolveDir:process.cwd()+'/src'},
  bundle:true,write:false,format:'iife',loader:{'.hdr':'binary','.glb':'binary','.gz':'binary','.mp3':'dataurl'},minify:true,
  plugins:[{name:'http-textures',setup(b){
   b.onLoad({filter:/\.jpg$/},({path})=>({contents:JSON.stringify('maps/'+path.replaceAll('\\','/').split('/maps/').pop()),loader:'json'}))
  }}]
 })
 await page.route('**/striker.js',route=>route.fulfill({contentType:'text/javascript',body:outputFiles[0].text}))
 trace('Browser')
 await page.goto('http://127.0.0.1:5277/')
 trace('Menu')
 if(process.argv.includes('--solis-life')){
  const {inspectShifts}=await import('./solis-rounds-browser.mjs')
  return inspectShifts(page)
 }
 if(process.argv.includes('--stadium-visit')){
  const {publicVisit}=await import('./grounds-visit.mjs')
  return publicVisit(page,pic)
 }
 if(process.argv.includes('--stadium-trip')){
  const {stadiumTrip}=await import('./stadium-browser.mjs')
  return stadiumTrip(page,pic)
 }
 if(process.argv.includes('--arena-light')){
  const {arenaReview}=await import('./arena-light.mjs')
  return arenaReview(page)
 }
 if(process.argv.includes('--lighting')){
  const {reviewLighting}=await import('./lighting.mjs')
  return reviewLighting(page)
 }
 if(process.argv.includes('--story')){
  const {storyTest}=await import('./story-browser.mjs')
  return storyTest(page,pic)
 }
 if(process.argv.includes('--residents')){
  const {checkResidents}=await import('./residents-browser.mjs')
  return checkResidents(page,pic)
 }
 if(process.argv.includes('--faces')){
  const {faces}=await import('./faces-browser.mjs')
  return faces(page)
 }
 if(process.argv.includes('--farm')){
  if(process.argv.includes('--timing')){
   const {farmTiming}=await import('./farm-timing.mjs')
   return farmTiming(page)
  }
  const {farm}=await import('./farm-browser.mjs')
  return farm(page,pic)
 }
 if(process.argv.includes('--blue')){
  if(process.argv.includes('--timing')){
   const {blueTiming}=await import('./blue-timing.mjs')
   return blueTiming(page)
  }
  const {blue}=await import('./blue-browser.mjs')
  return blue(page,pic)
 }
 if(process.argv.includes('--sand-ball')){
  const {sandBall}=await import('./beach-browser.mjs')
  return sandBall(page,pic)
 }
 if(process.argv.includes('--daylife')){
  const {daylife}=await import('./daylife-browser.mjs')
  return daylife(page,pic)
 }
 if(process.argv.includes('--doors')){
  const {frontDoor}=await import('./front-door-browser.mjs')
  return frontDoor(page,pic)
 }
 if(process.argv.includes('--tower')){
  const {checkTower}=await import('./city-lift-browser.mjs')
  return checkTower(page,pic)
 }
 if(process.argv.includes('--cycle')){
  const {seasonCycle}=await import('./day-cycle-browser.mjs')
  return seasonCycle(page,pic)
 }
 if(process.argv.includes('--ferry')){
  const {ferry}=await import('./ferry-browser.mjs')
  return ferry(page,pic)
 }
 if(process.argv.includes('--shore')){
  const {shore}=await import('./shore-browser.mjs')
  return shore(page,pic)
 }
 if(process.argv.includes('--yamac')){
  const {yamac}=await import('./yamac-browser.mjs')
  return yamac(page,pic)
 }
 if(process.argv.includes('--waterfront-walk')){
  const {waterfrontWalk}=await import('./waterfront-walk.mjs')
  return waterfrontWalk(page,pic)
 }
 if(process.argv.includes('--visual')){
  const {review}=await import('./field-review.mjs')
  return review(page,pic)
 }
 if(process.argv.includes('--training')){
  const {training}=await import('./training-browser.mjs')
  return training(page,pic)
 }
 if(process.argv.includes('--cabins')){
  const {cabins}=await import('./cabins.mjs')
  return cabins(page,pic)
 }
 if(process.argv.includes('--drive')){
  const {drive}=await import('./drive.mjs')
  return drive(page,pic)
 }
 if(process.argv.includes('--snow')){
  const {winter}=await import('./winter.mjs')
  return winter(page,pic)
 }
 if(process.argv.includes('--journey')){
  const {journey}=await import('./journey.mjs')
  return journey(page,pic)
 }
 if(process.argv.includes('--bench')){
  const high=process.argv.includes('--high')
  const timing=process.argv.includes('--timing')
  const winter=process.argv.includes('--winter')
  const rain=process.argv.includes('--rain')
  await page.setViewportSize(timing?{width:1920,height:1080}:{width:800,height:500})
  await page.evaluate(({c,high})=>{
    localStorage.setItem('s27.epic.options',JSON.stringify({quality:high?1:0,sound:false,adaptive:false}))
    localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },{high,c:{...makePlayer(),...(winter?{climate:{season:3,sky:6,time:1}}:rain?{climate:{season:1,sky:3,time:1}}:{}),x:9.41,z:4.28,yaw:-.27,place:'street',townVersion:1}})
  await page.reload()
  trace('Save loaded')
  await page.locator('[data-act="resume"]').click()
  trace('Starting scene')
  await page.waitForSelector('#where')
  trace('Scene ready')
  if(timing){
   await page.waitForLoadState('networkidle')
   const frames=await page.evaluate(async()=>{
    const {renderer,world,c}=window.inspectTown(),gl=renderer.getContext()
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    const gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
    const stats={gpu,weather:world.weather.climate.now.index,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]}
    const snowy=c.climate?.sky===6
    const wet=c.climate?.sky===3
    const views=wet?[
     ['cafe',3.072,11.081,.01],['street',20.1,7.73,-.904],['market',-15.2,-10.91,0],
     ['square',5.6,-13.3,-.39],['pier',61.15,22.5,Math.PI],['walking',3.31,3.63,-1.511]
    ]:snowy?[['square',5.6,-13.3,-.39],['street',20.1,7.73,-.904],['bay',0,22,Math.PI],['walking',-7,23.7,Math.PI/2],['riding',7.55,-94.47,Math.PI/2]]:
     [['square',5.6,-13.3,-.39],['beach',-42.5,21,Math.PI],['street',20.1,7.73,-.904],['club',-157,-58,Math.PI/2],['gate',-58,-54,-Math.PI/2],['sand',-48,24.9,Math.PI/2],['swim',-42.5,38,Math.PI]]
    for(const [name,x,z,yaw] of views){
     Object.assign(c,{x,z,yaw})
     Object.assign(world,{yaw,ready:false})
     if(wet)world.pov=name==='cafe'||name==='market'
     if(name==='riding')world.bicycle.toggle()
     if(name==='swim'||name==='sand'||name==='walking'||name==='riding'){
      world.player.root.rotation.y=Math.PI-yaw
      window.inspectTown().keys.KeyW=true
     }
     let t0,elapsed=0,n=0,prev
     const spans=[]
     const warm=gpu.includes('SwiftShader')?5:45
     for(let i=0;i<(wet?1600:500);i++){
      const t=await new Promise(requestAnimationFrame)
      if(i===warm)prev=t0=t
      if(i<=warm)continue
      if(wet){spans.push(t-prev);prev=t}
      elapsed=t-t0;n++
      if(elapsed>(wet?6100:2000)&&n>=12)break
     }
     if(name==='sand'&&(!world.sand.marked||c.x<-46))throw Error('No sand marks')
     if(name==='swim'&&(!world.swimming.active||c.z<=39))throw Error('Swimmer did not move')
     if(name==='riding'&&(!c.riding||c.x<=9))throw Error('Bicycle did not move')
     stats[name]={frames:n,ms:Math.round(elapsed),fps:+(1000*n/elapsed).toFixed(2)}
     if(wet){
      if(!window.inspectTown().scene.userData.puddles||world.weather.climate.wet<.8)throw Error('Road never wet')
      if(name==='walking'&&(c.x>=2||!world.umbrella?.visible))throw Error('No walk in the rain')
      spans.sort((a,b)=>a-b)
      stats[name].p95=+spans[Math.floor(n*.95)].toFixed(1)
      stats[name].over80=spans.filter(x=>x>80).length
     }
    }
    return stats
   })
   console.log(high?'High':'Performance','1920x1080 viewport, adaptive off',JSON.stringify(frames))
   return
  }
  await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await page.waitForLoadState('networkidle')
  trace('Maps ready')
  const data=await page.evaluate(async profile=>{
   const {world:w,c,renderer,draw,scene}=window.inspectTown()
   // Loading time used to decide which side of a detail threshold a car
   // occupied. Compare fixed gaps on the same road once every model is ready.
   const {traffic,parked,length}=w.streets
   const cars=[...parked,...traffic.map(v=>v.model)]
   await Promise.all(cars.map(p=>p.userData.ready))
   for(const p of cars)p.userData.far.visible=false
   traffic.forEach((v,i)=>Object.assign(v,{d:length*(i+.5)/traffic.length,speed:3,offset:0}))
   const results=[]
   renderer.info.autoReset=false
   let groups
   if(profile){
    for(const [root,name] of [[w.town.root,'centre'],[w.player.root,'hero'],[w.static,'shops'],[w.court.root,'court'],
     ...w.town.blocks.map(({q})=>[q,q.userData.house?'houses':'street']),
     ...w.walkers.map(o=>[o.q.root,'crowd']),...w.streets.parked.map(o=>[o,'vehicles']),...w.streets.traffic.map(o=>[o.model,'vehicles'])])
     root.traverse(o=>o.userData.section=name)
    scene.traverse(o=>{
     if(!o.isMesh&&!o.isSprite)return
     const notify=o.onBeforeRender
     o.onBeforeRender=function(...args){
      notify.apply(this,args)
      const g=groups[o.userData.section||'other']??=[0,0]
      g[0]++;g[1]+=((o.geometry.index||o.geometry.attributes.position).count/3)*(o.isInstancedMesh?o.count:1)
     }
    })
   }
   for(const [name,x,z,yaw] of [['town',9.41,4.28,-.27],['square',5.6,-13.3,-.39],['coast',20.1,7.73,-.904],['riva',-30.64,10.65,.26],
    ['sedir',-27.53,-94.57,-.283],['avlu',26.39,-98,.213]]){
    Object.assign(c,{x,z,yaw,date:540})
    Object.assign(w,{yaw,ready:false,pitch:.079})
    w.update(.001,{},2)
    renderer.info.reset()
    if(profile)groups={}
    draw()
    const {calls,triangles}=renderer.info.render
    const live=scene.userData.water.planes.filter(o=>o.surface.material.uniforms.uLive.value>.5)
    if(live.length>1||name==='sedir'&&renderer.shadowMap.enabled&&!live[0]?.pool)throw Error('Water reflection selection failed')
    results.push({name,calls,triangles,groups})
   }
   if(profile)groups={}
   const {scale}=window.inspectTown()
   const size=renderer.domElement.width
   scale(.7);draw(performance.now(),true);scale(1)
   if(renderer.domElement.width!==size)throw Error('Scaler resized the back buffer')
   // The pastry trays retain the same instanced positions behind the glass.
   // Approaching on foot and taking a telephoto shot both reveal the braid.
   const {cam}=window.inspectTown()
   function storefront(z,fov,fine){
    Object.assign(c,{x:0,z,yaw:0})
    Object.assign(w,{yaw:0,ready:false,pov:true})
    cam.fov=fov;cam.updateProjectionMatrix()
    w.update(.001,{},2);draw()
    if(w.cafeStock.fine.visible!==fine||w.cafeStock.far.visible===fine)throw Error('Wrong cafe detail')
   }
   storefront(-2,58,true)
   const trays=[]
   w.static.traverseVisible(o=>{
    if(o.isInstancedMesh&&o.geometry.userData.distant)trays.push([o,o.geometry])
   })
   if(trays.length!==2)throw Error('Missing pastry display')
   for(const [fov,fine] of [[58,false],[19,true],[58,false]]){
    storefront(7.4,fov,fine)
    for(const [o,g] of trays)if(o.geometry!==(fine?g:g.userData.distant))throw Error('Pastry lens detail')
   }
   return results
  },process.argv.includes('--profile'))
  console.log(high?'High preset, 800x500':'Performance preset, 800x500',JSON.stringify(data))
  return
 }
 if(tour){
  const motion=process.argv.includes('--motion')
  if(motion)await page.setViewportSize({width:768,height:432})
  await page.evaluate(c=>{
    localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
    localStorage.setItem('s27.epic.career',JSON.stringify(c))
  },{...makePlayer(),x:9.41,z:4.28,yaw:-.27,place:'street',townVersion:1})
  await page.reload()
  trace('Save loaded')
  await page.locator('[data-act="resume"]').click()
  trace('Starting scene')
  await page.waitForSelector('#where')
  trace('Scene ready')
  // Capture the same live session from each viewpoint. Stop the animation loop between shots.
  await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await page.waitForLoadState('networkidle')
  trace('Maps ready')
  await page.evaluate(()=>Promise.all(window.inspectTown().world.streets.parked.map(a=>a.userData.ready)))
  await page.waitForTimeout(650)
  if(motion){
   // Capture the actual skinned player, wind, shadows and water at a fixed
   // simulation rate, independently of the speed of the software GPU.
   for(let frame=0;frame<360;frame++){
    const jpeg=await page.evaluate(frame=>{
     const {world:w,c,cam,renderer,draw,interaction}=window.inspectTown()
     if(!frame){
      Object.assign(c,{x:-18,z:23.7,yaw:Math.PI/2,date:601,climate:{season:0,sky:0,time:-1}})
      w.weather.climate.reset(c)
      Object.assign(w,{yaw:c.yaw,ready:false,pitch:0,pace:0,jump:0})
      w.player.root.rotation.y=Math.PI/2
     }
     const place=(x,z,yaw)=>{
      Object.assign(c,{x,z,yaw,wetness:0})
      delete c.swim
      Object.assign(w,{yaw,ready:false,pace:0,jump:0})
      w.player.root.rotation.y=Math.PI-yaw
     }
     if(frame===120)place(-48,24.83,Math.PI/2)
     if(frame===192){place(-42.5,36.8,Math.PI);c.swim='sea'}
     if(frame===288)place(-61.3,-54,-Math.PI/2)
     if(frame===53)w.leap()
     if(frame===305)interaction()
     const keys={KeyW:frame<111||frame>=120&&frame<268||frame>=319,
      ShiftLeft:frame>=27&&frame<95||frame>=157&&frame<192||frame>=220&&frame<264}
     for(let j=0;j<3;j++)w.update(1/72,keys,(frame*3+j)/72)
     if(frame<120){
      const lift=.23*Math.exp(-(((frame-64)/9)**2))
      cam.position.set(c.x+1.06-.008*frame,1.036+lift,c.z-2.91)
      cam.lookAt(c.x+.231,.98+lift,c.z)
     }else if(frame<192){
      cam.position.set(c.x-2.27,1.63,c.z-2.37)
      cam.lookAt(c.x-.48,.69,c.z)
     }else if(frame<288){
      const a=(frame-192)*.014-.4
      cam.position.set(c.x+1.92*Math.cos(a),.32,c.z+2.34*Math.sin(a))
      cam.lookAt(c.x,-.41,c.z+.09)
     }else{
      cam.position.set(-56.95-.017*(frame-288),1.73,-54.51)
      cam.lookAt(-64,1.99,-54)
     }
     draw(frame*1000/24,false)
     return renderer.domElement.toDataURL('image/jpeg',.946).split(',')[1]
    },frame)
    writeFileSync('tests/captures/motion-'+String(frame).padStart(3,'0')+'.jpg',Buffer.from(jpeg,'base64'))
    if(frame%12===0)trace('Frame '+frame)
   }
   return
  }
  const views={
   clearbay:[0,22,Math.PI,615,true],snowbay:[0,22,Math.PI,615,true],whiteout:[0,22,Math.PI,615,true],
   wetbay:[0,22,Math.PI,615,true],nightbay:[0,22,Math.PI,1260,true],
   beachwide:[-47,21.1,Math.PI,640,true],stands:[-152,-95,Math.PI/2,630,true],
   beach:[-42.4,15.8,Math.PI,630,true],sand:[-48.1,26.9,2.27,720,true],
   station:[1.3,-111.7,-.115,510,true],platform:[16.8,-127.89,-1.07,510,true],
   bus:[-34.46,-47.25,-.34,510,true],roastery:[-22,-121.32,0,510,true],pottery:[22,-118.55,0,510,true],
   gate:[-57.2,-54,-Math.PI/2,640,true],ground:[-158,-58,Math.PI/2,655,true],club:[-74,-51,0,590,true],
   training:[-121.6,-17.5,Math.PI-.13,570,false],firsthome:[7.55,-94.5,0,530,true],
   lamplit:[-29.54,-98.24,.37,1250,true],terrace:[-34.42,-94.78,.31,1120,true],
   villa:[-26.65,-94.143,-.367,598,true],pool:[-29.54,-98.24,.37,650,true],
   boulevard:[-4.37,-91.04,-1.282,566,true],courtyard:[24.91,-96.62,.211,631,true],
   kiremit:[13.98,-93.8,.327,616,true],ridge:[.23,-98.2,-.131,664,true],
   walk:[-14,23.7,1.571,601],run:[-14,23.7,1.571,601],jump:[-14,23.7,1.571,601],
   runner:[-13,-18,0,825],landing:[-14,23.7,1.571,601],
   lockers:[-11.17,-38.06,1.02,683,true],reading:[16.43,-2.01,1.64,689,true],oven:[-16.2,-1.93,-1.495,611,true],
   bedroom:[17.31,-35.01,.19,648,true],booth:[4.64,-3.48,.23,670,true],
   sunrise:[-16,13.4,1.75,399,true],coastline:[3,21,2.79,660,true],twilight:[-9,18.3,-2.28,1120,true],
   wind:[-14,-12,.29,754,true],rain:[1.6,-19,.44,930,true],winter:[-26.98,5.99,.136,720,true],
   blizzard:[-4.17,-52.41,1.08,930,true],storm:[0,22,2.89,1110,true],moon:[0,22,2.81,1380,true],
   autumn:[-24.75,-13.92,.3,910,true],gymroom:[-14.1,-33.68,-.37,645,true],
   cafeinside:[0,-.68,.29,680,true],showroom:[13.86,-33.69,.47,560,true],
   tunnel:[28,-.98,.06,558,true],bakeryroom:[-13.55,-3.2,-1.54,643,true],
   native:[-8.25,-3.12,-1.31,572,true],scaled:[-8.25,-3.12,-1.31,572,true],
   portrait:[9.41,4.28,-.27,550],neighbours:[22.78,2.72,1.36,716,true],jersey:[9.41,4.28,-.27,590],
   bakery:[-8.25,-3.12,-1.31,572,true],books:[8.82,-3.65,1.42,680,true],bookcase:[14.11,-4.95,1.584,550,true],
   arcade:[-.35,-24.08,.041,602,true],flowers:[-6.14,-28.1,.235,639,true],sports:[6.05,-27.67,-.22,653,true],
   passage:[.22,-29.64,-.037,655,true],promenade:[.06,-37.31,.006,629,true],alley:[-21.8,-11.4,-1.32,709,true],
   lane:[-3,-54.25,1.25,557,true],cedar:[25.64,-25.95,0,641,true],west:[-28,-15,0,580,true],
   east:[28,-15,0,580,true],parkway:[-37,-18,.851,637,true],horizon:[-39,-40,-2.36,590,true],
   coupe:[20.1,7.73,-.904,575,true],mini:[-20.41,7.92,-.87,580,true],fiat:[33.9,7.52,-.86,530,true],
   riva:[-30.64,10.65,.26,545,true],swing:[-24.84,2.095,.166,561],drive:[-13,6.43,-1.47,1210,true],
   cottage:[-28,5.42,.04,528,true],garden:[9.04,-6.6,1.28,540,true],
   square:[5.6,-13.3,-.39],taxi:[-7.39,2.24,-2.3,510,true],
   street:[0,5.63,0],night:[0,5.63,0,1260],town:[9.41,4.28,-.27],
   green:[28,-17.7,0],evening:[-5.5,-12,.42,1195],market:[-14.85,-14.38,.23],avenue:[-6,4.4,1.18]
  }
  const selected=process.argv.filter(k=>Object.hasOwn(views,k))
  for(const name of selected.length?selected:Object.keys(views)){
   const stats=await page.evaluate(({view:[x,z,yaw,date=510,pov=false],name})=>{
    const {world:w,c,setHUD,draw,cam}=window.inspectTown()
    const presets={clearbay:[1,0,1],snowbay:[3,5,1],whiteout:[3,6,1],wetbay:[2,3,1],nightbay:[1,0,3],sunrise:[0,1,0],coastline:[1,1,1],twilight:[1,0,2],rain:[2,3,1],wind:[0,2,1],winter:[3,5,1],blizzard:[3,6,1],storm:[2,4,2],moon:[1,0,3],autumn:[2,0,-1]}
    const [season,sky,time]=presets[name]??[-1,-1,-1]
    Object.assign(c,{x,z,yaw,date,climate:{season,sky,time}})
    w.weather.climate.reset(c)
    w.weather.climate.lightning=name==='storm'?.88:0
    w.weather.climate.age=4
    Object.assign(w,{yaw,pov,ready:false,pitch:['riva','bakery','books','arcade','flowers','sports','cedar','lane','passage','promenade','alley'].includes(name)?-.113:['mini','fiat','coupe'].includes(name)?.154:.079})
    if(['native','scaled','villa','courtyard','kiremit','boulevard'].includes(name))w.pitch=-.113
    if(['station','gate','club','firsthome','pottery'].includes(name))w.pitch=-.19
    if(name==='ridge')w.pitch=-.231
    if(name==='pool'||name==='lamplit')w.pitch=.074
    if(name==='terrace')w.pitch=-.121
    if(presets[name])w.pitch=['moon','storm'].includes(name)?-.2:-.077
    w.jump=0;w.pace=0
    w.player.root.rotation.y=Math.PI-yaw
    if(name==='swing'){
     w.update(.01,{},1)
     window.inspectTown().interaction()
     for(let i=0;i<19;i++)w.update(.04,{},i*.04)
    }
    if(name==='taxi'||name==='coupe'||name==='riva'){
     // Let the pedestrians pass the parked car.
     for(let j=0;j<135;j++)w.update(.04,{},j*.04)
    }
    const align=name==='street'||name==='night'
    // Match the old camera's distance and vertical angle for the slider.
    if(align)Object.assign(w,{pitch:.142,ready:true,distance:3.66})
    w.update(align?0:.01,{},2)
    if(['walk','run','jump','landing'].includes(name)){
     const frames={walk:53,run:51,jump:73,landing:94}[name]
     for(let j=0;j<frames;j++){
      if(j===44&&frames>60)w.leap()
      w.update(1/60,{KeyW:true,ShiftLeft:name!=='walk'},j/60)
     }
     const h=name==='jump'?1.23:.945
     cam.position.set(c.x+.89,h+.019,c.z-2.54)
     cam.lookAt(c.x+.15,h,c.z)
    }
    if(name==='runner'){
     const runner=w.walkers.find(o=>o.warmup)
     for(let i=0;i<2000;i++){
      w.update(1/60,{},i/60)
      if(runner.pace>3&&runner.x>-13.73&&runner.x< -13.64&&runner.z< -22)break
     }
     if(!runner||runner.pace<3)throw Error('Runner not in motion')
     cam.position.set(runner.x+1.01,.97,runner.z+2.54)
     cam.lookAt(runner.x,.951,runner.z)
     w.player.root.visible=false
    }
    if(name==='portrait'||name==='jersey'){
     const side=name==='portrait'?-1:1
     const root=w.player.root
     root.rotation.y=Math.PI+(name==='portrait'?.22:0)
     cam.position.set(c.x+.2,1.56,c.z+side*1.34)
     cam.lookAt(c.x,1.316,c.z)
    }
    if(name==='beachwide'){
     cam.position.set(-54,4.65,16)
     cam.lookAt(-41,.87,29)
    }
    if(name==='stands'){
     cam.position.set(-152,13,-95)
     cam.lookAt(-113,0,-48)
    }
    setHUD()
    if(['native','scaled'].includes(name)){
     const {renderer,scale}=window.inspectTown()
     const canvas=renderer.domElement
     const size=[canvas.width,canvas.height]
     document.getElementById('fps').hidden=false
     scale(name==='scaled'?.7:1)
     draw(performance.now(),false)
     scale(1)
     if(canvas.width!==size[0]||canvas.height!==size[1]||!document.getElementById('fps').textContent.endsWith(name==='scaled'?'%70':'%100'))throw Error('Resolution or overlay size mismatch')
    }else{
     document.getElementById('fps').hidden=true
     draw(performance.now(),false)
    }
    return [w.distance,w.location()]
   },{name,view:views[name]})
   console.log(name,stats)
   await pic('render-'+name,210)
   if(name==='swing')await page.evaluate(()=>{
    const {world}=window.inspectTown()
    world.onSwing=false;world.pose=''
   })
  }
  return
 }
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:0,sound:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{...makePlayer(),x:-11.65,z:-1.52,place:'street',positions:{5:[-16.2,-3.5,0]}})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 const results=await page.evaluate(async()=>{
  const {world:w,c,destinations,interaction,setHUD,consume,renderer,scene,updateLife,key}=window.inspectTown()
  const result={moved:[c.z,c.positions[5][1],w.location()],paths:[],errors:[]}
  const move=(x,z,time=510)=>{
   Object.assign(c,{x,z,date:time})
   w.update(.01,{},.1);setHUD()
   return w.spot()?.id
  }
  const assert=(ok,msg)=>{if(!ok)result.errors.push(msg)}
  assert(w.player.actor&&w.walkers.every(o=>o.q.actor),'rigged player and townspeople')
  for(const [name,x,z] of [['Soyunma odası',-11,-39],['Esneme alanı',-17,-39],['Yatak odası',17.6,-36.4],
     ['Loca',4.97,-4.28],['Taş fırın',-18.49,-1.87],['Okuma köşesi',18.51,-1.85]]){
   const path=w.paths.route(0,4.1,{x,z})
   assert(w.can(x,z)&&path.length>1&&path.slice(1).every((p,i)=>w.paths.line(path[i],p)),name+' access')
   move(x,z)
   assert(w.location().includes(name),name+' room')
  }
  assert(move(-9.68,-38.84)==='locker','locker bench')
  assert(move(18.91,-1.84,600)==='books','reading nook')
  assert(move(-18.03,-39)==='stretch','stretching mat')
  const energy=c.energy
  interaction()
  assert(c.energy===energy&&c.date===510&&w.pose==='stretch','no credit for starting a set')
  for(let rep=0;rep<4;rep++){
   key('Space',true);updateLife(2.1);key('Space',false);updateLife(1.02)
  }
  assert(c.energy===energy,'cooldown still pending')
  updateLife(.72)
  const minutes=c.date
  interaction()
  assert(c.energy>energy&&minutes===520&&c.date===minutes&&!w.pose,'daily stretching')
  w.pose=''
  const cars=[...w.streets.parked,...w.streets.traffic.map(v=>v.model)]
  await Promise.all(cars.map(car=>car.userData.ready))
  assert(new Set(cars.map(c=>c.name)).size===4,'car models')
  for(const car of cars){
   assert(car.userData.wheels.length===4,car.name+' wheels')
   assert(car.getObjectByName('body')?.children.length>5,car.name+' chassis')
   if(car.userData.parked){
    const {x,y,z}=car.position
    const bay=w.streets.fleet.registry.get(car.userData.ownerId)?.parked
    if(bay?.area==='Vine'){
     // Garage levels and the underground transfer point share a street
     // footprint. Only parked vehicles at street level block this walk.
     const v=w.streets.fleet.registry.get(car.userData.ownerId)
     assert(bay.height!==0&&y===bay.height&&x===bay.x&&z===bay.z&&!car.userData.wall,car.name+' garage bay '+[x,y,z])
     if(bay.height<0)assert(v.hidden&&!car.visible&&!w.streets.parked.includes(car),'Stored car leaked into traffic')
    }else assert(!w.can(x,z),car.name+' collision '+[x,y,z,car.userData.ownerId,bay?.area])
   }
  }
  const driver=w.streets.traffic[0],wheel=driver.model.userData.wheels[0]
  const angle=wheel.rotation.z
  w.streets.update(w.streets.at(driver.d),.1)
  assert(wheel.rotation.z!==angle,'wheel spin')
  assert(w.can(-28,2.88)&&!w.can(-30,2.88),'home gate')
  assert(w.paths.line([0,-24],[0,-56.4])&&!w.can(1.89,-35),'walk through tower')
  assert(move(-28,.65)==='enter','home')
  assert(w.can(25.72,-32)&&!w.can(27.72,-32),'garden path')
  const {district}=window.inspectTown()
  result.gates=district.length
  assert(district.length===43,'plots')
  assert(w.paths.line([0,-56.4],[0,-92]),'upper town pedestrian link')
  assert(w.paths.line([-58,-92],[58,-92]),'upper town boulevard')
  assert(move(26.39,-99.81)==='spring','courtyard water')
  assert(move(28.16,-104.28)==='parkseat','courtyard rest')
  assert(!w.can(-26.45,-101.645),'pool boundary')
  for(const [i,{u,v,a,b,len,gate,approach}] of district.entries()){
   for(let d=.48;d<len+1.22;d+=.117)
    assert(w.can(u+a*d,v+b*d),'blocked entrance '+i+' at '+d)
   assert(w.can(...gate)&&w.can(...approach),'garden '+i)
   const r=w.paths.route(0,-17,{x:approach[0],z:approach[1]})
   assert(r.slice(1).every((point,j)=>w.paths.line(r[j],point)),'gate route '+i)
  }
  move(9.41,4.28)
  for(const [id,,x,z] of destinations){
   const r=w.paths.route(c.x,c.z,w.access.target(c,{x,z}))
   result.paths.push([id,r.length])
   for(let i=1;i<r.length;i++){
    const [a,b]=r[i-1],[u,v]=r[i],n=Math.ceil(Math.hypot(u-a,v-b)*8)
    for(let k=1;k<n;k++){
     const dx=a+(u-a)*k/n,dz=b+(v-b)*k/n
     if(!w.can(dx,dz)&&Math.hypot(dx-x,dz-z)>.82){
      result.errors.push([id,dx,dz]);break
     }
    }
   }
  }
  // Follow the same direction hints with the normal walking update, without setting the player position.
  for(const id of ['club','slalom','rondo','court','bakery','square','fruit','vineyard','gym','florist','sports','lane','sedir','avlu','dutlu','kiremit','juice','store','park','books','cafe','gallery','stadium','teamBus','home']){
   const [,,x,z]=destinations.find(a=>a[0]===id)
   for(let j=0;j<1400&&Math.hypot(c.x-x,c.z-z)>1.08;j++){
    if(w.spot()?.id==='reader'&&x< -64)interaction()
    const [,a]=w.paths.route(c.x,c.z,w.access.target(c,{x,z}))
    w.yaw=Math.atan2(a[0]-c.x,c.z-a[1])
    w.update(.041,{KeyW:true,ShiftLeft:true},j*.041)
   }
   if(Math.hypot(c.x-x,c.z-z)>1.33){
    result.errors.push(['blocked',id,c.x,c.z]);move(x,z)
   }
  }
  // The morning slot belongs to the beach match. Check that appointment,
  // then observe a full jump back on the afternoon training route.
  move(-39.66,21.72,605)
  const trainer=w.walkers.find(o=>o.warmup)
  assert(trainer?.agenda.plan.key==='break'&&trainer.ballPlaying,'Beach warm-up in the morning')
  move(25,-19.91,825)
  assert(trainer?.agenda.plan.key==='work'&&!trainer.ballPlaying,'Back on the running route')
  let peak=0,land=false
  if(trainer)for(let j=0;j<825;j++){
   w.update(.04,{},j*.04)
   peak=Math.max(peak,trainer.q.root.position.y)
   if(peak>.46&&!trainer.jump&&Math.abs(trainer.q.root.position.y)<.04){land=true;break}
  }
  assert(land,'runner jump and landing in the park '+JSON.stringify({peak,y:trainer?.q.root.position.y,x:trainer?.x,z:trainer?.z,j:trainer?.route.j,kind:trainer?.interlude?.kind,work:trainer?.agenda.plan?.key,activity:trainer?.activity}))
  move(0,-92)
  const start=c.z
  w.yaw=0;w.leap()
  let high=0
  for(let i=0;i<62;i++){
   w.update(1/60,{KeyW:true,ShiftLeft:true},i/60)
   high=Math.max(high,w.player.root.position.y)
  }
  assert(high>.5&&w.jump===0&&w.player.root.position.y<.04&&start-c.z>4.7,'player running jump')
  const cash=c.cash
  assert(move(-14,-16)==='fruit','fruit stand')
  interaction()
  assert(c.hand===9&&c.cash===cash-35,'purchase')
  const hunger=c.food
  consume();assert(c.hand===9&&c.food===hunger,'food requires finishing the animation')
  updateLife(1.52);assert(c.hand==null&&c.food>hunger,'apple')
  assert(move(14,-16,1260)!=='juice','closing')
  assert(move(14,-16,420)==='juice','opening')
  interaction();assert(c.hand===8,'lemonade');consume();updateLife(1.52)
  c.water=20
  assert(move(0,-17.72)==='spring','spring')
  interaction();assert(c.water===20,'no instant drink')
  updateLife(1.52);assert(Math.abs(c.water-(20-4*2/60+28))<1e-6,'drink')
  assert(move(-5,-16.2)==='cat','cat')
  const mood=c.mood
  interaction();interaction();assert(c.mood===mood&&w.pose==='pet','crouch and pet first')
  updateLife(3.96)
  assert(c.mood===mood+6&&!w.pose&&c.tabby.visits===1,'petting reward')
  interaction()
  assert(w.pose==='pet'&&c.mood===mood+6,'pet again for the animation')
  updateLife(3.96)
  assert(c.mood===mood+6&&!w.pose&&c.tabby.visits===1,'one daily reward')
  assert(move(-11.65,-34.52)==='bike','training')
  assert(move(14,-35)==='store','furniture shop')
  for(const [id,x,z,angle] of [['bed',18,-36.92,0],['sofa',12,-35.86,-1.57],['tv',10,-38.2,0],['book',14,-39.07,0],['light',19.75,-34.9,3.14]]){
   w.yaw=angle
   assert(w.can(x,z)&&move(x,z)==='store'&&w.spot().product===id,'Display at '+id)
   interaction()
   const panel=document.querySelector('#overlay [data-act^="furn:"]')
   assert(panel?.dataset.act==='furn:'+id,'Catalogue opens on '+id)
   window.inspectTown().dismiss()
  }
  assert(move(28,-3.34)==='gallery','square gallery')
  assert(move(0,-129.38)==='stadium','stadium express')
  assert(move(-74.6,-44.5)==='teamBus','team bus')
  const walker=w.walkers.find(o=>o.i===0&&o.friend)
  assert(!!walker,'friend')
  const shop=(id,time=600)=>{
   const [,,x,z]=destinations.find(a=>a[0]===id)
   assert(move(x,z,time)===id,'counter '+id)
   interaction()
  }
  const budget=c.cash
  shop('bakery',1140)
  assert(c.hand==null&&budget===c.cash&&document.querySelector('#prompt').textContent.includes('kapalı'),'closed bakery')
  shop('bakery');interaction()
  assert(c.hand===10&&c.cash===budget-45,'açma')
  consume();updateLife(1.52)
  shop('books');interaction()
  const puzzle=inspectTown().workout
  if(!puzzle?.issue)throw Error('Book did not open after '+JSON.stringify(result.errors))
  assert(c.readIssue==null&&c.cash===budget-45,'read the play before paying')
  const answer=puzzle.open
  key('Digit'+(1+(answer+1)%3),true);updateLife(1.58)
  assert(!puzzle.reps&&answer===puzzle.open&&c.cash===budget-45,'retry the same page without a charge')
  key('Digit'+(1+answer),true);updateLife(1.58)
  assert(c.cash===budget-125&&c.readIssue!=null,'daily issue')
  shop('florist');shop('sports')
  assert(c.bag.at(-1)==='ball'&&c.bag.at(-2)==='plant'&&c.cash===budget-1455,'home delivery')
  move(9.41,4.28)
  result.draws=renderer.info.render.calls;result.triangles=renderer.info.render.triangles
  result.objects=0;scene.traverse(()=>result.objects++)
  assert(w.can(-24.84,2.048)&&w.can(-26.5,2.15),'swing path')
  assert(move(-24.84,2.095)==='swing','swing prompt')
  const before=c.date
  interaction()
  w.update(.04,{},1)
  assert(w.onSwing&&w.pose==='sit'&&c.date===before,'garden rest')
  assert(Math.abs(w.town.swing.rotation.x)>.001,'swing motion')
  updateLife(3.7)
  assert(!w.onSwing&&c.date===before+35,'garden rest completed')
  for(const z of [-14.13,-15.55]){
   assert(w.can(77.08,z)&&move(77.08,z)==='parkseat','Stool by the market window')
   interaction()
   assert(w.pose==='sit'&&Math.abs(c.x-76.406)<.001,'Sit at Nadia’s table')
   updateLife(4.01)
   assert(!w.pose&&w.can(c.x,c.z)&&c.date===545,'Market rest and free path back')
  }
  const deck=w.hot.filter(spot=>spot.lounge&&spot.restPlace==='Cedar')
  assert(deck.length===12,'Two chairs at each of the six pools')
  for(const seat of deck){
   const {x,z,lounge:{angle}}=seat
   const near=z+1.104*Math.sign(angle)
   assert(move(x,near)==='parkseat'&&w.spot()===seat,'Pool lounger prompt '+[x,near])
   interaction()
   updateLife(1.23)
   assert(w.lounge&&w.pose==='sit'&&w.can(c.x,c.z),'Rest above the deck')
   updateLife(2.62)
   assert(!w.pose&&!w.lounge&&w.can(c.x,c.z)&&c.date===545&&Math.hypot(c.x-x,c.z-near)<.01,'Back on the deck')
  }
  const seats=w.hot.filter(spot=>spot.lounge&&spot.restPlace==='Plaj')
  assert(seats.length===8,'Both seats under the four parasols')
  for(const seat of seats){
   const {x,z}=seat
   assert(move(x,z+1.517)==='parkseat'&&w.spot()===seat,'Beach lounger prompt')
   interaction()
   updateLife(1.2)
   assert(w.pose==='sit'&&w.lounge&&w.player.root.visible&&w.can(c.x,c.z),'Recline on the canvas')
   updateLife(2.62)
   assert(!w.pose&&!w.lounge&&w.can(c.x,c.z)&&Math.hypot(c.x-x,c.z-z-1.517)<.01&&c.date===545,'Back on the sand')
  }
  return result
 })
 console.log(JSON.stringify(results).slice(0,900))
 assert.deepEqual(results.moved,[-34.52,-36.5,'Spor salonu'])
 await page.keyboard.press('F3')
 assert.ok(await page.locator('#fps').isVisible())
 await page.keyboard.press('F3')
 await page.keyboard.press('h')
 await page.selectOption('#season','3')
 await page.selectOption('#sky','6')
 assert.equal(await page.locator('#lighting').count(),0)
 assert.equal(await page.locator('#outlook .dayArc time').count(),2)
 await page.locator('[data-act="forecast"]').click()
 assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.epic.career')).climate),{season:3,sky:6})
 assert.ok((await page.locator('#conditions').textContent()).includes('Tipi'))
 await page.keyboard.press('m');await pic('town-map',100)
 await page.locator('[data-act="target:square"]').first().click()
 assert.ok((await page.locator('.mission').textContent()).includes('Atlas Meydanı'))
 assert.deepEqual(results.errors,[])
 console.log('Town walkthrough passed')
}
