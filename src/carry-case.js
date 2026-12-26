import {V,T,group,sin,cos,ease} from './engine.js'
import {clamp} from './data.js'
import {carrier} from './sun-bottle.js'
import {gripAt,palmAxes} from './handcraft.js'
import {Pendant} from './pendulum.js'
import {freeHand} from './carried-lamp.js'

export const caseReady=w=>w.c.farm?.case&&freeHand(w)&&!w.c.mavi?.carry
export function caseGrip(w){
 const rig=group(),crate=carrier(rig,true),swing=new Pendant()
 crate.root.position.y=-.285
 const target=V(),world=V(),forward=V(),palm=V(),hand=new T.Quaternion(),down=V(0,-1,0)
 const {player:o}=w
 const vertical=V(),inverse=new T.Quaternion()
 let view=0,travel=0,age=0
 return (visible,dt,speed)=>{
  rig.visible=!!visible
  if(!visible){swing.reset();age=view=0;return}
  const item=w.c.farm.case
  const pace=clamp(speed*.387,0,1)
  travel+=dt*(4+Math.min(6,speed)*1.37)
  view=ease(view,+!!w.pov,9,dt)
  age+=dt
  target.set(-.415+.18*view-.047*pace,.934+.067*pace+.023*sin(2*travel)*pace+.009*sin(age*1.74)+view*(.48-.278*clamp(w.pitch,-.3,.4)),.133+.421*view+.082*sin(travel)*pace*(1-view*.81))
  palmAxes(hand,forward.set(.052,-.84+.91*view,1).normalize(),palm.set(.07,-1,-.174))
  if(o.bones){
   gripAt(o,-1,target,hand,.938)
   o.bones.RHand.localToWorld(world.set(.073,.042,-.006))
  }else o.root.localToWorld(world.copy(target))
  swing.step(world.x,world.z,dt,.249)
  rig.position.copy(world)
  rig.quaternion.setFromUnitVectors(down,target.set(.677*swing.x,-1,.677*swing.z).normalize())
  rig.rotateY(o.root.rotation.y)
  // Gravity in the swinging crate's frame, before each bottle's yaw.
  vertical.set(0,1,0).applyQuaternion(inverse.copy(rig.quaternion).invert())
  crate.show(item,3,vertical,.029*pace*sin(travel*2))
 }
}
