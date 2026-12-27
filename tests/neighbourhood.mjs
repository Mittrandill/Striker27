import assert from 'node:assert/strict'
import {makePlayer} from '../src/career.js'
import {merchants,shopStops,visitShop,indoors} from '../src/shops.js'
import {trainPosition,departure,doorTravel,timeText} from '../src/train-clock.js'
import {ride} from '../src/transit.js'
import {Walkways} from '../src/walkways.js'
import {district,limits} from '../src/lots.js'

// The apartment, platform, moving doors and timetable follow one clock.
for(const minute of [0,720,1410,1440,1740,3270,10080]){
 for(let j=0;j<3600;j++){
  const date=minute+j/120
  const state=departure(date)
  const offset=doorTravel(date)
  assert.ok(offset>=0&&offset<=1)
  assert.equal(state.parked,j<1200)
  assert.equal(trainPosition(date)===0,j<=1200) // Exact departure still touches the platform.
  assert.ok(offset===0||state.parked)
  if(j>=120&&j<=1080)assert.equal(offset,1)
  if(j<12||j>1188)assert.equal(offset,0)
  assert.equal(state.scheduled-state.arrives,10)
  assert.ok(state.scheduled>date&&state.scheduled<=date+30)
  assert.equal(state.waiting,Math.ceil((state.parked?state.scheduled:state.arrives)-date))
 }
}
assert.equal(timeText(departure(1439).arrives),'00:00')
assert.equal(timeText(departure(1439).scheduled),'00:10')
assert.equal(timeText(departure(1450).scheduled),'00:40')
assert.equal(timeText(departure(0).scheduled),'00:10')
assert.equal(doorTravel(0),0)
assert.equal(doorTravel(10),0)

const c={...makePlayer(),x:-36,z:-51.7,place:'street',date:510}
const companion={i:1,q:{root:{position:{set(){}},rotation:{}}}}
const world={player:{root:{rotation:{}}},companion,trail:[{x:1,z:1}],ready:true}
const balance=c.cash
ride(c,'bus',world)
assert.deepEqual([c.x,c.z,c.date,c.yaw,c.cash],[0,-120,515,0,balance])
assert.equal(world.trail.length,0)
assert.equal(c.positions[1][1],-120)
ride(c,'station',world)
assert.deepEqual([c.x,c.z,c.date,c.yaw,c.cash],[-36,-51.7,520,Math.PI,balance])
c.next=c.date+4
const before=structuredClone(c)
ride(c,'bus',world)
assert.deepEqual(c,before)
c.next+=200
for(const id of ['roastery','pottery']){
 const shop=merchants.find(s=>s.id===id)
 const [,,x,z]=shopStops.find(s=>s[0]===id)
 assert.equal(indoors(x,z),shop)
 visitShop(c,shop)
}
assert.equal(c.hand,7)
assert.equal(c.bag.at(-1),'cactus')
assert.equal(c.cash,balance-350)

const walls=district.map(({bounds:[x,z,u,v]})=>[(x+u)/2,(z+v)/2,(u-x)/2,(v-z)/2])
walls.push([-115,-125,53,7.5],[-115,14,53,13],[-118,-68,1.1,19],[-98,-24,2,1])
const paths=new Walkways(walls)
// A segment touching a grid boundary must agree with an exhaustive
// expanded-box test for vertical, horizontal and diagonal routes.
function clear([x,z],[u,v]){
 const dx=u-x||1e-9,dz=v-z||1e-9
 return !walls.some(([a,b,w,d])=>{
  const left=(a-x-w-.285)/dx,right=(a-x+w+.285)/dx
  const top=(b-z-d-.285)/dz,bottom=(b-z+d+.285)/dz
  return Math.max(0,Math.min(left,right),Math.min(top,bottom))<Math.min(1,Math.max(left,right),Math.max(top,bottom))
 })
}
const anchors=[[0,-120],[-36,-51.7],[0,-92],[-62,-54],[limits.side,0],[-limits.west,-30.5]]
for(const a of anchors)for(let x=-limits.west;x<=limits.side;x+=4){
 for(const b of [[x,a[1]],[a[0],x],[x,x/2],[x,-68],[x,-125]]){
  assert.equal(paths.line(a,b),clear(a,b))
 }
}
for(const [x,z] of [[0,-125],[-22,-123.64],[22,-123.64],[-36,-51.7]]){
 const route=paths.route(-162,-60,{x,z})
 assert.deepEqual(route.at(-1),[x,z])
 assert.ok(route.slice(1).every((b,i)=>clear(route[i],b)))
}
console.log('Neighbourhood routes, station shuttle and shops passed')
