import {createCareer,away} from '../src/career.js'
import assert from 'node:assert/strict'
export async function yamac(page,pic){
 const career=Object.assign(createCareer(),{x:112,z:-54,place:'street',climate:{season:1,sky:0,time:1}})
 assert(away(career))
 await page.evaluate(c=>{
  localStorage.setItem('s27.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.career',JSON.stringify(c))
 },career)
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
  for(const [id,,x,z] of inspectTown().destinations.filter(d=>['mall','cemetery','parking','supermarket','teamBus','clubParking'].includes(d[0]))){
   w.paths.flood(w.paths.nearest(x,z))
   check(w.paths.next[w.paths.nearest(5,-13)]>=0,'unreachable '+id)
  }
  for(const x of [100.8,125])for(let z=-25;z>=-54;z-=.5)
   check(!w.auto.obstacle(x,z,Math.PI/2),'road blocked '+[x,z])
  for(let x=74;x<=154;x+=.5)check(!w.auto.obstacle(x,-54,0),'centre aisle '+x)
 })
 await view('mall',131,-49,.11)
 await view('market',89,-77)
 await page.evaluate(()=>{
  const n=c.shore.stock.eggs
  shop(89,'supermarket',1)
  check(c.shore.stock.eggs===n+1,'groceries')
 })
 await view('cemetery',112,-99)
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
  check(c.bag.includes('bike')&&c.bag.includes('console')&&c.closet.includes('breeze')&&c.mallFloor===2,'reload')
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
  check(inspectTown().modal==='busHome','bus stays parked on home days')
  c.round=0
  go(-74.6,-44.5,-Math.PI/2,'teamBus')
  check(inspectTown().modal==='lineup','boarding')
  action('startmatch')
  check(inspectTown().modal==='departure','bus leaves for away fixtures')
 })
 await pic('yamac-departure',1400)
 await page.waitForSelector('#kickoff',{state:'attached',timeout:90000})
 await page.locator('[data-act="skipFilm"]').click({timeout:20000})
 await page.waitForSelector('#kickoff')
 await pic('yamac-match',610)
 console.log('Shopping, elevator, inventory, reload, vehicle entrances, gates, away bus and match passed')
}
