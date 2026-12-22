import assert from 'node:assert/strict'
import {Access,authorized,reader} from '../src/club-access.js'
import {createCareer} from '../src/career.js'
import {SandBed} from '../src/sand.js'
import {strand} from '../src/sediment.js'
import {SeaTrial,buoys,launch} from '../src/open-water.js'
import {shore} from '../src/waves.js'

for(const hz of [30,60,120]){
 const g=new Access(),c=Object.assign(createCareer(),reader,{name:'Deniz Kaya'})
 const step=(seconds)=>{for(let i=0;i<Math.round(seconds*hz);i++)g.update(c,null,1/hz)}
 const club={x:-74,z:-60}
 assert.equal(g.target(c,club),reader)
 const card=c.clubCard
 for(const invalid of [null,{...card,team:3},{...card,holder:'Misafir'},{...card,number:4}]){
  c.clubCard=invalid
  g.tap(c);step(.5)
  assert.ok(!authorized(c)&&!g.can(c,-64.01,-54)&&g.open===0)
 }
 c.clubCard=card
 g.tap(c,true);step(1)
 assert.equal(g.open,0)
 g.tap(c);step(1)
 assert.equal(g.target(c,club),club)
 assert.equal(g.open,1)
 step(6)
 assert.ok(!g.can(c,-64.01,-54)&&g.open===0)
 g.tap(c);step(1)
 c.x=-63.9
 step(6)
 assert.ok(g.can(c,-64.01,-54),'do not pinch a player in the threshold')
 c.x=-67;step(2)
 assert.equal(g.grant,0)
 assert.equal(g.open,0)
 c.x=-65;c.clubCard=null;step(1)
 assert.ok(g.can(c,-63.96,-54),'exit without badge')
 c.x=-63.7
 assert.ok(!g.can(c,-64.01,-54),'no re-entry through an open door')
 const bed=new SandBed(640),x=-44,z=24
 assert.equal(bed.softness(-42.5,17),0)
 const dry=bed.grip(x,z),firm=bed.grip(x,shore(x)-1)
 for(const key of ['walk','run','bike','brake'])assert.ok(dry[key]<firm[key]&&firm[key]<1)
 bed.contact({x,z},0,'land',0,1/hz)
 assert.ok(bed.read(x+.11,z+.15)>.76&&bed.read(x-.11,z+.15)>.76)
 assert.ok(bed.grip(x+.11,z+.15).run>dry.run)
 const breakPoint=shore(x)+.9
 bed.stamp(x,breakPoint,0,.106,.126,245)
 for(let i=0;i<2*hz;i++)bed.update(1/hz,i/hz,.24,0)
 assert.equal(bed.read(x,breakPoint),0)
 assert.ok(bed.read(x+.11,z+.15)>.66)
 for(let i=0;i<hz;i++)bed.contact({riding:true,x:x+2,z:z+3*i/hz},0,null,3,1/hz)
 assert.ok(bed.read(x+2,z+1)>.6)
}
console.log('Club admission, exit, sand resistance, footprint, bicycle and wave erosion passed at 30/60/120 Hz')

// A translated copy of a tile has correlation 1 even if recoloured.
// Test the exposed dry sand in both axes at the former repeat distances.
for(const resolution of [20,36]){
 const {width,height,data}=strand(resolution)
 assert.equal(width,30*resolution)
 assert.equal(height,20*resolution)
 for(const period of [3.2,6.4]){
  const delta=Math.round(period*resolution)
  for(const [dx,dz] of [[delta,0],[0,delta]]){
   let ab=0,aa=0,bb=0,total=0,sumA=0,sumB=0
   for(let z=0;z<9*resolution-dz;z++)for(let x=0;x<width-dx;x++){
    const a=data[4*(x+width*z)+2],b=data[4*(x+dx+width*(z+dz))+2]
    total++;sumA+=a;sumB+=b;ab+=a*b;aa+=a*a;bb+=b*b
   }
   const correlation=(total*ab-sumA*sumB)/Math.sqrt((total*aa-sumA*sumA)*(total*bb-sumB*sumB))
   assert.ok(Math.abs(correlation)<.25,'sand repeat at '+period+' m')
  }
 }
}
console.log('Beach surface variation passed at both texture resolutions')

for(const hz of [30,60,120]){
 const c=Object.assign(createCareer(),launch,{place:'street'}),race=new SeaTrial()
 const tick=(point,t=1)=>{
  Object.assign(c,point)
  for(let i=0;i<t*hz;i++)race.step(c,1/hz)
 }
 race.toggle(c,true);assert.ok(!race.active)
 race.toggle(c)
 tick(launch,3);assert.equal(race.elapsed,0)
 c.swim='sea'
 tick(buoys[2]);assert.equal(race.next,0)
 tick(buoys[0],6);tick(buoys[2],3);assert.equal(race.next,1)
 tick(buoys[1],5);tick(buoys[2],7);tick(buoys[0])
 assert.equal(c.seaBest,2100);assert.equal(c.xp,24)
 race.toggle(c)
 tick(buoys[0],5);tick(buoys[1],6);tick(buoys[2],7);tick(buoys[0])
 assert.equal(c.seaBest,Math.round(1800+100/hz));assert.equal(c.xp,24)
 race.toggle(c);delete c.swim;tick(launch)
 assert.ok(!race.active)
 c.date+=1440
 race.toggle(c);c.swim='sea'
 tick(buoys[0],10);tick(buoys[1],10);tick(buoys[2],10);tick(buoys[0])
 assert.equal(c.xp,48);assert.ok(c.seaBest<1900)
}
console.log('Buoy order, cancellation, personal best and daily rewards passed')
