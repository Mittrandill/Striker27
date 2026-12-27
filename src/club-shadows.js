import * as T from 'three'
import {projectedShades} from './field-shades.js'
import {lightHeight,trainingLamps} from './training-light.js'
import {goal,barrier} from './drill.js'
import {blocks} from './training.js'

const at=(x,y,z)=>new T.Matrix4().makeTranslation(x,y,z).elements
function goalFrames(court,{x,z}){
 const limbs=[]
 const post=goal.half+.06,h=goal.bar+.06
 for(const s of [-1,1]){
  const line=z+52.5*s
  limbs.push({a:at(x-post,h,line),b:at(x+post,h,line),r:.067})
  for(const side of [-1,1]){
   const u=x+side*post
   limbs.push({a:at(u,0,line),b:at(u,h,line),r:.066})
   const corner=x+side*34
   limbs.push({a:at(corner,0,line),b:at(corner,1.51,line),r:.032})
  }
 }
 return {root:court.root,limbs}
}
function dummies(court){
 const limbs=[],z=blocks.freeKick.z+barrier.distance
 for(let j=0;j<4;j++){
  const x=blocks.freeKick.x+(j-1.5)*barrier.half*.5
  limbs.push({a:at(x,.749,z),b:at(x,1.46,z),r:.245})
  limbs.push({a:at(x,1.46,z),b:at(x,1.766,z),r:.122})
  for(const s of [-.167,.167])limbs.push({a:at(x+s,.03,z),b:at(x+s,.882,z),r:.046})
 }
 return {root:court.wall,limbs}
}

// Team practice, private instruction and the free-roaming keeper all
// share a set of actors. Their roots can be reparented during the session.
// Bind joint references when someone joins, never in the animation loop.
export function clubShadows(scene,court,quality,centre){
 const sources=trainingLamps(scene,centre)
 const shade=projectedShades([],quality,.015,sources,lightHeight,20)
 shade.mesh.name='Kulüp sahası · Projektör gölgeleri'
 court.root.add(shade.mesh)
 const fixtures=[goalFrames(court,centre),dummies(court)]
 let last=-1,near=false
 return (camera,power)=>{
  const {x,z}=camera.position
  if(!court.root.visible||x>centre.x+76||Math.abs(z-centre.z)>89){
   shade.mesh.visible=false
   return
  }
  const {squad,world,passing,keeper}=court
  const count=squad.players?.length??passing.actors?.length??0
  const onField=Math.abs(world.player.root.position.x-centre.x)<37&&Math.abs(world.player.root.position.z-centre.z)<56
  if(count!==last||near!==onField){
   const team=squad.players?[squad.coach,...squad.players]:[keeper,...(passing.actors||[])]
   if(onField)team.push(world.player)
   shade.bind(team,fixtures)
   last=count;near=onField
  }
  shade.update(power,scene.userData.daylight.key)
 }
}
