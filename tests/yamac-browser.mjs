import {track,lookout,mill} from '../src/valley-layout.js'
import {createCareer,away} from '../src/career.js'
import assert from 'node:assert/strict'
export async function yamac(page,pic){
 const career=Object.assign(createCareer(),{x:112,z:-54,place:'street',climate:{season:1,sky:0}})
 assert(away(career))
 await page.evaluate(({c,quality})=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{c:career,quality:process.argv.includes('--low')?0:1})
 const start=async()=>{
  await page.reload()
  await page.locator('[data-act="resume"]').click()
  await page.waitForSelector('#where')
  await page.waitForLoadState('networkidle')
  await page.evaluate(()=>{
   const {world:w,c,action,interaction,draw,updateLife,setHUD,modal}=inspectTown()
   const check=(value,msg)=>{if(!value)throw Error(msg)}
   function go(x,z,yaw=0,id){
    if(inspectTown().modal)action('close')
    check(w.can(x,z),'blocked '+[x,z])
    Object.assign(c,{x,z});Object.assign(w,{yaw,ready:false,pitch:.11})
    w.player.root.rotation.y=Math.PI-yaw
    w.update(.02,{},w.clock);setHUD()
    if(id){
     check(w.spot()?.id===id,'expected '+id+' got '+w.spot()?.id)
     interaction()
    }
   }
   function shop(x,id,index){
    go(x,-88.9,0,id);action('purchase:'+id+':'+index)
   }
   function lift(i){
    go(134,-90.36,0,'liftMall')
    action('floorMall:'+i)
    check(c.mallFloor===i&&Math.abs(w.player.root.position.y-i*4.6)<.1,'floor '+i)
    if(i)check(!w.can(134,-73.9),'upper exit')
   }
   Object.assign(window,{w,c,check,go,shop,lift,action,interaction,updateLife,draw})
  })
 }
 await start()
 const view=async(name,x,z,yaw=0)=>{
  await page.evaluate(args=>go(...args),[x,z,yaw])
  await pic('yamac-'+name,310)
 }
 await page.evaluate(()=>{
  for(const [id,,x,z] of inspectTown().destinations.filter(d=>['mall','cemetery','parking','supermarket','teamBus','clubParking','farm','vegetables','orchard','barn','farmStand','ihlamur','windmill','aqueduct'].includes(d[0]))){
   w.paths.flood(w.paths.nearest(x,z))
   check(w.paths.next[w.paths.nearest(5,-13)]>=0,'unreachable '+id)
  }
  for(const x of [100.8,125])for(let z=-25;z>=-54;z-=.5)
   check(!w.auto.obstacle(x,z,Math.PI/2),'road blocked '+[x,z])
  for(let x=74;x<=154;x+=.5)check(!w.auto.obstacle(x,-54,0),'centre aisle '+x)
  for(let z=-38;z>=-73;z-=.25)for(const x of [114.521,116,117.479])check(w.can(x,z),'crosswalk '+[x,z])
  for(let z=-73;z>=-105;z-=.25)check(w.can(112,z),'park approach '+z)
  for(const x of [113.034,118.966])for(const z of [-45.8,-62.2])check(!w.can(x,z),'planting bed '+[x,z])
  for(const x of [92,95,130,133])for(let z=-67.29;z<=-62.53;z+=.25)check(w.can(x,z),'accessible bay '+[x,z])
  for(let z=-72;z>=-122.91;z-=.19)
   check(w.can(280,z),'Cypress centre path '+z)
  for(let x=242.6;x<=317.4;x+=.21)check(w.can(x,-112),'Cypress east-west '+x)
  for(const x of [274.615,285.385])for(let z=-91.2;z>=-96.211;z-=.25)check(w.can(x,z),'visitor bay '+[x,z])
  for(const x of [276,284])check(w.can(x,-102.31)&&!w.can(x,-103.08),'visitor bench '+x)
  check(!w.can(280,-124.2)&&w.can(280,-122.91),'drinking fountain')
  check(!w.can(126,-116.6)&&w.can(126,-113.707),'pond wall')
  const path=w.paths.route(112,-54,{x:443,z:-82})
  check(path.some(([x,z])=>x===443&&z===-49)&&path.some(([x,z])=>x>305&&x<320&&z===-63),'road directions')
  for(let z=-61;z<=-33;z+=.21)for(const x of [325.36,326,326.64])check(w.can(x,z),'aqueduct approach '+[x,z])
  for(const x of [322,330])check(w.can(x,-51.042)&&!w.can(x,-52),'overlook bench '+x)
  check(!w.can(200,-22)&&!w.can(508,-54),'valley bounds')
 })
 await page.evaluate(({track,mill,lookout})=>{
  for(const [x,z] of track)for(const shift of [-.75,0,.75])check(w.can(x+shift,z),'mill footpath '+[x,z,shift])
  check(!w.can(mill.x,mill.z),'mill tower collision')
  const route=w.paths.route(113,-54,lookout)
  for(let i=1;i<route.length;i++)check(w.paths.line(route[i-1],route[i]),'mill route '+i)
  check(route.slice(-1)[0][1]===lookout.z,'mill target')
  go(lookout.x,lookout.z)
  check(w.location().includes('değirmeni'),'location')
  const {spindle}=w.country.rotor
  spindle.updateWorldMatrix(true,false)
  const before=spindle.matrixWorld.clone()
  for(let i=0;i<24;i++)w.update(1/60,{},21+i/60)
  spindle.updateWorldMatrix(true,false)
  check(!before.equals(spindle.matrixWorld),'frozen sails')
  go(112,-54)
 },{track,lookout,mill})
 await page.keyboard.press('m')
 await page.locator('#searchTown').fill('lavanta')
 await page.locator('.map .pin[data-act="target:aqueduct"]').waitFor({state:'visible',timeout:5000})
 assert(await page.locator('.previewRoute').getAttribute('d'))
 await pic('yamac-aqueduct',170)
 await page.locator('#searchTown').fill('traktör')
 const farmPin=page.locator('.map .pin[data-act="target:farm"]')
 await farmPin.waitFor({state:'visible',timeout:5000})
 assert(await page.locator('.previewRoute').getAttribute('d'))
 await pic('yamac-map',150)
 await page.locator('[data-scale="fit"]').click()
 assert(await farmPin.isVisible())
 await page.keyboard.press('Escape')
 await view('mall',133,-43,.02)
 await view('bereket',88,-53,.04)
 await view('market',89,-77)
 await view('till',89,-87)
 await page.evaluate(()=>{
  const n=c.shore.stock.eggs
  shop(89,'supermarket',1)
  check(c.shore.stock.eggs===n+1,'groceries')
 })
 await view('park',112,-96)
 await view('cemetery',280,-93)
 await view('road',258,-61.2,Math.PI/2)
 await view('farm',443,-54)
 await view('house',443,-91)
 await view('kitchen',443,-107.2,-1)
 await view('herd',403,-88.5)
 await view('hens',419,-88.5)
 await view('tractor',435,-86,-.54)
 await view('veg',465,-82,.62)
 await view('lemon',477,-101)
 await page.evaluate(()=>{
  const {countryPoints:pts}=inspectTown()
  for(let i=1;i<pts.length;i++){
   const [x,z]=pts[i],yaw=Math.atan2(pts[i-1][1]-z,1)
   for(const off of [-1.61,1.61])check(!w.auto.obstacle(x,z+off,yaw),'rural road '+[x,z+off])
  }
  for(const [x,z0,z1] of [[280,-63,-90],[443,-49,-81]])for(let z=z0;z>=z1;z-=.5)
   check(!w.auto.obstacle(x,z,Math.PI/2),'junction '+[x,z])
  check(w.location().includes('Limonluk'),'orchard')
  for(const [x,z,id,k] of [[477,-101,'harvestLemon','lemon'],[465,-82,'harvestVeg','veg'],[419,-88.5,'feedHens','eggs'],[403,-88.5,'feedCows']]){
   const before=c.shore.stock[k],t=c.date
   go(x,z,0,id)
   check(c.date===t&&w.pastime?.type==='farm','started without awarding '+id)
   const stroke=()=>{
    const {key}=inspectTown()
    key('KeyE',true)
    for(let j=0;j<19;j++)updateLife(.04)
    key('KeyE',false)
    for(let j=0;j<34;j++)updateLife(.04)
   }
   stroke();stroke()
   check(c.date===t&&(!k||c.shore.stock[k]===before),'partial basket '+id)
   stroke()
   check(w.pastime.stage==='packed','finished '+id)
   action('close')
   check(c.farm?.[id]===0&&c.date>t,'chore '+id)
   const after=c.date
   interaction()
   check(c.date===after&&(!k||c.shore.stock[k]===before+1),'repeat '+id)
  }
  go(443,-105)
  for(let z=-104;z<=-82;z+=.25)check(w.can(443,z),'house front path '+z)
  go(450,-83,0,'farmStand')
  const money=c.cash
  action('farmBuy:eggs')
  check(c.cash===money-26,'farm trade')
  go(432,-82.8,0,'family:1')
  check(inspectTown().modal==='family','family dialogue')
  action('close')
  c.date=1230
  go(443,-107)
  check(w.walkers.filter(o=>o.spot?.id?.startsWith('family:')&&w.country.inside(o.x,o.z)).length===3,'family at home')
  c.date=1320;w.weather.climate.reset(c)
 })
 await view('family',443,-106.7,-.58)
 await view('night',132,-47,.04)
 await view('night-inside',134,-78,-.4)
 await page.evaluate(()=>{c.date=570;w.weather.climate.reset(c)})
 await view('fashion',132,-78,-.63)
 await page.evaluate(()=>{
  const cost=c.cash
  shop(126,'shopWest',0)
  check(c.closet.includes('breeze')&&c.outfit==='breeze'&&cost-c.cash===740,'clothes')
  action('purchase:shopWest:0')
  check(cost-c.cash===740,'no repeat charge')
  lift(1)
 })
 await view('tech',128,-79,-.25)
 await page.evaluate(()=>{
  shop(126,'shopWest',0)
  check(c.bag.includes('console'),'technology')
  lift(2)
  shop(142,'shopEast',0)
  check(c.bag.includes('bike'),'fitness')
 })
 await view('sports',141,-78,.17)
 await start()
 await page.evaluate(()=>{
  check(c.farm.harvestVeg===0&&c.bag.includes('bike')&&c.bag.includes('console')&&c.closet.includes('breeze')&&c.mallFloor===2,'reload')
  lift(0)
  go(-62,-54,-Math.PI/2)
 })
 await page.waitForFunction(()=>w.access.open===1,null,{timeout:15000})
 await pic('yamac-guard',100)
 await page.evaluate(()=>{
  check(w.access.open>.92,'guard opening')
  for(let x=-58;x>=-72;x-=.25)check(!w.auto.obstacle(x,-54,Math.PI),'club car blocked '+x)
  go(-64.8,-54,-Math.PI/2)
 })
 await view('bus',-72,-48,-2.44)
 await page.evaluate(()=>{
  c.round=1
  go(-74.6,-44.5,-Math.PI/2,'teamBus')
  check(inspectTown().modal==='lineup','home team boards at the club')
  action('close')
  c.round=0
  go(-74.6,-44.5,-Math.PI/2,'teamBus')
  check(inspectTown().modal==='lineup','boarding')
  action('prepareMatch')
  check(inspectTown().modal==='briefing'&&w.briefing?.plan.mode==='match','briefing')
  action('skipBrief')
  check(!w.briefing&&c.outfit==='kit','kit for departure')
  check(inspectTown().modal==='departure','bus leaves for away fixtures')
 })
 await pic('yamac-departure',1400)
 await page.waitForSelector('#kickoff',{state:'attached',timeout:90000})
 await page.locator('[data-act="skipFilm"]').click({timeout:20000})
 await page.waitForSelector('#kickoff')
 await pic('yamac-match',610)
 console.log('Rural map, both lanes, farm family, animals, harvest, shopping, elevator, reload, gates, away bus and match passed')
}
