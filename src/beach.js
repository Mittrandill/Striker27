import {beachNotice} from './beach-mesh.js'
import {beachRevetment} from './tide-rock.js'
import {beachEntrance} from './beach-entrance.js'
import {shadePair} from './beach-chairs.js'
import {shades} from './beach-layout.js'
import {random,group,box,ell,batch,finish} from './engine.js'
import {sandHeight,shore} from './waves.js'
import {sandGarden,shells} from './strand-details.js'
import {sandSurface} from './sand-surface.js'
import {swimSign} from './swim-markers.js'

export function beach(world){
 const p=group(world.static)
 sandSurface(world,p)
 swimSign(world,p)
 for(const s of [-1,1]){
  const x=-42.5+s*15
  box(p,.38,1.83,12,x,-.895,21.5,finish('quay','#e2c69f',.34,3.518))
  beachRevetment(p,x,s)
  world.wall(x,28.27,.8,6.4,false)
 }
 for(const [i,shade] of shades.entries())shadePair(world,p,shade,i)
 sandGarden(p)
 shells(p)
 beachEntrance(world,p)
 world.updateBeachBoard=beachNotice(world)
 // The last high tide leaves small groups of half-buried stone and shell.
 const minerals=['#a48462','#726057','#d6b38e','#ffefcd','#bd9871','#987c69']
 for(let j=0;j<53;j++){
  const centre=-56+random(j+8)*27,depth=1.68+random(j+147)**2*2.5
  const count=1+Math.floor(random(j+63)**2*7)
  for(let i=0;i<count;i++){
   const k=j*13+i+181,x=centre+.74*(random(k)-.5)
   const z=shore(x)-depth+.34*(random(k+230)-.5)
   const r=.009+.044*random(k+711)**3
   const stone=ell(p,r,r*.32,r*(.48+.42*random(k+853)),x,sandHeight(x,z)+r*.086,z,
    minerals[Math.floor(random(k+1251)*minerals.length)],5)
   stone.rotation.set(.31*(random(k+1529)-.5),k,.33*(random(k+890)-.5))
  }
 }
 batch(p)
}
