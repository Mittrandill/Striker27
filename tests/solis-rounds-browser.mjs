import assert from 'node:assert/strict'
import {createCareer,settle,simulate,skip} from '../src/career.js'
import {decideDeal,farmOnly} from '../src/black-envelope.js'

export async function inspectShifts(page){
 const c=createCareer('Tomas Reed')
 c.envelope.seed=116
 while(c.round!==6){skip(c);settle(c,simulate(c))}
 assert(decideDeal(c,'accept'))
 skip(c);settle(c,simulate(c))
 assert(farmOnly(c))
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
  localStorage.setItem('s27.epic.options',JSON.stringify({sound:false,quality:1,layout:0,adaptive:false}))
 },c)
 async function resume(){
  await page.reload()
  await page.click('[data-act="resume"]')
  await page.waitForSelector('.shiftList')
 }
 await resume()
 const data=await page.evaluate(()=>{
  const {world:w,c}=inspectTown(),folks=w.walkers.filter(o=>o.id>=731&&o.id<=733)
  const {hypot}=Math,work=c.envelope.work,problems=[],places=[new Set(),new Set(),new Set()]
  let steps=0,closest=100
  Object.assign(c,{x:435,z:-77})
  const dry={rain:0,snow:0}
  const phase=(d,t,weather=dry,done=[])=>{
   c.date=(work.since+d)*1440+t
   c.farm??={}
   for(const id of done)c.farm[id]=work.since+d
   const dt=d<4?.04:1/120
   for(let j=0;j<90/dt;j++){
    const starts=folks.map(o=>[o.x,o.z])
    w.country.family(c,dt,weather)
    steps++
    for(const o of folks){
     const {x,z,i,spot,q,farmGoal:g}=o
     const p=q.root.position,m=work.family[i]
     if(!Number.isFinite(x+z+m.angle)||x!==p.x||z!==p.z||x!==spot.x||z!==spot.z||m.x!==x||m.z!==z||
       !spot.name.includes(g.label)||w.paths.hits(x,z)||!w.can(x,z))throw Error('Invalid step '+[d,t,j,i,x,z])
     if(j&&hypot(x-starts[i][0],z-starts[i][1])>1.51*dt)throw Error('Jump '+[d,t,j,i])
     for(const other of folks)if(i<other.i)closest=Math.min(closest,hypot(x-other.x,z-other.z))
    }
    if(!folks.some(o=>o.commuting||o.farmRoute.length))break
   }
   for(const {i,x,z,farmGoal:g,farmRoute:r} of folks){
    places[i].add(g.label)
    if((t>=1200||weather!==dry)&&!w.country.inside(x,z))problems.push(['exposed',d,t,i])
    if(hypot(x-g.x,z-g.z)>.34)problems.push([d,t,i,g.label,x.toFixed(2),z.toFixed(2),g.x,g.z,r[0]])
   }
  }
  for(let d=0;d<8;d++){
   phase(d,390)
   phase(d,520,dry,[['harvestLemon','feedHens','harvestVeg','feedCows'][d%4]])
   phase(d,640,{snow:0,rain:1})
   phase(d,725)
   phase(d,800)
   phase(d,900)
   phase(d,957,dry,['feedCows','feedHens','harvestLemon','harvestVeg'])
   phase(d,1020,{snow:1,rain:0})
   phase(d,1150)
   phase(d,1205)
  }
  return {problems,places:places.map(p=>[...p]),steps,closest,count:folks.length}
 })
 console.log(data)
 assert.equal(data.count,3)
 assert.deepEqual(data.problems,[])
 assert(data.closest>.4)
 assert(data.places.every(p=>p.length>=4))
 const before=await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  c.date=(c.envelope.work.since+8)*1440+400
  for(let j=0;j<83;j++)w.country.family(c,.04,{rain:0,snow:0})
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
  return c.envelope.work.family
 })
 await resume()
 const after=await page.evaluate(()=>inspectTown().c.envelope.work.family)
 for(let i=0;i<3;i++)assert(Math.hypot(before[i].x-after[i].x,before[i].z-after[i].z)<.42)
 console.log('Solis · four orders at 25/120 Hz, lunch, rain, snow, evening and mid-walk restore passed')
}
