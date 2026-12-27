import assert from 'node:assert/strict'
import {Access,authorized,reader} from '../src/club-access.js'
import {createCareer} from '../src/career.js'
import {SandBed} from '../src/sand.js'
import {strand} from '../src/sediment.js'
import {SeaTrial,buoys,launch} from '../src/open-water.js'
import {CycleTrial,course} from '../src/cycle-trial.js'
import {shore,sandHeight} from '../src/waves.js'
import {walkway,slatHeight} from '../src/beach-layout.js'

// On the parking side (and the matching north walk) the gate is recessed.
for(const z of [-116,-94,-78,-57.65,-50.16,-46.24,-40,-26,-19,-4]){
 const g=new Access(),club={x:-72,z:-47.3},outside={x:-61,z}
 for(const x of [-63.99,-63.28,-62.7]){
  const save={x,z,clubCard:null}
  assert.equal(g.target(save,club),club)
  assert.equal(g.target(outside,save),reader)
  assert.ok(g.can(save,-64.04,z),'saved inside the rail must be able to walk back to parking')
  assert.ok(g.can(club,x,z))
  assert.ok(!g.can(outside,x,z),'cannot approach from the road through a solid rail')
 }
}
for(const hz of [30,60,120]){
 const g=new Access(),c=Object.assign(createCareer(),reader,{name:'Alex Rowan'})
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
 c.x=-58;step(2)
 c.clubCard=card;c.x=reader.x;step(8)
 assert.ok(g.welcome&&g.open===1&&g.can(c,-64.2,-54),'guard keeps the gate open for a recognized pedestrian')
 g.welcome=false;c.x=-50;step(7)
 assert.ok(g.carBlocked(-64,-54,2.5,1))
 c.driving=true;c.x=-56;step(1)
 assert.ok(g.welcome&&!g.carBlocked(-64,-54,2.5,1),'approaching driver')
 c.x=-66;step(7)
 assert.equal(g.open,1,'rear of the car is still in the gate')
 c.x=-73;step(2)
 assert.equal(g.open,0)
 c.driving=false;c.x=-74;c.z=-57;step(1)
 assert.ok(!g.blocks(-74,-59),'automatic lobby')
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

const sand=new SandBed(160)
for(const board of walkway){
 const {x,z,top,dx,dz}=board
 for(const a of [-.928,0,.928])for(const b of [-.147,0,.147]){
  const y=slatHeight(x+a,z+b)
  assert.ok(Math.abs(y-(top+dx*a+dz*b))<1e-6)
  assert.ok(Math.abs(y-sand.height(x+a,z+b))<1e-6)
  assert.ok(y>sandHeight(x+a,z+b),'Slat sits above the sand')
 }
}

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

const times=[]
for(const hz of [30,60,120]){
 const c=Object.assign(createCareer(),{place:'street',riding:true})
 const ride=new CycleTrial()
 const pedal=(from,to,duration)=>{
  const n=duration*hz
  for(let i=1;i<=n;i++){
   const {x,z}=c
   c.x=from.x+(to.x-from.x)*i/n
   c.z=from.z+(to.z-from.z)*i/n
   ride.step(c,1/hz,x,z)
  }
 }
 const run=duration=>{
  Object.assign(c,{x:-24,z:13.3})
  ride.toggle(c)
  pedal({...c},course[0],1)
  for(let i=1;i<course.length;i++)pedal(course[i-1],course[i],duration)
  assert.ok(!ride.active)
 }
 ride.toggle(c)
 const last=course.at(-1)
 c.x=last.x;c.z=last.z
 ride.step(c,1,c.x,c.z)
 assert.equal(ride.next,0)
 assert.equal(ride.elapsed,0)
 ride.toggle(c)
 assert.ok(!ride.active)
 run(3)
 const old=c.cycleBest
 assert.equal(c.xp,20)
 assert.equal(c.mood,81)
 run(2)
 assert.ok(c.cycleBest<old)
 assert.equal(c.xp,20)
 assert.equal(c.cycleSplits.length,course.length-1)
 assert.equal(c.cycleSplits.at(-1),c.cycleBest)
 times.push(c.cycleBest)
 c.date+=1440
 run(4)
 assert.equal(c.xp,40)
 assert.equal(c.cycleBest,times.at(-1))
 ride.toggle(c)
 c.date=c.next
 ride.step(c,1,c.x,c.z)
 assert.ok(!ride.active)
 ride.toggle(c)
 assert.ok(!ride.active)
}
assert.deepEqual(times,[times[0],times[0],times[0]])
console.log('Cycling splits, timing at 30/60/120 Hz, cancellation and daily rewards passed')
