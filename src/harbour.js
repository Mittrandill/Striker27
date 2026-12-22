import {T,quality,scene,group,box,cyl,beam,ell,blob,glow,floor,flat,tex,batch,label,PI,sin,cos,random} from './engine.js'

import {registerWater} from './reflections.js'

import {waterMaterial,waveGrid} from './water-material.js'
import {waveHeight,poolLevel,seaLevel} from './waves.js'

export function surface(home=false,pool=null){
 const material=waterMaterial(!!pool,quality)
 const o=pool?floor(pool.parent,5.6,3.35,pool.x,poolLevel,pool.z,material):floor(scene,540,190,0,home?-3.1:seaLevel,home?-100:120.65,material)
 o.geometry=waveGrid(!!pool,quality)
 if(!pool)o.renderOrder=-1
 registerWater(scene,o,o.position.y,!!pool,pool?.bank)
 return o
}
function ferry(){
 const q=group(),ivory='#f6f0dc',blue='#122738',ochre='#d6813d'
 box(q,19.4,1.6,5.05,0,.3,0,blue,.69)
 box(q,19.28,.3,5.03,0,.7,0,'#c94e2d',.12)
 box(q,19.52,.16,5.29,0,1.07,0,ivory,.05)
 for(let k=0;k<2;k++){
  const y=1.85+k*1.52
  box(q,15-k*3,1.54,4.3-k*.5,0,y,0,ivory,.13)
  box(q,17.04-k*2,.18,5.05-k*.4,0,y+.76,0,ivory,.07)
  for(const s of [-1,1]){
   for(let j=-6+k;j<=6-k;j++)box(q,.84,.67,.06,j*1.05,y+.11,s*(2.15-k*.25),blue)
   for(let i=-7+k;i<=7-k;i++)cyl(q,.031,.031,.64,i*1.04,y-.36,s*(2.51-k*.18),ivory)
   box(q,15.5-2*k,.038,.038,0,y-.03,s*(2.52-k*.18),ivory)
  }
 }
 box(q,3.1,1.32,3.89,-3.64,4.75,0,ivory,.1)
 box(q,3.21,.56,3.98,-3.64,4.84,0,blue,.063)
 box(q,3.57,.13,4.53,-3.64,5.41,0,ivory)
 cyl(q,.56,.73,2.72,1.74,5.4,0,ochre);cyl(q,.58,.58,.58,1.74,6.55,0,blue)
 for(const s of [-1,1]){
  cyl(q,.043,.078,4.84,s*5.65,5.68,0,ivory)
  beam(q,[s*5.65,7.71,0],[s*7.46,2.81,0],.024,blue)
  box(q,1.78,.79,.044,s*5.65+.86,7.6,0,'#cc2026')
  glow(q,-3.58,5.07,s*2.06,2.81,1.86,'#ffda9c',.45)
  for(let i=-3;i<=3;i++)ell(q,.36,.36,.14,i*2.26,.98,s*2.58,blue,8)
 }
 label(q,'K I Y I     2 7',3.4,.49,0,1.41,-2.17,null,blue,PI)
 batch(q)
 return q
}
export class Harbour{
 constructor(){
  this.water=surface()
  this.ferry=ferry()
  this.ferry.traverse(o=>o.layers.enable(2))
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
 update(clock,day,v,age){
  this.water.material.uniforms.uClock.value=age
  this.water.material.uniforms.uWind.value=v.wind
  this.water.material.uniforms.uDusk.value=v.dusk
  this.water.material.uniforms.uCloud.value=v.cloud
  this.water.material.uniforms.uLight.value=day
  const x=120-((clock*1.98+121)%240)
  this.water.material.uniforms.boat.value=x
  this.ferry.position.set(x,-.41+waveHeight(false,x,62,age,v.wind)*.64,62)
  this.ferry.rotation.x=.016*cos(clock*1.8)
  this.birds.forEach(({q,wings},i)=>{
   const t=clock*.116+i*2.5
   q.position.set(47*cos(t)+random(i)*18,6+random(i+3)*8+sin(t*3)*1.3,39+18*sin(t))
   q.rotation.y=-t
   wings[0].rotation.z=-.44*cos(6*t+clock*5+i)
   wings[1].rotation.z=-wings[0].rotation.z
  })
 }
}
