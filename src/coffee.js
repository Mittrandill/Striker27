import {T,mat,mesh,scene,group,cyl,box,batch,label,finish,blob} from './engine.js'
import {liquid} from './liquid.js'
import {hold,held,espresso,itemName} from './belongings.js'
import {onBeach} from './waves.js'
import {coffeeArt} from './coffee-art.js'
import {freeTop,alignCups} from './table-space.js'

export const bins=[[-2.85,-3.83],[-2.94,1.69],[9.84,-95.7],[5.69,21],[-20.16,-120.87]]
export function coffeeCup(parent){
 const q=group(parent)
 const wall=[[0,-71],[43,-71],[57,71],[59,72],[59,77],[55,77],[54,72],[41,-67],[0,-67]]
 mesh(q,new T.LatheGeometry(wall.map(([r,y])=>new T.Vector2(r/1000,y/1000)),32),mat('#fcf4da',.76),0,0,0)
 const {wrapper,foam}=coffeeArt()
 mesh(q,new T.CylinderGeometry(.055,.048,.081,48,1,true),wrapper,0,-.004,0)
 batch(q)
 const {surface,level}=liquid(q,-.066,.073,.04,.053,mat('#552712',.24))
 const crema=mesh(surface,new T.CircleGeometry(1,44).rotateX(-Math.PI/2),foam[0],0,.00037,0,false)
 q.fill=(n,amount=0,sway=0,kind=0)=>{
  const volume=Math.min(.938,Math.max(0,(kind ? .424 : .355)*(n-amount)))
  level(volume,sway)
  const tilt=Math.min(1,Math.abs(q.rotation.x)+Math.abs(q.rotation.z))
  crema.scale.setScalar((.0395+.0129*volume)*(1-.21*tilt))
  crema.material=foam[kind]||foam[0]
  crema.visible=volume>.018&&volume+.38*tilt<1.029
 }
 q.fill(2)
 return q
}
// The liner is recessed. A dropped cup passes through a real opening.
export function litterBin(parent,x,z,park=false){
 const q=group(parent,x,0,z),metal=finish('enamel',park?'#233e41':'#204941')
 const profile=(points,m)=>mesh(q,new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),24),m,0,0,0)
 profile([[.228,.027],[.252,.162],[.268,.798],[.287,.812],[.29,.849],[.276,.871],[.221,.871],[.213,.858]],metal)
 profile([[.213,.858],[.208,.78],[.188,.48],[0,.48]],mat('#10191b',.95))
 const bronze=finish('bronze','#c8a367')
 for(const [y,r] of [[.082,.251],[.769,.274],[.839,.293]])profile([[r-.006,y-.011],[r,y-.009],[r,y+.009]],bronze)
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12
  cyl(q,.008,.008,.264,.254*Math.sin(a),.263,.254*Math.cos(a),metal,6)
 }
 for(const s of [-1,1]){
  box(q,.284,.132,.021,0,.573,s*.266,'#123832',.009)
  label(q,'ATIK',.24,.087,0,.577,s*.281,null,'#ffedcd',s<0?Math.PI:0)
 }
 blob(q,0,.024,0,.95,.95,.74)
 batch(q)
}
export function wasteBins(w){
 w.bins=bins.slice()
 for(const [x,z] of bins){
  litterBin(w.static,x,z)
  w.wall(x,z,.54,.54,false)
 }
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const terrace=[-5,5].flatMap(x=>[2.1,-2.19,-5.31].map(z=>({x,z})))
export function bistroSeat(w,withFriend=false){
 const {c}=w
 if(w.home||c.swim||c.driving||c.riding)return
 if(!withFriend&&(c.outing||!(c.hand===5||c.hand===6||c.hand===espresso&&held(c).sips)))return
 const near=terrace.find(p=>(p.z>0)===(c.z>0)&&dist(c,p)<1.73)
 if(!withFriend&&!near&&dist(c,{x:.38,z:-4.04})>1.67)return
 const {rain,snow,daylight}=w.weather.climate.now
 const outdoors=daylight>.38&&rain+snow<.05
 const clear=p=>!c.cups?.some(v=>v.place===c.place&&dist(p,v)<.56)
 if(near&&clear(near))return near
 return terrace.find(p=>p.z===(outdoors?2.1:-2.19)&&clear(p))||terrace.find(clear)
}
export class Coffee{
 constructor(w){
  this.w=w
  this.models=[]
  this.sync()
 }
 sync(){
  const {c}=this.w
  if(this.w.home)alignCups(c)
  this.models.forEach(o=>o.visible=false)
  for(const [i,p] of (c.cups||[]).entries()){
   if(c.place!==p.place)continue
   const o=this.models[i]??=coffeeCup(scene)
   o.scale.setScalar(.78)
   o.position.set(p.x,p.y+.057,p.z)
   o.visible=true;o.fill(p.sips,0,0,p.brew)
  }
 }
 table(){
  const {c,home}=this.w
  if(home)return freeTop(c,this.w.yaw)
  for(const {x,z} of terrace){
   if((c.z>0)===(z>0)&&dist(c,{x,z})<1.68)return {x:x-.274,z:z+.194,y:.775}
  }
 }
 spot(){
  const {c,home}=this.w
  if(c.hand===espresso){
   const bin=!home&&this.w.bins.find(([x,z])=>(z>0)===(c.z>0)&&Math.hypot(c.x-x,c.z-z)<1.42)
   if(bin)return {id:'dispose',name:'Bardağı çöpe at',bin}
   const top=this.table()
   if(top&&(!home||this.facing(top)))return {id:'putCup',name:home&&c.home[top.support][0]==='table'?'Sehpaya bırak':'Masaya bırak'}
  }else if(c.hand==null){
   let nearest,limit=1.7
   for(const cup of c.cups||[]){
    if(cup.place!==c.place||dist(c,cup)>=limit)continue
    if(home&&(dist(c,cup)>1.28||!this.facing(cup)))continue
    if(!home&&Math.abs(cup.x)<7&&(cup.z>0)!==(c.z>0)&&Math.abs(cup.z)<1.7)continue
    nearest=cup;limit=dist(c,cup)
   }
   if(nearest)return {id:'pickup',name:itemName({id:espresso,sips:nearest.sips,brew:nearest.brew})+' · Al',cup:nearest}
  }
 }
 facing(p){
  const {c,yaw}=this.w
  const dx=p.x-c.x,dz=p.z-c.z
  return Math.hypot(dx,dz)<.58||dx*Math.sin(yaw)-dz*Math.cos(yaw)>.27*Math.hypot(dx,dz)
 }
 use(s){
  const w=this.w,c=w.c
  if(s.id==='dispose'&&c.hand===espresso){
   hold(c,null)
   return 'Bardağı çöpe attın.'
  }
  if(s.id==='pickup'&&c.hand==null){
   if(w.grasp.pick?.model)w.grasp.finishReach()
   else w.grasp.pickup(s.cup)
   c.cups.splice(c.cups.indexOf(s.cup),1)
   hold(c,{id:espresso,sips:s.cup.sips,brew:s.cup.brew})
   this.sync()
   return 'Bardağı aldın.'
  }
  if(c.hand!==espresso)return
  const cups=c.cups??=[]
  if(cups.length>=12)return 'Önce bıraktığın bardaklardan birkaçını topla.'
  let p=this.table()
  if(!p){
   const x=c.x+.78*Math.sin(w.yaw),z=c.z-.78*Math.cos(w.yaw)
   if(!w.can(x,z)||!w.home&&onBeach(x,z)&&z>24)return 'Bardağı bırakmak için düz bir yer seç.'
   p={x,z,y:!w.home&&onBeach(x,z)?w.sand.height(x,z):.025}
  }
  if(cups.some(o=>o.place===c.place&&dist(o,p)<.16))return 'Burada zaten bir bardak var.'
  cups.push({...p,sips:held(c).sips,brew:c.brew,place:c.place})
  hold(c,null)
  this.sync()
  w.grasp.putDown(cups.at(-1),this.models[cups.length-1])
  return 'Bardağı bıraktın. E ile geri alabilirsin.'
 }
}
