import {quality,scene,group,beam,floor,batch,sin,cos,random,cam} from './engine.js'
import {registerWater} from './reflections.js'
import {waterMaterial,waveGrid,seaSampler,nightWater} from './water-material.js'
import {poolLevel,seaLevel,shore,onBeach} from './waves.js'
import {waterfront} from './audio.js'
import {course,serviceTime} from './voyage.js'
import {crew} from './passengers.js'
import {packetBoat} from './packet-boat.js'

export function surface(home=false,pool=null){
 const material=waterMaterial(!!pool,quality)
 const o=pool?floor(pool.parent,5.6,3.35,pool.x,poolLevel,pool.z,material):floor(scene,540,190,0,home?-3.1:seaLevel,home?-100:120.65,material)
 o.geometry=waveGrid(!!pool,quality)
 if(!pool)o.renderOrder=-1
 registerWater(scene,o,o.position.y,!!pool,pool?.bank)
 return o
}
export class Harbour{
 constructor(){
  this.water=surface()
  this.surface=seaSampler(this.water)
  this.lights=nightWater(this.water.material,quality)
  this.ferry=packetBoat()
  this.crew=crew(this.ferry)
  this.birds=[]
  for(let i=0;i<12;i++){
    const q=group()
    const wings=[-1,1].map(s=>{
     const arm=group(q)
     beam(arm,[0,0,0],[.34*s,.14,0],.039,'#eeece0',5)
     beam(arm,[.34*s,.14,0],[.64*s,.02,-.094],.028,'#8b949a',5)
     batch(arm);return arm
    })
    this.birds.push({q,wings})
  }
 }
 update(clock,day,v,{age,current},c,dt){
  this.water.material.uniforms.uClock.value=age
  this.water.material.uniforms.uWind.value=v.wind
  this.water.material.uniforms.uDusk.value=v.dusk
  this.water.material.uniforms.uCloud.value=v.cloud
  this.water.material.uniforms.uLight.value=day
  const route=this.ride
  const elapsed=route?.elapsed??serviceTime(c,current)
  const {x,z,yaw,speed}=route?.here||course(elapsed)
  const co=cos(yaw),si=sin(yaw),u=this.water.material.uniforms
  u.boat.value.set(x,z,co,-si)
  u.throttle.value=Math.min(1,speed*.34)
  for(let i=0;i<6;i++){
   const point=u.wash.value[i]
   const p=course(elapsed-i*1.09)
   point.set(p.x+8.77*cos(p.yaw),p.z-8.77*sin(p.yaw))
  }
  const height=(a,b)=>this.surface(x+co*a+si*b,z-si*a+co*b,age,v.wind)
  const bow=height(-7,0),stern=height(7,0),starboard=height(0,-2.14),port=height(0,2.14)
  const average=(bow+stern+starboard+port)*.25
  this.ferry.position.set(x,average+.061,z)
  this.ferry.rotation.set((starboard-port)*.115+.006*cos(age*1.12),yaw,(stern-bow)*.048,'YXZ')
  const range2=this.ferry.position.distanceToSquared(cam.position)
  this.ferry.details(age,v.wind,day,!!route||range2<4900)
  this.crew.update(c,route,range2,age,dt)
  const coast=onBeach(c.x,c.z)?shore(c.x):25.72
  const k=this.kayak
  this.lights.update(dt,c,v,k)
  const gap=route||k?0:Math.max(0,coast-c.z)
  const crest=route?average:k?this.surface(k.x,k.z,age,v.wind):gap<15?this.surface(c.x,Math.max(coast,c.z),age,v.wind):seaLevel
  if(k){
   const dx=sin(k.yaw),dz=-cos(k.yaw)
   u.skiff.value.set(k.x,k.z,dx,dz)
   u.stroke.value=(dx*k.vx+dz*k.vz)*.303
  }else u.skiff.value.x=400
  waterfront(c.driving?gap+11:gap,v.wind,route?speed:0,crest-seaLevel)
  this.birds.forEach(({q,wings},i)=>{
   const t=clock*.116+i*2.5
   q.position.set(47*cos(t)+random(i)*18,6+random(i+3)*8+sin(t*3)*1.3,39+18*sin(t))
   q.rotation.y=-t
   wings[0].rotation.z=-.44*cos(6*t+clock*5+i)
   wings[1].rotation.z=-wings[0].rotation.z
  })
 }
}
