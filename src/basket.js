import {T,V,mesh,group,box,ell,mat,beam,cyl,batch,tau,cos,sin,finish,glow} from './engine.js'
import {smooth} from './data.js'
import {palmAxes,gripAt} from './handcraft.js'
import {glass} from './blue-hour.js'
import {cord} from './cedar.js'

const at=V(),position=V(),along=V(),down=V()
const q=new T.Quaternion(),rest=new T.Quaternion()
const dip=V(0,-1,0)
function reach(rig,side,x,y,z,weight,hold){
 const shaft=rig.shaft,person=rig.person
 along.set(.331*side,-.69,1).normalize()
 palmAxes(q,along,dip)
 palmAxes(rest,along.set(0,0,1),down.set(0,-1,0)).premultiply(shaft.quaternion)
 rest.slerp(q,weight)
 at.set(.314*side,0,0).applyQuaternion(shaft.quaternion).add(shaft.position)
 at.lerp(position.set(x,y,z),weight).sub(rig.offset)
 gripAt(person,side,at,rest,1-weight*(1-hold))
}

// A weighted fishing creel. Its bail is the point the leading hand follows.
// The other hand closes on the glass only once the lip clears the gunwale.
export function creel(hull){
 const p=group(hull)
 const cane=finish('timber','#ad7641'),trim=mat('#344044',.37,.51)
 const meshwork=group(p)
 for(let j=0;j<16;j++){
  const a=j*tau/16,s=sin(a),c=cos(a)
  beam(meshwork,[.117*s,-.251,.117*c],[.161*s,-.084,.161*c],.006,cane,6)
  beam(meshwork,[.117*s,-.251,.117*c],[.161*sin(a+.784),-.084,.161*cos(a+.784)],.0034,cane,5)
 }
 for(let j=0;j<7;j++){
  const r=.118+j*.0072
  mesh(meshwork,new T.TorusGeometry(r,j===6?.011:.005,6,24),j%3?cane:trim,0,-.247+j*.027,0).rotation.x=Math.PI/2
 }
 cyl(meshwork,.121,.115,.024,0,-.247,0,trim,18)
 for(const s of [-1,1])cord(meshwork,[[.023*s,0,.012],[.116*s,-.013,0],[.16*s,-.084,0]],.006,trim,12)
 box(meshwork,.117,.02,.023,0,0,.01,cane,.007)
 for(let j=0;j<9;j++)ell(meshwork,.048,.028,.032,.08*sin(j*2.64),-.208+.046*j/9,.066*cos(j*2.64),j%3?'#4d6160':'#bcaa82',7)
 batch(meshwork)
 const piece=group(hull)
 const shard=mesh(piece,new T.IcosahedronGeometry(.057,1),mat('#ffffff',.264,.15).clone(),0,0,0)
 shard.scale.set(1,.76,.482)
 shard.material.flatShading=false
 shard.geometry.computeVertexNormals()
 const gleam=glow(piece,0,.015,.016,.276,.27,'#c7faff',.51)
 gleam.material=gleam.material.clone()
 p.visible=piece.visible=false
 const drops=Array.from({length:13},()=>ell(p,.004,.018,.004,0,-.29,0,mat('#9cc2c9',.147),5))
 return {p,piece,show(rig,haul){
  p.visible=piece.visible=!!haul&&haul.time>.83
  if(!haul||!rig.person.bones)return
  const {time:t,side:s}=haul
  const lift=smooth(t,.96,1.758),inside=smooth(t,1.308,2.019),lower=smooth(t,2.831,3.445)
  const hold=smooth(t,.36,.964)*(1-smooth(t,3.383,3.926))
  const grip=smooth(t,.861,.991)*(1-smooth(t,3.159,3.472))
  const x=s*(.57-.238*inside+.246*lower),y=.322+.408*lift-.417*lower,z=.055+.214*inside-.21*lower
  p.position.set(x,y,z)
  p.rotation.z=s*.085*sin(9*t)*(1-inside)
  reach(rig,s,x,y,z,hold,.21+.78*grip)
  // The bail is hung from the actual grip even at maximum extension.
  const carrier=rig.person.bones[(s===1?'L':'R')+'Hand']
  const gripPoint=hull.worldToLocal(carrier.localToWorld(at.set(.073,.042,.006*s)))
  p.position.lerp(gripPoint,hold)
  const catchGlass=smooth(t,1.518,2.011)
  const take=smooth(t,2.068,2.494),stow=smooth(t,2.866,3.498)
  const x1=s*(.233-.364*take+.17*stow),y1=.63+.154*take-.348*stow,z1=.28-.014*take+.118*stow
  piece.position.copy(p.position).add(at.set(-s*.061,-.117,0))
  piece.position.lerp(at.set(x1,y1,z1),catchGlass)
  piece.visible=t>1.17&&t<3.417
  piece.rotation.set(.18+.381*sin(3*t),-.593*s+.812*sin(5*t),-.52)
  const ink=glass[haul.color].hex
  shard.material.color.set(ink)
  shard.material.emissive?.set(ink).multiplyScalar(.263)
  gleam.material.color.set(ink)
  gleam.material.opacity=.196+.227*take
  const easeOff=smooth(t,.224,.724)*(1-smooth(t,3.542,3.943))
  reach(rig,-s,x1*catchGlass-s*.181*(1-catchGlass),.49+(y1-.49)*catchGlass,
   .162+(z1-.162)*catchGlass,easeOff,.23+.46*smooth(t,1.97,2.096))
  if(t>1.981){
   const pinch=rig.person.bones[(s===1?'R':'L')+'Hand']
   const held=hull.worldToLocal(pinch.localToWorld(at.set(.073,.042,-.006*s)))
   piece.position.lerp(held,smooth(t,1.981,2.17))
  }
  for(let j=0;j<drops.length;j++){
   const v=(t*3.801+j*.327)%1
   const d=drops[j]
   d.visible=t>1.026&&t<2.302&&v>.1&&p.position.y>.269+.47*v*v
   d.position.set(.123*sin(j*4.32),-.245-.46*v*v,.121*cos(j*4.32))
  }
 }}
}
