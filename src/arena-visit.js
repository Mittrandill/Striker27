import {T,PI,group,scene,box,batch,floor,poster,flat,canvasMat,random} from './engine.js'
import {clubs,time} from './data.js'
import {canopy} from './arena-roof.js'
import {goal} from './stadium.js'
import {playingSurface} from './playing-surface.js'
import {terrace} from './pitch.js'
import {tiers} from './arena.js'
import {perimeter} from './arena-fittings.js'
import {flagCloth,cornerFlag} from './goal-kit.js'
import {clubEmblem} from './club-emblems.js'
import {centreZ} from './ground-plan.js'
import {homeFixture,gatesOpen} from './match-day.js'
import {opponent,away} from './fixtures.js'

function screens(c,visitor){
 const fixture=visitor?{foe:c.club,club:opponent(c),at:c.next}:homeFixture(c)
 const host=clubs[fixture?.club??c.club]
 return canvasMat(1280,360,(g,w,h)=>{
  g.fillStyle='#101f30';g.fillRect(0,0,w,h)
  g.textAlign='center'
  g.fillStyle='#a7d6e6';g.font='bold 48px Arial'
  g.fillText(fixture?'MAÇ GÜNÜ':'SEZON SONU',640,86)
  g.fillStyle='white';g.font='bold 82px Arial'
  g.fillText(fixture?host[1]+'   •   '+clubs[fixture.foe][1]:host[0],640,206,688)
  g.fillStyle='#ddfa8d';g.font='bold 63px Arial'
  g.fillText(fixture?time(fixture.at):'AZURE ARENA',640,301)
  clubEmblem(g,host,150,180,235)
  clubEmblem(g,clubs[fixture?.foe??c.club],1130,180,235)
 })
}

// Order adjacent groups of three only once. Changing the instance count
// reveals another group without moving seated people or running a per-pixel
// mask. The full match keeps the usual terrace order and close-up meshes.
function admit(blocks){
 return (data,g,seed)=>{
  const count=data.seat.length/3,groups=Math.floor(count/3)
  const attributes=Object.values(data)
  for(let i=groups-1;i>0;i--){
   const j=Math.floor(random(i+seed*503)*(i+1))
   if(j===i)continue
   for(const a of attributes)for(let k=0;k<9;k++){
    const u=i*9+k,v=j*9+k,value=a[u]
    a[u]=a[v];a[v]=value
   }
  }
  blocks.push({g,count,offset:random(seed+1423)})
 }
}

function chairs(p,section,d,club){
 const half=section%2?59:39.5
 const shell=new T.BoxGeometry(.48,.516,.165)
 const seats=new T.InstancedMesh(shell,new T.MeshStandardMaterial({roughness:.49}),11000)
 const pose=new T.Matrix4(),main=new T.Color(club[2]),trim=new T.Color(club[3])
 let n=0
 for(let k=0;k<3;k++)for(let j=0;j<11;j++){
  const y=2.45+k*7.15+j*.56,run=3.95+k*7.35+j*.666,z=-d-run
  const tunnel=section===1&&!k&&j<=2
  const count=Math.floor((half+run-.28)/.595)
  for(let i=-count;i<=count;i++){
   const x=i*.595
   if((tunnel&&Math.abs(x)<3.1)||Math.abs(x-Math.round(x/12.5)*12.5)<.82)continue
   seats.setMatrixAt(n,pose.makeTranslation(x,y+.322,z-.174))
   seats.setColorAt(n++,j===4+k||j===5+k?trim:main)
  }
 }
 seats.count=n
 p.add(seats)
}

// The concourse has no Match simulation, officials or timekeeping. Build
// the real roof, pitch, posts and three tiers once for an aerial or a tour.
export function stadiumVisit(c,arriving){
 const visitor=arriving&&away(c),host=clubs[visitor?opponent(c):c.club]
 const p=group(scene,0,0,centreZ),blocks=[],admission=admit(blocks)
 p.rotation.y=PI/2
 const power={value:0},change=canopy(p,{power,roof:{value:0}})
 floor(p,96,140,0,.011,0,playingSurface(null,power))
 const screen=screens(c,visitor),flags=[],fans=[]
 const flag=flagCloth('#e23132','#ffe46a')
 for(const s of [-1,1]){
  goal(p,s*52.5)
  for(const k of [-1,1])cornerFlag(p,s*34,k*52.5,flag)
 }
 batch(p)
 for(let j=0;j<4;j++){
  const q=group(p),d=j%2?39.5:59
  const club=j===0&&(arriving||!away(c))?clubs[visitor?c.club:opponent(c)]:host
  q.rotation.y=j*PI/2
  fans.push(terrace(q,d,j,club,null,admission))
  chairs(q,j,d,host)
  flags.push(tiers(q,d,j,club,screen,visitor))
  const n=j%2?6:4
  for(let i=0;i<n;i++){
   if(j===1&&(i===2||i===3))continue
   const x=(i-(n-1)*.5)*19.56
   perimeter(q,19.56,x,-d)
   poster(q,19.52,.993,x,.539,-d,flat(club[i%2?2:3],.92))
  }
  box(q,j%2?115:76,.14,2.84,0,.025,-d-1.6,'#556573')
  batch(q);q.traverse(o=>{o.castShadow=false})
 }
 const prev=scene.userData.cleanup
 scene.userData.cleanup=()=>{prev?.();for(const a of fans)a.dispose()}
 let occupancy=-1
 const update=(clock,lightness,fill)=>{
  if(occupancy!==fill){
   for(const b of blocks)b.g.instanceCount=Math.floor(b.count*fill+b.offset)
   occupancy=fill
  }
  power.value=(1-lightness)*((arriving||gatesOpen(c))?.986:.413)
  change()
  for(const u of flags)u.value=clock
  for(const a of fans)a.clock.value=clock
 }
 update.root=p
 return update
}
