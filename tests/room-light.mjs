import assert from 'node:assert/strict'
import * as T from 'three'
import {roomEnvelope,roomLights,domesticSources} from '../src/room-light.js'
import {lightNewPart} from '../src/street-lights.js'
import {gymGlass,mirrorView} from '../src/gym-glass.js'
import {rainWindow,reflectedView} from '../src/rain-window.js'
import {starterKit,studio} from '../src/starter-layout.js'
import {furniture} from '../src/data.js'

function approx(actual,expected){assert.ok(Math.abs(actual-expected)<1e-8,actual+' vs '+expected)}
const renderer={getContext:()=>({MAX_3D_TEXTURE_SIZE:1,getParameter:()=>256})}

// The mirror uses the real window as its sensor. In every off-axis
// view, reflecting a ray back through any point on the aperture must
// give the same UV, even for someone next to the sill.
for(const [z,half,bottom,top] of [[-studio.z,1,.874,2.409],[-5,3.565,.112,3.367]]){
 const mirror=new T.PerspectiveCamera()
 const eye=new T.Vector3()
 assert.equal(reflectedView(mirror,eye.set(0,1.5,z),z,half,bottom,top),false)
 for(const x of [-1,.1,2.41])for(const distance of [.047,.318,1.12,6.041]){
  eye.set(x,1.719,z+distance)
  assert.ok(reflectedView(mirror,eye,z,half,bottom,top))
  for(const u of [0,.5,.93,1])for(const v of [0,.14,.6,1]){
   const p=new T.Vector3((2*u-1)*half,bottom+(top-bottom)*v,z)
   const ray=p.clone().sub(mirror.position)
   p.addScaledVector(ray,2.63/ray.z).project(mirror)
   approx(p.x,1-2*u)
   approx(p.y,2*v-1)
   assert.ok(p.z> -1&&p.z<1)
  }
 }
}

// The gym mirror is on a side wall. It must give identical pixel
// coordinates at eye and bar height for front and oblique views.
for(const x of [-20.293,-18.6,-14.1,-8])for(const z of [-33.3,-35.1,-37.681]){
 const eye=new T.Vector3(x,1.663,z)
 const mirror=new T.PerspectiveCamera()
 assert.ok(mirrorView(mirror,eye))
 for(const u of [.0,.261,.5,.792,1])for(const v of [0,.361,1]){
  const point=new T.Vector3(-20.672,.917+1.964*v,-35.647-(2*u-1)*1.973)
  const ray=point.clone().sub(mirror.position)
  point.addScaledVector(ray,2.77/ray.x).project(mirror)
  approx(point.x,1-2*u);approx(point.y,2*v-1)
  assert.ok(point.z> -1&&point.z<1)
 }
}
{
 const layer=new T.Group(),scene=new T.Scene(),root=new T.Group()
 root.visible=false
 const grasp={inside:true,view(v){this.inside=v}}
 const actor=new T.Object3D()
 const display=gymGlass(scene,{player:{root},grasp,walkers:[{q:{root:actor},x:-14,z:-35}]},layer)
 const plane=scene.children.at(-1),cam=new T.PerspectiveCamera(55,1.62,.02,53)
 cam.position.set(-18,1.67,-35.551);cam.lookAt(-21,1.5,-35.78)
 const shadowMap={autoUpdate:true,needsUpdate:true},view={}
 let target=view
 const renderer={
  shadowMap,extensions:{has:()=>false},getRenderTarget:()=>target,setRenderTarget:b=>target=b,
  render(level,camera){
   assert.equal(level,scene)
   assert.ok(root.visible&&!grasp.inside)
   assert.equal(camera.layers.test(plane.layers),false)
   for(const o of [actor,layer,root])assert.ok(camera.layers.test(o.layers))
   throw Error('suspended')
  }
 }
 assert.throws(()=>display.draw(renderer,cam,1,1,0),/suspended/)
 assert.equal(target,view)
 assert.ok(!root.visible&&grasp.inside)
 assert.deepEqual(shadowMap,{autoUpdate:true,needsUpdate:true})
 display.dispose()
}

// A failed offscreen render must restore the model, both cameras and
// all render state, including a pending shadow refresh.
{
 const scene=new T.Scene(),root=new T.Group()
 root.visible=false
 const grasp={inside:true,view(v){this.inside=v}}
 const world={c:{starter:true,lamps:true},grasp,player:{root}}
 const window=rainWindow(scene,world)
 const glass=scene.children.at(-1),cam=new T.PerspectiveCamera(57,1.8,.1,25)
 const last={},shadowMap={autoUpdate:true,needsUpdate:true}
 let target=last
 const testRenderer={
  shadowMap,extensions:{has:()=>false},getRenderTarget:()=>target,setRenderTarget:o=>target=o,
  render(){
   assert.ok(root.visible&&!grasp.inside&&!glass.visible)
   assert.notEqual(last,target)
   throw Error('suspended')
  }
 }
 assert.throws(()=>window.draw(testRenderer,cam,1,1,50),/suspended/)
 assert.equal(target,last)
 assert.ok(!root.visible&&grasp.inside&&glass.visible)
 assert.deepEqual(shadowMap,{autoUpdate:true,needsUpdate:true})
 window.dispose()
}

for(const turn of [0,1,2,3]){
 const fixture=['kitchen',1,-2,turn,0]
 const s=new T.Scene()
 domesticSources(s,[fixture])
 const point=s.userData.fixtures[0],angle=turn*Math.PI*.5
 approx(point.angle,angle)
 approx(point.x,1-.062*Math.sin(angle))
 approx(point.z,-2-.062*Math.cos(angle))
}
for(const starter of [true,false])for(const q of [0,1,2])for(const lamps of [false,true])for(const editing of [false,true]){
 const scene=new T.Scene(),home=structuredClone(starter?starterKit:furniture)
 const world={editing,c:{starter,lamps,home}}
 const lights=roomLights(scene,renderer,q,world)
 const {room}=roomEnvelope(starter,lamps)
 const spot=scene.children.filter(o=>o.isSpotLight)
 const points=scene.children.filter(o=>o.isPointLight)
 assert.equal(spot.length,!editing&&lamps?2:0)
 assert.equal(points.length,lamps?2:0)
 approx(room.uniforms.roomSize.value.z,starter?studio.z:5)
 for(const source of spot)assert.equal(source.castShadow,!!q)
 if(lamps){
  lights.move(.914,1.309)
  approx(world.bulb.position.x,.914);approx(world.bulb.position.z,1.309)
  if(!editing){
   approx(spot[1].target.position.x,.914)
   approx(spot[1].position.z,1.309)
   approx(spot[0].position.x,starter?-.74:home.find(a=>a[0]==='island')[1])
  }
 }
 const guest=new T.Group(),obj=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial())
 guest.add(obj);scene.add(guest)
 lightNewPart(obj);lightNewPart(guest)
 const program={uniforms:{},fragmentShader:'#include <opaque_fragment>'}
 obj.material.onBeforeCompile(program)
 assert.equal(program.fragmentShader.split('uniform vec4 roomWeather;').length,2)
 const {streetFlux,roomWeather,streetLevel}=program.uniforms
 lights.update({daylight:.981,cloud:.014,dusk:.1})
 approx(roomWeather.value.x,.981)
 assert.equal(roomWeather.value.w,+lamps)
 assert.equal(streetLevel.value,0)
 lights.update({daylight:.0,cloud:.14,dusk:.03})
 assert.equal(streetLevel.value,1)
 assert.ok(streetFlux.value.image.data.length<5e6)
 scene.userData.evening.dispose()
}
console.log('Room lights, furniture transforms and window reflections passed')
