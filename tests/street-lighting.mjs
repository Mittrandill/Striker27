import assert from 'node:assert/strict'
import * as T from 'three'
import {facadeLight,reflectingWall} from '../src/facade-light.js'
import {streetContacts} from '../src/street-contacts.js'
import {kerbCourse} from '../src/kerbstones.js'

for(const quality of [1,2]){
 const scene=new T.Scene()
 reflectingWall(scene,-5,0,4,9,4.2,'#ef9852')
 reflectingWall(scene,5,0,4,9,4.2,'#5988da')
 const light=facadeLight(scene.userData.facades,quality)
 const shader={fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}}
 light.apply(shader)
 const {facadeField,facadeExtent,sunAxis,wallSun,wallSky}=shader.uniforms
 const {width,height,data}=facadeField.value.image
 const origin=facadeExtent.value
 const field=(x,z,slice=0)=>{
  const u=Math.floor((x-origin.x)*origin.z*width)
  const v=Math.floor((z-origin.y)*origin.w*height)
  const i=(u+(v+height*slice)*width)*4
  return data.subarray(i,i+4)
 }
 const red=field(-2,0),blue=field(2,0)
 assert.ok(red[0]>red[2]&&blue[0]<blue[2])
 assert.ok(field(-2,0,1)[0]>field(-2,0,1)[1])
 assert.ok(field(2,0,1)[1]>field(2,0,1)[0])
 assert.ok(field(-5,6,1)[2]>0&&field(-5,-6,1)[3]>0)
 assert.ok(field(-2,0)[3]>field(-4,0)[3])
 assert.ok(field(0,0,1)[0]>0&&field(0,0,1)[1]>0)
 assert.deepEqual(Array.from(field(0,-19,1)),[0,0,0,0])
 const rig={sun:new T.DirectionalLight(0xffeecc,4.2),hemi:new T.HemisphereLight(0x9ae1ff,0,1.4)}
 const path={sun:new T.Vector3(1,.45,0).normalize()}
 light.update(1,rig,path)
 const morning=wallSun.value.r
 assert.ok(morning>0&&sunAxis.value.x>0&&wallSky.value.b>0)
 path.sun.x*=-1
 rig.sun.intensity*=.1
 light.update(.6,rig,path)
 assert.ok(wallSun.value.r<morning*.12&&sunAxis.value.x<0)
 light.update(0,rig,path)
 assert.equal(wallSun.value.getHex(),0)
 assert.equal(wallSky.value.getHex(),0)
 let disposed=false
 facadeField.value.addEventListener('dispose',()=>disposed=true)
 light.dispose()
 assert.ok(disposed)
}

{
 const scene=new T.Scene(),source=new T.MeshStandardMaterial({color:'#fff4ee'})
 const block=kerbCourse(scene,source)
 block.stone({x:0,z:0},{x:0,z:0},.056)
 assert.equal(block.build(),undefined)
 block.stone({x:0,z:0},{x:1.1,z:.6},.0115)
 const row=block.build()
 assert.equal(scene.children.length,1)
 assert.ok(!source.vertexColors&&row.material.vertexColors&&row.receiveShadow&&row.castShadow)
 const {index,attributes:{position,normal,uv}}=row.geometry
 assert.equal(position.count,uv.count)
 row.geometry.computeBoundingBox()
 assert.ok(Math.abs(row.geometry.boundingBox.max.y-.0115)<1e-6)
 const at=(attr,i)=>new T.Vector3().fromBufferAttribute(attr,i)
 for(let i=0;i<index.count;i+=3){
  const [a,b,c]=index.array.subarray(i,i+3)
  const face=at(position,b).sub(at(position,a)).cross(at(position,c).sub(at(position,a))).normalize()
  const expected=at(normal,a).add(at(normal,b)).add(at(normal,c)).normalize()
  assert.ok(face.dot(expected)>.39,'kerb triangle and shading normal disagree')
 }
}

{
 const scene=new T.Scene(),contacts=streetContacts(scene)
 const mesh=scene.children[0],g=mesh.geometry,{placement,falloff}=g.attributes
 const root=new T.Group(),shade=new T.Object3D()
 const bones={LFoot:new T.Bone(),LToe0:new T.Bone(),RFoot:new T.Bone(),RToe0:new T.Bone()}
 scene.add(root)
 root.add(shade,...Object.values(bones))
 for(const [side,x] of [['L',.11],['R',-.11]]){
  bones[side+'Foot'].position.set(x,.103,0)
  bones[side+'Toe0'].position.set(x,.007,.145)
 }
 shade.position.y=.01
 const player={root,shade,bones},world={player,walkers:[]}
 const tick=()=>{
  scene.updateMatrixWorld(true)
  contacts.update(world,new T.Vector3(0,1.7,3))
  return g.instanceCount
 }
 assert.equal(tick(),3)
 assert.ok(!shade.layers.isEnabled(0))
 assert.ok(placement.getX(1)>0&&placement.getX(2)<0)
 const heel=falloff.getY(1),toe=falloff.getZ(1)
 bones.LFoot.position.y=.224
 tick()
 assert.ok(falloff.getY(1)<heel*.5&&falloff.getZ(1)===toe)
 bones.LToe0.position.y=.39
 bones.LFoot.position.y=.48
 assert.equal(tick(),2)
 root.position.y=.75
 shade.position.y=-.74
 assert.equal(tick(),1)
 assert.ok(Math.abs(placement.getY(0)-.01)<1e-5)
 shade.visible=false
 assert.equal(tick(),0)
 shade.visible=true
 root.position.z=23
 assert.equal(tick(),0)
 assert.ok(shade.layers.isEnabled(0))
 root.visible=false
 const car=new T.Group(),local=new T.Group()
 scene.add(car);car.add(local)
 const wheels=[]
 for(const x of [-1.4,1.4])for(const z of [-.79,.79]){
  const mount=new T.Group(),wheel=new T.Group()
  mount.position.set(x,.35,z);wheel.userData.radius=.35
  mount.add(wheel);local.add(mount);wheels.push(wheel)
 }
 Object.assign(car.userData,{length:4.32,width:1.83,local,wheels})
 contacts.cars.push(car)
 assert.equal(tick(),5)
 wheels[0].rotation.z=1.33
 wheels[0].parent.rotation.y=.33
 car.position.set(2,4.62,-13)
 car.rotation.y=Math.PI*.5
 tick()
 assert.ok(Math.abs(placement.getX(1)-(2-.79))<1e-5)
 assert.ok(Math.abs(placement.getY(1)-4.623)<1e-5)
 assert.ok(Math.abs(placement.getW(1)-Math.cos(.33+Math.PI*.5))<1e-5)
 local.visible=false
 assert.equal(tick(),1)
 car.visible=false
 assert.equal(tick(),0)
 assert.ok(!mesh.visible)
}
console.log('Street light · directional facade response, kerb geometry and ground contact passed')
